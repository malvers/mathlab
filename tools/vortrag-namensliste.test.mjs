// The encrypted class lists for the talk sign-up (tools/vortrag-namensliste.js + HTML/svp/svp-namensliste.js) on
// invented pupils - no real names here, ever. Checks that what the tool encrypts is exactly what the page opens,
// that nothing opens without the key, and that the check (vortrag-abgleich.js) knows a picked name for sure.
//
//     node --test tools/vortrag-namensliste.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const NL = require('./vortrag-namensliste.js');
const A = require('./vortrag-abgleich.js');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const SVP = path.join(HERE, '..', 'HTML', 'svp');

const CSV = '﻿Klasse;Nachname;Vorname\r\n'
    + 'XYZ99-1;Kranich;Theresa\r\nXYZ99-1;Amsel;Konrad\r\nXYZ99-1;Specht;Anna\r\nXYZ99-1;Dohle;Andreas\r\n'
    + 'XYZ99-1;Fink;Jan\r\nXYZ99-1;Meise;Wilma\r\nXYZ99-1;Elster;Hugo\r\n';
const CSV_B = 'Klasse;Nachname;Vorname\nXYZ99-2;Fink;Jan\nXYZ99-2;Star;Emil\n';
const pupils = A.parseClassList(CSV, 'XYZ99-1');
const salt = NL.b64u(Buffer.alloc(16, 7));
const keyRaw = new Uint8Array(32).map((_, i) => i * 7 + 3);
const key = NL.b64u(keyRaw);
// arrays made inside the vm context have that context's prototype - compare their items, not the objects
const ns = a => Array.from(a, x => (typeof x === 'string' ? x : x.n));

// the page module in a bare browser-like context: WebCrypto, base64, localStorage, location, history
function pageModule(stored, hash = '') {
    const store = new Map(stored ? [['svp-namensliste:informatik9/ZZTEST', stored]] : []);
    const win = {
        crypto: globalThis.crypto, TextEncoder, TextDecoder, btoa, atob, console,
        localStorage: { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)) },
        location: { hash, pathname: '/svp/informatik/informatik9a-vortraege.html', search: '?g=ZZTEST' },
        history: { state: null, replaceState(_, __, url) { win.location.hash = ''; win.replaced = url; } },
    };
    win.window = win;
    vm.createContext(win);
    vm.runInContext(fs.readFileSync(path.join(SVP, 'svp-namensliste.js'), 'utf8'), win);
    return { NLP: win.svpNamensliste, win, store };
}

test('ids: 10 base32 letters, stable, different per pupil and per salt', () => {
    const ids = pupils.map(p => NL.idFor(salt, p));
    ids.forEach(id => assert.match(id, /^[a-z2-7]{10}$/));
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(NL.idFor(salt, pupils[0]), ids[0]);
    assert.notEqual(NL.idFor(NL.b64u(Buffer.alloc(16, 8)), pupils[0]), ids[0]);
    assert.equal(NL.base32(Buffer.from('foobar')), 'mzxw6ytboi');      // RFC 4648 test vector, lower case
});

test('list of a group: "- Name" rules leave pupils out, the same full name twice gets its class', () => {
    const rules = A.parseAliases('XYZ99-1: - Hugo Elster\nXYZ99-9: - Wilma Meise\n');
    const both = pupils.concat(A.parseClassList(CSV_B, 'XYZ99-2'));
    const { names, skipped } = NL.rosterFor(both, rules, A.groupKey('XYZ99-1_XYZ99-2'), salt);
    assert.equal(skipped, 1);
    assert.equal(names.length, 8);
    assert.ok(!names.some(x => x.n === 'Hugo Elster'));
    assert.ok(names.some(x => x.n === 'Wilma Meise'));                   // the rule names another class
    assert.deepEqual(names.filter(x => x.n.startsWith('Jan Fink')).map(x => x.n).sort(), ['Jan Fink (XYZ99-1)', 'Jan Fink (XYZ99-2)']);
});

