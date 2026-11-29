/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 11" (Grundkurs, buch/mathegy11/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy11.html: LB 1 with LB 2 before the conditions part,
 * Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4). The numbers follow the Lehrplan, so chapter 2 comes between 1.4 and 1.5.
 * Book nl-9 (29.11.2026). Terms and the Dutch school notation as in tools/buch-nl/README.md and woordenlijst.md.
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 11',
    short: 'Wiskunde GY 11',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (de Duitse school die naar het Abitur leidt), klas 11, Grundkurs (het basisniveau), Saksen: limieten, de afgeleide en differentieerregels, functieonderzoek, functies uit voorwaarden, optimaliseringsproblemen en regressie, matrices en de methode van Gauss-Jordan, numerieke methoden, vectoren, lijnen en vlakken in de ruimte, kansexperimenten in meerdere stappen en de binomiale verdeling, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Limieten en continuïteit',
          sub: 'Gedrag op oneindig, limiet in een punt, rekenregels voor limieten, continuïteit', when: 'Augustus · september', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Veranderingen en de afgeleide',
          sub: 'Koorde en raaklijn, differentiequotiënt en differentiaalquotiënt, afgeleide functie', when: 'September', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Differentieerregels',
          sub: 'Machtsregel, regel van de constante factor, somregel, eˣ, ln x en sin x, productregel en kettingregel', when: 'September · oktober', ustd: 12 },
        { file: 'lb1-4.html', lb: 'Leergebied 1', k: '1.4', title: 'Functies onderzoeken',
          sub: 'Stijgen en dalen, extremen, buigpunten, symmetrie, polen en asymptoten', when: 'Oktober · november', ustd: 12 },
        { file: 'lb2.html', lb: 'Leergebied 2', k: '2', title: 'Matrices',
          sub: 'Matrixnotatie, vermenigvuldigen, methode van Gauss-Jordan, rotaties', when: 'November · december', ustd: 6 },
        { file: 'lb1-5.html', lb: 'Leergebied 1', k: '1.5', title: 'Functies op maat',
          sub: 'Functies uit voorwaarden, optimaliseringsproblemen, regressie', when: 'December · januari', ustd: 12 },
        { file: 'wb2.html', lb: 'Keuzedeel 2', k: 'W', title: 'Numerieke methoden',
          sub: 'Vergelijkingen grafisch oplossen, bisectiemethode, methode van Newton', when: 'Januari · februari', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Vectoren in de ruimte',
          sub: 'Assenstelsel in de ruimte, rekenen met vectoren, lineaire afhankelijkheid', when: 'Februari · maart', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Lijnen in de ruimte',
          sub: 'Vectorvoorstelling, puntcontrole, snijpunten met de coördinaatvlakken, onderlinge ligging van twee lijnen', when: 'Maart', ustd: 8 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Vlakken',
          sub: 'Vectorvoorstelling, vergelijking zonder parameter, onderlinge ligging van lijn en vlak', when: 'April', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Kansexperimenten in meerdere stappen',
          sub: 'Vaasmodel, productregel en somregel, kruistabel, stochastische onafhankelijkheid, simulatie', when: 'April · mei', ustd: 6 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'De binomiale verdeling',
          sub: 'Herhaalde Bernoulli-experimenten, binomiaalcoëfficiënt, cumulatieve kansen, verwachtingswaarde en spreiding', when: 'Mei · juni', ustd: 12 }
    ]
};
