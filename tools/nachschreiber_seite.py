"""Data for svp/nachschreiber.html ("Meine Nachschreiber") - served by serve.py under /__nachschreiber/.

Doc, 02.12.2026: "mach uns bitte eine Liste ... wann welche Nachschreibetermine sind, bis zu den Winterferien. Und wer
wann wo nachschreiben muss. Alle Kurse ... Grün die nachgeschrieben haben. Rot die noch nicht nachgeschrieben haben."

The page itself (HTML, JS, CSS) is in the public repo and holds no data. Everything personal comes from here, read per
call from files that never leave Doc's Mac:

  ~/Documents/nachschreiben/faelle.json      the private case list (pupils' names) - READ ONLY, never written here;
                                             changed only by `node tools/nachschreiben-check.mjs setze ...`
  HTML/svp/plandaten/nachschreiben.json      BGY dates + supervisors (SVP list, gitignored)
  HTML/svp/plandaten/nachschreiben-fo.json   FO dates (SVP list, gitignored)
  HTML/svp/plandaten/nachschreiben-fo-aufsicht.json
                                             FO room, time and supervisors from the school's list (gitignored)
  HTML/svp/plandaten/w<Monday>.json          Doc's timetable: which courses he teaches, the OS 9 Fridays

serve.py lets only its own pages and Doc's own devices through Tailscale Serve call this (like DocMitschrift) and
reloads this module on every call, so a change here needs no restart.

  GET /__nachschreiber/daten.json   cases, appointments up to the winter holidays, courses
  GET /__nachschreiber/stand.json   {"stamp": ...} - changes whenever one of the files above changes (the page polls it)
  GET /__nachschreiber/ampel.json   the check script's verdict (node tools/nachschreiben-check.mjs --json --namen)

Tests: NACHSCHREIBER_FAELLE=<other case file>, NACHSCHREIBER_JETZT=2026-12-02T12:00 (environment of the server).

Which appointment a case belongs to: its "termin" in the case list - unless that step is still open and its note says
otherwise. Agents write a moved date into the note first ("NEU Donnerstag, 10.12.2026 ...", "Blatt 10.12.2026
eingetragen") and the case keeps its old "termin" until somebody moves it; "NICHT eingetragen" means the case has no
seat at all. The page follows the note in those cases, says so on the row and in a banner, and shows the note itself.
An explicit "termin_plan": {"datum": "YYYY-MM-DD", "schule": "FO", "fest": true} on a case wins over both.
"""
import datetime as dt
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(HERE)
PLAN = os.path.join(REPO, 'HTML', 'svp', 'plandaten')
CHECK = os.path.join(HERE, 'nachschreiben-check.mjs')
DEFAULT_FAELLE = os.path.join(os.path.expanduser('~'), 'Documents', 'nachschreiben', 'faelle.json')
FILES = {
    'bgy': os.path.join(PLAN, 'nachschreiben.json'),
    'fo': os.path.join(PLAN, 'nachschreiben-fo.json'),
    'fo_aufsicht': os.path.join(PLAN, 'nachschreiben-fo-aufsicht.json'),
}
# fallback when tools/schuljahr.py cannot be imported: the Saxon holidays of this school year (SMK)
FERIEN_FALLBACK = [('Weihnachtsferien', '2026-12-23', '2027-01-02'), ('Winterferien', '2027-02-08', '2027-02-19')]
OS_ZEIT = '14:15'   # OS 9 writes again on a Friday at 14:15 when the class is in school (leistungstest.html, OS_NACH)


def faelle_path():
    return os.path.expanduser(os.environ.get('NACHSCHREIBER_FAELLE') or DEFAULT_FAELLE)


def now():
    s = os.environ.get('NACHSCHREIBER_JETZT')
    if s:
        try:
            return dt.datetime.fromisoformat(s)
        except ValueError:
            pass
    return dt.datetime.now()


def read_json(path, default=None):
    try:
        with open(path, encoding='utf-8') as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def iso_of(dmy):
    """'10.12.2026' -> '2026-12-10' (None if it is no date)"""
    m = re.fullmatch(r'(\d{1,2})\.(\d{1,2})\.(\d{4})', dmy or '')
    if not m:
        return None
    try:
        return dt.date(int(m.group(3)), int(m.group(2)), int(m.group(1))).isoformat()
    except ValueError:
        return None


def time_span(text):
    """'16:00–17:30 Uhr' -> ('16:00', '17:30')"""
    t = re.findall(r'\d{1,2}:\d{2}', text or '')
    return (t[0] if t else '', t[1] if len(t) > 1 else '')