test('what the tool encrypts, the page opens - with the key only, and only for its own group', async () => {
    const { names } = NL.rosterFor(pupils, [], 'XYZ99-1', salt);
    const blob = await NL.encryptRoster(keyRaw, 'informatik9', 'ZZTEST', { v: 1, names: names.map(x => ({ id: x.id, n: x.n })) });
    assert.match(blob, /^r1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/);
    for (const x of names) assert.ok(!blob.includes(x.n));
    const edits = { v: 1, kid: await NL.kidOf(keyRaw), blob };

    const open = await pageModule(key).NLP.open(edits, 'informatik9', 'ZZTEST');
    assert.equal(open.state, 'open');
    assert.equal(open.names.length, names.length);
    assert.equal(open.byId.get(names[0].id).n, names[0].n);
    assert.deepEqual(ns(open.names), names.map(x => x.n).sort((a, b) => a.localeCompare(b, 'de')));

    assert.equal((await pageModule(null).NLP.open(edits, 'informatik9', 'ZZTEST')).state, 'locked');
    assert.equal((await pageModule(NL.b64u(new Uint8Array(32))).NLP.open(edits, 'informatik9', 'ZZTEST')).state, 'stale');
    // the right key, but a blob of another group (the additional data binds it)
    const other = pageModule(key);
    other.store.set('svp-namensliste:informatik9/ANDERE', key);
    assert.equal((await other.NLP.open(edits, 'informatik9', 'ANDERE')).state, 'stale');
    assert.equal((await pageModule(key).NLP.open(null, 'informatik9', 'ZZTEST')).state, 'none');
});

test('the class link: key taken from #k=, kept per group, gone from the address bar', () => {
    const { NLP, win, store } = pageModule(null, '#k=' + key);
    assert.equal(NLP.takeHash('informatik9', 'ZZTEST'), true);
    assert.equal(store.get('svp-namensliste:informatik9/ZZTEST'), key);
    assert.equal(win.location.hash, '');
    assert.equal(win.replaced, '/svp/informatik/informatik9a-vortraege.html?g=ZZTEST');
    assert.equal(pageModule(null, '#k=kurz').NLP.takeHash('informatik9', 'ZZTEST'), false);
    assert.equal(NLP.link('https://example.org/x.html?g=A#alt', key), 'https://example.org/x.html?g=A#k=' + key);
});

test('search: words from their start; a query that fits nobody gives nothing', () => {
    const { NLP } = pageModule(null);
    const names = ['Anna Specht', 'Andreas Dohle', 'Jan Fink', 'Jürgen Müller'].map((n, i) => ({ id: 'a' + i, n }));
    assert.deepEqual(ns(NLP.match(names, 'an')), ['Anna Specht', 'Andreas Dohle']);
    assert.deepEqual(ns(NLP.match(names, 'an sp')), ['Anna Specht']);
    assert.deepEqual(ns(NLP.match(names, 'juer')), ['Jürgen Müller']);
    assert.deepEqual(ns(NLP.match(names, 'MÜL')), ['Jürgen Müller']);
    assert.deepEqual(ns(NLP.match(names, 'xq')), []);
    assert.equal(NLP.match(names, '').length, 4);
    assert.equal(NLP.isRef('#abcdefgh23'), true);
    assert.equal(NLP.isRef('Anna'), false);
});

test("Doc's copy of the key: sealed by the tool, opened by svp-crypto.js with his private key", async () => {
    const pair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveKey']);
    const pub = await crypto.subtle.exportKey('jwk', pair.publicKey);
    const priv = await crypto.subtle.exportKey('jwk', pair.privateKey);
    const sealed = await NL.sealFor(pub, key);
    const win = { crypto: globalThis.crypto, TextEncoder, TextDecoder, btoa, atob, console,
        localStorage: { getItem: () => null, setItem() { }, removeItem() { } }, sessionStorage: { getItem: () => null, removeItem() { } } };
    win.window = win;
    vm.createContext(win);
    vm.runInContext(fs.readFileSync(path.join(SVP, 'svp-crypto.js'), 'utf8'), win);
    assert.equal(await win.svpCrypto.openFor(priv, sealed), key);
});

test('the check: an id on a slot is that pupil for sure, an unknown id stays unknown', () => {
    const g = { plan: 'informatik9', klasse: 'ZZTEST', entries: [] };
    const st = { gruppen: { 'informatik9/ZZTEST': { salt } } };
    const orig = NL.loadState;
    NL.loadState = () => st;
    try {
        g.entries = [
            { name: '#' + NL.idFor(salt, pupils[2]), place: 1, idx: 0, hidden: false, date: '' },
            { name: '#aaaaaaaaaa', place: 2, idx: 1, hidden: false, date: '' },
            { name: 'Wilma', place: 3, idx: 2, hidden: false, date: '' },
        ];
        A.resolveIds(g, pupils);
        assert.equal(g.entries[0].name, 'Anna Specht');
        assert.equal(g.entries[0].pupil, pupils[2]);
        const res = A.matchGroup(g.entries, pupils, [], 'XYZ99-1');
        assert.equal(res.unbekannt.length, 1);
        assert.match(res.unbekannt[0].name, /^#aaaaaaaaaa \(Namensliste/);
        assert.equal(res.ohne.length, pupils.length - 2);
        assert.ok(!res.ohne.includes(pupils[2]));
    } finally { NL.loadState = orig; }
});
