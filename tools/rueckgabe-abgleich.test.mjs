// The return check (tools/rueckgabe-abgleich.js) on invented classes, pupils and send logs - no real names here, ever:
// the real class lists stay in klassenlisten/, the send logs in the test folders, the cases in ~/Documents.
//
//     node --test tools/rueckgabe-abgleich.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const R = require('./rueckgabe-abgleich.js');
const V = require('./vortrag-abgleich.js');
const HERE = path.dirname(fileURLToPath(import.meta.url));

const CSV_1 = '﻿Klasse;Nachname;Vorname\r\nXYZ99-1;Kranich;Theresa\r\nXYZ99-1;Amsel;Konrad\r\nXYZ99-1;Specht;Frederik\r\n'
    + 'XYZ99-1;Dohle;Annemarie\r\n';
const CSV_2 = 'Klasse;Nachname;Vorname\nXYZ99-2;Star;Emil\nXYZ99-2;Elster;Hugo\n';
const CSV_Q = 'Klasse;Nachname;Vorname\nQRS77;Lerche;Ottilie\nQRS77;Meise;Wilma\nQRS77;Fink;Kuno-Emil\n';
const LISTS = {
    'xyz99-1': V.parseClassList(CSV_1, 'XYZ99-1'),
    'xyz99-2': V.parseClassList(CSV_2, 'XYZ99-2'),
    'qrs77': V.parseClassList(CSV_Q, 'QRS77'),
};

const EXAMS = [
    { date: '2026-11-03', klassen: ['XYZ99-1', 'XYZ99-2'], name: 'Klassenarbeit 1' },
    { date: '2026-11-10', klassen: ['XYZ99-1'], name: 'Probetest KI' },
    { date: '2026-11-10', klassen: ['XYZ99-2'], name: 'Probetest KI' },     // same day, same name: one test
    { date: '2026-11-12', klassen: ['QRS77'], name: 'Leistungstest 1' },
    { date: '2026-11-24', klassen: ['XYZ99-1', 'XYZ99-2'], name: 'Leistungstest 2' },
    { date: '2026-12-03', klassen: ['QRS77'], name: 'Klausur' },            // the day of the check: not back yet
    { date: '2026-12-10', klassen: ['QRS77'], name: 'Klausur 2' },          // future
];
const AS_OF = '2026-12-03';

// a send log as tk.py senden writes it
function log(test, klassen, mails, extra = {}) {
    return {
        test, klassen, datum: (test.match(/(\d{2})\.(\d{2})\.(\d{4})/) || []).slice(1).reverse().join('-') || null,
        nachschreiben: /nachschreib/i.test(test), pruefung: null, ...extra,
        laeufe: [{ modus: 'echt', start: '2026-11-05T18:00:00+01:00', ende: '2026-11-05T18:05:00+01:00',
            mails: mails.map(([name, status = 'gesendet', zeit = '2026-11-05T18:01:00+01:00']) => ({ name, status, zeit })),
            uebersprungen: extra.skip || [] }],
    };
}
const read = (raw, f = '/x/' + raw.test + '/versandprotokoll.json') => R.readLog(raw, f);

test('tests: one per day and name, only days before the check', () => {
    const t = R.groupTests(EXAMS, AS_OF);
    assert.deepEqual(t.map(x => x.date + ' ' + x.name), ['2026-11-03 Klassenarbeit 1', '2026-11-10 Probetest KI',
        '2026-11-12 Leistungstest 1', '2026-11-24 Leistungstest 2']);
    assert.deepEqual(t[1].klassen, ['XYZ99-1', 'XYZ99-2']);
    assert.equal(R.classLabel(['XYZ99-1', 'XYZ99-2']), 'XYZ99-1+2');
    assert.equal(R.classLabel(['FOG25-2', 'FOW25-2']), 'FOG25-2+FOW25-2');
    assert.ok(R.sameClass('XYZ99', 'XYZ99-2') && !R.sameClass('XYZ9', 'XYZ99-2'));
});

test('a send log finds its test: by day, by explicit day, a make-up folder by the best fitting earlier name', () => {
    const tests = R.groupTests(EXAMS, AS_OF);
    const by = l => (R.testOfLog(read(l), tests) || {}).name || null;
    assert.equal(by(log('Klassenarbeit 1 Mathe XYZ99 (03.11.2026)', ['XYZ99'], [])), 'Klassenarbeit 1');
    assert.equal(by(log('Irgendwas XYZ99-2', ['XYZ99-2'], [], { pruefung: '2026-11-10' })), 'Probetest KI');
    // written on 24.11. - the same day as Leistungstest 2 - but a make-up of the Probetest: never the same-day test
    assert.equal(by(log('Probetest KI XYZ99 - Nachschreiben (24.11.2026)', ['XYZ99'], [])), 'Probetest KI');
    assert.equal(by(log('Klassenarbeit 1 XYZ99 - Nachschreiben (24.11.2026)', ['XYZ99'], [])), 'Klassenarbeit 1');
    assert.equal(by(log('Fremder Test QRS77 (03.11.2026)', ['QRS77'], [])), null);     // no QRS77 test that day
});

