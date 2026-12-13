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
    const LBL_TODAY = 'HEUTE', LBL_TOUR = 'TOUR';

    let plugin = null;      // Capacitor.Plugins.Steps, null in the browser
    let perms = null;       // the plugin's last status { sensor, activity, healthSupported, health }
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
        if (lbl) lbl.textContent = tour ? LBL_TOUR : LBL_TODAY;
        const missing = perms && perms.healthSupported && !perms.health;
        let tip;
        if (n >= 0) {
            val.textContent = formatSteps(n);
            tip = (tour ? 'Schritte seit Start: ' : 'Schritte heute: ') + n.toLocaleString('de-DE');
        } else {
            val.textContent = '–';
            tip = tour ? 'Schritte seit Start' : 'Schritte heute';
            if (missing) tip += ' – tippen, um Health Connect freizugeben';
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

    // A tap on the tile while a permission is missing → Android's / Health Connect's dialog (Doc answers it).
    async function onTap() {
        if (!plugin || !perms) return;
        const needs = !perms.activity || (perms.healthSupported && !perms.health);
        if (!needs) { tick(); return; }
        try { perms = await plugin.requestPermissions(); } catch (e) { /* declined: the tile keeps its dash */ }
        tick();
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
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) return;
            plugin.status().then(s => { perms = s; }).catch(() => { });  // a permission given in the settings meanwhile
            tick();
        });
    }

    window.TrackerSteps = { format: formatSteps, state: state };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
