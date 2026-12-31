/* js/buch-ar/numerik.js — Arabic for the widgets of js/buch-numerik.js.
 * Loaded by the Arabic editions right after js/buch-numerik.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/numerik.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('numerik', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // bisektion (wb2): Bisektion = طريقة التنصيف, Startintervall = فترة البداية, Mitte = المنتصف
        'Bisektionsverfahren': 'طريقة التنصيف', 'Intervall halbieren': 'تنصيف الفترة', '5 Schritte': '5 خطوات',
        'Schritt': 'الخطوة', 'Mitte $m$': 'المنتصف $m$', 'Breite': 'العرض',
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // bisektion (wb2)
        ['$ · Startintervall $', '$، فترة البداية $'], ['$ mit $f(', '$ مع $f('], ['$ und $f(', '$ و$f('],
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
