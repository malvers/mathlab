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
        // ungleichung (GY 8): Relationszeichen = علامهٔ نامساوات, Zahlenstrahl = محور اعداد, Probe = امتحان
        'Relationszeichen': 'علامهٔ نامساوات', '$a$ (Zahl vor dem $x$)': '$a$ (عدد پیش از $x$)', '$c$ (rechte Seite)': '$c$ (طرف راست)',
        'Probe': 'امتحان',
        // book prs-6 mathegy7-prs:
        // waage (Umformung = تبدیل, Tipp = رهنمایی, Zurück = برگشت are words of js/buch-prs.js; the placeholder with ÷, which the widget reads too; each example in a left-to-right isolate)
        'z. B. −3 oder :4 oder −2x': 'مثلاً \u2066−3\u2069 یا \u2066÷4\u2069 یا \u2066−2x\u2069', 'Anwenden': 'اجرا', 'Neue Gleichung': 'معادلهٔ جدید',
        // (end prs-6)

        // book prs-10 mathegy9-prs:
        // koerper (lb2): Zylinder, Kegel, Kugel = استوانه، مخروط، کره (as os9), Körper = جسم, Skizze = خاکه (prs-5)
        'Zylinder': 'استوانه', 'Kegel': 'مخروط', 'Kugel': 'کره', 'Körper': 'جسم',
        'Radius $r$ in cm': 'شعاع $r$ به سانتی‌متر', 'Höhe $h$ in cm': 'ارتفاع $h$ به سانتی‌متر', 'Skizze des Körpers': 'خاکهٔ جسم',
        // (end prs-10)

        // book prs-16 mathe11-prs:
        // binom (BGY 11 lb2): Seitenlänge = طول ضلع; its sliders "Länge $a$", "Länge $b$" are a rule (os7 has the word with a unit)
        'Quadrat mit Seitenlänge a + b': 'مربع با طول ضلع a + b',
        // (end prs-16)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        ['Zahlenstrahl mit der Lösungsmenge', 'محور اعداد با ست حل'],
        ['durch eine negative Zahl: Das Zeichen dreht sich um!', 'تقسیم بر یک عدد منفی: علامه برعکس می‌شود!'],
        ['Zieh die <b>Probe</b> über den Zahlenstrahl. $x = ', '<b>امتحان</b> را روی محور اعداد جابه‌جا کنید. $x = '],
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

        // book prs-10 mathegy9-prs:
        // koerper: the slant height of the cone (Mantellinie = مولد, as prs-9)
        ['Mantellinie $s = \\sqrt{r^2 + h^2}', 'مولد $s = \\sqrt{r^2 + h^2}'],
        // (end prs-10)

        // book prs-16 mathe11-prs:
        // binom: the sentence under the square (the numbers between the pieces come from the sliders)
        ['Der häufigste Fehler: ', 'رایج‌ترین اشتباه: '],
        ['. Im Bild fehlen dann die beiden blauen Rechtecke, hier ', '. در این صورت در تصویر دو مستطیل آبی کم اند، این‌جا '],
        // (end prs-16)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // ungleichung: the sentences around the parked spans are rules; the solution set stays L = {…} as the German book writes it
        [/<span class="ug-op">heißt \$/g, () => '<span class="ug-op">یعنی $'],
        [/Das stimmt für jede Zahl: <span class="b-res">/g, () => 'این برای هر عدد درست است: <span class="b-res">'],
        [/Das stimmt für keine Zahl: <span class="b-res">/g, () => 'این برای هیچ عددی درست نیست: <span class="b-res">'],
        [/\$ ist <b class="ug-yes">wahr<\/b>: Die Zahl gehört zur Lösungsmenge\./g, () => '$ <b class="ug-yes">درست</b> است: این عدد به ست حل تعلق دارد.'],
        [/\$ ist <b class="ug-no">falsch<\/b>: Die Zahl gehört nicht dazu\./g, () => '$ <b class="ug-no">نادرست</b> است: این عدد به آن تعلق ندارد.'],
        // book prs-6 mathegy7-prs:
        // waage: a division in the column of the steps and in the hint is ÷ (notation.md): "$\big|\; :\,4$" → "$\big|\; \div 4$"
        [/\\big\|\\; :(?:\\,)?/g, '\\big|\\; \\div '],
        // (end prs-6)

        // book prs-10 mathegy9-prs:
        // koerper: the units after the formulas, only in its own output ("$V = \pi r^2 h \approx 226{,}19\,\text{cm}^3$" →
        // "$V = \pi r^2 h \approx 226{,}19$ سانتی‌متر مکعب")
        ...(() => {
            const pw = p => p === '^2' ? ' مربع' : p === '^3' ? ' مکعب' : '';
            const units = s => s.replace(/\$([^$]*?\\text\{cm\}[^$]*)\$/g, (m, body) => {
                let last = null;
                body = body.replace(/\s*(?:\\,)?\s*\\text\{cm\}(\^[23])?/g, (x, p) => { last = 'سانتی‌متر' + pw(p); return ''; });
                return '$' + body + '$ ' + last;
            });
            return [[/^<p style="margin:0;line-height:2">\$V = \\(?:pi r\^2 h|tfrac13 \\pi r\^2 h|tfrac43 \\pi r\^3)[\s\S]*$/, units]];
        })(),
        // (end prs-10)

        // book prs-16 mathe11-prs:
        // binom: the slider labels "Länge $a$", "Länge $b$" (no unit; the word of os7.js, with a unit, wins where it is loaded)
        [/(^|>)Länge \$([ab])\$(?=<|$)/g, (m, pre, v) => pre + 'طول $' + v + '$'],
        // (end prs-16)
    ]
});
