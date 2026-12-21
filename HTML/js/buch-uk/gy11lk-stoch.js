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
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // the pieces of the example names (the legend of umkehrbaum)
        ['kein Spam', 'не спам'], ['enthält „Gratis“', 'містить «Безкоштовно»'], ['ohne „Gratis“', 'без «Безкоштовно»'], ['Maschine 1', 'верстат 1'],
        ['Maschine 2', 'верстат 2'], ['in Ordnung', 'справний'],
        // book uk-16 mathe12lk-uk:
        // book uk-22 mathegy11lk-uk:
        // geburtstag ("Alle 23 Geburtstage verschieden: $" and the simulation sentence have their rules below)
        ['1000 Klassen simulieren', 'Змоделювати 1000 класів'],
        ['$ günstige von $365^{', '$ сприятливих із $365^{'],
        ['}$ gleich wahrscheinlichen Ergebnissen, also $P(\\text{alle verschieden}) \\approx ', '}$ однаково ймовірних наслідків, отже, $P(\\text{усі різні}) \\approx '],
        ['$P(\\text{mindestens zwei gleich}) = 1 - ', '$P(\\text{принаймні двоє однакові}) = 1 - '],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // book uk-16 mathe12lk-uk:
        // book uk-22 mathegy11lk-uk:
        // geburtstag: the number of persons without a plural form, the simulation sentence in Ukrainian word order
        [/Alle (\d+) Geburtstage verschieden: \$/g, 'Усі дні народження різні ($$n = $1$$): $$'],
        [/ In 1000 simulierten Klassen hatten (\S+) einen doppelten Geburtstag\./g, ' Із 1000 змодельованих класів у $1 був спільний день народження.'],
    ]
});
