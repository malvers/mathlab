/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Berufliches Gymnasium 12 · Leistungskurs"
 * (buch/mathe12lk/), in the order of the school year (Lehrplan Berufliches Gymnasium Mathematik, Sachsen, 2026, Leistungskurs:
 * LB 1 → LB 2 → LB 6 in Jahrgangsstufe 12). Book nl-4 (29.11.2026), the sibling of mathe12-nl. Terms and the Dutch school
 * notation as in tools/buch-nl/README.md and woordenlijst.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Berufliches Gymnasium 12 · Leistungskurs',
    short: 'Wiskunde 12 LK',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Berufliches Gymnasium (een Duitse school voor de bovenbouw met een beroepsgerichte richting), klas 12, Leistungskurs (het verdiepte niveau), Saksen: discrete toevalsvariabelen met cumulatieve verdelingsfunctie en binomiale verdeling, differentiaalrekening van limieten en continuïteit via productregel en kettingregel tot regressie en optimaliseringsproblemen, vectormeetkunde in de ruimte, met bewijzen, labs, 3D-graphics en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Voorwaardelijke kans',
          sub: 'Kansbomen, kruistabellen, de regel van Bayes, onafhankelijkheid', when: 'Augustus · september', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Toevalsvariabelen',
          sub: 'Kansverdeling en cumulatieve verdelingsfunctie, verwachtingswaarde, variantie', when: 'September · oktober', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'De binomiale verdeling',
          sub: 'Bernoulli-experimenten, somteken, gezochte n en p, kengetallen', when: 'Oktober · november', ustd: 20 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Limieten en continuïteit',
          sub: 'Gedrag op oneindig, limiet in een punt, plaatsen waar een functie niet continu is', when: 'November · december', ustd: 10 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'De afgeleide',
          sub: 'Veranderingen, differentiaalquotiënt, lineaire benadering', when: 'December · januari', ustd: 12 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Differentieerregels',
          sub: 'Machtsregel, regel van de constante factor, somregel, eˣ, ln x, sin x, cos x', when: 'Januari', ustd: 12 },
        { file: 'lb2-4.html', lb: 'Leergebied 2', k: '2.4', title: 'Productregel en kettingregel',
          sub: 'Producten en samengestelde functies differentiëren, wortels en e-functies', when: 'Februari', ustd: 12 },
        { file: 'lb2-5.html', lb: 'Leergebied 2', k: '2.5', title: 'Stijgen en dalen, extremen, buigpunten',
          sub: 'Nodige en voldoende voorwaarden, globale extremen', when: 'Februari · maart', ustd: 14 },
        { file: 'lb2-6.html', lb: 'Leergebied 2', k: '2.6', title: 'Grafieken onderzoeken',
          sub: 'Symmetrie, asymptoten, raaklijnen en normalen, problemen in een context', when: 'Maart · april', ustd: 14 },
        { file: 'lb2-7.html', lb: 'Leergebied 2', k: '2.7', title: 'Functies uit voorwaarden en regressie',
          sub: 'Functies opstellen uit voorwaarden, regressiemodellen met hulpmiddelen', when: 'April', ustd: 9 },
        { file: 'lb2-8.html', lb: 'Leergebied 2', k: '2.8', title: 'Optimaliseringsproblemen',
          sub: 'Modelleren, extremen op de rand, gevalsonderscheiding', when: 'Mei', ustd: 12 },
        { file: 'lb6-1.html', lb: 'Leergebied 6', k: '6.1', title: 'Vectoren in de ruimte',
          sub: 'Plaatsvectoren en verbindingsvectoren, lineaire combinaties, zwaartepunten', when: 'Mei · juni', ustd: 12 },
        { file: 'lb6-2.html', lb: 'Leergebied 6', k: '6.2', title: 'Inproduct en hoeken',
          sub: 'Loodrechte stand, hoeken, aantonen en bewijzen met vectoren', when: 'Juni · juli', ustd: 8 }
    ]
};
