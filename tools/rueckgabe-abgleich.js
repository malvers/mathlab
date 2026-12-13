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
//   BGY24 05.11.: Papier Vorname Nachname   her paper grade counted: she needs the PDF although her class wrote online
//   FOS25-1: Name im Protokoll = Name in der Klassenliste      a spelling;  "*" = every class
// Lines starting with # are comments.
//
// Online tests (Doc, 03.12.2026 evening: "die förmliche Rückgabe braucht man nie. Die machen den Test online und
// tschüss."): a class that wrote the test online needs no PDF and no mail - its return is the corrected sheet the quiz
// engine shows every pupil once the page lets it (QUIZ.loesung / loesungAb, js/quiz-shared.json). Nothing of this is
// kept by hand:
//   - which classes wrote online: a Mission Control pool "<QUIZ.id>-<version>-<klasse>" (quiz-engine.js QUIZ_ID) with
//     submissions under a slip code on the day of the exam - Supabase quiz_submissions, read-only, counts per pool and
//     day only (no code, no answer, no name leaves the database); the page behind it by its QUIZ.id
//     (tools/quiz_shared.mjs quizPages);
//   - whether the sheet is open: the engine's own code (quiz-engine.js sheetStart -> loadGate -> sheetTick) is cut out
//     and run here with stand-ins for the page, the list js/quiz-shared.json and the server (ENDE sent? its clock) -
//     'sofort' at once; 'nach-nachschreiben' once loesungAb, or the "ab" of its group, is reached; 'nach-ende' once
//     Mission Control sent ENDE ("Lösungen"); 'keine' never (those pupils need the PDF).
// Still paper, so still a send log: the classes of a test without such a pool, make-ups (unless their case's "fassung"
// says "online"), and pupils whose paper grade counted ("Papier" above).
// Never guessed, reported as "unklar": a pool that fits two tests of a day, a pool whose page is missing, pupils of an
// online class without a submission that day (paper only? absent without a make-up case?), a release rule that cannot
// be read. Without the online counts (no token, no network and no cache younger than a week) every test that is not
// fully in a send log is "unklar" too.
//
// Make-ups: a case of faelle.json (klasse + original date) that is written and corrected needs its own return, counted
// from the day it was written. Proof: its name in a send log of that test - or the case's step "rueckgabe" set to
// "erledigt" (paper handed back; only via `node tools/nachschreiben-check.mjs setze <FALL> rueckgabe erledigt --beleg …`).
// A dropped case (not written) needs nothing.
//
// A test counts as returned when every pupil who must get it back has it: online pupils through the open sheet (or a
// send log), paper pupils through a send log. Make-ups are listed on their own ("Nachschreiber ...").
//
// Output: --line one line for the 18:00 app "WebUntis holen", saying what to do ("RÜCKGABE: 2 Bögen freigeben,
// 1 Papier-PDF offen, 1 unklar – älteste ..."; green only for "alles zurückgegeben"; exit 1 while something is open);
// --briefing short lines for the 05:00 briefing (from day 10 "Rückgabe offen", from day 21 "Frist BGySO § 16
// überschritten", each with what to do); without a flag one block per test with initials; --voll the same with full
// names (Doc's Mac only). A failure says so in its line - silence would read as "all fine".
// For tests: --online <file> (a snapshot of the online counts instead of Supabase), --html <dir> (the pages).

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const vm = require('vm');
const V = require('./vortrag-abgleich.js');

const REPO = path.join(__dirname, '..');
const HOME = os.homedir();
const LISTS = path.join(REPO, 'klassenlisten');
const EXCEPT_FILE = path.join(LISTS, 'rueckgabe-ausnahmen.txt');
const FAELLE = path.join(HOME, 'Documents', 'nachschreiben', 'faelle.json');
const ROOTS = [path.join(HOME, 'Library', 'CloudStorage', 'OneDrive-PrivateSchuleIBBgGmbHDresden')];
const CACHE = path.join(HOME, 'Library', 'Caches', 'forloop', 'rueckgabe-pruefungen.json');
const ONLINE_CACHE = path.join(HOME, 'Library', 'Caches', 'forloop', 'rueckgabe-online.json');   // counts only
const ENGINE = path.join(REPO, 'HTML', 'js', 'quiz-engine.js');
const TOKEN_FILE = path.join(HOME, '.supabase', 'access-token');     // Doc's CLI login, never in the repo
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
        const paper = /^papier\b\s*:?\s*(.+)$/i.exec(rest);
        if (paper) { out.push({ ...rule, paper: V.tokens(paper[1]) }); return; }
        const eq = rest.split('=');
        if (eq.length !== 2 || !eq[0].trim() || !eq[1].trim()) { out.push({ bad: `Zeile ${n + 1}: „- Name“, „Papier Name“ oder „Protokoll = Klassenliste“ erwartet` }); return; }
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
// a make-up written online says so in its case ("online (Pool infotest9-lt1-b-v1-9b)"); every other one is paper
const caseOnline = c => /\bonline\b/i.test(String(c.fassung || ''));
const casePoolName = c => (/\bPool\s+([A-Za-z0-9_-]+)/i.exec(String(c.fassung || '')) || [])[1] || null;

