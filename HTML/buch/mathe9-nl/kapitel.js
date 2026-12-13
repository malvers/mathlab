/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Oberschule 9" (buch/mathe9/,
 * Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe9.html: LB 1 → LB 2 →
 * LB 3 → Wahlpflichtbereich 1 → LB 4; 4 Ustd./week, 100 + 8 Ustd.). Book nl-18 (13.12.2026). Terms and the Dutch
 * lower-secondary notation as in tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl … mathegy9-nl and
 * mathe5-nl … mathe9-nl. Single source for the table of contents (index.html) and the previous/next cards at the end of
 * every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Oberschule 9',
    short: 'Wiskunde OS 9',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Oberschule (een Duitse school voor voortgezet onderwijs in Saksen), klas 9, Realschule-leerweg: de stelling van Pythagoras en haar omkering, sinus, cosinus en tangens, toepassingen met rechthoekige driehoeken, piramide, kegel en bol, samengestelde ruimtefiguren, kwadratische functies en vergelijkingen met de abc-formule, de gulden snede en beschrijvende statistiek met een eigen project, met interactieve onderdelen om uit te proberen en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'De stelling van Pythagoras',
          sub: 'Schuine zijde en rechthoekszijden, zijden en hoogten berekenen, afstanden in het assenstelsel, omkering en knopentouw', when: 'Augustus · september', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Sinus, cosinus en tangens',
          sub: 'Verhoudingen van zijden in een rechthoekige driehoek, zijden en hoeken berekenen met de rekenmachine', when: 'September', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Rechthoekige driehoeken in het dagelijks leven',
          sub: 'Hellingspercentage en hellingshoek, ladder, dak en spankabel, opdelen in deelproblemen', when: 'September · oktober', ustd: 8 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'De piramide',
          sub: 'Uitslag, scheve projectie en aanzichten, hoogte, apothema en opstaande ribbe, oppervlakte, inhoud en massa', when: 'November', ustd: 12 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Kegel en bol',
          sub: 'Beschrijvende lijn, de mantel als cirkelsector, oppervlakte en inhoud van kegel en bol, derdemachtswortel', when: 'December', ustd: 12 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Samengestelde ruimtefiguren',
          sub: 'Torens, silo\'s, werkstukken en vaten opdelen, inhoud, oppervlakte en materiaalverbruik', when: 'Januari', ustd: 4 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Kwadratische functies',
          sub: 'Standaardparabool, y = a × x² + c, topvorm y = (x − p)² + q, standaardvorm en kwadraatafsplitsen', when: 'Januari · februari · maart', ustd: 16 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Kwadratische vergelijkingen',
          sub: 'Oplossen zonder formule, de abc-formule en de discriminant, nulpunten, snijpunten en toepassingen', when: 'Maart', ustd: 12 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'De gulden snede',
          sub: 'Verdeelverhouding en het getal Φ, constructie, getallen van Fibonacci, kunst, architectuur en natuur', when: 'April', ustd: 8 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Beschrijvende statistiek',
          sub: 'Gegevens in de media, gemiddelde, mediaan en modus, spreidingsbreedte, een eigen statistiekproject', when: 'Mei · juni', ustd: 16 }
    ]
};
