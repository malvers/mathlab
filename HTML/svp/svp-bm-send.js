// Sending a grading sheet of bewertungsmatrix.html (svp_vortrag_bewertung) so that it can never fail silently.
//
// Doc, 04.12.2026 (9b, talk 2, after 26.11. BGY25 and 30.11. FOG/FOW): the team taps "Bewertung senden" on the
// shared tablet and "nothing happens" - nothing arrived, Doc typed the points in by hand. What the logs showed:
//   - no request of the team's device ever reached the database (no write, not even the key), so the sheet
//     stopped before the network. The main way to get there: a sheet opened WITHOUT a talk (the bare address of
//     the decks, the nav entry) showed the green button wired to nothing (fixed in bewertungsmatrix.html wireSend);
//     next to it a missing team name (the hint sat out of view) and a dead connection;
//   - every answer the page did give was a single small line UNDER the table, at the very bottom edge of a tablet
//     screen (measured: 18 px, flush with the lower edge at 820 x 1180) - behind Safari's bar or the on-screen
//     keyboard, i.e. not seen; "sende …" on the button lasts only as long as the request;
//   - nothing had a time limit: a request into a dead WLAN left the button on "sende …" for minutes;
//   - a second send (a correction) failed with HTTP 400 since 16.11.2026 (the shared ts trigger asks for a
//     column this table does not have) - the fix for that is supabase/migrations/20261204_vortrag_bewertung_touch.sql.
// This module does the sending with a time limit on every step and returns ONE result the page shows as a card
// in the middle of the screen (card() below): sent, not sent and why, and whether "Nochmal senden" makes sense.
// After an error or a timeout it looks whether the sheet is in the database after all (the answer may get lost on
// the way back), by comparing the sealed data - every sealing is unique, so equal means: this page sent it.
//
// Browser: window.svpBmSend. Node (tools/bewertung-senden.test.mjs): module.exports.
(function (root) {
    'use strict';

    const TIMEOUT_MS = 12000;      /* per step: the key, the write */
    const CHECK_MS = 5000;         /* the look into the database after a failure - the team is waiting */

    /* p, but settled within ms: its own result, or an Error with .timeout = true */
    function withTimeout(p, ms, what) {
        return new Promise(function (resolve, reject) {
            let done = false;
            const timer = setTimeout(function () {
                if (done) return;
                done = true;
                const e = new Error((what || 'Anfrage') + ': keine Antwort nach ' + Math.round(ms / 1000) + ' s');
                e.timeout = true;
                reject(e);
            }, ms);
            Promise.resolve(p).then(function (v) {
                if (done) return;
                done = true;
                clearTimeout(timer);
                resolve(v);
            }, function (e) {
                if (done) return;
                done = true;
                clearTimeout(timer);
                reject(e);
            });
        });
    }

    /* fetchFn(path, opts) with a time limit - aborted for real where the browser has AbortController
       (Safari 11.3+, every iPad in use), otherwise merely no longer waited for */
    function fetchTimed(fetchFn, path, opts, ms, what) {
        let ctl = null;
        try { ctl = typeof AbortController === 'function' ? new AbortController() : null; } catch (e) { ctl = null; }
        const o = Object.assign({}, opts || {});
        if (ctl) o.signal = ctl.signal;
        return withTimeout(Promise.resolve().then(function () { return fetchFn(path, o); }), ms, what)
            .catch(function (e) {
                if (e && e.timeout && ctl) { try { ctl.abort(); } catch (x) { } }
                throw e;
            });
    }

    function rowQuery(row) {
        return 'plan=eq.' + encodeURIComponent(row.plan) + '&klasse=eq.' + encodeURIComponent(row.klasse) +
            '&idx=eq.' + encodeURIComponent(row.idx) + '&rolle=eq.' + encodeURIComponent(row.rolle);
    }

    /* fetch's own network failure: Chrome "Failed to fetch", Safari "Load failed", Firefox "NetworkError ..." */
    function isNetwork(e) {
        return !!e && (e.name === 'TypeError' || e.name === 'AbortError' ||
            /failed to fetch|load failed|networkerror|network connection/i.test(String(e.message || '')));
    }

    function errText(e) { return String((e && e.message) || e || 'unbekannter Fehler'); }
    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    /* The texts the card shows. `team`: the pupils' sheet (else Doc's Coach sheet). */
    function message(kind, ctx) {
        const c = ctx || {};
        const keep = 'Die Punkte bleiben auf diesem Gerät gespeichert.';
        const tell = c.team ? 'Klappt es wieder nicht: bitte Doc Alvers Bescheid sagen.' : '';
        const M = {
            sent: ['Bewertung angekommen ✓',
                (c.team ? 'Die Bewertung des Teams ist gespeichert' : 'Coach-Bogen gespeichert') +
                (c.at ? ' (' + c.at + ' Uhr)' : '') + '.' + (c.team ? ' Danke!' : '')],
            earlier: ['Bewertung angekommen ✓',
                'Gespeichert ist die zuerst gesendete Fassung - die Änderung danach ließ sich nicht speichern.' +
                (c.detail ? ' (' + c.detail + ')' : '')],
            offline: ['Nicht gesendet - kein Internet',
                'Dieses Gerät ist gerade offline. ' + keep + ' WLAN prüfen und dann „Nochmal senden“.'],
            timeout: ['Nicht gesendet - keine Antwort',
                'Der Server hat nicht geantwortet (' + (c.detail || 'Zeit abgelaufen') + '). ' + keep +
                ' Bitte „Nochmal senden“. ' + tell],
            network: ['Nicht gesendet - keine Verbindung',
                'Der Server ist von diesem Gerät aus nicht erreichbar (' + (c.detail || 'Netzwerkfehler') + '). ' +
                keep + ' WLAN prüfen und „Nochmal senden“. ' + tell],
            locked: ['Nicht mehr änderbar',
                'Für diesen Vortrag ist diese Bewertung schon abgegeben - ändern geht nur in den ersten 10 Minuten nach dem ersten Senden. ' +
                (c.team ? 'Bitte Doc Alvers Bescheid sagen.' : '') + (c.detail ? ' (' + c.detail + ')' : '')],
            expired: ['Nicht gespeichert',
                'Die Änderungsfrist ist abgelaufen - die Datenbank hat nichts angenommen. ' +
                (c.team ? 'Bitte Doc Alvers Bescheid sagen.' : '')],
            server: ['Nicht gesendet - Fehler auf dem Server',
                'Der Server hat die Bewertung abgelehnt (' + (c.detail || 'unbekannt') + '). ' + keep + ' ' +
                (c.team ? 'Bitte Doc Alvers Bescheid sagen.' : '')],
            crypto: ['Nicht gesendet',
                'Die Bewertung ließ sich nicht verschlüsseln (' + (c.detail || 'unbekannt') + '). ' + keep + ' ' + tell]
        };
        const m = M[kind] || M.server;
        return { title: m[0], text: m[1].replace(/\s+$/, '') };
    }

    /* Send one sheet. o = {
         fetchFn(path, opts) -> Promise<Response>   the write (anonymous, or Doc's session for his Coach sheet)
         readFn(path, opts)  -> Promise<Response>   the check read (anonymous); default fetchFn
         seal(text) -> Promise<string>              svpCrypto.seal
         table, row: { plan, klasse, idx, rolle }, who, payload (string)
         online                                      navigator.onLine (false = offline for sure)
         earlier: [data_enc, ...]                    what this page sent before for the same row (newest last)
         timeoutMs (default 12 s per step), checkMs (default 5 s), now() }
       Resolves - never rejects, never hangs longer than a few time limits - to
       { ok, kind, title, text, retry, detail, dataEnc }. */
    async function send(o) {
        const ms = o.timeoutMs || TIMEOUT_MS;
        const team = o.row && o.row.rolle === 'publikum';
        const now = function () { const d = o.now ? o.now() : new Date(); return pad2(d.getHours()) + ':' + pad2(d.getMinutes()); };
        const done = function (ok, kind, retry, detail, dataEnc) {
            const m = message(kind, { team: team, at: ok ? now() : '', detail: detail });
            return { ok: ok, kind: kind, title: m.title, text: m.text, retry: retry, detail: detail || '', dataEnc: dataEnc || '' };
        };
        try {
            if (o.online === false) return done(false, 'offline', true);

            let nameEnc, dataEnc;
            try {
                nameEnc = await withTimeout(o.seal(o.who), ms, 'Schlüssel');
                dataEnc = await withTimeout(o.seal(o.payload), ms, 'Schlüssel');
            } catch (e) {
                return done(false, e && e.timeout ? 'timeout' : (isNetwork(e) ? 'network' : 'crypto'), true, errText(e));
            }

            /* is this sheet (or one this page sent before) in the database after all? */
            const check = async function () {
                try {
                    const cms = Math.min(ms, o.checkMs || CHECK_MS);
                    const res = await fetchTimed(o.readFn || o.fetchFn, o.table + '?' + rowQuery(o.row) + '&select=data_enc',
                        {}, cms, 'Kontrolle');
                    if (!res.ok) return '';
                    const rows = await withTimeout(res.json(), cms, 'Kontrolle');
                    const have = rows && rows.length ? rows[0].data_enc : null;
                    if (!have) return '';
                    if (have === dataEnc) return 'latest';
                    return (o.earlier || []).indexOf(have) >= 0 ? 'earlier' : '';
                } catch (e) { return ''; }
            };

            const body = {
                plan: o.row.plan, klasse: o.row.klasse, idx: o.row.idx, rolle: o.row.rolle,
                taken: true, name_enc: nameEnc, data_enc: dataEnc,
                ts: new Date().toISOString()      /* the database sets its own time (trigger), kept for old schemas */
            };
            let res;
            try {
                /* upsert: the first send inserts, a later one updates the same row (anonymously within ten minutes) */
                res = await fetchTimed(o.fetchFn, o.table, {
                    method: 'POST',
                    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
                    body: JSON.stringify([body])
                }, ms, 'Senden');
            } catch (e) {
                const got = await check();
                if (got === 'latest') return done(true, 'sent', false, '', dataEnc);
                if (got === 'earlier') return done(true, 'earlier', true, errText(e), dataEnc);
                return done(false, e && e.timeout ? 'timeout' : 'network', true, errText(e), dataEnc);
            }

            if (res.ok) {
                let rows = null;
                try { rows = await withTimeout(res.json(), ms, 'Antwort'); } catch (e) { rows = null; }
                if (rows && rows.length) return done(true, 'sent', false, '', dataEnc);
                if ((await check()) === 'latest') return done(true, 'sent', false, '', dataEnc);
                return done(false, 'expired', false, '', dataEnc);
            }

            let detail = 'HTTP ' + res.status;
            try {
                const j = JSON.parse(await withTimeout(res.text(), ms, 'Antwort'));
                if (j && (j.code || j.message)) detail += ': ' + [j.code, j.message].filter(Boolean).join(' ');
            } catch (e) { /* no readable body */ }
            if (res.status === 401 || res.status === 403) return done(false, 'locked', false, detail, dataEnc);
            const got = await check();
            if (got === 'latest') return done(true, 'sent', false, '', dataEnc);
            if (got === 'earlier') return done(true, 'earlier', true, detail, dataEnc);
            return done(false, 'server', true, detail, dataEnc);
        } catch (e) {
            /* nothing above should throw - and if it does, it is still a message, never silence */
            return done(false, 'server', true, errText(e));
        }
    }

    /* The result in the middle of the screen, on the talk pages' dialog card (svp-talks.css .vt-dlg):
       it cannot sit below the screen edge, behind the browser bar or under the keyboard like a status line.
       kind 'ok' | 'err' | 'info'; buttons [{ label, primary, onClick }]; the first primary one gets the focus.
       Escape, a click beside the card and every button close it; onClose runs once after. */
    function card(opts) {
        const doc = root.document;
        const old = doc.getElementById('bm-result');
        if (old) old.remove();
        const ov = doc.createElement('div');
        ov.className = 'svp-gate-overlay vt-dlg bm-result-ov';
        ov.id = 'bm-result';
        const box = doc.createElement('div');
        box.className = 'svp-gate-card vt-dlg-card bm-result ' + (opts.kind || 'info');
        box.setAttribute('role', opts.kind === 'err' ? 'alertdialog' : 'dialog');
        box.setAttribute('aria-modal', 'true');
        const h = doc.createElement('div');
        h.className = 'svp-gate-title bm-result-title';
        h.id = 'bm-result-title';
        h.textContent = opts.title || '';
        const p = doc.createElement('p');
        p.className = 'vt-dlg-text bm-result-text';
        p.textContent = opts.text || '';
        box.setAttribute('aria-labelledby', h.id);
        box.appendChild(h);
        box.appendChild(p);
        const row = doc.createElement('div');
        row.className = 'svp-gate-row';
        let closed = false;
        function close() {
            if (closed) return;
            closed = true;
            doc.removeEventListener('keydown', onKey, true);
            ov.remove();
            if (opts.onClose) opts.onClose();
        }
        function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); close(); } }
        let focus = null;
        (opts.buttons && opts.buttons.length ? opts.buttons : [{ label: 'OK', primary: true }]).forEach(function (b) {
            const btn = doc.createElement('button');
            btn.type = 'button';
            btn.className = 'action' + (b.primary ? ' green' : ' secondary');   /* green like "Bewertung senden" */
            btn.textContent = b.label;
            btn.addEventListener('click', function () {
                close();
                if (b.onClick) b.onClick();
            });
            row.appendChild(btn);
            if (b.primary && !focus) focus = btn;
        });
        box.appendChild(row);
        ov.appendChild(box);
        ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
        doc.addEventListener('keydown', onKey, true);
        doc.body.appendChild(ov);
        try { (focus || row.firstChild).focus({ preventScroll: true }); } catch (e) { try { (focus || row.firstChild).focus(); } catch (x) { } }
        return { close: close, el: ov };
    }

    const api = { TIMEOUT_MS: TIMEOUT_MS, withTimeout: withTimeout, fetchTimed: fetchTimed, isNetwork: isNetwork,
        message: message, send: send, card: card, rowQuery: rowQuery };
    root.svpBmSend = api;
    if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
