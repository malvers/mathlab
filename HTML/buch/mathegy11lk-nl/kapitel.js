/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 11 · Leistungskurs" (buch/mathegy11lk/),
 * in the order of the school year (Stoffverteilungsplan of the Leistungskurs 11, 5 Ustd./week: LB 1 with LB 2 before the conditions part,
 * Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4). The numbers follow the Lehrplan, so chapter 2 comes between 1.4 and 1.5.
 * Book nl-22 (29.11.2026). Terms and the Dutch school notation as in tools/buch-nl/README.md and woordenlijst.md.
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 11 · Leistungskurs',
    short: 'Wiskunde GY 11 LK',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (de Duitse school die naar het Abitur leidt), klas 11, Leistungskurs (het verdiepte niveau), Saksen: limieten en continuïteit, de afgeleide volgens de definitie en lineaire benadering, differentieerregels met bewijs, eigenschappen van functies, matrices met rotaties en productieketens, functies uit voorwaarden, extremen en regressie, numerieke methoden tot en met de dekpuntstelling, vectoren, lijnen en vlakken in alle onderlinge liggingen, het kansbegrip, de regel van Bayes en de binomiale verdeling, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Limieten en continuïteit',
          sub: 'Gedrag op oneindig, limiet in een punt, rekenregels voor limieten, stuksgewijs gedefinieerde functies, continuïteit', when: 'Augustus · september', ustd: 15 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Veranderingen en het begrip afgeleide',
          sub: 'Lineaire benadering, differentiequotiënt en differentiaalquotiënt, afgeleide volgens de definitie, differentieerbaarheid', when: 'September', ustd: 10 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Differentieerregels',
          sub: 'Regels met bewijs, eˣ, ln x en sin x, productregel en kettingregel, het omkeren van differentiëren', when: 'Oktober', ustd: 15 },
        { file: 'lb1-4.html', lb: 'Leergebied 1', k: '1.4', title: 'Functieonderzoek',
          sub: 'Stijgen en dalen, extremen, kromming en buigpunten, symmetrie, polen, scheve asymptoten', when: 'November', ustd: 14 },
        { file: 'lb2.html', lb: 'Leergebied 2', k: '2', title: 'Matrices',
          sub: 'Ax = b, product van passende matrices, methode van Gauss-Jordan, rotaties, productieketens', when: 'November · december', ustd: 6 },
        { file: 'lb1-5.html', lb: 'Leergebied 1', k: '1.5', title: 'Voorwaarden, extremen, regressie',
          sub: 'Functies uit voorwaarden, optimaliseringsproblemen, functievoorschriften door regressie', when: 'December', ustd: 12 },
        { file: 'wb2.html', lb: 'Keuzedeel 2', k: 'W', title: 'Numerieke methoden',
          sub: 'Grafisch oplossen, bisectiemethode, methode van Newton, dekpuntiteratie, stelling van Banach', when: 'Januari', ustd: 10 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Ruimte en vectoren',
          sub: 'Assenstelsel in de ruimte, andere coördinatenstelsels, rekenen met vectoren, rekenregels', when: 'Februari · maart', ustd: 10 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Lineaire afhankelijkheid en lijnen',
          sub: 'Lineaire afhankelijkheid en onafhankelijkheid, lijnen in vectorvoorstelling, onderlinge ligging van twee lijnen', when: 'Maart', ustd: 10 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Vlakken en onderlinge ligging',
          sub: 'Vectorvoorstelling en vergelijking, lijn en vlak, vlak en vlak, snijlijn', when: 'Maart · april', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Kans en tellen',
          sub: 'Statistisch, Laplace, Kolmogorov, simulatie, vaasmodel, productregel en somregel, kruistabel, telmethoden', when: 'April · mei', ustd: 13 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Voorwaardelijke kans en Bayes',
          sub: 'Voorwaardelijke kans, regel van Bayes met boom en kruistabel, stochastische onafhankelijkheid', when: 'Mei', ustd: 8 },
        { file: 'lb4-3.html', lb: 'Leergebied 4', k: '4.3', title: 'De binomiale verdeling',
          sub: 'Herhaalde Bernoulli-experimenten, afleiding van de formule, somteken, verwachtingswaarde, variantie, modelleren', when: 'Mei · juni', ustd: 11 }
    ]
};
