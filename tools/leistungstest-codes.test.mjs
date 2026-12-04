// Mission Control's code list against the server's list of a test pool (HTML/svp/svp-lt-codes.js), with a fake
// database - nothing real is touched, invented codes only. The rule: a pool never loses a code by itself, a list
// that does not fit the pool's submissions gets a warning instead of replacing anything (Doc, 04.12.2026, 9a,
// Leistungstest 1: the rebuilt group list replaced the 20 codes of 06.11., the make-up pupils were locked out).
//
//     node --test tools/leistungstest-codes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const C = require(path.join(HERE, '..', 'HTML', 'svp', 'svp-lt-codes.js'));

const POOL = 'infotest9-lt1-a-v1-9a';
// 20 codes of the first list (18 wrote on 06.11., two make-up pupils have not yet), 18 of the rebuilt list
const OLD = [...'CDEFHJKLMNPQRTUVWXY2'].map(ch => '7' + ch + '3X');
const NEW = [...'CDEFHJKLMNPQRTUVWX'].map(ch => '9' + ch + '4Y');
const SUB_DAY = '2026-11-06T09:02:38+00:00';
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

// a fake PostgREST: `codes` = the pool's list, `runs`/`subs` = codes in use; full = the server with
// 20261204_quiz_codes_merge.sql (quiz_codes_get / quiz_codes_add), otherwise the server of 05.11.2026
function db({ full = true, codes = [], runs = [], subs = {}, deny = false } = {}) {
    const list = new Set(codes);
    const calls = [];
    const handle = async (p, init) => {
        const body = init && init.body ? JSON.parse(init.body) : {};
        calls.push({ path: p, body });
        if (deny && p.startsWith('rpc/quiz_codes')) return json(400, { message: 'not allowed' });
        if (p === 'rpc/quiz_codes_get') {
            if (!full) return json(404, { code: 'PGRST202' });
            const all = new Set([...list, ...runs, ...Object.keys(subs)]);
            return json(200, [...all].sort().map(code => ({ code, listed: list.has(code),
                started: runs.includes(code), submitted_at: subs[code] || null })));
        }
        if (p === 'rpc/quiz_codes_add') {
            if (!full) return json(404, { code: 'PGRST202' });
            body.p_codes.forEach(c => list.add(c));
            return json(200, list.size);
        }
        if (p === 'rpc/quiz_codes_set') {
            // the old replace (the new one keeps codes in use - not needed here: Mission Control never calls it alone)
            [...list].forEach(c => { if (!body.p_codes.includes(c)) list.delete(c); });
            body.p_codes.forEach(c => list.add(c));
            return json(200, list.size);
        }
        if (p === 'rpc/quiz_code_ok') return json(200, !list.size ? 'nolist' : list.has(body.p_code) ? 'ok' : 'unknown');
        if (p.startsWith('quiz_stats?')) {
            const n = Object.keys(subs).length;
            return json(200, n ? [{ counts: [0, 1, 2, n - 3, 0] }] : []);
        }
        if (p === 'rpc/quiz_control') {
            return json(200, body.p_codes.filter(c => runs.includes(c) || subs[c])
                .map(c => ({ code: c, started: runs.includes(c), submitted: !!subs[c] })));
        }
        return json(404, {});
    };
    return { api: handle, anon: handle, calls, list, writes: () => calls.filter(c => /quiz_codes_(set|add)$/.test(c.path)) };
}
const oldSubs = () => Object.fromEntries(OLD.slice(0, 18).map(c => [c, SUB_DAY]));

test('the invented codes are valid and distinct', () => {
    assert.equal(new Set([...OLD, ...NEW]).size, 38);
    for (const c of [...OLD, ...NEW]) assert.match(c, /^[2-9A-HJ-NP-Z]{4}$/);
});

