/* js/buch-ar/geometrie.js — Arabic for the widgets of js/buch-geometrie.js.
 * Loaded by the Arabic editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/geometrie.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('geometrie', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-9 mathe9-ar:
        // (end ar-9)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-9 mathe9-ar:
        // (end ar-9)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // vieleck: "Also $3{,}10583 < \pi < 3{,}21539$, Abstand $0{,}10956$."
        [/Also \$([^$]*)\$, Abstand \$([^$]*)\$\./g, (m, a, b) => 'إذن $' + a + '$، والفرق $' + b + '$.'],
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-9 mathe9-ar:
        // (end ar-9)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ]
});
