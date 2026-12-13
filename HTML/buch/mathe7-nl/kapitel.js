/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Oberschule 7" (buch/mathe7/,
 * Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe7.html: LB 1 → LB 2 →
 * LB 3 → LB 4 → Wahlbereich 3; 4 Ustd./week, 100 + 8 Ustd.). Book nl-16 (13.12.2026). Terms and the Dutch
 * lower-secondary notation as in tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl, mathegy7-nl and
 * mathe7-nl. Single source for the table of contents (index.html) and the previous/next cards at the end of every
 * chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Oberschule 7',
    short: 'Wiskunde OS 7',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Oberschule (een Duitse school voor voortgezet onderwijs in Saksen), klas 7, Realschule-leerweg: procenten en rente, toeval en frequenties, rationale getallen, uitdrukkingen en vergelijkingen, vierhoeken, veelhoeken en prisma\'s met massa en dichtheid, vlakvullingen naar Escher, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Procenten',
          sub: 'Procent als honderdste deel, geheel, deel en percentage, de drie basisopgaven, cirkeldiagrammen', when: 'Augustus · september', ustd: 16 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Procenten in het dagelijks leven en rente',
          sub: 'Prijsverhoging en prijsverlaging, korting en btw, rente per jaar en per dag, samengestelde interest met de spreadsheet', when: 'September · oktober', ustd: 12 },
        { file: 'lb2.html', lb: 'Leergebied 2', k: '2', title: 'Kans en statistiek',
          sub: 'Kansexperimenten, uitkomsten en gebeurtenissen, frequenties en simulatie, kans, statistiek kritisch lezen', when: 'November', ustd: 12 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Rationale getallen',
          sub: 'Negatieve getallen, getallenlijn, tegengestelde en absolute waarde, getalverzamelingen, coördinaten in vier kwadranten', when: 'November · december', ustd: 8 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Rekenen met rationale getallen',
          sub: 'Optellen en aftrekken, vermenigvuldigen, delen en machten, rekenregels en volgorde van de bewerkingen', when: 'December · januari', ustd: 12 },
        { file: 'lb3-3.html', lb: 'Leergebied 3', k: '3.3', title: 'Uitdrukkingen en vergelijkingen',
          sub: 'De waarde van een uitdrukking, vergelijkingen opstellen en oplossen, formules omwerken, verhoudingsvergelijkingen', when: 'Januari', ustd: 8 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Vierhoeken en veelhoeken',
          sub: 'Vierhoeken in je omgeving, vierhoeken construeren, oppervlakte en omtrek, veelhoeken verdelen en vergelijken', when: 'Februari · maart', ustd: 16 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Prisma\'s',
          sub: 'Scheve projectie en uitslag, oppervlakte en inhoud, massa en dichtheid, samengestelde ruimtefiguren en verpakkingen', when: 'April · mei', ustd: 16 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Vlakvullingen',
          sub: 'Vlakvullingen met regelmatige veelhoeken, de hoeken bij een hoekpunt, vlakvullingen naar M. C. Escher', when: 'Juni', ustd: 8 }
    ]
};
