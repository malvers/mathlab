// Mission Control's code list and the server's list of one test pool (rpc quiz_codes_*), compared before anything
// is written - so a pool never silently loses a code that is in use.
//
// Doc, 04.12.2026 (9a, Leistungstest 1): Mission Control (leistungstest.html) keeps ONE code list per Lerngruppe
// (localStorage svp-leistungstest-v1, shared by all tests of the group), the server keeps one per test POOL, and
// every opening put the group's list on the chosen pool with quiz_codes_set - which REPLACES the pool's list. The
// 9a list had been rebuilt for another test in the meantime (18 fresh codes); opening Mission Control for LT 1
// replaced the 20 codes of 06.11. with them: the two make-up pupils could not start any more, and the 18
// submissions of 06.11. no longer matched a name on the page.
//
// Now:
//  1. Mission Control only ADDS codes to a pool - the codes of its list and every code already in use there
//     (run, submission, leave). It never takes one away by itself.
//  2. It compares its list with the pool and returns a warning for a chip when they do not fit
//     ("Achtung: Diese Liste passt nicht zu den Abgaben vom 06.11.") instead of overwriting anything.
//  3. Replacing a pool's list happens only after a click by Doc and a yes (replace()).
// The group list stays one list per group: several tests of a group share it on purpose (printed slips, names
// sealed once, WebUntis and make-up lists by group). The fault was the blind replace, not the shared list.
//
// Two servers:
//  - with supabase/migrations/20261204_quiz_codes_merge.sql: rpc quiz_codes_get lists the pool (codes only, Doc's
//    session), quiz_codes_add only inserts, quiz_codes_set never deletes a code in use;
//  - without it (quiz_codes_get answers 404): the list is probed with quiz_code_ok per code, the pool's submissions
//    are counted in quiz_stats (question 0 holds exactly one count per submission) and those of the list's own
//    codes come from quiz_control. Then a list is put only on a pool that has none (and no submission from another
//    code); a pool with a list where codes are missing gets them only after Doc's yes, because quiz_codes_set
//    there still replaces the whole list.
//
// Browser: window.svpLtCodes. Node (tools/leistungstest-codes.test.mjs): module.exports.
(function (root) {
    'use strict';

    /* reserved: its abort tells the test pages "Lösungen frei" (leistungstest.html END_CODE) - no pupil's code */
    const END_CODE = 'ENDE';
    /* what the server accepts as a code (quiz_codes_set) */
    const CODE_RE = /^[2-9A-HJ-NP-Z]{4}$/;
    const SQL_FILE = 'supabase/migrations/20261204_quiz_codes_merge.sql';

    function uniq(list) {
        const seen = new Set(), out = [];
        (list || []).forEach(function (c) {
            c = String(c == null ? '' : c).trim().toUpperCase();
            if (c && c !== END_CODE && !seen.has(c)) { seen.add(c); out.push(c); }
        });
        return out;
    }

    /* the Berlin day of an ISO time: { key: '2026-11-06', text: '06.11.' } */
    function berlinDay(iso) {
        const d = new Date(iso);
        if (isNaN(d.getTime())) return null;
        const parts = {};
        new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' })
            .formatToParts(d).forEach(function (p) { parts[p.type] = p.value; });
        return { key: parts.year + '-' + parts.month + '-' + parts.day, text: parts.day + '.' + parts.month + '.' };
    }

    /* "06.11.", "06.11. und 04.12.", "06.11. bis 04.12." */
    function daySpan(isos) {
        const days = {};
        (isos || []).forEach(function (t) { const d = berlinDay(t); if (d) days[d.key] = d.text; });
        const keys = Object.keys(days).sort();
        if (!keys.length) return '';
        if (keys.length === 1) return days[keys[0]];
        return days[keys[0]] + (keys.length === 2 ? ' und ' : ' bis ') + days[keys[keys.length - 1]];
    }

    /* The facts: the list against what the server said.
       srv = { full: true, rows: [{ code, listed, started, submitted_at }] }       (rpc quiz_codes_get)
           | { full: false, nolist, ok: [codes of the list on the server], subs: submissions in the pool,
               localSubs: [codes of the list that submitted] }                    (the server without it) */
    function compare(local, srv) {
        const L = uniq(local);
        const inL = new Set(L);
        srv = srv || {};
        if (srv.full) {
            const rows = (srv.rows || []).filter(function (r) { return r && r.code && r.code !== END_CODE; });
            const used = function (r) { return !!(r.started || r.submitted_at); };
            const listed = new Set(rows.filter(function (r) { return r.listed; }).map(function (r) { return r.code; }));
            const missing = L.filter(function (c) { return !listed.has(c); });
            const foreign = rows.filter(function (r) { return used(r) && !inL.has(r.code); });
            const subs = foreign.filter(function (r) { return r.submitted_at; });
            /* a code in use belongs on the list, whatever this browser's list says */
            const keep = foreign.filter(function (r) { return !listed.has(r.code) && CODE_RE.test(r.code); })
                .map(function (r) { return r.code; });
            return {
                full: true, local: L, nolist: listed.size === 0, missing: missing,
                add: missing.concat(keep),
                extra: rows.filter(function (r) { return r.listed && !used(r) && !inL.has(r.code); })
                    .map(function (r) { return r.code; }),
                foreignSubs: subs.length,
                foreignRuns: foreign.length - subs.length,
                days: daySpan(subs.map(function (r) { return r.submitted_at; }))
            };
        }
        const ok = new Set(uniq(srv.ok));
        const nolist = !!srv.nolist;
        const mine = uniq(srv.localSubs).filter(function (c) { return inL.has(c); }).length;
        return {
            full: false, local: L, nolist: nolist,
            missing: nolist ? L.slice() : L.filter(function (c) { return !ok.has(c); }),
            add: [], extra: [],
            foreignSubs: Math.max(0, (Number(srv.subs) || 0) - mine),
            foreignRuns: 0,
            days: ''
        };
    }

    function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

    /* the warning chip next to "Codes freigegeben" - null when list and pool fit */
    function warning(f) {
        if (f.foreignSubs) {
            return {
                text: 'Achtung: Diese Liste passt nicht zu den Abgaben' + (f.days ? ' vom ' + f.days : ''),
                title: plural(f.foreignSubs, 'Abgabe', 'Abgaben') + ' in diesem Test ' +
                    (f.foreignSubs === 1 ? 'hat einen Code' : 'haben Codes') + ', die in dieser Liste fehlen – ' +
                    'ihre Ergebnisse stehen hier ohne Namen. Wurde die Liste der Gruppe inzwischen neu erzeugt? ' +
                    'Auf dem Server bleibt jeder Code gültig, Mission Control nimmt keinen weg.'
            };
        }
        if (f.foreignRuns) {
            return {
                text: 'Achtung: ' + plural(f.foreignRuns, 'Code im Test fehlt', 'Codes im Test fehlen') + ' in dieser Liste',
                title: plural(f.foreignRuns, 'Code hat', 'Codes haben') + ' diesen Test begonnen und ' +
                    (f.foreignRuns === 1 ? 'steht' : 'stehen') + ' nicht in dieser Liste – hier keinem Namen zuzuordnen. ' +
                    'Auf dem Server bleibt jeder Code gültig.'
            };
        }
        if (f.extra.length) {
            return {
                text: 'Achtung: ' + plural(f.extra.length, 'weiterer Code', 'weitere Codes') + ' nur auf dem Server',
                title: 'Für diesen Test ' + (f.extra.length === 1 ? 'steht ein Code' : 'stehen ' + f.extra.length + ' Codes') +
                    ' auf dem Server, die in dieser Liste fehlen (eine frühere Liste oder von Hand ergänzt). ' +
                    'Sie bleiben gültig – Mission Control nimmt keinen Code weg.'
            };
        }
        return null;
    }

    /* what to do: 'none' | 'add' (only inserts) | 'set' (a first list on an empty pool) | 'ask' (only on Doc's yes) */
    function decide(f) {
        let action = 'none';
        if (f.full) action = f.add.length ? 'add' : 'none';
        else if (f.missing.length) action = f.nolist && !f.foreignSubs ? 'set' : 'ask';
        return { action: action, warn: warning(f) };
    }

    /* the codes chip */
    function chip(res, pool) {
        const f = res.facts;
        if (res.action === 'ask') {
            return {
                cls: 'err',
                text: plural(f.missing.length, 'Code', 'Codes') + ' nicht freigegeben · klicken',
                title: (f.nolist ? 'Dieser Test hat noch keine Codeliste, aber schon Abgaben mit anderen Codes.'
                    : 'Für diesen Test steht schon eine andere Codeliste auf dem Server.') +
                    ' Ein Klick fragt, ob sie ersetzt werden soll (' + pool + ').'
            };
        }
        return {
            cls: 'on',
            text: plural(f.local.length, 'Code', 'Codes') + ' freigegeben ✓',
            title: 'Codes dieser Liste starten den Test' + (f.extra.length ? ', dazu ' + f.extra.length + ' weitere vom Server' : '') +
                ' (' + pool + ')'
        };
    }

    /* the question before replace() - the only way a pool loses codes through Mission Control */
    function askText(f) {
        const lines = [];
        if (f.nolist) lines.push('Dieser Test hat noch keine Codeliste auf dem Server.');
        else lines.push('Für diesen Test steht schon eine Codeliste auf dem Server, ' +
            plural(f.missing.length, 'Code', 'Codes') + ' dieser Liste ' + (f.missing.length === 1 ? 'fehlt' : 'fehlen') + ' dort.');
        if (f.foreignSubs) lines.push('ACHTUNG: ' + plural(f.foreignSubs, 'Abgabe', 'Abgaben') + ' in diesem Test ' +
            (f.foreignSubs === 1 ? 'hat einen Code' : 'haben Codes') + ', die in dieser Liste fehlen. ' +
            'Die Liste gehört vermutlich zu einem anderen Test.');
        lines.push('Freigeben ERSETZT die Liste auf dem Server: Codes, die hier fehlen, starten den Test danach ' +
            'nicht mehr – auch Nachschreiber mit einem alten Zettel.');
        lines.push('Ohne Risiko geht es nach der SQL-Datei ' + SQL_FILE + ' (Supabase › SQL Editor): ' +
            'dann werden Codes nur noch ergänzt.');
        lines.push('Trotzdem ersetzen?');
        return lines.join('\n\n');
    }

    function why(status) {
        return status === 404 ? 'Server ohne Codeprüfung'
            : status === 400 || status === 403 ? 'nur mit Docs Konto' : 'HTTP ' + status;
    }
    function body(r) {
        if (!r.ok) throw new Error(why(r.status));
        return r.json();
    }

    /* o = { pool, codes, api(path, init) -> Response with Doc's session, anon(path, init) -> Response with the public key } */
    async function check(o) {
        const L = uniq(o.codes);
        const r = await o.api('rpc/quiz_codes_get', { method: 'POST', body: JSON.stringify({ p_quiz: o.pool }) });
        if (r.ok) return compare(L, { full: true, rows: await r.json() });
        if (r.status !== 404) throw new Error(why(r.status));
        /* the server without 20261204_quiz_codes_merge.sql */
        const post = function (fn, payload) {
            return o.anon('rpc/' + fn, { method: 'POST', body: JSON.stringify(payload) }).then(body);
        };
        const verdicts = await Promise.all(L.map(function (c) { return post('quiz_code_ok', { p_quiz: o.pool, p_code: c }); }));
        const stats = await o.anon('quiz_stats?select=counts&q=eq.0&quiz=eq.' + encodeURIComponent(o.pool), { method: 'GET' }).then(body);
        const rows = L.length ? await post('quiz_control', { p_quiz: o.pool, p_codes: L }) : [];
        const counts = (stats && stats[0] && stats[0].counts) || [];
        return compare(L, {
            full: false,
            nolist: verdicts.indexOf('nolist') >= 0,
            ok: L.filter(function (c, i) { return verdicts[i] === 'ok'; }),
            subs: counts.reduce(function (a, b) { return a + (Number(b) || 0); }, 0),
            localSubs: (rows || []).filter(function (x) { return x && x.submitted; }).map(function (x) { return x.code; })
        });
    }

    function write(o, fn, codes) {
        return o.api('rpc/' + fn, { method: 'POST', body: JSON.stringify({ p_quiz: o.pool, p_codes: codes }) }).then(body);
    }

    /* compare, then only what is safe: add, or a first list on an empty pool. Never a replace. */
    async function sync(o) {
        const f = await check(o);
        const d = decide(f);
        let count = null;
        if (d.action === 'add') count = await write(o, 'quiz_codes_add', f.add);
        else if (d.action === 'set') count = await write(o, 'quiz_codes_set', f.local);
        return { facts: f, action: d.action, warn: d.warn, count: count };
    }

    /* only after Doc's yes to askText() */
    function replace(o) {
        return write(o, 'quiz_codes_set', uniq(o.codes));
    }

    const api = { END_CODE: END_CODE, SQL_FILE: SQL_FILE, uniq: uniq, daySpan: daySpan, compare: compare,
        decide: decide, warning: warning, chip: chip, askText: askText, check: check, sync: sync, replace: replace };
    root.svpLtCodes = api;
    if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