test('returned: every pupil of the class lists in a send log; probe runs and failed mails do not count', () => {
    const full = log('Klassenarbeit 1 XYZ99 (03.11.2026)', ['XYZ99'],
        [['Theresa Kranich'], ['Konrad Amsel'], ['Frederik Specht'], ['Annemarie Dohle'], ['Emil Star'], ['Hugo Elster']]);
    const half = log('Probetest KI XYZ99 (10.11.2026)', ['XYZ99'],
        [['Theresa Kranich'], ['Konrad Amsel', 'fehler'], ['Emil Star']],
        { skip: [{ name: 'Hugo Elster', grund: 'Prüfen gesetzt' }] });
    half.laeufe.push({ modus: 'probe', mails: [{ name: 'Frederik Specht', status: 'gesendet' }] });
    const res = R.compare({ exams: EXAMS, logs: [read(full), read(half)], lists: LISTS, rules: [], faelle: null, asOf: AS_OF });
    const [ka, pt, lt1, lt2] = res.results;
    assert.equal(ka.open, false);
    assert.equal(ka.back, 6);
    assert.equal(ka.firstBack, '2026-11-05');
    assert.equal(pt.open, true);
    const nm = V.nameFmt(pt.pupils);
    assert.deepEqual(pt.missing.map(m => nm(m.p) + (m.grund ? ' / ' + m.grund : '')).sort(),
        ['Annemarie D.', 'Frederik S.', 'Hugo E. / Prüfen gesetzt', 'Konrad A.']);
    assert.equal(lt1.back, 0);
    assert.equal(lt1.age, 21);
    assert.equal(lt2.age, 9);
    assert.equal(res.orphanLogs.length, 0);
});

test('exceptions and spellings from rueckgabe-ausnahmen.txt', () => {
    const rules = R.parseExceptions([
        '# comment',
        'XYZ99: - Hugo Elster          # left the school',
        'XYZ99 ab 10.11.: - Emil Star',
        'QRS77 12.11.: - Wilma Meise',
        '*: Theres Kranich = Theresa Kranich',
        'kaputt ohne Doppelpunkt',
    ].join('\n'), 2026);
    assert.equal(rules.filter(r => r.bad).length, 1);
    assert.equal(rules.find(r => r.from).from, '2026-11-10');
    const l = log('Klassenarbeit 1 XYZ99 (03.11.2026)', ['XYZ99'],
        [['Theres Kranich'], ['Konrad Amsel'], ['Frederik Specht'], ['Annemarie Dohle'], ['Emil Star']]);
    const res = R.compare({ exams: EXAMS, logs: [read(l)], lists: LISTS, rules, faelle: null, asOf: AS_OF });
    const ka = res.results[0];
    assert.equal(ka.open, false, 'the alias makes "Theres" count, the leaver is out');
    assert.equal(ka.soll.length, 5);
    const pt = res.results[1];
    assert.equal(pt.soll.length, 4, 'from 10.11. on Emil Star is out as well');
    assert.equal(res.results[2].soll.length, 2, 'Wilma Meise only out of the test of 12.11.');
    assert.equal(res.badRules.length, 1);
});

test('make-ups: own clock, proof by send log or by the step "rueckgabe"; dropped or unwritten ones need nothing', () => {
    const faelle = {
        termine: [{ id: 'nt-1', datum: '2026-11-17' }],
        faelle: [
            { id: 'X1', name: 'Hugo Elster', klasse: 'XYZ99', leistung: 'Probetest KI', original: '2026-11-10', termin: 'nt-1',
              schritte: { geschrieben: { status: 'erledigt' }, korrigiert: { status: 'erledigt' }, note: { status: 'erledigt' } } },
            { id: 'X2', name: 'Konrad Amsel', klasse: 'XYZ99', leistung: 'Probetest KI', original: '2026-11-10',
              schritte: { geschrieben: { status: 'erledigt', zeit: '2026-11-20T16:00' }, korrigiert: { status: 'erledigt' },
                  rueckgabe: { status: 'erledigt', beleg: 'Papier zurück' } } },
            { id: 'X3', name: 'Annemarie Dohle', klasse: 'XYZ99', leistung: 'Probetest KI', original: '2026-11-10',
              schritte: { geschrieben: { status: 'entfällt' }, note: { status: 'erledigt' } } },
            { id: 'X4', name: 'Frederik Specht', klasse: 'XYZ99', leistung: 'Probetest KI', original: '2026-11-10',
              schritte: { geschrieben: { status: 'offen' } } },
            { id: 'X5', name: 'Wilma Meise', klasse: 'QRS77', leistung: 'Leistungstest 1', original: '2026-11-12',
              schritte: { geschrieben: { status: 'erledigt', zeit: '2026-11-30T14:00' }, korrigiert: { status: 'erledigt' } } },
        ],
    };
    const main = log('Probetest KI XYZ99 (10.11.2026)', ['XYZ99'], [['Theresa Kranich'], ['Emil Star']]);
    const lt = log('Leistungstest 1 QRS77 (12.11.2026)', ['QRS77'], [['Ottilie Lerche'], ['Kuno-Emil Fink']]);
    let res = R.compare({ exams: EXAMS, logs: [read(main), read(lt)], lists: LISTS, rules: [], faelle, asOf: AS_OF });
    const pt = res.results[1];
    assert.equal(pt.mainOpen, false, 'the regular pupils are all back');
    assert.deepEqual(pt.openMakeups.map(m => m.c.id), ['X1']);
    assert.equal(pt.openMakeups[0].written, '2026-11-17', 'no time on the step: the day of the make-up appointment');
    assert.equal(pt.openMakeups[0].age, 16);
    const st = id => pt.makeups.find(m => m.c.id === id);
    assert.equal(st('X2').back, true);
    assert.equal(st('X2').how, 'Schritt rueckgabe');
    assert.equal(st('X3').dropped, true);
    assert.equal(st('X4').due, false);
    const q = res.results[2];
    assert.equal(q.open, true);
    assert.equal(q.mainOpen, false);
    assert.equal(q.openMakeups[0].age, 3);

    let L = R.lineOut(res);
    // 03.11. and 24.11. have no log here (6 + 6 PDFs); 10.11. and 12.11. are back apart from their make-ups (1 + 1)
    assert.match(L.text, /^RÜCKGABE: 14 Papier-PDF offen – älteste 03\.11\. \(30 Tage\), 2 zurückgegeben/);
    assert.match(L.text, /Nachschreiber 10\.11\. Probetest KI XYZ99-1\+2 \(1, geschrieben 17\.11\.\)/);
    assert.match(L.text, /Nachschreiber 12\.11\. Leistungstest 1 QRS77 \(1, geschrieben 30\.11\.\)/);
    assert.ok(!/alles zurückgegeben/.test(L.text));

    // the make-up folder's log brings X1's sheet back
    const mk = log('Probetest KI XYZ99 - Nachschreiben (17.11.2026)', ['XYZ99'], [['Hugo Elster', 'gesendet', '2026-11-25T10:00:00+01:00']]);
    res = R.compare({ exams: EXAMS, logs: [read(main), read(lt), read(mk)], lists: LISTS, rules: [], faelle, asOf: AS_OF });
    assert.equal(res.results[1].open, false);
    assert.equal(res.results[1].makeups.find(m => m.c.id === 'X1').how, 'Versandprotokoll');
    // ... but not as of a day before it was sent
    res = R.compare({ exams: EXAMS, logs: [read(main), read(lt), read(mk)], lists: LISTS, rules: [], faelle, asOf: '2026-11-24' });
    assert.equal(res.results[1].open, true);
});

