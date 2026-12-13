// Mission Control (HTML/svp/leistungstest.html) and the code list of a test pool, head-less with a fake database:
// a list that does not fit the pool must never replace the pool's codes (Doc, 04.12.2026, 9a, Leistungstest 1:
// the rebuilt group list replaced the codes of 06.11., the make-up pupils could not start). See svp-lt-codes.js.
//
//     node tools/mc_codes_check.mjs            (serve.py must run: http://localhost:8765)
//
// Nothing real is touched: a fresh head-less browser per case with its own localStorage (invented codes, invented
// names), the database answered here, login and encryption replaced by stand-ins. Cases: the server of 05.11.2026
// (no quiz_codes_get) and the server with 20261204_quiz_codes_merge.sql, each with a list that does not fit the
// pool's submissions; a list that fits; the warning chip on a phone. Exit code 1 when a check fails.
const { chromium } = await import(new URL('../videopipeline/node_modules/playwright/index.mjs', import.meta.url).href);

const BASE = 'http://localhost:8765';
const URL_MC = BASE + '/svp/leistungstest.html?ziel=' + encodeURIComponent('infotest9-leistungstest-9a.html?klasse=9a');
const TEST = '../infotest9-leistungstest-9a.html?klasse=9a';
const POOL = 'infotest9-lt1-a-v1-9a';
const OLD = ['7C3X', '7D3X', '7E3X', '7F3X', '7H3X', '7J3X', '7K3X', '7L3X'];   // the first list: 6 wrote, 2 make-up
const NEW = ['9C4Y', '9D4Y', '9E4Y', '9F4Y', '9H4Y', '9J4Y'];                   // the rebuilt list
const NAMES = ['Ada Lovelace', 'Alan Turing', 'Emmy Noether', 'Kurt Gödel', 'Marie Curie', 'Lise Meitner'];
const SUB_AT = '2026-11-06T09:02:38+00:00';
const json = (route, body, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });

let failed = 0;
const check = (ok, what) => { console.log((ok ? '  ok    ' : '  FAIL  ') + what); if (!ok) failed++; };

const browser = await chromium.launch();

