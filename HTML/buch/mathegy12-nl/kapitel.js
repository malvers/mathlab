/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 12" (Grundkurs, buch/mathegy12/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12.html: LB 5 → Wahlbereich 5 → LB 6 → LB 7 → LB 8 → Abitur).
 * Book nl-8 (29.11.2026). Terms and the Dutch school notation as in tools/buch-nl/README.md and woordenlijst.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 12',
    short: 'Wiskunde GY 12',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (in Duitsland de school die naar het Abitur leidt), klas 12, Grundkurs (het basisniveau), Saksen: integraalrekening van primitieven tot oppervlakten tussen grafieken, numeriek integreren, schatten en significantietoetsen, afstanden en hoeken in de ruimte in echt 3D, extreme afstanden, spiegelingen, families van functies en lijnen en training voor het Abitur, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb5-1.html', lb: 'Leergebied 5', k: '5.1', title: 'Primitieven en integreren',
          sub: 'Terugdifferentiëren, basisintegralen, integratieregels, lineaire samenstellingen, CAS', when: 'Augustus · september', ustd: 12 },
        { file: 'lb5-2.html', lb: 'Leergebied 5', k: '5.2', title: 'De bepaalde integraal',
          sub: 'Hoeveelheid uit veranderingssnelheden, boven- en ondersommen, eigenschappen, hoofdstelling, integraalfunctie', when: 'September', ustd: 8 },
        { file: 'lb5-3.html', lb: 'Leergebied 5', k: '5.3', title: 'Oppervlakten',
          sub: 'Oppervlakte tussen grafiek en x-as, tussen twee grafieken, onbekende grenzen, contextopgaven', when: 'September · oktober', ustd: 8 },
        { file: 'wb5.html', lb: 'Keuzegebied 5', k: 'W', title: 'Numeriek integreren',
          sub: 'Geschiedenis van de integraalrekening, rechthoek- en trapeziummethode, nauwkeurigheid', when: 'Oktober · november', ustd: 8 },
        { file: 'lb6.html', lb: 'Leergebied 6', k: '6', title: 'Toetsende statistiek',
          sub: 'Steekproeven, aandelen schatten, gemiddelde en variantie, een- en tweezijdige significantietoetsen', when: 'November', ustd: 12 },
        { file: 'lb7-1.html', lb: 'Leergebied 7', k: '7.1', title: 'Inproduct, uitproduct en normaalvorm',
          sub: 'Hoek en projectie, loodrechte vector en oppervlakte, normaalvorm en vergelijking', when: 'December', ustd: 8 },
        { file: 'lb7-2.html', lb: 'Leergebied 7', k: '7.2', title: 'Snijhoeken',
          sub: 'Lijn en lijn, lijn en vlak, vlak en vlak, hellingen aan lichamen', when: 'Januari', ustd: 8 },
        { file: 'lb7-3.html', lb: 'Leergebied 7', k: '7.3', title: 'Afstanden',
          sub: 'Punt en punt, voetpunt van de loodlijn, afstand punt–vlak, normaalvorm van Hesse, toepassingen', when: 'Januari', ustd: 8 },
        { file: 'lb8-1.html', lb: 'Leergebied 8', k: '8.1', title: 'Extreme afstanden en spiegelingen',
          sub: 'Afstandsfunctie, punt en lijn, punt en kromme, spiegelen in punt en vlak, kortste wegen', when: 'Februari', ustd: 8 },
        { file: 'lb8-2.html', lb: 'Leergebied 8', k: '8.2', title: 'Oppervlakten en families',
          sub: 'Oppervlakten op drie manieren, families van functies en toppenkrommen, families van lijnen, gemengde opgaven', when: 'Maart', ustd: 12 },
        { file: 'abi.html', lb: 'Examen', k: 'A', title: 'Fit voor het Abitur',
          sub: 'Checklists, valkuilen en opgaven in Abiturformaat uit klas 11 en 12', when: 'April', ustd: 0 }
    ]
};
