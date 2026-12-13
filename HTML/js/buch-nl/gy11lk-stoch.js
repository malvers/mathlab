/* js/buch-nl/gy11lk-stoch.js — Dutch for the widgets of js/buch-gy11lk-stoch.js.
 * Loaded by the Dutch editions right after js/buch-gy11lk-stoch.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl1-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy11lk-stoch', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // the three examples of umkehrbaum (PRESETS)
        'Schnelltest': 'Sneltest', 'Spamfilter': 'Spamfilter', 'Zwei Maschinen': 'Twee machines', 'Spam': 'spam',
        // book nl-4 mathe12lk-nl:
        // umkehrbaum (lb1-1): the tree and the inverted tree (kansboom, omgekeerde kansboom)
        'von 10 000': 'van 10.000', 'Baumdiagramm: erst A, dann B': 'Kansboom: eerst A, dan B',
        'Umgekehrtes Baumdiagramm: erst B, dann A': 'Omgekeerde kansboom: eerst B, dan A',
        'Dieses Bild braucht js/buch-stochastik.js.': 'Deze afbeelding heeft js/buch-stochastik.js nodig.',
        // galton (lb1-3): Galtonbrett = bord van Galton, Nagelreihen = rijen spijkers, Fach = vakje, Kugel = knikker
        'Nagelreihen $n$': 'Rijen spijkers $n$', 'nach rechts mit $p$': 'naar rechts met $p$', 'Leeren': 'Leegmaken',
        'Relative Häufigkeiten der Fächer im Vergleich mit der Binomialverteilung': 'Relatieve frequenties van de vakjes vergeleken met de binomiale verdeling',
        // book nl-22 mathegy11lk-nl:
        // geburtstag (lb4-1): verjaardagsprobleem
        'Personen $n$': 'Personen $n$', 'Wahrscheinlichkeit für mindestens zwei gleiche Geburtstage in Abhängigkeit von der Zahl der Personen': 'Kans op minstens twee dezelfde verjaardagen als functie van het aantal personen',
        '1000 Klassen simulieren': '1000 klassen simuleren',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // the pieces of the example names that the legend rule below translates as a whole (so check.mjs sees them, too)
        ['kein Spam', 'geen spam'], ['enthält „Gratis“', 'bevat „gratis”'], ['ohne „Gratis“', 'zonder „gratis”'], ['Maschine 1', 'machine 1'],
        ['Maschine 2', 'machine 2'], ['in Ordnung', 'in orde'],
        // book nl-4 mathe12lk-nl:
        // umkehrbaum
        ['Der erste Baum liefert Zähler und Nenner, der umgekehrte Baum zeigt das Ergebnis an seinem oberen Ast hinter $B$.',
            'De eerste kansboom levert teller en noemer, de omgekeerde kansboom laat de uitkomst zien op zijn bovenste tak achter $B$.'],
        ['$: Unter der Bedingung $B$ lässt sich nichts ausrechnen.', '$: onder de voorwaarde $B$ valt er niets uit te rekenen.'],
        ['In Zahlen: Von ', 'In aantallen: van de '], [' Fällen mit „', ' gevallen met „'], ['“ sind ', '” zijn er '],
        // galton
        ['$ für $X \\sim B(', '$ voor $X \\sim B('], ['Mittleres Fach $', 'Gemiddelde vakje $'], ['$, Erwartungswert $n \\cdot p = ', '$, verwachtingswaarde $n \\cdot p = '],
        ['Lass Kugeln fallen: Jede trifft $n$ Nägel und springt jedes Mal mit $p$ nach rechts.',
            'Laat knikkers vallen: elke knikker raakt $n$ spijkers en springt telkens met kans $p$ naar rechts.'],
        ['Galtonbrett mit ', 'Bord van Galton met '], [' Nagelreihen', ' rijen spijkers'],
        [' Kugeln. Balken: relative Häufigkeit je Fach, Punkte: $P(X = k)$ für $X \\sim B(', ' knikkers. Staven: relatieve frequentie per vakje, punten: $P(X = k)$ voor $X \\sim B('],
        // book nl-22 mathegy11lk-nl:
        // geburtstag
        ['$ günstige von $365^{', '$ gunstige van $365^{'], ['$ gleich wahrscheinlichen Ergebnissen, also $P(\\text{alle verschieden}) \\approx ', '$ even waarschijnlijke uitkomsten, dus $P(\\text{alle verschillend}) \\approx '],
        ['$P(\\text{mindestens zwei gleich}) = 1 - ', '$P(\\text{minstens twee gelijk}) = 1 - '], [' In 1000 simulierten Klassen hatten ', ' In 1000 gesimuleerde klassen hadden '],
        [' einen doppelten Geburtstag.', ' een dubbele verjaardag.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // umkehrbaum: the sliders P_A(B), P_{not A}(B) are P(B | A), P(B | not A) in Dutch schools (P_B(A) has its rule in stochastik)
        [/\$P_A\(B\)\$/g, '$P(B \\mid A)$'], [/\$P_\{\\overline\{A\}\}\(B\)\$/g, '$P(B \\mid \\overline{A})$'],
        // book nl-4 mathe12lk-nl:
        // umkehrbaum: the legend "$A$: krank, $\overline{A}$: gesund, $B$: positiv, $\overline{B}$: negativ." with the names of the three examples
        [/\$A\$: (.+?), \$\\overline\{A\}\$: (.+?), \$B\$: (.+?), \$\\overline\{B\}\$: (.+?)\.$/, (m, a, na, b, nb) => {
            const T = { 'krank': 'ziek', 'gesund': 'gezond', 'positiv': 'positief', 'negativ': 'negatief', 'Spam': 'spam', 'kein Spam': 'geen spam',
                'enthält „Gratis“': 'bevat „gratis”', 'ohne „Gratis“': 'zonder „gratis”', 'Maschine 1': 'machine 1', 'Maschine 2': 'machine 2',
                'defekt': 'defect', 'in Ordnung': 'in orde' }, t = x => T[x] || x;
            return '$A$: ' + t(a) + ', $\\overline{A}$: ' + t(na) + ', $B$: ' + t(b) + ', $\\overline{B}$: ' + t(nb) + '.';
        }],
        // umkehrbaum: "In Zahlen: Von 680 Fällen mit „positiv“ sind 190 „krank“." - a Dutch sentence for each of the three examples
        [/In Zahlen: Von (\d[\d .]*?) Fällen mit „(.+?)“ sind (\d[\d .]*?) „(.+?)“\./g, (m, all, b, hit, a) => {
            const T = { 'positiv': ['gevallen met een positieve test', 'ziek'],
                'enthält „Gratis“': ['e-mails met „gratis”', 'spam'],
                'defekt': ['defecte onderdelen', 'van machine 1'] }[b];
            return T ? 'In aantallen: van de ' + all + ' ' + T[0] + ' ' + (T[1] === 'van machine 1' ? (hit === '1' ? 'komt er ' : 'komen er ') : (hit === '1' ? 'is er ' : 'zijn er ')) + hit + ' ' + T[1] + '.'
                : 'In aantallen: van de ' + all + ' gevallen met „' + b + '” zijn er ' + hit + ' „' + a + '”.';
        }],
        // galton: the board in the aria label and the count of balls
        [/Galtonbrett mit (\d+) Nagelreihen/g, (m, n) => 'Bord van Galton met ' + n + (n === '1' ? ' rij' : ' rijen') + ' spijkers'],
        [/(\d[\d .]*?) Kugeln\. Balken: relative Häufigkeit je Fach, Punkte: \$/g, (m, k) => k + (k === '1' ? ' knikker' : ' knikkers') + '. Staven: relatieve frequentie per vakje, punten: $'],
        // book nl-22 mathegy11lk-nl:
        // geburtstag: "Alle 23 Geburtstage verschieden: $…$"
        [/Alle (\d+) Geburtstage verschieden: \$/g, 'Alle $1 verjaardagen verschillend: $'],
    ]
});