test('9a incident, server with the migration: only adds, the 20 codes of 06.11. stay, warning with the date', async () => {
    const d = db({ codes: OLD, runs: OLD.slice(0, 18), subs: oldSubs() });
    const res = await C.sync({ pool: POOL, codes: NEW, api: d.api, anon: d.anon });
    assert.equal(res.action, 'add');
    assert.deepEqual(d.writes().map(w => w.path), ['rpc/quiz_codes_add']);
    assert.deepEqual(d.writes()[0].body.p_codes, NEW);
    for (const c of OLD) assert.ok(d.list.has(c), c + ' must stay on the list');
    assert.equal(res.warn.text, 'Achtung: Diese Liste passt nicht zu den Abgaben vom 06.11.');
    assert.match(res.warn.title, /^18 Abgaben in diesem Test haben Codes, die in dieser Liste fehlen/);
    assert.deepEqual(res.facts.extra.sort(), OLD.slice(18).sort());   // the two make-up codes: still valid
});

test('9a incident, server of 05.11. (no quiz_codes_get): nothing is written, Doc is asked, warning', async () => {
    const d = db({ full: false, codes: OLD, runs: OLD.slice(0, 18), subs: oldSubs() });
    const res = await C.sync({ pool: POOL, codes: NEW, api: d.api, anon: d.anon });
    assert.equal(res.action, 'ask');
    assert.equal(d.writes().length, 0, 'no quiz_codes_set without Doc');
    assert.equal(d.list.size, 20);
    assert.equal(res.facts.foreignSubs, 18);
    assert.equal(res.warn.text, 'Achtung: Diese Liste passt nicht zu den Abgaben');
    const chip = C.chip(res, POOL);
    assert.equal(chip.cls, 'err');
    assert.equal(chip.text, '18 Codes nicht freigegeben · klicken');
    const q = C.askText(res.facts);
    assert.match(q, /ERSETZT/);
    assert.match(q, /18 Abgaben in diesem Test haben Codes, die in dieser Liste fehlen/);
    assert.match(q, /20261204_quiz_codes_merge\.sql/);
    // after Doc's yes: the replace, exactly once
    await C.replace({ pool: POOL, codes: NEW, api: d.api });
    assert.deepEqual(d.writes().map(w => w.path), ['rpc/quiz_codes_set']);
});

test('the state after the incident (18 new codes + one added by hand that wrote today): warning over two days', async () => {
    const hand = 'H9K7';
    const subs = { ...oldSubs(), [hand]: '2026-12-04T08:57:45+00:00' };
    const d = db({ codes: [...NEW, hand], runs: [...OLD.slice(0, 18), hand], subs });
    const res = await C.sync({ pool: POOL, codes: NEW, api: d.api, anon: d.anon });
    assert.equal(res.warn.text, 'Achtung: Diese Liste passt nicht zu den Abgaben vom 06.11. und 04.12.');
    assert.equal(res.facts.foreignSubs, 19);
    // the 18 codes in use come back onto the list - a code in use is never left off
    assert.deepEqual([...d.writes()[0].body.p_codes].sort(), OLD.slice(0, 18).sort());
    // the same on the old server: all of the list is there, nothing to write, the warning stays
    const o = db({ full: false, codes: [...NEW, hand], runs: [...OLD.slice(0, 18), hand], subs });
    const r2 = await C.sync({ pool: POOL, codes: NEW, api: o.api, anon: o.anon });
    assert.equal(r2.action, 'none');
    assert.equal(o.writes().length, 0);
    assert.equal(r2.facts.foreignSubs, 19);
    assert.equal(C.chip(r2, POOL).text, '18 Codes freigegeben ✓');
});

test('a fresh pool gets its first list on both servers, no warning', async () => {
    for (const full of [true, false]) {
        const d = db({ full });
        const res = await C.sync({ pool: POOL, codes: OLD, api: d.api, anon: d.anon });
        assert.equal(res.action, full ? 'add' : 'set');
        assert.equal(d.writes().length, 1);
        assert.equal(d.list.size, 20);
        assert.equal(res.warn, null);
        assert.equal(C.chip(res, POOL).text, '20 Codes freigegeben ✓');
    }
});

