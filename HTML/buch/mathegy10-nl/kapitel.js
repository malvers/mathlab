/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Gymnasium 10" (buch/mathegy10/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathegy10.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich;
 * 4 Ustd./week). Book nl-20 (13.12.2026). Terms and the Dutch upper-secondary notation (havo/vwo 4) as in
 * tools/buch-nl/README.md and woordenlijst.md, section mathegy10-nl. Single source for the table of contents (index.html)
 * and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Gymnasium 10',
    short: 'Wiskunde GY 10',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor het Gymnasium (een Duitse school die naar het Abitur leidt), klas 10, Saksen: groei en exponentiële functies, periodieke verschijnselen en de sinusfunctie, toevalsvariabelen, verwachtingswaarde en eerlijke spellen, sinusregel en cosinusregel, logaritmen en exponentiële vergelijkingen, de tangens, functies in overzicht, rijen en limieten, rente en complexe getallen, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Groei en exponentiële functies',
          sub: 'Lineair, exponentieel, begrensd, recursief en direct, parameters en regressie', when: 'Augustus · september', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Periodieke verschijnselen en de sinusfunctie',
          sub: 'Periode, amplitude, evenwichtsstand, graden en radialen, parameters van de sinusfunctie', when: 'September · oktober', ustd: 10 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Toevalsvariabelen en de regels van de kansboom',
          sub: 'Kansverdelingen, staafdiagram, „precies k”, „minstens k”, „hoogstens k”', when: 'November', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Verwachtingswaarde en eerlijke spellen',
          sub: 'Verwachtingswaarde, variantie en standaardafwijking, eerlijke en oneerlijke spellen', when: 'November', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Leergebied 3', k: '3.1', title: 'Sinusregel, cosinusregel en oppervlakte',
          sub: 'Willekeurige driehoeken, het dubbelzinnige geval, Pythagoras als bijzonder geval, de oppervlakteformule met de sinus', when: 'December', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Leergebied 3', k: '3.2', title: 'Berekeningen aan driehoeken en ruimtefiguren',
          sub: 'Oplosplan, landmeten, piramide en kegel, realistische problemen', when: 'Januari', ustd: 8 },
        { file: 'lb4-1.html', lb: 'Leergebied 4', k: '4.1', title: 'Inverse functie en logaritme',
          sub: 'Omkeerbaarheid, spiegelen in de lijn y = x, de logaritme, rekenregels voor logaritmen', when: 'Januari · februari', ustd: 12 },
        { file: 'lb4-2.html', lb: 'Leergebied 4', k: '4.2', title: 'Logaritmische functies en exponentiële vergelijkingen',
          sub: 'Grafiek en eigenschappen, exponentiële vergelijkingen, verdubbelingstijd en halveringstijd', when: 'Maart', ustd: 8 },
        { file: 'lb4-3.html', lb: 'Leergebied 4', k: '4.3', title: 'Functies combineren, samenstellen en de tangensfunctie',
          sub: 'Som, product, quotiënt, binnenste en buitenste functie, de tangens met zijn verticale asymptoten', when: 'Maart', ustd: 8 },
        { file: 'lb4-4.html', lb: 'Leergebied 4', k: '4.4', title: 'Functies in overzicht',
          sub: 'Soorten functies ordenen, profielen, grafieken schetsen zonder hulpmiddelen', when: 'April', ustd: 8 },
        { file: 'lb4-5.html', lb: 'Leergebied 4', k: '4.5', title: 'Rijen en limieten',
          sub: 'Direct en recursief, monotonie, begrensdheid, limiet, de cirkel in parametervoorstelling', when: 'April', ustd: 6 },
        { file: 'lb5.html', lb: 'Leergebied 5', k: '5', title: 'Rente',
          sub: 'Rente en samengestelde interest, lening en aflossingsschema, wat een lening echt kost', when: 'Mei', ustd: 4 },
        { file: 'wb.html', lb: 'Keuzedeel', k: 'K', title: 'Complexe getallen',
          sub: 'Imaginaire eenheid, rekenen in ℂ, het complexe vlak, modulus en argument', when: 'Mei · juni', ustd: 8 }
    ]
};
