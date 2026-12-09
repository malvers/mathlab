// "Bewertung senden" of bewertungsmatrix.html (HTML/svp/svp-bm-send.js) against a fake database - nothing real is
// touched, no names. Every way out must be ONE result with a title and a text, never a rejection, never a hang
// (Doc, 04.12.2026, 9b: the team's tablet showed nothing and nothing arrived).
//
//     node --test tools/bewertung-senden.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const SVP = path.join(HERE, '..', 'HTML', 'svp');
const S = require(path.join(SVP, 'svp-bm-send.js'));

const ROW = { plan: 'informatik9', klasse: 'zz', idx: 1, rolle: 'publikum' };
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
const never = () => new Promise(() => { });

// a sealer that numbers its blobs, so the test knows which one was sent
function sealer() {
    let n = 0;
    return async (text) => 'v1.blob' + (++n) + '.' + text.length;
}

// a fake PostgREST: `post` answers the write, `stored` is what a read of the row returns
function db({ post, stored = () => [] } = {}) {
    const calls = [];
    const fetchFn = async (p, opts) => {
        calls.push({ path: p, opts });
        if (opts && opts.method === 'POST') return post(opts, calls);
        return json(200, stored());
    };
    return { fetchFn, calls };
}

const base = (extra) => Object.assign({ table: 'svp_vortrag_bewertung', row: ROW, who: 'A, B, C', payload: '{"got":35}',
    seal: sealer(), timeoutMs: 60, now: () => new Date(2026, 11, 4, 9, 16) }, extra);

test('first send: arrives, time in the text, no retry offered', async () => {
    const d = db({ post: (o) => json(201, JSON.parse(o.body)) });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.ok, true);
    assert.equal(r.kind, 'sent');
    assert.equal(r.retry, false);
    assert.match(r.title, /angekommen/);
    assert.match(r.text, /09:16/);
    const sent = JSON.parse(d.calls[0].opts.body)[0];
    assert.deepEqual([sent.plan, sent.klasse, sent.idx, sent.rolle, sent.taken], ['informatik9', 'zz', 1, 'publikum', true]);
    assert.equal(sent.data_enc, r.dataEnc);
    assert.match(d.calls[0].opts.headers.Prefer, /merge-duplicates/);
});

test('offline device: says so at once and asks for a retry, nothing is sent', async () => {
    const d = db({ post: () => { throw new Error('must not post'); } });
    const r = await S.send(base({ fetchFn: d.fetchFn, online: false }));
    assert.equal(r.ok, false);
    assert.equal(r.kind, 'offline');
    assert.equal(r.retry, true);
    assert.match(r.text, /offline/);
    assert.equal(d.calls.length, 0);
});

test('key not reachable (Safari "Load failed"): network message, no write', async () => {
    const d = db({ post: () => { throw new Error('must not post'); } });
    const seal = async () => { throw new TypeError('Load failed'); };
    const r = await S.send(base({ fetchFn: d.fetchFn, seal }));
    assert.equal(r.kind, 'network');
    assert.equal(r.retry, true);
    assert.match(r.text, /Load failed/);
    assert.equal(d.calls.length, 0);
});

test('key request that never answers: a timeout message instead of an endless "sende …"', async () => {
    const t0 = Date.now();
    const r = await S.send(base({ fetchFn: db().fetchFn, seal: never }));
    assert.equal(r.kind, 'timeout');
    assert.equal(r.retry, true);
    assert.ok(Date.now() - t0 < 1000, 'settles within the time limit');
});

test('write that never answers, but the sheet is in the database: reported as arrived', async () => {
    let stored = [];
    const d = db({
        post: (o) => { stored = [{ data_enc: JSON.parse(o.body)[0].data_enc }]; return never(); },
        stored: () => stored
    });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.ok, true);
    assert.equal(r.kind, 'sent');
});

test('write that never answers and nothing arrived: timeout, retry, the request is aborted', async () => {
    const d = db({ post: never });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.ok, false);
    assert.equal(r.kind, 'timeout');
    assert.equal(r.retry, true);
    assert.match(r.text, /Punkte bleiben/);
    assert.equal(d.calls[0].opts.signal.aborted, true);
});

test('second send hits the 16.11. trigger fault (400, 42703): the first version arrived - said so', async () => {
    const d = db({
        post: () => json(400, { code: '42703', message: 'record "new" has no field "name"' }),
        stored: () => [{ data_enc: 'v1.earlier' }]
    });
    const r = await S.send(base({ fetchFn: d.fetchFn, earlier: ['v1.earlier'] }));
    assert.equal(r.ok, true);
    assert.equal(r.kind, 'earlier');
    assert.match(r.text, /zuerst gesendete Fassung/);
});

test('400 and nothing of ours stored: server message with the code, retry offered', async () => {
    const d = db({ post: () => json(400, { code: '42703', message: 'record "new" has no field "name"' }) });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.ok, false);
    assert.equal(r.kind, 'server');
    assert.equal(r.retry, true);
    assert.match(r.detail, /HTTP 400: 42703/);
    assert.match(r.text, /Doc Alvers/);
});

test('403 after the ten minutes: "nicht mehr änderbar", no pointless retry', async () => {
    const d = db({ post: () => json(403, { code: '42501', message: 'new row violates row-level security policy' }) });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.kind, 'locked');
    assert.equal(r.retry, false);
    assert.match(r.text, /10 Minuten/);
});

test('2xx without a row: "Änderungsfrist abgelaufen"', async () => {
    const d = db({ post: () => json(201, []) });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.kind, 'expired');
    assert.equal(r.ok, false);
});

