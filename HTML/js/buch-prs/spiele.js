/* js/buch-prs/spiele.js — Dari for the widgets of js/buch-spiele.js.
 * Loaded by the Dari editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-3 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('spiele', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-3 mathe6-prs:
        // (end prs-3)

        // book prs-8 mathegy8-prs:
        // verteilung (Zufallsgröße = متحول تصادفی, Augenzahl = تعداد خال, Stabdiagramm = گراف میله‌ای)
        'Zufallsgröße': 'متحول تصادفی', 'Augensumme': 'مجموع خال‌ها', 'Maximum': 'اعظمی', 'Anzahl Sechsen': 'تعداد شش‌ها',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'توزیع احتمال به شکل گراف میله‌ای',
        'Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße': '36 نتیجهٔ دو دانهٔ تاس با قیمت متحول تصادفی',
        // spielstreuung (helpers of the module)
        'Münzwette': 'شرط سکه', 'Glücksrad': 'چرخ بخت', 'Los': 'تکت لاتری',
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-3 mathe6-prs:
        // (end prs-3)

        // book prs-8 mathegy8-prs:
        ['die Summe der beiden Augenzahlen', 'مجموع تعداد خال‌های هر دو دانه'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', 'فاصلهٔ تعداد خال‌های دو دانه، بزرگتر منفی کوچکتر'],
        ['die größere der beiden Augenzahlen', 'بزرگتر از تعداد خال‌های دو دانه'], ['wie viele der beiden Würfel eine Sechs zeigen', 'چند دانه از دو دانهٔ تاس شش نشان می‌دهد'],
        ['. Tippe auf ein Feld oder einen Wert.', '. روی یک خانه یا یک قیمت بزنید.'], ['2. Würfel →', 'دانهٔ دوم →'],
        [' der 36 gleich wahrscheinlichen Ergebnisse gehören dazu. Alle Wahrscheinlichkeiten zusammen ergeben $1$.',
            ' نتیجه از 36 نتیجهٔ هم‌احتمال به آن تعلق دارند. مجموع همهٔ احتمال‌ها $1$ می‌شود.'],
        ['Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.', 'شرط 1 یورو. شیر: 2 یورو پس می‌گیرید، خط: هیچ.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.', 'شرط 1 یورو. با احتمال $\\tfrac{1}{10}$ ده یورو پس می‌گیرید، ورنه هیچ.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.', 'شرط 1 یورو. با احتمال $\\tfrac{1}{100}$ صد یورو پس می‌گیرید، ورنه هیچ.'],
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-3 mathe6-prs:
        // (end prs-3)

        // book prs-8 mathegy8-prs:
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    ]
});
