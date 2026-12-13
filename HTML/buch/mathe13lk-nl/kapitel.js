/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Berufliches Gymnasium 13 · Leistungskurs"
 * (buch/mathe13lk/), in the order of the school year (Lehrplan Berufliches Gymnasium Mathematik, Sachsen, version 2026,
 * Leistungskurs Jahrgangsstufe 13: LB 3 → LB 4 → LB 5 → Wahlpflicht 1 or Wahlpflicht 2 → LB 7 → Abiturvorbereitung).
 * Book nl-5 (29.11.2026), the sibling of mathe13-nl and mathe12lk-nl. Terms and the Dutch school notation as in
 * tools/buch-nl/README.md and woordenlijst.md. Single source for the table of contents (index.html) and the previous/next
 * cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Berufliches Gymnasium 13 · Leistungskurs',
    short: 'Wiskunde 13 LK',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Berufliches Gymnasium (een Duitse school voor de bovenbouw met een beroepsgerichte richting), klas 13, Leistungskurs (het vak op verhoogd niveau), Saksen: integraalrekening met de hoofdstelling en omwentelingslichamen, normaal verdeelde toevalsvariabelen, toetsende statistiek, beide keuzegebieden – lijnen en vlakken in de ruimte of matrices met het Leontief-model en populatiemodellen –, verdere toepassingen en een hoofdstuk ter voorbereiding op het Abitur, met labs, simulaties, 3D-graphics en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Primitieve functies',
          sub: 'Terugdifferentiëren, controle, integratieregels, 1/x en ln|x|, CAS', when: 'Augustus · september', ustd: 10 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'De bepaalde integraal en de hoofdstelling',
          sub: 'Gereconstrueerde hoeveelheid, eigenschappen, integraalfunctie, hoofdstelling met bewijs', when: 'September', ustd: 10 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Oppervlakten',
          sub: 'Tussen grafiek en x-as, tussen twee grafieken, oppervlakten met een parameter', when: 'Oktober', ustd: 8 },
        { file: 'lb3-4.html', lb: 'Leergebied 3', k: '3.4', title: 'Numeriek integreren en omwentelingslichamen',
          sub: 'Rechthoek- en trapeziummethode, inhoud bij wenteling om de x-as', when: 'Oktober · november', ustd: 10 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Normaal verdeelde toevalsvariabelen',
          sub: 'Klokkromme, kansdichtheid en verdelingsfunctie, verwachtingswaarde, standaardafwijking, σ-regels', when: 'November', ustd: 12 },
        { file: 'lb5-1.html', lb: 'Leergebied 5', k: '5.1', title: 'Populatie en steekproef',
          sub: 'Schatten en toetsen, steekproefgemiddelde en steekproefvariantie', when: 'December', ustd: 5 },
        { file: 'lb5-2.html', lb: 'Leergebied 5', k: '5.2', title: 'Significantietoetsen',
          sub: 'Eenzijdige en tweezijdige toetsen, kritiek gebied, fout van de 1e en 2e soort, betrouwbaarheid', when: 'December · januari', ustd: 10 },
        { file: 'wp1-1.html', lb: 'Keuzegebied 1', k: 'W1.1', title: 'Lijnen en vlakken',
          sub: 'Vectorvoorstellingen, uitproduct, vergelijking van een vlak, normaalvorm van Hesse', when: 'Januari', ustd: 9 },
        { file: 'wp1-2.html', lb: 'Keuzegebied 1', k: 'W1.2', title: 'Onderlinge ligging en snijhoeken',
          sub: 'Punt, lijn, vlak: snijverzamelingen, snijpunten en snijlijnen met de coördinaatvlakken, snijhoeken', when: 'Januari · februari', ustd: 9 },
        { file: 'wp1-3.html', lb: 'Keuzegebied 1', k: 'W1.3', title: 'Afstanden, prisma’s en piramides',
          sub: 'Afstand punt–vlak, lijn–vlak, vlak–vlak, oppervlakte en inhoud', when: 'Februari', ustd: 7 },
        { file: 'wp2-1.html', lb: 'Keuzegebied 2', k: 'W2.1', title: 'Matrices vermenigvuldigen en inverteren',
          sub: 'Matrixproduct, eenheidsmatrix, inverse matrix, stelsels met de inverse', when: 'Januari', ustd: 8 },
        { file: 'wp2-2.html', lb: 'Keuzegebied 2', k: 'W2.2', title: 'Vervlechtingen en het Leontief-model',
          sub: 'Gozinto-grafen, productie in meerdere stappen, kostprijsberekening, input-outputanalyse', when: 'Januari · februari', ustd: 9 },
        { file: 'wp2-3.html', lb: 'Keuzegebied 2', k: 'W2.3', title: 'Populatiemodellen',
          sub: 'Overgangsmatrices, machten van matrices, limietmatrix en evenwichtsvector, cyclische ontwikkeling', when: 'Februari', ustd: 8 },
        { file: 'lb7-1.html', lb: 'Leergebied 7', k: '7.1', title: 'Bikwadratische vergelijkingen en families van functies',
          sub: 'Substitutie, families, parameter en aantal oplossingen, toppenkrommen', when: 'Februari · maart', ustd: 8 },
        { file: 'lb7-2.html', lb: 'Leergebied 7', k: '7.2', title: 'Parameters en extreme waarden in ruimte en economie',
          sub: 'Stelsels met een parameter, rotatiematrices, kortste afstanden, kosten, opbrengst en winst', when: 'Maart', ustd: 7 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'Fit voor het Abitur',
          sub: 'Checklists, valkuilen en opgaven in Abitur-stijl van de Leistungskurs uit 11, 12 en 13', when: 'Maart · april', ustd: 0 }
    ]
};
