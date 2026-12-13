#!/usr/bin/env node
// Make-up exam check ("Nachschreiben wasserdicht", Stufe 1 - Doc, 30.11.2026: "hier dürfen keine Fehler passieren ...
// wenn Nachschreiber angeschrieben werden oder irgendwas gedruckt werden muss, dass es wasserdicht ist").
//
// One private file holds every make-up case as one row with ten steps (erkannt, entschuldigt, termin, informiert, bogen,
// gedruckt, abgelegt, geschrieben, korrigiert, note), each with time, who and proof - or "unbelegt". The file lives ONLY
// on Doc's Mac (default ~/Documents/nachschreiben/faelle.json, it holds pupils' names) and never in this public repo.
// This script holds no names and no data; it reads that file from outside and checks it against the other sources:
//
//   R1 place before task: printing only on a day Doc is in KES, depositing / handing over only on a day he is at the
//      site of the appointment before it starts (his timetable: HTML/svp/plandaten/w<Monday>.json + termine.json,
//      the same blocks DocCal shows), computed backwards from the appointment
//   R2 every case has an appointment from the SVP make-up lists (plandaten/nachschreiben*.json) before its deadline
//      (4 weeks, Ordnungssammlung)
//   R3 open decisions of Doc's block the case and are named every morning
//   R5 count check: cases = named sheets in the print PDF(s) = cover sheet = DocCal texts, and no other make-up print
//      file on the Desktop; stale DocCal phrases ("Bogen fehlt", "noch zu erstellen", "Entfällt" on an open task)
//      are flagged
//   R6 sheet check: every sheet starts on a front page, carries the pupil's name (Doc, 30.11.2026: make-up sheets only
//      with the name, no codes), a different version than the original where both are known. A sheet with an empty
//      name line is a reserve and must be counted in "reserven" of its appointment (Doc, 10.12.2026, after BGY sheets
//      with an empty "Name:" line had been printed: "dafür sorgen, dass da immer die Namen drin stehen"); a later page
//      with a head of its own (Teil B, footer "Seite 3 von 3") is part of its sheet and carries the same name
//   R7/R8 overdue steps, and after the appointment: "Bögen zurück?" (waits while a planned "Bögen zurückholen" is still
//      ahead); after the appointment the tasks that led up to it are not checked any more
//
// What counts (Doc, 02.12.2026: "das muss stimmen" - no false alarms):
//   - a case is CLOSED when "geschrieben" is erledigt or entfällt, or "termin" entfällt: no appointment, deadline or
//     decision alarms any more, not under "OHNE TERMIN"; the overview lists it as done
//   - an appointment without active cases (moved / done) gets one line "keine Fälle (verlegt/erledigt)" and no other
//     check (place, print file, cover sheet, DocCal)
//   - "frist_verlaengert": {"bis": "YYYY-MM-DD", "beleg": "…"} on a case or an appointment: a date up to "bis" keeps the
//     deadline - a note under HINWEISE instead of red; without a "beleg" it does not count
//   - a case without "termin" but with "termin_plan" {datum, schule, fest} has that date; once it is past and
//     "geschrieben" is not proven: "geschrieben? (kein Beleg)"
//   - proposals for cases without an appointment: school from the class (FOG/FOW/FOS = FO, BGY = BGY, 9a = OS), only
//     dates of that school's SVP list within the deadline, none a text of the case list calls full ("08.12. voll",
//     "Blatt voll", "keine Kapazität", or "voll": true on an appointment); OS has no list - no date proposed
//   - several appointments may share one print file (one package): sheets of the other appointments are no "sheet
//     without case"; DocCal texts of tasks already done are history and not checked
//   - "druckdatei" may be one path or a list (a package made of an older file plus a new one). A file may hold
//     several covers ("Nachschreiben FO" ... "Termin: <Tag>, TT.MM.JJJJ" ... "Gesamt: N Personen · M Bögen (davon R
//     Reserven)"); an appointment uses the sheets behind the cover with ITS date, and a file without a cover for
//     that date as a whole. Its cover must name every case and count exactly its sheets; an older package cover
//     that still lists the cases of another appointment of the same package is a note, not an error
//   - a sheet of a closed case (written elsewhere, dropped) still in a package: "Bogen liegt noch im Paket, wird
//     nicht gebraucht" (yellow); a sheet whose version ("Gruppe X" in its subtitle) is not the case's "fassung" while
//     a right one is there: yellow as well (replaced); the only sheet in the wrong version: red
//   - a task meant for some cases only names them ("Bögen F12/F13 ablegen", or "faelle": ["F12", "F13"]); the case
//     overview takes such a task for gedruckt / abgelegt instead of the general one
//
//   node tools/nachschreiben-check.mjs                  full report, pupils as initials ("FOG25-1 A. K.")
//   node tools/nachschreiben-check.mjs --namen          the same with full names (Doc's terminal / agent windows only)
//   node tools/nachschreiben-check.mjs --briefing [--tag YYYY-MM-DD]
//                                                       short German lines for the 05:00 morning briefing (initials);
//                                                       with --tag the check runs as if it were 05:00 of that day
//   node tools/nachschreiben-check.mjs --json           the findings as JSON (initials)
//   node tools/nachschreiben-check.mjs --jetzt 2026-12-01T05:00   pretend it is that time (tests)
//   node tools/nachschreiben-check.mjs setze <FALL|TERMIN> <schritt|aufgabe|entscheidung> <status>
//        [--beleg "…"] [--wer NAME] [--zeit 2026-12-01T07:40] [--detail "…"] [--text "…"]
//                                                       change ONE step; the old value goes into verlauf.jsonl
//                                                       (optional step "rueckgabe" after the grade: sheet + model
//                                                       solution back, shown only when set - tools/rueckgabe-abgleich.js)
//   --faelle PATH                                       another case file (tests)
//
// DocCal texts are read with the Supabase Management API (token ~/.supabase/access-token, outside every repo) - read
// only. Without it the check falls back to the titles from calendar_poll (keychain token like the calendar watcher).
// The exit code is 0 whenever the check ran (findings are in the output); 1 only if it could not run at all.
process.env.TZ = 'Europe/Berlin';

import { createRequire } from 'node:module';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = os.homedir();
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PLAN_DIR = path.join(REPO, 'HTML', 'svp', 'plandaten');
const DEFAULT_FILE = path.join(HOME, 'Documents', 'nachschreiben', 'faelle.json');
const PROJECT = 'fyfhxzyymmurlaenmzse';
const require = createRequire(import.meta.url);
const K = require(path.join(REPO, 'HTML', 'kalender', 'kalender-core.js'));

const STEPS = ['erkannt', 'entschuldigt', 'termin', 'informiert', 'bogen', 'gedruckt', 'abgelegt', 'geschrieben', 'korrigiert', 'note'];
const STEP_LABEL = {
    erkannt: 'erkannt', entschuldigt: 'Entschuldigung', termin: 'Termin', informiert: 'informiert', bogen: 'Bogen gebaut',
    gedruckt: 'gedruckt', abgelegt: 'abgelegt/übergeben', geschrieben: 'geschrieben', korrigiert: 'korrigiert', note: 'Note eingetragen'
};
// optional step after the grade (Doc, 03.12.2026): the corrected sheet + model solution back to the pupil. Only shown when
// set; tools/rueckgabe-abgleich.js counts it as proof next to the send log of tk.py senden (paper handed back in person)
const EXTRA_STEPS = ['rueckgabe'];
STEP_LABEL.rueckgabe = 'Rückgabe';
const STATUS = ['erledigt', 'offen', 'unbelegt', 'entfällt'];
const DONE = ['erledigt', 'entfällt'];
const MARK = { erledigt: '✓', offen: '·', unbelegt: '?', 'entfällt': '–' };
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

const pad = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const hm = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
const dayOf = iso => new Date(iso.slice(0, 10) + 'T00:00:00');
const dm = iso => { const d = dayOf(iso); return WD[d.getDay()] + ' ' + pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.'; };
const at = (day, time) => new Date(day + 'T' + (time || '00:00') + ':00');
const addDays = (iso, n) => { const d = dayOf(iso); d.setDate(d.getDate() + n); return ymd(d); };
const expand = p => (p || '').replace(/^~(?=\/|$)/, HOME);
const localNow = () => { const d = new Date(); return ymd(d) + 'T' + hm(d); };      // Berlin wall clock, like the file's times
const isoDay = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));

/* ---------- the state of a case ---------- */

