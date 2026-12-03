// Has every pupil got the corrected test back, with the model solution? (Doc, 03.12.2026, after a BGY26 pupil said she
// never got anything back: "Wenn wir eine Klassenarbeit oder einen Test schreiben und die online korrigieren, möchte
// ich, dass die danach die korrigierten Versionen kriegen und die Musterlösung ... Das darf auch nie wieder passieren."
// BGySO § 16: back within three weeks.) Read-only: nothing is ever written to WebUntis, the plan or any send log.
//
//   node tools/rueckgabe-abgleich.js [--line | --briefing | --voll] [--tag YYYY-MM-DD] [--cache]
//   node tools/webuntis.js rueckgabe ...            the same (this file runs inside webuntis.js for the login)
//
// The tests: Doc's own exams in WebUntis (getExams2017 - date, classes, name; no pupil fields), written before the day
// of the check. Exams of the same day with the same name are ONE test (05.11. Leistungstest KI BGY24 + BGY25).
// Every live fetch keeps that list in ~/Library/Caches/forloop/rueckgabe-pruefungen.json (no names in it), which
// --cache and the 05:00 briefing read instead of logging in again.
//
// The proof: versandprotokoll.json in a test folder (OneDrive, never in a repo), written by testkorrektur/tk.py senden
// after every mail; only "echt" runs and mails with status "gesendet" count. A log names its test by
//   "pruefung" (the original test day, explicit) or "datum" (the day in the test name) and "klassen";
//   "nachschreiben": true = a make-up folder - it belongs to the earlier test of the same classes whose name fits best.
// Another tool may write the same shape: { test, datum, pruefung, klassen, nachschreiben,
//   laeufe: [{ modus: "echt", mails: [{ name, code, status: "gesendet", zeit }], uebersprungen: [{ name, grund }] }] }.
//
// Who must get it back: the class lists in klassenlisten/<klasse>.csv (Untis export, gitignored) of the exam's
// classes, minus the pupils of klassenlisten/rueckgabe-ausnahmen.txt, minus the make-up cases of that test in
// ~/Documents/nachschreiben/faelle.json (they run on their own clock, see below). Names are matched as tolerantly as in
// the talk check (tools/vortrag-abgleich.js). rueckgabe-ausnahmen.txt - on this Mac only, it holds names:
//   BGY26: - Vorname Nachname           this pupil gets nothing back from BGY26 tests (left, no grade, ...)
//   BGY26 17.11.: - Vorname Nachname    ... only from the test of 17.11.;  "ab 17.11." = from that test on
//   FOS25-1: Name im Protokoll = Name in der Klassenliste      a spelling;  "*" = every class
// Lines starting with # are comments.
//
// Make-ups: a case of faelle.json (klasse + original date) that is written and corrected needs its own return, counted
// from the day it was written. Proof: its name in a send log of that test - or the case's step "rueckgabe" set to
// "erledigt" (paper handed back; only via `node tools/nachschreiben-check.mjs setze <FALL> rueckgabe erledigt --beleg …`).
// A dropped case (not written) needs nothing.
//
// A test counts as returned when every pupil who must get it back is in a send log. Make-ups of a test that is
// otherwise back are listed on their own ("Nachschreiber offen").
//
// Output: --line one line for the 18:00 app "WebUntis holen" ("RÜCKGABE: ...", exit 1 while something is open);
// --briefing short lines for the 05:00 briefing (from day 10 "Rückgabe offen", from day 21 "Frist BGySO § 16
// überschritten"); without a flag one block per test with initials; --voll the same with full names (Doc's Mac only).
// A failure says so in its line - silence would read as "all fine".

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const V = require('./vortrag-abgleich.js');

const REPO = path.join(__dirname, '..');
const HOME = os.homedir();
const LISTS = path.join(REPO, 'klassenlisten');
const EXCEPT_FILE = path.join(LISTS, 'rueckgabe-ausnahmen.txt');
const FAELLE = path.join(HOME, 'Documents', 'nachschreiben', 'faelle.json');
const ROOTS = [path.join(HOME, 'Library', 'CloudStorage', 'OneDrive-PrivateSchuleIBBgGmbHDresden')];
const CACHE = path.join(HOME, 'Library', 'Caches', 'forloop', 'rueckgabe-pruefungen.json');
const PROTOKOLL = 'versandprotokoll.json';
const TEACHER_ID = 1581;   // AlvMic
const FRIST = 21;          // BGySO § 16: three weeks
const RED_FROM = 10;       // the briefing asks for Doc's word from day 10
const CACHE_DAYS = 7;      // the briefing trusts a cached exam list this long

