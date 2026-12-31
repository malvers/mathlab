/* js/buch-prs/pruefung.js — Dari for the widgets of js/buch-pruefung.js.
 * Loaded by the Dari editions right after js/buch-pruefung.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('pruefung', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // beverteilung: the labels of data-teile on the three overview pages (kept German in the pages, so the skeleton stays
        // the German one); Teil A = بخش A (Latin A / B as in the German exam), Aufgabe = سؤال, Stochastik = احتمالات و احصائیه
        'Teil A': 'بخش A', 'Analysis': 'آنالیز', 'Geometrie oder Algebra': 'هندسه یا الجبر', 'Stochastik': 'احتمالات و احصائیه',
        'Aufgabe 1': 'سؤال 1', 'Aufgabe 2': 'سؤال 2', 'Aufgabe 3': 'سؤال 3',
        // pruefungsuhr (the three rehearsal pages): Start = شروع (gy7), Pause = توقف; "Zurück" sets the clock back here, so
        // it is the reset word of js/buch-prs.js ('Zurücksetzen'), not the shared «برگشت» (no other widget on these pages uses it)
        'Start': 'شروع', 'Pause': 'توقف', 'Zurück': 'از سر گرفتن',
        // (end prs-24)

        // book prs-24b pruefung-prs:
        // beverteilung: the labels of data-teile in the BLF and Vergleichsarbeit overviews (kept German in the pages, the
        // skeleton stays that of the German book); an exam task is «سؤال», «Teil A» is the shared word of block prs-24
        'Aufgabe 1': 'سؤال 1', 'Aufgabe 2': 'سؤال 2', 'Aufgabe 3': 'سؤال 3',
        // (end prs-24b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // (end prs-24)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // (end prs-24)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    ]
});