const stepStatus = (c, s) => ((c.schritte || {})[s] || {}).status;
const dropped = c => !!c.entfaellt || stepStatus(c, 'termin') === 'entfällt' || stepStatus(c, 'geschrieben') === 'entfällt';
const written = c => stepStatus(c, 'geschrieben') === 'erledigt';
const closed = c => dropped(c) || written(c);                      // nothing left to schedule
const graded = c => DONE.includes(stepStatus(c, 'note'));
const isBackTask = a => a.id === 'zurueck' || /zurück/i.test(a.was || '');
const isPrintTask = a => a.was === 'drucken';
const isCarryTask = a => /(?<!\p{L})(?:ablegen|übergeben)(?!\p{L})/iu.test(a.was || '');
/* the cases a task is meant for: "faelle": [...] or case ids in its text ("Bögen F12/F13 ablegen"); [] = all */
const taskCases = a => Array.isArray(a.faelle) ? a.faelle : (String(a.was || '').match(/\b[FBO]\d{2}\b/g) || []);
/* the print files of an appointment: "druckdatei" is one path or a list */
const filesOf = t => [].concat(t.druckdatei || []).filter(Boolean).map(expand);
/* the version a case's sheet must have ("Gruppe F (Ersatz, …)" -> "Gruppe F") */
const groupOf = s => (String(s || '').match(/^\s*(Gruppe [A-Z])\b/) || [])[1] || null;
/* school from the class first (Doc, 02.12.2026), the case's own "schule" only if the class says nothing */
function schoolOf(c) {
    const k = String(c.klasse || '').toUpperCase();
    if (/^BGY/.test(k)) return 'BGY';
    if (/^FO[A-Z]|^FS/.test(k)) return 'FO';
    if (/^\d+[A-Z]$/.test(k)) return 'OS';
    return c.schule || '';
}
/* a written deadline extension of the case or of its appointment - only with a proof */
function extensionOf(c, t) {
    const e = (c && c.frist_verlaengert) || (t && t.frist_verlaengert) || null;
    if (!e) return null;
    return { bis: e.bis, beleg: String(e.beleg || '').trim(), valid: isoDay(e.bis) && !!String(e.beleg || '').trim() };
}
/* the deadline that holds: the case's, or a later one from a valid extension */
function deadlineOf(c, t) {
    const e = extensionOf(c, t);
    return e && e.valid && (!c.frist || e.bis > c.frist) ? e.bis : c.frist;
}

/* ---------- arguments ---------- */

function parseArgs(argv) {
    const o = { _: [] };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--namen' || a === '--briefing' || a === '--json') o[a.slice(2)] = true;
        else if (['--tag', '--jetzt', '--faelle', '--beleg', '--wer', '--zeit', '--detail', '--text'].includes(a)) o[a.slice(2)] = argv[++i];
        else o._.push(a);
    }
    return o;
}

/* ---------- people: initials outside the private file ---------- */

function who(c, names) {
    const n = String(c.name || '').trim();
    if (names) return (c.klasse ? c.klasse + ' ' : '') + n;
    const ini = n.split(/[\s-]+/).filter(Boolean).map(w => w[0].toUpperCase() + '.').join(' ');
    return (c.klasse ? c.klasse + ' ' : '') + (ini || '?');
}
const norm = s => String(s || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
/* free texts of the private file (details, proofs) may name pupils: outside --namen every known name part becomes
   its initial, whole words only, the full name first */
function mask(data, text) {
    const parts = [];
    for (const c of data.faelle || []) {
        const n = String(c.name || '').trim();
        if (!n) continue;
        parts.push([n, n.split(/\s+/).map(w => w[0] + '.').join(' ')]);
        for (const w of n.split(/\s+/)) if (w.length > 1) parts.push([w, w[0] + '.']);
    }
    parts.sort((a, b) => b[0].length - a[0].length);
    let t = text;
    for (const [w, r] of parts) t = t.replace(new RegExp('(^|[^\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[^\\p{L}])', 'gu'), '$1' + r);
    return t;
}

/* ---------- Doc's whereabouts from his timetable (same blocks as DocCal) ---------- */

function siteOf(b) {
    for (const r of b.rooms || []) {
        if (/^KES/i.test(r)) return 'KES';
        if (/^K[ÖO]/i.test(r)) return 'KÖ';
        if (/^S\d/i.test(r)) return 'OS';
    }
    if (/\bKES\b/i.test(b.subject || '')) return 'KES';
    if (/\bK[ÖO]\b/i.test(b.subject || '')) return 'KÖ';
    return null;
}
function presence(fromIso, toIso) {
    const files = fs.readdirSync(PLAN_DIR).filter(f => /^w\d{8}\.json$/.test(f)).sort();
    const lo = 'w' + addDays(fromIso, -7).replace(/-/g, '') + '.json', hi = 'w' + toIso.replace(/-/g, '') + '.json';
    const blocks = [];
    for (const f of files) {
        if (f < lo || f > hi) continue;
        const lessons = JSON.parse(fs.readFileSync(path.join(PLAN_DIR, f), 'utf8')).lessons || [];
        blocks.push(...K.lessonBlocks(lessons.filter(l => l.code !== 'cancelled')));
    }
    try {
        const termine = JSON.parse(fs.readFileSync(path.join(PLAN_DIR, 'termine.json'), 'utf8')).termine || [];
        blocks.push(...K.terminBlocks(termine));
    } catch (e) { /* no termine.json: lessons only */ }
    const rows = blocks.filter(b => b.day >= fromIso && b.day <= toIso)
        .map(b => ({ day: b.day, start: new Date(b.starts_at), end: new Date(b.ends_at), site: siteOf(b), lesson: !!(b.classes && b.classes.length) }));
    // a lesson without a usable room ("---") is where the day's other lessons are, if they are all at one site
    for (const r of rows.filter(r => !r.site && r.lesson)) {
        const sites = new Set(rows.filter(x => x.day === r.day && x.site).map(x => x.site));
        if (sites.size === 1) r.site = [...sites][0];
    }
    return rows.filter(b => b.site).sort((a, b) => a.start - b.start);
}
/* one span per day and site: first start .. last end */
function spans(pres) {
    const m = new Map();
    for (const b of pres) {
        const k = b.day + '|' + b.site;
        const s = m.get(k);
        if (!s) m.set(k, { day: b.day, site: b.site, start: b.start, end: b.end });
        else { if (b.start < s.start) s.start = b.start; if (b.end > s.end) s.end = b.end; }
    }
    return [...m.values()].sort((a, b) => a.start - b.start);
}
const spanText = s => s.site + ' ' + hm(s.start) + '–' + hm(s.end);

/* ---------- official make-up dates (SVP lists) ---------- */

function officialDates(school) {
    const file = { FO: 'nachschreiben-fo.json', BGY: 'nachschreiben.json' }[school];
    if (!file) throw new Error('keine Nachschreibliste für ' + (school || '?'));
    const d = JSON.parse(fs.readFileSync(path.join(PLAN_DIR, file), 'utf8'));
    return (d.zeilen || []).filter(z => z.d && (!z.art || z.art === 'termin')).map(z => z.d).sort();
}

/* dates the case list itself calls full: "voll": true on an appointment, "Blatt voll" in its school-list task, or
   "08.12. voll" / "03.12. keine Kapazität" in an appointment's or a case's texts. Only these are left out of the
   proposals - a date nobody wrote about stays in (the school lists themselves say nothing about seats). */
function fullDates(data) {
    const out = new Map();                                              // 'FO|2026-12-08' -> true
    const put = (school, iso) => { if (school && isoDay(iso)) out.set(school + '|' + iso, true); };
    const near = (d, m, y, ref) => {                                    // "08.12." -> the year closest to ref
        const cands = [ref.slice(0, 4) - 1, +ref.slice(0, 4), +ref.slice(0, 4) + 1].map(yy => (y ? (String(y).length === 2 ? '20' + y : y) : yy) + '-' + pad(m) + '-' + pad(d));
        return cands.sort((a, b) => Math.abs(dayOf(a) - dayOf(ref)) - Math.abs(dayOf(b) - dayOf(ref)))[0];
    };
    const scan = (school, text, ref) => {
        const rx = /(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2}(?!\d))?\s*(?:voll|ausgebucht|keine Kapazität)(?![\p{L}])/gu;
        let m;
        while ((m = rx.exec(String(text || '')))) put(school, near(+m[1], +m[2], m[3], ref));
    };
    for (const t of data.termine || []) {
        if (t.voll === true) put(t.schule, t.datum);
        scan(t.schule, t.hinweis, t.datum);
        for (const a of t.aufgaben || []) {
            const txt = [a.detail, a.beleg].filter(Boolean).join(' ');
            scan(t.schule, txt, t.datum);
            if ((a.id === 'schulliste' || /Nachschreibliste|Schulliste/i.test(a.was || '')) && /\b(?:Blatt|Liste)\s+(?:ist\s+)?voll(?![\p{L}])/u.test(txt)) put(t.schule, t.datum);
        }
    }
    for (const c of data.faelle || []) {
        const ref = c.original || data.stand || ymd(new Date());
        const ts = (c.schritte || {}).termin || {};
        for (const txt of [(c.entscheidung || {}).text, ts.detail, ts.beleg, c.frist_hinweis]) scan(schoolOf(c), txt, String(ref).slice(0, 10));
    }
    return out;
}

/* ---------- the print PDF ---------- */

