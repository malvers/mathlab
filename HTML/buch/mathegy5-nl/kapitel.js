/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 5" (buch/mathegy5/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathegy5.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book nl-21 (13.12.2026). Terms and the Dutch lower-secondary notation as in
 * tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl and mathegy5-nl. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 5',
    short: 'Wiskunde GY 5',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (een Duitse school die naar het Abitur leidt), klas 5, Saksen: grote getallen, afronden, rekenregels, machten, delers en priemgetallen, breuken, kommagetallen en procenten, coördinaten, hoeken, symmetrie en spiegelen, rechthoeken en balken, maten in het dagelijks leven en de getallen van de Egyptenaren, Romeinen en Maya\'s, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Grote getallen',
          sub: 'Plaatswaardetabel, getallenlijn, schatten, afronden, vergelijken en ordenen', when: 'Augustus · september', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Rekenen met natuurlijke getallen',
          sub: 'Rekenregels en handig rekenen, schatten, machten, delen', when: 'September', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Delers en priemgetallen',
          sub: 'Delers en veelvouden, deelbaarheidsregels, de zeef van Eratosthenes, priemfactoren', when: 'September · oktober', ustd: 3 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Breuken',
          sub: 'Delen tekenen, vereenvoudigen en de noemer groter maken, echte en onechte breuken, vergelijken', when: 'November', ustd: 12 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Kommagetallen en procenten',
          sub: 'Tienden, honderdsten, duizendsten, omzetten, procenten, ordenen en afronden', when: 'November · december', ustd: 8 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Rekenen met kommagetallen',
          sub: 'Optellen en aftrekken, de komma verschuiven, vermenigvuldigen en delen, gemiddelde', when: 'December', ustd: 7 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Coördinaten en hoeken',
          sub: 'Assenstelsel, evenwijdig en loodrecht, hoeken meten, soorten hoeken, hoekenparen', when: 'Januari · februari', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Symmetrie en spiegelen',
          sub: 'Patronen, lijn- en puntsymmetrie, verschuiving, draaiing, spiegelen in een lijn', when: 'Februari · maart', ustd: 10 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Rechthoeken',
          sub: 'Omtrek en oppervlakte, oppervlaktematen, samengestelde figuren', when: 'Maart · april', ustd: 8 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Balken',
          sub: 'Aanzichten, scheve projectie, uitslag, inhoud, liters, oppervlakte, project verpakkingen', when: 'April · mei', ustd: 14 },
        { file: 'lb5.html', lb: 'Leergebied 5', k: '5', title: 'Wiskunde in het dagelijks leven',
          sub: 'Maten omrekenen, benaderingen, dienstregelingen, Fermi-vragen, een project', when: 'Mei · juni', ustd: 10 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Tellen en rekenen – vroeger en nu',
          sub: 'Egyptenaren, Romeinen en Maya\'s, Adam Ries, het tweetallig stelsel', when: 'Juni', ustd: 8 }
    ]
};