test('line: green words only when everything is back; briefing: from day 10 asks, from day 21 the deadline is past', () => {
    const all = [
        log('Klassenarbeit 1 XYZ99 (03.11.2026)', ['XYZ99'], [['Theresa Kranich'], ['Konrad Amsel'], ['Frederik Specht'], ['Annemarie Dohle'], ['Emil Star'], ['Hugo Elster']]),
        log('Probetest KI XYZ99 (10.11.2026)', ['XYZ99'], [['Theresa Kranich'], ['Konrad Amsel'], ['Frederik Specht'], ['Annemarie Dohle'], ['Emil Star'], ['Hugo Elster']]),
        log('Leistungstest 1 QRS77 (12.11.2026)', ['QRS77'], [['Ottilie Lerche'], ['Wilma Meise'], ['Kuno-Emil Fink']]),
        log('Leistungstest 2 XYZ99 (24.11.2026)', ['XYZ99'], [['Theresa Kranich'], ['Konrad Amsel'], ['Frederik Specht'], ['Annemarie Dohle'], ['Emil Star'], ['Hugo Elster']]),
    ].map(l => read(l));
    let res = R.compare({ exams: EXAMS, logs: all, lists: LISTS, rules: [], faelle: null, asOf: AS_OF });
    assert.deepEqual(R.lineOut(res), { text: 'RÜCKGABE: alles zurückgegeben (4 Tests seit 03.11.)', open: false });

    // only the class lists, no logs at all
    res = R.compare({ exams: EXAMS, logs: [], lists: LISTS, rules: [], faelle: null, asOf: AS_OF });
    const L = R.lineOut(res);
    assert.match(L.text, /^RÜCKGABE: 21 Papier-PDF offen – älteste 03\.11\. \(30 Tage\) · 3 über der 3-Wochen-Frist \(BGySO § 16\) · Papier-PDF: 03\.11\. Klassenarbeit 1 XYZ99-1\+2 \(6 von 6, 30 Tage\)/);
    assert.equal(L.open, true);
    const B = R.briefingOut(res, 'Test').split('\n');
    assert.equal(B[0], 'RÜCKGABE: 21 Papier-PDF offen – älteste 03.11. (30 Tage)');
    assert.match(B[1], /^- Rückgabe überfällig: Di 03\.11\. Klassenarbeit 1 XYZ99-1\+2 – Tag 30, Frist BGySO § 16 überschritten \(seit Di 24\.11\.\) · Papier-PDF: 6 von 6 fehlt$/);
    assert.match(B[3], /^- Rückgabe überfällig: Do 12\.11\. Leistungstest 1 QRS77 – Tag 21, Frist BGySO § 16 überschritten/);
    assert.ok(B.some(l => /^- unter Tag 10, noch nicht melden: Di 24\.11\. Leistungstest 2 XYZ99-1\+2 \(Tag 9\)$/.test(l)));
    // day 10 to 20: asked for, deadline still ahead
    res = R.compare({ exams: EXAMS, logs: [], lists: LISTS, rules: [], faelle: null, asOf: '2026-11-22' });
    const B2 = R.briefingOut(res, 'Test').split('\n');
    assert.match(B2[1], /^- Rückgabe offen: Di 03\.11\. Klassenarbeit 1 XYZ99-1\+2 – Tag 19, Frist Di 24\.11\. · Papier-PDF: 6 von 6 fehlt$/);
    assert.ok(B2.some(l => /^- Rückgabe offen: Di 10\.11\. Probetest KI XYZ99-1\+2 – Tag 12/.test(l)));
    assert.ok(!B2.some(l => /Leistungstest 2/.test(l)), 'not written yet on 22.11.');
    assert.ok(!B2.join('\n').match(/Kranich|Amsel|Elster/), 'the briefing never names a pupil');
});

