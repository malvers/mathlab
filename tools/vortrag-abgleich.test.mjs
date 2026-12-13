// The talk-slot check against the class lists (tools/vortrag-abgleich.js) on invented pupils - no real names here,
// ever: the real lists stay in klassenlisten/ on Doc's Mac.
//
//     node --test tools/vortrag-abgleich.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const A = require('./vortrag-abgleich.js');

// an invented class, the same shape as an Untis export (BOM, CRLF, "Klasse;Nachname;Vorname")
const CSV_A = '\uFEFFKlasse;Nachname;Vorname\r\n'
    + 'XYZ99-1;Kranich;Theresa\r\nXYZ99-1;Amsel;Konrad\r\nXYZ99-1;Specht;Frederik\r\nXYZ99-1;Dohle;Annemarie\r\n'
    + 'XYZ99-1;Fink;Kuno-Emil\r\nXYZ99-1;Meise;Wilma\r\nXYZ99-1;Reiher;Wilma\r\nXYZ99-1;Elster;Hugo\r\n'
    + 'XYZ99-1;Lerche;Ottilie\r\nXYZ99-1;Müller;Jürgen\r\n';
const CSV_B = 'Klasse;Nachname;Vorname\nXYZ99-2;Star;Emil\nXYZ99-2;Amsel;Hedwig-Rose\n';

const pupilsA = A.parseClassList(CSV_A, 'XYZ99-1');
const pupilsB = A.parseClassList(CSV_B, 'XYZ99-2');
const fmt = A.nameFmt(pupilsA.concat(pupilsB));
const names = list => list.map(fmt).sort();
const E = (name, place, date = '', extra = {}) => ({ name, place, date, idx: place, hidden: false, ...extra });

test('class list: BOM, CRLF, umlauts and hyphenated first names', () => {
    assert.equal(pupilsA.length, 10);
    assert.deepEqual(pupilsA[4].tok, ['kuno', 'emil', 'fink']);
    assert.equal(pupilsA[9].vor, 'Jürgen');
    assert.equal(fmt(pupilsA[0]), 'Theresa K.');
    // two pupils called Wilma with different surnames stay "Wilma M." / "Wilma R."
    assert.deepEqual([fmt(pupilsA[5]), fmt(pupilsA[6])], ['Wilma M.', 'Wilma R.']);
});

test('normalisation and phonetics', () => {
    assert.deepEqual(A.tokens('  Jürgen  MÜLLER '), ['juergen', 'mueller']);
    assert.deepEqual(A.tokens('Juergen M.'), ['juergen', 'm']);
    assert.equal(A.cologne('Müller'), '657');
    assert.equal(A.cologne('Konrad'), A.cologne('Conrad'));
    assert.notEqual(A.cologne('Konrad'), A.cologne('Hugo'));
    assert.equal(A.groupKey('XYZ99-2/xyz99-1'), 'XYZ99-1_XYZ99-2');
    assert.equal(A.groupKey('XYZ99-1 + XYZ99-2'), 'XYZ99-1_XYZ99-2');
});

test('one pupil, one entry: first name + initial, surname first, umlauts typed as ue, case', () => {
    const one = p => A.fitPupil(A.tokens(p), pupilsA.find(x => x.nach === 'Müller'));
    assert.equal(one('Jürgen M.'), 2);
    assert.equal(one('mueller juergen'), 2);
    assert.equal(one('JÜRGEN'), 2);
    assert.equal(one('J. M.'), 0);            // initials alone are too thin
    assert.equal(one('Jürgen S.'), 0);        // wrong surname letter
});

