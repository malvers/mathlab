/* Weather data shared by DocWetter (HTML/wetter/) and DocCal (HTML/kalender/): the Open-Meteo forecast (free, no key),
   the WMO weather codes as German words and as Meteocons icons, the days with their hours, one German sentence per day,
   the fixed places and a small per-place cache for offline use. Everything is on window.WetterDaten.

       <script src="../js/wetter-daten.js"></script>

   The icons live in ../img/meteocons/ (MIT, see its README) - found from this script's own address, so the same relative
   layout works in forloop and in the apps' Cloudflare mirrors (tools/wetter_pages.py, tools/kalender_pages.py).
   Data sources: Open-Meteo.com (CC BY 4.0, name it on the page), place names from BigDataCloud's key-free client endpoint. */
(function () {
    'use strict';
    if (window.WetterDaten) return;

    const me = document.currentScript;
    const ICONS = new URL('../img/meteocons/', me && me.src ? me.src : location.href).href;

    // the fixed places (rounded to 0.01 deg, about 1 km)
    const PLACES = [
        { id: 'altea', name: 'Altea', sub: 'Spanien', lat: 38.60, lon: -0.05 },
        { id: 'dresden', name: 'Dresden', sub: 'Deutschland', lat: 51.05, lon: 13.74 },
    ];

    const API = 'https://api.open-meteo.com/v1/forecast';
    const DAILY = 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,' +
        'wind_speed_10m_max,wind_gusts_10m_max,wind_direction_10m_dominant,sunshine_duration,daylight_duration,sunrise,sunset,uv_index_max';
    const HOURLY = 'temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,is_day,' +
        'direct_normal_irradiance';
    const CURRENT = 'temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_gusts_10m,wind_direction_10m';
    const DAYS = 14;

    // WMO weather codes (as Open-Meteo uses them) -> German words
    const WMO = {
        0: 'klar', 1: 'überwiegend klar', 2: 'teils bewölkt', 3: 'bedeckt', 45: 'Nebel', 48: 'Reifnebel',
        51: 'leichter Niesel', 53: 'Niesel', 55: 'starker Niesel', 56: 'gefrierender Niesel', 57: 'gefrierender Niesel',
        61: 'leichter Regen', 63: 'Regen', 65: 'starker Regen', 66: 'gefrierender Regen', 67: 'gefrierender Regen',
        71: 'leichter Schneefall', 73: 'Schneefall', 75: 'starker Schneefall', 77: 'Schneegriesel',
        80: 'leichte Regenschauer', 81: 'Regenschauer', 82: 'heftige Regenschauer', 85: 'Schneeschauer', 86: 'starke Schneeschauer',
        95: 'Gewitter', 96: 'Gewitter mit Hagel', 99: 'schweres Gewitter mit Hagel',
    };
    const words = code => WMO[code] || '';
    const cap = s => s ? s[0].toUpperCase() + s.slice(1) : '';

    // WMO code -> Meteocons file name
    function iconName(code, isDay) {
        const d = isDay === false ? 'night' : 'day';
        if (code === 0) return 'clear-' + d;
        if (code === 1) return 'partly-cloudy-' + d;
        if (code === 2) return 'overcast-' + d;
        if (code === 45 || code === 48) return 'fog-' + d;
        if (code === 51 || code === 53 || code === 55) return 'drizzle';
        if (code === 56 || code === 57 || code === 66 || code === 67) return 'sleet';
        if (code === 61 || code === 63 || code === 65 || code === 82) return 'rain';
        if (code >= 71 && code <= 77) return 'snow';
        if (code === 80 || code === 81) return 'partly-cloudy-' + d + '-rain';
        if (code === 85 || code === 86) return 'partly-cloudy-' + d + '-snow';
        if (code >= 95) return 'thunderstorms-' + d + '-rain';
        return 'overcast';
    }
    // the icon's address: a still frame, or the animated original (only for one large icon - a list of them is restless)
    const icon = (code, isDay, animated) => ICONS + (animated ? 'anim/' : '') + iconName(code, isDay) + '.svg';
    const uiIcon = name => ICONS + name + '.svg';   // sunrise, sunset, raindrop, uv-index, clear-day

    // --- formatting (German) ---
    const NNBSP = '\u202f';   // narrow no-break space between a number and its unit (70 %)
    const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    const WD_LONG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    const DIRS = ['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'];
    const fmt1 = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const fmt = {
        NNBSP, WD, WD_LONG, fmt1,
        deg(v) {
            if (v == null || isNaN(v)) return '–';
            const n = Math.round(v);
            return (n < 0 ? '\u2212' + (-n) : String(n)) + '°';
        },
        pct: v => v == null ? '–' : Math.round(v) + NNBSP + '%',
        mm(v) {
            if (v == null || v < 0.05) return '';
            return (v >= 10 ? String(Math.round(v)) : fmt1.format(v)) + NNBSP + 'mm';
        },
        kmh: v => v == null ? '–' : Math.round(v) + NNBSP + 'km/h',
        dirName: d => d == null ? '' : DIRS[Math.round(d / 45) % 8],
        hhmm: iso => iso ? iso.slice(11, 16) : '–',
        // hours of sunshine: whole hours with "ca." - a forecast is not good to the tenth of an hour
        hours(s) {
            if (s == null) return '–';
            const h = s / 3600;
            if (h < 0.25) return '0' + NNBSP + 'h';
            if (h < 0.5) return '<' + NNBSP + '1' + NNBSP + 'h';
            return 'ca.' + NNBSP + Math.round(h) + NNBSP + 'h';
        },
    };

    // --- fetching ---
    async function fetchJSON(url, signal) {
        const r = await fetch(url, { signal });
        const j = await r.json().catch(() => null);
        if (!r.ok || !j || j.error) {
            const e = new Error((j && j.reason) || ('HTTP ' + r.status));
            e.server = true;   // the service answered (not: no connection)
            throw e;
        }
        return j;
    }
    // one request with a time limit; a dropped connection (mobile network, a hiccup) gets one more try after a second
    async function getJSON(url, ms) {
        let last;
        for (let i = 0; i < 2; i++) {
            const ctl = new AbortController();
            const timer = setTimeout(() => ctl.abort(), (ms || 15000) / (i ? 1 : 2));
            try { return await fetchJSON(url, ctl.signal); } catch (e) {
                if (e.server || navigator.onLine === false) throw e;
                last = e;
            } finally { clearTimeout(timer); }
            await new Promise(r => setTimeout(r, 1000));
        }
        throw last;
    }
    async function fetchForecast(lat, lon) {
        const j = await getJSON(API + '?latitude=' + lat + '&longitude=' + lon + '&timezone=auto&forecast_days=' + DAYS +
            '&daily=' + DAILY + '&hourly=' + HOURLY + '&current=' + CURRENT);
        if (!j.daily || !j.daily.time || !j.hourly || !j.hourly.time) { const e = new Error('unvollständige Daten'); e.server = true; throw e; }
        return j;
    }

    // a name for a position: key-free reverse geocoding, remembered per km square
    async function placeName(lat, lon) {
        const k = 'wetter-geo:' + lat.toFixed(2) + ',' + lon.toFixed(2);
        const known = store.get(k, null);
        if (known) return known;
        const j = await getJSON('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lon + '&localityLanguage=de', 12000);
        const r = { name: j.city || j.locality || j.principalSubdivision || '', sub: j.countryName || '' };
        if (r.name) store.set(k, r);
        return r;
    }
    // place search: [{ id, name, sub, lat, lon }]
    async function searchPlaces(q) {
        const j = await getJSON('https://geocoding-api.open-meteo.com/v1/search?count=6&language=de&format=json&name=' + encodeURIComponent(q.trim()), 12000);
        return (j.results || []).map(r => ({
            id: 'p' + r2(r.latitude) + ',' + r2(r.longitude), name: r.name,
            sub: [r.admin1, r.country].filter((x, i, a) => x && a.indexOf(x) === i && x !== r.name).join(', '),
            lat: r2(r.latitude), lon: r2(r.longitude),
        }));
    }
    const r2 = v => Math.round(v * 100) / 100;

    // --- local storage, and the last good forecast per place ---
    const store = {
        get(k, fallback) { try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; } },
        set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
    };
    const cacheKey = (lat, lon) => 'wetter-fc:' + lat.toFixed(2) + ',' + lon.toFixed(2);
    const cache = {
        get(lat, lon) { const c = store.get(cacheKey(lat, lon), null); return c && c.raw && c.raw.daily ? c : null; },   // { at, raw }
        set(lat, lon, raw) { const c = { at: Date.now(), raw }; store.set(cacheKey(lat, lon), c); return c; },
    };

    // --- the model: days with their hours, relative to "now" at the place ---
    function build(raw) {
        const loc = new Date(Date.now() + (raw.utc_offset_seconds || 0) * 1000);   // read with getUTC*: the wall clock at the place
        const today = loc.toISOString().slice(0, 10);
        const nowH = loc.getUTCHours(), nowM = loc.getUTCMinutes();
        const D = raw.daily, H = raw.hourly;
        const v = (arr, i) => arr && arr[i] != null ? arr[i] : null;
        const byDate = {};
        H.time.forEach((t, j) => { (byDate[t.slice(0, 10)] = byDate[t.slice(0, 10)] || []).push(j); });
        const days = [];
        D.time.forEach((date, i) => {
            if (date < today) return;
            const hours = (byDate[date] || []).map(j => ({
                hour: +H.time[j].slice(11, 13), t: v(H.temperature_2m, j), pp: v(H.precipitation_probability, j),
                mm: v(H.precipitation, j), code: v(H.weather_code, j), wind: v(H.wind_speed_10m, j),
                gust: v(H.wind_gusts_10m, j), dir: v(H.wind_direction_10m, j), isDay: v(H.is_day, j) !== 0,
                dni: v(H.direct_normal_irradiance, j),
            }));
            const day = {
                date, wd: new Date(date + 'T12:00:00Z').getUTCDay(), idx: days.length, hours,
                code: v(D.weather_code, i), tmax: v(D.temperature_2m_max, i), tmin: v(D.temperature_2m_min, i),
                pp: v(D.precipitation_probability_max, i), mm: v(D.precipitation_sum, i),
                wind: v(D.wind_speed_10m_max, i), gust: v(D.wind_gusts_10m_max, i), dir: v(D.wind_direction_10m_dominant, i),
                sunshine: v(D.sunshine_duration, i), daylight: v(D.daylight_duration, i),
                sunrise: v(D.sunrise, i), sunset: v(D.sunset, i), uv: v(D.uv_index_max, i),
            };
            // our own sunshine estimate replaces Open-Meteo's; a cached forecast from before has no direct light and keeps theirs
            day.sunshineModel = day.sunshine;
            const est = sunshine(day, raw.latitude);
            if (est) { day.sunshine = est.sun; day.sunMax = est.max; } else { day.sunMax = day.daylight == null ? null : 0.92 * day.daylight; }
            day.look = dayCode(day);
            days.push(day);
        });
        return { days, today, nowH, nowM, nowKey: today + 'T' + String(nowH).padStart(2, '0'), byDate: Object.fromEntries(days.map(d => [d.date, d])) };
    }

    // "now": the current values if they are of this hour, else this hour of the (older) forecast
    function now(raw, m) {
        const c = raw.current;
        if (c && c.time && c.time.slice(0, 13) === m.nowKey) {
            return { t: c.temperature_2m, feel: c.apparent_temperature, code: c.weather_code, isDay: c.is_day !== 0, wind: c.wind_speed_10m, dir: c.wind_direction_10m };
        }
        const d0 = m.days[0];
        const h = (d0 && (d0.hours.find(x => x.hour === m.nowH) || d0.hours[0])) || {};
        return { t: h.t, feel: null, code: hourCode(h), isDay: h.isDay, wind: h.wind, dir: h.dir };
    }

    // --- sunshine ---
    // Open-Meteo's daily sunshine_duration counts whole model steps (1 h, further out 3 h) whose direct light passes
    // 120 W/m2, so it is nearly all or nothing: 8.7 h on a day with a few clouds, or a flat 3.0 h from ECMWF on every day.
    // Here each hour counts by how much of the clear-sky direct light the model lets through: an hour at 60 % of the clear
    // sky is about 36 minutes of sun (a cloud either hides the sun or it does not). Only the part of the hour in which a
    // clear sky would give 120 W/m2 (the WMO threshold) can count, so a cloudless December day in Altea comes to about 9 h.
    const rad = Math.PI / 180;
    // the sun's height (degrees) at a local clock time of a day: noon is midway between sunrise and sunset, so the time zone
    // and summer time need no care; the declination from the day of the year (Cooper, good to about half a degree)
    function sunElevation(lat, decl, t, noon) {
        const s = Math.sin(lat * rad) * Math.sin(decl) + Math.cos(lat * rad) * Math.cos(decl) * Math.cos((t - noon) * 15 * rad);
        return Math.asin(Math.max(-1, Math.min(1, s))) / rad;
    }
    // direct normal light under a clear sky (Meinel, with Kasten-Young air mass), W/m2
    function clearDNI(e) {
        if (e <= 0) return 0;
        const z = 90 - e;
        const am = 1 / (Math.cos(z * rad) + 0.50572 * Math.pow(96.07995 - z, -1.6364));
        return 1353 * Math.pow(0.7, Math.pow(am, 0.678));
    }
    const clock = iso => +iso.slice(11, 13) + iso.slice(14, 16) / 60;
    // { sun, max } in seconds: the expected sunshine and the most a cloudless day could give; null without the hourly data
    function sunshine(day, lat) {
        if (lat == null || !day.sunrise || !day.sunset || !day.hours.some(h => h.dni != null)) return null;
        const noon = (clock(day.sunrise) + clock(day.sunset)) / 2;
        const n = Math.round((Date.parse(day.date) - Date.UTC(+day.date.slice(0, 4), 0, 1)) / 864e5) + 1;
        const decl = 23.45 * rad * Math.sin(2 * Math.PI * (284 + n) / 365);
        let sun = 0, max = 0, known = 0;
        day.hours.forEach(h => {
            // the radiation of hour h is the mean of the hour before it: look at the clear sky in twelve 5-minute steps
            let pot = 0, cs = 0;
            for (let k = 0; k < 12; k++) {
                const c = clearDNI(sunElevation(lat, decl, h.hour - 1 + (k + 0.5) / 12, noon));
                cs += c / 12;
                if (c > 120) pot += 1 / 12;
            }
            if (!pot) return;
            max += pot;
            if (h.dni == null) return;
            known += pot;
            // the models' clear sky is a little clearer than Meinel's: from 90 % of it the hour counts as fully sunny
            sun += pot * Math.min(1, h.dni / (0.9 * cs));
        });
        // an hour without data counts like the known ones; with less than half of the day known there is no estimate
        if (!max || known < max / 2) return null;
        return { sun: sun * max / known * 3600, max: max * 3600 };
    }
    // the share of the possible sunshine (0 ... 1)
    const sunRatio = d => d.sunMax ? Math.min(1, (d.sunshine || 0) / d.sunMax) : 0;

    // The daily weather code is the worst hour of all 24: a 10 % drizzle hour makes a rain icon, an overcast evening after
    // sunset makes a "bedeckt" day. So a dry day (or a rain code that stays under 0.3 mm and under 50 %) is drawn from its
    // daytime sky, never darker than its code says: half from the share of the possible sunshine (from 0.8 "klar"), half
    // from the model's own hourly sky in daylight (a thin veil of cirrus lets the sun through, but it is not a clear sky).
    // A real chance of a shower (from 20 % or a measurable amount) keeps a cloud on the sun; the probability stands beside it.
    function dayCode(d) {
        const c = d.code;
        const ratio = sunRatio(d);
        let sky = ratio >= 0.8 ? 0 : ratio >= 0.6 ? 1 : ratio >= 0.3 ? 2 : 3;
        const lit = d.hours.filter(h => h.isDay && h.code != null);
        if (lit.length) sky = Math.round((sky + lit.reduce((s, h) => s + Math.min(3, hourCode(h)), 0) / lit.length) / 2);
        if (sky === 0 && ((d.pp || 0) >= 20 || (d.mm || 0) >= 0.1)) sky = 1;
        if (c >= 51 && (d.pp == null || d.pp < 50) && (d.mm || 0) < 0.3) return sky;
        if (c != null && c <= 3) return Math.min(c, sky);
        return c;
    }
    // an hour's look: a rain code with little probability and no rain is drawn as clouds
    const hourCode = h => (h.code >= 51 && h.pp != null && h.pp < 30 && (h.mm || 0) < 0.1) ? 3 : h.code;

    function rainWord(codes) {
        if (codes.some(c => c >= 95)) return 'Gewitter';
        const snow = codes.filter(c => (c >= 71 && c <= 77) || c === 85 || c === 86).length;
        if (snow * 2 > codes.length) return 'Schnee';
        if (codes.some(c => c === 56 || c === 57 || c === 66 || c === 67)) return 'gefrierender Regen';
        if (codes.every(c => c >= 80 && c <= 82)) return 'Schauer';
        if (codes.every(c => c >= 51 && c <= 55)) return 'Niesel';
        return 'Regen';
    }

    // one sentence for a day ("Vormittags trocken, ab 15 Uhr Regen."), from fromHour on (today: the hour of now)
    function summary(day, fromHour) {
        const start = Math.max(6, fromHour || 0);
        const hs = day.hours.filter(h => h.hour >= start);
        if (!hs.length) return '';
        const isWet = h => (h.mm || 0) >= 0.5 || ((h.mm || 0) >= 0.1 && (h.pp == null || h.pp >= 50));
        const wetH = hs.filter(isWet);
        const end = hs[hs.length - 1].hour;
        let s;
        if (!wetH.length) {
            const night = fromHour ? [] : day.hours.filter(h => h.hour < 6 && isWet(h));
            const pmax = Math.max(0, ...hs.map(h => h.pp || 0));
            const ratio = sunRatio(day);
            if (night.length) s = 'Nachts ' + rainWord(night.map(h => h.code)) + ', tagsüber trocken';
            else if (pmax >= 30) s = 'Meist trocken, Schauer möglich (bis ' + fmt.pct(pmax) + ')';
            else if (day.look === 45 || day.look === 48) s = 'Trocken, neblig';
            else s = ratio >= 0.6 ? 'Trocken und sonnig' : ratio >= 0.3 ? 'Trocken, Sonne und Wolken' : 'Trocken, meist bewölkt';
        } else {
            const w = rainWord(wetH.map(h => h.code));
            const f = wetH[0].hour, l = wetH[wetH.length - 1].hour;
            const share = wetH.length / hs.length;
            if (f <= start + 1) {
                if (l >= end - 2) s = share >= 0.6 ? (start > 6 ? 'Weiter ' : 'Den ganzen Tag ') + w : 'Immer wieder ' + w;
                else s = cap(w) + ' bis ' + (l + 1) + ' Uhr, danach trocken';
            } else {
                if (start <= 8 && f >= 12) s = 'Vormittags trocken, ab ' + f + ' Uhr ' + w;
                else if (f - start >= 2) s = 'Bis ' + f + ' Uhr trocken, dann ' + w;
                else s = 'Ab ' + f + ' Uhr ' + w;
                if (l < end - 2) s += ', ab ' + (l + 1) + ' Uhr wieder trocken';
            }
        }
        const gust = Math.max(0, ...hs.map(h => h.gust || 0));
        if (gust >= 75) s += ', Sturmböen bis ' + fmt.kmh(gust);
        else if (gust >= 50) s += ', windig (Böen bis ' + fmt.kmh(gust) + ')';
        if (day.tmin != null && day.tmin <= 0) s += ', Frost';
        return s + '.';
    }

    // temperature -> colour: violet (cold), the shared cyan, phi green, lambda gold, upsilon red (hot)
    const T_STOPS = [[-10, [155, 130, 225]], [0, [90, 190, 230]], [10, [121, 158, 49]], [20, [245, 194, 66]], [30, [176, 36, 24]]];
    function tempColor(t) {
        if (t <= T_STOPS[0][0]) return 'rgb(' + T_STOPS[0][1] + ')';
        for (let i = 1; i < T_STOPS.length; i++) {
            const [t1, c1] = T_STOPS[i];
            if (t <= t1) {
                const [t0, c0] = T_STOPS[i - 1], k = (t - t0) / (t1 - t0);
                return 'rgb(' + c0.map((c, j) => Math.round(c + (c1[j] - c) * k)).join(',') + ')';
            }
        }
        return 'rgb(' + T_STOPS[T_STOPS.length - 1][1] + ')';
    }

    // --- how sure is the forecast? Ensembles first, the models' main runs side by side as the second check ---
    // Doc, 22.12.2026: "wie sicher ist die Vorhersage, die wir machen?" The forecast above is Open-Meteo's best_match
    // (one model mix per place). Here the same day from five ensembles (each model run 31 to 64 times from slightly
    // changed starting values) and from the models' main runs: when they agree, the forecast is sure; when they lie
    // far apart, it is not. Asked AFTER the forecast (never delays it) and cached per place like it.
    // id: the main run (forecast API) · ens: the ensemble's key suffix in the ensemble API's answer · extra: a row from
    // our own proxy (supabase/functions/wetter-extra, holds the keys of AEMET and meteoblue) - left out while it has none
    const MODELS = [
        { id: 'ecmwf_ifs', ens: 'ecmwf_ifs025_ensemble', name: 'ECMWF', sub: 'Europa' },
        { id: 'ecmwf_aifs025_single', ens: 'ecmwf_aifs025_ensemble', name: 'ECMWF KI', sub: 'AIFS' },
        { id: null, ens: 'google_weathernext2_ensemble', name: 'Google', sub: 'WeatherNext 2' },
        { id: 'icon_seamless', ens: 'icon_seamless_eps', name: 'ICON', sub: 'DWD' },
        { id: 'ukmo_seamless', ens: null, name: 'Met Office', sub: 'UK' },
        { id: 'meteofrance_seamless', ens: null, name: 'Météo-France', sub: 'Arpège' },
        { id: 'gem_seamless', ens: null, name: 'GEM', sub: 'Kanada' },
        { id: 'gfs_seamless', ens: 'ncep_gefs_seamless', name: 'GFS', sub: 'USA' },
        { extra: 'aemet', name: 'AEMET', sub: 'Spanien' },
        { extra: 'meteoblue', name: 'meteoblue', sub: 'Schweiz' },
    ];
    // the ensemble API takes these model names; its answer names them with the `ens` suffixes above (asked 22.12.2026)
    const ENS_ASK = 'ecmwf_ifs025,ecmwf_aifs025_ensemble,google_weathernext2_ensemble,icon_seamless,gfs_seamless';
    const ENS_API = 'https://ensemble-api.open-meteo.com/v1/ensemble';
    // the proxy's address (no key in it - the keys live there as secrets). Not reachable or no key there: those rows are
    // simply missing (the answer's sources say 'none' / 'expired' / 'error')
    const EXTRA_API = 'https://fyfhxzyymmurlaenmzse.supabase.co/functions/v1/wetter-extra';

    // a quantile of a sorted array (linear between neighbours)
    function quant(a, p) {
        if (!a.length) return null;
        const k = (a.length - 1) * p, f = Math.floor(k), c = Math.min(f + 1, a.length - 1);
        return a[f] + (a[c] - a[f]) * (k - f);
    }
    const k1 = v => Math.round(v * 10) / 10;
    // the main runs -> { 'YYYY-MM-DD': { modelId: { tmax, mm } } }
    function detDays(raw) {
        const D = raw.daily, out = {};
        D.time.forEach((date, i) => {
            const day = out[date] = {};
            MODELS.forEach(m => {
                if (!m.id) return;
                const g = k => { const a = D[k + '_' + m.id]; return a && a[i] != null ? a[i] : null; };
                const tmax = g('temperature_2m_max'), mm = g('precipitation_sum');
                if (tmax != null && mm != null) day[m.id] = { tmax, mm };
            });
        });
        return out;
    }
    // the ensembles, boiled down at once (the raw answer is ~85 kB): per day and ensemble the number of runs, the
    // 10/50/90 % quantiles of the highest temperature and of the rain amount, and the share of runs with rain
    const ENS_RX = /^(temperature_2m_max|precipitation_sum)(?:_member\d+)?_(.+)$/;
    function ensDays(raw) {
        const D = raw.daily, out = {};
        D.time.forEach((date, i) => {
            const by = {};
            for (const k in D) {
                const m = ENS_RX.exec(k), v = D[k][i];
                if (!m || v == null) continue;
                const s = by[m[2]] = by[m[2]] || { t: [], r: [] };
                (m[1] === 'precipitation_sum' ? s.r : s.t).push(v);
            }
            const day = out[date] = {};
            for (const key in by) {
                const t = by[key].t.sort((a, b) => a - b), r = by[key].r.sort((a, b) => a - b);
                if (t.length < 10 || r.length < 10) continue;
                day[key] = { n: t.length, t10: k1(quant(t, .1)), t50: k1(quant(t, .5)), t90: k1(quant(t, .9)),
                    pw: Math.round(r.filter(v => v >= SURE.wetMM).length / r.length * 100) / 100,
                    m10: k1(quant(r, .1)), m50: k1(quant(r, .5)), m90: k1(quant(r, .9)) };
            }
        });
        return out;
    }
    // all asked at once, after the forecast; a part that fails keeps its cached copy (or stays away).
    // -> { det: { at, days }, ens: { at, days }, extra: { at, days } }; the proxy answers { days: { date: { aemet: { tmax, mm } } } }
    const sureKey = (lat, lon) => 'wetter-sure:' + lat.toFixed(2) + ',' + lon.toFixed(2);
    const sureCache = { get: (lat, lon) => store.get(sureKey(lat, lon), null) };
    async function fetchSure(lat, lon) {
        const q = '?latitude=' + lat + '&longitude=' + lon + '&timezone=auto&forecast_days=' + DAYS + '&daily=temperature_2m_max,precipitation_sum';
        const [det, ens, extra] = await Promise.allSettled([
            getJSON(API + q + '&models=' + MODELS.filter(m => m.id).map(m => m.id).join(','), 15000),
            getJSON(ENS_API + q + '&models=' + ENS_ASK, 15000),
            EXTRA_API ? getJSON(EXTRA_API + '?lat=' + lat + '&lon=' + lon, 15000) : Promise.reject(new Error('no proxy')),
        ]);
        const old = sureCache.get(lat, lon) || {};
        const ok = r => r.status === 'fulfilled' && r.value && (r.value.days || (r.value.daily && r.value.daily.time));
        const out = {
            det: ok(det) ? { at: Date.now(), days: detDays(det.value) } : old.det || null,
            ens: ok(ens) ? { at: Date.now(), days: ensDays(ens.value) } : old.ens || null,
            extra: ok(extra) ? { at: Date.now(), days: extra.value.days } : old.extra || null,
        };
        if (!ok(det) && !ok(ens)) throw (det.reason || ens.reason);
        store.set(sureKey(lat, lon), out);
        return out;
    }

    // The thresholds (also named in the app's legend). Each check gives 0 (agree), 1 (roughly) or 2 (far apart);
    // the worst one is the day's level: 0 "sicher", 1 "eher sicher", 2 "unsicher".
    const SURE = {
        wetMM: 1,              // "rain" = at least 1 mm on the day (less is a few drops)
        temp: [2.5, 5],        // highest temperature, width in deg C (ensembles: 10-90 % band; main runs: lowest to highest)
        rain: [[10, 90], [35, 65]],   // ensembles, % of runs with rain: <= 10 or >= 90 sure, <= 35 or >= 65 roughly, between: a coin toss
        agree: 0.7,            // main runs: all on the same side (rain / dry) sure, at least 70 % of them roughly
        amount: 2,             // rain likely (>= 50 %): amount band (10-90 %) wider than max(2 mm, median) -> at most "eher sicher"
        fromDay: 7,            // main runs alone: from the 8th day on never better than "eher sicher" (few models, agreement by chance)
        minEns: 3, minDet: 3,  // fewer ensembles / main runs: that check says nothing
    };
    const SURE_WORD = ['sicher', 'eher sicher', 'unsicher'];
    const band = (w, lim) => w <= lim[0] ? 0 : w <= lim[1] ? 1 : 2;

    // One day -> { level, word, ens, det, rows } or null. The ensembles decide (their spread grows with the lead time
    // by itself); main runs far apart lower the result by one step (the second check). The ensembles are combined by
    // averaging their quantiles, so each counts once however many runs it has. Parts fetched more than 3 h before
    // `minAt` (ms, the forecast's time) are left out: a fresh forecast is never rated with yesterday's runs.
    // `shown` (optional, the day as the app shows it: { tmax, mm }) is checked against the ensembles too: a headline of
    // 32 mm on a day when 14 % of the runs bring rain is itself unsure (e.outlier = 'rain'). Not for the temperature: the
    // ensembles are coarse (25 km) and run cooler on the coast than the fine models shown, that would be no real outlier.
    function confidence(sure, date, idx, minAt, shown) {
        if (!sure) return null;
        const part = p => p && p.at >= (minAt || 0) - 3 * 3600e3 && p.days && p.days[date] ? p.days[date] : {};
        const E = part(sure.ens), Dd = part(sure.det), X = part(sure.extra);
        const rows = MODELS.map(m => {
            let d = (m.id && Dd[m.id]) || (m.extra && X[m.extra]);
            const e = m.ens && E[m.ens];
            if (!d || d.tmax == null) d = null;
            if (!d && !e) return null;
            // Google has no main run: its row shows the middle of its 64 runs. AEMET and meteoblue bring their own chance
            // of rain; AEMET's amounts only reach about 3 days (mm null after that)
            return { name: m.name, sub: m.sub, tmax: d ? d.tmax : e.t50, mm: d ? (d.mm == null ? null : d.mm) : e.m50,
                pw: e ? e.pw : d && d.pw != null ? d.pw : null, median: !d, own: !!m.extra };
        }).filter(Boolean);
        const es = Object.values(E);
        let ens = null, det = null;
        if (es.length >= SURE.minEns) {
            const avg = k => es.reduce((s, x) => s + x[k], 0) / es.length;
            const e = { n: es.length, runs: es.reduce((s, x) => s + x.n, 0), t10: avg('t10'), t90: avg('t90'), pw: avg('pw'),
                m10: avg('m10'), m50: avg('m50'), m90: avg('m90') };
            const p = e.pw * 100;
            const lr = p <= SURE.rain[0][0] || p >= SURE.rain[0][1] ? 0 : p <= SURE.rain[1][0] || p >= SURE.rain[1][1] ? 1 : 2;
            const la = e.pw >= 0.5 && e.m90 - e.m10 > Math.max(SURE.amount, e.m50) ? 1 : 0;
            e.level = Math.max(band(e.t90 - e.t10, SURE.temp), lr, la);
            // the shown day against the runs: rain shown that few runs bring (under 35 %), or dry shown when most do (over 65 %)
            if (shown && shown.mm != null && (shown.mm >= SURE.wetMM ? p < SURE.rain[1][0] : p > SURE.rain[1][1])) { e.outlier = 'rain'; e.level = 2; }
            ens = e;
        }
        // the second check: every row (main runs, Google's middle, AEMET, meteoblue) as one model each
        const dr = rows.filter(r => r.mm != null);   // rain: rows with an amount; temperature: all rows
        if (dr.length >= SURE.minDet) {
            const tx = rows.map(r => r.tmax), mms = dr.map(r => r.mm), n = dr.length;
            const wet = dr.filter(r => r.mm >= SURE.wetMM).length, share = Math.max(wet, n - wet) / n;
            const d = { n, tLo: Math.min(...tx), tHi: Math.max(...tx), wet, mmLo: Math.min(...mms), mmHi: Math.max(...mms) };
            d.level = Math.max(band(d.tHi - d.tLo, SURE.temp), share === 1 ? 0 : share >= SURE.agree ? 1 : 2);
            if (!ens && idx >= SURE.fromDay) d.level = Math.max(d.level, 1);
            det = d;
        }
        if (!ens && !det) return null;
        const level = ens ? Math.max(ens.level, det ? det.level - 1 : 0) : det.level;
        return { level, word: SURE_WORD[level], ens, det, rows };
    }

    // the browser's position, rounded to about 1 km
    function locate(opts) {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) { reject({ code: -1 }); return; }
            navigator.geolocation.getCurrentPosition(
                p => resolve({ lat: r2(p.coords.latitude), lon: r2(p.coords.longitude) }), reject,
                Object.assign({ enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 }, opts || {}));
        });
    }

    window.WetterDaten = {
        PLACES, ICONS, words, cap, iconName, icon, uiIcon, fmt, fetchForecast, placeName, searchPlaces, locate,
        store, cache, build, now, dayCode, hourCode, rainWord, summary, tempColor, r2,
        MODELS, SURE, fetchSure, sureCache, confidence,
    };
})();
