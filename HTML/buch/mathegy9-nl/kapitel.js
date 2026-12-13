/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 9" (buch/mathegy9/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathegy9.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich;
 * 4 Ustd./week, 104 + 8 Ustd.). Book nl-13 (13.12.2026). Terms and the Dutch lower-secondary notation as in
 * tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl, mathegy7-nl, mathegy8-nl and mathegy9-nl. Single source
 * for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet
 * (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 9',
    short: 'Wiskunde GY 9',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (een Duitse school die naar het Abitur leidt), klas 9, Saksen: machten en wortels, machtsfuncties, kwadratische functies en vergelijkingen, optimaliseringsproblemen, cirkel, cilinder en bol, de stelling van Pythagoras en verwante stellingen, goniometrie in de rechthoekige driehoek, piramide en kegel, data verwerken en de gulden snede, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Machten en wortels',
          sub: 'Machtsverheffen en worteltrekken, rekenregels voor machten met rationale exponenten, wortelvergelijkingen', when: 'Augustus · september', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Machtsfuncties',
          sub: 'Gehele en rationale exponenten, symmetrie, nulpunten en polen, asymptoten', when: 'September', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Parameters en kwadratische functies',
          sub: 'Vermenigvuldigen, verschuiven, spiegelen, standaardvorm en topvorm, kwadraatafsplitsen', when: 'Oktober', ustd: 8 },
        { file: 'lb1-4.html', lb: 'Leergebied 1', k: '1.4', title: 'Kwadratische vergelijkingen en extreme waarden',
          sub: 'abc-formule, discriminant, som en product, optimaliseringsproblemen met de top', when: 'November', ustd: 16 },
        { file: 'lb2.html', lb: 'Leergebied 2', k: '2', title: 'Cirkel, cilinder en bol',
          sub: 'Cirkelboog en cirkelsector, oppervlakte, inhoud en massa, Archimedes', when: 'December', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'De stelling van Pythagoras en verwante stellingen',
          sub: 'Stelling en bewijs, lengtes in het vlak en in de ruimte, hoogtestelling en rechthoekszijdestelling, omkering', when: 'Januari · februari', ustd: 16 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Goniometrie in de rechthoekige driehoek',
          sub: 'Sinus, cosinus en tangens, zijden en hoeken, oppervlaktes, regelmatige veelhoeken en π', when: 'Februari · maart', ustd: 12 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Piramide en kegel',
          sub: 'Oppervlakte en inhoud, project landmeten', when: 'Maart', ustd: 4 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Data verwerken',
          sub: 'Modus, mediaan, gemiddelde, spreiding, histogrammen, statistische trucs', when: 'April', ustd: 12 },
        { file: 'lb5.html', lb: 'Leergebied 5', k: '5', title: 'Wiskunde en moderne rekentechniek',
          sub: 'Een praktisch probleem oplossen met een spreadsheet en CAS', when: 'Mei', ustd: 4 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'De gulden snede',
          sub: 'Afleiding, constructie, pentagram, kunst en architectuur', when: 'Mei · juni', ustd: 8 }
    ]
};