test('the full report of a group: without slot, twice, unknown, near spellings, aliases', () => {
    const rules = A.parseAliases([
        '# comment',
        'XYZ99-1: Tessi = Theresa',
        '*: Otti = Ottilie Lerche',
        'XYZ99-1: - Hugo Elster          # left the course',
        'not a rule',
    ].join('\n'));
    assert.equal(rules.filter(r => r.bad).length, 1);

    const entries = [
        E('Tessi', 1, '2026-12-14'),                    // alias -> Theresa K., sure
        E('Konrad Amsel', 2, '2026-12-14'),
        E('Conrad', 8, '2026-12-14'),                   // sounds like Konrad: second slot, but only "near"
        E('Fred', 3, '2027-01-11'),                     // nickname of Frederik -> pruefen, counted
        E('Anne-Marie D.', 4, '2027-01-11'),            // typed with a hyphen -> Annemarie, sure
        E('KunoEmil', 5, '2027-01-11'),                 // compound of a hyphenated first name, sure
        E('Otti', 6, '2027-01-25'),                     // "*" alias, whole entry
        E('Juergen Mueller', 13, '2027-01-11'),
        E('Jürgen M.', 7, '2027-01-25'),                // the same pupil again -> doppelt
        E('Xaver', 9, '2027-02-01'),                    // nobody of that name -> unbekannt
        E('Wilma', 10, '2027-02-01'),                   // two Wilmas, both without a slot -> mehrdeutig, unassigned
    ];
    const res = A.matchGroup(entries, pupilsA, rules, 'XYZ99-1');
    const d = A.describe(res, fmt);

    // Hugo is excepted by the "-" rule; both Wilmas stay open because "Wilma" fits either
    assert.deepEqual(names(res.ohne), ['Wilma M.', 'Wilma R.']);
    assert.deepEqual(names(res.skipped), ['Hugo E.']);
    assert.deepEqual(res.doppelt.map(x => fmt(x.p)).sort(), ['Jürgen M.', 'Konrad A.']);
    assert.ok(d.doppelt.includes('Jürgen M. (P7 25.01. + P13 11.01.)'), d.doppelt.join(' | '));
    assert.ok(d.doppelt.includes('Konrad A. (P2 14.12. + P8 14.12.?)'), d.doppelt.join(' | '));   // ? = near match
    assert.deepEqual(d.unbekannt, ['„Xaver“ (P9 01.02.)']);
    const pr = d.pruefen.join(' | ');
    assert.match(pr, /„Fred“ \(P3 11\.01\.\) ≈ Frederik S\.\?/);
    assert.match(pr, /„Conrad“ \(P8 14\.12\.\) ≈ Konrad A\.\?/);
    assert.match(pr, /„Wilma“ \(P10 01\.02\.\) ≈ Wilma M\. oder Wilma R\.\?$/);
    assert.equal(res.pruefen.length, 3);
});

test('ambiguous first name: the one without a slot, else the team that signed up twice', () => {
    // free rule: Wilma M. already has a slot, so the bare "Wilma" most likely is Wilma R.
    let res = A.matchGroup([E('Wilma Meise', 1), E('Wilma', 2)], pupilsA, [], 'XYZ99-1');
    assert.equal(res.ohne.some(p => p.nach === 'Reiher'), false);
    assert.match(A.describe(res, fmt).pruefen[0], /wohl Wilma R\., sonst ohne Platz/);

    // team rule: both Wilmas have a slot; the card of "Wilma" also holds Hugo and Konrad, who stand together with
    // Wilma M. on card 7 again -> the same team signed up twice, so "Wilma" counts as Wilma M., twice
    const team = [
        E('Wilma Reiher', 1), E('Theresa Kranich', 1),
        E('Wilma', 4), E('Hugo Elster', 4), E('Konrad Amsel', 4),
        E('Wilma M.', 7), E('Hugo E.', 7), E('Konrad A.', 7),
    ];
    res = A.matchGroup(team, pupilsA, [], 'XYZ99-1');
    assert.deepEqual(res.doppelt.map(x => fmt(x.p)).sort(), ['Hugo E.', 'Konrad A.', 'Wilma M.']);
    assert.match(A.describe(res, fmt).pruefen[0], /wohl Wilma M\.: dasselbe Team/);
});

test('coupled group of two classes: both lists, class-scoped alias applies to the pair', () => {
    const both = pupilsA.concat(pupilsB);
    const rules = A.parseAliases('XYZ99-2: Hedi = Hedwig-Rose\nXYZ99-3: Tessi = Theresa');
    const entries = pupilsA.filter(p => p.vor !== 'Theresa').map((p, i) => E(`${p.vor} ${p.nach}`, i + 1))
        .concat([E('Emil Star', 12), E('Hedi', 12), E('Tessi', 13)]);
    const res = A.matchGroup(entries, both, rules, A.groupKey('XYZ99-1/XYZ99-2'));
    // the XYZ99-3 rule does not reach this group: "Tessi" stays unknown and Theresa without a slot
    assert.deepEqual(names(res.ohne), ['Theresa K.']);
    assert.deepEqual(res.unbekannt.map(e => e.name), ['Tessi']);
    assert.equal(res.doppelt.length, 0);
    assert.equal(res.pupils, 12);
});

test('a card in the Fundus is no slot, and two names in one field count apart', () => {
    const entries = [
        E('Theresa Kranich', null, '', { hidden: true, where: 'Fundus' }),
        E('Konrad Amsel und Frederik Specht', 2, '2026-12-14'),
    ];
    const res = A.matchGroup(entries, pupilsA.slice(0, 3), [], 'XYZ99-1');
    assert.deepEqual(names(res.ohne), ['Theresa K.']);
    assert.match(A.describe(res, fmt).pruefen[0], /Theresa K\.: „Theresa Kranich“ steht auf einer ausgeblendeten Karte \(Fundus\)/);
});
