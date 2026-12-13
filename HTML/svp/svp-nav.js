// Shared quick-nav for all svp pages: pill shortcuts (badge design) injected
// at the top of the page header. Include on every page with
// <script src="svp-nav.js"></script> (root) or "../svp-nav.js" (subdirs) —
// the svp root is derived from this script's own src, so links always resolve.
(function () {
    const script = document.currentScript;
    if (!script || !script.src) return;
    const base = script.src.replace(/svp-nav\.js.*$/, '');

    /* The full timetable reads plandaten/, and that folder is deliberately not
       in the repo - on docalvers.de it simply is not there. The pill therefore
       leads to the published view (meinplan.html) online and to the whole
       school's plan on Docs own machine (Doc, 01.09.2026). */
    const LOCAL = location.protocol === 'file:' ||
        /^(localhost|127\.0\.0\.1|\[::1\]|.+\.local)$/i.test(location.hostname);
    const PLAN_HREF = LOCAL ? 'stundenplan.html' : 'meinplan.html';
    const PLAN_TITLE = LOCAL
        ? 'Stundenplan der ganzen Schule (Konflikte, Optimierer)'
        : 'Mein Stundenplan - die veröffentlichte Wochenansicht';

    // [href relative to svp root, short label (pill row), badge color class,
    //  spelled-out label for the edit panel]
    // All pills grey since 02.09.2026 (Doc): the colour-coded row read as too
    // busy - the badge class column stays, so a colour can come back per entry.
    const LINKS = [
        ['index.html', 'Home', 'b-grey', 'Startseite'],
        ['mathe/mathe5.html', 'MA 5', 'b-grey', 'Mathematik Klasse 5'],
        ['mathe/mathe6.html', 'MA OS 6', 'b-grey', 'Mathematik Klasse 6 (Oberschule)'],
        ['mathe/mathe7.html', 'MA OS 7', 'b-grey', 'Mathematik Klasse 7 (Oberschule, Realschulbildungsgang)'],
        ['mathe/mathe8.html', 'MA OS 8', 'b-grey', 'Mathematik Klasse 8 (Oberschule, Realschulbildungsgang)'],
        ['mathe/mathe9.html', 'MA OS 9', 'b-grey', 'Mathematik Klasse 9 (Oberschule, Realschulbildungsgang)'],
        ['mathe/mathe10.html', 'MA OS 10', 'b-grey', 'Mathematik Klasse 10 (Oberschule, Realschulbildungsgang)'],
        ['mathe/mathegy5.html', 'MA GY 5', 'b-grey', 'Mathematik Klasse 5 (Gymnasium)'],
        ['mathe/mathegy6.html', 'MA GY 6', 'b-grey', 'Mathematik Klasse 6 (Gymnasium)'],
        ['mathe/mathegy7.html', 'MA GY 7', 'b-grey', 'Mathematik Klasse 7 (Gymnasium)'],
        ['mathe/mathegy8.html', 'MA GY 8', 'b-grey', 'Mathematik Klasse 8 (Gymnasium)'],
        ['mathe/mathegy9.html', 'MA 9', 'b-grey', 'Mathematik Klasse 9 (Gymnasium)'],
        ['mathe/mathegy10.html', 'MA 10', 'b-grey', 'Mathematik Klasse 10 (Gymnasium)'],
        ['mathe/mathegy11.html', 'MA GY 11', 'b-grey', 'Mathematik Jahrgangsstufe 11, Grundkurs (Gymnasium)'],
        ['mathe/mathegy12.html', 'MA GY 12', 'b-grey', 'Mathematik Jahrgangsstufe 12, Grundkurs (Gymnasium)'],
        ['mathe/mathegy11lk.html', 'MA GY 11 LK', 'b-grey', 'Mathematik Jahrgangsstufe 11, Leistungskurs (Gymnasium)'],
        ['mathe/mathegy12lk.html', 'MA GY 12 LK', 'b-grey', 'Mathematik Jahrgangsstufe 12, Leistungskurs (Gymnasium)'],
        /* Trainings (BLF, Abitur, Vergleichsarbeit) carry b-train, not b-grey: in every menu they stand out in the colour of
           the featured cards on svp/index.html (Doc, 11.11.2026: "entrys andere Farbe") - svp-nav.css / svp-badges.css */
        ['mathe/blf.html', 'BLF MA', 'b-train', 'Training BLF Mathematik (Gymnasium)'],
        ['mathe/mathe11.html', 'MA 11', 'b-grey', 'Mathematik Klasse 11 (BGY)'],
        ['mathe/mathe12.html', 'MA 12', 'b-grey', 'Mathematik Klasse 12 (BGY)'],
        ['mathe/mathe13.html', 'MA 13', 'b-grey', 'Mathematik Klasse 13 (BGY)'],
        ['mathe/abitur.html', 'Abi MA', 'b-train', 'Training Abitur Mathematik (BGY)'],
        ['mathe/vergleichsarbeit.html', 'VA MA 11', 'b-train', 'Training Vergleichsarbeit Mathematik Klasse 11 (BGY)'],
        ['physik/phygy10.html', 'PH 10', 'b-grey', 'Physik Klasse 10 (Gymnasium)'],
        /* wr/wr11.html (W/R 11) is parked, not linked - see the note in svp/index.html (27.09.2026) */
        ['informatik/informatik9.html', 'INF 9', 'b-grey', 'Informatik Klasse 9'],
        ['informatik/inf11.html', 'INF 11', 'b-grey', 'Informatik Klasse 11 (BGY)'],
        ['informatik/inf12.html', 'INF 12', 'b-grey', 'Informatik Klasse 12 (BGY)'],
        ['informatik/inf13.html', 'INF 13', 'b-grey', 'Informatik Klasse 13 (BGY)'],
        ['informatik/informatik11.html', 'IS 11', 'b-grey', 'Informatiksysteme Klasse 11 (BGY)'],
        ['informatik/informatik12.html', 'IS 12', 'b-grey', 'Informatiksysteme Klasse 12 (BGY)'],
        ['informatik/informatik13.html', 'IS 13', 'b-grey', 'Informatiksysteme Klasse 13 (BGY)'],
        /* FO, nicht FOS: die Lerngruppen heissen FOS25-1, FOG25-2 usw. - im
           Menue stand die Schulform genauso, das war verwechselbar (Doc, 02.09.2026). */
        ['informatik/fos11.html', 'FO 11', 'b-grey', 'Informatik Fachoberschule Klasse 11 (FO)'],
        ['informatik/fos12.html', 'FO 12', 'b-grey', 'Informatik Fachoberschule Klasse 12 (FO)'],
        ['mathe/mathefos11.html', 'FO MA 11', 'b-grey', 'Mathematik Fachoberschule Klasse 11 (FO)'],
        ['mathe/mathefos12.html', 'FO MA 12', 'b-grey', 'Mathematik Fachoberschule Klasse 12 (FO)'],
        ['mathe/uebung.html', 'Üben', 'b-grey', 'Übung macht den Meister'],
        /* Doc, 09.10.2026: the filler detector (HTML/aehm.html), in MRA (first until 10.10., now after Meldungen), never a card */
        ['../aehm.html', 'Ähm-Detektor', 'b-grey', 'Ähm-Detektor - blitzt bei jedem Äh'],
        ['notes.html', 'Notizen', 'b-grey', 'Notizen'],
        /* Doc, 24.09.2026: the run of every lesson of the week, across all plans -
           read on the phone during the lesson, not in the plan page. */
        ['fahrplan.html', 'Fahrplan', 'b-grey', 'Fahrplan der Woche'],
        /* Doc, 28.10.2026: the school's make-up exam dates from Teams as an SVP page, in MRA after
           Fahrplan - login only (LOGIN_ONLY), like Schuljahr */
        /* Doc, 09.11.2026: "die Nachschreibetermine für die einzelnen Schulen getrennt" - one page, the
           query picks the school, both in the sub-menu MRA > Nachschreiben (BGY / FO) */
        /* Doc, 02.12.2026: "wer wann wo nachschreiben muss", all of his courses, green = written, red = not yet -
           first in MRA > Nachschreiben; the two school lists beside it are named "Termine BGY / FO" since then.
           The names come only from Doc's Mac (serve.py /__nachschreiber/), so on docalvers.de the page just says so. */
        ['nachschreiber.html', 'Meine Nachschreiber', 'b-grey', 'Meine Nachschreiber - wer wann wo nachschreibt'],
        ['nachschreiben.html', 'Termine BGY', 'b-grey', 'Nachschreibetermine BGY - Termine und Aufsicht'],
        ['nachschreiben.html?s=fo', 'Termine FO', 'b-grey', 'Nachschreibetermine FO - Termine der Fachoberschule'],
        /* Doc, 29.10.2026: the school's plans of all Klassenarbeiten and Klausuren (Excel + Word per year group
           in Teams) as one SVP page with the rule of BGySO § 17 (4), in MRA after Nachschreiben - login only */
        ['klassenarbeiten.html', 'Klassenarbeiten', 'b-grey', 'Klassenarbeiten BGY - alle Jahrgänge, Regel § 17 BGySO'],
        /* Doc, 28.10.2026: the school's staff directory (Excel on the SharePoint site "Personal") as an SVP
           page, in MRA after Nachschreiben - login only (LOGIN_ONLY), like Schuljahr */
        ['telefonliste.html', 'Telefonliste', 'b-grey', 'Telefonliste IBB - Durchwahl, Raum, Schule, E-Mail'],
        /* Doc, 10.10.2026: the reports of "Fehler melden" from the textbooks, in MRA, with the number of open ones */
        ['../buch/meldungen.html', 'Meldungen', 'b-grey', 'Fehler-Meldungen aus den Büchern'],
        /* Doc, 05.10.2026: the school's year plan from Teams, sorted and corrected - login only (LOGIN_ONLY) */
        ['schuljahr.html', 'Schuljahr', 'b-grey', 'Schuljahresablauf BGY - Termine der Schule'],
        ['konzepte.html', 'Konzepte', 'b-grey', 'Konzepte'],
        ['operatoren.html', 'Operatoren', 'b-grey', 'Operatoren'],
        /* Doc, 12.09.2026: "Notenschluessel" with a sub-menu BGY / OS GY - one
           page, the query picks the scale (see punktetabelle.html). Named
           "Notenspiegel" like both sheets (Doc, same day: "oh und notenspiegel"). */
        ['punktetabelle.html', 'BGY', 'b-grey', 'Notenspiegel BGY - Klasse 11 und 12/13'],
        ['punktetabelle.html?s=osgy', 'OS GY', 'b-grey', 'Notenspiegel Oberschule und Gymnasium'],
        /* Doc, 22.09.2026: die Schuluebersicht "Bewertungen" (Leistungsnachweise
           und Notenberechnung) gehoert neben die beiden Notenspiegel. Named
           "Notenvergabe BGY" (Doc, 29.09.2026), the file keeps its name. */
        ['bewertungen.html', 'Notenvergabe BGY', 'b-grey',
         'Notenvergabe BGY - Leistungsnachweise und Notenberechnung'],
        /* Doc, 29.09.2026: the same for the FOS, below the BGY one */
        ['notenvergabe-fos.html', 'Notenvergabe FOS', 'b-grey',
         'Notenvergabe FOS - Leistungsnachweise und Notenberechnung'],
        ['notenvergabe-osgy.html', 'Notenvergabe OS GY', 'b-grey',
         'Notenvergabe Oberschule und Gymnasium - Beschlüsse zur Notengebung'],
        ['bewertungsmatrix.html', 'Bewertungsmatrix', 'b-grey',
         'Bewertungsmatrix Vortrag - Coach- und Publikumsbogen'],
        /* the live poll, host screen - same target as the bar icon on the SVP start page
           (Doc, 18.09.2026: "wie komme ich zu den votes? … hier als vorletztes") */
        ['../vote.html?host', 'Umfragen', 'b-grey', 'Umfragen - Live-Abstimmung 1 … 10'],
        /* Vorfuehrklasse for the Leistungstest demo (Doc, 10.09.2026) */
        ['genii.html', 'Demo GENII', 'b-grey', 'Vorführklasse GENII - Leistungstest und Sicherheitsarchitektur'],
        /* the lab lives one level up, in HTML/ - base + href resolves the '..' */
        ['../fokus.html', 'Timer', 'b-grey', 'Fokus-Timer - stiller Countdown mit Musik'],
        [PLAN_HREF, 'Stundenplan', 'b-grey', PLAN_TITLE],
    ];

    /* Pages whose content only Doc's account may read (Supabase, RLS on his uid): logged out
       they leave the nav altogether - pill, menu entry, gear panel and link card - so the
       class never meets a page that only asks for a password. */
    const LOGIN_ONLY = new Set(['schuljahr.html', 'nachschreiber.html', 'nachschreiben.html', 'nachschreiben.html?s=fo', 'klassenarbeiten.html', 'telefonliste.html']);
    if (!hasSession()) {
        for (let i = LINKS.length - 1; i >= 0; i--) if (LOGIN_ONLY.has(LINKS[i][0])) LINKS.splice(i, 1);
    }

    /* The settings panel wears the Stundenplan's subject colours (Doc,
       03.09.2026: "die Farben aus den SP") - the nav row itself stays grey
       (02.09.). Pinned as in stundenplan.html: Mat = blue, Inf = orange,
       GKInf = green. INF 12/13 are the Grundkurse, INF 11 / FO / OS 9 run as
       plain "Inf". Pages without a Stundenplan subject stay grey - that includes
       "Ueben", which is a tool and not a plan (Doc, 08.09.2026). */
    const SP_HUE = {
        'mathe/mathe5.html': 'b-cyan',
        'mathe/mathe6.html': 'b-cyan',
        'mathe/mathe7.html': 'b-cyan',
        'mathe/mathe8.html': 'b-cyan',
        'mathe/mathe9.html': 'b-cyan',
        'mathe/mathe10.html': 'b-cyan',
        'mathe/mathegy5.html': 'b-cyan',
        'mathe/mathegy6.html': 'b-cyan',
        'mathe/mathegy7.html': 'b-cyan',
        'mathe/mathegy8.html': 'b-cyan',
        'mathe/mathegy9.html': 'b-cyan',
        'mathe/mathegy10.html': 'b-cyan',
        'mathe/mathegy11.html': 'b-cyan',
        'mathe/mathegy12.html': 'b-cyan',
        'mathe/mathegy11lk.html': 'b-cyan',
        'mathe/mathegy12lk.html': 'b-cyan',
        'mathe/mathe11.html': 'b-cyan',
        'mathe/mathe12.html': 'b-cyan',
        'mathe/mathe13.html': 'b-cyan',
        'informatik/informatik9.html': 'b-orange',
        'informatik/inf11.html': 'b-orange',
        'informatik/inf12.html': 'b-green',
        'informatik/inf13.html': 'b-green',
        'informatik/fos11.html': 'b-orange',
        'informatik/fos12.html': 'b-orange',
        'mathe/mathefos11.html': 'b-cyan',
        'mathe/mathefos12.html': 'b-cyan',
    };

    // These open in a new tab so the current plan stays put.
    // The Stundenplan no longer does (Doc, 10.09.2026: "auf click SP unter dem
    // Header wie alles sonst") - it opens in place, below this nav band.
    const NEW_TAB = new Set(['../aehm.html', 'notes.html', 'fahrplan.html', '../buch/meldungen.html', 'schuljahr.html', 'konzepte.html', 'operatoren.html',
        'punktetabelle.html', 'punktetabelle.html?s=osgy', 'bewertungen.html', 'notenvergabe-fos.html',
        'notenvergabe-osgy.html', '../fokus.html', 'nachschreiber.html', 'nachschreiben.html', 'nachschreiben.html?s=fo', 'klassenarbeiten.html', 'telefonliste.html']);

    // The pill row only carries Home, Notizen and one dropdown per Schulart —
    // everything else lives inside those. [pill label, [[caption|null, hrefs]],
    // column?] — a caption groups a subject inside the panel.
    const DROPS = [
        ['Oberschule', [
            ['Mathematik', ['mathe/mathe5.html', 'mathe/mathe6.html', 'mathe/mathe7.html', 'mathe/mathe8.html', 'mathe/mathe9.html', 'mathe/mathe10.html']],
            ['Informatik', ['informatik/informatik9.html']]
        ]],
        ['Gymnasium', [
            ['Mathematik', ['mathe/mathegy5.html', 'mathe/mathegy6.html', 'mathe/mathegy7.html', 'mathe/mathegy8.html', 'mathe/mathegy9.html', 'mathe/mathegy10.html', 'mathe/mathegy11.html', 'mathe/mathegy12.html', 'mathe/mathegy11lk.html', 'mathe/mathegy12lk.html', 'mathe/blf.html']],
            ['Physik', ['physik/phygy10.html']]
        ]],
        /* Doc, 09.09.2026: "nimm BGY und FO raus" - die Kuerzel hinter den
           Schulformen sind aus den Navi-Knoepfen raus; die Pillen im Menue
           (MA 11, FO 12 ...) tragen sie weiter. */
        ['Berufliches Gymnasium', [
            ['Mathematik', ['mathe/mathe11.html', 'mathe/mathe12.html', 'mathe/mathe13.html',
                            'mathe/vergleichsarbeit.html', 'mathe/abitur.html']],
            ['Informatik', ['informatik/inf11.html', 'informatik/inf12.html', 'informatik/inf13.html']],
            ['Informatiksysteme', ['informatik/informatik11.html', 'informatik/informatik12.html',
                                   'informatik/informatik13.html']]
        ]],
        ['Fachoberschule', [
            ['Mathematik', ['mathe/mathefos11.html', 'mathe/mathefos12.html']],
            ['Informatik', ['informatik/fos11.html', 'informatik/fos12.html']]
        ]],
        /* "Mehr" is not a Schulart — it stays at the far right, next to the gear */
        /* Stundenplan is deliberately NOT in here — Doc wants it as its own
           pill at the right end of the row, one click instead of two. */
        ['Mehr', [
            /* Doc, 09.09.2026: "BM ganz unten" - die Bewertungsmatrix schliesst
               das Menue ab, hinter dem Timer. */
            /* An entry is an href or a sub-menu { sub: label, hrefs: [...] }.
               The grade sub-menu is just "Noten" (Doc, 29.09.2026). */
            /* Doc, 05.10.2026: Doc's own tools fold into one sub-menu "MRA" (Michael R. Alvers) at the
               top, so the menu gets shorter - the demo class used to close the menu below a divider. */
            /* Doc, 10.10.2026: "mach MRA nur sichtbar, wenn ich eingeloggt bin" - login: the sub-menu alone goes
               (not LOGIN_ONLY: the pages and their cards stay as they were); "mach Meld. als ersten eintrag" */
            /* a sub-menu may hold another one: MRA > Nachschreiben > BGY / FO (Doc, 09.11.2026), since 02.12.2026 with
               "Meine Nachschreiber" first */
            [null, [{ sub: 'MRA', login: true, hrefs: ['../buch/meldungen.html', '../aehm.html', 'notes.html', 'fahrplan.html',
                                                          { sub: 'Nachschreiben', hrefs: ['nachschreiber.html', 'nachschreiben.html', 'nachschreiben.html?s=fo'] },
                                                          'klassenarbeiten.html', 'telefonliste.html', '../vote.html?host', 'genii.html'] },
                    'schuljahr.html', 'mathe/uebung.html', 'konzepte.html', 'operatoren.html',
                    { sub: 'Noten', hrefs: ['punktetabelle.html', 'punktetabelle.html?s=osgy',
                                                  'bewertungen.html', 'notenvergabe-fos.html',
                                                  'notenvergabe-osgy.html'] },
                    '../fokus.html', 'bewertungsmatrix.html']]
        ], true, true]
    ];

    // every href that moved into a dropdown leaves the plain row
    const IN_DROP = new Set();
    function inDrop(h) { if (typeof h === 'string') IN_DROP.add(h); else h.hrefs.forEach(inDrop); }
    DROPS.forEach(([, rows]) => rows.forEach(([, hrefs]) => hrefs.forEach(inDrop)));

    // '/svp/' and '/svp/index.html' are the same page.
    function norm(path) { return path.replace(/index\.html$/, ''); }

    /* Two entries can share one page and differ only in the query
       (punktetabelle.html and ?s=osgy): the one whose query matches is the
       current page; a plain link stands for its page whenever no sibling
       claims the query - so mathe11.html?kw=3 still marks MA 11. */
    const HERE = norm(location.pathname);
    const CLAIMED = LINKS.some(function ([h]) {
        const u = new URL(base + h);
        return u.search && norm(u.pathname) === HERE && u.search === location.search;
    });
    function isHere(a) {
        if (norm(a.pathname) !== HERE) return false;
        return CLAIMED ? a.search === location.search : !a.search;
    }

    // Pill visibility, keyed by href (stable across label changes). localStorage
    // is the offline copy and the only store when nobody is logged in; with an
    // svp session the same list lives in Supabase (table svp_prefs, one row per
    // account), so the choice follows Doc from machine to machine (Doc,
    // 08.09.2026). The DB wins as soon as it answers - see pullPrefs below.
    const STORE_KEY = 'svp-nav-hidden';
    let hidden;
    try { hidden = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]')); }
    catch (e) { hidden = new Set(); }
    // Start and the Stundenplan are always visible and not toggleable (Doc, 26.08.2026:
    // Stundenplan out of the panel); deleting cleans up old stored state.
    const ALWAYS_ON = ['index.html', PLAN_HREF];
    for (const h of ALWAYS_ON) hidden.delete(h);
    /* Rows of the gear panel, filled while it is built - a list arriving from
       the DB has to tick the boxes afterwards. */
    const epRows = [];
    function saveLocal() {
        try { localStorage.setItem(STORE_KEY, JSON.stringify([...hidden])); } catch (e) { }
    }
    function saveHidden() {
        saveLocal();
        pushPrefs();
    }

    const header = document.querySelector('header.page-head') || document.body;
    const nav = document.createElement('nav');
    nav.className = 'quick-nav';

    /* Four groups: Home, the Schularten, Stundenplan, the tools. Each of the
       last three carries margin-left:auto, so flex splits the free space into
       three equal gaps — which makes every block sit centred between its two
       neighbours, exactly what was asked for. */
    const navLeft = document.createElement('div');
    navLeft.className = 'nav-group nav-left';
    const navSchul = document.createElement('div');
    navSchul.className = 'nav-group nav-schul';
    const navMid = document.createElement('div');
    navMid.className = 'nav-group nav-mid';
    /* "Mehr" and the tools are two groups on purpose: the tools then wrap to a
       second row as one block when the first row runs out of space. They sit
       6px apart, so on a wide row it reads as one. (The gear moved to the
       Schularten group on 21.09.2026, so the block now starts at the
       megaphone.) */
    const navMore = document.createElement('div');
    navMore.className = 'nav-group nav-more';
    const navRight = document.createElement('div');
    navRight.className = 'nav-group nav-right';
    nav.appendChild(navLeft);
    nav.appendChild(navSchul);
    nav.appendChild(navMid);
    nav.appendChild(navMore);
    nav.appendChild(navRight);

    const pills = {}; // href -> nav pill element, for live show/hide from the panel
    let mraHead = null; // the head of the sub-menu MRA - the number of open reports goes on it, too
    for (const [href, label, cls] of LINKS) {
        const a = document.createElement('a');
        a.className = 'badge ' + cls;
        a.href = base + href;
        a.textContent = label;
        if (NEW_TAB.has(href)) { a.target = '_blank'; a.rel = 'noopener'; }
        /* Home traegt eine eigene Klasse: es steht am linken Ende der Reihe und
           haelt dieselbe Breite wie Login/Logout am rechten (Doc, 09.09.2026). */
        if (href === 'index.html') a.classList.add('nav-home');
        if (isHere(a)) a.classList.add('active');
        // Hidden pills stay hidden — except the one for the current page.
        if (hidden.has(href) && !a.classList.contains('active')) a.classList.add('nav-hidden');
        pills[href] = a;
        /* PLAN_HREF goes into the right group by hand further down. */
        if (!IN_DROP.has(href) && href !== PLAN_HREF) navLeft.appendChild(a);
    }

    // Rows of every dropdown, so a subject without visible pills can fold away.
    const dropRows = [];
    const dropWraps = [];
    const subBoxes = [];
    /* Plan-Pille -> die Pillen ihrer Lerngruppen (siehe groupPills weiter unten).
       Sie stehen nicht einzeln im Zahnrad: sie gehen mit ihrem Plan. */
    const groupSets = [];
    function syncDropRows() {
        groupSets.forEach(function (g) {
            const weg = g.plan.classList.contains('nav-hidden');
            g.gruppen.forEach(a => a.classList.toggle('nav-hidden', weg));
        });
        dropRows.forEach(function (r) {
            const leer = r.items.every(a => a.classList.contains('nav-hidden'));
            r.line.classList.toggle('nd-empty', leer);
            if (r.title) r.title.classList.toggle('nd-empty', leer);
        });
        /* a sub-menu with every entry switched off in ⚙ goes as a whole */
        subBoxes.forEach(function (s) {
            s.box.classList.toggle('nd-empty', s.items.every(a => a.classList.contains('nav-hidden')));
        });
        /* nothing left inside? then the pill stays put but greys out (Doc, 31.08.2026 —
           a dropdown that opens an empty panel looked broken) */
        dropWraps.forEach(function (w) {
            const leer = [...w.querySelectorAll('.nd-row')]
                .every(l => l.classList.contains('nd-empty'));
            w.classList.toggle('nd-off', leer);
            if (leer) w.classList.remove('open');
        });
    }

    /* Sub-menu inside a dropdown (Doc, 12.09.2026: "Notenschluessel und sein
       sub mit BGY und OS GY", then "ein Dreieck nach rechts und ein Submenu
       zeigen"): a pill with a ▸ whose entries show in a small panel beside
       it - on hover with a mouse, on click/tap everywhere. It opens to the
       right; where that would leave the window, to the left. */
    /* items: what the panel shows - pills, or the box of a sub-menu inside it; all: every pill
       in it, nested ones included (marks the head, hides the box when all are off in ⚙) */
    function makeSub(label, items, all) {
        all = all || items;
        const box = document.createElement('div');
        box.className = 'nd-sub';
        const head = document.createElement('a');
        head.className = 'badge b-grey nd-sub-head';
        head.href = '#';
        head.textContent = label;
        head.setAttribute('aria-haspopup', 'true');
        head.setAttribute('aria-expanded', 'false');
        const caret = document.createElement('span');
        caret.className = 'nd-caret';
        caret.setAttribute('aria-hidden', 'true');
        caret.textContent = '▸';
        head.appendChild(caret);
        const fly = document.createElement('div');
        fly.className = 'nd-sub-panel';
        items.forEach(a => fly.appendChild(a));
        /* A hidden panel has no width, so measure once it shows. rAF runs
           before the paint - a flip never flashes on the wrong side. */
        function place() {
            box.classList.remove('nd-left');
            requestAnimationFrame(function () {
                if (fly.offsetWidth && fly.getBoundingClientRect().right > window.innerWidth - 8) {
                    box.classList.add('nd-left');
                }
            });
        }
        head.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation(); // the dropdown around it stays open
            const open = !box.classList.contains('open');
            box.classList.toggle('open', open);
            head.setAttribute('aria-expanded', open ? 'true' : 'false');
            place();
        });
        box.addEventListener('mouseenter', place);
        /* on one of its own pages the head pill is marked */
        if (all.some(a => a.classList.contains('active'))) head.classList.add('active');
        box.appendChild(head);
        box.appendChild(fly);
        subBoxes.push({ box: box, items: all });
        return box;
    }
    /* a sub-menu entry { sub, hrefs, login? } -> { box, pills } or null when nothing in it shows;
       an href may itself be a sub-menu (MRA > Nachschreiben > BGY / FO, Doc 09.11.2026) */
    function buildSub(entry) {
        if (entry.login && !hasSession()) return null;
        const parts = [], all = [];
        entry.hrefs.forEach(function (h) {
            if (typeof h === 'string') {
                if (pills[h]) { parts.push(pills[h]); all.push(pills[h]); }
                return;
            }
            const inner = buildSub(h);
            if (inner) { parts.push(inner.box); all.push(...inner.pills); }
        });
        return all.length ? { box: makeSub(entry.sub, parts, all), pills: all } : null;
    }
    function closeSubs() {
        subBoxes.forEach(function (s) {
            s.box.classList.remove('open');
            s.box.querySelector('.nd-sub-head').setAttribute('aria-expanded', 'false');
        });
    }

    // One dropdown per Schulart (plus "Mehr"), built from the same recipe.
    function makeDrop(label, rows, column, atEnd) {
        const wrap = document.createElement('div');
        wrap.className = 'nav-drop-wrap' + (atEnd ? ' nd-right' : '');
        wrap.dataset.drop = label;
        const pill = document.createElement('a');
        pill.className = 'badge b-grey nav-drop';
        pill.href = '#';
        pill.textContent = label + ' ▾';
        wrap.appendChild(pill);

        const panel = document.createElement('div');
        panel.className = 'nav-drop-panel' + (column ? ' nd-column' : '');
        const names = [];
        let active = false;
        rows.forEach(function (row) {
            const items = [];
            const line = document.createElement('div');
            line.className = 'nd-row';
            row[1].forEach(function (entry) {
                if (typeof entry === 'string') {
                    const a = pills[entry];
                    if (!a) return;
                    names.push(a.textContent);
                    if (a.classList.contains('active')) active = true;
                    items.push(a);
                    line.appendChild(a);
                    return;
                }
                const built = buildSub(entry);
                if (!built) return;
                names.push(entry.sub);
                if (built.pills.some(a => a.classList.contains('active'))) active = true;
                items.push(...built.pills);
                if (entry.sub === 'MRA') mraHead = built.box.querySelector('.nd-sub-head');
                line.appendChild(built.box);
            });
            if (!items.length) return;
            if (row[0]) {
                const cap = document.createElement('div');
                cap.className = 'nd-title';
                cap.textContent = row[0];
                panel.appendChild(cap);
            }
            panel.appendChild(line);
            dropRows.push({ title: row[0] ? panel.lastElementChild.previousElementSibling : null,
                            line: line, items: items });
        });
        /* current page inside the dropdown: mark the pill, nothing gets lost */
        if (active) pill.classList.add('active');
        pill.title = names.join(' · ');
        wrap.appendChild(panel);

        pill.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (wrap.classList.contains('nd-off')) return; // nothing inside to show
            const wasOpen = wrap.classList.contains('open');
            document.querySelectorAll('.nav-drop-wrap.open')
                .forEach(w => w.classList.remove('open'));
            closeSubs(); // a dropdown always opens with its sub-menus shut
            wrap.classList.toggle('open', !wasOpen);
        });
        /* Schularten sit left of Notizen, "Mehr" at the end (the gear and the
           login pill are appended after this script block) */
        dropWraps.push(wrap);
        navSchul.appendChild(wrap);
    }

    DROPS.forEach(d => makeDrop(d[0], d[1], d[2], d[3]));
    syncDropRows();

    /* Lerngruppen ins Menue (Doc, 16.09.2026: "bring die auch da hin", dann
       "mach die direkt bitte ohne Zwischenmenu"): teilen sich mehrere Gruppen
       einen Plan - FO 12 laeuft in fuenf -, stehen sie als eigene Pillen direkt
       hinter ihm und oeffnen ihn gleich in ihrer Ansicht (?g=).
       Die Liste kommt aus svp-map.json, derselben Quelle wie die Gruppenwahl
       auf der Planseite - eine zweite von Hand gepflegte Liste waere still
       veraltet, sobald ein Jahrgang wechselt. Nachgereicht, sobald die Datei
       da ist: ohne sie bleibt das Menue genau wie bisher. */
    (function groupPills() {
        const slug = (v) => String(v).replace(/[^A-Za-z0-9-]+/g, '_');
        const here = norm(location.pathname);
        let jetzt = '';
        try { jetzt = new URLSearchParams(location.search).get('g') || ''; } catch (e) { }

        fetch(base + 'svp-map.json')
            .then(res => (res.ok ? res.json() : null))
            .then(map => {
                if (!map || !map.pages) return;
                let gebaut = false;
                for (const [href] of LINKS) {
                    const pill = pills[href];
                    if (!pill) continue;
                    const line = pill.parentElement;
                    if (!line || !line.classList.contains('nd-row')) continue;   /* nur im Menue */
                    const seite = new URL(base + href).pathname;
                    const eintrag = map.pages.find(p => seite.endsWith(p.page));
                    const groups = eintrag && eintrag.groups ? [...new Set(eintrag.groups)].sort() : [];
                    if (groups.length < 2) continue;

                    const farbe = pill.className.replace(/\s*(active|nav-hidden)\b/g, '');
                    const nachher = pill.nextSibling;
                    const gruppen = [];
                    for (const g of groups) {
                        const a = document.createElement('a');
                        a.className = farbe + ' nav-gruppe';
                        a.href = base + href + '?g=' + encodeURIComponent(slug(g));
                        a.textContent = g.replace(/,/g, ' + ');
                        a.title = 'Stoffverteilungsplan der Lerngruppe ' + a.textContent;
                        if (norm(new URL(a.href).pathname) === here && slug(g) === jetzt) {
                            a.classList.add('active');
                            /* Dann ist NICHT zugleich der ganze Plan die aktuelle
                               Seite - sonst leuchteten zwei Pillen. */
                            pill.classList.remove('active');
                        }
                        gruppen.push(a);
                        line.insertBefore(a, nachher);
                    }
                    /* Der Plan selbst wird nicht mehr gezeigt: jede Gruppenpille
                       oeffnet ihn, und seit dem 20.09.2026 gibt es keine
                       gemischte Ansicht mehr, auf die er zeigen koennte (Doc:
                       "nimm den FO 12 dort raus ... will ich zu z.B. FOG25-2
                       habe ich ja einen direkten Button"). Nur versteckt, nicht
                       entfernt - die Gruppenpillen haengen als Geschwister an
                       ihm, und der Zahnrad-Schalter schaltet sie mit ihm. */
                    pill.style.display = 'none';
                    /* Ein- und ausgeschaltet werden sie mit ihrem Plan, nicht einzeln. */
                    groupSets.push({ plan: pill, gruppen: gruppen });
                    gebaut = true;
                }
                if (gebaut) syncDropRows();
            })
            .catch(() => { /* offline: das Menue bleibt, wie es ist */ });
    })();

    /* Stundenplan alone in the centred middle group; "Mehr" is not a Schulart,
       so it leaves the left block and joins the tools next to the gear. */
    navMid.appendChild(pills[PLAN_HREF]);

    /* Doc, 16.09.2026: "mach ein U (!) rechts neben Stundenplan das auf die
       Website fuehrt" - ein Buchstabe, kein Wort, im Kaestchen der Icon-Pillen.
       Es steht mit im zentrierten Mittelblock, also sitzt das PAAR dort, wo
       vorher die Stundenplan-Pille allein sass. Neuer Tab: WebUntis ist die
       Arbeitsseite daneben, nicht ein Ersatz fuer diese hier. */
    const untisPill = document.createElement('a');
    untisPill.className = 'badge b-grey nav-untis';
    untisPill.href = 'https://ibb-ggmbh.webuntis.com/WebUntis/?school=ibb-ggmbh';
    untisPill.target = '_blank';
    untisPill.rel = 'noopener';
    untisPill.textContent = 'U';
    untisPill.title = 'WebUntis öffnen';
    untisPill.setAttribute('aria-label', 'WebUntis öffnen');
    navMid.appendChild(untisPill);
    const moreWrap = navSchul.querySelector('.nav-drop-wrap[data-drop="Mehr"]');
    if (moreWrap) navMore.appendChild(moreWrap);

    function closeDrops() {
        document.querySelectorAll('.nav-drop-wrap.open').forEach(w => w.classList.remove('open'));
        closeSubs();
    }
    document.addEventListener('click', closeDrops);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrops(); });

    // Pencil at the right end of the pill row: opens a panel to choose which
    // pills are visible (stored in localStorage, per browser).
    const editWrap = document.createElement('div');
    editWrap.className = 'nav-edit-wrap';
    const pencil = document.createElement('a');
    pencil.className = 'badge b-grey nav-edit';
    pencil.href = '#';
    /* Doc, 09.09.2026: "icon bissl leichter und groesser xy zentriert" - das
       Zahnrad ist kein Textglyph mehr (das sass tief und links in der Pille und
       brachte die schwere Emoji-Zeichnung mit), sondern dieselbe gestrichelte
       SVG-Linie wie Vollbild und QR: 15 px statt 13, Strichstaerke 1.5 statt
       1.7, und per inline-flex in beiden Achsen mittig. */
    pencil.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" '
        + 'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" '
        + 'stroke-linejoin="round" aria-hidden="true">'
        + '<circle cx="12" cy="12" r="3"/>'
        + '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 '
        + '1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 '
        + '19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 '
        + '.33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 '
        + '0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 '
        + '1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 '
        + '1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 '
        + '0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
        + '</svg>';
    pencil.setAttribute('aria-label', 'Pillen ein-/ausblenden');
    pencil.title = 'Pillen ein-/ausblenden';
    editWrap.appendChild(pencil);

    const panel = document.createElement('div');
    panel.className = 'nav-edit-panel';
    const panelTitle = document.createElement('div');
    panelTitle.className = 'ep-title';
    panelTitle.textContent = 'Sichtbare Pillen — Klick schaltet ein/aus';
    panel.appendChild(panelTitle);
    // One spelled-out pill per row, each with its own checkbox in front.
    const grid = document.createElement('div');
    grid.className = 'ep-grid ep-list';
    for (const [href, label, cls, longLabel] of LINKS) {
        if (ALWAYS_ON.includes(href)) continue; // Start + Stundenplan: always visible, not toggleable
        // The colour class rides on the row too — the checkbox picks it up via
        // accent-color: currentColor, so each box matches its subject.
        const hue = SP_HUE[href] || cls;
        const row = document.createElement('label');
        row.className = 'ep-item ' + hue;

        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = !hidden.has(href);

        const t = document.createElement('span');
        t.className = 'badge ' + hue + (hidden.has(href) ? '' : ' on');
        // Mark the current page's pill so it can carry a fatter border.
        if (pills[href].classList.contains('active')) t.classList.add('active');
        t.textContent = longLabel || label;

        box.addEventListener('change', function () {
            if (box.checked) hidden.delete(href); else hidden.add(href);
            t.classList.toggle('on', box.checked);
            const pill = pills[href];
            pill.classList.toggle('nav-hidden',
                hidden.has(href) && !pill.classList.contains('active'));
            syncDropRows();
            applyCardVisibility();
            saveHidden();
        });

        epRows.push({ href: href, box: box, badge: t });
        row.appendChild(box);
        row.appendChild(t);
        grid.appendChild(row);
    }
    panel.appendChild(grid);

    // Colour scheme switch in the nav row, left of the QR pill (Doc, 26.08.2026 —
    // moved out of this panel). svp-gate.js applies the stored choice in <head>, so a
    // reload never flashes the wrong scheme.
    // Doc, 09.09.2026: "mach hier eine Taste toggle" — one pill instead of the
    // pair "Dunkel | Hell". It is labelled with what a click does, not with what
    // is on: "wenn hell is on -> dunkel" (Doc).
    const themeWrap = document.createElement('span');
    themeWrap.className = 'nav-theme-wrap';
    // Doc, 19.09.2026: a third scheme, "ein Loop Hell Dunkel Grey" - the pill
    // steps light -> dark -> grey -> light and still names the next one.
    /* "Dunkel" hiess es, solange es nur zwei Schemata gab. Neben "Grau" sagt
       das nichts mehr - grau ist genauso dunkel. Es heisst nach seiner Farbe
       (Doc, 20.09.2026: "Dunkel -> Blau"). */
    const THEME_LABEL = { dark: 'Blau', light: 'Hell', grey: 'Grau' };
    const THEME_NEXT = { light: 'dark', dark: 'grey', grey: 'light' };
    let theme = 'dark';
    try {
        const t = localStorage.getItem('svp-theme');
        if (THEME_NEXT[t]) theme = t;
    } catch (e) { }
    // uebung.html has no svp-gate.js, so apply the class here as well.
    document.documentElement.classList.toggle('svp-light', theme === 'light');
    document.documentElement.classList.toggle('svp-grey', theme === 'grey');

    const themeBtn = document.createElement('a');
    themeBtn.className = 'badge b-grey nav-theme';
    themeBtn.href = '#';
    themeBtn.setAttribute('role', 'switch');

    function applyTheme(next) {
        theme = next;
        const other = THEME_NEXT[next];
        document.documentElement.classList.toggle('svp-light', next === 'light');
        document.documentElement.classList.toggle('svp-grey', next === 'grey');
        themeBtn.textContent = THEME_LABEL[other];
        themeBtn.title = 'Farbschema ' + THEME_LABEL[other] + ' einschalten';
        themeBtn.setAttribute('aria-label', themeBtn.title);
        themeBtn.setAttribute('aria-checked', next === 'light' ? 'true' : 'false');
        try { localStorage.setItem('svp-theme', next); } catch (e) { }
    }
    themeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        applyTheme(THEME_NEXT[theme]);
    });
    applyTheme(theme);
    themeWrap.appendChild(themeBtn);

    // Live colour trial (Doc, 19.09.2026: "gib mir die col table als Extra
    // Fenster connected, so dass ich probieren kann", then "link pick zum
    // Schema"). The palette window HTML/tailwind-palette.html shares the origin
    // and talks over this channel. A trial belongs to the scheme it was made in:
    // one <style> holds a rule per scheme - never inline on <html>, where it had
    // leaked into Hell and Dunkel (Doc: "Nee das geht ni!"). Nothing is stored
    // here; the palette keeps its lists and re-sends them after a reload.
    try {
        const TRIAL_PROP = /^--(g-[a-z]+|tt-[a-z]+|a-[a-z]+-(?:edge|mid)|text|head|bg|card|muted|tint-text|mat-hg)$/;
        const TRIAL_VALUE = /^[\d\s.,rgba()]+$/;
        const TRIAL_SCOPE = {
            grey: 'html.svp-grey',
            light: 'html.svp-light',
            dark: 'html:not(.svp-light):not(.svp-grey)'
        };
        const trialCh = new BroadcastChannel('svp-colors');
        const trial = { grey: {}, light: {}, dark: {} };
        let trialStyle = null;
        const paintTrial = function () {
            const css = Object.keys(trial).map(function (sc) {
                const props = Object.keys(trial[sc]);
                return props.length ? TRIAL_SCOPE[sc] + ' {' +
                    props.map(function (p) { return p + ': ' + trial[sc][p] + ';'; }).join(' ') + '}' : '';
            }).join('\n').trim();
            if (!css) { if (trialStyle) { trialStyle.remove(); trialStyle = null; } return; }
            if (!trialStyle) {
                trialStyle = document.createElement('style');
                trialStyle.id = 'svp-color-trial';
            }
            document.head.appendChild(trialStyle);   /* last in <head>: beats svp.css */
            trialStyle.textContent = css;
        };
        trialCh.onmessage = function (e) {
            const d = e.data || {};
            const sc = TRIAL_SCOPE[d.scheme] ? d.scheme : theme;
            /* the palette asks for the whole set of the scheme on screen - its
               "Kopieren" lists every colour (Doc: "ALLE Farben en bloc") */
            if (d.type === 'get') {
                const cs = getComputedStyle(document.documentElement);
                const values = {};
                (d.props || []).forEach(function (p) {
                    if (TRIAL_PROP.test(p)) values[p] = cs.getPropertyValue(p).trim();
                });
                trialCh.postMessage({ type: 'values', scheme: theme, values: values });
                return;
            }
            if (d.type === 'reset') {
                trial[sc] = {};
                paintTrial();
                return;
            }
            if (d.type !== 'set' || !TRIAL_PROP.test(d.prop) ||
                typeof d.value !== 'string' || !TRIAL_VALUE.test(d.value)) return;
            trial[sc][d.prop] = d.value;
            paintTrial();
        };
        // Hell / Dunkel / Grau switched here (pill or D) -> the palette follows
        new MutationObserver(function () {
            trialCh.postMessage({ type: 'scheme', scheme: theme });
        }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        // after a reload: an open palette re-sends the running trials
        trialCh.postMessage({ type: 'hello', scheme: theme });
    } catch (e) { /* no BroadcastChannel: the palette simply has no effect */ }

    editWrap.appendChild(panel);
    /* Doc, 21.09.2026: "bring das rechts neben Schularten" - das Zahnrad steht
       jetzt am Ende der Schularten-Gruppe und nicht mehr bei den Werkzeugen
       rechts. Es gehoert zur Navileiste selbst (welche Pillen sichtbar sind),
       also zu den Schularten, ueber die es entscheidet. */
    navSchul.appendChild(editWrap);

    // Fullscreen pill, directly right of the gear (Doc, 07.09.2026): the plan tables
    // are wide, and the browser chrome costs two rows of lessons. Icon-only like the
    // QR pill so the row stays short. Safari still needs the webkit spelling, and
    // some kiosk setups refuse the request outright - then the pill hides itself
    // rather than sitting there doing nothing.
    const fsPill = document.createElement('a');
    fsPill.className = 'badge b-grey nav-fs';
    fsPill.href = '#';
    const ICON_ENTER = '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M16 3h3a2 2 0 0 1 2 2v3"/>'
        + '<path d="M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>';
    const ICON_EXIT = '<path d="M3 8h3a2 2 0 0 0 2-2V3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/>'
        + '<path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/>';
    /* Doc, 09.09.2026: die drei Icon-Pillen (Zahnrad, Vollbild, QR) tragen jetzt
       dasselbe Mass - 15 px Zeichnung, Strichstaerke 1.5. */
    const svgWrap = (d) => '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" '
        + 'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" '
        + 'stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';

    const fsOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
    function paintFs() {
        const on = fsOn();
        fsPill.innerHTML = svgWrap(on ? ICON_EXIT : ICON_ENTER);
        const label = on ? 'Vollbild verlassen (Esc)' : 'Vollbild';
        fsPill.title = label;
        fsPill.setAttribute('aria-label', label);
        fsPill.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    paintFs();

    function toggleFs() {
        const el = document.documentElement;
        if (fsOn()) {
            (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else {
            const req = el.requestFullscreen || el.webkitRequestFullscreen;
            if (req) Promise.resolve(req.call(el)).catch(function () { /* refused - leave it */ });
        }
    }
    fsPill.addEventListener('click', function (e) { e.preventDefault(); toggleFs(); });
    document.addEventListener('fullscreenchange', paintFs);
    document.addEventListener('webkitfullscreenchange', paintFs);

    const canFs = !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
    if (canFs) navRight.appendChild(fsPill);

    // Separated auth pill at the right end of the row: "Login" links to the
    // notes page (shared svp-session login for all svp pages), "Logout"
    // clears the session in this browser. Reads localStorage directly so it
    // also works on pages that do not load svp-auth.js.
    const authPill = document.createElement('a');
    authPill.className = 'badge nav-auth';
    function hasSession() {
        try { return !!JSON.parse(localStorage.getItem('svp-session')); }
        catch (e) { return false; }
    }
    function renderAuthPill() {
        const on = hasSession();
        authPill.classList.toggle('b-grey', on);
        authPill.classList.toggle('b-green', !on);
        authPill.textContent = on ? 'Logout' : 'Login';
        authPill.title = on
            ? 'svp-Session in diesem Browser beenden'
            : 'Anmelden für Cloud-Sync (über die Notizen-Seite)';
        authPill.href = on ? '#' : base + 'notes.html';
    }
    authPill.addEventListener('click', function (e) {
        if (!hasSession()) return; /* logged out: follow the login link */
        e.preventDefault();
        try { localStorage.removeItem('svp-session'); } catch (e2) { }
        /* the unlocked names key stays on the device until logout (svp-crypto.js) -
           so Logout takes it along, also on pages that do not load svp-crypto.js */
        try { localStorage.removeItem('svp-vortrag-priv'); localStorage.removeItem('svp-vortrag-priv-sub'); sessionStorage.removeItem('svp-vortrag-priv'); } catch (e2) { }
        location.reload();
    });
    renderAuthPill();
    /* logged in on notes.html in another tab, or the session ran out (svp-auth.js 'svp-auth-change'):
       the pill follows without a reload */
    window.addEventListener('svp-auth-change', renderAuthPill);
    window.addEventListener('storage', function (e) { if (e.key === 'svp-session' || e.key === null) renderAuthPill(); });
    /* Doc, 09.09.2026: "logout/in ganz rechts" - der Auth-Knopf schliesst die
       Reihe ab und wird deshalb erst nach QR und Farbschema angehaengt. */

    // QR pill next to Login/Logout: opens the usual white-card overlay with
    // a QR code deep-linking to this page's live URL. qrcode.min.js is only
    // loaded on first click (uebung.html already ships it — reused then).
    const qrPill = document.createElement('a');
    qrPill.className = 'badge b-grey nav-qr';
    qrPill.href = '#';
    qrPill.title = 'QR-Code zum Teilen dieser Seite';
    qrPill.setAttribute('aria-label', 'QR-Code zum Teilen dieser Seite');
    qrPill.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        + '<path d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"></path>'
        + '<path d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z"></path></svg>';
    qrPill.addEventListener('click', function (e) { e.preventDefault(); showQr(); });
    /* Reihenfolge rechts (Doc, 09.09.2026: "nimm den QR neben den Fulls und
       logout/in ganz rechts"): Zahnrad, Vollbild, QR als Werkzeug-Block,
       danach mit Abstand das Farbschema und ganz aussen Login/Logout. */
    navRight.appendChild(qrPill);

    /* Doc, 19.09.2026: "mach rechts einen kleinen mit ? und zeig dort alle key
       shorts" - a fourth icon pill, right of the QR. The list belongs to the
       page: every script that listens for a key registers it in window.svpKeys
       as [caps, text] (caps = array of key caps). It is read when the panel
       opens, so the load order of the scripts does not matter. */
    const keysWrap = document.createElement('div');
    keysWrap.className = 'nav-edit-wrap nav-keys-wrap';
    const keysPill = document.createElement('a');
    keysPill.className = 'badge b-grey nav-keys';
    keysPill.href = '#';
    /* Doc, 19.09.2026: "das ? wirkt zu hart" - an Orbitron glyph next to three
       line icons. Drawn now, same stroke as they have: the hook of the Lucide
       help icon, scaled 1.5 so it stands as tall as its neighbours, and a dot. */
    keysPill.innerHTML = svgWrap('<path d="M7.64 7.5a4.5 4.5 0 0 1 8.74 1.5c0 3-4.5 4.5-4.5 4.5"/>'
        + '<circle cx="12" cy="19" r="1.1" fill="currentColor" stroke="none"/>');
    keysPill.title = 'Tastenkürzel (?)';
    keysPill.setAttribute('aria-label', 'Tastenkürzel anzeigen');
    keysPill.setAttribute('aria-expanded', 'false');
    const keysPanel = document.createElement('div');
    keysPanel.className = 'nav-edit-panel nav-keys-panel';
    keysWrap.appendChild(keysPill);
    keysWrap.appendChild(keysPanel);
    navRight.appendChild(keysWrap);

    /* The search field of the page, if it has one and it is showing (the one in
       the Notizen only exists with a session). */
    function pageSearch() {
        const el = document.querySelector('input.svp-search');
        return el && el.offsetParent !== null ? el : null;
    }
    /* A row is [caps, text] or [caps, text, when] - `when` decides at opening
       time whether the key works right now (session, search field, ...). */
    function paintKeys() {
        const rows = (window.svpKeys || []).concat([
            [['S'], 'Ins Suchfeld springen', () => !!pageSearch()],
            [['V'], 'Vollbild ein- oder ausschalten', () => canFs],
            [['D'], 'Farbschema wechseln: Hell, Blau, Grau'],
            // local only (Doc: "lass ihn ganz raus, ich mach das nur lokal")
            [['⇧', 'C'], 'Farbwähler öffnen: Farben live im Plan ausprobieren', () => LOCAL],
            [['Q'], 'QR-Code dieser Seite zeigen'],
            [['?', 'H'], 'Diese Übersicht ein- oder ausblenden'],
            [['Esc'], 'Menüs, Dialoge und Vollbild schließen']
        ]).filter(row => !row[2] || row[2]());
        keysPanel.textContent = '';
        const title = document.createElement('div');
        title.className = 'ep-title';
        title.textContent = 'Tastenkürzel';
        keysPanel.appendChild(title);
        const list = document.createElement('dl');
        list.className = 'keys-list';
        rows.forEach(function (row) {
            const dt = document.createElement('dt');
            row[0].forEach(function (cap) {
                const kbd = document.createElement('kbd');
                kbd.textContent = cap;
                dt.appendChild(kbd);
            });
            const dd = document.createElement('dd');
            dd.textContent = row[1];
            list.appendChild(dt);
            list.appendChild(dd);
        });
        keysPanel.appendChild(list);
    }
    function setKeysOpen(on) {
        if (on) { paintKeys(); closePanel(); }
        keysWrap.classList.toggle('open', on);
        keysPill.setAttribute('aria-expanded', on ? 'true' : 'false');
    }
    keysPill.addEventListener('click', function (e) {
        e.preventDefault();
        setKeysOpen(!keysWrap.classList.contains('open'));
    });
    document.addEventListener('click', function (e) {
        if (!keysWrap.contains(e.target)) setKeysOpen(false);
    });
    /* Doc, 19.09.2026: "gute Ideen: go" and "? H zeigen das Menü" - the keys
       every SVP page has. The pages add their own (W, F, J, arrows ...) and
       list them in window.svpKeys. Never while typing, never with a modifier
       (Cmd-Shift-R and friends stay with the browser). */
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            setKeysOpen(false);
            if (qrOverlay) qrOverlay.classList.remove('open');
            return;
        }
        if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.defaultPrevented) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
        const key = (e.key || '').toLowerCase();
        if (key === '?' || key === 'h') {
            setKeysOpen(!keysWrap.classList.contains('open'));
        } else if (key === 's' || key === '/') {
            const field = pageSearch();
            if (!field) return;
            field.focus();
            field.select();
        } else if (key === 'v' && canFs) {
            toggleFs();
        } else if (key === 'd') {
            applyTheme(THEME_NEXT[theme]);
        } else if (key === 'c' && e.shiftKey && LOCAL) {   /* online: no picker */
            /* Doc, 19.09.2026: "gib mir Shift C für color picker" - the Tailwind
               palette in its own slim popup, live-linked over "svp-colors" (see
               the colour trial above). One named window: pressing again only
               brings it back to the front. */
            /* Locally the launcher ~/Applications/tailwind-palette.app takes the
               svp-palette:// link and opens a Chrome app window without address
               bar (Doc: "ohne header lokal"); online stays the popup. */
            if (location.origin === 'http://localhost:8765') {
                location.href = 'svp-palette://open';
            } else {
                const pal = window.open('/tailwind-palette.html', 'svp-palette', 'popup,width=560,height=900');
                if (pal) pal.focus();
            }
        } else if (key === 'q') {
            if (qrOverlay && qrOverlay.classList.contains('open')) qrOverlay.classList.remove('open');
            else showQr();
        } else return;
        e.preventDefault();
    });

    navRight.appendChild(themeWrap);
    navRight.appendChild(authPill);

    let qrOverlay = null;
    function renderQr() {
        // Live URL even when testing locally: strip the /HTML/ dev prefix.
        const livePath = location.pathname.replace(/^\/HTML\//, '/');
        const url = 'https://www.docalvers.de' + livePath + location.search;
        const box = qrOverlay.querySelector('.qr-box');
        if (typeof qrcode === 'undefined') {
            box.textContent = url; /* library missing: show the link instead */
        } else {
            const qr = qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            /* Doc, 05.11.2026: "den QR-Code innerhalb der weißen Box größer
               machen, kann fast bis zum Rand reichen" - no quiet zone of its
               own (the library's default is 4 modules); the white card's
               22 px padding is the quiet zone, still over 2 modules wide. */
            box.innerHTML = qr.createSvgTag({ scalable: true, margin: 0 });
        }
        qrOverlay.querySelector('.qr-label').textContent = document.title;
        qrOverlay.classList.add('open');
    }
    function showQr() {
        if (!qrOverlay) {
            qrOverlay = document.createElement('div');
            qrOverlay.className = 'qr-overlay';
            qrOverlay.innerHTML = '<div class="qr-card"><div class="qr-box"></div><div class="qr-label"></div></div>';
            qrOverlay.addEventListener('click', function () { qrOverlay.classList.remove('open'); });
            document.body.appendChild(qrOverlay);
        }
        if (typeof qrcode === 'undefined' && !document.querySelector('script[data-svp-qr]')) {
            const s = document.createElement('script');
            s.src = base + 'qrcode.min.js';
            s.dataset.svpQr = '1';
            s.onload = renderQr;
            s.onerror = renderQr;
            document.head.appendChild(s);
        } else renderQr();
    }

    // Link cards on the overview pages follow the pill choice: a card whose
    // target has its pill hidden is hidden too.
    // Subject cards point at a folder (mathe/, wr/, informatik/) instead of a
    // single page — those follow the folder: hidden once every pill inside it is.
    const basePath = new URL(base).pathname;
    const pathToHref = {};
    /* first entry wins - punktetabelle.html?s=osgy must not take over the
       plain page's key */
    for (const [href] of LINKS) {
        const key = norm(new URL(base + href).pathname);
        if (!(key in pathToHref)) pathToHref[key] = href;
    }

    function cardHidden(card) {
        /* A card may name the pills it stands for: data-nav="a.html b.html".
           Only when every one of them is switched off does the card go. */
        const named = (card.dataset.nav || '').split(/\s+/).filter(Boolean);
        if (!hasSession() && named.some(h => LOGIN_ONLY.has(h))) return true;
        if (named.length) return named.every(h => hidden.has(h));
        const path = norm(card.pathname);
        const href = pathToHref[path];
        if (href) return hidden.has(href);
        if (!path.startsWith(basePath)) return false;
        const dir = path.slice(basePath.length); // e.g. 'wr/'
        if (!dir.endsWith('/')) return false;
        const inDir = LINKS.filter(([h]) => h.startsWith(dir));
        return inDir.length > 0 && inDir.every(([h]) => hidden.has(h));
    }

    function applyCardVisibility() {
        for (const card of document.querySelectorAll('a.link-card')) {
            card.classList.toggle('nav-hidden', cardHidden(card));
        }
        /* a Schulart without a single visible card needs no heading either */
        for (const sec of document.querySelectorAll('.svp-section')) {
            const cards = [...sec.querySelectorAll('a.link-card')];
            sec.classList.toggle('nav-hidden',
                cards.length > 0 && cards.every(c => c.classList.contains('nav-hidden')));
        }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyCardVisibility);
    } else {
        applyCardVisibility();
    }

    /* ---------- Cloud sync of the pill choice (table svp_prefs) ----------
       Logged out nothing changes: localStorage stays the only store. With a
       session the list is read once at load and written back on every click,
       so a second machine sees the same pills (Doc, 08.09.2026).
       Pages like index.html or konzepte.html do not load svp-auth.js at all,
       so the session is sniffed straight out of localStorage and the auth core
       is pulled in on demand - and only then. */

    /* Repaint everything the choice touches: pills (the current page always
       stays visible), the panel checkboxes, folded dropdown rows, link cards. */
    function repaintChoice() {
        for (const href in pills) {
            const p = pills[href];
            p.classList.toggle('nav-hidden', hidden.has(href) && !p.classList.contains('active'));
        }
        epRows.forEach(function (r) {
            r.box.checked = !hidden.has(r.href);
            r.badge.classList.toggle('on', r.box.checked);
        });
        syncDropRows();
        applyCardVisibility();
    }

    /* svp-auth.js, but at most one copy: a page that ships it may load it after
       this script, so waiting beats injecting a second instance. */
    let authWait = null;
    function withAuth() {
        if (window.svpAuth) return Promise.resolve(window.svpAuth);
        if (!hasSession()) return Promise.resolve(null);
        if (!authWait) {
            authWait = new Promise(function (resolve) {
                if (document.querySelector('script[src*="svp-auth.js"]')) {
                    /* already in the page - it just has not run yet */
                    let tries = 0;
                    const t = setInterval(function () {
                        if (window.svpAuth || ++tries > 50) { clearInterval(t); resolve(window.svpAuth || null); }
                    }, 100);
                    return;
                }
                const s = document.createElement('script');
                s.src = base + 'svp-auth.js';
                s.onload = function () { resolve(window.svpAuth || null); };
                s.onerror = function () { resolve(null); };
                document.head.appendChild(s);
            });
        }
        return authWait;
    }

    /* The account's uid sits in the JWT payload; PostgREST needs it in the body
       so the upsert can name its conflict target. */
    function myUid(auth) {
        try {
            const part = auth.session.access_token.split('.')[1];
            return JSON.parse(atob(part.replace(/-/g, '+').replace(/_/g, '/'))).sub || '';
        } catch (e) { return ''; }
    }

    let cloudUid = '';   // set once the account has answered - gate for writing
    let pushTimer = null;

    async function pullPrefs() {
        const auth = await withAuth();
        if (!auth || !auth.hasSession()) return;
        let res;
        try { res = await auth.api('svp_prefs?select=hidden', { method: 'GET' }); }
        catch (e) { return; }                       // offline: keep the local list
        if (!res.ok) return;                        // table missing or 403: stay local
        const rows = await res.json().catch(() => []);
        cloudUid = myUid(auth);
        if (!cloudUid) return;
        if (rows.length && Array.isArray(rows[0].hidden)) {
            hidden = new Set(rows[0].hidden);
            for (const h of ALWAYS_ON) hidden.delete(h);
            saveLocal();                            // localStorage is now the cache
            repaintChoice();
        } else {
            pushPrefs(true);                        // first login: this browser seeds the row
        }
    }

    function pushPrefs(now) {
        if (!cloudUid) return;                      // logged out or DB never answered
        clearTimeout(pushTimer);
        /* A click can be the last thing before the tab closes, so keep the wait
           short; svpAuth.api sends with keepalive. */
        pushTimer = setTimeout(async function () {
            const auth = await withAuth();
            if (!auth || !auth.hasSession()) return;
            try {
                await auth.api('svp_prefs?on_conflict=user_id', {
                    method: 'POST',
                    headers: { Prefer: 'resolution=merge-duplicates' },
                    body: JSON.stringify({
                        user_id: cloudUid,
                        hidden: [...hidden],
                        updated_at: new Date().toISOString()
                    })
                });
            } catch (e) { /* offline - localStorage keeps the choice */ }
        }, now ? 0 : 400);
    }

    /* After load: every script tag of the page has run, so withAuth() sees an
       svpAuth that the page brought along instead of fetching a second one. */
    if (hasSession()) {
        if (document.readyState === 'complete') pullPrefs();
        else window.addEventListener('load', pullPrefs);
        if (document.readyState === 'complete') zaehleMeldungen();
        else window.addEventListener('load', zaehleMeldungen);
    }

    /* Doc, 10.10.2026: "Meldungen" in MRA "mit Zahl" - how many reports of "Fehler melden" (HTML/buch/meldungen.html)
       are open, on the entry and on MRA; only with Doc's session (RLS on buch_feedback: his uid alone). Open = new or
       unclear, not set to "ignorieren" (prio 0) - the same as the page counts. */
    async function zaehleMeldungen() {
        const auth = await withAuth();
        if (!auth || !auth.hasSession()) return;
        let res;
        try { res = await auth.api('buch_feedback?select=id&status=in.(neu,unklar)&prio=gt.0', { method: 'GET' }); }
        catch (e) { return; }                       // offline: no number
        if (!res.ok) return;                        // another account: RLS answers 0 rows anyway
        const n = (await res.json().catch(() => [])).length;
        if (!n) return;
        [pills['../buch/meldungen.html'], mraHead].forEach(function (el) {
            if (!el) return;
            const c = document.createElement('span');
            c.className = 'nav-count';
            c.textContent = n;
            c.title = n === 1 ? 'eine offene Meldung' : n + ' offene Meldungen';
            el.insertBefore(c, el.querySelector('.nd-caret'));   // before MRA's caret; on the entry at the end
        });
    }

    function closePanel() { editWrap.classList.remove('open'); }
    pencil.addEventListener('click', function (e) {
        e.preventDefault();
        editWrap.classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
        if (!editWrap.contains(e.target)) closePanel();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closePanel();
    });
    // Central school-year line above the pill row (the per-page subtitles
    // no longer repeat it).
    const year = document.createElement('div');
    year.className = 'nav-year';
    /* Zwei Zeilen statt einer (Doc, 20.09.2026): gross das Schuljahr, klein
       darunter die Spanne. Der Wortlaut oben ist derselbe wie die Ueberschrift
       von svp/index.html - Grossbuchstaben macht das CSS daraus. */
    const jahr = document.createElement('div');
    jahr.className = 'ny-jahr';
    jahr.textContent = 'Das Schuljahr 2026 – 2027';
    const spanne = document.createElement('div');
    spanne.className = 'ny-spanne';
    spanne.textContent = 'Mo 17.08.2026 – Fr 09.07.2027';
    /* Die kleine Zeile steht in Arial (Doc, 20.09.2026) - ein Systemfont,
       also kein Nachladen und kein Google-Fonts-Link je Planseite. */

    /* Klappuhr (Doc, 01.10.2026: "eine Digitaluhr wie sie frueher waren ...
       links das aktuelle Datum"): the two lines move into a middle column,
       the date flaps sit left of it, the clock flaps right. svp-klappuhr.js
       fills both and stacks them under the title when the box is too narrow. */
    const mitte = document.createElement('div');
    mitte.className = 'ny-mitte';
    mitte.appendChild(jahr);
    mitte.appendChild(spanne);
    const datum = document.createElement('div');
    datum.className = 'ny-datum';
    const uhr = document.createElement('div');
    uhr.className = 'ny-uhr';
    year.appendChild(datum);
    year.appendChild(mitte);
    year.appendChild(uhr);

    // Full-width blue band across the page top; year + pills are centered in it.
    const band = document.createElement('div');
    band.className = 'nav-band';
    band.appendChild(year);
    band.appendChild(nav);
    document.body.insertBefore(band, document.body.firstChild);

    // The flip cards are a shared widget (js/klappuhr.js); svp-klappuhr.js
    // puts them into the box once it is there.
    const klappScript = document.createElement('script');
    klappScript.src = new URL('../js/klappuhr.js', script.src).href;
    klappScript.onload = function () {
        const uhrScript = document.createElement('script');
        uhrScript.src = base + 'svp-klappuhr.js';
        document.head.appendChild(uhrScript);
    };
    document.head.appendChild(klappScript);

    /* Doc, 22.09.2026: "das nicht scrollen bitte", dann "das auch nicht" - auf
       den Seiten mit klebendem Kopf (body.head-sticky) bleibt nicht nur die
       Ueberschrift stehen, sondern der ganze Block darueber: Band, Kopf und
       was die Seite selbst mit data-stick markiert (die Bedienzeile der
       Punktetabelle).

       Eine gemeinsame Huelle statt dreier einzelner Anschlaege: so muss
       niemand Hoehen messen und nachfuehren, wenn das Band auf einem schmalen
       Schirm umbricht. Die Planseiten haben dafuer ihre eigene Huelle
       (.plan-sticky), die auch das Laufband traegt - sie bauen diese hier
       nicht. */
    /* A page can let the band scroll away and keep only its own head plus the
       data-stick rows (Doc, 08.12.2026, Stundenplan: "Alles, was oben ...
       bis Stundenplan, soll wegscrollen, aber Stundenplan selbst soll dann
       bleiben"): <body class="head-sticky" data-band-scroll>. The band then
       stays in front of the wrapper instead of inside it.

       The wrapper's height goes to --svp-stick-h on <html>, so sticky rows
       further down (the timetable's day heads, its staff box) can stop right
       below it instead of sliding under it. */
    if (document.body.classList.contains('head-sticky')) {
        const top = document.createElement('div');
        top.className = 'svp-sticktop';
        if (document.body.hasAttribute('data-band-scroll')) {
            top.classList.add('no-band');
            band.after(top);
        } else {
            document.body.insertBefore(top, band);
            top.appendChild(band);
        }
        const kopf = document.querySelector('header.page-head');
        if (kopf) top.appendChild(kopf);
        document.querySelectorAll('[data-stick]').forEach(el => top.appendChild(el));
        const syncStickH = function () {
            document.documentElement.style.setProperty('--svp-stick-h', top.offsetHeight + 'px');
        };
        syncStickH();
        if (window.ResizeObserver) new ResizeObserver(syncStickH).observe(top);
        else window.addEventListener('resize', syncStickH);
    }

    /* Neuigkeiten-Laufband direkt ueber dem Seitenkopf (Doc, 21.09.2026:
       "es gehoert ja zur Klasse Stunde") und mit ihm zusammen klebend, also
       beim Scrollen nicht weg ("Nicht wegscrollen").

       Und NUR dort (Doc, 21.09.2026: "im SP den ticker nicht zeigen", dann
       "Den Ticker wirklich nur beim SVP anzeigen ... war grad auch bei der
       Tour"). Merkmal ist der klebende Kopf, den svp-plan.js ausschliesslich
       auf einer Planseite baut: Stundenplan, Leistungstest (den zeigt die Tour
       in ihrem Rahmen), GENII, Notizen, Operatoren und die Startseite haben
       keinen und bekommen damit auch keine Zeile. Der Plan laeuft ganz durch,
       bevor dieses Skript an der Reihe ist (document.write in svp-plan.js) -
       ist hier kein Kopf zu finden, ist die Seite wirklich keine Planseite.

       Ohne Zeile wird svp-news.js nicht geladen, also faellt auch der
       Megafon-Knopf in der Navileiste weg, statt tot dazustehen. Die Zeile
       wird hier nur aufgehaengt - gefuellt wird sie von svp-news.js, damit die
       Navileiste nicht auch noch Nachrichten holen und Feeds lesen muss.
       Klebend ist der Kopf, nicht die Zeile selbst: die Zeile ist 1200 px
       breit und mittig, an ihr zoege der Seiteninhalt links und rechts
       vorbei. */
    const planHead = document.querySelector('.plan-sticky');
    if (planHead) {
        const dock = document.createElement('div');
        dock.className = 'nav-news-dock';
        const news = document.createElement('div');
        news.className = 'nav-news';
        news.hidden = true;
        dock.appendChild(news);
        planHead.insertBefore(dock, planHead.firstChild);

        const newsScript = document.createElement('script');
        newsScript.src = base + 'svp-news.js';
        newsScript.dataset.base = base;
        document.head.appendChild(newsScript);

        /* Unter dem Laufband die Suche ueber ALLE Plaene (Doc, 22.09.2026:
           "mach bitte unter den Ticker eine globale Suche"). Hier
           aufgehaengt und nicht in jeder Planseite, weil hier schon steht, was
           eine Planseite ist - und weil es damit eine Stelle bleibt. Die Zeile
           haengt sich selbst hinter den Dock: der Dock blendet sich aus, wenn
           es keine Nachrichten gibt, die Suche soll aber bleiben. */
        const sucheScript = document.createElement('script');
        sucheScript.src = base + 'svp-suche.js';
        sucheScript.dataset.base = base;
        document.head.appendChild(sucheScript);
    }
})();


/* The ▶ icon in the page header plays the video right here in a frame instead of sending the class
   off into a new tab — same shared player the labs use (js/video-lightbox.js, one folder up from
   the svp root). Loading fails? The plain link stays and simply opens a tab. */
(function () {
    const script = document.currentScript;
    const link = document.querySelector('.head-video');
    if (!script || !link) return;

    const wire = () => {
        if (window.VideoLightbox) window.VideoLightbox.wireLink(link, { title: 'Video zum Schuljahr' });
    };
    if (window.VideoLightbox) { wire(); return; }

    const sc = document.createElement('script');
    sc.src = new URL('../js/video-lightbox.js', script.src).href;
    sc.onload = wire;
    document.head.appendChild(sc);
})();
