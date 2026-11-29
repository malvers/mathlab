/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 6" (buch/mathegy6/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathegy6.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book nl-10 (29.11.2026). Terms and the Dutch lower-secondary notation as in
 * tools/buch-nl/README.md and woordenlijst.md, section mathegy6-nl. Single source for the table of contents (index.html)
 * and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 6',
    short: 'Wiskunde GY 6',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (een Duitse school die naar het Abitur leidt), klas 6, Saksen: breuken, kommagetallen en procenten, rekenen met breuken, vergelijkingen en verhaalsommen, verbanden en de verhoudingstabel, driehoeken en vierhoeken met de hoekensom, congruentie en oppervlakte, prisma\'s, delen van een geheel en priemgetallen, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Breuken, kommagetallen en procenten',
          sub: 'Drie manieren om een getal te schrijven, eindig of repeterend, verzamelingen en getalverzamelingen', when: 'Augustus · september', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Rekenen met breuken en kommagetallen',
          sub: 'Optellen, aftrekken, vermenigvuldigen en delen met breuken en kommagetallen', when: 'September', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Rekenregels, vergelijkingen en verhaalsommen',
          sub: 'Volgorde van bewerkingen en handig rekenen, vergelijkingen en ongelijkheden oplossen door na te denken, verhaalsommen met een plan', when: 'Oktober · november', ustd: 10 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Verbanden',
          sub: 'Meerduidig, eenduidig, één-op-één, tabel, diagram en formule, absolute en relatieve frequenties', when: 'November · december', ustd: 12 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Evenredige verbanden',
          sub: 'Recht en omgekeerd evenredig, gelijke quotiënten en gelijke producten, grafieken, verhoudingstabel', when: 'December · januari', ustd: 12 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Hoekensom en congruentie',
          sub: 'Hoekensom van een driehoek met bewijs, definitie en stelling, congruentiegevallen, driehoeken construeren', when: 'Januari · februari', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Stellingen en bijzondere lijnen in de driehoek',
          sub: 'Gelijkbenige driehoek, zijden en hoeken, driehoeksongelijkheid, middelloodlijnen, bissectrices, hoogtelijnen, zwaartelijnen', when: 'Maart', ustd: 8 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Oppervlakte en het huis van de vierhoeken',
          sub: 'Parallellogram, driehoek, trapezium en vlieger, samengestelde figuren, vierhoeken ordenen', when: 'Maart · april', ustd: 10 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Prisma\'s',
          sub: 'Eigenschappen, schuin aanzicht en uitslag, oppervlakte en inhoud, project verpakkingsafval', when: 'April · mei', ustd: 12 },
        { file: 'lb5.html', lb: 'Leergebied 5', k: '5', title: 'Verbinden: delen van een geheel',
          sub: 'Breuk en procent, cirkeldiagrammen, delen van oppervlakten en inhouden', when: 'Mei', ustd: 4 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Priemgetallen',
          sub: 'Zeef van Eratosthenes, ontbinden in priemfactoren, oneindig veel priemgetallen, cryptografie', when: 'Mei · juni', ustd: 8 }
    ]
};
