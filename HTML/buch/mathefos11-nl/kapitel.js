/* kapitel.js — the chapters of the Dutch edition (the Netherlands) of "Mathematik · Fachoberschule 11" (buch/mathefos11/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathefos11.html: LB 1 → LB 2 → Wahlbereich 2, then the
 * outlooks of Wahlbereich 1 and 3; 3 Ustd./week). Book nl-6 (29.11.2026). Terms and the Dutch school notation as in
 * tools/buch-nl/README.md and woordenlijst.md. Single source for the table of contents (index.html) and the previous/next
 * cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Wiskunde · Fachoberschule 11',
    short: 'Wiskunde FOS 11',
    lang: 'nl',
    druck: false,
    description: 'Interactief leerboek wiskunde voor de Fachoberschule (een Duitse beroepsgerichte school), klas 11, Saksen: formules, lineaire en kwadratische functies, vergelijkingen, ongelijkheden en stelsels, veeltermfuncties, kansen, combinatoriek en herhaalde Bernoulli-experimenten, financiële wiskunde en een vooruitblik op complexe getallen en schakelalgebra, met labs, simulaties en zelftoetsen met directe feedback.',
    chapters: [
        { file: 'lb1-1.html', lb: 'Leergebied 1', k: '1.1', title: 'Getallen, formules en herleiden',
          sub: 'Getalverzamelingen, formules omwerken, absolute waarde, bijzondere producten, procenten, machten', when: 'Augustus · september', ustd: 6 },
        { file: 'lb1-2.html', lb: 'Leergebied 1', k: '1.2', title: 'Functies en lineaire functies',
          sub: 'Het begrip functie, richtingscoëfficiënt en startgetal, vergelijkingen van lijnen, hellingshoek', when: 'September', ustd: 9 },
        { file: 'lb1-3.html', lb: 'Leergebied 1', k: '1.3', title: 'Lineaire vergelijkingen en ongelijkheden',
          sub: 'Equivalente bewerkingen, oplossingsverzamelingen, gebroken vergelijkingen', when: 'Oktober', ustd: 6 },
        { file: 'lb1-4.html', lb: 'Leergebied 1', k: '1.4', title: 'Lijnen en stelsels lineaire vergelijkingen',
          sub: 'Parameters, onderlinge ligging, drie oplosmethoden, toepassingen', when: 'November', ustd: 9 },
        { file: 'lb1-5.html', lb: 'Leergebied 1', k: '1.5', title: 'Kwadratische functies en vergelijkingen',
          sub: 'Topvorm en standaardvorm, abc-formule, som en product', when: 'December', ustd: 6 },
        { file: 'lb1-6.html', lb: 'Leergebied 1', k: '1.6', title: 'Parabolen op maat',
          sub: 'Lineaire factoren, functievoorschriften uit voorwaarden, parameters met gevalsonderscheiding', when: 'Januari', ustd: 6 },
        { file: 'lb1-7.html', lb: 'Leergebied 1', k: '1.7', title: 'Veeltermfuncties',
          sub: 'Ontbinden in lineaire factoren, substitutie, multipliciteit, verloop van de grafiek', when: 'Januari', ustd: 3 },
        { file: 'lb2-1.html', lb: 'Leergebied 2', k: '2.1', title: 'Toeval en kans',
          sub: 'Uitkomsten en gebeurtenissen, wet van de grote aantallen, Laplace, gebeurtenissen combineren', when: 'Februari · maart', ustd: 9 },
        { file: 'lb2-2.html', lb: 'Leergebied 2', k: '2.2', title: 'Kansexperimenten in meerdere stappen',
          sub: 'Onafhankelijkheid, kansbomen, productregel en somregel, toepassingen', when: 'Maart', ustd: 9 },
        { file: 'lb2-3.html', lb: 'Leergebied 2', k: '2.3', title: 'Tellen, vaasmodel en herhaalde Bernoulli-experimenten',
          sub: 'Vermenigvuldigingsregel, permutaties, variaties, combinaties, formule van Bernoulli', when: 'April', ustd: 12 },
        { file: 'wb2.html', lb: 'Keuzegebied 2', k: 'W', title: 'Financiële wiskunde',
          sub: 'Samengestelde interest, spaarplannen, lineaire aflossing en annuïteiten', when: 'Mei', ustd: 6 },
        { file: 'exkurse.html', lb: 'Vooruitblik', k: 'E', title: 'Complexe getallen en schakelalgebra',
          sub: 'Keuzegebied 1 en 3 als excursies: het complexe vlak, waarheidstabellen, schakelingen', when: 'Juni', ustd: 0 }
    ]
};