def school_of(klasse):
    k = (klasse or '').upper()
    if k.startswith('BGY'):
        return 'BGY'
    if re.match(r'^FO[A-Z]|^FS', k):
        return 'FO'
    if re.match(r'^\d+[A-Z]$', k):
        return 'OS'
    return ''


def ferien():
    """The holidays of the school year, from tools/schuljahr.py (SMK) - the fallback list if that fails."""
    try:
        if HERE not in sys.path:
            sys.path.insert(0, HERE)
        import schuljahr
        out = []
        for rows in schuljahr.SMK_FERIEN.values():
            out += [tuple(r) for r in rows]
        return out or FERIEN_FALLBACK
    except Exception:
        return FERIEN_FALLBACK


def window(today):
    """From today to the last day before the next winter holidays."""
    winter = sorted((r for r in ferien() if r[0] == 'Winterferien' and r[2] >= today), key=lambda r: r[1])
    if winter:
        end = (dt.date.fromisoformat(winter[0][1]) - dt.timedelta(days=1)).isoformat()
        return end, {'name': winter[0][0], 'von': winter[0][1], 'bis': winter[0][2]}
    return (dt.date.fromisoformat(today) + dt.timedelta(days=70)).isoformat(), None


# ---------- the schools' appointments ----------

def official(today, end):
    """Every official make-up date of BGY and FO from today to end, with time, room and supervisor."""
    out = []
    bgy = read_json(FILES['bgy'], {}) or {}
    b_from, b_to = time_span(bgy.get('zeit'))
    for z in bgy.get('zeilen') or []:
        if z.get('art') not in (None, 'termin') or not z.get('d'):
            continue
        out.append({
            'schule': 'BGY', 'datum': z['d'], 'zeit': b_from or '16:00', 'ende': b_to or '17:30',
            'ort': bgy.get('raum') or 'KES 210', 'standort': 'KES', 'aufsicht': z.get('wer') or '',
            'aufsicht_offen': not z.get('wer'), 'meins': bool(z.get('meins')), 'frei': z.get('frei') or '',
            'quelle': 'SVP-Liste BGY',
        })
    fo = read_json(FILES['fo'], {}) or {}
    fa = read_json(FILES['fo_aufsicht'], {}) or {}
    known = fa.get('aufsicht') or {}
    for z in fo.get('zeilen') or []:
        if z.get('art') not in (None, 'termin') or not z.get('d'):
            continue
        wer = known.get(z['d'], '')
        out.append({
            'schule': 'FO', 'datum': z['d'], 'zeit': fa.get('zeit') or '15:30', 'ende': fa.get('ende') or '17:00',
            'ort': fa.get('raum') or 'R 419', 'standort': fa.get('standort') or 'KÖ', 'aufsicht': wer,
            'aufsicht_offen': not wer, 'meins': False, 'frei': z.get('frei') or '',
            'quelle': 'SVP-Liste FO' + (' · Aufsicht laut Schulliste' if wer else ''),
        })
    return out


# ---------- the cases ----------

STEP_NOT_ENTERED = re.compile(r'NICHT\s+eingetragen', re.I)
STEP_NEW = re.compile(r'\bNEU\b\D{0,30}?(\d{1,2}\.\d{1,2}\.\d{4})')
STEP_SHEET = re.compile(r'Blatt\s+(\d{1,2}\.\d{1,2}\.\d{4})[^–.]{0,40}?\beingetragen', re.I)


def step(c, name):
    return ((c.get('schritte') or {}).get(name)) or {}


def plan_of(c, termine_by_id):
    """-> dict(datum, schule, fest, quelle, alt, kein_platz) - where and when the case writes, as far as known."""
    t = termine_by_id.get(c.get('termin')) or {}
    st = step(c, 'termin')
    detail = str(st.get('detail') or '')
    schule = c.get('schule') or t.get('schule') or school_of(c.get('klasse'))
    res = {'datum': t.get('datum'), 'schule': schule, 'fest': st.get('status') == 'erledigt', 'quelle': 'fall-liste',
           'alt': None, 'kein_platz': False, 'termin_id': c.get('termin')}
    tp = c.get('termin_plan')
    if isinstance(tp, dict) and tp.get('datum'):
        res.update(datum=tp['datum'], schule=tp.get('schule') or schule, fest=bool(tp.get('fest')) or res['fest'],
                   quelle='termin_plan', alt=t.get('datum') if t.get('datum') != tp['datum'] else None)
        return res
    if st.get('status') != 'erledigt' and detail:
        if STEP_NOT_ENTERED.search(detail):
            res.update(datum=None, quelle='notiz', alt=t.get('datum'), kein_platz=True)
            return res
        m = STEP_NEW.search(detail) or STEP_SHEET.search(detail)
        d = iso_of(m.group(1)) if m else None
        if d:
            res.update(datum=d, quelle='notiz', alt=t.get('datum') if t.get('datum') and t.get('datum') != d else None)
    return res