test('a class without list stays open, a log without test is reported', () => {
    const lists = { 'xyz99-1': LISTS['xyz99-1'] };
    const stray = log('Ganz anderer Test ABC11 (01.10.2026)', ['ABC11'], [['Emil Star']]);
    const res = R.compare({ exams: EXAMS.slice(0, 1), logs: [read(stray)], lists, rules: [], faelle: null, asOf: AS_OF });
    assert.deepEqual(res.results[0].missingLists, ['XYZ99-2']);
    assert.equal(res.results[0].mainOpen, true);
    assert.equal(res.orphanLogs.length, 1);
    assert.match(R.lineOut(res).text, /1 Versandprotokoll\(e\) ohne Prüfung/);
});

test('command line with fixture files: --line exit codes, --voll names only there', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rueckgabe-fix-'));
    try {
        fs.mkdirSync(path.join(dir, 'listen'));
        fs.writeFileSync(path.join(dir, 'listen', 'xyz99-1.csv'), CSV_1);
        fs.writeFileSync(path.join(dir, 'listen', 'xyz99-2.csv'), CSV_2);
        fs.writeFileSync(path.join(dir, 'listen', 'mail-XYZ99.csv'), '"Name";"E-Mail"\n');     // ignored
        fs.writeFileSync(path.join(dir, 'pruefungen.json'), JSON.stringify({ stand: '2026-12-03T17:00:00Z', pruefungen: EXAMS.slice(0, 1) }));
        const folder = path.join(dir, 'onedrive', 'UNTERRICHT', 'MATHE XYZ', 'KA 1', 'Scans');
        fs.mkdirSync(folder, { recursive: true });
        fs.mkdirSync(path.join(folder, '_korrektur'));
        const raw = log('Klassenarbeit 1 XYZ99 (03.11.2026)', ['XYZ99'], [['Theresa Kranich'], ['Konrad Amsel'], ['Frederik Specht'], ['Annemarie Dohle'], ['Emil Star']]);
        fs.writeFileSync(path.join(folder, 'versandprotokoll.json'), JSON.stringify(raw));
        // a log under an "_" folder is not read (working copies of the tools)
        fs.writeFileSync(path.join(folder, '_korrektur', 'versandprotokoll.json'), JSON.stringify(log('Klassenarbeit 1 XYZ99 (03.11.2026)', ['XYZ99'], [['Hugo Elster']])));
        const none = path.join(dir, 'nichts.txt');
        // nothing written online, no pages: never Supabase or the repo's pages from a test
        fs.writeFileSync(path.join(dir, 'online.json'), JSON.stringify({ stand: '2026-12-03T17:00:00Z', abgaben: [], ende: {} }));
        fs.mkdirSync(path.join(dir, 'html'));
        const hermetic = ['--online', path.join(dir, 'online.json'), '--html', path.join(dir, 'html')];
        const cli = (...extra) => spawnSync(process.execPath, [path.join(HERE, 'rueckgabe-abgleich.js'), '--pruefungen', path.join(dir, 'pruefungen.json'),
            '--wurzel', path.join(dir, 'onedrive'), '--klassenlisten', path.join(dir, 'listen'), '--faelle', none, '--ausnahmen', none,
            '--tag', AS_OF, ...hermetic, ...extra], { encoding: 'utf8' });
        let r = cli('--line');
        assert.equal(r.status, 1);
        assert.equal(r.stdout.trim(), 'RÜCKGABE: 1 Papier-PDF offen – älteste 03.11. (30 Tage) · 1 über der 3-Wochen-Frist (BGySO § 16) · Papier-PDF: 03.11. Klassenarbeit 1 XYZ99-1+2 (1 von 6, 30 Tage)');
        r = cli();
        assert.match(r.stdout, /fehlt \(1\): Hugo E\./);
        assert.ok(!/Elster/.test(r.stdout));
        r = cli('--voll');
        assert.match(r.stdout, /fehlt \(1\): Hugo Elster/);
        // the same with the missing pupil out: all back, exit 0
        fs.writeFileSync(path.join(dir, 'ausnahmen.txt'), 'XYZ99-2: - Hugo Elster\n');
        r = spawnSync(process.execPath, [path.join(HERE, 'rueckgabe-abgleich.js'), '--pruefungen', path.join(dir, 'pruefungen.json'), '--wurzel', path.join(dir, 'onedrive'),
            '--klassenlisten', path.join(dir, 'listen'), '--faelle', none, '--ausnahmen', path.join(dir, 'ausnahmen.txt'), '--tag', AS_OF, ...hermetic, '--line'], { encoding: 'utf8' });
        assert.equal(r.status, 0);
        assert.equal(r.stdout.trim(), 'RÜCKGABE: alles zurückgegeben (1 Test seit 03.11.)');
        // a broken exam file: the line says so, exit 3
        fs.writeFileSync(path.join(dir, 'kaputt.json'), '{');
        r = spawnSync(process.execPath, [path.join(HERE, 'rueckgabe-abgleich.js'), '--pruefungen', path.join(dir, 'kaputt.json'), '--line'], { encoding: 'utf8' });
        assert.equal(r.status, 3);
        assert.match(r.stdout, /^RÜCKGABE: Abgleich FEHLGESCHLAGEN/);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

// ---------- online tests (Doc, 03.12.2026 evening: "Die machen den Test online und tschüss.") ----------

// pages as tools/quiz_shared.mjs reads them - invented ids, the release rule is the real one of quiz-engine.js
const PAGES = [
    { id: 'probe-ki', version: 'v1', title: 'Probetest KI · XYZ99', loesungAb: '2026-11-20', graded: true },   // open since 20.11.
    { id: 'lt1-qrs', version: 'v1', title: 'Leistungstest 1 · QRS77', graded: true },                           // no date: shut
    { id: 'lt2-xyz', version: 'v1', title: 'Leistungstest 2 · XYZ99', loesungAb: '2026-12-16', graded: true },  // a date ahead
    { id: 'ka1-xyz', version: 'v1', title: 'Klassenarbeit 1 · XYZ99', loesung: 'nach-ende', graded: true },     // ENDE decides
    { id: 'lt2-sofort', version: 'v2', title: 'Leistungstest 2 · XYZ99', loesung: 'sofort', graded: true },
    { id: 'mathe-x', version: 'v1', title: 'Mathe-Test · XYZ99-1', loesung: 'sofort', graded: true },
    { id: 'quiz-x', version: 'v1', title: 'Quiz', loesung: 'sofort', graded: true },
];
const SHARED = { tests: {} };
const online = (abgaben, { pages = PAGES, shared = SHARED, ende = {}, asOf = AS_OF } = {}) =>
    R.onlineState({ stand: '2026-12-03T17:00:00Z', abgaben, ende }, pages, shared, asOf, new Date(asOf + 'T17:00:00Z'));

test('pools: name -> page and class; "FOG-FOW25-2" is two classes, "9a-2" a fresh pool of 9a', () => {
    assert.deepEqual(R.poolClasses('FOG-FOW25-2'), ['FOG25-2', 'FOW25-2']);
    assert.deepEqual(R.poolClasses('BGY26'), ['BGY26']);
    const pages = [{ id: 'probe', version: 'v1' }, { id: 'probe-b', version: 'v2' }];
    assert.deepEqual((({ quiz, klasse }) => ({ quiz, klasse }))(R.parsePool('probe-b-v2-FOG-FOW25-2', pages)), { quiz: 'probe-b', klasse: 'FOG-FOW25-2' });
    assert.equal(R.parsePool('probe-v1-9a-2', pages).klasse, '9a-2');
    assert.equal(R.parsePool('probe-v1', pages).klasse, '');
    const lost = R.parsePool('weg-v3-QRS77', pages);
    assert.equal(lost.page, null);
    assert.equal(lost.quiz, 'weg');
    assert.equal(lost.klasse, 'QRS77');
});

test('the release rule is the engine\'s own: sofort, nach-nachschreiben (own or group date), nach-ende, keine', async () => {
    const rule = R.engineRule();
    const now = new Date('2026-12-03T17:00:00Z');              // 18:00 in Dresden
    const list = { tests: { g1: { ab: '2026-12-01', teilt: { g2: 4 } }, g3: { ab: null, teilt: { g4: 2 } }, g5: { ab: '2026-12-16', teilt: { g6: 1 } } } };
    const st = async (page, ended = false, shared = list) => (await R.sheetOf(rule, page, shared, ended, now));
    assert.equal((await st({ id: 'x', loesung: 'sofort' })).state, 'frei');
    assert.equal((await st({ id: 'g1', loesung: 'sofort' })).open, true, 'shared, the group date is past');
    assert.equal((await st({ id: 'g3', loesung: 'sofort' })).state, 'datum-fehlt', 'shared questions overrule sofort');
    assert.equal((await st({ id: 'x' })).state, 'datum-fehlt', 'default without loesungAb stays shut');
    assert.equal((await st({ id: 'x', loesungAb: '2026-12-02' })).state, 'frei');
    assert.deepEqual(await st({ id: 'x', loesungAb: '2026-12-03T19:00' }), { open: false, state: 'ab', ab: '2026-12-03T19:00' });
    assert.equal((await st({ id: 'g5', loesungAb: '2026-12-01' })).ab, '2026-12-16', 'the later date of the group wins');
    assert.equal((await st({ id: 'x', loesung: 'nach-ende' })).state, 'ende-fehlt');
    assert.equal((await st({ id: 'x', loesung: 'nach-ende' }, true)).state, 'frei');
    assert.equal((await st({ id: 'x', loesung: 'keine' }, true)).state, 'keine');
    assert.equal((await st({ id: 'x', loesung: 'sofort' }, false, null)).state, 'datum-fehlt', 'no list at all: only a date of the page');
    assert.equal((await st({ id: 'x', revealAfterSubmit: true })).state, 'frei', 'not sealed: solutions with "Abgegeben"');
});

test('online: an open sheet is the return (no send log); a shut one asks for the release, a date ahead is planned', async () => {
    const on = await online([
        { pool: 'probe-ki-v1-XYZ99', tag: '2026-11-10', n: 6 },
        { pool: 'lt1-qrs-v1-QRS77', tag: '2026-11-12', n: 3 },
        { pool: 'lt2-xyz-v1-XYZ99', tag: '2026-11-24', n: 6 },
        { pool: 'ka1-xyz-v1-XYZ99-1', tag: '2026-11-03', n: 4 },
        { pool: 'ka1-xyz-v1-XYZ99-2', tag: '2026-11-03', n: 2 },
        { pool: 'probe-ki-v1-GENII', tag: '2026-11-10', n: 2 },                 // Doc's own try-out: no class of the test
    ], { ende: { 'ka1-xyz-v1-XYZ99-1': '2026-11-03T09:30' } });
    let res = R.compare({ exams: EXAMS, logs: [], lists: LISTS, rules: [], faelle: null, asOf: AS_OF, online: on });
    const [ka, pt, lt1, lt2] = res.results;
    assert.equal(pt.open, false, 'open since 20.11., nobody needs a mail');
    assert.equal(pt.firstBack, '2026-11-20');
    assert.equal(pt.nOnline, 6, 'the GENII pool does not count');
    assert.equal(lt1.sheet.state, 'datum-fehlt');
    assert.equal(lt1.waiting.length, 3);
    assert.equal(lt2.sheet.state, 'ab');
    assert.equal(ka.sheet.state, 'ende-fehlt', 'one pool of two without ENDE: the test waits');
    const L = R.lineOut(res);
    assert.equal(L.text, 'RÜCKGABE: 2 Bögen freigeben, 1 Bogen geplant – älteste 03.11. (30 Tage), 1 zurückgegeben'
        + ' · 2 über der 3-Wochen-Frist (BGySO § 16)'
        + ' · Bogen freigeben: 03.11. Klassenarbeit 1 XYZ99-1+2 (30 Tage, ENDE fehlt), 12.11. Leistungstest 1 QRS77 (21 Tage)'
        + ' · Bogen geplant: 24.11. Leistungstest 2 XYZ99-1+2 (ab 16.12.)');
    const B = R.briefingOut(res, 'Test').split('\n');
    assert.match(B[1], /^- Rückgabe überfällig: Di 03\.11\. Klassenarbeit 1 XYZ99-1\+2 – Tag 30, .* · Bogen freigeben \(„Lösungen“ in Mission Control\), 6 online$/);
    assert.match(B[2], /^- Rückgabe überfällig: Do 12\.11\. Leistungstest 1 QRS77 – Tag 21, .* · Bogen freigeben \(loesungAb fehlt\), 3 online$/);
    assert.ok(B.some(l => /unter Tag 10, noch nicht melden: Di 24\.11\. Leistungstest 2 XYZ99-1\+2 \(Tag 9\)/.test(l)));
    assert.ok(!B.join('\n').match(/Kranich|Amsel|Elster|Lerche/), 'no names');

    // ENDE for the second pool, the dates reached: everything back, green
    const on2 = await online([
        { pool: 'probe-ki-v1-XYZ99', tag: '2026-11-10', n: 6 }, { pool: 'lt1-qrs-v1-QRS77', tag: '2026-11-12', n: 3 },
        { pool: 'lt2-xyz-v1-XYZ99', tag: '2026-11-24', n: 6 },
        { pool: 'ka1-xyz-v1-XYZ99-1', tag: '2026-11-03', n: 4 }, { pool: 'ka1-xyz-v1-XYZ99-2', tag: '2026-11-03', n: 2 },
    ], { pages: PAGES.map(p => (p.id === 'lt1-qrs' ? { ...p, loesungAb: '2026-12-01' } : p)), asOf: '2026-12-17',
        ende: { 'ka1-xyz-v1-XYZ99-1': '2026-11-03T09:30', 'ka1-xyz-v1-XYZ99-2': '2026-12-04T08:00' } });
    res = R.compare({ exams: EXAMS.slice(0, 5), logs: [], lists: LISTS, rules: [], faelle: null, asOf: '2026-12-17', online: on2 });
    assert.deepEqual(R.lineOut(res), { text: 'RÜCKGABE: alles zurückgegeben (4 Tests seit 03.11., 4 davon online)', open: false });
    // ... but as of 03.12. the ENDE of 04.12. had not been sent yet
    const before = await online([{ pool: 'ka1-xyz-v1-XYZ99-2', tag: '2026-11-03', n: 2 }], { ende: { 'ka1-xyz-v1-XYZ99-2': '2026-12-04T08:00' } });
    assert.equal(before.pools[0].ende, null);
});

test('paper with and without a send log next to online: mixed test, a counted paper grade, online and paper make-ups', async () => {
    const on = await online([{ pool: 'lt2-sofort-v2-XYZ99-1', tag: '2026-11-24', n: 3 }]);
    const rules = R.parseExceptions('XYZ99 24.11.: Papier Annemarie Dohle\n', 2026);
    assert.equal(rules[0].paper.join(' '), 'annemarie dohle');
    const faelle = { termine: [], faelle: [
        { id: 'X6', name: 'Frederik Specht', klasse: 'XYZ99', leistung: 'Leistungstest 2', original: '2026-11-24', fassung: 'online (Pool lt2-sofort-v2-XYZ99-1)',
          schritte: { geschrieben: { status: 'erledigt', zeit: '2026-11-26T14:00' }, korrigiert: { status: 'erledigt' } } },
        { id: 'X7', name: 'Hugo Elster', klasse: 'XYZ99', leistung: 'Leistungstest 2', original: '2026-11-24', fassung: 'Gruppe A',
          schritte: { geschrieben: { status: 'erledigt', zeit: '2026-11-27T14:00' }, korrigiert: { status: 'erledigt' } } },
    ] };
    // XYZ99-1 online (open at once), XYZ99-2 paper: one of its two in the log; Annemarie's paper grade counted, no PDF yet
    const paper = log('Leistungstest 2 XYZ99 (24.11.2026)', ['XYZ99'], [['Emil Star', 'gesendet', '2026-11-30T18:00:00+01:00']]);
    let res = R.compare({ exams: EXAMS, logs: [read(paper)], lists: LISTS, rules, faelle, asOf: AS_OF, online: on });
    const lt2 = res.results[3];
    const nm = V.nameFmt(lt2.pupils);
    assert.deepEqual(lt2.onClasses, ['XYZ99-1']);
    assert.deepEqual(lt2.sollOn.map(nm).sort(), ['Konrad A.', 'Theresa K.'], 'the make-up and the paper grade are not online pupils');
    assert.deepEqual(lt2.sollPaper.map(nm).sort(), ['Annemarie D.', 'Emil S.']);
    assert.deepEqual(lt2.missing.map(m => nm(m.p)), ['Annemarie D.']);
    assert.equal(lt2.doubt.length, 0, '3 submissions for 2 online pupils: nobody without');
    const mk = id => lt2.makeups.find(m => m.c.id === id);
    assert.equal(mk('X6').back, true);
    assert.equal(mk('X6').how, 'Online-Bogen frei');
    assert.equal(mk('X7').back, false, 'a paper make-up needs the send log');
    let L = R.lineOut(res);
    assert.match(L.text, /Papier-PDF: [^·]*24\.11\. Leistungstest 2 XYZ99-1\+2 \(1 von 2, 9 Tage\), Nachschreiber 24\.11\. Leistungstest 2 XYZ99-1\+2 \(1, geschrieben 27\.11\.\)/);

    // the PDF for Annemarie and the make-up folder's log for Hugo: the test is back
    const paper2 = log('Leistungstest 2 XYZ99 (24.11.2026)', ['XYZ99'], [['Emil Star'], ['Annemarie Dohle']]);
    const mkLog = log('Leistungstest 2 XYZ99 - Nachschreiben (27.11.2026)', ['XYZ99'], [['Hugo Elster', 'gesendet', '2026-12-01T10:00:00+01:00']]);
    res = R.compare({ exams: EXAMS, logs: [read(paper2), read(mkLog)], lists: LISTS, rules, faelle, asOf: AS_OF, online: on });
    assert.equal(res.results[3].open, false);
    assert.equal(res.results[3].firstBack, '2026-11-05', 'the first mail of the fixture log');
});

test('unklar, never guessed: fewer submissions than pupils, a pool that fits two tests, a missing page, no online counts', async () => {
    // 5 submissions, 6 pupils: who wrote on paper only? Not even a PDF to one of them settles it
    let on = await online([{ pool: 'probe-ki-v1-XYZ99', tag: '2026-11-10', n: 5 }]);
    const hugo = log('Probetest KI XYZ99 (10.11.2026)', ['XYZ99'], [['Hugo Elster']]);
    let res = R.compare({ exams: EXAMS, logs: [read(hugo)], lists: LISTS, rules: [], faelle: null, asOf: AS_OF, online: on });
    assert.deepEqual(res.results[1].doubt, ['1 ohne Online-Abgabe']);
    assert.match(R.lineOut(res).text, /unklar: 10\.11\. Probetest KI XYZ99-1\+2 \(1 ohne Online-Abgabe\)/);
    // ... Doc marks him as paper: settled
    const rules = R.parseExceptions('XYZ99-2 10.11.: Papier Hugo Elster', 2026);
    res = R.compare({ exams: EXAMS, logs: [read(hugo)], lists: LISTS, rules, faelle: null, asOf: AS_OF, online: on });
    assert.equal(res.results[1].open, false);

    // two tests of XYZ99-1 on 10.11.: the page whose title fits one of them goes there ...
    const exams = EXAMS.concat([{ date: '2026-11-10', klassen: ['XYZ99-1'], name: 'Mathe-Test' }]);
    on = await online([{ pool: 'mathe-x-v1-XYZ99-1', tag: '2026-11-10', n: 4 }]);
    res = R.compare({ exams, logs: [], lists: LISTS, rules: [], faelle: null, asOf: AS_OF, online: on });
    let day = res.results.filter(r => r.t.date === '2026-11-10');
    assert.deepEqual(day.map(r => r.t.name + ':' + r.pools.length), ['Mathe-Test:1', 'Probetest KI:0']);
    // ... a page whose title fits neither: no pick
    on = await online([{ pool: 'quiz-x-v1-XYZ99-1', tag: '2026-11-10', n: 4 }]);
    res = R.compare({ exams, logs: [], lists: LISTS, rules: [], faelle: null, asOf: AS_OF, online: on });
    day = res.results.filter(r => r.t.date === '2026-11-10');
    assert.equal(day.length, 2);
    for (const r of day) assert.ok(r.doubt.includes('Pool quiz-x-v1-XYZ99-1 passt zu 2 Prüfungen'), r.t.name);

    // a pool whose page is not in the repo
    on = await online([{ pool: 'verschwunden-v1-QRS77', tag: '2026-11-12', n: 3 }]);
    res = R.compare({ exams: EXAMS, logs: [], lists: LISTS, rules: [], faelle: null, asOf: AS_OF, online: on });
    assert.deepEqual(res.results[2].doubt, ['Bogen: Testseite zu verschwunden-v1-QRS77 fehlt']);
    assert.equal(res.results[2].waiting.length, 3);
    assert.ok(!R.todoItems(res).some(x => x.r === res.results[2] && x.kind === 'release'), 'nothing to release on an unknown page');

    // no online counts at all: a test fully in a send log is back, the others are unclear - never "Papier-PDF"
    const full = log('Klassenarbeit 1 XYZ99 (03.11.2026)', ['XYZ99'],
        [['Theresa Kranich'], ['Konrad Amsel'], ['Frederik Specht'], ['Annemarie Dohle'], ['Emil Star'], ['Hugo Elster']]);
    res = R.compare({ exams: EXAMS, logs: [read(full)], lists: LISTS, rules: [], faelle: null, asOf: AS_OF, online: { error: 'Token fehlt', pools: [] } });
    assert.equal(res.results[0].open, false);
    assert.deepEqual(res.results[1].doubt, ['6 ohne Beleg, Online-Abgaben nicht lesbar']);
    const L = R.lineOut(res).text;
    assert.match(L, /^RÜCKGABE: 3 unklar – älteste 10\.11\. \(23 Tage\), 1 zurückgegeben/);
    assert.match(L, /Online-Abgleich fehlt \(Token fehlt\)/);
    assert.ok(!/Papier-PDF/.test(L));
});

test('command line, online end to end: a real page, the real engine, a snapshot of the counts', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rueckgabe-online-'));
    try {
        fs.mkdirSync(path.join(dir, 'listen'));
        fs.writeFileSync(path.join(dir, 'listen', 'xyz99-1.csv'), CSV_1);
        fs.writeFileSync(path.join(dir, 'listen', 'xyz99-2.csv'), CSV_2);
        fs.writeFileSync(path.join(dir, 'pruefungen.json'), JSON.stringify({ stand: '2026-12-03T17:00:00Z', pruefungen: EXAMS.slice(0, 1) }));
        fs.mkdirSync(path.join(dir, 'html', 'js'), { recursive: true });
        fs.writeFileSync(path.join(dir, 'html', 'js', 'quiz-shared.json'), JSON.stringify({ tests: {} }));
        const page = extra => '<!DOCTYPE html><html><body><script>window.QUIZ = { id: \'probe-ka\', version: \'v1\', title: \'Klassenarbeit 1\', '
            + 'requireCode: true, ' + extra + 'questions: [{ q: \'Eins?\', opts: [\'a\', \'b\'], solution: 0 }] };</script>\n'
            + '<script src="js/quiz-engine.js"></script></body></html>';
        fs.writeFileSync(path.join(dir, 'html', 'probe-ka.html'), page("loesung: 'sofort', "));
        fs.writeFileSync(path.join(dir, 'online.json'), JSON.stringify({ stand: '2026-12-03T17:00:00Z', ende: {},
            abgaben: [{ pool: 'probe-ka-v1-XYZ99', tag: '2026-11-03', n: 6 }] }));
        const none = path.join(dir, 'nichts.txt');
        const cli = (...extra) => spawnSync(process.execPath, [path.join(HERE, 'rueckgabe-abgleich.js'), '--pruefungen', path.join(dir, 'pruefungen.json'),
            '--wurzel', path.join(dir, 'leer'), '--klassenlisten', path.join(dir, 'listen'), '--faelle', none, '--ausnahmen', none,
            '--tag', AS_OF, '--html', path.join(dir, 'html'), ...extra], { encoding: 'utf8' });
        let r = cli('--online', path.join(dir, 'online.json'), '--line');
        assert.equal(r.stdout.trim(), 'RÜCKGABE: alles zurückgegeben (1 Test seit 03.11., 1 davon online)');
        assert.equal(r.status, 0);
        // the page without a release date: the sheet stays shut, Doc has to release it
        fs.writeFileSync(path.join(dir, 'html', 'probe-ka.html'), page(''));
        r = cli('--online', path.join(dir, 'online.json'), '--line');
        assert.equal(r.status, 1);
        assert.equal(r.stdout.trim(), 'RÜCKGABE: 1 Bogen freigeben – älteste 03.11. (30 Tage) · 1 über der 3-Wochen-Frist (BGySO § 16)'
            + ' · Bogen freigeben: 03.11. Klassenarbeit 1 XYZ99-1+2 (30 Tage)');
        r = cli('--online', path.join(dir, 'online.json'));
        assert.match(r.stdout, /online XYZ99-1\+2: 6 Abgaben am 03\.11\. \(probe-ka-v1-XYZ99\) · Bogen gesperrt, loesungAb fehlt \(probe-ka\) · 6 SuS warten/);
        r = cli('--online', path.join(dir, 'online.json'), '--briefing');
        assert.match(r.stdout, /^- Rückgabe überfällig: Di 03\.11\. Klassenarbeit 1 XYZ99-1\+2 – .* · Bogen freigeben \(loesungAb fehlt\), 6 online$/m);
        assert.ok(!/Kranich|Amsel|Specht|Dohle|Star|Elster/.test(r.stdout));
        // unreadable counts: the line says so and stays red, the run never breaks
        fs.writeFileSync(path.join(dir, 'kaputt.json'), '{');
        r = cli('--online', path.join(dir, 'kaputt.json'), '--line');
        assert.equal(r.status, 1);
        assert.match(r.stdout, /^RÜCKGABE: 1 unklar – .*Online-Abgleich fehlt/);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});
