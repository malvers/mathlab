// Which graded online tests share questions - so no pupil sees the solutions of a question that another group, class
// or make-up still has to write (Doc, 03.12.2026: KA KI BGY26 group B shares 12 of 20 questions with group F, the FO
// make-up of 10.12.; group A is the very sheet of the FOS25-2 make-up of 15.12.).
//
//     node tools/quiz_shared.mjs           writes HTML/js/quiz-shared.json and lists the groups
//     node tools/quiz_shared.mjs --check   only lists them; exit 1 when the file on disk is out of date
//
// Run it after every new test or make-up version, and after setting QUIZ.loesungAb in a test page.
// quiz-engine.js reads the file before it shows a corrected sheet (sheetStart): a test that shares questions keeps the
// sheet shut until the date "ab" of its entry - the latest QUIZ.loesungAb of the test itself and of every test it
// shares questions with; one of them without a date and there is no date at all, the sheet stays shut.
//
// Graded = sealed by its own file: QUIZ.requireCode, QUIZ.gradeScale or QUIZ.partB, and not an exercise sheet
// (solutions: 'always', submit: false). A question counts as shared when its text (normalised) is the same and at
// least two of its options are too - the order of the options does not matter, groups get them shuffled. Paper-only
// versions are not in the repo: whoever builds one from an online test sets loesungAb past its date.
//
// Also a module (no side effects on import): quizPages() reads every QUIZ of the site, sharedList() builds the list
// above - tools/rueckgabe-abgleich.js uses both to find the test page behind an online pool.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url).pathname;
export const HTML = join(ROOT, 'HTML');
export const OUT = join(HTML, 'js', 'quiz-shared.json');

export function pages(dir) {
    const out = [];
    for (const name of readdirSync(dir)) {
        if (name.startsWith('.') || name === 'node_modules') continue;
        const p = join(dir, name);
        const st = statSync(p);
        if (st.isDirectory()) out.push(...pages(p));
        else if (name.endsWith('.html')) out.push(p);
    }
    return out;
}

// the page's own QUIZ: its inline scripts before quiz-engine.js, run with a bare window (no DOM)
export function quizOf(file) {
    const src = readFileSync(file, 'utf8');
    const at = src.search(/<script[^>]*src="[^"]*quiz-engine\.js"/);
    if (at < 0 || !src.includes('window.QUIZ')) return null;
    const head = src.slice(0, at);
    const scripts = [...head.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
    const win = {};
    const ctx = vm.createContext({ window: win, Math, JSON, Date, URLSearchParams, Object, Array, String, Number,
        location: { search: '', pathname: '/' + relative(HTML, file), hostname: 'localhost' },
        document: { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] },
        console: { log() {}, warn() {}, error() {} } });
    for (const code of scripts) {
        try { vm.runInContext(code, ctx, { timeout: 2000 }); } catch (e) { /* not ours to judge */ }
    }
    return win.QUIZ && Array.isArray(win.QUIZ.questions) ? win.QUIZ : null;
}

export const norm = s => String(s == null ? '' : s).toLowerCase()
    .replace(/[„“”"‚‘’'«»]/g, '').replace(/\\[,;: ]/g, ' ').replace(/\s+/g, ' ').trim();

// every page of the site with a QUIZ and an id: { id, file (relative to HTML/), quiz, practice, graded }
export function quizPages(dir = HTML) {
    const out = [];
    for (const file of pages(dir)) {
        const q = quizOf(file);
        if (!q || !q.id) continue;
        out.push({ id: q.id, file: relative(HTML, file), quiz: q,
            practice: q.solutions === 'always' || q.submit === false,
            graded: q.requireCode === true || !!q.gradeScale || Number(q.partB) > 0 });
    }
    return out;
}

// the graded tests and the list quiz-engine.js reads: { tests: the graded tests, list: { hinweis, tests: entries } }
export function sharedList(all = quizPages()) {
    const tests = [];
    for (const p of all) {
        const q = p.quiz;
        if (p.practice || !p.graded) continue;
        tests.push({ id: q.id, file: p.file, ab: typeof q.loesungAb === 'string' ? q.loesungAb : null,
            loesung: q.loesung || 'nach-nachschreiben',
            qs: q.questions.map(x => ({ key: norm(x.q), opts: new Set((x.opts || []).map(norm)) })) });
    }

    // pairs of tests with the number of questions they share
    const shares = {};
    for (let i = 0; i < tests.length; i++) {
        for (let j = i + 1; j < tests.length; j++) {
            const a = tests[i], b = tests[j];
            if (a.id === b.id) continue;
            let n = 0;
            for (const qa of a.qs) {
                if (!qa.key) continue;
                if (b.qs.some(qb => qb.key === qa.key && [...qa.opts].filter(o => o && qb.opts.has(o)).length >= 2)) n++;
            }
            if (!n) continue;
            (shares[a.id] = shares[a.id] || {})[b.id] = n;
            (shares[b.id] = shares[b.id] || {})[a.id] = n;
        }
    }

    const byId = Object.fromEntries(tests.map(t => [t.id, t]));
    const entry = {};
    for (const id of Object.keys(shares).sort()) {
        const group = [id, ...Object.keys(shares[id])];
        const dates = group.map(g => byId[g].ab);
        entry[id] = {
            datei: byId[id].file,
            // the latest date of the test and all it shares questions with; one without a date - no date
            ab: dates.every(Boolean) ? dates.map(d => d.replace('T', ' ')).sort().pop().replace(' ', 'T') : null,
            teilt: Object.fromEntries(Object.keys(shares[id]).sort().map(k => [k, shares[id][k]]))
        };
    }
    return { tests, list: {
        hinweis: 'erzeugt von tools/quiz_shared.mjs - nicht von Hand ändern; quiz-engine.js sheetStart liest es',
        tests: entry
    } };
}

function main() {
    const CHECK = process.argv.includes('--check');
    const { tests, list } = sharedList();
    const entry = list.tests;
    const byId = Object.fromEntries(tests.map(t => [t.id, t]));
    const json = JSON.stringify(list, null, 1) + '\n';

    console.log(tests.length + ' bewertete Tests, ' + Object.keys(entry).length + ' teilen Fragen mit einem anderen:');
    for (const [id, e] of Object.entries(entry)) {
        const own = byId[id].ab;
        console.log('  ' + id + '  (' + e.datei + ')  Bogen ab: ' + (e.ab || 'gesperrt, Datum fehlt') +
            (own ? '' : ' · eigenes loesungAb fehlt'));
        for (const [k, n] of Object.entries(e.teilt)) console.log('      ' + n + ' gleiche Fragen mit ' + k + ' (' + byId[k].file + ')');
    }
    const old = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
    if (CHECK) {
        if (old !== json) { console.log('HTML/js/quiz-shared.json ist veraltet - node tools/quiz_shared.mjs'); process.exit(1); }
        console.log('HTML/js/quiz-shared.json ist aktuell.');
    } else if (old !== json) {
        writeFileSync(OUT, json);
        console.log('geschrieben: HTML/js/quiz-shared.json');
    } else {
        console.log('HTML/js/quiz-shared.json unverändert.');
    }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
