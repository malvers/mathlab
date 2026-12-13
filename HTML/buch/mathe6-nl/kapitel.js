/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Oberschule 6" (buch/mathe6/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathe6.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 2;
 * 5 Ustd./week, 125 + 10 Ustd.). Book nl-15 (13.12.2026). Terms and the Dutch lower-secondary notation as in
 * tools/buch-nl/README.md and woordenlijst.md, sections mathegy6-nl and mathe6-nl. Single source for the table of contents
 * (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Oberschule 6',
    short: 'Wiskunde OS 6',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Oberschule (een Duitse school in Saksen voor klas 5 tot en met 10, vergelijkbaar met het vmbo), klas 6: gebroken getallen weergeven, omzetten en vergelijken, rekenen met breuken en kommagetallen, verbanden en rekenen via 1, hoeken en driehoeken, oppervlakte en omtrek, ruimtefiguren en hun uitslagen, wiskunde in het dagelijks leven en wiskundige spellen, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Gebroken getallen weergeven',
          sub: 'Verzamelingen, getallenlijn, gelijkwaardige breuken en vereenvoudigen, breuk en kommagetal, vergelijken', when: 'Augustus · september', ustd: 20 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Rekenen met gebroken getallen',
          sub: 'Optellen en aftrekken, vermenigvuldigen en delen, hoofdrekenen en schatten', when: 'September · oktober', ustd: 10 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Rekenregels, gemiddelde en verhaalsommen',
          sub: 'Volgorde van de bewerkingen en handig rekenen, het gemiddelde, vergelijkingen oplossen door na te denken', when: 'Oktober', ustd: 5 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Verbanden weergeven',
          sub: 'Eenduidig, één-op-één, meerduidig, in woorden, tabel, pijlen, grafiek en formule', when: 'November', ustd: 10 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Evenredigheid en rekenen via 1',
          sub: 'Recht en omgekeerd evenredig, quotiënt en product, rekenen via 1, verhaalsommen', when: 'November · december', ustd: 15 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Hoeken en driehoeken',
          sub: 'Hoeken bij lijnen, hoekensom, soorten driehoeken, congruentiegevallen en driehoeksongelijkheid', when: 'Januari', ustd: 15 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Oppervlakte en omtrek',
          sub: 'Driehoek, parallellogram, vlieger en trapezium, samengestelde figuren, problemen oplossen', when: 'Januari · februari', ustd: 15 },
        { file: 'lb4.html', lb: 'Leergebied 4', k: '4', title: 'Ruimtefiguren',
          sub: 'Ruimtefiguren beschrijven, aanzichten, scheve projectie en uitslag, samengestelde ruimtefiguren, rechte prisma\'s', when: 'Maart · april', ustd: 20 },
        { file: 'lb5.html', lb: 'Leergebied 5', k: '5', title: 'Wiskunde in het dagelijks leven',
          sub: 'Strategieën om problemen op te lossen, kansexperimenten en frequenties, als–dan en hoe–hoe', when: 'April · mei', ustd: 15 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Wiskundige spellen',
          sub: 'Tangram en soma-kubus, toren van Hanoi, nim-spellen, dobbelspellen, een eigen spel', when: 'Juni', ustd: 10 }
    ]
};