def status_of(c):
    """green: written (proven) · red: not yet · neutral: dropped / unproven, to be clarified"""
    g = step(c, 'geschrieben')
    if c.get('entfaellt') or step(c, 'termin').get('status') == 'entfällt' or g.get('status') == 'entfällt':
        return 'neutral', 'entfällt', str(g.get('detail') or step(c, 'termin').get('detail') or '')
    if g.get('status') == 'erledigt':
        return 'gruen', 'nachgeschrieben', str(g.get('beleg') or '')
    if g.get('status') == 'unbelegt':
        return 'neutral', 'klären', str(g.get('detail') or '')
    return 'rot', 'noch nicht', ''


def extension_of(c, own):
    """a written deadline extension ("frist_verlaengert": {"bis", "beleg"}) of the case or of the case list's entry for its
    appointment - only with a date and a proof (same rule as tools/nachschreiben-check.mjs)"""
    e = c.get('frist_verlaengert') or (own or {}).get('frist_verlaengert')
    if isinstance(e, dict) and re.fullmatch(r'\d{4}-\d{2}-\d{2}', str(e.get('bis') or '')) and str(e.get('beleg') or '').strip():
        return {'bis': e['bis'], 'beleg': str(e['beleg']).strip()}
    return None


def case_row(c, plan, today, own=None):
    status, label, detail = status_of(c)
    g = step(c, 'geschrieben')
    # written on another day than the case list's appointment (an earlier one, the proof says when): that day counts
    written = (g.get('zeit') or '')[:10]
    if status == 'gruen' and re.fullmatch(r'\d{4}-\d{2}-\d{2}', written) and written != plan['datum']:
        plan = dict(plan, datum=written, fest=True, quelle='geschrieben', kein_platz=False,
                    alt=plan['datum'] if plan['datum'] else None)
    e = c.get('entscheidung') or {}
    frist = c.get('frist') or ''
    # the deadline that holds: a later one from a written extension counts (Doc, 02.12.2026)
    ext = extension_of(c, own)
    deadline = ext['bis'] if ext and (not frist or ext['bis'] > frist) else frist
    hint = c.get('frist_hinweis') or ''
    if ext and deadline != frist:
        hint = (hint + ' · ' if hint else '') + 'verlängert bis %s: %s' % (
            dt.date.fromisoformat(ext['bis']).strftime('%d.%m.%Y'), ext['beleg'])
    row = {
        'id': c.get('id'), 'name': c.get('name') or '', 'klasse': c.get('klasse') or '', 'kurs': c.get('kurs') or '',
        'schule': plan['schule'], 'leistung': c.get('leistung') or '', 'original': c.get('original') or '',
        'frist': frist, 'frist_hinweis': hint, 'frist_verlaengert': ext if ext and deadline != frist else None,
        'reserve': bool(c.get('reserve')),
        'status': status, 'status_label': label, 'status_detail': detail,
        'geschrieben_am': (g.get('zeit') or '')[:10] if status == 'gruen' else '',
        'termin': plan['datum'], 'termin_key': (plan['schule'] + '|' + plan['datum']) if plan['datum'] else None,
        'termin_fest': plan['fest'], 'termin_quelle': plan['quelle'], 'termin_alt': plan['alt'],
        'kein_platz': plan['kein_platz'], 'termin_notiz': str(step(c, 'termin').get('detail') or ''),
        'entscheidung': (e.get('frage') or e.get('text') or '') if e.get('status') in ('offen', 'bedingt') else '',
        'entscheidung_status': e.get('status') or '',
        'warte_bis': e.get('warte_bis') or '',
        'nach_frist': bool(plan['datum'] and deadline and plan['datum'] > deadline),
        'frist_vorbei': bool(not plan['datum'] and deadline and today > deadline and status == 'rot'),
        'vorbei': bool(plan['datum'] and plan['datum'] < today),
    }
    return row


# ---------- courses and OS Fridays from the timetable ----------

def weeks(today, end):
    d = dt.date.fromisoformat(today)
    mon = d - dt.timedelta(days=d.weekday())
    last = dt.date.fromisoformat(end)
    while mon <= last:
        yield mon
        mon += dt.timedelta(days=7)