// the 05:00 launchd run has a short PATH (/opt/homebrew/bin:/usr/bin:/bin) - poppler lives in /usr/local/bin on this Mac
const PDFTOTEXT = ['/usr/local/bin/pdftotext', '/opt/homebrew/bin/pdftotext'].find(p => fs.existsSync(p)) || 'pdftotext';
function readPdf(file) {
    const r = spawnSync(PDFTOTEXT, ['-layout', file, '-'], { encoding: 'utf8', timeout: 30000 });
    if (r.error || r.status !== 0) throw new Error('pdftotext: ' + (r.error ? r.error.message : r.stderr.trim().slice(0, 120)));
    const pages = r.stdout.split('\f');
    if (pages.length && !pages[pages.length - 1].trim()) pages.pop();
    // covers: a page that is no sheet and has the "Gesamt:" line (old files: page 1 with "Gesamt:"); every sheet
    // remembers the cover in front of it (-1: none)
    const sheets = [], covers = [];
    pages.forEach((p, i) => {
        const lines = p.split('\n').filter(l => l.trim());
        const first = (lines[0] || '').trim();
        if (/^Kurs:/.test(first)) {
            const nl = lines.slice(0, 16).find(l => /^\s*Name:/.test(l)) || '';
            // the BGY head has "Aufsicht: …" (and "Note:" of the next cell) in the name row: an empty name line then
            // reads "Name:   Aufsicht: <teacher> Note:" - that is no name, it is an empty line (a reserve sheet)
            let raw = nl.replace(/^\s*Name:\s*/, '').split(/\s{2,}/)[0].replace(/\s*\b(?:Aufsicht|Note):.*$/, '').trim();
            let klasse = '';
            const m1 = raw.match(/^(.*?)\s*·\s*(\S+)$/), m2 = raw.match(/^(.*?)\s*\(([^)]+)\)$/);
            if (m1) { raw = m1[1]; klasse = m1[2]; } else if (m2) { raw = m2[1]; klasse = m2[2]; }
            if (/^_+$/.test(raw) || /^(?:Erreichte|Aufsicht|Note)\b/.test(raw)) raw = '';
            const code = lines.slice(0, 16).some(l => /^\s*Code:/.test(l));
            // a later page of the same sheet with a head of its own (Mathe LT 1: Teil B on page 3, footer "Seite 3 von 3")
            // belongs to the sheet before it - no new sheet; its name must be the same (checked in R6)
            const foot = lines.slice(-3).join('\n').match(/Seite\s+(\d+)\s+von\s+(\d+)/);
            if (foot && +foot[1] > 1 && sheets.length) {
                const s = sheets[sheets.length - 1];
                (s.teile = s.teile || []).push({ page: i + 1, name: raw, klasse });
                if (code) s.code = true;
                return;
            }
            const g = lines.slice(0, 20).join('\n').match(/·\s*(Gruppe [A-Z])\s*$/m);
            sheets.push({ page: i + 1, name: raw, klasse, code, gruppe: g ? g[1] : null, cover: covers.length - 1 });
        } else if (/Gesamt:\s*\d+\s*Personen/.test(p) || (i === 0 && /Gesamt:/.test(p))) {
            const g = p.match(/Gesamt:\s*(\d+)\s*Personen\s*·\s*(\d+)\s*Bögen\s*\(davon\s*(\d+)\s*Reserve/);
            const d = p.match(/Termin:\s*(?:\p{L}+,?\s*)?(\d{1,2})\.(\d{1,2})\.(\d{4})/u);
            covers.push({ idx: covers.length, page: i + 1, text: p, datum: d ? d[3] + '-' + pad(d[2]) + '-' + pad(d[1]) : null,
                personen: g ? +g[1] : null, boegen: g ? +g[2] : null, reserven: g ? +g[3] : null });
        }
    });
    return { pages: pages.length, sheets, covers };
}

/* ---------- DocCal texts ---------- */

