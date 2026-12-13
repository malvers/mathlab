/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Oberschule 5" (buch/mathe5/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathe5.html: LB 1 → LB 2 → LB 3 → LB 4 → Wahlbereich 1;
 * Lehrplan Oberschule 2019: 100 Ustd. + 8 Ustd. Wahlbereich). Book nl-14 (13.12.2026). Terms and the Dutch lower-secondary
 * notation as in tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl, mathegy5-nl and mathe5-nl. Single
 * source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition
 * yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Oberschule 5',
    short: 'Wiskunde OS 5',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Oberschule (een Duitse school voor klas 5 tot en met 10), klas 5, Saksen: grote getallen, onder elkaar rekenen, rekenregels en de volgorde van de bewerkingen, kwadraten, vergelijkingen en delers, breuken, kommagetallen, procenten en maten, coördinaten en hoeken, rechthoek en kubus, symmetrie en verschuiving en de getallen van de Babyloniërs, Egyptenaren en Romeinen, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Grote getallen',
          sub: 'Getallenlijn, plaatswaardetabel, miljoenen en miljarden, afronden, schatten, vergelijken', when: 'Augustus · september', ustd: 7 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Rekenen met natuurlijke getallen',
          sub: 'Onder elkaar optellen, aftrekken, vermenigvuldigen en delen, schatten, rekenregels, volgorde van de bewerkingen', when: 'September · oktober', ustd: 15 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Machten, vergelijkingen en delers',
          sub: 'Machten van tien, kwadraten, vergelijkingen oplossen door proberen, deelbaarheidsregels, priemgetallen', when: 'Oktober · november', ustd: 12 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Breuken',
          sub: 'Delen tekenen, breuken op de getallenlijn, een deel van een hoeveelheid, vergelijken en schatten', when: 'December · januari', ustd: 11 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Kommagetallen en procenten',
          sub: 'Tienden, honderdsten, duizendsten, omzetten, vergelijken, afronden, schrijven in procenten', when: 'Januari', ustd: 9 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Rekenen met kommagetallen en maten',
          sub: 'Optellen en aftrekken, vermenigvuldigen en delen, gemiddelde, geld, lengte, massa en tijd', when: 'Januari · maart', ustd: 14 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Coördinaten, lijnen en hoeken',
          sub: 'Assenstelsel, evenwijdig en loodrecht, hoeken meten, tekenen en schatten, soorten hoeken', when: 'Maart · april', ustd: 9 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Rechthoek en kubus',
          sub: 'Scheve projectie en uitslag van de kubus, omtrek en oppervlakte, totale oppervlakte en inhoud', when: 'April · mei', ustd: 11 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Symmetrie en congruente figuren',
          sub: 'Symmetrieassen, spiegelen in een lijn, verschuiving, origineel en beeld, randpatronen', when: 'Mei · juni', ustd: 12 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Hoe mensen leerden tellen en rekenen',
          sub: 'Kerfstok, Babyloniërs, Egyptenaren en Romeinen, rekenen op de lijnen, een presentatie', when: 'Juni · juli', ustd: 8 }
    ]
};
