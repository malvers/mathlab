/* DocCal's weather: a small bubble on each of the 14 forecast days - in the week under the date, in the month in the
   cell - with the icon, the highest temperature and the rain probability from 20 %. A tap opens the day's weather
   (min-max, rain, wind, sun, one sentence) with a link into DocWetter at that day. Data, icons and the sentence come from
   the shared js/wetter-daten.js, exactly as in DocWetter (HTML/wetter/).

   Place: the setting "Wetter" (Standort / Altea / Dresden). Standort = the browser's position if it is allowed - DocCal
   asks for it only when "Standort" is tapped in the settings - otherwise Dresden. Only the forecast is fetched
   (Open-Meteo, no key); nothing about the calendar leaves the page.

       KalWetter.init(redraw)   once: settings switch, first load; redraw() whenever new weather is there
       KalWetter.bubble(date, keep)   the bubble's HTML for a Date (local day); outside the forecast '' - or, with keep,
                                an empty bubble of the same height, so a week's names and dates stay in one line
       KalWetter.open(el)       the day's weather beside the bubble el ([data-wx]) - a second tap closes it */
(function () {
    'use strict';
    const W = window.WetterDaten;
    if (!W || window.KalWetter) return;
    const { deg, pct, mm, kmh, dirName, hhmm, WD } = W.fmt;
    const KEY = 'kalender-wetter-ort';
    const STALE = 30 * 60 * 1000;
    const APP = 'https://doc-wetter.pages.dev/';
    const FALLBACK = W.PLACES.find(p => p.id === 'dresden') || W.PLACES[0];
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const pad = n => String(n).padStart(2, '0');
    const ymd = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

    let choice = W.store.get(KEY, 'auto');   // 'auto' | a place id of W.PLACES
    let place = null;                        // { id, name, lat, lon, why }
    let data = null, model = null, loading = null, redraw = () => { };

    async function resolvePlace() {
        const fixed = W.PLACES.find(p => p.id === choice);
        if (fixed) return fixed;
        try {
            const st = navigator.permissions && await navigator.permissions.query({ name: 'geolocation' });
            if (st && st.state === 'granted') {
                const pos = await W.locate({ timeout: 8000 });
                const here = { id: 'here', name: 'Standort', lat: pos.lat, lon: pos.lon };
                W.placeName(pos.lat, pos.lon).then(r => { if (r.name && place === here) { here.name = r.name; showNote(); } }).catch(() => { });
                return here;
            }
        } catch (e) { }
        return Object.assign({ why: 'Standort im Browser nicht freigegeben' }, FALLBACK);
    }

    function setData(c) {
        data = c;
        model = W.build(c.raw);
        redraw();
    }

    function load() {
        if (loading) return loading;
        loading = (async () => {
            try {
                place = await resolvePlace();
                showNote();
                const c = W.cache.get(place.lat, place.lon);
                if (c && (!data || data.raw !== c.raw)) setData(c);
                if (!c || Date.now() - c.at > STALE) setData(W.cache.set(place.lat, place.lon, await W.fetchForecast(place.lat, place.lon)));
            } catch (e) { /* no connection: the last forecast stays, or no bubbles */ }
            finally { loading = null; }
        })();
        return loading;
    }

    function bubble(d, keep) {
        const day = model && model.byDate[ymd(d)];
        if (!day) return keep && model ? '<span class="wx wx-none" aria-hidden="true"></span>' : '';
        const rain = day.pp != null && day.pp >= 20;
        const title = 'Wetter: ' + W.cap(W.words(day.look)) + ', ' + deg(day.tmin) + ' bis ' + deg(day.tmax) + (rain ? ', Regen ' + pct(day.pp) : '');
        return '<span class="wx' + (day.pp >= 50 ? ' wet' : '') + '" data-wx="' + day.date + '" title="' + esc(title) + '">' +
            '<img src="' + W.icon(day.look, true) + '" alt=""><span class="wx-t">' + deg(day.tmax) + '</span>' +
            '<span class="wx-r">' + (rain ? pct(day.pp) : '') + '</span></span>';
    }

    // --- the day's weather beside the bubble ---
    let pop = null;
    function close() { if (pop) { pop.hidden = true; pop.dataset.date = ''; } }
    function ensurePop() {
        if (pop) return;
        pop = document.createElement('div');
        pop.className = 'wx-pop';
        pop.setAttribute('role', 'dialog');
        pop.setAttribute('aria-label', 'Wetter des Tages');
        pop.hidden = true;
        document.body.appendChild(pop);
        pop.addEventListener('click', e => { if (e.target.closest('.wx-x')) close(); });
        // a tap elsewhere, Escape, scrolling or a new size closes it (a tap on a bubble decides itself: open())
        document.addEventListener('pointerdown', e => { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('[data-wx]')) close(); }, true);
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) close(); });
        addEventListener('resize', close);
        addEventListener('scroll', close, true);
    }
    function open(el) {
        const day = model && model.byDate[el.dataset.wx];
        if (!day) return;
        ensurePop();
        if (!pop.hidden && pop.dataset.date === day.date) { close(); return; }
        const date = WD[day.wd] + ' ' + day.date.slice(8, 10) + '.' + day.date.slice(5, 7) + '.';
        const ort = choice === 'auto' ? (place && place.id === 'here' ? 'hier' : FALLBACK.id) : choice;
        const sum = W.summary(day, day.idx === 0 ? model.nowH : 0);
        const row = (k, v) => '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>';
        pop.innerHTML = '<div class="wx-pop-head"><span><b>' + esc(date) + '</b> · ' + esc(place ? place.name : '') + '</span>' +
            '<button type="button" class="wx-x" aria-label="Schließen">×</button></div>' +
            '<div class="wx-pop-main"><img src="' + W.icon(day.look, true) + '" alt=""><div><div class="wx-pop-t">' + deg(day.tmin) + ' – ' + deg(day.tmax) + '</div>' +
            '<div>' + esc(W.cap(W.words(day.look))) + '</div></div></div>' +
            (sum ? '<p class="wx-pop-sum">' + esc(sum) + '</p>' : '') +
            '<dl>' + row('Regen', pct(day.pp) + (mm(day.mm) ? ' · ' + mm(day.mm) : '')) +
            row('Wind', kmh(day.wind) + ' ' + dirName(day.dir) + (day.gust != null ? ' · Böen ' + Math.round(day.gust) : '')) +
            row('Sonne', 'auf ' + hhmm(day.sunrise) + ' · unter ' + hhmm(day.sunset) + ' · ' + W.fmt.hours(day.sunshine)) + '</dl>' +
            '<a href="' + APP + '?ort=' + encodeURIComponent(ort) + '&tag=' + day.date + '" target="_blank" rel="noopener">mehr in DocWeather ›</a>';
        pop.dataset.date = day.date;
        pop.hidden = false;
        // below the bubble, or above it when there is no room; never past the screen's edges
        const r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight, m = 8;
        const left = Math.max(m, Math.min(innerWidth - pw - m, r.left + r.width / 2 - pw / 2));
        const top = r.bottom + m + ph <= innerHeight ? r.bottom + m : Math.max(m, r.top - m - ph);
        pop.style.left = Math.round(left) + 'px';
        pop.style.top = Math.round(top) + 'px';
    }

    // --- the setting ---
    function showNote() {
        const n = document.getElementById('wxNote');
        if (!n || !place) return;
        n.textContent = choice === 'auto' ? (place.id === 'here' ? 'Jetzt: ' + place.name + ' (Standort).' : 'Jetzt: ' + place.name + ' – ' + place.why + '.') : '';
        n.hidden = !n.textContent;
    }
    function showSeg() {
        const seg = document.getElementById('wxSeg');
        if (seg) for (const b of seg.children) b.setAttribute('aria-checked', String(b.dataset.ort === choice));
    }

    function init(fn) {
        redraw = typeof fn === 'function' ? fn : redraw;
        const seg = document.getElementById('wxSeg');
        if (seg) seg.addEventListener('click', e => {
            const b = e.target.closest('button[data-ort]');
            // a second tap on "Standort" while it shows Dresden asks again for the position
            if (!b || (b.dataset.ort === choice && !(choice === 'auto' && place && place.id !== 'here'))) return;
            choice = b.dataset.ort;
            W.store.set(KEY, choice);
            showSeg();
            close();
            model = null; data = null;
            redraw();
            // "Standort" tapped: the one moment DocCal asks the browser for the position (it may say no: then Dresden)
            if (choice === 'auto') W.locate().catch(() => { }).then(load); else load();
        });
        showSeg();
        // back in the foreground after a while: a fresh forecast (and the new day)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) return;
            if (!data || Date.now() - data.at > STALE) load(); else if (data) setData(data);
        });
        load();
    }

    window.KalWetter = { init, bubble, open, close, load };
})();