def collapse(classes):
    """['BGY26-1', 'BGY26-2'] -> 'BGY26' (one course split into groups); anything else joined"""
    bases = {re.sub(r'-\d+$', '', k) for k in classes}
    if len(classes) > 1 and len(bases) == 1 and all(re.search(r'-\d+$', k) for k in classes):
        return bases.pop()
    return ' · '.join(classes)


def timetable(today, end):
    groups, fridays = {}, {}
    for mon in weeks(today, end):
        data = read_json(os.path.join(PLAN, 'w%s.json' % mon.strftime('%Y%m%d')), None)
        for l in (data or {}).get('lessons') or []:
            cls = sorted(str(k) for k in (l.get('classes') or []) if k)
            if not cls:
                continue
            key = tuple(cls)
            g = groups.setdefault(key, {'klassen': cls, 'faecher': set(), 'raeume': set()})
            if l.get('subject'):
                g['faecher'].add(str(l['subject']))
            for r in l.get('rooms') or []:
                if r and re.match(r'^[A-ZÄÖÜ]+\s?\d', str(r)):
                    g['raeume'].add(str(r))
            day = str(l.get('date') or '')
            if len(day) == 8 and l.get('code') != 'cancelled':
                d = dt.date(int(day[:4]), int(day[4:6]), int(day[6:]))
                if d.weekday() == 4 and today <= d.isoformat() <= end:
                    for k in cls:
                        if school_of(k) == 'OS':
                            fridays.setdefault(d.isoformat(), set()).add(k)
    courses = []
    for key, g in groups.items():
        schools = {school_of(k) for k in g['klassen']}
        courses.append({
            'key': '+'.join(g['klassen']), 'label': collapse(g['klassen']), 'klassen': g['klassen'],
            'match': sorted(set(g['klassen']) | {collapse(g['klassen'])}),
            'schule': schools.pop() if len(schools) == 1 else '', 'faecher': sorted(g['faecher']),
            'raeume': sorted(g['raeume']),
        })
    return courses, [{'datum': d, 'klassen': sorted(k)} for d, k in sorted(fridays.items())]


ORDER = {'BGY': 0, 'FO': 1, 'OS': 2, '': 3}


def build():
    jetzt = now()
    today = jetzt.date().isoformat()
    end, winter = window(today)
    path = faelle_path()
    data = read_json(path, None)
    if data is None:
        return {'ok': False, 'fehlt': True, 'error': 'Fall-Liste nicht gefunden oder nicht lesbar', 'heute': today}
    try:
        mtime = dt.datetime.fromtimestamp(os.stat(path).st_mtime).isoformat(timespec='seconds')
    except OSError:
        mtime = ''
    termine_by_id = {t.get('id'): t for t in data.get('termine') or [] if t.get('id')}
    rows = []
    for c in data.get('faelle') or []:
        plan = plan_of(c, termine_by_id)
        # the case list's own entry for the day the case writes (it may carry a deadline extension)
        own = termine_by_id.get(c.get('termin'))
        if not own or own.get('datum') != plan['datum']:
            own = next((t for t in termine_by_id.values() if t.get('schule') == plan['schule'] and t.get('datum') == plan['datum']), None)
        rows.append(case_row(c, plan, today, own))

    # appointments: the official ones up to the holidays, plus every earlier one that still holds a case
    off = official(today, end)
    by_key = {}
    for t in off:
        if today <= t['datum'] <= end:
            by_key[t['schule'] + '|' + t['datum']] = dict(t, offiziell=True)
    official_keys = {t['schule'] + '|' + t['datum']: t for t in off}
    for r in rows:
        k = r['termin_key']
        if not k or k in by_key:
            continue
        if k in official_keys:
            by_key[k] = dict(official_keys[k], offiziell=True)
            continue
        # a date the case list knows but the SVP list does not
        own = next((t for t in termine_by_id.values() if t.get('schule') == r['schule'] and t.get('datum') == r['termin']), {})
        by_key[k] = {
            'schule': r['schule'], 'datum': r['termin'], 'zeit': own.get('zeit') or '', 'ende': own.get('ende') or '',
            'ort': own.get('ort') or '', 'standort': own.get('standort') or '',
            'aufsicht': re.sub(r'\s*\(.*\)$', '', own.get('aufsicht') or ''), 'aufsicht_offen': not own.get('aufsicht'),
            'meins': False, 'frei': '', 'quelle': 'nur Fall-Liste', 'offiziell': False,
        }
    termine = []
    for k, t in by_key.items():
        mine = [r['id'] for r in rows if r['termin_key'] == k]
        t = dict(t, key=k, faelle=mine, vorbei=t['datum'] < today, heute=t['datum'] == today)
        # the case list's own entry for this appointment (supervisor named there, Doc present?)
        own = next((x for x in termine_by_id.values() if x.get('schule') == t['schule'] and x.get('datum') == t['datum']), None)
        if own:
            t['doc_dabei'] = bool(own.get('doc_dabei'))
        termine.append(t)
    termine.sort(key=lambda t: (t['datum'], t['zeit'], ORDER.get(t['schule'], 3)))

    courses, fridays = timetable(today, end)
    known = {m for c in courses for m in c['match']}
    for r in rows:
        if r['klasse'] and r['klasse'] not in known:
            courses.append({'key': r['klasse'], 'label': r['klasse'], 'klassen': [r['klasse']], 'match': [r['klasse']],
                            'schule': school_of(r['klasse']) or r['schule'], 'faecher': [], 'raeume': [],
                            'nicht_im_plan': True})
            known.add(r['klasse'])
    courses.sort(key=lambda c: (ORDER.get(c['schule'], 3), c['label']))

    return {
        'ok': True, 'heute': today, 'jetzt': jetzt.isoformat(timespec='minutes'), 'bis': end, 'ferien': winter,
        'ferien_liste': [{'name': r[0], 'von': r[1], 'bis': r[2]} for r in sorted(ferien(), key=lambda r: r[1])
                         if r[2] >= today and r[1] <= (winter['von'] if winter else end)],
        'stand': data.get('stand') or '', 'datei_geaendert': mtime, 'version': data.get('version'),
        'termine': termine, 'faelle': rows, 'kurse': courses,
        'os': {'freitage': fridays, 'zeit': OS_ZEIT,
               'regel': 'Oberschule: keine Nachschreibliste der Schule - Nachschreiben freitags 14:15 Uhr, '
                        'wenn die Klasse laut Untis da ist (Regel in Mission Control).'},
        'fo_aufsicht': {k: v for k, v in (read_json(FILES['fo_aufsicht'], {}) or {}).items() if k in ('quelle', 'abgelesen', 'vollstaendig_bis', 'zeit_quelle')},
    }


