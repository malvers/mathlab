/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 7" (buch/mathegy7/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathegy7.html: LB 1 → LB 2 → LB 3 → LB 4 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book nl-11 (13.12.2026). Terms and the Dutch lower-secondary notation as in
 * tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl and mathegy7-nl. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 7',
    short: 'Wiskunde GY 7',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (een Duitse school die naar het Abitur leidt), klas 7, Saksen: cirkel en lijn, omgeschreven en ingeschreven cirkel, de stelling van Thales en de hoeken bij een cirkel, construeren en problemen oplossen, rationale getallen en het rekenen ermee, vergelijkingen en formules, procenten, prisma\'s en piramides in scheve projectie, uitslag en aanzichten, oppervlakte en inhoud, diagrammen en de Platonische lichamen, met uitslagen die in 3D dichtvouwen, constructies om mee te klikken en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Cirkel en lijn, omgeschreven en ingeschreven cirkel',
          sub: 'Lijn buiten de cirkel, raaklijn en snijlijn, middelloodlijnen en bissectrices in de driehoek', when: 'Augustus · september', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Stellingen bij de cirkel',
          sub: 'Stelling van Thales, omtrekshoek en middelpuntshoek, koordenvierhoek, stelling en bewijs', when: 'September', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Construeren en problemen oplossen',
          sub: 'Schets en constructieplan, raaklijnen vanuit een punt, vooruit- en terugwerken', when: 'September · oktober', ustd: 8 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Rationale getallen',
          sub: 'Negatieve getallen, getallenlijn, absolute waarde en tegengestelde, getalverzamelingen', when: 'Oktober · november', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Rekenen met rationale getallen',
          sub: 'De vier hoofdbewerkingen, tekenregels, rekenregels, machten en wortels', when: 'November · december', ustd: 16 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Vergelijkingen en formules',
          sub: 'Vergelijkingen uit je hoofd en met de balansmethode oplossen, verhaalsommen, formules omwerken', when: 'December · januari', ustd: 16 },
        { file: 'lb2-4.html', lb: 'Leergebied 2', k: '2.4', title: 'Procenten',
          sub: 'Geheel, deel en percentage, korting en btw, toename met en tot, diagrammen', when: 'Februari · maart', ustd: 16 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Prisma\'s en piramides tekenen',
          sub: 'Uitslag, scheve projectie en aanzichten, ware lengte en ware grootte', when: 'April', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Oppervlakte, inhoud en massa',
          sub: 'Prisma\'s en piramides berekenen, samengestelde ruimtefiguren, de afgeknotte piramide', when: 'April · mei', ustd: 8 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Gegevens in beeld',
          sub: 'Staaf-, lijn- en cirkeldiagram, diagrammen in de media kritisch lezen', when: 'Mei', ustd: 4 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Platonische lichamen',
          sub: 'Veelvlakken, waarom er precies vijf regelmatige zijn, de formule van Euler, Plato en Kepler', when: 'Mei · juni', ustd: 8 }
    ]
};
