/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Oberschule 8" (buch/mathe8/,
 * Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe8.html: LB 1 → LB 2 →
 * LB 3 → LB 4 → LB 5 → LB 6 → Wahlpflichtbereich 1; 4 Ustd./week, 100 + 8 Ustd.). Book nl-17 (13.12.2026). Terms and the
 * Dutch lower-secondary notation as in tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl, mathegy8-nl,
 * mathe7-nl and mathe8-nl. Single source for the table of contents (index.html) and the previous/next cards at the end of
 * every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Oberschule 8',
    short: 'Wiskunde OS 8',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Oberschule (een Duitse school voor voortgezet onderwijs in Saksen), klas 8, Realschule-leerweg: uitdrukkingen herleiden, lineaire vergelijkingen en formules, functies, lineaire functies en stelsels met tariefvergelijkingen, de cirkel en de stelling van Thales, de cilinder, gelijkvormigheid en vermenigvuldiging vanuit een punt, kansexperimenten met een kansboom, wiskunde in het dagelijks leven met huur, stroom en bouwkosten, en de fiets, met interactieve onderdelen om uit te proberen en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Uitdrukkingen herleiden',
          sub: 'De waarde van een uitdrukking en formules, herleiden, haakjes wegwerken en buiten haakjes halen', when: 'Augustus · september', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Lineaire vergelijkingen en formules',
          sub: 'De balansmethode, geen of oneindig veel oplossingen, formules omwerken, verhaalsommen', when: 'September', ustd: 8 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Functies',
          sub: 'Eenduidige verbanden, invoerwaarde en functiewaarde, domein en bereik, recht evenredige functies', when: 'Oktober', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Lineaire functies',
          sub: 'y = ax + b, richtingscoëfficiënt en startgetal, nulpunten, de formule bij twee punten', when: 'November', ustd: 8 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Stelsels van lineaire vergelijkingen',
          sub: 'Grafisch en algebraïsch oplossen, oplosbaarheid, tarieven en prijzen vergelijken', when: 'November · december', ustd: 10 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'De cirkel',
          sub: 'Cirkel en lijn, de stelling van Thales, omtrek en oppervlakte, het getal π, de cirkelring', when: 'December · januari', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'De cilinder',
          sub: 'Uitslag, aanzichten en scheve projectie, oppervlakte, inhoud en massa van cilinders en holle cilinders', when: 'Januari', ustd: 6 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Gelijkvormigheid',
          sub: 'Vermenigvuldigen vanuit een punt en schaal, hoofdkenmerk hh, lengtes, oppervlaktes en inhouden, congruentie', when: 'Maart', ustd: 14 },
        { file: 'lb5.html', lb: 'Leergebied 5', k: '5', title: 'Toevallige gebeurtenissen',
          sub: 'Simuleren, kansboom met productregel en somregel, met en zonder terugleggen, slim tellen', when: 'April', ustd: 14 },
        { file: 'lb6.html', lb: 'Leergebied 6', k: '6', title: 'Wiskunde in het dagelijks leven',
          sub: 'Huur en servicekosten, de jaarafrekening van stroom en water, bouwkosten, aanbiedingen en rente vergelijken', when: 'Mei · juni', ustd: 12 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'De fiets',
          sub: 'Inch en bandenmaat, omtrek van het wiel, overbrenging, trapfrequentie en snelheid', when: 'Juni', ustd: 8 }
    ]
};
