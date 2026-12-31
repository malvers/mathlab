// js/tracker-steps.js — the step number in the tracker's header (Doc, 01.12.2026: "oben noch die Schrittzahl
// einbauen ... so zum Beispiel 5,7K, weil sonst ist der Platz ein bisschen eng").
//
// A fourth, narrow tile in #hud-stats: the number in the compact form ("999", "5,7K", "12K") over a small foot
// icon and a label that tells which number it is — HEUTE (idle: today's steps) or TOUR (a recording runs or is
// paused: the steps since its start). The long number sits in the tile's tooltip ("Schritte heute: 5.678").
//
// Source: the native Steps plugin of the Android app (tracker-app/…/StepsPlugin.java): Health Connect's sum plus
// the phone's step counter on top, as DocFit counts (its numbers match Google Fit). In a plain browser — or in an
// older app build without the plugin — there is no plugin: the tile stays hidden, no message.
//
// The host (js/tracker-app-record.js → setTrkState) reports every track state via TrackerSteps.state(); the
// recording's start is kept in localStorage so a reload in the middle of a walk keeps counting from the same start.
//
// Permissions (Doc, 22.12.2026: "da werden die Schritte oben rechts gar nicht mitgezählt. Wieso nie?" → "ja,
// Tracker-App bauen, mit Berechtigungsabfrage"): from the fixed app build on (plugin status api ≥ 2, APK 1.2) the
// tracker asks ONCE by itself, with a short word first (uiConfirm, js/tracker-app-menus.js), for what is missing -
// "Körperliche Aktivitäten" and Health Connect's "Schritte lesen". Declined: never again by itself. While a
// permission is missing and there is no number, the tile reads "?" over "TIPPEN"; a tap asks Android once more, after
// that it opens the page where the permission is given by hand (Android shows its dialogs only once or twice).
(function () {
    'use strict';

    // "0" … "999", then German with K: "1,0K" … "9,9K" (one decimal, rounded), from 10 000 on whole: "12K".
    function formatSteps(n) {
        if (typeof n !== 'number' || !isFinite(n) || n < 0) return '';
        n = Math.floor(n);
        if (n < 1000) return String(n);
        const k = Math.round(n / 100) / 10;
        if (k < 10) return k.toFixed(1).replace('.', ',') + 'K';
        return Math.round(n / 1000) + 'K';
    }

    const POLL_MS = 2000;                    // a native read is cheap; Health Connect itself is re-read once a minute
    const FROM_KEY = 'tracker_steps_from';   // { from, name } of the running recording — survives a reload
    const LBL_TODAY = 'HEUTE', LBL_TOUR = 'TOUR', LBL_TAP = 'TIPPEN';
    const ASKED_KEY = 'tracker_steps_asked';     // the one ask by itself is done (answered either way)
    const SYS_KEY = 'tracker_steps_sys_asked';   // Android's / Health Connect's dialogs came once → then the settings
    const ASK_DELAY_MS = 1500;                   // the ask by itself a moment after the page is up

    let plugin = null;      // Capacitor.Plugins.Steps, null in the browser
    let perms = null;       // the plugin's last status { sensor, activity, healthSupported, health, api (fixed build: 2) }
    let from = null;        // start of the running recording (epoch ms); null = idle → today
    let prevState = 'idle';
    let timer = null, busy = false;

    const $ = id => document.getElementById(id);

    function getPlugin() {
        const C = window.Capacitor;
        if (!C || !C.Plugins || !(C.isNativePlatform && C.isNativePlatform())) return null;
        if (typeof C.isPluginAvailable === 'function' && !C.isPluginAvailable('Steps')) return null;
        return C.Plugins.Steps || null;
    }

    function loadFrom() {
        try { const o = JSON.parse(localStorage.getItem(FROM_KEY) || 'null'); return (o && Number.isFinite(o.from)) ? o : null; }
        catch (e) { return null; }
    }
    function storeFrom(o) {
        try { if (o) localStorage.setItem(FROM_KEY, JSON.stringify(o)); else localStorage.removeItem(FROM_KEY); }
        catch (e) { /* private mode / storage full: the start is then only kept in memory */ }
    }
    function flag(key) {
        try { return localStorage.getItem(key) === '1'; } catch (e) { return false; }
    }
    function setFlag(key) {
        try { localStorage.setItem(key, '1'); } catch (e) { /* storage off: asked again next time, no harm */ }
    }

    // The app build with the fixed plugin (api 2): only there asking helps - before, the number stayed a dash anyway.
    function fixedBuild() { return !!(perms && perms.api >= 2); }
    // A permission the number needs is missing: the sensors' or Health Connect's.
    function missing() { return !!(perms && (!perms.activity || (perms.healthSupported && !perms.health))); }

    // Track state from the host: idle → today; recording/paused → since the recording's start.
    //   info = { startTime, firstTime, name } — startTime is exact on a fresh START (idle → recording); after a
    //   reload (restore → paused) the stored start of that track counts, else the time of its first point.
    function state(s, info) {
        info = info || {};
        if (s === 'idle') {
            from = null;
            storeFrom(null);
        } else if (from == null) {
            const stored = loadFrom();
            let t = null;
            if (prevState === 'idle' && s === 'recording' && Number.isFinite(info.startTime)) t = info.startTime;
            else if (stored && stored.name && stored.name === info.name) t = stored.from;
            else {
                const p = Date.parse(info.firstTime);
                t = Number.isFinite(p) ? p : (Number.isFinite(info.startTime) ? info.startTime : Date.now());
            }
            from = t;
            storeFrom({ from: t, name: info.name || '' });
        }
        const changed = (from == null) !== (prevState === 'idle');
        prevState = s;
        if (!plugin) return;
        if (changed) paint(-1);   // HEUTE ↔ TOUR: a dash until the number of the new start is there
        tick();
    }

    // Paint the tile: n = steps (-1 = not known yet / no permission).
    function paint(n) {
        const tile = $('steps-stat'), val = $('trk-steps'), lbl = $('trk-steps-lbl-t');
        if (!tile || !val) return;
        const tour = from != null;
        const ask = n < 0 && fixedBuild() && missing();   // no number because a permission is missing: say so
        if (lbl) lbl.textContent = ask ? LBL_TAP : (tour ? LBL_TOUR : LBL_TODAY);
        let tip;
        if (n >= 0) {
            val.textContent = formatSteps(n);
            tip = (tour ? 'Schritte seit Start: ' : 'Schritte heute: ') + n.toLocaleString('de-DE');
        } else if (ask) {
            val.textContent = '?';
            tip = 'Schritte: tippen, um sie freizugeben';
        } else {
            val.textContent = '–';
            tip = tour ? 'Schritte seit Start' : 'Schritte heute';
            if (perms && perms.healthSupported && !perms.health) tip += ' – tippen, um Health Connect freizugeben';
        }
        tile.title = tip;
        tile.setAttribute('aria-label', tip);
    }

    function reveal() {
        const tile = $('steps-stat'), row = $('hud-stats');
        if (tile) tile.hidden = false;
        if (row) row.classList.add('has-steps');
        // the three other tiles centre their labels by measurement → once more with the narrower gaps.
        // Hud is the host's top-level const (js/tracker-app-state.js), shared via the global scope.
        try { if (typeof Hud !== 'undefined' && Hud && typeof Hud.recenterAll === 'function') Hud.recenterAll(); } catch (e) { }
    }

    async function tick() {
        if (!plugin || busy || document.hidden) return;
        busy = true;
        const f = from;
        try {
            // never hang on a read that does not come back (the next tick asks again)
            const r = await Promise.race([
                plugin.read(f != null ? { from: f } : {}),
                new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 8000)),
            ]);
            if (f === from) paint(r && typeof r.steps === 'number' ? r.steps : -1);   // not a number of the other mode
        } catch (e) {
            // a failed / late read keeps the number on screen; the next tick tries again
        }
        busy = false;
        if (f !== from) tick();   // the mode changed during the read: ask at once for the new start
    }

    // Android's / Health Connect's dialogs for what is missing (Doc answers them). In the fixed build only the first
    // time - Android shows them once or twice, then no more -, after that the page to give it by hand; the new
    // state comes back via visibilitychange → status() when Doc returns from there.
    async function askSystem() {
        if (fixedBuild() && flag(SYS_KEY) && typeof plugin.openSettings === 'function') {
            try { await plugin.openSettings(); } catch (e) { /* no such page: nothing to do */ }
            return;
        }
        if (fixedBuild()) setFlag(SYS_KEY);
        try { perms = await plugin.requestPermissions(); } catch (e) { /* declined: the tile keeps its hint */ }
    }

    // A tap on the tile while a permission is missing → ask (Doc answers it); otherwise read again at once.
    async function onTap() {
        if (!plugin || !perms) return;
        if (missing()) await askSystem();
        tick();
    }

    // The ask by itself: once ever, a short word first - "Nicht jetzt" leaves it at the "TIPPEN" on the tile.
    function autoAsk() {
        if (!plugin || !fixedBuild() || !missing() || flag(ASKED_KEY)) return;
        // not into a hidden page or over another dialog: a little later
        if (document.hidden || document.querySelector('.ui-modal-ov')) { setTimeout(autoAsk, 3000); return; }
        setFlag(ASKED_KEY);
        const what = [];
        if (!perms.activity) what.push('„Körperliche Aktivitäten“');
        if (perms.healthSupported && !perms.health) what.push('„Schritte lesen“ in Health Connect');
        const text = 'Schritte oben rechts: Damit der Tracker sie zählt, braucht er einmal deine Freigabe für '
            + what.join(' und ') + '. Die Zahl bleibt auf dem Smartphone.';
        const word = typeof uiConfirm === 'function'
            ? uiConfirm(text, { okText: 'Weiter', cancelText: 'Nicht jetzt' })
            : Promise.resolve(true);
        word.then(ok => (ok ? askSystem() : null)).catch(() => { }).then(tick);
    }

    async function init() {
        plugin = getPlugin();
        if (!plugin) return;                                   // browser / old app build: no tile, no message
        try { perms = await plugin.start(); } catch (e) { plugin = null; return; }
        if (!perms || (!perms.sensor && !perms.healthSupported)) { plugin = null; return; } // no step source at all
        reveal();
        const tile = $('steps-stat');
        if (tile) tile.addEventListener('click', onTap);
        paint(-1);
        tick();
        timer = setInterval(tick, POLL_MS);
        setTimeout(autoAsk, ASK_DELAY_MS);
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) return;
            // a permission given in the settings meanwhile: the new state first, then the number
            plugin.status().then(s => { perms = s; }).catch(() => { }).then(tick);
        });
    }

    window.TrackerSteps = { format: formatSteps, state: state };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
