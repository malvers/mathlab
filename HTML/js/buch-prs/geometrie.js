/* js/buch-prs/geometrie.js — Dari for the widgets of js/buch-geometrie.js.
 * Loaded by the Dari editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * Write only between your book's line and its end line (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('geometrie', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (no widget of js/buch-geometrie.js on the pages of grade 5 - GY 5 and OS 5 load the module, but its widgets start in grade 8)
        // (end prs-2)

        // book prs-9 mathe9-prs:
        // (end prs-9)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-9 mathe9-prs:
        // (end prs-9)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-9 mathe9-prs:
        // (end prs-9)
    ]
});
