/* js/buch-nl/pruefung.js — Dutch for the widgets of js/buch-pruefung.js.
 * Loaded by the Dutch editions right after js/buch-pruefung.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl4-prep (13.12.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('pruefung', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // beverteilung: the labels of data-teile in every chapter of the book (kept German in the pages, the skeleton
        // stays the same as in the German book)
        'Teil A': 'Deel A', 'Analysis': 'Analyse', 'Geometrie oder Algebra': 'Meetkunde of algebra', 'Stochastik': 'Kansrekening',
        'Aufgabe 1': 'Opgave 1', 'Aufgabe 2': 'Opgave 2', 'Aufgabe 3': 'Opgave 3',
        // pruefungsuhr: the clock's buttons; "Zurück" here sets the clock back (the shared word of js/buch-nl.js says
        // "Ongedaan maken"; only the overview and rehearsal pages load this module, none of them an undo widget);
        // "Start" is Dutch as it is
        'Pause': 'Pauze', 'Zurück': 'Terugzetten',
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs pruefung/*)
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