// ---------- online tests ----------

// "FOG-FOW25-2" (one pool for two classes) -> FOG25-2, FOW25-2; "9a-2" (a fresh pool of 9a) fits 9a via sameClass
function poolClasses(suffix) {
    const m = /^([A-Za-z]+(?:-[A-Za-z]+)+)(\d.*)$/.exec(String(suffix || ''));
    return m ? m[1].split('-').map(x => x + m[2]) : [String(suffix || '')];
}
const poolFits = (suffix, klassen) => suffix ? klassen.filter(k => poolClasses(suffix).some(c => sameClass(c, k))) : [];

// a pool name as the engine builds it (QUIZ_ID): "<QUIZ.id>-<QUIZ.version or v1>[-<?klasse>]" -> its page and class
function parsePool(pool, pages) {
    let best = null;
    for (const p of pages) {
        const pre = `${p.id}-${p.version || 'v1'}`;
        const fits = pool === pre || (pool.length > pre.length + 1 && pool.startsWith(pre + '-'));
        if (fits && (!best || pre.length > best.pre.length)) best = { p, pre };
    }
    if (best) return { quiz: best.p.id, page: best.p, klasse: pool.slice(best.pre.length + 1) };
    const m = /^(.+?)-(v\d+)(?:-(.+))?$/.exec(pool);
    return { quiz: m ? m[1] : null, page: null, klasse: m ? m[3] || '' : '' };
}

// every page with a QUIZ, as the check needs it (tools/quiz_shared.mjs reads them)
function pageList(htmlDir) {
    const Q = require('./quiz_shared.mjs');
    return Q.quizPages(htmlDir || Q.HTML).map(p => ({
        id: p.id, file: p.file, version: p.quiz.version || 'v1', title: String(p.quiz.title || ''),
        loesung: p.quiz.loesung, loesungAb: p.quiz.loesungAb, revealAfterSubmit: p.quiz.revealAfterSubmit,
        practice: p.practice, graded: p.graded,
    }));
}

