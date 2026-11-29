/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Berufliches Gymnasium 13" (buch/mathe13/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathe13.html: LB 3 → LB 4 → Wahlpflicht 1 → LB 6 →
 * Abiturvorbereitung; Grundkurs, Abiturjahrgang). Book nl-3 (29.11.2026), the sibling of mathe12-nl. Terms and the Dutch
 * school notation as in tools/buch-nl/README.md and woordenlijst.md. Single source for the table of contents (index.html)
 * and the previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Berufliches Gymnasium 13',
    short: 'Wiskunde 13',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Berufliches Gymnasium (een Duitse school voor de bovenbouw met een beroepsgerichte richting), klas 13, Saksen: integraalrekening, toetsende statistiek met significantietoetsen, analytische meetkunde van lijnen en vlakken in 3D, verdere toepassingen en een hoofdstuk ter voorbereiding op het Abitur, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Primitieve functies',
          sub: 'Terugdifferentiëren, onbepaalde integraal, integratieregels', when: 'Augustus · september', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'De bepaalde integraal',
          sub: 'Gereconstrueerde hoeveelheid, eigenschappen, hoofdstelling', when: 'September', ustd: 8 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Oppervlakten',
          sub: 'Tussen grafiek en x-as, tussen twee grafieken', when: 'Eind september · oktober', ustd: 8 },
        { file: 'lb3-4.html', lb: 'Leergebied 3', k: '3.4', title: 'Numeriek integreren en toepassingen',
          sub: 'Rechthoek- en trapeziummethode, gemengde problemen', when: 'Oktober · november', ustd: 8 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Populatie en steekproef',
          sub: 'Schatten en toetsen, steekproefgemiddelde en -variantie', when: 'November', ustd: 4 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Significantietoetsen',
          sub: 'Hypothesen, kritiek gebied, fout van de 1e en 2e soort', when: 'November · december', ustd: 8 },
        { file: 'wp1-1.html', lb: 'Keuzegebied 1', k: 'W.1', title: 'Lijnen en vlakken',
          sub: 'Vectorvoorstellingen, normaalvector met het uitproduct', when: 'December', ustd: 8 },
        { file: 'wp1-2.html', lb: 'Keuzegebied 1', k: 'W.2', title: 'Vergelijking van een vlak en onderlinge ligging',
          sub: 'Punt, lijn, vlak: ligging, snijpunten, snijpunten met de assen', when: 'Januari', ustd: 8 },
        { file: 'wp1-3.html', lb: 'Keuzegebied 1', k: 'W.3', title: 'Hoeken, prisma’s en piramides',
          sub: 'Hoeken tussen lijnen en vlakken, oppervlakte en inhoud', when: 'Januari', ustd: 4 },
        { file: 'lb6.html', lb: 'Leergebied 6', k: '6', title: 'Verdere toepassingen',
          sub: 'Functies met een parameter, parameters in stelsels, kosten en winst, afstanden', when: 'Eind januari · februari', ustd: 8 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'Fit voor het Abitur',
          sub: 'Checklists en opgaven in Abitur-stijl uit alle drie de jaren', when: 'Februari · april', ustd: 0 }
    ]
};