def stamp():
    newest = 0
    for p in [faelle_path(), os.path.abspath(__file__)] + list(FILES.values()):
        try:
            newest = max(newest, os.stat(p).st_mtime_ns)
        except OSError:
            pass
    return str(newest)


def ampel():
    """The check script's verdict with full names (this page is Doc's alone); 'nicht geprüft' if it fails."""
    node = next((n for n in ('/opt/homebrew/bin/node', '/usr/local/bin/node') if os.path.exists(n)), 'node')
    args = [node, CHECK, '--json', '--namen', '--faelle', faelle_path()]
    if os.environ.get('NACHSCHREIBER_JETZT'):
        args += ['--jetzt', os.environ['NACHSCHREIBER_JETZT']]
    try:
        r = subprocess.run(args, capture_output=True, timeout=60, cwd=REPO)
        out = r.stdout.decode('utf-8', 'replace')
        j = json.loads(out[out.index('{'):])
    except subprocess.TimeoutExpired:
        return {'ok': False, 'error': 'Prüfskript zu langsam (60 s)'}
    except (OSError, ValueError) as err:
        return {'ok': False, 'error': 'Prüfskript lief nicht (%s)' % type(err).__name__}
    keep = ('ampel', 'red', 'doc', 'yellow', 'today', 'tomorrow', 'wait', 'noTermin', 'counts', 'hinweis')
    res = {k: j.get(k) for k in keep}
    res['ok'] = True
    res['geprueft'] = now().isoformat(timespec='minutes')
    return res


def handle(path):
    """(status, content type, body bytes) for /__nachschreiber/..."""
    route = path.split('?', 1)[0].rstrip('/')
    if route == '/__nachschreiber/daten.json':
        reply = build()
    elif route == '/__nachschreiber/stand.json':
        reply = {'stamp': stamp()}
    elif route == '/__nachschreiber/ampel.json':
        reply = ampel()
    else:
        return 404, 'application/json; charset=utf-8', b'{"error": "unknown"}'
    return 200, 'application/json; charset=utf-8', json.dumps(reply, ensure_ascii=False).encode('utf-8')


if __name__ == '__main__':    # python3 tools/nachschreiber_seite.py [daten|stand|ampel] - prints what the page gets
    what = sys.argv[1] if len(sys.argv) > 1 else 'daten'
    print(handle('/__nachschreiber/%s.json' % what)[2].decode('utf-8'))
