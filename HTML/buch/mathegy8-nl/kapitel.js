/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 8" (buch/mathegy8/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathegy8.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book nl-12 (13.12.2026). Terms and the Dutch lower-secondary notation as in
 * tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl and mathegy8-nl. Single source for the table of contents
 * (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 8',
    short: 'Wiskunde GY 8',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (een Duitse school die naar het Abitur leidt), klas 8, Saksen: uitdrukkingen en rekenbomen, bijzondere producten, vergelijkingen en ongelijkheden, kansexperimenten, kansen en kansbomen, functies en lineaire functies, stelsels van lineaire vergelijkingen, vermenigvuldigen vanuit een punt en gelijkvormigheid, probleemoplossende strategieën en simulatie met toevalsgetallen, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Variabelen en uitdrukkingen',
          sub: 'Naam, waarde en betekenis, rekenbomen, herleiden, haakjes wegwerken, buiten haakjes halen', when: 'Augustus · september', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Bijzondere producten en vergelijkingen',
          sub: 'De drie bijzondere producten, lineaire vergelijkingen, CAS, ongelijkheden', when: 'September', ustd: 12 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Kansexperimenten en kansen',
          sub: 'Uitkomsten en gebeurtenissen, Venndiagrammen, relatieve frequentie, experimenten van Laplace', when: 'November', ustd: 16 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Kansexperimenten in meerdere stappen en tellen',
          sub: 'Vaasmodel, kansboom, productregel en somregel, vermenigvuldigingsregel, simulatie', when: 'December', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Functies en hun eigenschappen',
          sub: 'Eenduidige verbanden, manieren van weergeven, domein en bereik, stijgen en dalen, extremen, symmetrie', when: 'Januari', ustd: 8 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Lineaire functies',
          sub: 'Richtingscoëfficiënt en differentiequotiënt, nulpunten, vergelijkingen van lijnen, lineaire regressie', when: 'Januari · februari', ustd: 12 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Stelsels van lineaire vergelijkingen',
          sub: 'Grafisch en algebraïsch oplossen, oplosbaarheid, modelleren', when: 'Maart', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Vermenigvuldigen vanuit een punt',
          sub: 'Centrum en vermenigvuldigingsfactor, construeren, hoeken blijven gelijk, verhoudingen van lijnstukken', when: 'April', ustd: 8 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Gelijkvormigheid',
          sub: 'Hoofdkenmerk hh, hulpfiguren, hoogtes meten, lengtes, oppervlaktes en inhouden', when: 'April · mei', ustd: 12 },
        { file: 'lb5.html', lb: 'Leergebied 5', k: '5', title: 'Probleemoplossende strategieën',
          sub: 'Vooruit en terug werken, oplosplannen, oplossingen presenteren', when: 'Mei', ustd: 4 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Simulatie met toevalsgetallen',
          sub: 'Toevalsgetallen, monte-carlomethode, geitenprobleem, spaarplaatjes', when: 'Mei · juni', ustd: 8 }
    ]
};