async function docCal(ids) {
    ids = [...new Set(ids.map(Number).filter(n => Number.isInteger(n) && n > 0))];
    if (!ids.length) return { rows: new Map(), how: 'keine' };
    try {
        const tok = fs.readFileSync(path.join(HOME, '.supabase', 'access-token'), 'utf8').trim();
        const res = await fetch(`https://api.supabase.com/v1/projects/${PROJECT}/database/query`, {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json', 'User-Agent': 'forloop-tools/1.0' },
            body: JSON.stringify({ query: `select id, title, coalesce(notes, '') as notes, starts_at from public.calendar_event where id in (${ids.join(',')})` }),
            signal: AbortSignal.timeout(20000)
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const rows = await res.json();
        return { rows: new Map(rows.map(r => [Number(r.id), r])), how: 'Titel + Notizen' };
    } catch (e) {
        // fallback: titles only, through the calendar watcher's narrow read path
        const src = fs.readFileSync(path.join(REPO, 'HTML', 'svp', 'svp-auth.js'), 'utf8');
        const url = (src.match(/DB_URL\s*=\s*'([^']+)'/) || [])[1];
        const key = (src.match(/sb_publishable_[A-Za-z0-9_-]+/) || [])[0];
        const token = execFileSync('security', ['find-generic-password', '-s', 'doc-kalender-waechter', '-w'],
            { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
        const res = await fetch(url + '/rest/v1/rpc/calendar_poll', {
            method: 'POST', headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
            body: JSON.stringify({ p_token: token }), signal: AbortSignal.timeout(20000)
        });
        if (!res.ok) throw new Error('calendar_poll HTTP ' + res.status);
        const all = await res.json();
        return { rows: new Map(all.filter(r => ids.includes(Number(r.id))).map(r => [Number(r.id), { ...r, notes: '' }])), how: 'nur Titel (Notizen nicht lesbar: ' + e.message + ')' };
    }
}

/* numbers a DocCal text claims, by kind */
function claims(text) {
    const out = [];
    const add = (kind, n, snip) => out.push({ kind, n: +n, snip: snip.trim().slice(0, 60) });
    let m;
    const t = text.replace(/\s+/g, ' ');
    const rx = [
        ['personen', /(\d+)\s*×\s*(?:KA|LT|Klausur)/g], ['personen', /(\d+)\s+meiner\s+SuS/g], ['personen', /(\d+)\s+SuS\b/g],
        ['personen', /(\d+)\s+Personen/g], ['boegen', /(\d+)\s+Bögen/g], ['seiten', /(\d+)\s*(?:S\.|Seiten)(?=[\s,;)]|$)/g],
        ['blatt', /(\d+)\s+Blatt\b/g]
    ];
    for (const [kind, r] of rx) while ((m = r.exec(t))) add(kind, m[1], t.slice(Math.max(0, m.index - 15), m.index + m[0].length + 10));
    const rc = /\b((?:FO[GSW]|BGY)\d\d(?:-\d)?(?:\s*\/\s*(?:FO[GSW]|BGY)\d\d(?:-\d)?)?)\s*×\s*(\d+)/g;
    while ((m = rc.exec(t))) out.push({ kind: 'klasse', klasse: m[1].replace(/\s+/g, ''), n: +m[2], snip: m[0] });
    return out;
}
const STALE = /Bogen fehlt|Bögen fehlen|fehlt noch|noch zu erstellen|noch nicht gebaut|noch nicht im PDF/i;

/* ---------- the check ---------- */

async function check(data, now, opts) {
    const today = ymd(now), tomorrow = addDays(today, 1);
    const F = { red: [], yellow: [], info: [], today: [], tomorrow: [], doc: [], wait: [], counts: [], noTermin: [], hinweis: [] };
    const names = !!opts.namen;
    const W = c => who(c, names);
    const termine = data.termine || [];
    const faelle = data.faelle || [];
    const termById = new Map(termine.map(t => [t.id, t]));
    const byTermin = id => faelle.filter(c => c.termin === id);
    const tEndOf = t => at(t.datum, t.ende || t.zeit);
    const labelOf = t => t.schule + ' ' + dm(t.datum) + ' ' + (t.zeit || '') + ' ' + (t.ort || '');
    // the cases an appointment still has to serve: not dropped; before it, also not already written somewhere else
    const activeOn = (t, past) => byTermin(t.id).filter(c => !dropped(c) && (past || !written(c)));
    const full = fullDates(data);
    // print files: which appointments use a file, and whether a "drucken" of one of them is done
    const users = new Map();
    for (const x of termine) for (const f of filesOf(x)) { if (!users.has(f)) users.set(f, []); users.get(f).push(x); }
    const filePrinted = f => (users.get(f) || []).some(x => (x.aufgaben || []).some(a => isPrintTask(a) && a.status === 'erledigt'));
    const casesByName = new Map();
    for (const c of faelle) if (c.name) { const k = norm(c.name); if (!casesByName.has(k)) casesByName.set(k, []); casesByName.get(k).push(c); }
    const short = f => path.basename(f);
    const ini = n => n.split(/\s+/).map(w => w[0] + '.').join(' ');
    const sheetNoted = new Set();           // a sheet's own finding (not needed / without case) is named once

    // timetable span for all appointments (+ a week of slack on both sides)
    const dates = termine.map(t => t.datum).concat(today).sort();
    let pres = [], presErr = null;
    try { pres = spans(presence(addDays(today, -1), addDays(dates[dates.length - 1], 8))); } catch (e) { presErr = e.message; F.red.push('Stundenplan nicht lesbar (' + e.message + ') – Ort-Plan nicht geprüft'); }

    // DocCal texts: only for appointments still ahead that have cases, and not for tasks already done (history)
    const calIds = t => {
        const doneTask = new Set((t.aufgaben || []).filter(a => a.doccal && DONE.includes(a.status)).map(a => Number(a.doccal)));
        return [...new Set([].concat(t.doccal && t.doccal.pruefen || [], (t.aufgaben || []).map(a => a.doccal).filter(Boolean)).map(Number))]
            .filter(id => !doneTask.has(id));
    };
    const ids = termine.filter(t => now <= tEndOf(t) && activeOn(t, false).length).flatMap(calIds);
    let cal = { rows: new Map(), how: '' };
    try { cal = await docCal(ids); } catch (e) { F.yellow.push('DocCal nicht lesbar (' + e.message + ') – Texte nicht geprüft'); }

    // Desktop listing once
    let desk = null;
    const dl = spawnSync('/bin/ls', ['-1', path.join(HOME, 'Desktop')], { encoding: 'utf8', timeout: 15000 });
    if (!dl.error && dl.status === 0) desk = dl.stdout.split('\n').filter(Boolean);
    else F.yellow.push('Desktop nicht lesbar – Druckdateien nicht geprüft');

    const pdfCache = new Map();
    const pdfOf = file => {
        if (!pdfCache.has(file)) { try { pdfCache.set(file, { pdf: readPdf(file) }); } catch (e) { pdfCache.set(file, { err: e.message }); } }
        return pdfCache.get(file);
    };
    const pdfReported = new Set();          // a shared print file's own findings are named once

    for (const t of termine) {
        const tStart = at(t.datum, t.zeit), tEnd = tEndOf(t);
        const label = labelOf(t);
        const past = now > tEnd;
        const cases = activeOn(t, past);
        const named = cases.filter(c => !c.reserve);
        const tasks = t.aufgaben || [];
        const files = filesOf(t);

        // a case already written elsewhere that still sits on a coming appointment
        if (!past) for (const c of byTermin(t.id).filter(c => written(c) && !dropped(c)))
            F.yellow.push(label + ': ' + W(c) + ' ist schon geschrieben, steht aber noch auf diesem Termin – in der Fall-Liste umstellen');

        // R0: no active case (all moved or done) - one line, nothing else to check
        if (!cases.length) {
            const open = tasks.filter(a => !DONE.includes(a.status)).map(a => a.was);
            F.counts.push({ label, ok: !open.length, text: 'keine Fälle (verlegt/erledigt)' + (open.length ? ' – noch offen: ' + open.join(', ') + ' (entfällt?)' : '') });
            continue;
        }

        // R2: the date is in the SVP list
        try {
            if (!officialDates(t.schule).includes(t.datum)) F.red.push(label + ': Datum steht NICHT in der SVP-Nachschreibliste ' + t.schule);
        } catch (e) { F.yellow.push(label + ': SVP-Nachschreibliste nicht lesbar'); }

        // R2: deadline per case - a written extension (frist_verlaengert on the case or the appointment) keeps it
        const extended = new Map();
        for (const c of cases) {
            if (written(c) || !c.frist || t.datum <= c.frist) continue;
            const e = extensionOf(c, t);
            if (e && e.valid && t.datum <= e.bis) {
                const k = e.bis + '|' + e.beleg;
                if (!extended.has(k)) extended.set(k, { e, list: [] });
                extended.get(k).list.push(c);
            } else F.red.push(label + ': ' + W(c) + ' – Termin nach der Frist ' + dm(c.frist) +
                (e && e.valid ? ' (auch nach der Verlängerung bis ' + dm(e.bis) + ')' : e ? ' (Fristverlängerung ohne Beleg oder Datum zählt nicht)' : ''));
        }
        for (const g of extended.values())
            F.hinweis.push(label + ': Frist verlängert bis ' + dm(g.e.bis) + ' – ' + (opts.briefing ? g.e.beleg.split(/:\s*„/)[0] : g.e.beleg) + ' · gilt für ' + g.list.map(c => W(c) + ' (Frist ' + dm(c.frist) + ')').join(', '));

        // unproven steps (aggregated); a graded case has nothing left to clear up, a written one only the excuse
        const unb = {};
        for (const c of cases) {
            if (graded(c)) continue;
            for (const s of STEPS) {
                const st = (c.schritte || {})[s];
                if (!st || st.status !== 'unbelegt') continue;
                if (written(c) && STEPS.indexOf(s) < STEPS.indexOf('geschrieben') && s !== 'entschuldigt') continue;
                (unb[s] = unb[s] || []).push(W(c));
            }
        }
        for (const [s, list] of Object.entries(unb)) {
            if (s === 'geschrieben' && !past) { list.forEach(w => F.yellow.push(label + ': ' + w + ' – angeblich schon geschrieben, unbelegt')); continue; }
            if (s === 'geschrieben') continue;          // after the appointment R8 below asks for it
            F.yellow.push(label + ': ' + STEP_LABEL[s] + ' unbelegt bei ' + list.length + ' von ' + cases.length + (s === 'entschuldigt' ? ' (vor der Note klären)' : '') + (names || list.length <= 4 ? ': ' + list.join(', ') : ''));
        }

        // R8: after the appointment - written? While a planned "Bögen zurückholen" is still ahead, that is where it shows.
        const allWritten = cases.every(written);
        if (past) {
            const back = tasks.find(a => isBackTask(a) && !DONE.includes(a.status));
            const ahead = back && back.tag && (back.tag > today || (back.tag === today && (!back.zeit || now <= at(back.tag, back.zeit))));
            const open = cases.filter(c => !written(c)).map(W);
            if (open.length && ahead) F.wait.push(label + ': ' + open.join(', ') + ' – geschrieben? Die Bögen kommen ' + dm(back.tag) + ' zurück (' + back.was + '), dann nachsehen');
            else if (open.length) F.red.push(label + ': ' + open.join(', ') + ' – geschrieben? Bogen zurück? (kein Beleg)' + (back && back.tag ? ' · ' + back.was + ' war für ' + dm(back.tag) + ' geplant' : ''));
        }

        // tasks: overdue, today, tomorrow, R1 place. After the appointment only "zurück" counts, and not even that
        // once every sheet is proven back.
        const daySpans = (d, site) => pres.filter(s => s.day === d && s.site === site);
        for (const a of tasks) {
            if (past && (!isBackTask(a) || allWritten)) continue;
            const due = a.tag ? at(a.tag, a.zeit || '23:59') : a.faellig ? new Date(a.faellig) : null;
            const open = !DONE.includes(a.status);
            const what = a.was + (a.an ? ' an ' + a.an : '') + (a.wo ? ' (' + a.wo + ')' : '');
            // (after the appointment an overdue "zurück" is part of the R8 line above)
            if (!past && open && due && now > due && (!a.tag || a.tag < today || (a.tag === today && a.zeit && now > due)))
                F.red.push(label + ': ' + what + ' überfällig (' + (a.tag ? dm(a.tag) + (a.zeit ? ' ' + a.zeit : '') : dm(a.faellig)) + ')' + (a.status === 'unbelegt' ? ' – unbelegt' + (a.detail ? ': ' + a.detail : '') : ''));
            else if (!past && open && a.status === 'unbelegt') F.yellow.push(label + ': ' + what + ' unbelegt' + (a.detail ? ' – ' + a.detail : ''));
            const dayKey = a.tag || (a.faellig ? a.faellig.slice(0, 10) : null);
            if (open && dayKey === today) F.today.push((a.zeit ? a.zeit + ' ' : '') + what + ' – für ' + label + (a.detail ? ' · ' + a.detail : ''));
            if (open && dayKey === tomorrow) F.tomorrow.push((a.zeit ? a.zeit + ' ' : '') + what + ' – für ' + label + (a.detail ? ' · ' + a.detail : ''));

            // R1: is Doc where the task needs him? (a day already gone is the overdue line's business)
            if (presErr || !a.tag || a.tag < today || !a.standort || !open) continue;
            const need = a.was === 'drucken' ? 'KES' : a.standort;
            if (a.was === 'drucken' && a.standort !== 'KES') F.red.push(label + ': drucken ist für ' + a.standort + ' geplant – gedruckt wird nur in KES');
            const sp = daySpans(a.tag, need);
            if (!sp.length) {
                F.red.push(label + ': ' + a.was + ' am ' + dm(a.tag) + ' geplant, aber laut Stundenplan bist du dann nicht in ' + need);
            } else if (a.zeit && !sp.some(x => at(a.tag, a.zeit) >= new Date(+x.start - 3600000) && at(a.tag, a.zeit) <= new Date(+x.end + 1800000))) {
                F.red.push(label + ': ' + a.was + ' ' + dm(a.tag) + ' um ' + a.zeit + ' geplant, aber dann bist du nicht in ' + need + ' (dort: ' + sp.map(spanText).join(', ') + ')');
            } else if (isCarryTask(a) && (a.tag > t.datum || (a.tag === t.datum && sp[0].start >= tStart))) {
                F.red.push(label + ': ' + a.was + ' erst ' + dm(a.tag) + ' – zu spät für den Termin');
            } else if (isBackTask(a) && a.tag < t.datum) {
                F.red.push(label + ': ' + a.was + ' vor dem Termin geplant');
            } else {
                F.info.push(label + ': ' + a.was + ' ' + dm(a.tag) + ' – Ort ok (' + spanText(sp[0]) + ')');
            }
        }

        // R1: the latest possible days, computed backwards from the appointment - only while the sheets are not there yet
        const carry = tasks.filter(isCarryTask);
        const delivered = carry.length > 0 && carry.every(a => DONE.includes(a.status));
        // the print task: this appointment's own, or the open one of another appointment that prints a shared file
        // this appointment still needs
        let druck = tasks.find(isPrintTask), druckFor = null;
        if (!druck) for (const f of files.filter(f => !filePrinted(f))) {
            for (const x of (users.get(f) || []).filter(x => x !== t)) {
                const a = (x.aufgaben || []).find(a => isPrintTask(a) && !DONE.includes(a.status));
                if (a && !druck) { druck = a; druckFor = x; }
            }
        }
        let lastKesDay = null;
        if (!presErr && !past && !delivered) {
            const site = t.standort;
            const before = pres.filter(s => s.site === site && s.start < tStart && s.end > now);
            const lastAt = before[before.length - 1];
            const plan = carry.find(a => !DONE.includes(a.status));
            if (!lastAt) F.red.push(label + ': bis zum Termin bist du laut Stundenplan nicht mehr in ' + site + ' – Bögen kommen nicht hin. Erst jetzt: Bitte an Sekretariat/Aufsicht (nur mit deinem Wort)');
            else {
                const kes = pres.filter(s => s.site === 'KES' && s.start <= lastAt.end && s.end > now && s.day <= lastAt.day);
                const lastKes = kes[kes.length - 1];
                if (lastKes) lastKesDay = lastKes.day;
                if (!lastKes && druck && !DONE.includes(druck.status)) F.red.push(label + ': vor dem letzten ' + site + '-Tag (' + dm(lastAt.day) + ') bist du nicht mehr in KES – Druck nicht möglich');
                if (plan && plan.tag && plan.tag < lastAt.day) F.info.push(label + ': ' + plan.was + ' ginge auch noch ' + dm(lastAt.day) + ' (' + spanText(lastAt) + ')');
                if (druck && druck.tag && !DONE.includes(druck.status) && lastKes && druck.tag > lastKes.day) F.red.push(label + ': drucken ' + dm(druck.tag) +
                    (druckFor ? ' (gemeinsame Druckdatei mit ' + labelOf(druckFor).trim() + ')' : '') + ' ist nach dem letzten passenden KES-Tag ' + dm(lastKes.day));
            }
        }

        // the appointment itself today / tomorrow
        const tl = (t.zeit || '') + ' Nachschreiben ' + t.schule + ' ' + (t.ort || '') + ' · Aufsicht: ' + (t.aufsicht || '?') + (t.doc_dabei ? '' : ' (du bist nicht dabei)') +
            ' · ' + named.length + (named.length === 1 ? ' Fall' : ' Fälle') + (names || named.length <= 4 ? ': ' + named.map(c => W(c) + ' ' + (c.leistung || '')).join(', ') : '');
        if (t.datum === today) F.today.push(tl);
        if (t.datum === tomorrow) F.tomorrow.push(tl);

        // after the appointment the print file is history: one line on how it went
        if (past) {
            const n = cases.filter(written).length;
            F.counts.push({ label, ok: n === cases.length, text: 'vorbei · ' + n + ' von ' + cases.length + ' geschrieben (belegt)' });
            continue;
        }

        // R5/R6: the print file(s) - "druckdatei" is one path or a list (one package made of several files)
        const legacyPrinted = tasks.some(a => (isPrintTask(a) || isCarryTask(a)) && a.status === 'erledigt') &&
            !tasks.some(a => isPrintTask(a) && !DONE.includes(a.status));
        const printedF = f => filePrinted(f) || (files.length === 1 && legacyPrinted);
        const printed = files.length ? files.every(printedF) : legacyPrinted;
        // red once the sheets are due within two days, before that yellow with the day they are due
        const dueOf = f => tasks.concat(f ? (users.get(f) || []).filter(x => x !== t).flatMap(x => (x.aufgaben || []).filter(isPrintTask)) : [])
            .filter(a => (isPrintTask(a) || isCarryTask(a)) && !DONE.includes(a.status) && a.tag).map(a => a.tag)
            .concat(lastKesDay ? [lastKesDay] : [], [t.datum]).sort()[0];
        const pdfs = [];
        if (!files.length) {
            if (printed) F.yellow.push(label + ': keine Druckdatei hinterlegt – schon gedruckt, Abgleich der Bögen nicht möglich');
            else { const due = dueOf(null); (due <= addDays(today, 2) ? F.red : F.yellow).push(label + ': keine Druckdatei hinterlegt – Bögen müssen bis ' + dm(due) + ' fertig sein'); }
        }
        for (const f of files) {
            if (!fs.existsSync(f)) {
                const msg = 'Druckdatei fehlt: ' + f.replace(HOME, '~');
                if (printedF(f)) F.yellow.push(label + ': ' + msg + ' – schon gedruckt, Abgleich der Bögen nicht möglich');
                else { const due = dueOf(f); (due <= addDays(today, 2) ? F.red : F.yellow).push(label + ': ' + msg + ' – Bögen müssen bis ' + dm(due) + ' fertig sein'); }
                continue;
            }
            const r = pdfOf(f);
            if (r.err) F.red.push(label + ': Druckdatei nicht lesbar (' + short(f) + ': ' + r.err + ')'); else pdfs.push({ file: f, pdf: r.pdf });
        }
        if (pdfs.length) {
            const bad = [];
            const where = f => pdfs.length > 1 ? ' ' + short(f) : '';
            // per file, once: sheets on a back page, code fields, a cover no appointment of this file is dated on
            for (const { file, pdf } of pdfs) {
                if (pdfReported.has(file)) continue;
                pdfReported.add(file);
                const odd = pdf.sheets.filter(s => s.page % 2 === 0);
                const coded = pdf.sheets.filter(s => s.code);
                if (odd.length) bad.push('Bogen beginnt auf einer Rückseite (S. ' + odd.map(s => s.page).join(', ') + where(file) + ') – zweiseitig falsch');
                if (coded.length) bad.push(coded.length + ' Bogen mit Code-Feld' + where(file) + ' – Nachschreibbögen tragen nur den Namen (Doc 30.11.)');
                // a later page with a head of its own (Teil B) carries the same name as the first page of its sheet
                const nm = n => n ? (names ? '„' + n + '“' : ini(n)) : 'keinen Namen';
                for (const s of pdf.sheets) for (const tl of (s.teile || []).filter(tl => norm(tl.name) !== norm(s.name)))
                    bad.push('S. ' + tl.page + where(file) + ' (Folgeseite mit eigenem Kopf) trägt ' + nm(tl.name) + ', der Bogen ab S. ' + s.page + ' ' + nm(s.name));
                const dates = new Set((users.get(file) || []).map(x => x.datum));
                const stray = pdf.covers.filter(cv => cv.datum && !dates.has(cv.datum));
                if (stray.length) bad.push('Deckblatt ' + stray.map(cv => dm(cv.datum) + ' (S. ' + cv.page + where(file) + ')').join(', ') + ' gehört zu keinem Termin, der diese Datei nutzt');
            }
            // the sheets this appointment uses: in each file those behind the cover with its date; a file without such
            // a cover counts as a whole (an older package that serves this appointment as well)
            const set = [], myCovers = [];
            for (const { file, pdf } of pdfs) {
                const own = pdf.covers.filter(cv => cv.datum === t.datum || (!cv.datum && pdf.covers.length === 1));
                own.forEach(cv => myCovers.push({ file, pdf, cv }));
                const idx = new Set(own.map(cv => cv.idx));
                for (const s of pdf.sheets) if (!own.length || idx.has(s.cover)) set.push({ file, s });
            }
            // every named sheet: this appointment's (right or wrong version), another appointment's of the same file,
            // already used there, not needed (closed case), or without a case
            const byName = new Map(named.map(c => [norm(c.name), c]));
            const mine = [], wrong = [], other = [];
            for (const x of set.filter(x => x.s.name)) {
                const c = byName.get(norm(x.s.name));
                if (c) { (groupOf(c.fassung) && x.s.gruppe && groupOf(c.fassung) !== x.s.gruppe ? wrong : mine).push({ ...x, c }); continue; }
                const all = casesByName.get(norm(x.s.name)) || [];
                const onFile = all.find(o => o.termin && o.termin !== t.id && termById.has(o.termin) && filesOf(termById.get(o.termin)).includes(x.file));
                if (onFile && !closed(onFile)) other.push({ ...x, c: onFile, why: 'fremd', at: termById.get(onFile.termin) });
                else if (onFile && written(onFile) && now > tEndOf(termById.get(onFile.termin))) other.push({ ...x, c: onFile, why: 'benutzt' });
                else if (all.some(closed)) other.push({ ...x, c: all.find(closed), why: 'unnoetig' });
                else other.push({ ...x, c: all[0] || null, why: 'ohne' });
            }
            const rs = set.filter(x => !x.s.name);
            const pg = x => 'S. ' + x.s.page + where(x.file);
            const once = (x, fn) => { const k = x.file + '|' + x.s.page; if (!sheetNoted.has(k)) { sheetNoted.add(k); fn(); } };
            const sheetsOf = c => mine.filter(x => x.c === c);
            const missing = named.filter(c => !sheetsOf(c).length && !wrong.some(x => x.c === c));
            if (missing.length) bad.push('Bogen fehlt für ' + missing.map(W).join(', '));
            for (const c of named.filter(c => sheetsOf(c).length > 1)) bad.push('zwei Bögen für ' + W(c) + ' (' + sheetsOf(c).map(pg).join(', ') + ')');
            for (const x of wrong) {
                if (sheetsOf(x.c).length) once(x, () => F.yellow.push(label + ': Bogen von ' + W(x.c) + ' in ' + x.s.gruppe + ' (' + pg(x) + ') liegt noch im Paket, wird nicht gebraucht – Ersatz ' +
                    groupOf(x.c.fassung) + ' ist da (' + sheetsOf(x.c).map(pg).join(', ') + '); nicht verwenden, zurück an dich'));
                else bad.push(W(x.c) + ': Bogen in ' + x.s.gruppe + ' (' + pg(x) + '), die Fall-Liste sagt ' + groupOf(x.c.fassung));
            }
            for (const x of other) {
                if (x.why === 'unnoetig') once(x, () => F.yellow.push(label + ': Bogen von ' + W(x.c) + ' (' + pg(x) + ') liegt noch im Paket, wird nicht gebraucht (' + (written(x.c) ? 'schon geschrieben' : 'entfällt') + ')'));
                else if (x.why === 'ohne') once(x, () => bad.push('Bogen ohne Fall: ' + (x.c ? W(x.c) + ' steht auf ' +
                    (termById.has(x.c.termin) ? labelOf(termById.get(x.c.termin)).trim() + ', dort ist diese Datei nicht hinterlegt' : 'keinem Termin') : (names ? x.s.name : ini(x.s.name))) + ' (' + pg(x) + ')'));
            }
            if (rs.length !== (t.reserven || 0)) bad.push(rs.length + ' Reservebögen, erwartet ' + (t.reserven || 0));
            for (const x of mine) if (x.s.klasse && x.c.klasse && !norm(x.s.klasse).includes(norm(x.c.klasse))) bad.push(W(x.c) + ' – Klasse im Kopf „' + x.s.klasse + '“');
            for (const c of cases) if (c.original_fassung && c.fassung && norm(c.fassung).startsWith(norm(c.original_fassung))) bad.push(W(c) + ' bekäme dieselbe Fassung wie im Original');

            // the cover with this appointment's date: names every case, counts exactly its sheets
            let coverTxt = '';
            if (t.deckblatt) {
                if (!myCovers.length) {
                    const all = pdfs.flatMap(p => p.pdf.covers);
                    bad.push(all.length ? 'kein Deckblatt für ' + dm(t.datum) + ' (in der Datei: ' + all.map(cv => cv.datum ? dm(cv.datum) : 'ohne Datum').join(', ') + ')' : 'Deckblatt fehlt oder ohne „Gesamt:“-Zeile');
                } else if (myCovers.length > 1) {
                    bad.push(myCovers.length + ' Deckblätter für ' + dm(t.datum) + ' (' + myCovers.map(m => 'S. ' + m.cv.page + where(m.file)).join(', ') + ')');
                } else {
                    const { file, pdf, cv } = myCovers[0];
                    const want = [named.length, mine.length + rs.length, rs.length], says = [cv.personen, cv.boegen, cv.reserven];
                    coverTxt = ' = Deckblatt (' + says.join('/') + ')';
                    const absent = named.filter(c => !norm(cv.text).includes(norm(c.name)));
                    if (absent.length) bad.push('Deckblatt nennt nicht ' + absent.map(W).join(', '));
                    if (says.join('/') !== want.join('/')) {
                        // an older package cover: it fits the paper behind it, and every other sheet behind it belongs to
                        // another appointment of the same package or is not needed - a note for this appointment
                        const behind = pdf.sheets.filter(s => s.cover === cv.idx);
                        const paper = [behind.filter(s => s.name).length, behind.length, behind.filter(s => !s.name).length];
                        const extra = other.concat(wrong).filter(x => x.file === file && x.s.cover === cv.idx);
                        if (paper.join('/') === says.join('/') && !extra.some(x => x.why === 'ohne') && !absent.length) {
                            const by = new Map();
                            for (const x of extra) { const k = x.why === 'fremd' ? 'für ' + dm(x.at.datum) : x.why === 'benutzt' ? 'schon benutzt' : 'nicht gebraucht'; by.set(k, (by.get(k) || 0) + 1); }
                            F.yellow.push(label + ': Deckblatt im Paket (' + short(file) + ' S. ' + cv.page + ') nennt ' + cv.personen + ' Personen, an diesem Termin ' +
                                (named.length === 1 ? 'schreibt 1' : 'schreiben ' + named.length) + ' – die übrigen Bögen: ' + [...by].map(([k, n]) => n + ' ' + k).join(', '));
                        } else bad.push('Deckblatt sagt ' + cv.personen + ' Personen / ' + cv.boegen + ' Bögen / ' + cv.reserven + ' Reserven, richtig: ' + want.join(' / '));
                    }
                }
            }
            // all findings of this appointment's print files in one red line
            if (bad.length) F.red.push(label + ': Druck-PDF passt nicht – ' + bad.join('; '));
            const extraN = other.filter(x => x.why !== 'benutzt').length + wrong.length;
            const count = { label, ok: !bad.length, text: named.length + (named.length === 1 ? ' Fall' : ' Fälle') + ' = ' + mine.length + ' Namensbögen' +
                (rs.length ? ' + ' + rs.length + ' Reserve' : '') + coverTxt +
                (extraN ? ' (im Paket außerdem ' + extraN + (extraN === 1 ? ' Bogen' : ' Bögen') + ' anderer Termine / nicht gebraucht)' : '') +
                ' · ' + pdfs.map(p => (pdfs.length > 1 ? short(p.file) + ' ' : '') + p.pdf.pages + ' S. = ' + Math.ceil(p.pdf.pages / 2) + ' Blatt').join(' + ') };
            F.counts.push(count);

            // R5: DocCal texts tell the same numbers, name everybody, nothing stale
            const pagesAll = pdfs.map(p => p.pdf.pages);
            const uniq = a => [...new Set(a)];
            const idsT = calIds(t);
            const calBad = [];
            for (const id of idsT) {
                const ev = cal.rows.get(Number(id));
                if (!ev) { if (cal.rows.size) calBad.push('DocCal ' + id + ' nicht gefunden'); continue; }
                const txt = (ev.title || '') + '\n' + (ev.notes || '');
                if (STALE.test(txt)) calBad.push('DocCal ' + id + ': veralteter Text „' + txt.match(STALE)[0] + '“');
                for (const cl of claims(txt)) {
                    // a page / sheet count may be one file's or the whole package's
                    const expect = cl.kind === 'personen' ? [named.length] : cl.kind === 'boegen' ? uniq([mine.length + rs.length, set.length])
                        : cl.kind === 'seiten' ? uniq(pagesAll.concat(pagesAll.reduce((a, n) => a + n, 0)))
                            : cl.kind === 'blatt' ? uniq(pagesAll.map(n => Math.ceil(n / 2)).concat(pagesAll.reduce((a, n) => a + Math.ceil(n / 2), 0)))
                                : cl.kind === 'klasse' ? [named.filter(c => cl.klasse.split('/').some(k => norm(c.klasse) === norm(k))).length] : null;
                    if (expect && !expect.includes(cl.n)) calBad.push('DocCal ' + id + ': „' + cl.snip + '“ – richtig wäre ' + expect.join(' oder '));
                }
                const a = tasks.find(x => Number(x.doccal) === Number(id));
                if (a && !DONE.includes(a.status) && /^\s*Entfällt/i.test(ev.title || '')) calBad.push('DocCal ' + id + ' sagt „Entfällt“, die Aufgabe „' + a.was + '“ ist aber offen');
                if (a && a.tag && ev.starts_at && ymd(new Date(ev.starts_at)) !== a.tag) calBad.push('DocCal ' + id + ' steht am ' + dm(ymd(new Date(ev.starts_at))) + ', Aufgabe „' + a.was + '“ ist für ' + dm(a.tag) + ' geplant');
            }
            const main = cal.rows.get(Number(t.doccal && t.doccal.termin));
            if (main) {
                const txt = norm((main.title || '') + ' ' + (main.notes || ''));
                const absent = named.filter(c => !txt.includes(norm(String(c.name).split(/\s+/)[0])));
                if (absent.length) calBad.push('DocCal ' + main.id + ' nennt nicht: ' + absent.map(W).join(', '));
            }
            if (calBad.length) { calBad.forEach(b => F.red.push(label + ': ' + b)); count.ok = false; }
            else if (idsT.length && cal.rows.size) count.text += ' = DocCal (' + cal.how + ')';
        }

        // R5: no other make-up print file on the Desktop while this appointment still has something to print
        if (desk && files.length && !printed) {
            const tok = t.schule === 'FO' ? /(^|[-_ ])fo([-_ ]|$)/i : /(^|[-_ ])bgy([-_ ]|$)/i;
            const mineN = new Set(files.map(short));
            const ownerOf = new Map();
            for (const [f, xs] of users) for (const x of xs) if (x !== t) { const b = short(f); if (!ownerOf.has(b)) ownerOf.set(b, []); ownerOf.get(b).push(x); }
            for (const n of desk.filter(n => /nachschreib/i.test(n) && tok.test(n) && !mineN.has(n))) {
                const os_ = ownerOf.get(n) || [];
                if (!os_.length) F.red.push(label + ': weitere Nachschreib-Datei auf dem Desktop: ' + n + ' – genau eine Druckdatei je Termin');
                else if (os_.every(o => now > tEndOf(o))) F.yellow.push(label + ': alte Druckdatei von ' + os_.map(o => labelOf(o).trim()).join(', ') + ' liegt noch auf dem Desktop (' + n + ') – in den Papierkorb, damit nichts verwechselt wird');
                // else: it is the print file of another appointment still ahead
            }
            for (const f of files.filter(f => !printedF(f))) if (!desk.includes(short(f))) F.red.push(label + ': Druckdatei liegt nicht lose auf dem Desktop' + (files.length > 1 ? ' (' + short(f) + ')' : ''));
        }
    }

    // per case: references, Doc's decisions (R3), overdue steps, notes that contradict the appointment
    for (const c of faelle) {
        const t = c.termin ? termById.get(c.termin) : null;
        if (c.termin && !t) F.red.push(W(c) + ': Termin „' + c.termin + '“ gibt es in der Fall-Liste nicht');
        const e = c.entscheidung || {};
        const where = t ? ' (' + t.schule + ' ' + dm(t.datum) + ')' : '';
        if (closed(c)) {
            if (e.status === 'offen' || e.status === 'bedingt')
                F.yellow.push(W(c) + where + ': Fall ist ' + (written(c) ? 'geschrieben' : 'entfallen') + ', die Entscheidung steht aber noch auf „' + e.status + '“ – veraltet?');
            continue;
        }
        if (e.status === 'offen') F.doc.push(W(c) + where + ': ' + (e.frage || 'Entscheidung offen'));
        if (e.status === 'bedingt' && e.warte_bis) {
            const done = DONE.includes(stepStatus(c, 'entschuldigt'));
            if (!done) {
                if (today > e.warte_bis) F.red.push(W(c) + ': Frist für Attest/Entschuldigung (' + dm(e.warte_bis) + ') vorbei – jetzt gilt: ' + (e.text || ''));
                else (e.warte_bis === today ? F.today : e.warte_bis === tomorrow ? F.tomorrow : F.wait)
                    .push('wartet auf Attest/Entschuldigung bis ' + dm(e.warte_bis) + ': ' + W(c) + (e.text ? ' – ' + e.text.replace(/^Doc \d\d\.\d\d\.:\s*/, '') : ''));
            }
        }
        for (const s of STEPS) {
            const st = (c.schritte || {})[s];
            if (st && st.faellig && st.status === 'offen' && now > new Date(st.faellig) && !(s === 'entschuldigt' && e.status === 'bedingt'))
                F.red.push(W(c) + ': ' + STEP_LABEL[s] + ' überfällig (fällig ' + dm(st.faellig) + ')');
        }
        // the appointment step names another day than the case's appointment (a move written only into a note)
        if (t) {
            const ts = (c.schritte || {}).termin || {};
            const txt = [ts.detail, ts.beleg].filter(Boolean).join(' ');
            if (ts.status !== 'erledigt' && /NICHT\s+eingetragen/i.test(txt)) F.yellow.push(W(c) + ': laut Notiz NICHT auf der Schulliste eingetragen, steht aber auf ' + labelOf(t).trim());
            // only dates after the note was written can be an appointment ("Teams 02.12.2026 06:17" is when it happened)
            const since = String(ts.zeit || c.original || '').slice(0, 10);
            const ahead = [...new Set([...txt.matchAll(/(\d{1,2})\.(\d{1,2})\.(\d{4})/g)].map(m => m[3] + '-' + pad(m[2]) + '-' + pad(m[1])))].filter(d => d > since);
            if (ahead.length && !ahead.includes(t.datum))
                F.yellow.push(W(c) + ': Termin-Notiz nennt ' + ahead.map(dm).join(', ') + ', die Fall-Liste hat ' + labelOf(t).trim() + ' – in der Fall-Liste umstellen');
        }
    }

    // cases without an appointment (R2) - closed ones are done and stay out
    const plans = new Map();
    for (const c of faelle.filter(c => !c.termin && !closed(c))) {
        const school = schoolOf(c);
        const limit = deadlineOf(c, null);
        const ext = extensionOf(c, null);
        const tp = c.termin_plan && isoDay(c.termin_plan.datum) ? c.termin_plan : null;
        if (tp) {
            // a date known outside the appointments (OS Fridays, older dates)
            const pl = (tp.schule || school) + ' ' + dm(tp.datum) + (tp.fest ? '' : ' (geplant, nicht bestätigt)');
            if (limit && tp.datum > limit) F.red.push(pl + ': ' + W(c) + ' – Termin nach der Frist ' + dm(limit));
            if (tp.datum < today) {
                if (!plans.has(pl)) plans.set(pl, []);
                plans.get(pl).push(W(c) + ' (Frist ' + (limit ? dm(limit) : '?') + ')');
            } else if (stepStatus(c, 'geschrieben') === 'unbelegt') F.yellow.push(pl + ': ' + W(c) + ' – angeblich schon geschrieben, unbelegt');
            continue;
        }
        let line = W(c) + ' ' + (c.leistung || '') + ': kein Termin · Frist ' + (limit ? dm(limit) : '?') +
            (ext && ext.valid && limit !== c.frist ? ' (verlängert, eigentlich ' + dm(c.frist) + ')' : '') + (c.frist_hinweis ? ' (' + c.frist_hinweis + ')' : '');
        if (school === 'OS') line += ' · Oberschule: keine Schulliste, Termin selbst festlegen (freitags 14:15, wenn die Klasse da ist)';
        else if (school === 'FO' || school === 'BGY') {
            let list = null;
            try { list = officialDates(school); } catch (e) { /* list missing: no proposal rather than a wrong one */ }
            if (list) {
                const cand = list.filter(d => d >= today && (!limit || d <= limit));
                const isFull = d => full.has(school + '|' + d);
                const free = cand.filter(d => !isFull(d)).slice(0, 4), gone = cand.filter(isFull);
                line += (free.length ? ' · mögliche ' + school + '-Termine: ' + free.map(dm).join(', ') : ' · KEIN ' + (gone.length ? 'freier ' : '') + school + '-Termin mehr vor der Frist') +
                    (gone.length ? ' (voll: ' + gone.map(dm).join(', ') + ')' : '');
            }
        }
        F.noTermin.push(line);
        if (limit && today > limit) F.red.push(W(c) + ': Frist ' + dm(limit) + ' ohne Termin verstrichen');
    }
    for (const [pl, list] of plans) F.red.push(pl + ': ' + list.join(', ') + ' – geschrieben? (kein Beleg)');

    // day lists in time order: entries with a leading HH:MM first, by time
    const byTime = (a, b) => (/^\d\d:\d\d/.test(a) ? a.slice(0, 5) : '99') .localeCompare(/^\d\d:\d\d/.test(b) ? b.slice(0, 5) : '99');
    F.today.sort(byTime); F.tomorrow.sort(byTime);
    F.ampel = F.red.length || F.doc.length ? 'ROT' : F.yellow.length ? 'GELB' : 'GRÜN';
    return F;
}

/* ---------- output ---------- */

function caseLine(c, t, names) {
    const st = s => {
        if (s === 'gedruckt' || s === 'abgelegt') {
            // a task that names this case wins over the general ones; several: open while one is open
            const list = (t && t.aufgaben || []).filter(s === 'gedruckt' ? isPrintTask : isCarryTask);
            const spec = list.filter(x => taskCases(x).includes(c.id));
            const use = spec.length ? spec : list.filter(x => !taskCases(x).length);
            if (!use.length) return ((c.schritte || {})[s] || {}).status || 'offen';
            const open = use.find(x => !DONE.includes(x.status));
            return open ? open.status : use.every(x => x.status === 'entfällt') ? 'entfällt' : 'erledigt';
        }
        return ((c.schritte || {})[s] || {}).status || 'offen';
    };
    const marks = STEPS.map(s => MARK[st(s)] || '·').join('');
    // a written case only has correcting and grading left; a dropped one nothing
    const rest = dropped(c) ? [] : written(c) ? ['korrigiert', 'note'] : STEPS;
    const firstOpen = rest.find(s => !DONE.includes(st(s)));
    const e = c.entscheidung || {};
    const tail = closed(c) ? '' : e.status === 'offen' ? ' ← DOC ENTSCHEIDET' : e.status === 'bedingt' ? ' ← bedingt bis ' + dm(e.warte_bis) : '';
    const g = (c.schritte || {}).geschrieben || {};
    const state = dropped(c) ? ' · entfällt' : firstOpen ? ' · nächster: ' + STEP_LABEL[firstOpen] + (st(firstOpen) === 'unbelegt' ? ' (unbelegt)' : '')
        : ' · erledigt' + (isoDay(String(g.zeit || '').slice(0, 10)) ? ' (geschrieben ' + dm(g.zeit) + ')' : '');
    const back = (c.schritte || {}).rueckgabe ? ' · Rückgabe ' + (MARK[st('rueckgabe')] || '·') : '';
    return '  ' + c.id + ' ' + who(c, names).padEnd(names ? 26 : 14) + ' [' + marks + '] ' + (c.leistung || '') + (c.reserve ? ' (Reserve)' : '') + state + back + tail;
}

function report(data, F, now, opts) {
    const names = !!opts.namen;
    const out = [];
    out.push('NACHSCHREIBEN · Prüfung ' + dm(ymd(now)) + ' ' + hm(now) + ' · Stand der Liste ' + (data.stand ? dm(data.stand) + ' ' + data.stand.slice(11, 16) : '?'));
    out.push('Ampel: ' + F.ampel + ' (' + F.red.length + ' rot, ' + F.doc.length + ' für Doc, ' + F.yellow.length + ' gelb)');
    const block = (title, list) => { if (list.length) { out.push(''); out.push(title); list.forEach(l => out.push('- ' + l)); } };
    block('HEUTE ' + dm(ymd(now)) + ':', F.today);
    block('MORGEN ' + dm(addDays(ymd(now), 1)) + ':', F.tomorrow);
    block('BRAUCHT DEINE ENTSCHEIDUNG:', F.doc);
    block('WARTET:', F.wait);
    block('ROT:', F.red);
    block('GELB:', F.yellow);
    block('HINWEISE:', F.hinweis);
    block('OHNE TERMIN:', F.noTermin);
    if (F.counts.length) { out.push(''); out.push('ABGLEICH:'); F.counts.forEach(c => out.push('- ' + (c.ok ? '✓ ' : '✗ ') + c.label + ': ' + c.text)); }
    if (!opts.briefing) {
        block('ORT-PLAN:', F.info);
        out.push('');
        out.push('FÄLLE (Schritte: erkannt · Entschuldigung · Termin · informiert · Bogen · gedruckt · abgelegt · geschrieben · korrigiert · Note;  ✓ erledigt  · offen  ? unbelegt  – entfällt)');
        for (const t of data.termine || []) {
            const mine = (data.faelle || []).filter(c => c.termin === t.id);
            out.push(t.schule + ' ' + dm(t.datum) + ' ' + (t.zeit || '') + ' ' + (t.ort || '') + ':' + (mine.some(c => !dropped(c)) ? '' : ' keine Fälle (verlegt/erledigt)'));
            mine.forEach(c => out.push(caseLine(c, t, names)));
        }
        const free = (data.faelle || []).filter(c => !c.termin && !closed(c));
        const doneFree = (data.faelle || []).filter(c => !c.termin && closed(c));
        if (free.length) { out.push('ohne Termin:'); free.forEach(c => out.push(caseLine(c, null, names) + (c.termin_plan && c.termin_plan.datum ? ' · Plan ' + dm(c.termin_plan.datum) : ''))); }
        if (doneFree.length) { out.push('erledigt (ohne Termin-Eintrag):'); doneFree.forEach(c => out.push(caseLine(c, null, names))); }
    } else {
        const place = F.info.filter(l => /Ort ok/.test(l));
        if (place.length) { out.push(''); out.push('ORT-PLAN (aus deinem Stundenplan):'); place.forEach(l => out.push('- ' + l)); }
        out.push('');
        out.push('(Prüfskript tools/nachschreiben-check.mjs; Namen nur als Initialen. Die vollständige Liste liegt privat auf dem Mac.)');
    }
    return out.join('\n');
}

/* ---------- setze: change one step, keep the old value in verlauf.jsonl ---------- */

function setStep(file, o) {
    const [, id, step, status] = o._;
    if (!id || !step || !status) throw new Error('setze <FALL|TERMIN> <schritt|aufgabe|entscheidung> <status> [--beleg …] [--wer …]');
    const raw = fs.readFileSync(file, 'utf8');
    const data = JSON.parse(raw);
    const c = (data.faelle || []).find(x => x.id === id);
    const t = (data.termine || []).find(x => x.id === id);
    let target, old;
    if (c && step === 'entscheidung') {
        old = c.entscheidung; c.entscheidung = { ...(c.entscheidung || {}), status, ...(o.text ? { text: o.text } : {}), zeit: o.zeit || localNow() }; target = c.entscheidung;
    } else if (c) {
        if (!STEPS.includes(step) && !EXTRA_STEPS.includes(step)) throw new Error('unbekannter Schritt ' + step + ' (' + STEPS.concat(EXTRA_STEPS).join(', ') + ')');
        if (!STATUS.includes(status)) throw new Error('Status ' + STATUS.join(' | '));
        if (status === 'erledigt' && !o.beleg) throw new Error('erledigt nur mit --beleg (sonst unbelegt)');
        c.schritte = c.schritte || {}; old = c.schritte[step];
        c.schritte[step] = { status, ...(o.zeit || status === 'erledigt' ? { zeit: o.zeit || localNow() } : {}), ...(o.wer ? { wer: o.wer } : {}), ...(o.beleg ? { beleg: o.beleg } : {}), ...(o.detail ? { detail: o.detail } : {}) };
        target = c.schritte[step];
    } else if (t) {
        const a = (t.aufgaben || []).find(x => x.id === step);
        if (!a) throw new Error('Termin ' + id + ' hat keine Aufgabe ' + step + ' (' + (t.aufgaben || []).map(x => x.id).join(', ') + ')');
        if (!STATUS.includes(status)) throw new Error('Status ' + STATUS.join(' | '));
        if (status === 'erledigt' && !o.beleg) throw new Error('erledigt nur mit --beleg (sonst unbelegt)');
        old = { ...a };
        Object.assign(a, { status }, o.beleg ? { beleg: o.beleg } : {}, o.wer ? { wer: o.wer } : {}, o.detail ? { detail: o.detail } : {},
            status === 'erledigt' ? { erledigt_um: o.zeit || localNow() } : {});
        target = a;
    } else throw new Error('kein Fall/Termin ' + id);
    data.stand = localNow();
    const dir = path.dirname(file);
    fs.writeFileSync(path.join(dir, 'faelle.vorher.json'), raw);         // one step back, always
    fs.writeFileSync(file + '.tmp', JSON.stringify(data, null, 2) + '\n');
    fs.renameSync(file + '.tmp', file);
    fs.appendFileSync(path.join(dir, 'verlauf.jsonl'), JSON.stringify({ zeit: new Date().toISOString(), wer: o.wer || os.userInfo().username, id, schritt: step, alt: old || null, neu: target }) + '\n');
    return id + ' ' + step + ' → ' + status;
}

/* ---------- main ---------- */

async function main() {
    const o = parseArgs(process.argv.slice(2));
    const file = expand(o.faelle) || DEFAULT_FILE;
    if (o._[0] === 'setze') { console.log(setStep(file, o)); return; }
    if (!fs.existsSync(file)) { console.log('Fall-Liste nicht gefunden: ' + file); return; }
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    const now = o.jetzt ? new Date(o.jetzt) : o.tag ? at(o.tag, '05:00') : new Date();
    if (isNaN(now)) throw new Error('ungültige Zeit');
    const F = await check(data, now, o);
    const out = o.json ? JSON.stringify(F, null, 2) : report(data, F, now, o);
    console.log(o.namen ? out : mask(data, out));
}

main().catch(e => { console.log('NACHSCHREIBEN-PRÜFUNG FEHLGESCHLAGEN: ' + (e && e.message || e)); process.exit(1); });
