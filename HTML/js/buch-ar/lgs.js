/* js/buch-ar/lgs.js — Arabic for the widgets of js/buch-lgs.js.
 * Loaded by the Arabic editions right after js/buch-lgs.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/lgs.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('lgs', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-16 mathe11-ar:
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-16 mathe11-ar:
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-16 mathe11-ar:
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
