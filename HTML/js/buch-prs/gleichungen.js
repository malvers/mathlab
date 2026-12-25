/* js/buch-prs/gleichungen.js — Dari for the widgets of js/buch-gleichungen.js.
 * Loaded by the Dari editions right after js/buch-gleichungen.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-6 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gleichungen', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // waage (Umformung = تبدیل, Tipp = رهنمایی, Zurück = برگشت are words of js/buch-prs.js; the placeholder with ÷, which the widget reads too; each example in a left-to-right isolate)
        'z. B. −3 oder :4 oder −2x': 'مثلاً \u2066−3\u2069 یا \u2066÷4\u2069 یا \u2066−2x\u2069', 'Anwenden': 'اجرا', 'Neue Gleichung': 'معادلهٔ جدید',
        // (end prs-6)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // waage (Lösung = حل; L = ℝ and L = { } said in words, as the chapter texts of prs-5 and prs-6)
        ['Gelöst: $x = ', 'حل شد: $x = '], ['$. Mach die Probe: Setz den Wert in die erste Zeile ein.', '$. امتحان کنید: این قیمت را در سطر اول قرار دهید.'],
        ['Beide Seiten sind gleich: Jede Zahl ist Lösung, $L = \\mathbb{R}$.', 'هر دو طرف یکسان اند: هر عدد حل است، $L = \\mathbb{R}$.'],
        ['Widerspruch: Es gibt keine Lösung, $L = \\{\\,\\}$.', 'تناقض: هیچ حلی وجود ندارد، $L = \\{\\,\\}$.'],
        ['Schreib die Umformung, die du auf <b>beide</b> Seiten anwenden willst.', 'تبدیلی را بنویسید که می‌خواهید بالای <b>هر دو</b> طرف اجرا کنید.'],
        ['Das verstehe ich nicht. Beispiele: ', 'این را نمی‌فهمم. مثال‌ها: '], ['Hinter dem Rechenzeichen fehlt eine Zahl.', 'بعد از علامهٔ عملیه یک عدد کم است.'],
        ['Mit $x$ multiplizieren oder durch $x$ teilen ist keine sichere Umformung, $x$ könnte $0$ sein.', 'ضرب در $x$ یا تقسیم بر $x$ تبدیل مطمئن نیست، ممکن است $x$ برابر $0$ باشد.'],
        ['Durch $0$ darf man nicht teilen.', 'بر $0$ تقسیم کرده نمی‌شود.'],
        ['Mit $0$ multiplizieren macht aus jeder Gleichung $0 = 0$, dabei geht die Information verloren.', 'ضرب در $0$ هر معادله را به $0 = 0$ تبدیل می‌کند و معلومات از بین می‌رود.'],
        ['Bring alle $x$ auf eine Seite: ', 'همهٔ $x$ها را به یک طرف ببرید: '], ['Bring die Zahl auf die andere Seite: ', 'عدد را به طرف دیگر ببرید: '],
        ['Teile durch die Zahl vor dem $x$: ', 'بر عدد پیش از $x$ تقسیم کنید: '],
        // (end prs-6)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // waage: a division in the column of the steps and in the hint is ÷ (notation.md): "$\big|\; :\,4$" → "$\big|\; \div 4$"
        [/\\big\|\\; :(?:\\,)?/g, '\\big|\\; \\div '],
        // (end prs-6)
    ]
});
