/* js/buch-ar/pruefung.js — Arabic for the widgets of js/buch-pruefung.js.
 * Loaded by the Arabic editions right after js/buch-pruefung.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/pruefung.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('pruefung', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-24 pruefung-ar:
        // beverteilung: the labels of data-teile on the three overview pages (kept German in the pages, so the skeleton stays
        // the German one); Teil A = الجزء A (Latin A / B as in the German exam), Aufgabe = السؤال, Stochastik = الاحتمالات والإحصاء
        'Teil A': 'الجزء A', 'Analysis': 'التحليل', 'Geometrie oder Algebra': 'الهندسة أو الجبر', 'Stochastik': 'الاحتمالات والإحصاء',
        'Aufgabe 1': 'السؤال 1', 'Aufgabe 2': 'السؤال 2', 'Aufgabe 3': 'السؤال 3',
        // pruefungsuhr (the three rehearsal pages): Start as gy7 (البداية), Pause = إيقاف مؤقت; "Zurück" sets the clock back here, so
        // it is the reset word of js/buch-ar.js ('Zurücksetzen'), not the shared «رجوع» (no other widget on these pages uses it)
        'Start': 'البداية', 'Pause': 'إيقاف مؤقت', 'Zurück': 'إعادة الضبط',
        // (end ar-24)

        // book ar-24b pruefung-ar:
        // beverteilung: the labels of data-teile in the BLF and Vergleichsarbeit overviews (kept German in the pages, the
        // skeleton stays that of the German book); an exam task is «السؤال», «Teil A» is the shared word of block ar-24
        'Aufgabe 1': 'السؤال 1', 'Aufgabe 2': 'السؤال 2', 'Aufgabe 3': 'السؤال 3',
        // (end ar-24b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-24 pruefung-ar:
        // (end ar-24)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-24 pruefung-ar:
        // (end ar-24)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ]
});
