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
        // flaeche (mathegy12 wb5, mathe11 wb3): Rechteck- / Trapezverfahren = روش مستطیل‌ها / ذوزنقه‌ها, Streifen = نوار; the same German
        // labels are in js/buch-gy12.js (prs-14), which mathe11 does not load; formula and interval in left-to-right isolates (U+2066 … U+2069), the
        // Dari word between them decides the direction of the button
        'Rechtecke links': 'مستطیل‌های چپ', 'Rechtecke Mitte': 'مستطیل‌های وسط', 'Trapeze': 'ذوزنقه‌ها', 'Verfahren': 'روش',
        'Anzahl der Streifen $n$': 'تعداد نوارها $n$', 'x² auf [0; 2]': '⁦x²⁩ روی ⁦[0; 2]⁩', '√x auf [0; 4]': '⁦√x⁩ روی ⁦[0; 4]⁩', 'sin x auf [0; π]': '⁦sin x⁩ روی ⁦[0; π]⁩',
        'Flächeninhalt mit Streifen angenähert': 'مساحت تقریبی با نوارها',
        // mc-flaeche (mathe11 wb3): the buttons "+1 000 Punkte" as «1 000 نقطهٔ دیگر» (U+00A0; a leading plus jumps in a right-to-left line)
        '+100 Punkte': '100 نقطهٔ دیگر', '+1 000 Punkte': '1 000 نقطهٔ دیگر', '+10 000 Punkte': '10 000 نقطهٔ دیگر',
        // on a Dari page toLocaleString('de-DE') already writes the group with U+00A0 (js/buch-prs.js), so the button says "+1\u00a0000"
        '+1\u00a0000 Punkte': '1 000 نقطهٔ دیگر', '+10\u00a0000 Punkte': '10 000 نقطهٔ دیگر',
        // (end prs-15)

        // book prs-20 mathefos12-prs:
        // (end prs-20)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // bisektion (wb2)
        ['$ · Startintervall $', '$ · انتروال آغازین $'], ['$ mit $f(', '$ با $f('], ['$ und $f(', '$ و $f('],
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // flaeche ("Näherung mit $n = 4$: $A \approx …$ · genauer Wert … · Fehler …")
        ['Näherung mit $n = ', 'تقریب با $n = '], ['$ · genauer Wert $', '$ · قیمت دقیق $'], ['$ · Fehler $', '$ · خطا $'],
        // mc-flaeche (the aria-label of the plot only matches as a phrase; Schätzwert = قیمت تخمینی, prs-11)
        ['Zufallspunkte im Rechteck, Treffer unter der Parabel', 'نقطه‌های تصادفی در مستطیل، نقطه‌های زیر پارابول'],
        ['Wirf Zufallspunkte in das Rechteck $0 \\leq x \\leq 2$, $0 \\leq y \\leq 4$. Der Anteil der Treffer unter $y = x^2$ schätzt den Anteil der Fläche.',
            'نقطه‌های تصادفی را در مستطیل $0 \\leq x \\leq 2$، $0 \\leq y \\leq 4$ بیندازید. حصهٔ نقطه‌های زیر $y = x^2$ حصهٔ مساحت را تخمین می‌کند.'],
        ['$ Punkten liegen $', '$ نقطه، $'], ['$ unter der Parabel. Rechteck: $2 \\cdot 4 = 8$. ', '$ نقطه زیر پارابول قرار دارند. مستطیل: $2 \\cdot 4 = 8$. '],
        ['Schätzwert: $A \\approx \\tfrac{', 'قیمت تخمینی: $A \\approx \\tfrac{'], ['$ · genau: $', '$ · دقیق: $'],
        // (end prs-15)

        // book prs-20 mathefos12-prs:
        // (end prs-20)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // mc-flaeche: "Von $100$ Punkten liegen $34$ unter der Parabel." → «از $100$ نقطه، $34$ نقطه زیر پارابول قرار دارند.»
        [/Von \$(\d+)\$ Punkten liegen \$(\d+)\$ unter der Parabel\. /g, (m, t, h) => 'از $' + t + '$ نقطه، $' + h + '$ نقطه زیر پارابول قرار دارند. '],
        // (end prs-15)

        // book prs-20 mathefos12-prs:
        // flaeche (FOS 12 lb3): next to Persian digits the middle dot between two formulas reads like a zero
        // («A ≈ ۱٫۷۵ · قیمت دقیق»), so the separators of the result line become «،» (runs before the prs-15 phrases)
        [/\$ · genauer Wert \$/g, '$، قیمت دقیق $'], [/\$ · Fehler \$/g, '$، خطا $'],
        // (end prs-20)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ]
});
