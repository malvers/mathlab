/* js/buch-ar/bgy12lk.js — Arabic for the widgets of js/buch-bgy12lk.js.
 * Loaded by the Arabic editions right after js/buch-bgy12lk.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/bgy12lk.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('bgy12lk', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-22 mathe12lk-ar:
        // verteilungsfunktion (lb1-2): Wahrscheinlichkeitsfunktion = دالة الاحتمال, Verteilungsfunktion = دالة التوزيع,
        // Treppenfunktion = دالة درجية (ar-13), Stabdiagramm = مخطط الأعمدة; the seg buttons take the words of stochastik.js
        'Gesuchte Wahrscheinlichkeit': 'الاحتمال المطلوب',
        'Wahrscheinlichkeitsfunktion als Stabdiagramm': 'دالة الاحتمال في مخطط أعمدة',
        'Verteilungsfunktion als Treppenfunktion': 'دالة التوزيع كدالة درجية',
        // (end ar-22)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-22 mathe12lk-ar:
        // titelbildbgy12lk: the cover of the start page (an SVG aria-label matches only as a phrase)
        ['Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt',
            'صورة الغلاف: دالة توزيع على شكل درج فوق أعمدتها، ومنحنًى مع المماس الذي يحلّ محلّه عند نقطة التماس، وهرم ثلاثي القاعدة مع مركز ثقله'],
        // verteilungsfunktion: "$X$ = <x>. Oben die …, unten die …"
        ['Anzahl Wappen bei drei Münzwürfen', 'عدد مرات الصورة في ثلاث رميات لقطعة نقدية'], ['Augenzahl eines Würfels', 'عدد النقاط على حجر نرد'],
        ['Gewinn in € (Auszahlung minus 2 € Einsatz)', 'الربح باليورو (المبلغ المدفوع ناقص رهان 2 يورو)'],
        ['. Oben die Wahrscheinlichkeitsfunktion', '. في الأعلى دالة الاحتمال'], [', unten die Verteilungsfunktion', '، وفي الأسفل دالة التوزيع'],
        // (end ar-22)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-22 mathe12lk-ar:
        // verteilungsfunktion: the die on its seg button (gy7 has the word 'Würfel' = مكعّب for the solid; gy6 the same rule)
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(?=<)/g, '$1حجر النرد'],
        // verteilungsfunktion: "$X$ = عدد …" → "ليكن $X$ …" (a definition, not an equation), before or after the phrases
        [/^\$X\$ = (?=عدد مرات الصورة في|عدد النقاط على|الربح باليورو \(|Anzahl Wappen bei drei|Augenzahl eines Würfels|Gewinn in € \()/, 'ليكن $X$ '],
        // (end ar-22)
    ]
});
