/* js/buch-tr/pruefung.js — Turkish for the widgets of js/buch-pruefung.js.
 * Loaded by the Turkish editions right after js/buch-pruefung.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr3-prep (15.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('pruefung', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // beverteilung: the labels of data-teile in the overview and rehearsal chapters (kept German in the pages, the
        // skeleton stays the same as in the German book); an exam task is a "soru", a part of the exam a "kısım"
        'Teil A': 'A kısmı', 'Analysis': 'Analiz', 'Geometrie oder Algebra': 'Geometri ya da cebir', 'Stochastik': 'Olasılık',
        'Aufgabe 1': 'Soru 1', 'Aufgabe 2': 'Soru 2', 'Aufgabe 3': 'Soru 3',
        // pruefungsuhr: "Zurück" sets the clock back here (the shared word of js/buch-tr.js says "Geri al"; only the overview
        // and rehearsal pages load this module, none of them an undo widget); "Start" is a rule below (gy7 has 'Başlangıç')
        'Pause': 'Duraklat', 'Zurück': 'Sıfırla',
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // pruefungsuhr: the start button, in its markup and when the clock stops (go.textContent = 'Start')
        [/(^|>)Start(?=<|$)/g, '$1Başlat'],
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