test('a list that fits: nothing written, no warning - also during and after the test', async () => {
    for (const full of [true, false]) {
        const d = db({ full, codes: OLD, runs: OLD.slice(0, 18), subs: oldSubs() });
        const res = await C.sync({ pool: POOL, codes: OLD, api: d.api, anon: d.anon });
        assert.equal(res.action, 'none');
        assert.equal(d.writes().length, 0);
        assert.equal(res.warn, null);
    }
});

test('a pupil added to the list: the new server adds just that code, the old one asks', async () => {
    const more = [...OLD, 'P7W5'];
    const d = db({ codes: OLD, runs: OLD.slice(0, 18), subs: oldSubs() });
    const res = await C.sync({ pool: POOL, codes: more, api: d.api, anon: d.anon });
    assert.equal(res.action, 'add');
    assert.deepEqual(d.writes()[0].body.p_codes, ['P7W5']);
    assert.equal(res.warn, null);
    const o = db({ full: false, codes: OLD });
    const r2 = await C.sync({ pool: POOL, codes: more, api: o.api, anon: o.anon });
    assert.equal(r2.action, 'ask');
    assert.equal(C.chip(r2, POOL).text, '1 Code nicht freigegeben · klicken');
    assert.equal(o.writes().length, 0);
});

test('a pool from before the code lists (submissions, no list) with a foreign list: asked, not set', async () => {
    const d = db({ full: false, subs: oldSubs() });
    const res = await C.sync({ pool: POOL, codes: NEW, api: d.api, anon: d.anon });
    assert.equal(res.action, 'ask');
    assert.equal(d.writes().length, 0);
    assert.match(C.askText(res.facts), /^Dieser Test hat noch keine Codeliste/);
    // the same pool with the list that wrote it: the list goes up by itself
    const ok = db({ full: false, subs: oldSubs() });
    const r2 = await C.sync({ pool: POOL, codes: OLD, api: ok.api, anon: ok.anon });
    assert.equal(r2.action, 'set');
    assert.equal(r2.warn, null);
});

test('codes only on the server (not in use): kept, a soft warning; started without submission: counted', async () => {
    const d = db({ codes: [...OLD, 'Q2R3', 'Q4R5'], runs: ['T6U7'] });
    const res = await C.sync({ pool: POOL, codes: OLD, api: d.api, anon: d.anon });
    assert.deepEqual(res.facts.extra, ['Q2R3', 'Q4R5']);
    assert.equal(res.facts.foreignRuns, 1);
    assert.equal(res.warn.text, 'Achtung: 1 Code im Test fehlt in dieser Liste');
    assert.ok(d.list.has('Q2R3') && d.list.has('Q4R5'));
    const e = C.warning(C.compare(OLD, { full: true, rows: [{ code: 'Q2R3', listed: true }].concat(OLD.map(code => ({ code, listed: true }))) }));
    assert.equal(e.text, 'Achtung: 1 weiterer Code nur auf dem Server');
});

test('ENDE (the "Lösungen" switch) is no pupil and no mismatch', async () => {
    const d = db({ codes: OLD, runs: ['ENDE'] });
    const res = await C.sync({ pool: POOL, codes: OLD, api: d.api, anon: d.anon });
    assert.equal(res.warn, null);
    assert.equal(d.writes().length, 0);
    assert.deepEqual(C.uniq(['ende', 'A2B3', 'a2b3 ', '']), ['A2B3']);
});

test('without Doc\'s account: an error with the reason, nothing written', async () => {
    const d = db({ codes: OLD, deny: true });
    await assert.rejects(C.sync({ pool: POOL, codes: NEW, api: d.api, anon: d.anon }), /nur mit Docs Konto/);
    assert.equal(d.list.size, 20);
});

test('days in Berlin time', () => {
    assert.equal(C.daySpan(['2026-11-05T23:30:00Z']), '06.11.');
    assert.equal(C.daySpan(['2026-11-06T08:00:00Z', '2026-11-06T12:00:00Z']), '06.11.');
    assert.equal(C.daySpan(['2026-11-13T08:00:00Z', '2026-11-06T08:00:00Z', '2026-11-20T08:00:00Z']), '06.11. bis 20.11.');
    assert.equal(C.daySpan([]), '');
});
