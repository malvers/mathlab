/* js/buch-prs/numerik.js — Dari for the widgets of js/buch-numerik.js.
 * Loaded by the Dari editions right after js/buch-numerik.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('numerik', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // bisektion (wb2): Bisektion = روش تنصیف, Startintervall = انتروال آغازین, Mitte = وسط
        'Bisektionsverfahren': 'روش تنصیف', 'Intervall halbieren': 'نصف کردن انتروال', '5 Schritte': '5 قدم',
        'Schritt': 'قدم', 'Mitte $m$': 'وسط $m$', 'Breite': 'پهنا',
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // (end prs-15)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // bisektion (wb2)
        ['$ · Startintervall $', '$ · انتروال آغازین $'], ['$ mit $f(', '$ با $f('], ['$ und $f(', '$ و $f('],
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // (end prs-15)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // (end prs-15)
    ]
});
