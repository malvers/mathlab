/* js/buch-uk/gy11lk-stoch.js — Ukrainian for the widgets of js/buch-gy11lk-stoch.js.
 * Loaded by the Ukrainian editions right after js/buch-gy11lk-stoch.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy11lk-stoch.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy11lk-stoch', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // the three examples of umkehrbaum (PRESETS): Schnelltest = експрес-тест, Spamfilter = спам-фільтр, Maschine = верстат
        'Schnelltest': 'Експрес-тест', 'Spamfilter': 'Спам-фільтр', 'Zwei Maschinen': 'Два верстати', 'Spam': 'спам',
        // book uk-16 mathe12lk-uk:
        // book uk-22 mathegy11lk-uk:
        // geburtstag (lb4-1): Geburtstagsproblem = парадокс днів народження
        'Personen $n$': 'Кількість осіб $n$',
        'Wahrscheinlichkeit für mindestens zwei gleiche Geburtstage in Abhängigkeit von der Zahl der Personen': 'Ймовірність принаймні двох однакових днів народження залежно від кількості осіб',
        // umkehrbaum (lb4-2): Baumdiagramm = дерево ймовірностей, umgekehrter Baum = обернене дерево, natürliche Häufigkeiten = природні частоти
        'Dieses Bild braucht js/buch-stochastik.js.': 'Для цього рисунка потрібен js/buch-stochastik.js.', 'von 10 000': 'із 10 000',
        'Baumdiagramm: erst A, dann B': 'Дерево ймовірностей: спочатку A, потім B', 'Umgekehrtes Baumdiagramm: erst B, dann A': 'Обернене дерево: спочатку B, потім A',
        // galton (lb4-3): Galtonbrett = дошка Гальтона, Nagelreihe = ряд цвяхів, Fach = комірка, Kugel = кулька
        'Nagelreihen $n$': 'Ряди цвяхів $n$', 'nach rechts mit $p$': 'праворуч з імовірністю $p$',
        'Relative Häufigkeiten der Fächer im Vergleich mit der Binomialverteilung': 'Відносні частоти комірок у порівнянні з біноміальним розподілом',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // the pieces of the example names (the legend of umkehrbaum)
        ['kein Spam', 'не спам'], ['enthält „Gratis“', 'містить «Безкоштовно»'], ['ohne „Gratis“', 'без «Безкоштовно»'], ['Maschine 1', 'верстат 1'],
        ['Maschine 2', 'верстат 2'], ['in Ordnung', 'справна'],
        // book uk-16 mathe12lk-uk:
        // book uk-22 mathegy11lk-uk:
        // geburtstag ("Alle 23 Geburtstage verschieden: $" and the simulation sentence have their rules below)
        ['1000 Klassen simulieren', 'Змоделювати 1000 класів'],
        ['$ günstige von $365^{', '$ сприятливих із $365^{'],
        ['}$ gleich wahrscheinlichen Ergebnissen, also $P(\\text{alle verschieden}) \\approx ', '}$ однаково ймовірних наслідків, отже, $P(\\text{усі різні}) \\approx '],
        ['$P(\\text{mindestens zwei gleich}) = 1 - ', '$P(\\text{принаймні двоє однакові}) = 1 - '],
        // umkehrbaum (the legend and "In Zahlen: …" have their rules below)
        ['Der erste Baum liefert Zähler und Nenner, der umgekehrte Baum zeigt das Ergebnis an seinem oberen Ast hinter $B$.',
            'Перше дерево дає чисельник і знаменник, а обернене показує результат на своїй верхній гілці після $B$.'],
        ['$: Unter der Bedingung $B$ lässt sich nichts ausrechnen.', '$: за умови $B$ нічого обчислити не можна.'],
        // galton (the aria label and the count of balls have their rules below)
        ['Mittleres Fach $', 'Середній номер комірки $'], ['$, Erwartungswert $n \\cdot p = ', '$, математичне сподівання $n \\cdot p = '],
        ['Lass Kugeln fallen: Jede trifft $n$ Nägel und springt jedes Mal mit $p$ nach rechts.',
            'Випускай кульки: кожна вдаряється об $n$ цвяхів і щоразу з імовірністю $p$ відскакує праворуч.'],
        // galton: fallbacks of the two rules below for the source pieces (the rules see the whole sentence first)
        ['Galtonbrett mit ', 'Дошка Гальтона з '], [' Nagelreihen', ' рядами цвяхів'],
        [' Kugeln. Balken: relative Häufigkeit je Fach, Punkte: $P(X = k)$ für $X \\sim B(', ' кульок. Стовпчики: відносна частота кожної комірки, точки: $P(X = k)$ для $X \\sim B('],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // book uk-16 mathe12lk-uk:
        // book uk-22 mathegy11lk-uk:
        // geburtstag: the number of persons without a plural form, the simulation sentence in Ukrainian word order
        [/Alle (\d+) Geburtstage verschieden: \$/g, 'Усі дні народження різні ($$n = $1$$): $$'],
        [/ In 1000 simulierten Klassen hatten (\S+) einen doppelten Geburtstag\./g, ' Із 1000 змодельованих класів у $1 був спільний день народження.'],
        // umkehrbaum: the legend "$A$: krank, $\overline{A}$: gesund, $B$: positiv, $\overline{B}$: negativ." with the names of the three examples
        [/\$A\$: (.+?), \$\\overline\{A\}\$: (.+?), \$B\$: (.+?), \$\\overline\{B\}\$: (.+?)\.$/, (m, a, na, b, nb) => {
            const T = { 'krank': 'хворий', 'gesund': 'здоровий', 'positiv': 'позитивний', 'negativ': 'негативний', 'Spam': 'спам', 'kein Spam': 'не спам',
                'enthält „Gratis“': 'містить «Безкоштовно»', 'ohne „Gratis“': 'без «Безкоштовно»', 'Maschine 1': 'верстат 1', 'Maschine 2': 'верстат 2',
                'defekt': 'бракована', 'in Ordnung': 'справна' }, t = x => T[x] || x;
            return '$A$: ' + t(a) + ', $\\overline{A}$: ' + t(na) + ', $B$: ' + t(b) + ', $\\overline{B}$: ' + t(nb) + '.';
        }],
        // umkehrbaum: "In Zahlen: Von 680 Fällen mit „positiv“ sind 190 „krank“." - a Ukrainian sentence for each of the three examples
        [/In Zahlen: Von (\d[\d.\s\u00a0\u202f]*?) Fällen mit „(.+?)“ sind (\d[\d.\s\u00a0\u202f]*?) „(.+?)“\./g, (m, all, b, hit, a) => {
            const T = { 'positiv': 'позитивних результатів', 'enthält „Gratis“': 'листів зі словом «Безкоштовно»', 'defekt': 'бракованих деталей' }[b];
            const W = { 'krank': 'у хворих', 'Spam': 'спам', 'Maschine 1': 'з верстата 1' }[a];
            return T && W ? 'У числах: із ' + all + ' ' + T + ' ' + hit + ' — ' + W + '.' : 'У числах: із ' + all + ' випадків «' + b + '» ' + hit + ' — «' + a + '».';
        }],
        // galton: the board in the aria label ("з 1 рядом / з 8 рядами цвяхів") and the count of balls with its plural (1 кулька, 2 кульки, 5 кульок)
        [/Galtonbrett mit (\d+) Nagelreihen/g, (m, k) => 'Дошка Гальтона з ' + k + ' ' + BuchUK.plural(k, 'рядом', 'рядами', 'рядами') + ' цвяхів'],
        [/(\d[\d.\s\u00a0\u202f]*?) Kugeln\. Balken: relative Häufigkeit je Fach, Punkte: \$P\(X = k\)\$ für \$/g, (m, c) =>
            c + ' ' + BuchUK.plural(c.replace(/\./g, ''), 'кулька', 'кульки', 'кульок') + '. Стовпчики: відносна частота кожної комірки, точки: $P(X = k)$ для $'],
    ]
});
