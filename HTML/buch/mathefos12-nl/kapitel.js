/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Fachoberschule 12" (buch/mathefos12/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathefos12.html: LB 1 → LB 2 → LB 3 → LB 4 → FHR-Prüfung →
 * Wahlbereich 3; 4 Ustd./week). Book nl-7 (29.11.2026). Terms and the Dutch school notation as in tools/buch-nl/README.md and
 * woordenlijst.md. Single source for the table of contents (index.html) and the previous/next cards at the end of every
 * chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Fachoberschule 12',
    short: 'Wiskunde FOS 12',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Fachoberschule (een Duitse beroepsgerichte school voor klas 11 en 12), klas 12, Saksen: vectoren, lijnen en vlakken in de ruimte in echt 3D, differentiaalrekening van limieten tot optimaliseringsproblemen, integraalrekening, gebroken functies en exponentiële functies, training voor het FHR-examen en een keuzegebied met CAS, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Vectoren en inproduct',
          sub: 'Pijlen in de ruimte, lengte, rekenen met vectoren, hoeken en loodrechte stand', when: 'Augustus · september', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Lijnen in de ruimte',
          sub: 'Vectorvoorstelling, ligt het punt erop?, snijpunten met de coördinaatvlakken, onderlinge ligging, snijhoek', when: 'September', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Vlakken in de ruimte',
          sub: 'Vectorvoorstelling en vergelijking, uitproduct, lijn en vlak', when: 'September · oktober', ustd: 8 },
        { file: 'lb1-4.html', lb: 'Leergebied 1', k: '1.4', title: 'Loodlijn, afstand en oppervlakte',
          sub: 'Voetpunt van de loodlijn, afstand punt–vlak, oppervlakten, gemengde toepassingen', when: 'Oktober · november', ustd: 6 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Limieten en veranderingen',
          sub: 'Rijen, gedrag op oneindig, continuïteit, gemiddelde en momentane snelheid', when: 'November', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'De afgeleide',
          sub: 'Differentiaalquotiënt, differentieerregels, kettingregel, raaklijn en normaal', when: 'November · december', ustd: 12 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Functieonderzoek',
          sub: 'Nulpunten, symmetrie, stijgen en dalen, toppen en buigpunten, het volledige schema', when: 'December · januari', ustd: 8 },
        { file: 'lb2-4.html', lb: 'Leergebied 2', k: '2.4', title: 'Families, voorwaarden en optimaliseren',
          sub: 'Snij- en raakpunten, families van functies, functies uit voorwaarden, optimaliseren', when: 'Januari', ustd: 7 },
        { file: 'lb3.html', lb: 'Leergebied 3', k: '3', title: 'Integraalrekening',
          sub: 'Primitieven, bepaalde integraal, hoofdstelling, oppervlakte tussen grafieken', when: 'Februari · maart', ustd: 10 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Gebroken functies',
          sub: 'Polen en perforaties, asymptoten, quotiëntregel, volledig onderzoek', when: 'Maart', ustd: 12 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Exponentiële functies met grondtal e',
          sub: 'Het getal e, exponentiële vergelijkingen, differentiëren met kettingregel en productregel, groei', when: 'April', ustd: 13 },
        { file: 'fhr.html', lb: 'Examen', k: 'P', title: 'Fit voor het FHR-examen',
          sub: 'Checklists en opgaven in examenformaat uit alle leergebieden', when: 'Mei', ustd: 0 },
        { file: 'wb3.html', lb: 'Keuzegebied 3', k: 'W', title: 'Differentiaal- en integraalrekening met CAS',
          sub: 'Families met twee parameters, functies in stukken, regressie, vooruitblik centrale projectie', when: 'Juni', ustd: 8 }
    ]
};
