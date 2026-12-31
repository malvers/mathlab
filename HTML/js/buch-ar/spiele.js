/* js/buch-ar/spiele.js — Arabic for the widgets of js/buch-spiele.js.
 * Loaded by the Arabic editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/spiele.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('spiele', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-3 mathe6-ar:
        // (end ar-3)

        // book ar-8 mathegy8-ar:
        // verteilung (Zufallsgröße = متغيّر عشوائي, Augenzahl = عدد النقاط, Stabdiagramm = مخطط الأعمدة)
        'Zufallsgröße': 'المتغيّر العشوائي', 'Augensumme': 'مجموع النقاط', 'Maximum': 'القيمة العظمى', 'Anzahl Sechsen': 'عدد الستّات',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'التوزيع الاحتمالي على شكل مخطط أعمدة',
        'Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße': 'النواتج الـ36 لحجرَي نرد مع قيمة المتغيّر العشوائي',
        // spielstreuung (helpers of the module)
        'Münzwette': 'رهان القطعة النقدية', 'Glücksrad': 'عجلة الحظ', 'Los': 'ورقة اليانصيب',
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)

        // book ar-24 pruefung-ar:
        // (end ar-24)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-3 mathe6-ar:
        // (end ar-3)

        // book ar-8 mathegy8-ar:
        ['die Summe der beiden Augenzahlen', 'مجموع عددَي النقاط'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', 'الفرق بين عددَي النقاط، الأكبر ناقص الأصغر'],
        ['die größere der beiden Augenzahlen', 'الأكبر من عددَي النقاط'], ['wie viele der beiden Würfel eine Sechs zeigen', 'كم حجرًا من الحجرين يُظهر ستة'],
        ['. Tippe auf ein Feld oder einen Wert.', '. انقر على خانة أو على قيمة.'], ['2. Würfel →', 'الحجر الثاني →'],
        [' der 36 gleich wahrscheinlichen Ergebnisse gehören dazu. Alle Wahrscheinlichkeiten zusammen ergeben $1$.',
            ' من النواتج الـ36 المتساوية الاحتمال تنتمي إليه. ومجموع كل الاحتمالات $1$.'],
        ['Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.', 'الرهان 1 يورو. الصورة: يعود إليك 2 يورو، الكتابة: لا شيء.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.', 'الرهان 1 يورو. باحتمال $\\tfrac{1}{10}$ يعود إليك 10 يورو، وإلا فلا شيء.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.', 'الرهان 1 يورو. باحتمال $\\tfrac{1}{100}$ يعود إليك 100 يورو، وإلا فلا شيء.'],
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)

        // book ar-24 pruefung-ar:
        // (end ar-24)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-3 mathe6-ar:
        // (end ar-3)

        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)

        // book ar-24 pruefung-ar:
        // (end ar-24)
    ]
});