test('network error on the write and on the check: network message', async () => {
    const fetchFn = async () => { throw new TypeError('Failed to fetch'); };
    const r = await S.send(base({ fetchFn }));
    assert.equal(r.kind, 'network');
    assert.equal(r.retry, true);
});

test('a fetch that throws synchronously is still a result, never a rejection', async () => {
    const fetchFn = () => { throw new Error('boom'); };
    const r = await S.send(base({ fetchFn }));
    assert.equal(r.ok, false);
    assert.ok(r.title && r.text);
});

test('every kind has a title and a text, for the team and for the Coach sheet', () => {
    for (const k of ['sent', 'earlier', 'offline', 'timeout', 'network', 'locked', 'expired', 'server', 'crypto']) {
        for (const team of [true, false]) {
            const m = S.message(k, { team, at: '09:16', detail: 'x' });
            assert.ok(m.title.length > 3 && m.text.length > 10, k);
        }
    }
});

test('withTimeout passes a fast result through and marks a slow one', async () => {
    assert.equal(await S.withTimeout(Promise.resolve(7), 50), 7);
    await assert.rejects(S.withTimeout(never(), 20, 'Senden'), (e) => e.timeout === true && /Senden/.test(e.message));
});

test('the matrix page loads the module before its own script, and that script parses', () => {
    const html = fs.readFileSync(path.join(SVP, 'bewertungsmatrix.html'), 'utf8');
    const iMod = html.indexOf('<script src="svp-bm-send.js"></script>');
    const iInline = html.indexOf('<script>\n        (function () {');
    assert.ok(iMod > 0 && iInline > iMod, 'svp-bm-send.js before the inline script');
    const inline = html.slice(iInline + '<script>'.length, html.indexOf('</script>', iInline));
    assert.doesNotThrow(() => new vm.Script(inline));
    assert.match(inline, /svpBmSend\.send\(/);
    // the old silent spots are gone: a missing name returns a card result, not a bare status line
    assert.doesNotMatch(inline, /markMissing\('reviewer'\);\s*return;/);
});

test('a sheet without a talk (deck address, nav entry) has a WIRED button, never a dead one', () => {
    const html = fs.readFileSync(path.join(SVP, 'bewertungsmatrix.html'), 'utf8');
    const wire = html.slice(html.indexOf('(function wireSend() {'));
    const iListen = wire.indexOf("elSendBtn.addEventListener('click', sendSheet)");
    const iNoTalk = wire.indexOf('if (!talk || !role)');
    assert.ok(iListen > 0 && iNoTalk > iListen, 'the listener comes before the early return for a sheet without a talk');
    // `.bm-send { display: flex }` must not beat the hidden attribute any more
    assert.match(html, /\.bm-send\[hidden\]\s*\{\s*display:\s*none;?\s*\}/);
    // sendNow answers a sheet without a talk with an explanation
    assert.match(html, /Bogen gehört zu keinem Vortrag/);
});

// 09.12.2026, FOS25-2: "keine Antwort" - a dead connection after a quiet quarter of an hour. The write gets fresh tries.
test('write that hangs twice and then answers: sent on the third try, the button is told each try', async () => {
    let n = 0;
    const d = db({ post: (opts) => (++n < 3 ? never() : json(201, [JSON.parse(opts.body)[0]])) });
    const seen = [];
    const r = await S.send(base({ fetchFn: d.fetchFn, onTry: (i, of) => seen.push(i + '/' + of) }));
    assert.equal(r.ok, true);
    assert.equal(r.kind, 'sent');
    assert.deepEqual(seen, ['1/3', '2/3', '3/3']);
    const posts = d.calls.filter((c) => c.opts && c.opts.method === 'POST');
    assert.equal(posts.length, 3);
    assert.equal(posts[0].opts.signal.aborted, true, 'the hanging request is aborted before the next one');
    assert.equal(posts[0].opts.body, posts[2].opts.body, 'every try sends the same sealed sheet');
});

test('a network failure ("Load failed") is tried again, the third failure says how often it was tried', async () => {
    const fetchFn = async () => { throw new TypeError('Load failed'); };
    const r = await S.send(base({ fetchFn }));
    assert.equal(r.kind, 'network');
    assert.match(r.detail, /3 Versuche/);
});

test('an answer of the server (400) is final - no second try', async () => {
    const d = db({ post: () => json(400, { code: '23502', message: 'null value' }) });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.kind, 'server');
    assert.equal(d.calls.filter((c) => c.opts && c.opts.method === 'POST').length, 1);
});

test('timeout message after all tries names the WLAN switch', async () => {
    const d = db({ post: never });
    const r = await S.send(base({ fetchFn: d.fetchFn }));
    assert.equal(r.kind, 'timeout');
    assert.match(r.text, /WLAN kurz aus/);
    assert.equal(d.calls.filter((c) => c.opts && c.opts.method === 'POST').length, 3);
});

test('keepWarm pings on its beat and stops', async () => {
    let pings = 0;
    const stop = S.keepWarm(() => { pings++; return Promise.resolve(); }, { everyMs: 15 });
    await new Promise((r) => setTimeout(r, 80));
    stop();
    const was = pings;
    await new Promise((r) => setTimeout(r, 50));
    assert.ok(was >= 2, 'pinged ' + was + ' times');
    assert.equal(pings, was, 'no ping after stop()');
});

test('the matrix page keeps the connection warm and counts the tries on the button', () => {
    const html = fs.readFileSync(path.join(SVP, 'bewertungsmatrix.html'), 'utf8');
    assert.match(html, /svpBmSend\.keepWarm\(/);
    assert.match(html, /onTry: function \(n, of\)/);
});
