/* js/buch-uk/pruefung.js — Ukrainian for the widgets of js/buch-pruefung.js.
 * Loaded by the Ukrainian editions right after js/buch-pruefung.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/pruefung.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('pruefung', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // beverteilung: the labels of data-teile in the overview chapters (kept German in the pages, the skeleton stays the
        // same as in the German book); an exam task is «завдання», a part of the exam «частина» (Latin A / B as in Germany)
        'Teil A': 'Частина A', 'Analysis': 'Аналіз', 'Geometrie oder Algebra': 'Геометрія або алгебра', 'Stochastik': 'Імовірності',
        'Aufgabe 1': 'Завдання 1', 'Aufgabe 2': 'Завдання 2', 'Aufgabe 3': 'Завдання 3',
        // pruefungsuhr: "Zurück" sets the clock back here (the shared word of js/buch-uk.js says «Назад»; only the overview
        // and rehearsal pages load this module, none of them an undo widget); "Start" is a rule below (gy7 has «Початок»)
        'Pause': 'Пауза', 'Zurück': 'Скинути',
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // pruefungsuhr: the start button, in its markup and when the clock stops (go.textContent = 'Start')
        [/(^|>)Start(?=<|$)/g, '$1Старт'],
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
