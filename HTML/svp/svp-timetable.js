/* Shared timetable helpers - the week on a real time axis.
   Used by stundenplan.html (staff view) and meinplan.html (students' view),
   together with svp-timetable.css. Pure functions only: no DOM, no page state.

   No fixed period rows: the school runs two different timegrids at once
   (FOS starts 08:00, the Oberschule classes 9a/9b sit at 11:35/13:20),
   so lessons are placed on a real time axis by minute. */
(function (root) {
    'use strict';

    /* Feste Kartenhoehe statt Fenster-Anpassung (Doc, 01.09.2026: "mach sie
       immer so hoch"). Vorher rechnete die Funktion avail/span, die Karten
       waren also je nach Fenstergroesse und Laenge des Schultags verschieden
       hoch - mal las man die Uhrzeit, mal war sie abgeschnitten.
       1.6 px/min heisst: eine 45-min-Stunde ist 72 px hoch, immer. Passt der
       Tag nicht ins Fenster, scrollt der Plan - das ist der Preis dafuer,
       dass eine Karte ueberall gleich aussieht. */
    const PX_PER_MIN = 1.6;

    const toMin = t => Math.floor(t / 100) * 60 + (t % 100);
    const hhmm = t => String(t).padStart(4, '0').replace(/(\d{2})(\d{2})/, '$1:$2');
    const parseYmd = d => new Date(+String(d).slice(0, 4), +String(d).slice(4, 6) - 1, +String(d).slice(6, 8));

    /* All-day entries (Einführungswoche etc., e.g. 00:00-23:59) would stretch
       the axis to 24h and drown the real lessons - they become banners. */
    const isBanner = l => toMin(l.endTime) - toMin(l.startTime) > 600;

    const HUES = ['--cyan', '--violet', '--teal', '--pink', '--phi', '--lambda'];
    /* Doc's own subjects are pinned instead of hashed - he reads his week by colour, and
       the hash had put Inf on pink. First match wins, so the Grundkurse (GKInf, GKInf 1,
       GKInf2 - Untis spells them with and without the space) are green before plain Inf
       can take orange. The pinned hues leave the hash pool, so no other subject can wear
       them and imitate his lessons. */
    const SUBJECT_HUE = [
        [/^GK\s?Inf/i, '--phi'],       // Informatik-Grundkurse: gruen
        [/^Inf$/i, '--lambda'],        // Informatik: orange
        [/^Mat$/i, '--cyan'],          // Mathe: blau
    ];
    const PINNED = SUBJECT_HUE.map(r => r[1]);
    const HASH_HUES = HUES.filter(h => !PINNED.includes(h));

    /* Stable colour per subject, so a subject keeps its hue across weeks.
       `own` = the lesson is Doc's - only then the pinned colours apply. */
    function hueOf(subject, own) {
        if (!subject) return HASH_HUES[0];
        if (own) for (const [re, hue] of SUBJECT_HUE) if (re.test(subject)) return hue;
        let h = 0;
        for (const c of subject) h = (h * 31 + c.charCodeAt(0)) >>> 0;
        return HASH_HUES[h % HASH_HUES.length];
    }

    /* Jahrgang out of the IBB class code: "<Zweig><Eintrittsjahr>-<Gruppe>" in the
       upper school (BGY26-1 = entered 2026), plain "9a"/"10b" at the Oberschule.
       BGY/FOS/FOG/FOW all start in year 11, so the grade is 11 + the school years
       since entry, counted from the school year the lesson itself falls in. */
    function jahrgangOf(l) {
        const ymd = String(l.date || '');
        const y = +ymd.slice(0, 4), m = +ymd.slice(4, 6);
        const syStart = m >= 8 ? y : y - 1;          // a school year starts in August
        const out = [];
        for (const c of (l.classes || [])) {
            let g = null;
            const os = c.match(/^(\d{1,2})\s*[a-zA-Z]?$/);      // Oberschule: 9a, 10b
            if (os) g = +os[1];
            else {
                const up = c.match(/^[^\d]+(\d{2})/);            // BGY26-1, FOS25-2
                if (up) g = 11 + (syStart - (2000 + +up[1]));
            }
            if (g >= 5 && g <= 13 && !out.includes(g)) out.push(g);
        }
        return out.sort((a, b) => a - b).join('/');
    }

    function overlaps(a, b) {
        return toMin(a.startTime) < toMin(b.endTime) && toMin(b.startTime) < toMin(a.endTime);
    }

    /* Untis sends every 45-min period as a lesson of its own, so a double period stood
       on the grid as two tiles (Doc, 29.10.2026: "Wieso sind die Stunden splitted?").
       Back-to-back periods of one unit - same day, subject, classes, teachers, rooms and
       status, the next one starting the minute the last one ends - become one entry that
       spans them all. A real break (15 min in Doc's plan) keeps two tiles apart.
       `parts` holds the original periods: Klassenbuch marks and plan indices stay per period. */
    function mergeRuns(lessons) {
        const unit = l => [l.date, l.subject, (l.classes || []).join(','), (l.teachers || []).join(','),
            (l.rooms || []).join(','), l.code || '', !!l.moved, !!l.ghost].join('#');
        const sorted = [...lessons].sort((a, b) => a.date - b.date || toMin(a.startTime) - toMin(b.startTime));
        const runs = new Map();     // unit -> its latest run, still open for a next period
        const out = [];
        for (const l of sorted) {
            const k = unit(l), run = runs.get(k);
            if (run && toMin(run.endTime) === toMin(l.startTime)) {
                run.endTime = l.endTime;
                run.parts.push(l);
                continue;
            }
            const m = { ...l, parts: [l] };
            runs.set(k, m);
            out.push(m);
        }
        return out;
    }

    const holds = (a, b) => toMin(a.startTime) <= toMin(b.startTime) && toMin(b.endTime) <= toMin(a.endTime);

    // Side-by-side placement for overlapping lessons within one day.
    function layoutColumns(items) {
        /* An own appointment that holds others (the IA block with the coaching slots in it) lies
           behind them at full width instead of taking a column - side by side a 15-min slot was
           100 px wide and lost its name (Doc, 02.11.2026). Only when nothing but appointments
           overlap it, so it never hides under a lesson. */
        const back = items.filter(it => it.l.termin
            && items.some(o => o !== it && o.l.termin && holds(it.l, o.l))
            && items.every(o => o === it || o.l.termin || !overlaps(o.l, it.l)));
        for (const it of back) { it.back = true; it.col = 0; it.of = 1; }
        const sorted = items.filter(it => !it.back).sort((x, y) => toMin(x.l.startTime) - toMin(y.l.startTime));
        const cols = [];
        for (const it of sorted) {
            let c = cols.findIndex(col => col.every(o => !overlaps(o.l, it.l)));
            if (c < 0) { cols.push([]); c = cols.length - 1; }
            cols[c].push(it);
            it.col = c;
        }
        // Width is decided per overlap group, not per day, so a single clash
        // does not shrink every other lesson of that day.
        for (const it of sorted) {
            const group = sorted.filter(o => overlaps(o.l, it.l) || o === it);
            it.of = Math.max(...group.map(o => o.col)) + 1;
            it.over = back.some(o => overlaps(o.l, it.l));
        }
        return back.concat(sorted);     // backdrops first, so the slots paint over them
    }

    // One appointment per person and day - the "war da" tick survives a move to another time.
    const terminKey = t => [t.date, t.title || '', t.who || ''].join('|');

    /* One own appointment (Coaching etc.) as a tile, placed like a lesson by layoutColumns.
       { date, startTime, endTime, title, who, klasse, slot, da } - stundenplan.html has the full name in who;
       the public meinplan.html gets no name at all, a person's appointment comes as slot: true
       (tools/webuntis.js publishPlan, Doc, 01.12.2026) and keeps the look of a slot. Look: .tt-termin.
       The title is a pill; where the page keeps "war da" ticks (da true/false, stundenplan.html)
       it is a button, φ-filled once ticked (Doc, 02.11.2026). */
    function terminTile(it, y, scale) {
        const t = it.l, a = toMin(t.startTime), b = toMin(t.endTime);
        const person = !!(t.who || t.slot);    // a person's slot, named or anonymous - not a block (IA)
        const el = document.createElement('div');
        el.className = 'tt-lesson tt-termin' + (person ? '' : ' tt-block') + (it.back ? ' back' : '');
        el.style.top = y(a) + 'px';
        el.style.height = Math.max(16, (b - a) * scale - 3) + 'px';
        /* a slot on a backdrop keeps clear of its edges, left and right (Doc, 02.11.2026: "rechts mehr
           Luft"), and every person's slot is that narrow, on a backdrop or not ("außerhalb auch so schmal") */
        const inset = it.over || person ? 10 : 0;
        el.style.left = 'calc(' + (it.col * 100 / it.of) + '% + ' + (3 + inset) + 'px)';
        el.style.width = 'calc(' + (100 / it.of) + '% - ' + (6 + 2 * inset) + 'px)';
        const part = (cls, text, tag) => {
            const s = document.createElement(tag || 'span');
            s.className = cls;
            s.textContent = text;
            el.appendChild(s);
            return s;
        };
        // a block (IA) says when it ends too - a person's slot is always 15 min and short of room (Doc, 02.11.2026)
        part('tt-termin-time', hhmm(t.startTime) + (person ? '' : '–' + hhmm(t.endTime)));
        const who =part('tt-termin-who', person ? '' : t.title || 'Termin');
        if (t.who) {
            // first name and surname apart: short of room the first name gives way, the surname stays
            const cut = t.who.trim().lastIndexOf(' ');
            const name = (cls, text) => {
                const s = document.createElement('span');
                s.className = cls;
                s.textContent = text;
                who.appendChild(s);
            };
            who.classList.add('tt-name');
            if (cut > 0) name('tt-fn', t.who.trim().slice(0, cut));
            name('tt-ln', t.who.trim().slice(cut + 1));
            /* the coachee's class right behind the surname, small and quiet: "24", "25", "26", or "?"
               when it is not sure (Doc, 03.12.2026: "ob 24, 25 oder 26 ... ist Fragezeichen").
               klasse comes with the full name from the local termine.json only - meinplan never gets it. */
            if (t.klasse) name('tt-kl', String(t.klasse).replace(/^BGY(\d+).*$/, '$1'));
        }
        if (person && t.title) {
            const tick = typeof t.da === 'boolean';
            const pill = part('tt-termin-what', t.title, tick ? 'button' : 'span');
            if (tick) {
                pill.type = 'button';
                pill.classList.add('tt-termin-da');
                pill.classList.toggle('da', t.da);
                pill.dataset.key = terminKey(t);
                pill.setAttribute('aria-pressed', String(t.da));
                pill.title = t.da ? 'war da' : 'war da? anklicken';
            }
        }
        el.title = [t.title, t.who, t.klasse || t.info, hhmm(t.startTime) + '–' + hhmm(t.endTime)].filter(Boolean).join(' · ');
        return el;
    }

    /* Day heads that stop below the page's sticky head (Doc, 08.12.2026; CSS in
       svp-timetable.css). The one DOM helper in here, shared by both pages:
       .tt-fits while the week fits its card (the sideways scroll box goes, so
       the heads can stick to the window), .tt-stuck while the head row is
       stuck (the corner above the time axis then gets its ground). Follows
       every re-render of the grid and every change of its width. */
    function stickHeads(grid) {
        const wrap = grid.parentElement;
        const stuck = function () {
            const head = grid.querySelector('.tt-head');
            wrap.classList.toggle('tt-stuck',
                !!head && head.getBoundingClientRect().top - grid.getBoundingClientRect().top > 0.5);
        };
        const fit = function () {
            wrap.classList.toggle('tt-fits', grid.scrollWidth <= grid.clientWidth + 1);
            stuck();
        };
        let frame = 0;
        const later = function () {          // at most once per frame, for scroll and re-render alike
            if (!frame) frame = requestAnimationFrame(function () { frame = 0; fit(); });
        };
        window.addEventListener('scroll', later, { passive: true });
        if (window.ResizeObserver) new ResizeObserver(fit).observe(grid);
        if (window.MutationObserver) new MutationObserver(later).observe(grid, { childList: true });
        fit();
    }

    root.SvpTimetable = {
        PX_PER_MIN, toMin, hhmm, parseYmd, isBanner,
        HUES, SUBJECT_HUE, hueOf, jahrgangOf, overlaps, mergeRuns, layoutColumns, terminKey, terminTile,
        stickHeads,
    };
})(window);
