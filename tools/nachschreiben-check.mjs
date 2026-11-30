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
//   R5 count check: cases = named sheets in the print PDF = cover sheet = DocCal texts, and exactly one print file per
//      appointment on the Desktop; stale DocCal phrases ("Bogen fehlt", "noch zu erstellen") are flagged
//   R6 sheet check: every sheet starts on a front page, carries the pupil's name (Doc, 30.11.2026: make-up sheets only
//      with the name, no codes), a different version than the original where both are known
//   R7/R8 overdue steps, and after the appointment: "Bögen zurück?"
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
const STATUS = ['erledigt', 'offen', 'unbelegt', 'entfällt'];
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
    const file = school === 'FO' ? 'nachschreiben-fo.json' : 'nachschreiben.json';
    const d = JSON.parse(fs.readFileSync(path.join(PLAN_DIR, file), 'utf8'));
    return (d.zeilen || []).filter(z => z.d && (!z.art || z.art === 'termin')).map(z => z.d).sort();
}

/* ---------- the print PDF ---------- */

// the 05:00 launchd run has a short PATH (/opt/homebrew/bin:/usr/bin:/bin) - poppler lives in /usr/local/bin on this Mac
const PDFTOTEXT = ['/usr/local/bin/pdftotext', '/opt/homebrew/bin/pdftotext'].find(p => fs.existsSync(p)) || 'pdftotext';
function readPdf(file) {
    const r = spawnSync(PDFTOTEXT, ['-layout', file, '-'], { encoding: 'utf8', timeout: 30000 });
    if (r.error || r.status !== 0) throw new Error('pdftotext: ' + (r.error ? r.error.message : r.stderr.trim().slice(0, 120)));
    const pages = r.stdout.split('\f');
    if (pages.length && !pages[pages.length - 1].trim()) pages.pop();
    const sheets = [];
    let cover = null;
    pages.forEach((p, i) => {
        const lines = p.split('\n').filter(l => l.trim());
        const first = (lines[0] || '').trim();
        if (/^Kurs:/.test(first)) {
            const nl = lines.slice(0, 16).find(l => /^\s*Name:/.test(l)) || '';
            let raw = nl.replace(/^\s*Name:\s*/, '').split(/\s{2,}/)[0].trim();
            let klasse = '';
            const m1 = raw.match(/^(.*?)\s*·\s*(\S+)$/), m2 = raw.match(/^(.*?)\s*\(([^)]+)\)$/);
            if (m1) { raw = m1[1]; klasse = m1[2]; } else if (m2) { raw = m2[1]; klasse = m2[2]; }
            if (/^_+$/.test(raw) || /^Erreichte/.test(raw)) raw = '';
            const code = lines.slice(0, 16).some(l => /^\s*Code:/.test(l));
            sheets.push({ page: i + 1, name: raw, klasse, code });
        }
        if (i === 0 && /Gesamt:/.test(p)) {
            const g = p.match(/Gesamt:\s*(\d+)\s*Personen\s*·\s*(\d+)\s*Bögen\s*\(davon\s*(\d+)\s*Reserve/);
            cover = { text: p, personen: g ? +g[1] : null, boegen: g ? +g[2] : null, reserven: g ? +g[3] : null };
        }
    });
    return { pages: pages.length, sheets, cover };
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
    const F = { red: [], yellow: [], info: [], today: [], tomorrow: [], doc: [], wait: [], counts: [], noTermin: [] };
    const names = !!opts.namen;
    const termine = data.termine || [];
    const faelle = data.faelle || [];
    const byTermin = id => faelle.filter(c => c.termin === id);
    const active = c => !(c.schritte && c.schritte.termin && c.schritte.termin.status === 'entfällt') && !c.entfaellt;

    // timetable span for all appointments (+ a week of slack on both sides)
    const dates = termine.map(t => t.datum).concat(today).sort();
    let pres = [], presErr = null;
    try { pres = spans(presence(addDays(today, -1), addDays(dates[dates.length - 1], 8))); } catch (e) { presErr = e.message; F.red.push('Stundenplan nicht lesbar (' + e.message + ') – Ort-Plan nicht geprüft'); }

    // DocCal texts
    const ids = termine.flatMap(t => [].concat(t.doccal && t.doccal.pruefen || [], (t.aufgaben || []).map(a => a.doccal).filter(Boolean)));
    let cal = { rows: new Map(), how: '' };
    try { cal = await docCal(ids); } catch (e) { F.yellow.push('DocCal nicht lesbar (' + e.message + ') – Texte nicht geprüft'); }

    // Desktop listing once
    let desk = null;
    const dl = spawnSync('/bin/ls', ['-1', path.join(HOME, 'Desktop')], { encoding: 'utf8', timeout: 15000 });
    if (!dl.error && dl.status === 0) desk = dl.stdout.split('\n').filter(Boolean);
    else F.yellow.push('Desktop nicht lesbar – Druckdateien nicht geprüft');

    for (const t of termine) {
        const tStart = at(t.datum, t.zeit), tEnd = at(t.datum, t.ende || t.zeit);
        const label = t.schule + ' ' + dm(t.datum) + ' ' + (t.zeit || '') + ' ' + (t.ort || '');
        const cases = byTermin(t.id).filter(active);
        const named = cases.filter(c => !c.reserve);
        const past = now > tEnd;

        // R2: the date is in the SVP list
        try {
            if (!officialDates(t.schule).includes(t.datum)) F.red.push(label + ': Datum steht NICHT in der SVP-Nachschreibliste ' + t.schule);
        } catch (e) { F.yellow.push(label + ': SVP-Nachschreibliste nicht lesbar'); }

        // R2: deadline per case
        for (const c of cases) {
            if (c.frist && t.datum > c.frist) F.red.push(label + ': ' + who(c, names) + ' – Termin nach der Frist ' + dm(c.frist));
        }

        // R3: Doc's decisions
        for (const c of cases) {
            const e = c.entscheidung || {};
            if (e.status === 'offen') F.doc.push(who(c, names) + ' (' + t.schule + ' ' + dm(t.datum) + '): ' + (e.frage || 'Entscheidung offen'));
            if (e.status === 'bedingt' && e.warte_bis) {
                const done = c.schritte && c.schritte.entschuldigt && ['erledigt', 'entfällt'].includes(c.schritte.entschuldigt.status);
                if (!done) {
                    if (today > e.warte_bis) F.red.push(who(c, names) + ': Frist für Attest/Entschuldigung (' + dm(e.warte_bis) + ') vorbei – jetzt gilt: ' + (e.text || ''));
                    else (e.warte_bis === today ? F.today : e.warte_bis === tomorrow ? F.tomorrow : F.wait)
                        .push('wartet auf Attest/Entschuldigung bis ' + dm(e.warte_bis) + ': ' + who(c, names) + (e.text ? ' – ' + e.text.replace(/^Doc \d\d\.\d\d\.:\s*/, '') : ''));
                }
            }
        }

        // unproven steps before the appointment (aggregated) and overdue ones
        const unb = {};
        for (const c of cases) {
            for (const s of STEPS) {
                const st = (c.schritte || {})[s];
                if (!st) continue;
                if (st.status === 'unbelegt') (unb[s] = unb[s] || []).push(who(c, names));
                if (st.faellig && st.status === 'offen' && now > new Date(st.faellig) && !(s === 'entschuldigt' && c.entscheidung && c.entscheidung.status === 'bedingt'))
                    F.red.push(who(c, names) + ': ' + STEP_LABEL[s] + ' überfällig (fällig ' + dm(st.faellig) + ')');
            }
            if (past) {
                const g = (c.schritte || {}).geschrieben || {};
                if (g.status !== 'erledigt' && g.status !== 'entfällt') F.red.push(label + ': ' + who(c, names) + ' – geschrieben? Bogen zurück? (kein Beleg)');
            }
        }
        for (const [s, list] of Object.entries(unb)) {
            if (s === 'geschrieben' && !past) { list.forEach(w => F.yellow.push(label + ': ' + w + ' – angeblich schon geschrieben, unbelegt')); continue; }
            F.yellow.push(label + ': ' + STEP_LABEL[s] + ' unbelegt bei ' + list.length + ' von ' + cases.length + (s === 'entschuldigt' ? ' (vor der Note klären)' : '') + (names || list.length <= 4 ? ': ' + list.join(', ') : ''));
        }

        // tasks: overdue, today, tomorrow, R1 place
        const daySpans = (d, site) => pres.filter(s => s.day === d && s.site === site);
        for (const a of t.aufgaben || []) {
            const due = a.tag ? at(a.tag, a.zeit || '23:59') : a.faellig ? new Date(a.faellig) : null;
            const open = !['erledigt', 'entfällt'].includes(a.status);
            const what = a.was + (a.an ? ' an ' + a.an : '') + (a.wo ? ' (' + a.wo + ')' : '');
            if (open && due && now > due && (!a.tag || a.tag < today || (a.tag === today && a.zeit && now > due)))
                F.red.push(label + ': ' + what + ' überfällig (' + (a.tag ? dm(a.tag) + (a.zeit ? ' ' + a.zeit : '') : dm(a.faellig)) + ')' + (a.status === 'unbelegt' ? ' – unbelegt' + (a.detail ? ': ' + a.detail : '') : ''));
            else if (open && a.status === 'unbelegt') F.yellow.push(label + ': ' + what + ' unbelegt' + (a.detail ? ' – ' + a.detail : ''));
            const dayKey = a.tag || (a.faellig ? a.faellig.slice(0, 10) : null);
            if (open && dayKey === today) F.today.push((a.zeit ? a.zeit + ' ' : '') + what + ' – für ' + label + (a.detail ? ' · ' + a.detail : ''));
            if (open && dayKey === tomorrow) F.tomorrow.push((a.zeit ? a.zeit + ' ' : '') + what + ' – für ' + label + (a.detail ? ' · ' + a.detail : ''));

            // R1: is Doc where the task needs him?
            if (presErr || !a.tag || !a.standort || !open) continue;
            const need = a.was === 'drucken' ? 'KES' : a.standort;
            if (a.was === 'drucken' && a.standort !== 'KES') F.red.push(label + ': drucken ist für ' + a.standort + ' geplant – gedruckt wird nur in KES');
            const sp = daySpans(a.tag, need);
            if (!sp.length) {
                F.red.push(label + ': ' + a.was + ' am ' + dm(a.tag) + ' geplant, aber laut Stundenplan bist du dann nicht in ' + need);
            } else if (a.zeit && !sp.some(x => at(a.tag, a.zeit) >= new Date(+x.start - 3600000) && at(a.tag, a.zeit) <= new Date(+x.end + 1800000))) {
                F.red.push(label + ': ' + a.was + ' ' + dm(a.tag) + ' um ' + a.zeit + ' geplant, aber dann bist du nicht in ' + need + ' (dort: ' + sp.map(spanText).join(', ') + ')');
            } else if (['ablegen', 'übergeben'].includes(a.was) && (a.tag > t.datum || (a.tag === t.datum && sp[0].start >= tStart))) {
                F.red.push(label + ': ' + a.was + ' erst ' + dm(a.tag) + ' – zu spät für den Termin');
            } else if (/zurück/.test(a.was) && a.tag < t.datum) {
                F.red.push(label + ': ' + a.was + ' vor dem Termin geplant');
            } else {
                F.info.push(label + ': ' + a.was + ' ' + dm(a.tag) + ' – Ort ok (' + spanText(sp[0]) + ')');
            }
        }
        // R1: the latest possible days, computed backwards from the appointment
        if (!presErr && !past) {
            const site = t.standort;
            const before = pres.filter(s => s.site === site && s.start < tStart && s.end > now);
            const lastAt = before[before.length - 1];
            const plan = (t.aufgaben || []).find(a => a.was === 'ablegen' || a.was === 'übergeben');
            const druck = (t.aufgaben || []).find(a => a.was === 'drucken');
            if (!lastAt) F.red.push(label + ': bis zum Termin bist du laut Stundenplan nicht mehr in ' + site + ' – Bögen kommen nicht hin. Erst jetzt: Bitte an Sekretariat/Aufsicht (nur mit deinem Wort)');
            else {
                const kes = pres.filter(s => s.site === 'KES' && s.start <= lastAt.end && s.end > now && s.day <= lastAt.day);
                const lastKes = kes[kes.length - 1];
                if (!lastKes && druck && druck.status !== 'erledigt') F.red.push(label + ': vor dem letzten ' + site + '-Tag (' + dm(lastAt.day) + ') bist du nicht mehr in KES – Druck nicht möglich');
                if (plan && plan.tag && plan.tag < lastAt.day) F.info.push(label + ': ' + plan.was + ' ginge auch noch ' + dm(lastAt.day) + ' (' + spanText(lastAt) + ')');
                if (druck && druck.tag && lastKes && druck.tag > lastKes.day) F.red.push(label + ': drucken ' + dm(druck.tag) + ' ist nach dem letzten passenden KES-Tag ' + dm(lastKes.day));
            }
        }

        // the appointment itself today / tomorrow
        const tl = (t.zeit || '') + ' Nachschreiben ' + t.schule + ' ' + (t.ort || '') + ' · Aufsicht: ' + (t.aufsicht || '?') + (t.doc_dabei ? '' : ' (du bist nicht dabei)') +
            ' · ' + named.length + (named.length === 1 ? ' Fall' : ' Fälle') + (names || named.length <= 4 ? ': ' + named.map(c => who(c, names) + ' ' + (c.leistung || '')).join(', ') : '');
        if (t.datum === today) F.today.push(tl);
        if (t.datum === tomorrow) F.tomorrow.push(tl);

        // R5/R6: the print file
        const file = expand(t.druckdatei);
        let pdf = null;
        if (!t.druckdatei) { if (!past) F.red.push(label + ': keine Druckdatei hinterlegt'); }
        else if (!fs.existsSync(file)) { if (!past) F.red.push(label + ': Druckdatei fehlt: ' + t.druckdatei); }
        else {
            try { pdf = readPdf(file); } catch (e) { F.red.push(label + ': Druckdatei nicht lesbar (' + e.message + ')'); }
        }
        if (pdf) {
            const nm = pdf.sheets.filter(s => s.name), rs = pdf.sheets.filter(s => !s.name);
            const want = new Map(named.map(c => [norm(c.name), c]));
            const got = new Set(nm.map(s => norm(s.name)));
            const missing = named.filter(c => !got.has(norm(c.name)));
            const extra = nm.filter(s => !want.has(norm(s.name)));
            const odd = pdf.sheets.filter(s => s.page % 2 === 0);
            const coded = pdf.sheets.filter(s => s.code);
            const wantRes = t.reserven || 0;
            let ok = true;
            if (missing.length) { ok = false; F.red.push(label + ': Bogen fehlt im Druck-PDF für ' + missing.map(c => who(c, names)).join(', ')); }
            if (extra.length) { ok = false; F.red.push(label + ': Bogen im Druck-PDF ohne Fall: ' + extra.map(s => (names ? s.name : s.name.split(/\s+/).map(w => w[0] + '.').join(' ')) + ' (S. ' + s.page + ')').join(', ')); }
            if (rs.length !== wantRes) { ok = false; F.red.push(label + ': ' + rs.length + ' Reservebögen im PDF, erwartet ' + wantRes); }
            if (odd.length) { ok = false; F.red.push(label + ': Bogen beginnt auf einer Rückseite (S. ' + odd.map(s => s.page).join(', ') + ') – zweiseitig falsch'); }
            if (coded.length) { ok = false; F.red.push(label + ': ' + coded.length + ' Bogen mit Code-Feld – Nachschreibbögen tragen nur den Namen (Doc 30.11.)'); }
            for (const s of nm) {
                const c = want.get(norm(s.name));
                if (c && s.klasse && c.klasse && !norm(s.klasse).includes(norm(c.klasse))) { ok = false; F.red.push(label + ': ' + who(c, names) + ' – Klasse im Kopf „' + s.klasse + '“'); }
            }
            for (const c of cases) if (c.original_fassung && c.fassung && norm(c.fassung).startsWith(norm(c.original_fassung))) { ok = false; F.red.push(label + ': ' + who(c, names) + ' bekäme dieselbe Fassung wie im Original'); }
            if (t.deckblatt) {
                const cv = pdf.cover;
                if (!cv) { ok = false; F.red.push(label + ': Deckblatt fehlt oder ohne „Gesamt:“-Zeile'); }
                else {
                    if (cv.personen !== named.length || cv.boegen !== pdf.sheets.length || cv.reserven !== rs.length) {
                        ok = false; F.red.push(label + ': Deckblatt sagt ' + cv.personen + ' Personen / ' + cv.boegen + ' Bögen / ' + cv.reserven + ' Reserven, richtig: ' + named.length + ' / ' + pdf.sheets.length + ' / ' + rs.length);
                    }
                    const absent = named.filter(c => !norm(cv.text).includes(norm(c.name)));
                    if (absent.length) { ok = false; F.red.push(label + ': Deckblatt nennt nicht ' + absent.map(c => who(c, names)).join(', ')); }
                }
            }
            F.counts.push({ label, ok, text: named.length + (named.length === 1 ? ' Fall' : ' Fälle') + ' = ' + nm.length + ' Namensbögen' + (rs.length ? ' + ' + rs.length + ' Reserve' : '') +
                (pdf.cover ? ' = Deckblatt (' + pdf.cover.personen + '/' + pdf.cover.boegen + '/' + pdf.cover.reserven + ')' : '') + ' · ' + pdf.pages + ' S. = ' + Math.ceil(pdf.pages / 2) + ' Blatt' });

            // R5: DocCal texts tell the same numbers, name everybody, nothing stale
            const idsT = [].concat(t.doccal && t.doccal.pruefen || [], (t.aufgaben || []).map(a => a.doccal).filter(Boolean));
            const bad = [];
            for (const id of [...new Set(idsT)]) {
                const ev = cal.rows.get(Number(id));
                if (!ev) { if (cal.rows.size) bad.push('DocCal ' + id + ' nicht gefunden'); continue; }
                const txt = (ev.title || '') + '\n' + (ev.notes || '');
                if (STALE.test(txt)) bad.push('DocCal ' + id + ': veralteter Text „' + txt.match(STALE)[0] + '“');
                for (const cl of claims(txt)) {
                    const expect = cl.kind === 'personen' ? named.length : cl.kind === 'boegen' ? pdf.sheets.length : cl.kind === 'seiten' ? pdf.pages
                        : cl.kind === 'blatt' ? Math.ceil(pdf.pages / 2)
                            : cl.kind === 'klasse' ? named.filter(c => cl.klasse.split('/').some(k => norm(c.klasse) === norm(k))).length : null;
                    if (expect !== null && cl.n !== expect) bad.push('DocCal ' + id + ': „' + cl.snip + '“ – richtig wäre ' + expect);
                }
                const a = (t.aufgaben || []).find(x => Number(x.doccal) === Number(id));
                if (a && a.tag && ev.starts_at && ymd(new Date(ev.starts_at)) !== a.tag) bad.push('DocCal ' + id + ' steht am ' + dm(ymd(new Date(ev.starts_at))) + ', Aufgabe „' + a.was + '“ ist für ' + dm(a.tag) + ' geplant');
            }
            const main = cal.rows.get(Number(t.doccal && t.doccal.termin));
            if (main) {
                const txt = norm((main.title || '') + ' ' + (main.notes || ''));
                const absent = named.filter(c => !txt.includes(norm(String(c.name).split(/\s+/)[0])));
                if (absent.length) bad.push('DocCal ' + main.id + ' nennt nicht: ' + absent.map(c => who(c, names)).join(', '));
            }
            if (bad.length) { bad.forEach(b => F.red.push(label + ': ' + b)); F.counts[F.counts.length - 1].ok = false; }
            else if (cal.rows.size) F.counts[F.counts.length - 1].text += ' = DocCal (' + cal.how + ')';
        }

        // R5: exactly one print file for this appointment on the Desktop
        if (desk && t.druckdatei && !past) {
            const tok = t.schule === 'FO' ? /(^|[-_ ])fo([-_ ]|$)/i : /(^|[-_ ])bgy([-_ ]|$)/i;
            const mine = path.basename(file);
            const others = desk.filter(n => /nachschreib/i.test(n) && tok.test(n) && n !== mine);
            if (others.length) F.red.push(label + ': weitere Nachschreib-Datei(en) auf dem Desktop: ' + others.join(', ') + ' – genau eine Druckdatei je Termin');
            if (!desk.includes(mine)) F.red.push(label + ': Druckdatei liegt nicht lose auf dem Desktop');
        }
    }

    // cases without an appointment (R2)
    for (const c of faelle.filter(c => !c.termin && active(c))) {
        let next = [];
        try { next = officialDates(c.schule || 'BGY').filter(d => d >= today && (!c.frist || d <= c.frist)).slice(0, 4); } catch (e) { /* list missing */ }
        const line = who(c, names) + ' ' + (c.leistung || '') + ': kein Termin · Frist ' + (c.frist ? dm(c.frist) : '?') +
            (c.frist_hinweis ? ' (' + c.frist_hinweis + ')' : '') + (next.length ? ' · mögliche ' + (c.schule || 'BGY') + '-Termine: ' + next.map(dm).join(', ') : ' · KEIN Termin mehr vor der Frist');
        F.noTermin.push(line);
        if (c.frist && today > c.frist) F.red.push(who(c, names) + ': Frist ' + dm(c.frist) + ' ohne Termin verstrichen');
        if (c.entscheidung && c.entscheidung.status === 'offen') F.doc.push(who(c, names) + ': ' + (c.entscheidung.frage || 'Entscheidung offen'));
    }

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
            const a = (t && t.aufgaben || []).find(x => s === 'gedruckt' ? x.was === 'drucken' : (x.was === 'ablegen' || x.was === 'übergeben'));
            return a ? a.status : ((c.schritte || {})[s] || {}).status || 'offen';
        }
        return ((c.schritte || {})[s] || {}).status || 'offen';
    };
    const marks = STEPS.map(s => MARK[st(s)] || '·').join('');
    const firstOpen = STEPS.find(s => !['erledigt', 'entfällt'].includes(st(s)));
    const e = c.entscheidung || {};
    const tail = e.status === 'offen' ? ' ← DOC ENTSCHEIDET' : e.status === 'bedingt' ? ' ← bedingt bis ' + dm(e.warte_bis) : '';
    return '  ' + c.id + ' ' + who(c, names).padEnd(names ? 26 : 14) + ' [' + marks + '] ' + (c.leistung || '') + (c.reserve ? ' (Reserve)' : '') +
        (firstOpen ? ' · nächster: ' + STEP_LABEL[firstOpen] + (st(firstOpen) === 'unbelegt' ? ' (unbelegt)' : '') : ' · fertig') + tail;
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
    block('OHNE TERMIN:', F.noTermin);
    if (F.counts.length) { out.push(''); out.push('ABGLEICH:'); F.counts.forEach(c => out.push('- ' + (c.ok ? '✓ ' : '✗ ') + c.label + ': ' + c.text)); }
    if (!opts.briefing) {
        block('ORT-PLAN:', F.info);
        out.push('');
        out.push('FÄLLE (Schritte: erkannt · Entschuldigung · Termin · informiert · Bogen · gedruckt · abgelegt · geschrieben · korrigiert · Note;  ✓ erledigt  · offen  ? unbelegt  – entfällt)');
        for (const t of data.termine || []) {
            out.push(t.schule + ' ' + dm(t.datum) + ' ' + (t.zeit || '') + ' ' + (t.ort || '') + ':');
            (data.faelle || []).filter(c => c.termin === t.id).forEach(c => out.push(caseLine(c, t, names)));
        }
        const free = (data.faelle || []).filter(c => !c.termin);
        if (free.length) { out.push('ohne Termin:'); free.forEach(c => out.push(caseLine(c, null, names))); }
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
        if (!STEPS.includes(step)) throw new Error('unbekannter Schritt ' + step + ' (' + STEPS.join(', ') + ')');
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
