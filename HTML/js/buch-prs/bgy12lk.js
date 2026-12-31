/* js/buch-prs/bgy12lk.js — Dari for the widgets of js/buch-bgy12lk.js.
 * Loaded by the Dari editions right after js/buch-bgy12lk.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('bgy12lk', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-22 mathe12lk-prs:
        // verteilungsfunktion (lb1-2): Wahrscheinlichkeitsfunktion = تابع احتمال, Verteilungsfunktion = تابع توزیع,
        // Treppenfunktion = تابع زینه‌ای (prs-13), Stabdiagramm = گراف میله‌ای (prs-19); the seg buttons take the words of stochastik.js
        'Gesuchte Wahrscheinlichkeit': 'احتمال مطلوب',
        'Wahrscheinlichkeitsfunktion als Stabdiagramm': 'تابع احتمال به شکل گراف میله‌ای',
        'Verteilungsfunktion als Treppenfunktion': 'تابع توزیع به شکل تابع زینه‌ای',
        // (end prs-22)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-22 mathe12lk-prs:
        // titelbildbgy12lk: the cover of the start page (an SVG aria-label matches only as a phrase)
        ['Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt',
            'تصویر جلد: یک تابع توزیع به شکل زینه بالای میله‌هایش، یک منحنی با مماسی که در نقطهٔ تماس جای آن را می‌گیرد، و یک هرم مثلث‌القاعده با مرکز ثقلش'],
        // verteilungsfunktion: "$X$ = <x>. Oben die …, unten die …"
        ['Anzahl Wappen bei drei Münzwürfen', 'تعداد شیرها در سه بار انداختن سکه'], ['Augenzahl eines Würfels', 'تعداد خال یک دانهٔ تاس'],
        ['Gewinn in € (Auszahlung minus 2 € Einsatz)', 'برد به یورو (پول دریافتی منهای 2 یورو فیس بازی)'],
        ['. Oben die Wahrscheinlichkeitsfunktion', '. در بالا تابع احتمال'], [', unten die Verteilungsfunktion', '، در پایین تابع توزیع'],
        // (end prs-22)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-22 mathe12lk-prs:
        // verteilungsfunktion: the die on its seg button (gy7 has the word 'Würfel' = مکعب for the solid)
        [/(data-v="wuerfel">)Würfel(?=<)/g, '$1دانهٔ تاس'],
        // verteilungsfunktion: "$X$ = تعداد …" → "$X$: تعداد …" (a definition, not an equation), before or after the phrases
        [/^\$X\$ = (?=تعداد شیرها در|تعداد خال یک|برد به یورو \(|Anzahl Wappen bei drei|Augenzahl eines Würfels|Gewinn in € \()/, '$X$: '],
        // (end prs-22)
    ]
});