async function open({ full, list, pool, subs, viewport = { width: 1280, height: 900 }, dialogs = [] }) {
    const ctx = await browser.newContext({ viewport, timezoneId: 'Europe/Berlin' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const writes = [];
    const codes = new Set(pool);
    const asked = [];
    page.on('dialog', d => { asked.push(d.message()); const yes = dialogs.shift(); return yes ? d.accept() : d.dismiss(); });
    await ctx.route(/\/svp\/svp-auth\.js/, r => r.fulfill({ contentType: 'application/javascript', body: `
        window.svpAuth = { DB_URL: 'https://fyfhxzyymmurlaenmzse.supabase.co', DB_KEY: 'fake', session: null,
            hasSession: () => true, storeSession() {}, ensureFreshToken: async () => true, login: async () => true,
            loginDialog(fn) { if (fn) fn(); }, whoami: async () => ({ email: 'check@example.invalid' }),
            api: (p, o) => fetch('https://fyfhxzyymmurlaenmzse.supabase.co/rest/v1/' + p, o) };` }));
    await ctx.route(/\/svp\/svp-crypto\.js/, r => r.fulfill({ contentType: 'application/javascript', body: `
        window.svpCrypto = { ready: Promise.resolve(), available: true, hasPrivate: () => true,
            publicKey: async () => ({}), hasPublic: async () => true,
            seal: async t => 'FAKE:' + btoa(unescape(encodeURIComponent(t))),
            open: async b => decodeURIComponent(escape(atob(String(b).slice(5)))),
            unlock: async () => true, lock() {}, passDialog(fn) { if (fn) fn(); } };` }));
    await ctx.route(/\/__live\//, r => r.fulfill({ contentType: 'application/javascript', body: '' }));
    await ctx.route(/\/__untis\//, r => json(r, { ok: false, error: 'offline' }, 503));
    await ctx.route(/supabase\.co\//, async r => {
        const u = r.request().url();
        let body = {};
        try { body = JSON.parse(r.request().postData() || '{}'); } catch (e) { /* GET */ }
        const rpc = (u.match(/\/rpc\/([a-z_]+)/) || [])[1] || '';
        if (rpc === 'quiz_codes_get') {
            if (!full) return json(r, { code: 'PGRST202' }, 404);
            const all = new Set([...codes, ...Object.keys(subs)]);
            return json(r, [...all].sort().map(code => ({ code, listed: codes.has(code), started: !!subs[code], submitted_at: subs[code] || null })));
        }
        if (rpc === 'quiz_codes_add' || rpc === 'quiz_codes_set') {
            if (rpc === 'quiz_codes_add' && !full) return json(r, { code: 'PGRST202' }, 404);
            writes.push({ fn: rpc, quiz: body.p_quiz, codes: body.p_codes });
            if (rpc === 'quiz_codes_set') [...codes].forEach(c => { if (!body.p_codes.includes(c)) codes.delete(c); });
            body.p_codes.forEach(c => codes.add(c));
            return json(r, codes.size);
        }
        if (rpc === 'quiz_code_ok') return json(r, body.p_quiz !== POOL ? 'nolist' : !codes.size ? 'nolist' : codes.has(body.p_code) ? 'ok' : 'unknown');
        if (/\/quiz_stats\?/.test(u)) {
            const n = u.includes(encodeURIComponent(POOL)) ? Object.keys(subs).length : 0;
            return json(r, n ? [{ counts: [0, 0, 0, n, 0] }] : []);
        }
        if (rpc === 'quiz_control') {
            return json(r, (body.p_codes || []).filter(c => subs[c]).map(c => ({ code: c, started: true, seen_secs: 99999, answered: 20,
                total: 20, aborted: false, leaves: 0, away_secs: 0, away_since: null, submitted: true })));
        }
        if (rpc === 'quiz_result') return json(r, subs[body.p_code] ? [{ score: 15, total: 20, answers: Array(20).fill(0) }] : []);
        return json(r, []);
    });
    await page.addInitScript(({ list, names, test }) => {
        if (localStorage.getItem('svp-leistungstest-v1')) return;
        const sealed = 'FAKE:' + btoa(unescape(encodeURIComponent(JSON.stringify(names.slice(0, list.length)))));
        localStorage.setItem('svp-leistungstest-v1', JSON.stringify({ '9a': { test, ids: list.map(code => ({ code })), sealed } }));
    }, { list, names: NAMES.concat(['Max Planck', 'Niels Bohr']), test: TEST });
    await page.goto(URL_MC, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('.lt-tile', { state: 'attached', timeout: 30000 });
    return { ctx, page, writes, codes, asked, errors };
}
const chips = page => page.evaluate(() => {
    const c = document.getElementById('ltMcCodes'), w = document.getElementById('ltMcCodeWarn');
    const r = w.getBoundingClientRect();
    return { codes: c.hidden ? null : c.textContent, cls: c.className, warn: w.hidden ? null : w.textContent,
        warnTitle: w.title, warnRight: r.right, width: document.documentElement.clientWidth,
        scrollW: document.documentElement.scrollWidth };
});
const settle = page => page.waitForFunction(() => {
    const t = document.getElementById('ltMcCodes').textContent;
    return /freigegeben/.test(t) && !/…/.test(t);
}, null, { timeout: 20000 }).catch(() => {});
const oldSubs = Object.fromEntries(OLD.slice(0, 6).map(c => [c, SUB_AT]));

console.log('Server vom 05.11. (ohne quiz_codes_get), Liste neu erzeugt');
{
    const t = await open({ full: false, list: NEW, pool: OLD, subs: oldSubs, dialogs: [false, true] });
    await settle(t.page);
    await t.page.waitForTimeout(6000);   // a control beat more: nothing may be sent by itself
    let s = await chips(t.page);
    check(t.writes.length === 0, 'nichts an den Server geschickt (ist: ' + JSON.stringify(t.writes.map(w => w.fn)) + ')');
    check(OLD.every(c => t.codes.has(c)), 'die 8 Codes vom 06.11. stehen noch auf der Liste');
    check(s.codes === '6 Codes nicht freigegeben · klicken' && /err/.test(s.cls), 'Code-Chip: „6 Codes nicht freigegeben · klicken“ (ist: ' + s.codes + ')');
    check(s.warn === 'Achtung: Diese Liste passt nicht zu den Abgaben', 'Warn-Chip (ist: ' + s.warn + ')');
    check(/^6 Abgaben in diesem Test haben Codes, die in dieser Liste fehlen/.test(s.warnTitle), 'Warn-Chip erklärt im Tooltip');
    await t.page.click('#ltMcCodes');
    await t.page.waitForTimeout(800);
    check(t.asked.length === 1 && /ERSETZT/.test(t.asked[0]) && /6 Abgaben/.test(t.asked[0]), 'Klick fragt nach (ERSETZT, 6 Abgaben)');
    check(t.writes.length === 0, '„Abbrechen“: nichts geschickt');
    await t.page.click('#ltMcCodes');
    await settle(t.page);
    await t.page.waitForTimeout(1500);
    s = await chips(t.page);
    check(t.writes.length === 1 && t.writes[0].fn === 'quiz_codes_set' && t.writes[0].quiz === POOL, 'nach „OK“: genau ein quiz_codes_set (ist: ' + JSON.stringify(t.writes.map(w => w.fn)) + ')');
    check(s.codes === '6 Codes freigegeben ✓', 'danach „6 Codes freigegeben ✓“ (ist: ' + s.codes + ')');
    check(s.warn === 'Achtung: Diese Liste passt nicht zu den Abgaben', 'die Warnung bleibt stehen');
    check(!t.errors.length, 'keine Fehler auf der Seite ' + (t.errors.join(' | ')));
    await t.ctx.close();
}

console.log('Server mit 20261204_quiz_codes_merge.sql, Liste neu erzeugt');
{
    const t = await open({ full: true, list: NEW, pool: OLD, subs: oldSubs });
    await settle(t.page);
    await t.page.waitForTimeout(6000);
    const s = await chips(t.page);
    check(t.writes.length === 1 && t.writes[0].fn === 'quiz_codes_add', 'nur quiz_codes_add, nie quiz_codes_set (ist: ' + JSON.stringify(t.writes.map(w => w.fn)) + ')');
    check(t.writes[0] && JSON.stringify(t.writes[0].codes) === JSON.stringify(NEW), 'ergänzt genau die 6 neuen Codes');
    check(OLD.every(c => t.codes.has(c)), 'die 8 Codes vom 06.11. bleiben, auch die 2 Nachschreiber');
    check(s.codes === '6 Codes freigegeben ✓', 'Code-Chip „6 Codes freigegeben ✓“ (ist: ' + s.codes + ')');
    check(s.warn === 'Achtung: Diese Liste passt nicht zu den Abgaben vom 06.11.', 'Warn-Chip mit Datum (ist: ' + s.warn + ')');
    check(!t.errors.length, 'keine Fehler auf der Seite ' + (t.errors.join(' | ')));
    await t.ctx.close();
}

console.log('Liste passt (beide Server)');
for (const full of [false, true]) {
    const t = await open({ full, list: OLD, pool: OLD, subs: oldSubs });
    await settle(t.page);
    await t.page.waitForTimeout(6000);
    const s = await chips(t.page);
    check(t.writes.length === 0, (full ? 'neu' : 'alt') + ': nichts geschickt (ist: ' + JSON.stringify(t.writes.map(w => w.fn)) + ')');
    check(s.codes === '8 Codes freigegeben ✓' && s.warn === null, (full ? 'neu' : 'alt') + ': „8 Codes freigegeben ✓“, keine Warnung (ist: ' + s.codes + ' / ' + s.warn + ')');
    await t.ctx.close();
}

console.log('Zwei Nachschreib-Codes nur auf dem Server (neuer Server): bleiben, leise Warnung');
{
    const t = await open({ full: true, list: OLD.slice(0, 6), pool: OLD, subs: oldSubs });
    await settle(t.page);
    await t.page.waitForTimeout(1500);
    const s = await chips(t.page);
    check(t.writes.length === 0 && OLD.every(c => t.codes.has(c)), 'nichts geschickt, alle 8 Codes bleiben');
    check(s.warn === 'Achtung: 2 weitere Codes nur auf dem Server', 'Warn-Chip (ist: ' + s.warn + ')');
    await t.ctx.close();
}

console.log('Neuer Test, noch keine Liste (Server vom 05.11.)');
{
    const t = await open({ full: false, list: NEW, pool: [], subs: {} });
    await settle(t.page);
    const s = await chips(t.page);
    check(t.writes.length === 1 && t.writes[0].fn === 'quiz_codes_set', 'die erste Liste geht von selbst hoch');
    check(s.codes === '6 Codes freigegeben ✓' && s.warn === null, '„6 Codes freigegeben ✓“, keine Warnung (ist: ' + s.codes + ' / ' + s.warn + ')');
    await t.ctx.close();
}

console.log('Smartphone 390 px');
{
    const t = await open({ full: true, list: NEW, pool: OLD, subs: oldSubs, viewport: { width: 390, height: 844 } });
    await settle(t.page);
    await t.page.waitForTimeout(1500);
    const s = await chips(t.page);
    check(s.warn && s.warnRight <= s.width + 0.5, 'Warn-Chip bleibt im Bild (rechts ' + Math.round(s.warnRight) + ' von ' + s.width + ' px)');
    check(s.scrollW <= s.width, 'kein waagerechtes Scrollen (' + s.scrollW + ' / ' + s.width + ')');
    await t.ctx.close();
}

await browser.close();
console.log(failed ? failed + ' Prüfung(en) FEHLGESCHLAGEN' : 'alles gut');
process.exit(failed ? 1 : 0);
