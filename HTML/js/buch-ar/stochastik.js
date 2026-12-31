/* js/buch-ar/stochastik.js — Arabic for the widgets of js/buch-stochastik.js.
 * Loaded by the Arabic editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/stochastik.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('stochastik', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        [/^Würfel$/, 'حجر النرد'], [/>Würfel</g, '>حجر النرد<'],
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
