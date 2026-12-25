/* js/buch-prs/lgs.js — Dari for the widgets of js/buch-lgs.js.
 * Loaded by the Dari editions right after js/buch-lgs.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('lgs', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // geraden (LGS = سیستم معادلات خطی, Lösung = حل, Gleichung = معادله)
        'eine Lösung': 'یک حل', 'keine Lösung': 'حل ندارد', 'unendlich viele': 'بی‌نهایت زیاد', 'Zwei Geraden': 'دو خط مستقیم',
        'Gleichung I ist fest: $x + y = 4$. Verändere Gleichung II: $a\\,x + b\\,y = c$.': 'معادلهٔ I ثابت است: $x + y = 4$. معادلهٔ II را تغییر دهید: $a\\,x + b\\,y = c$.',
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // (end prs-13)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        ['Gleichung II lautet $0 = 0$, sie schränkt nichts ein.', 'معادلهٔ II می‌شود $0 = 0$، هیچ محدودیتی نمی‌گذارد.'],
        ['Gleichung II lautet $', 'معادلهٔ II می‌شود $'], ['$: ein Widerspruch, keine Lösung.', '$: یک تناقض، حل ندارد.'],
        ['<b>Unendlich viele Lösungen</b>: Beide Gleichungen beschreiben dieselbe Gerade.', '<b>بی‌نهایت حل</b>: هر دو معادله همان یک خط مستقیم را نشان می‌دهند.'],
        ['<b>Keine Lösung</b>: Die Geraden sind parallel und verschieden.', '<b>حل ندارد</b>: خط‌ها موازی و از هم جدا اند.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // (end prs-13)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // geraden: the verb goes behind the point
        [/<b>Genau eine Lösung<\/b>: Die Geraden schneiden sich in (\$S\([^$]*\)\$)\./g, '<b>پوره یک حل</b>: خط‌ها یک‌دیگر را در نقطهٔ $1 قطع می‌کنند.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // (end prs-13)
    ]
});
