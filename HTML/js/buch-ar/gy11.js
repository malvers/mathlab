/* js/buch-ar/gy11.js — Arabic for the widgets of js/buch-gy11.js.
 * Loaded by the Arabic editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy11.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy11', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung',
            'صورة الغلاف: قواطع تقترب من مماس، ومماسات طريقة نيوتن في طريقها إلى صفر الدالة، ومستوًى يخترقه مستقيم، وأعمدة توزيع ذي الحدين'],
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
