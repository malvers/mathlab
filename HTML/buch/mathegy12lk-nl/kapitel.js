/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 12 · Leistungskurs" (buch/mathegy12lk/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12lk.html: LB 5 → Wahlbereich 5 → LB 6 → LB 7 → LB 8 → LB 9 → Abitur;
 * 5 Ustd./week). The numbers follow the Lehrplan for the Leistungskurs (5.x = Lernbereich 5 …), the elective is W, the Abitur training A.
 * Book nl-23 (13.12.2026). Terms and the Dutch school notation as in tools/buch-nl/README.md and woordenlijst.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 12 · Leistungskurs',
    short: 'Wiskunde GY 12 LK',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (de Duitse school die naar het Abitur leidt), klas 12, Leistungskurs (het verdiepte niveau), Saksen: integraalrekening met integraalfunctie, hoofdstelling en omwentelingslichamen in echt 3D, numeriek integreren tot en met Simpson, normaal verdeelde toevalsvariabelen en De Moivre-Laplace, schatten en significantietoetsen, afstanden en hoeken in de ruimte met de normaalvorm van Hesse en kruisende lijnen, extremen, spiegelingen, onbegrensde oppervlakten, families en toppenkrommen en training voor het Abitur, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb5-1.html', lb: 'Leergebied 5', k: '5.1', title: 'Primitieven en integreren',
          sub: 'Terugdifferentiëren, basisintegralen, lineaire substitutie, samengestelde functies met CAS', when: 'Augustus · september', ustd: 15 },
        { file: 'lb5-2.html', lb: 'Leergebied 5', k: '5.2', title: 'De bepaalde integraal en de hoofdstelling',
          sub: 'Hoeveelheid uit veranderingssnelheden, natuurkundige grootheden, Riemann-sommen, eigenschappen, integraalfunctie, hoofdstelling met bewijs', when: 'September', ustd: 10 },
        { file: 'lb5-3.html', lb: 'Leergebied 5', k: '5.3', title: 'Oppervlakten en omwentelingslichamen',
          sub: 'Oppervlakte met de x-as en tussen grafieken, inhoud bij wenteling om de x-as, kegel en bol afgeleid', when: 'Oktober', ustd: 10 },
        { file: 'wb5.html', lb: 'Keuzegebied 5', k: 'W', title: 'Numeriek integreren',
          sub: 'Geschiedenis van de integraalrekening, rechthoek- en trapeziummethode, vatenregel van Kepler, Simpson, de methoden vergeleken', when: 'November', ustd: 10 },
        { file: 'lb6.html', lb: 'Leergebied 6', k: '6', title: 'Normaal verdeelde toevalsvariabelen',
          sub: 'Klokkromme van Gauss, kansdichtheid en verdelingsfunctie, verwachtingswaarde en standaardafwijking, σ-regels, De Moivre-Laplace', when: 'November', ustd: 10 },
        { file: 'lb7.html', lb: 'Leergebied 7', k: '7', title: 'Toetsende statistiek',
          sub: 'Steekproeven, aandelen schatten, gemiddelde en variantie, een- en tweezijdige significantietoetsen, betrouwbaarheid', when: 'December', ustd: 15 },
        { file: 'lb8-1.html', lb: 'Leergebied 8', k: '8.1', title: 'Inproduct, uitproduct en normaalvorm van Hesse',
          sub: 'Hoek en projectie, loodrechte vector en oppervlakte, normaalvorm en vergelijking van het vlak, normaalvorm van Hesse voor lijn en vlak', when: 'Januari', ustd: 10 },
        { file: 'lb8-2.html', lb: 'Leergebied 8', k: '8.2', title: 'Snijhoeken',
          sub: 'Lijn en lijn, lijn en vlak, vlak en vlak, hellingen aan lichamen', when: 'Januari', ustd: 5 },
        { file: 'lb8-3.html', lb: 'Leergebied 8', k: '8.3', title: 'Afstanden',
          sub: 'Punt en punt, punt en vlak, lijn en vlak, vlak en vlak, punt en lijn, kruisende lijnen', when: 'Februari', ustd: 10 },
        { file: 'lb9-1.html', lb: 'Leergebied 9', k: '9.1', title: 'Extreme afstanden, hoeken en spiegelingen',
          sub: 'Afstandsfunctie, punt en kromme, grootste gezichtshoek, spiegelen in punt en vlak, kortste wegen', when: 'Februari · maart', ustd: 10 },
        { file: 'lb9-2.html', lb: 'Leergebied 9', k: '9.2', title: 'Oppervlakten, dichtheid, families en toppenkrommen',
          sub: 'Oppervlakten op drie manieren, onbegrensde oppervlakten, dichtheid en kans, families van functies, toppenkrommen, families van lijnen en vlakken', when: 'Maart', ustd: 10 },
        { file: 'abi.html', lb: 'Examen', k: 'A', title: 'Fit voor het Abitur',
          sub: 'Checklists, valkuilen en opgaven in Abiturformaat van de Leistungskurs uit klas 11 en 12', when: 'April', ustd: 0 }
    ]
};