// The engine's own release rule: quiz-engine.js from its declarations (const LOESUNG_MODES ...) up to openSheet -
// sheetStart, loadGate, sheetTick and their helpers - cut out and compiled once, like the Tagebuch's code in
// ~/bin/morgen-briefing-daten.mjs. Not rebuilt here: when the engine changes its rule, the check follows.
function engineRule(file = ENGINE) {
    const src = fs.readFileSync(file, 'utf8');
    const a = src.indexOf('const LOESUNG_MODES'), b = src.indexOf('function openSheet()');
    if (a < 0 || b < a || !/function sheetStart\(/.test(src.slice(a, b)) || !/function sheetTick\(/.test(src.slice(a, b))) {
        throw new Error('Freigabe-Regel in quiz-engine.js nicht gefunden');
    }
    return new vm.Script(src.slice(a, b) + '\nfunction openSheet() { sheetOpen = true; }\nsheetStart();\n'
        + 'globalThis.__sheet = () => ({ open: sheetOpen, gate: gate, loesung: LOESUNG });', { filename: 'quiz-engine.js (Freigabe)' });
}

/**
 * Is the corrected sheet of a page open? Runs engineRule() with stand-ins: the page's QUIZ (CFG), the list
 * js/quiz-shared.json (null = no file, the engine's 404), the server's answer to quiz_control (ENDE sent or not) and
 * its clock (now, a Date - the engine trusts the server's Date header, never the phone).
 * -> { open, state, ab }; state: frei | datum-fehlt | ab (a date still ahead) | ende-fehlt | keine | unklar
 */
async function sheetOf(rule, page, shared, ended, now) {
    // not sealed (revealAfterSubmit: true, an exercise sheet): the engine shows the solutions with "Abgegeben" (SEALED_PAGE)
    if (page.revealAfterSubmit === true || page.practice) return { open: true, state: 'frei', ab: null };
    const answer = (body, ok) => ({
        ok, status: ok ? 200 : 404, json: () => Promise.resolve(body),
        headers: { get: k => (/^date$/i.test(k) ? now.toUTCString() : null) },
    });
    const ctx = vm.createContext({
        CFG: { id: page.id, loesung: page.loesung, loesungAb: page.loesungAb }, TEST_MODE: false,
        PARAMS: new URLSearchParams(''), QUESTIONS: [{}], QUIZ_ID: page.id, DB_URL: '', DB_KEY: '', URL,
        document: { currentScript: null, hidden: false, querySelector: () => ({}), addEventListener() {} },
        setInterval: () => 0, paintSheetNote() {},
        fetch: url => Promise.resolve(/quiz-shared\.json/.test(String(url)) ? answer(shared, !!shared)
            : answer([{ code: 'ENDE', aborted: !!ended }], true)),
    });
    rule.runInContext(ctx, { timeout: 2000 });
    // the stand-ins answer at once: the engine's promise chain is through after a few turns
    for (let i = 0; i < 10; i++) await new Promise(r => setImmediate(r));
    const s = ctx.__sheet();
    if (s.open) return { open: true, state: 'frei', ab: s.gate && s.gate.date ? s.gate.ab : null };
    if (s.loesung === 'keine') return { open: false, state: 'keine', ab: null };
    if (!s.gate) return { open: false, state: 'unklar', ab: null, why: 'Freigabe-Regel lief nicht durch' };
    if (s.gate.date) return { open: false, state: s.gate.ab ? 'ab' : 'datum-fehlt', ab: s.gate.ab || null };
    return { open: false, state: 'ende-fehlt', ab: null };
}

// the pages of a group (the test and every test sharing questions with it) without loesungAb - where to set the date
function undatedOf(page, shared, pages) {
    const e = shared && shared.tests && shared.tests[page.id];
    const ids = [page.id, ...Object.keys((e && e.teilt) || {})];
    return ids.filter(id => { const p = pages.find(x => x.id === id); return !p || typeof p.loesungAb !== 'string'; });
}

// Submissions under a slip code per pool and day (counts only) and the ENDE of every pool, read-only from Supabase
// with Doc's CLI login (~/.supabase/access-token, as tools/vortrag-namensliste.js). No code, no answer, no name.
async function fetchOnline(since) {
    if (!isIso(since)) throw new Error('Schuljahresbeginn unklar');
    if (!fs.existsSync(TOKEN_FILE)) throw new Error('~/.supabase/access-token fehlt');
    const auth = fs.readFileSync(path.join(REPO, 'HTML', 'svp', 'svp-auth.js'), 'utf8');
    const ref = (auth.match(/DB_URL\s*=\s*'https:\/\/([a-z0-9]+)\.supabase\.co/) || [])[1];
    if (!ref) throw new Error('Supabase-Projekt nicht gefunden');
    const sql = `select 'abgabe' as art, quiz, to_char(created_at at time zone 'Europe/Berlin', 'YYYY-MM-DD') as tag,
            count(distinct code)::int as n
        from public.quiz_submissions
        where code is not null and code <> 'ENDE' and quiz !~ '-test$' and created_at >= '${since}'
        group by 1, 2, 3
        union all
        select 'ende', quiz, to_char(aborted_at at time zone 'Europe/Berlin', 'YYYY-MM-DD"T"HH24:MI'), null
        from public.quiz_runs where code = 'ENDE' and aborted_at is not null`;
    const res = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
        method: 'POST',
        headers: {
            Authorization: 'Bearer ' + fs.readFileSync(TOKEN_FILE, 'utf8').trim(), 'Content-Type': 'application/json',
            // Cloudflare in front of api.supabase.com answers a bare client with 403 "error code: 1010"
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
        },
        body: JSON.stringify({ query: sql }), signal: AbortSignal.timeout(20000),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`Supabase HTTP ${res.status}`);
    const rows = JSON.parse(text || '[]');
    return {
        stand: new Date().toISOString(), quelle: 'Supabase quiz_submissions + quiz_runs (nur Anzahlen je Pool und Tag)',
        abgaben: rows.filter(r => r.art === 'abgabe').map(r => ({ pool: r.quiz, tag: r.tag, n: +r.n })),
        ende: Object.fromEntries(rows.filter(r => r.art === 'ende').map(r => [r.quiz, r.tag])),
    };
}

/**
 * The online side as compare() needs it: every pool with its page, class, submissions per day, ENDE and sheet.
 * snap: { stand, abgaben: [{ pool, tag, n }], ende: { pool: 'YYYY-MM-DDTHH:MM' } }   pages: pageList()
 * shared: js/quiz-shared.json or null   asOf: the day of the check   now: the clock for the release dates
 */
async function onlineState(snap, pages, shared, asOf, now, rule) {
    const byPool = new Map();
    for (const a of snap.abgaben || []) {
        if (!a || !a.pool || !isIso(a.tag) || !(a.n > 0)) continue;
        if (!byPool.has(a.pool)) byPool.set(a.pool, { pool: a.pool, ...parsePool(a.pool, pages), tage: {} });
        const p = byPool.get(a.pool);
        p.tage[a.tag] = (p.tage[a.tag] || 0) + a.n;
    }
    const pools = [...byPool.values()];
    for (const p of pools) {
        const e = (snap.ende || {})[p.pool];
        p.ende = e && String(e).slice(0, 10) <= asOf ? String(e) : null;
        if (!p.page) { p.sheet = { open: false, state: 'unklar', ab: null, why: `Testseite zu ${p.pool} fehlt` }; continue; }
        try {
            rule = rule || engineRule();
            p.sheet = await sheetOf(rule, p.page, shared, !!p.ende, now);
        } catch (err) {
            p.sheet = { open: false, state: 'unklar', ab: null, why: String(err.message || err).slice(0, 80) };
        }
        if (p.sheet.state === 'datum-fehlt') p.sheet.ohneDatum = undatedOf(p.page, shared, pages);
    }
    return { stand: snap.stand || null, pools };
}

// which pools belong to which test: written on the day of the exam by one of its classes. Two tests of that class on
// that day: the one whose name fits the page's title best - a tie is reported, never picked.
function assignPools(tests, pools) {
    const poolsOf = new Map(tests.map(t => [t, []])), doubt = new Map(tests.map(t => [t, []]));
    for (const p of pools) {
        if (p.page && p.page.practice) continue;                // an exercise sheet is never a test
        for (const [day, n] of Object.entries(p.tage || {})) {
            const sameDay = tests.filter(t => t.date === day);
            if (!n || !sameDay.length) continue;
            if (!p.klasse) {                                    // Mission Control without ?klasse: whose test?
                if (p.page && p.page.graded) sameDay.forEach(t => doubt.get(t).push(`Pool ${p.pool} ohne Klasse`));
                continue;
            }
            const cands = sameDay.filter(t => poolFits(p.klasse, t.klassen).length);
            if (!cands.length) continue;
            const label = `${(p.page && p.page.title) || ''} ${p.quiz || ''}`;
            const best = Math.max(...cands.map(t => titleFit(label, t.name)));
            const pick = cands.length === 1 ? cands : cands.filter(t => titleFit(label, t.name) === best);
            if (pick.length === 1) poolsOf.get(pick[0]).push({ ...p, n });
            else pick.forEach(t => doubt.get(t).push(`Pool ${p.pool} passt zu ${pick.length} Prüfungen`));
        }
    }
    return { poolsOf, doubt };
}

// the sheet of a test with several pools: the one furthest from open decides
const SHEET_ORDER = ['unklar', 'keine', 'datum-fehlt', 'ende-fehlt', 'ab', 'frei'];
function worstSheet(pools) {
    if (!pools.length) return null;
    const sorted = pools.map(p => p.sheet).sort((a, b) => SHEET_ORDER.indexOf(a.state) - SHEET_ORDER.indexOf(b.state)
        || String(b.ab || '').localeCompare(String(a.ab || '')));
    const s = sorted[0];
    return { ...s, ohneDatum: [...new Set(pools.flatMap(p => p.sheet.ohneDatum || []))] };
}
// the day the sheet opened, as far as it is known
function sheetSince(t, pools) {
    const days = pools.map(p => p.sheet.ab ? p.sheet.ab.slice(0, 10) : p.ende ? p.ende.slice(0, 10) : t.date);
    return days.sort().pop() || null;
}

// ---------- the comparison ----------

/**
 * exams:   [{ date: 'YYYY-MM-DD', klassen: ['BGY24'], name, start? }]
 * logs:    readLog() results
 * lists:   { 'bgy24': pupils (V.parseClassList) } - lower-case class name -> pupils
 * rules:   parseExceptions() output
 * faelle:  faelle.json content ({ faelle, termine }) or null
 * asOf:    'YYYY-MM-DD' - the day of the check
 * online:  onlineState() result ({ pools }), or { error } when the online counts could not be read;
 *          left out: nothing was written online (every class is paper)
 */
function compare({ exams, logs, lists, rules, faelle, asOf, online }) {
    const tests = groupTests(exams, asOf);
    const cases = (faelle && faelle.faelle) || [];
    const termine = (faelle && faelle.termine) || [];
    const usedLogs = new Set();
    const onlineKnown = !(online && online.error);
    const pools = (online && online.pools) || [];
    const { poolsOf, doubt: poolDoubt } = assignPools(tests, pools);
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

        // online or paper: a class with a pool of that day wrote online - apart from the pupils whose paper grade counted
        const classOf = new Map();
        for (const k of t.klassen) for (const p of lists[k.toLowerCase()] || []) classOf.set(p, k);
        const paperOf = new Set();
        for (const r of mine.filter(r => r.paper)) {
            const hits = pupils.filter(p => V.fitPupil(r.paper, p) === 2);
            if (hits.length === 1) paperOf.add(hits[0]);
        }
        const tPools = poolsOf.get(t);
        const onClasses = t.klassen.filter(k => tPools.some(p => poolFits(p.klasse, [k]).length));
        const viaSheet = p => onClasses.includes(classOf.get(p)) && !paperOf.has(p);
        const sollOn = soll.filter(viaSheet), sollPaper = soll.filter(p => !viaSheet(p));
        const nOnline = tPools.reduce((n, p) => n + p.n, 0);
        const sheet = worstSheet(tPools);
        const doubt = poolDoubt.get(t).slice();

        let paperMissing = sollPaper.filter(p => !got.has(p));
        let paperSoll = sollPaper.length, waiting = [], noOnline = 0, unknown = 0;
        if (sollOn.length) {
            const notGot = sollOn.filter(p => !got.has(p));
            // fewer submissions than pupils: who wrote on paper only, or was away without a case, nobody can tell here
            noOnline = Math.min(Math.max(0, sollOn.length - nOnline), notGot.length);
            if (sheet.state === 'keine') { paperMissing = paperMissing.concat(notGot); paperSoll += sollOn.length; }
            else if (!sheet.open) waiting = notGot;
            if (sheet.state === 'unklar') doubt.push(`Bogen: ${sheet.why || 'Freigabe unklar'}`);
            if (noOnline && sheet.state !== 'keine') doubt.push(`${noOnline} ohne Online-Abgabe`);
        }
        if (!onlineKnown && paperMissing.length) {      // online or paper? without the counts nobody knows
            unknown = paperMissing.length;
            paperMissing = [];
            doubt.push(`${unknown} ohne Beleg, Online-Abgaben nicht lesbar`);
        }
        const missing = paperMissing.map(p => ({ p, grund: skipReason(p) }));
        // of those who must get it (make-ups count on their own)
        const back = soll.length - missing.length - waiting.length - unknown - (sheet && sheet.open ? noOnline : 0);

        // make-ups: due ones need their own return - paper by a send log or the step, online by the open sheet
        const makeups = myCases.map(c => {
            const p = [...caseOf].find(([, x]) => x === c);
            const pupil = p ? p[0] : null;
            const sentEntry = pupil ? got.get(pupil)
                : tLogs.flatMap(l => l.sent.filter(inTime)).find(s => V.fitPupil(V.tokens(s.name), V.makePupil(...String(c.name || '').split(/\s+(?=\S+$)/), c.klasse)) === 2);
            const viaStep = stepOf(c, 'rueckgabe') === 'erledigt';
            const written = caseWritten(c, termine);
            const isOnline = caseOnline(c);
            let pool = null;
            if (isOnline) {
                const named = casePoolName(c);
                const fit = named ? pools.filter(x => x.pool === named) : tPools.filter(x => poolFits(x.klasse, [c.klasse]).length);
                pool = fit.length === 1 ? fit[0] : null;
            }
            const viaOnline = !!(pool && pool.sheet && pool.sheet.open);
            return {
                c, pupil, written, due: caseDue(c) && written <= asOf, dropped: caseDropped(c), online: isOnline, pool,
                back: !!sentEntry || viaStep || viaOnline,
                how: sentEntry ? 'Versandprotokoll' : viaStep ? 'Schritt rueckgabe' : viaOnline ? 'Online-Bogen frei' : '',
                doubt: isOnline && !pool ? (onlineKnown ? 'Pool unklar' : 'Online-Abgaben nicht lesbar')
                    : pool && pool.sheet.state === 'unklar' ? `Bogen: ${pool.sheet.why || 'Freigabe unklar'}` : '',
                age: daysBetween(written, asOf),
            };
        });
        const openMakeups = makeups.filter(m => m.due && !m.back);
        const sentDays = [...got.values()].map(s => String(s.zeit).slice(0, 10)).filter(isIso);
        const firstBack = sentDays.concat(sheet && sheet.open ? [sheetSince(t, tPools)] : []).filter(Boolean).sort()[0] || null;
        const mainOpen = missing.length > 0 || waiting.length > 0 || doubt.length > 0 || missingLists.length > 0;
        return {
            t, logs: tLogs, pupils, soll, got, back, missing, extra, unsure, excluded: [...excluded], makeups, openMakeups,
            pools: tPools, onClasses, sollOn, sollPaper, paperSoll, paperOf: [...paperOf], nOnline, sheet, waiting,
            noOnline, unknown, doubt,
            missingLists, firstBack, mainOpen, open: mainOpen || openMakeups.length > 0,
            age: daysBetween(t.date, asOf), frist: addDays(t.date, FRIST),
        };
    });
    const orphanLogs = logs.filter(l => !usedLogs.has(l));
    const badRules = rules.filter(r => r.bad).map(r => r.bad);
    const onl = online ? { error: online.error || null, stand: online.stand || null, note: online.note || '' } : null;
    return { results, orphanLogs, badRules, asOf, online: onl };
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

const days = n => `${n} ${n === 1 ? 'Tag' : 'Tage'}`;
const sum = xs => xs.reduce((n, x) => n + (x.n || 0), 0);

// the sheet in words, for the full view
function sheetText(s, since) {
    if (!s) return '–';
    if (s.state === 'frei') return 'frei' + (since ? ' seit ' + dm(since) : '');
    if (s.state === 'datum-fehlt') return 'gesperrt, loesungAb fehlt' + (s.ohneDatum && s.ohneDatum.length ? ` (${s.ohneDatum.join(', ')})` : '');
    if (s.state === 'ab') return `gesperrt bis ${wdm(s.ab.slice(0, 10))}${s.ab.length > 10 ? ' ' + s.ab.slice(11) : ''}`;
    if (s.state === 'ende-fehlt') return 'gesperrt bis ENDE („Lösungen“ in Mission Control)';
    if (s.state === 'keine') return "keiner (loesung 'keine') – Papier-PDF nötig";
    return `unklar (${s.why || 'Freigabe unklar'})`;
}

/**
 * What is still to do, one item per test and kind (make-ups of a test grouped by kind):
 *   release  - online pupils wait for a sheet that needs Doc (loesungAb missing, or ENDE not sent)
 *   planned  - online pupils wait for a release date already set
 *   pdf      - paper pupils without a send log (n = PDFs)
 *   unclear  - nothing to decide on without Doc (see the doubts)
 * { r, kind, n, age, date, text (for the line), todo (for the briefing), makeup, folded (inside the test's own item) }
 */
function todoItems(R) {
    const out = [];
    for (const r of R.results) {
        const title = testTitle(r.t);
        const base = { r, age: r.age, date: r.t.date, makeup: false };
        if (r.missingLists.length) out.push({ ...base, kind: 'unclear', n: 1, text: `${title} (Klassenliste fehlt)`, todo: `Klassenliste fehlt (${r.missingLists.join(', ')})` });
        const wait = r.waiting.length - r.noOnline;        // those without a submission are "unklar" below
        if (wait > 0 && r.sheet.state === 'ab') {
            out.push({ ...base, kind: 'planned', n: wait, text: `${title} (ab ${dm(r.sheet.ab)})`, todo: `Bogen ab ${wdm(r.sheet.ab.slice(0, 10))}, ${wait} online` });
        } else if (wait > 0 && r.sheet.state !== 'unklar') {
            const how = r.sheet.state === 'ende-fehlt' ? '„Lösungen“ in Mission Control' : 'loesungAb fehlt';
            out.push({ ...base, kind: 'release', n: wait, text: `${title} (${days(r.age)}${r.sheet.state === 'ende-fehlt' ? ', ENDE fehlt' : ''})`,
                todo: `Bogen freigeben (${how}), ${wait} online` });
        }
        if (r.missing.length) {
            out.push({ ...base, kind: 'pdf', n: r.missing.length, text: `${title} (${r.missing.length} von ${r.paperSoll}, ${days(r.age)})`,
                todo: `Papier-PDF: ${r.missing.length} von ${r.paperSoll} fehlt` });
        }
        if (r.doubt.length) out.push({ ...base, kind: 'unclear', n: 1, text: `${title} (${r.doubt.join(', ')})`, todo: `unklar: ${r.doubt.join(', ')}` });

        // make-ups: online ones wait for their pool's sheet, paper ones (and 'keine') for a send log
        const groups = new Map();
        for (const m of r.openMakeups) {
            const st = m.online && m.pool ? m.pool.sheet.state : null;
            const kind = m.doubt ? 'unclear' : !m.online || st === 'keine' ? 'pdf' : st === 'ab' ? 'planned' : 'release';
            const key = kind + '|' + (m.doubt || '') + '|' + (kind === 'planned' ? m.pool.sheet.ab : '');
            if (!groups.has(key)) groups.set(key, { kind, list: [] });
            groups.get(key).list.push(m);
        }
        for (const { kind, list } of groups.values()) {
            const w = list.map(m => m.written).sort()[0];
            const age = Math.max(...list.map(m => m.age));
            const n = list.length, m0 = list[0];
            const what = kind === 'unclear' ? m0.doubt : kind === 'planned' ? `ab ${dm(m0.pool.sheet.ab)}` : `geschrieben ${dm(w)}`;
            const todo = kind === 'pdf' ? `${n} Nachschreiber Papier-PDF` : kind === 'planned' ? `${n} Nachschreiber Bogen ab ${wdm(m0.pool.sheet.ab.slice(0, 10))}`
                : kind === 'release' ? `${n} Nachschreiber Bogen freigeben` : `${n} Nachschreiber unklar (${m0.doubt})`;
            // released together with the test itself: the line names the test once, the briefing says "dazu"
            const folded = (kind === 'release' || kind === 'planned') && list.every(m => r.pools.some(p => p.pool === m.pool.pool))
                && out.some(x => x.r === r && !x.makeup && x.kind === kind);
            out.push({ r, kind, n, age, date: w, makeup: true, folded, text: `Nachschreiber ${title} (${n}, ${what})`, todo });
        }
    }
    return out;
}

function lineOut(R) {
    const all = todoItems(R), items = all.filter(x => !x.folded);
    if (!items.length) {
        const n = R.results.length, first = R.results[0];
        const nOn = R.results.filter(r => r.pools.length).length;
        return { text: 'RÜCKGABE: alles zurückgegeben' + (n ? ` (${n} ${n === 1 ? 'Test' : 'Tests'} seit ${dm(first.t.date)}`
            + (nOn ? `, ${nOn} davon online` : '') + ')' : ' (noch kein Test)'), open: false };
    }
    const of = k => items.filter(x => x.kind === k);
    const rel = of('release'), plan = of('planned'), pdf = of('pdf'), unc = of('unclear');
    const head = [];
    if (rel.length) head.push(`${rel.length} ${rel.length === 1 ? 'Bogen' : 'Bögen'} freigeben`);
    if (plan.length) head.push(`${plan.length} ${plan.length === 1 ? 'Bogen' : 'Bögen'} geplant`);
    if (pdf.length) head.push(`${sum(pdf)} Papier-PDF offen`);
    if (unc.length) head.push(`${unc.length} unklar`);
    const oldest = items.slice().sort((a, b) => b.age - a.age)[0];
    const done = R.results.filter(r => !r.mainOpen).length;
    const parts = [`RÜCKGABE: ${head.join(', ')} – älteste ${dm(oldest.date)} (${days(oldest.age)})` + (done ? `, ${done} zurückgegeben` : '')];
    const late = new Set(items.filter(x => x.age >= FRIST).map(x => x.r)).size;
    if (late) parts.push(`${late} über der 3-Wochen-Frist (BGySO § 16)`);
    if (rel.length) parts.push(`Bogen freigeben: ${rel.map(x => x.text).join(', ')}`);
    if (plan.length) parts.push(`Bogen geplant: ${plan.map(x => x.text).join(', ')}`);
    if (pdf.length) parts.push(`Papier-PDF: ${pdf.map(x => x.text).join(', ')}`);
    if (unc.length) parts.push(`unklar: ${unc.map(x => x.text).join(', ')}`);
    if (R.online && R.online.error) parts.push(`Online-Abgleich fehlt (${R.online.error})`);
    if (R.orphanLogs.length) parts.push(`${R.orphanLogs.length} Versandprotokoll(e) ohne Prüfung`);
    if (R.badRules.length) parts.push(`Ausnahmen-Liste: ${R.badRules.length} unlesbare Zeile(n)`);
    return { text: parts.join(' · '), open: true };
}

const onlineStand = R => !R.online ? '' : R.online.error ? `Online-Abgleich fehlt (${R.online.error})`
    : `Online-Abgaben Supabase, Stand ${R.online.stand ? standOf({ stand: R.online.stand }) : '?'}${R.online.note ? ' (' + R.online.note + ')' : ''}`;

function briefingOut(R, stand) {
    const out = [lineOut(R).text.split(' · ')[0]];
    const item = (age, frist) => age >= FRIST ? `Tag ${age}, Frist BGySO § 16 überschritten (seit ${wdm(frist)})` : `Tag ${age}, Frist ${wdm(frist)}`;
    const items = todoItems(R);
    const later = [];
    for (const r of R.results) {
        const mine = items.filter(x => x.r === r);
        const main = mine.filter(x => !x.makeup), mk = mine.filter(x => x.makeup);
        if (main.length) {
            const what = `${wdm(r.t.date)} ${r.t.name} ${classLabel(r.t.klassen)}`;
            const todo = main.map(x => x.todo).concat(mk.map(x => 'dazu ' + x.todo)).join(' · ');
            if (r.age >= RED_FROM) out.push(`- Rückgabe ${r.age >= FRIST ? 'überfällig' : 'offen'}: ${what} – ${item(r.age, r.frist)} · ${todo}`);
            else later.push(`${what} (Tag ${r.age})`);
            continue;
        }
        for (const x of mk) {                          // the test is back, these make-ups are not
            const what = `Nachschreiber ${r.t.name} ${classLabel(r.t.klassen)} vom ${dm(r.t.date)}, geschrieben ${wdm(x.date)}`;
            if (x.age >= RED_FROM) out.push(`- Rückgabe ${x.age >= FRIST ? 'überfällig' : 'offen'}: ${what} – ${item(x.age, addDays(x.date, FRIST))} · ${x.todo}`);
            else later.push(`${what} (Tag ${x.age})`);
        }
    }
    if (later.length) out.push(`- unter Tag ${RED_FROM}, noch nicht melden: ${later.join('; ')}`);
    if (R.orphanLogs.length) out.push(`- Versandprotokoll ohne passende Prüfung: ${R.orphanLogs.length}`);
    out.push(`(Prüfskript tools/rueckgabe-abgleich.js, ohne Namen; Prüfungen aus WebUntis, Stand ${stand || '?'}; `
        + `online = Bogen frei nach der Regel von quiz-engine.js${R.online ? ', ' + onlineStand(R) : ''}; Papier = Versandprotokoll von tk.py senden)`);
    return out.join('\n');
}

// where a send log lies, short: the last three folders ("MATH BGY 11/Klassenarbeit 1/Scans")
const logPlace = l => path.dirname(l.file).split(path.sep).slice(-3).join('/');

function fullOut(R, full, stand) {
    const out = [`Rückgabe-Abgleich · Stand ${wdm(R.asOf)} · Prüfungen WebUntis (${stand || '?'}) · Klassenlisten ${path.relative(REPO, LISTS)}/`
        + ` · Ausnahmen: ${fs.existsSync(EXCEPT_FILE) ? 'rueckgabe-ausnahmen.txt' : 'keine Datei'}` + (R.online ? ` · ${onlineStand(R)}` : '')];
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
        if (r.pools.length) {
            out.push(`  online ${classLabel(r.onClasses)}: ${r.nOnline} Abgaben am ${dm(r.t.date)} (${r.pools.map(p => p.pool).join(', ')})`
                + ` · Bogen ${sheetText(r.sheet, r.sheet.open ? sheetSince(r.t, r.pools) : null)}` + (r.waiting.length - r.noOnline > 0 ? ` · ${r.waiting.length - r.noOnline} SuS warten` : ''));
        }
        if (r.paperSoll) {
            out.push(`  Papier: ${r.paperSoll - r.missing.length} von ${r.paperSoll} im Versandprotokoll`
                + (r.paperOf.length ? ` · ${r.paperOf.length} mit zählender Papiernote (${r.paperOf.map(nm).join(', ')})` : ''));
        }
        if (r.missing.length && r.paperSoll > r.missing.length) out.push(`  fehlt (${r.missing.length}): ${r.missing.map(m => nm(m.p) + (m.grund ? ` (${m.grund})` : '')).join(', ')}`);
        else if (r.missing.length) out.push(`  noch niemand: ${r.missing.length} SuS` + (full ? ` (${r.missing.map(m => nm(m.p)).join(', ')})` : ''));
        if (r.doubt.length) {
            out.push(`  unklar: ${r.doubt.join(' · ')}` + (r.noOnline ? ' – nur Papier? dann „Papier Name“ in rueckgabe-ausnahmen.txt'
                + ' und PDF senden; nicht dabei? dann „- Name“ oder Nachschreib-Fall' : ''));
        }
        for (const m of r.makeups) {
            const st = m.dropped ? 'entfällt (nicht geschrieben)' : stepOf(m.c, 'geschrieben') !== 'erledigt' ? 'noch nicht geschrieben'
                : !m.due ? 'noch nicht korrigiert' : m.back ? `zurück (${m.how})`
                    : `OFFEN, geschrieben ${dm(m.written)}, Tag ${m.age}` + (m.doubt ? ` – ${m.doubt}` : m.pool ? ` – Bogen ${sheetText(m.pool.sheet)}` : '');
            out.push(`  Nachschreiber ${m.c.id} ${caseName(m.c, full)}${m.online ? ' (online)' : ''}: ${st}`);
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
        faelle: val('--faelle'), ausnahmen: val('--ausnahmen'), online: val('--online'), html: val('--html'),
    };
}

function readCache(file = CACHE) {
    const c = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(c.pruefungen)) throw new Error('Prüfungsliste ohne "pruefungen"');
    return c;
}

// The online side for the check: the counts live from Supabase (kept in ONLINE_CACHE; the cache stands in for a week
// when Supabase cannot be reached), or from --online <file>; the pages and quiz-shared.json from the repo (or --html).
// Whatever fails ends here as { error } - the check then says "unklar", it never stops.
async function onlineInput(o, examsDoc) {
    // the server's clock the engine would see: now, or the evening of an earlier --tag
    const now = o.asOf === isoOf(new Date()) ? new Date() : new Date(o.asOf + 'T21:00:00Z');
    try {
        let snap = null, note = '';
        if (o.online) snap = JSON.parse(fs.readFileSync(o.online, 'utf8'));
        else {
            const since = (examsDoc.schuljahr && examsDoc.schuljahr[0]) || `${schoolYearStart(o.asOf)}-08-01`;
            try {
                snap = await fetchOnline(since);
                try {
                    fs.mkdirSync(path.dirname(ONLINE_CACHE), { recursive: true });
                    fs.writeFileSync(ONLINE_CACHE + '.tmp', JSON.stringify(snap, null, 1));
                    fs.renameSync(ONLINE_CACHE + '.tmp', ONLINE_CACHE);
                } catch (e) { /* the cache is a convenience */ }
            } catch (e) {
                const c = fs.existsSync(ONLINE_CACHE) ? JSON.parse(fs.readFileSync(ONLINE_CACHE, 'utf8')) : null;
                if (!c || !(Date.now() - new Date(c.stand) < CACHE_DAYS * 86400000)) throw e;
                snap = c;
                note = `Cache, Supabase: ${String(e.message || e).slice(0, 60)}`;
            }
        }
        const html = o.html || path.join(REPO, 'HTML');
        const pages = pageList(o.html || null);
        const sharedFile = path.join(html, 'js', 'quiz-shared.json');
        const shared = fs.existsSync(sharedFile) ? JSON.parse(fs.readFileSync(sharedFile, 'utf8')) : null;
        return { ...(await onlineState(snap, pages, shared, o.asOf, now)), note };
    } catch (e) {
        return { error: String(e.message || e).slice(0, 120), pools: [] };
    }
}

async function evaluate(o, examsDoc) {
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
    const online = await onlineInput(o, examsDoc);
    return compare({ exams: examsDoc.pruefungen, logs, lists, rules, faelle, asOf: o.asOf, online });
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
        print(o, await evaluate(o, doc), standOf(doc));
    } catch (e) {
        fail(o, e.message);
    }
}

// ---------- direct call ----------

async function main() {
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
        if (doc) { if (Array.isArray(doc)) doc = { pruefungen: doc }; print(o, await evaluate(o, doc), standOf(doc)); return; }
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

module.exports = { run, compare, groupTests, readLog, testOfLog, parseExceptions, lineOut, briefingOut, fullOut, todoItems, classLabel,
    titleFit, sameClass, poolClasses, parsePool, engineRule, sheetOf, onlineState, assignPools, pageList };