const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const pad = n => String(n).padStart(2, '0');
const isoOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dayOf = iso => new Date(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const addDays = (iso, n) => { const d = dayOf(iso); d.setDate(d.getDate() + n); return isoOf(d); };
const daysBetween = (a, b) => Math.round((dayOf(b) - dayOf(a)) / 86400000);
const dm = iso => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.`;
const wdm = iso => `${WD[dayOf(iso).getDay()]} ${dm(iso)}`;
const isIso = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));

// ---------- classes ----------

const up = s => String(s || '').trim().toUpperCase();
// "BGY26" (faelle.json, a test name) is the class of "BGY26-1" and "BGY26-2" (WebUntis, class lists)
const sameClass = (a, b) => { a = up(a); b = up(b); return a === b || a.startsWith(b + '-') || b.startsWith(a + '-'); };
const overlap = (as, bs) => as.some(a => bs.some(b => sameClass(a, b)));
// "BGY26-1+BGY26-2" -> "BGY26-1+2"
function classLabel(klassen) {
    const out = [];
    for (const k of klassen) {
        const m = /^(.*-)(\d+)$/.exec(k);
        const prev = out[out.length - 1];
        if (m && prev && prev.startsWith(m[1]) && /^(.*-)[\d+]+$/.test(prev)) out[out.length - 1] = prev + '+' + m[2];
        else out.push(k);
    }
    return out.join('+');
}

// significant words of a test name - "Klassenarbeit KI Informatik BGY26 - Nachschreiben (Montag, 23.11.2026)"
function titleWords(s) {
    return new Set(V.norm(s).split(/[^a-z0-9]+/).filter(w => w.length >= 2 && !/^\d+$/.test(w)));
}
const titleFit = (a, b) => { const B = titleWords(b); return [...titleWords(a)].filter(w => B.has(w)).length; };

// ---------- the tests ----------

// exams of the same day with the same name are one test; only days before `asOf` (a test written today is not back)
function groupTests(exams, asOf) {
    const by = new Map();
    for (const e of exams.filter(e => isIso(e.date) && e.date < asOf)) {
        const key = e.date + '|' + V.norm(e.name);
        if (!by.has(key)) by.set(key, { key, date: e.date, name: e.name, klassen: [], exams: [] });
        const t = by.get(key);
        t.exams.push(e);
        for (const k of e.klassen) if (!t.klassen.includes(k)) t.klassen.push(k);
    }
    return [...by.values()].map(t => ({ ...t, klassen: t.klassen.sort() })).sort((a, b) => a.date.localeCompare(b.date) || a.name.localeCompare(b.name));
}
const testTitle = t => `${dm(t.date)} ${t.name} ${classLabel(t.klassen)}`;

// ---------- send logs ----------

function findLogs(roots, maxDepth = 8) {
    const out = [];
    const walk = (dir, depth) => {
        let list;
        try { list = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
        for (const f of list) {
            if (f.name.startsWith('.') || f.name.startsWith('_') || f.name === 'node_modules') continue;
            const p = path.join(dir, f.name);
            if (f.isDirectory() && depth < maxDepth) walk(p, depth + 1);
            else if (f.isFile() && f.name === PROTOKOLL) out.push(p);
        }
    };
    for (const r of roots) if (fs.existsSync(r)) walk(r, 0);
    return out.sort();
}

// one log as the check needs it: who got it (echt + gesendet), who was skipped and never got it later
function readLog(raw, file) {
    const runs = (raw.laeufe || []).filter(r => r.modus === 'echt');
    const sent = new Map();
    for (const r of runs) {
        for (const m of r.mails || []) {
            if (m.status !== 'gesendet' || !String(m.name || '').trim()) continue;
            const k = V.norm(m.name);
            if (!sent.has(k)) sent.set(k, { name: m.name.trim(), code: m.code || '', zeit: m.zeit || r.ende || r.start || '', nachgetragen: !!r.nachgetragen });
        }
    }
    const skipped = new Map();
    for (const r of runs) {
        for (const u of r.uebersprungen || []) {
            const k = V.norm(u.name);
            if (k && !sent.has(k)) skipped.set(k, { name: String(u.name).trim(), grund: u.grund || '' });
        }
    }
    const klassen = (Array.isArray(raw.klassen) ? raw.klassen : []).map(String);
    return {
        file, test: raw.test || path.basename(path.dirname(file)), datum: isIso(raw.datum) ? raw.datum : null,
        pruefung: isIso(raw.pruefung) ? raw.pruefung : null, klassen, nachschreiben: !!raw.nachschreiben,
        sent: [...sent.values()], skipped: [...skipped.values()], runs: runs.length,
        nachgetragen: runs.some(r => r.nachgetragen),
    };
}

// which test a log belongs to: the explicit day, else the day of a regular folder, else (make-up folder) the earlier
// test of the same classes whose name fits best, at most eight weeks back
function testOfLog(log, tests) {
    const cands = log.klassen.length ? tests.filter(t => overlap(log.klassen, t.klassen)) : tests;
    const best = list => list.slice().sort((a, b) => titleFit(log.test, b.name) - titleFit(log.test, a.name) || b.date.localeCompare(a.date))[0] || null;
    if (log.pruefung) return best(cands.filter(t => t.date === log.pruefung));
    if (!log.nachschreiben && log.datum) return best(cands.filter(t => t.date === log.datum));
    if (log.nachschreiben && log.datum) {
        const earlier = cands.filter(t => t.date < log.datum && daysBetween(t.date, log.datum) <= 56 && titleFit(log.test, t.name) > 0);
        return best(earlier);
    }
    return null;
}

// ---------- exceptions and spellings ----------

function parseExceptions(text, schoolYearStart) {
    const out = [];
    const toIso = (d, m, y) => {
        const year = y ? +(y.length === 2 ? '20' + y : y) : (+m >= 8 ? schoolYearStart : schoolYearStart + 1);
        return `${year}-${pad(+m)}-${pad(+d)}`;
    };
    String(text || '').split(/\r?\n/).forEach((raw, n) => {
        const line = raw.replace(/\s+#.*$/, '').trim();
        if (!line || line.startsWith('#')) return;
        const m = /^([^:]+?)(?:\s+(ab\s+)?(\d{1,2})\.(\d{1,2})\.(\d{2,4})?)?\s*:\s*(.+)$/.exec(line);
        if (!m) { out.push({ bad: `Zeile ${n + 1}: „Klasse[ TT.MM.]: …“ erwartet` }); return; }
        const scope = m[1].trim() === '*' ? ['*'] : m[1].split(/[\s/+,]+/).map(up).filter(Boolean);
        const date = m[3] ? toIso(m[3], m[4], m[5]) : null;
        const rule = { scope, date: m[2] ? null : date, from: m[2] ? date : null };
        const rest = m[6].trim();
        if (rest.startsWith('-')) { out.push({ ...rule, skip: V.tokens(rest.slice(1)) }); return; }
        const eq = rest.split('=');
        if (eq.length !== 2 || !eq[0].trim() || !eq[1].trim()) { out.push({ bad: `Zeile ${n + 1}: „- Name“ oder „Protokoll = Klassenliste“ erwartet` }); return; }
        out.push({ ...rule, from_: V.tokens(eq[0]), to: V.tokens(eq[1]) });
    });
    return out;
}
const ruleFits = (r, t) => (r.scope[0] === '*' || overlap(r.scope, t.klassen))
    && (!r.date || r.date === t.date) && (!r.from || t.date >= r.from);

// ---------- matching names ----------

// the one pupil a name stands for: { p, sure } or null; ambiguous -> { many }
function whoIs(name, pupils, aliases) {
    let tok = V.tokens(name);
    const a = aliases.find(r => r.from_.join(' ') === tok.join(' '));
    if (a) tok = a.to.slice();
    const scored = pupils.map(p => ({ p, f: V.fitPupil(tok, p) })).filter(x => x.f > 0);
    const sure = scored.filter(x => x.f === 2), near = scored.filter(x => x.f === 1);
    if (sure.length === 1) return { p: sure[0].p, sure: true };
    if (sure.length > 1) return { many: sure.map(x => x.p) };
    if (near.length === 1) return { p: near[0].p, sure: false };
    if (near.length > 1) return { many: near.map(x => x.p) };
    return null;
}

// ---------- make-up cases ----------

const stepOf = (c, s) => ((c.schritte || {})[s] || {}).status;
const caseDropped = c => !!c.entfaellt || stepOf(c, 'termin') === 'entfällt' || stepOf(c, 'geschrieben') === 'entfällt';
const caseDue = c => !caseDropped(c) && stepOf(c, 'geschrieben') === 'erledigt'
    && (stepOf(c, 'korrigiert') === 'erledigt' || ['erledigt', 'entfällt'].includes(stepOf(c, 'note')));
function caseWritten(c, termine) {
    const z = String(((c.schritte || {}).geschrieben || {}).zeit || '').slice(0, 10);
    if (isIso(z)) return z;
    const t = (termine || []).find(x => x.id === c.termin);
    return t && isIso(t.datum) ? t.datum : c.original;
}

// ---------- the comparison ----------

/**
 * exams:   [{ date: 'YYYY-MM-DD', klassen: ['BGY24'], name, start? }]
 * logs:    readLog() results
 * lists:   { 'bgy24': pupils (V.parseClassList) } - lower-case class name -> pupils
 * rules:   parseExceptions() output
 * faelle:  faelle.json content ({ faelle, termine }) or null
 * asOf:    'YYYY-MM-DD' - the day of the check
 */
function compare({ exams, logs, lists, rules, faelle, asOf }) {
    const tests = groupTests(exams, asOf);
    const cases = (faelle && faelle.faelle) || [];
    const termine = (faelle && faelle.termine) || [];
    const usedLogs = new Set();
    const results = tests.map(t => {
        const mine = rules.filter(r => !r.bad && ruleFits(r, t));
        const aliases = mine.filter(r => r.from_);
        const missingLists = t.klassen.filter(k => !lists[k.toLowerCase()]);
        const pupils = t.klassen.flatMap(k => lists[k.toLowerCase()] || []);
        const tLogs = logs.filter(l => testOfLog(l, tests) === t);
        tLogs.forEach(l => usedLogs.add(l));

        // who is out: exceptions, make-up cases (own clock)
        const excluded = new Set();
        for (const r of mine.filter(r => r.skip)) {
            const hits = pupils.filter(p => V.fitPupil(r.skip, p) === 2);
            if (hits.length === 1) excluded.add(hits[0]);
        }
        const myCases = cases.filter(c => overlap([c.klasse], t.klassen) && c.original === t.date)
            // two tests of one class on one day: the case goes where its "leistung" fits best
            .filter(c => {
                const rivals = tests.filter(o => o !== t && o.date === t.date && overlap([c.klasse], o.klassen));
                return !rivals.some(o => titleFit(c.leistung || '', o.name) > titleFit(c.leistung || '', t.name));
            });
        const caseOf = new Map();
        for (const c of myCases) {
            const w = whoIs(c.name || '', pupils, aliases);
            if (w && w.p) caseOf.set(w.p, c);
        }

        // who got it
        const got = new Map(), extra = [], unsure = [];
        // a mail sent after the day of the check does not count yet (--tag: the check as of that day)
        const inTime = s => !isIso(String(s.zeit).slice(0, 10)) || String(s.zeit).slice(0, 10) <= asOf;
        for (const l of tLogs) {
            for (const s of l.sent.filter(inTime)) {
                const w = whoIs(s.name, pupils, aliases);
                if (w && w.p) {
                    if (!got.has(w.p)) got.set(w.p, { ...s, log: l });
                    if (!w.sure) unsure.push({ name: s.name, p: w.p });
                } else extra.push({ ...s, log: l, many: w && w.many });
            }
        }
        const skippedNames = tLogs.flatMap(l => l.skipped);
        const skipReason = p => {
            const s = skippedNames.find(x => { const w = whoIs(x.name, [p], aliases); return w && w.p; });
            return s ? s.grund : '';
        };

        const soll = pupils.filter(p => !excluded.has(p) && !caseOf.has(p));
        const missing = soll.filter(p => !got.has(p)).map(p => ({ p, grund: skipReason(p) }));
        const back = soll.length - missing.length;      // of those who must get it (make-ups count on their own)

        // make-ups: due ones need their own return
        const makeups = myCases.map(c => {
            const p = [...caseOf].find(([, x]) => x === c);
            const pupil = p ? p[0] : null;
            const sentEntry = pupil ? got.get(pupil)
                : tLogs.flatMap(l => l.sent.filter(inTime)).find(s => V.fitPupil(V.tokens(s.name), V.makePupil(...String(c.name || '').split(/\s+(?=\S+$)/), c.klasse)) === 2);
            const viaStep = stepOf(c, 'rueckgabe') === 'erledigt';
            const written = caseWritten(c, termine);
            return {
                c, pupil, written, due: caseDue(c) && written <= asOf, dropped: caseDropped(c),
                back: !!sentEntry || viaStep, how: sentEntry ? 'Versandprotokoll' : viaStep ? 'Schritt rueckgabe' : '',
                age: daysBetween(written, asOf),
            };
        });
        const openMakeups = makeups.filter(m => m.due && !m.back);
        const firstBack = [...got.values()].map(s => String(s.zeit).slice(0, 10)).filter(isIso).sort()[0] || null;
        const mainOpen = missing.length > 0 || missingLists.length > 0;
        return {
            t, logs: tLogs, pupils, soll, got, back, missing, extra, unsure, excluded: [...excluded], makeups, openMakeups,
            missingLists, firstBack, mainOpen, open: mainOpen || openMakeups.length > 0,
            age: daysBetween(t.date, asOf), frist: addDays(t.date, FRIST),
        };
    });
    const orphanLogs = logs.filter(l => !usedLogs.has(l));
    const badRules = rules.filter(r => r.bad).map(r => r.bad);
    return { results, orphanLogs, badRules, asOf };
}

// ---------- output ----------

function nameFmt(pupils, full) {
    const fmt = V.nameFmt(pupils, full);
    return p => p ? fmt(p) : '?';
}
const caseName = (c, full) => {
    const parts = String(c.name || '').trim().split(/\s+/);
    return full ? parts.join(' ') : parts.length > 1 ? `${parts.slice(0, -1).join(' ')} ${parts[parts.length - 1][0]}.` : parts[0] || c.id;
};

function lineOut(R) {
    const open = R.results.filter(r => r.mainOpen);
    const done = R.results.filter(r => !r.mainOpen);
    const lateMakeups = done.filter(r => r.openMakeups.length);
    if (!open.length && !lateMakeups.length) {
        const first = R.results[0];
        return { text: `RÜCKGABE: alles zurückgegeben` + (R.results.length ? ` (${R.results.length} ${R.results.length === 1 ? 'Test' : 'Tests'} seit ${dm(first.t.date)})` : ' (noch kein Test)'), open: false };
    }
    const parts = [];
    if (open.length) {
        const oldest = open[0];
        const late = open.filter(r => r.age >= FRIST).length;
        parts.push(`RÜCKGABE: ${open.length} offen, älteste ${dm(oldest.t.date)} (${oldest.age} ${oldest.age === 1 ? 'Tag' : 'Tage'})`
            + (done.length ? `, ${done.length} zurückgegeben` : ''));
        if (late) parts.push(`${late} über der 3-Wochen-Frist (BGySO § 16)`);
        for (const r of open) parts.push(`${testTitle(r.t)}: ${r.age} ${r.age === 1 ? 'Tag' : 'Tage'}` + (r.back ? `, ${r.back} von ${r.soll.length} zurück` : ''));
    } else {
        parts.push(`RÜCKGABE: alle Tests zurückgegeben, ${lateMakeups.reduce((n, r) => n + r.openMakeups.length, 0)} Nachschreiber offen`);
    }
    for (const r of lateMakeups) {
        const w = r.openMakeups.map(m => m.written).sort()[0];
        parts.push(`Nachschreiber offen: ${testTitle(r.t)} (${r.openMakeups.length}, geschrieben ${dm(w)})`);
    }
    if (R.orphanLogs.length) parts.push(`${R.orphanLogs.length} Versandprotokoll(e) ohne Prüfung`);
    if (R.badRules.length) parts.push(`Ausnahmen-Liste: ${R.badRules.length} unlesbare Zeile(n)`);
    return { text: parts.join(' · '), open: true };
}

function briefingOut(R, stand) {
    const out = [lineOut(R).text.split(' · ')[0]];
    const item = (age, frist) => age >= FRIST ? `Tag ${age}, Frist BGySO § 16 überschritten (seit ${wdm(frist)})` : `Tag ${age}, Frist ${wdm(frist)}`;
    const later = [];
    for (const r of R.results) {
        if (r.mainOpen) {
            const what = `${wdm(r.t.date)} ${r.t.name} ${classLabel(r.t.klassen)}`;
            const count = (r.missingLists.length ? `Klassenliste fehlt (${r.missingLists.join(', ')})` : `${r.back} von ${r.soll.length} zurückgegeben`)
                + (r.openMakeups.length ? `, dazu ${r.openMakeups.length} Nachschreiber` : '');
            if (r.age >= RED_FROM) out.push(`- Rückgabe ${r.age >= FRIST ? 'überfällig' : 'offen'}: ${what} – ${item(r.age, r.frist)} · ${count}`);
            else later.push(`${what} (Tag ${r.age})`);
        }
        for (const m of r.openMakeups) {
            if (r.mainOpen) continue;                 // part of the open test above
            const what = `Nachschreiber ${r.t.name} ${classLabel(r.t.klassen)} vom ${dm(r.t.date)}, geschrieben ${wdm(m.written)}`;
            if (m.age >= RED_FROM) out.push(`- Rückgabe ${m.age >= FRIST ? 'überfällig' : 'offen'}: ${what} – ${item(m.age, addDays(m.written, FRIST))}`);
            else later.push(`${what} (Tag ${m.age})`);
        }
    }
    if (later.length) out.push(`- unter Tag ${RED_FROM}, noch nicht melden: ${later.join('; ')}`);
    if (R.orphanLogs.length) out.push(`- Versandprotokoll ohne passende Prüfung: ${R.orphanLogs.length}`);
    out.push(`(Prüfskript tools/rueckgabe-abgleich.js, ohne Namen; Prüfungen aus WebUntis, Stand ${stand || '?'}; Beleg = Versandprotokoll von tk.py senden)`);
    return out.join('\n');
}

// where a send log lies, short: the last three folders ("MATH BGY 11/Klassenarbeit 1/Scans")
const logPlace = l => path.dirname(l.file).split(path.sep).slice(-3).join('/');

function fullOut(R, full, stand) {
    const out = [`Rückgabe-Abgleich · Stand ${wdm(R.asOf)} · Prüfungen WebUntis (${stand || '?'}) · Klassenlisten ${path.relative(REPO, LISTS)}/`
        + ` · Ausnahmen: ${fs.existsSync(EXCEPT_FILE) ? 'rueckgabe-ausnahmen.txt' : 'keine Datei'}`];
    for (const r of R.results) {
        const nm = nameFmt(r.pupils, full);
        const state = !r.open ? `zurückgegeben${r.firstBack ? ' ab ' + dm(r.firstBack) : ''}`
            : r.mainOpen ? `OFFEN, Tag ${r.age}` + (r.age >= FRIST ? `, Frist BGySO § 16 überschritten seit ${dm(r.frist)}` : `, Frist ${wdm(r.frist)}`)
                : `zurückgegeben${r.firstBack ? ' ab ' + dm(r.firstBack) : ''}, Nachschreiber offen`;
        out.push('');
        out.push(`${wdm(r.t.date)} ${r.t.name} ${classLabel(r.t.klassen)} · ${state}`);
        out.push(`  ${r.back} von ${r.soll.length} zurück · Klassenliste ${r.pupils.length}` + (r.excluded.length ? ` · ${r.excluded.length} ausgenommen` : '')
            + (r.makeups.length ? ` · ${r.makeups.length} Nachschreib-Fälle` : '')
            + ` · Protokolle: ${r.logs.length ? r.logs.map(l => logPlace(l) + (l.nachgetragen ? ' (nachgetragen)' : '')).join(', ') : 'keins'}`);
        if (r.missingLists.length) out.push(`  Klassenliste fehlt: ${r.missingLists.map(k => k.toLowerCase() + '.csv').join(', ')}`);
        if (r.missing.length && r.back) out.push(`  fehlt (${r.missing.length}): ${r.missing.map(m => nm(m.p) + (m.grund ? ` (${m.grund})` : '')).join(', ')}`);
        else if (r.missing.length) out.push(`  noch niemand: ${r.missing.length} SuS` + (full ? ` (${r.missing.map(m => nm(m.p)).join(', ')})` : ''));
        for (const m of r.makeups) {
            const st = m.dropped ? 'entfällt (nicht geschrieben)' : stepOf(m.c, 'geschrieben') !== 'erledigt' ? 'noch nicht geschrieben'
                : !m.due ? 'noch nicht korrigiert' : m.back ? `zurück (${m.how})` : `OFFEN, geschrieben ${dm(m.written)}, Tag ${m.age}`;
            out.push(`  Nachschreiber ${m.c.id} ${caseName(m.c, full)}: ${st}`);
        }
        if (r.extra.length) out.push(`  im Protokoll, aber nicht in der Klassenliste: ${r.extra.map(e => full ? e.name : caseName({ name: e.name })).join(', ')}`);
        if (r.unsure.length) out.push(`  prüfen (Schreibweise ähnlich): ${r.unsure.map(u => `„${full ? u.name : caseName({ name: u.name })}“ ≈ ${nm(u.p)}`).join(', ')}`);
    }
    if (R.orphanLogs.length) {
        out.push('');
        out.push(`Versandprotokolle ohne passende Prüfung (${R.orphanLogs.length}): ${R.orphanLogs.map(l => `${l.test} [${path.relative(HOME, l.file)}]`).join('; ')}`);
    }
    if (R.badRules.length) out.push(`\nAusnahmen-Liste ${path.relative(REPO, EXCEPT_FILE)}: ${R.badRules.join('; ')}`);
    const L = lineOut(R);
    out.push('');
    out.push(L.text.split(' · ')[0]);
    return out.join('\n');
}

// ---------- inputs ----------

function loadLists(dir) {
    const out = {};
    if (!fs.existsSync(dir)) return out;
    for (const f of fs.readdirSync(dir)) {
        const m = /^([a-z0-9-]+)\.csv$/i.exec(f);
        if (!m || /^mail-/i.test(f)) continue;
        out[m[1].toLowerCase()] = V.parseClassList(fs.readFileSync(path.join(dir, f), 'utf8'), m[1].toUpperCase());
    }
    return out;
}

function schoolYearStart(asOf) { const y = +asOf.slice(0, 4); return +asOf.slice(5, 7) >= 8 ? y : y - 1; }

function opts(args) {
    const val = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
    const multi = k => args.reduce((a, x, i) => (x === k && args[i + 1] ? a.concat(args[i + 1]) : a), []);
    const tag = val('--tag');
    return {
        line: args.includes('--line'), briefing: args.includes('--briefing'), full: args.includes('--voll'),
        cache: args.includes('--cache'), asOf: isIso(tag) ? tag : isoOf(new Date()),
        pruefungen: val('--pruefungen'), roots: multi('--wurzel'), lists: val('--klassenlisten'),
        faelle: val('--faelle'), ausnahmen: val('--ausnahmen'),
    };
}

function readCache(file = CACHE) {
    const c = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(c.pruefungen)) throw new Error('Prüfungsliste ohne "pruefungen"');
    return c;
}

function evaluate(o, examsDoc) {
    const lists = loadLists(o.lists || LISTS);
    const exFile = o.ausnahmen || EXCEPT_FILE;
    const rules = fs.existsSync(exFile) ? parseExceptions(fs.readFileSync(exFile, 'utf8'), schoolYearStart(o.asOf)) : [];
    const faFile = o.faelle || FAELLE;
    const faelle = fs.existsSync(faFile) ? JSON.parse(fs.readFileSync(faFile, 'utf8')) : null;
    const logs = [];
    for (const f of findLogs(o.roots.length ? o.roots : ROOTS)) {
        try { logs.push(readLog(JSON.parse(fs.readFileSync(f, 'utf8')), f)); }
        catch (e) { logs.push({ file: f, test: `${path.basename(path.dirname(f))} (unlesbar: ${e.message})`, klassen: [], sent: [], skipped: [], bad: true }); }
    }
    return compare({ exams: examsDoc.pruefungen, logs, lists, rules, faelle, asOf: o.asOf });
}

function print(o, R, stand) {
    if (o.line) {
        const L = lineOut(R);
        console.log(L.text);
        if (L.open) process.exitCode = 1;
        return;
    }
    if (o.briefing) { console.log(briefingOut(R, stand)); return; }
    console.log(fullOut(R, o.full, stand));
    if (lineOut(R).open) process.exitCode = 1;
}

const standOf = doc => doc.stand ? new Date(doc.stand).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '?';

function fail(o, msg) {
    console.log(o.line ? `RÜCKGABE: Abgleich FEHLGESCHLAGEN (${msg})` : o.briefing ? `NICHT GEPRÜFT: ${msg}` : `Fehler: ${msg}`);
    process.exitCode = 3;
}

// ---------- WebUntis (inside webuntis.js, which owns the login) ----------

async function fetchExams(intern, rpc) {
    const ymdNum = d => +isoOf(d).replace(/-/g, '');
    const years = await rpc('getSchoolyears');
    const today = ymdNum(new Date());
    const year = years.find(y => +y.startDate <= today && +y.endDate >= today) || years[years.length - 1];
    const iso = n => String(n).replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
    const ahead = new Date(); ahead.setDate(ahead.getDate() + 90);
    const end = Math.min(+year.endDate, ymdNum(ahead));
    const r = await intern('getExams2017', { id: TEACHER_ID, type: 'TEACHER', startDate: iso(year.startDate), endDate: iso(end) });
    if (r.error) throw new Error(`WebUntis: ${r.error.message}`);
    const klassen = new Map((await rpc('getKlassen')).map(k => [k.id, k.name]));
    // only whitelisted fields - the response itself is never printed or stored
    const pruefungen = ((r.result && r.result.exams) || []).map(e => ({
        id: e.id, date: String(e.startDateTime).slice(0, 10), start: String(e.startDateTime).slice(11, 16),
        klassen: (e.klasseIds || []).map(id => klassen.get(id) || String(id)), name: e.name || '', typ: e.examType || '',
    }));
    return { stand: new Date().toISOString(), quelle: 'WebUntis getExams2017 (AlvMic)', schuljahr: [iso(year.startDate), iso(year.endDate)], pruefungen };
}

async function run({ intern, rpc, args }) {
    const o = opts(args);
    try {
        const doc = await fetchExams(intern, rpc);
        try {
            fs.mkdirSync(path.dirname(CACHE), { recursive: true });
            fs.writeFileSync(CACHE + '.tmp', JSON.stringify(doc, null, 1));
            fs.renameSync(CACHE + '.tmp', CACHE);
        } catch (e) { /* the cache is a convenience - the check itself goes on */ }
        print(o, evaluate(o, doc), standOf(doc));
    } catch (e) {
        fail(o, e.message);
    }
}

// ---------- direct call ----------

function main() {
    const args = process.argv.slice(2);
    const o = opts(args);
    try {
        // offline: an exam file (tests), --cache, or the briefing with a fresh enough cache
        let doc = null;
        if (o.pruefungen) doc = JSON.parse(fs.readFileSync(o.pruefungen, 'utf8'));
        else if (o.cache) doc = readCache();
        else if (o.briefing && fs.existsSync(CACHE)) {
            const c = readCache();
            if (Date.now() - new Date(c.stand) < CACHE_DAYS * 86400000) doc = c;
        }
        if (doc) { if (Array.isArray(doc)) doc = { pruefungen: doc }; print(o, evaluate(o, doc), standOf(doc)); return; }
    } catch (e) { fail(o, e.message); return; }

    // live: webuntis.js logs in and calls run() above; a crash there must still give a line
    const r = spawnSync(process.execPath, [path.join(__dirname, 'webuntis.js'), 'rueckgabe', ...args], { encoding: 'utf8', timeout: 180000 });
    const out = String(r.stdout || '');
    process.stdout.write(out);
    const said = o.line ? /^RÜCKGABE:/m.test(out) : o.briefing ? out.trim().length > 0 : /Rückgabe-Abgleich|Fehler:/.test(out);
    if (!said) {
        const why = r.error ? (r.error.code === 'ETIMEDOUT' ? 'keine Antwort nach 180 s' : r.error.message)
            : (String(r.stderr || '').trim().split('\n').pop() || `Exit ${r.status}`).slice(0, 160);
        fail(o, why);
        return;
    }
    process.exitCode = r.status == null ? 3 : r.status;
}

if (require.main === module) main();

module.exports = { run, compare, groupTests, readLog, testOfLog, parseExceptions, lineOut, briefingOut, fullOut, classLabel, titleFit, sameClass };
