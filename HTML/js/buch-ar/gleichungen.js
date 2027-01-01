/* js/buch-ar/gleichungen.js — Arabic for the widgets of js/buch-gleichungen.js.
 * Loaded by the Arabic editions right after js/buch-gleichungen.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gleichungen.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gleichungen', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // ungleichung (GY 8): Relationszeichen = إشارة المتباينة, Zahlenstrahl = مستقيم الأعداد, Probe = التحقق
        'Relationszeichen': 'إشارة المتباينة', '$a$ (Zahl vor dem $x$)': '$a$ (العدد قبل $x$)', '$c$ (rechte Seite)': '$c$ (الطرف الأيمن)',
        'Probe': 'التحقق',
        // book ar-6 mathegy7-ar:
        // waage (Umformung = تحويل, Tipp = تلميح, Zurück = رجوع are words of js/buch-ar.js; the placeholder with ÷, which the widget
        // reads too; each example in a left-to-right isolate)
        'z. B. −3 oder :4 oder −2x': 'مثلًا \u2066−3\u2069 أو \u2066÷4\u2069 أو \u2066−2x\u2069', 'Anwenden': 'تطبيق', 'Neue Gleichung': 'معادلة جديدة',
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // koerper (lb2): Zylinder, Kegel, Kugel = الأسطوانة، المخروط، الكرة (as ar-9), Körper = المجسّم, Skizze = رسم تخطيطي
        'Zylinder': 'الأسطوانة', 'Kegel': 'المخروط', 'Kugel': 'الكرة', 'Körper': 'المجسّم',
        'Radius $r$ in cm': 'نصف القطر $r$ (سم)', 'Höhe $h$ in cm': 'الارتفاع $h$ (سم)', 'Skizze des Körpers': 'رسم تخطيطي للمجسّم',
        // (end ar-10)

        // book ar-16 mathe11-ar:
        // binom (BGY 11 lb2): Seitenlänge = طول الضلع; its sliders "Länge $a$", "Länge $b$" are a rule (os7 has the word with a unit)
        'Quadrat mit Seitenlänge a + b': 'مربع طول ضلعه a + b',
        // (end ar-16)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        ['Zahlenstrahl mit der Lösungsmenge', 'مستقيم الأعداد مع مجموعة الحل'],
        ['durch eine negative Zahl: Das Zeichen dreht sich um!', 'على عدد سالب: تنقلب إشارة المتباينة!'],
        ['Zieh die <b>Probe</b> über den Zahlenstrahl. $x = ', 'اسحب <b>التحقق</b> على مستقيم الأعداد. $x = '],
        // book ar-6 mathegy7-ar:
        // waage (Lösung = حل; L = ℝ and L = { } as the German book writes them)
        ['Gelöst: $x = ', 'الحل: $x = '], ['$. Mach die Probe: Setz den Wert in die erste Zeile ein.', '$. تحقّق: عوّض القيمة في السطر الأول.'],
        ['Beide Seiten sind gleich: Jede Zahl ist Lösung, $L = \\mathbb{R}$.', 'الطرفان متساويان: كل عدد حلّ، $L = \\mathbb{R}$.'],
        ['Widerspruch: Es gibt keine Lösung, $L = \\{\\,\\}$.', 'تناقض: لا يوجد حلّ، $L = \\{\\,\\}$.'],
        ['Schreib die Umformung, die du auf <b>beide</b> Seiten anwenden willst.', 'اكتب التحويل الذي تريد أن تطبّقه على <b>الطرفين</b>.'],
        ['Das verstehe ich nicht. Beispiele: ', 'لا أفهم هذا. أمثلة: '], ['Hinter dem Rechenzeichen fehlt eine Zahl.', 'ينقص عدد بعد إشارة العملية.'],
        ['Mit $x$ multiplizieren oder durch $x$ teilen ist keine sichere Umformung, $x$ könnte $0$ sein.', 'الضرب في $x$ أو القسمة على $x$ ليس تحويلًا آمنًا، فقد يكون $x$ صفرًا $0$.'],
        ['Durch $0$ darf man nicht teilen.', 'لا تجوز القسمة على $0$.'],
        ['Mit $0$ multiplizieren macht aus jeder Gleichung $0 = 0$, dabei geht die Information verloren.', 'الضرب في $0$ يجعل كل معادلة $0 = 0$، فتضيع المعلومات.'],
        ['Bring alle $x$ auf eine Seite: ', 'انقل كل حدود $x$ إلى طرف واحد: '], ['Bring die Zahl auf die andere Seite: ', 'انقل العدد إلى الطرف الآخر: '],
        ['Teile durch die Zahl vor dem $x$: ', 'اقسم على العدد الذي قبل $x$: '],
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // koerper: the slant height of the cone (Mantellinie = الراسم, as ar-9)
        ['Mantellinie $s = \\sqrt{r^2 + h^2}', 'الراسم $s = \\sqrt{r^2 + h^2}'],
        // (end ar-10)

        // book ar-16 mathe11-ar:
        // binom: the sentence under the square (the numbers between the pieces come from the sliders)
        ['Der häufigste Fehler: ', 'الخطأ الأكثر شيوعًا: '],
        ['. Im Bild fehlen dann die beiden blauen Rechtecke, hier ', '. عندها ينقص من الشكل المستطيلان الأزرقان، وهنا '],
        // (end ar-16)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // ungleichung: the sentences around the parked spans are rules; the solution set stays L = {…} as the German book writes it
        [/<span class="ug-op">heißt \$/g, () => '<span class="ug-op">أي $'],
        [/Das stimmt für jede Zahl: <span class="b-res">/g, () => 'هذا صحيح لكل عدد: <span class="b-res">'],
        [/Das stimmt für keine Zahl: <span class="b-res">/g, () => 'هذا غير صحيح لأي عدد: <span class="b-res">'],
        [/\$ ist <b class="ug-yes">wahr<\/b>: Die Zahl gehört zur Lösungsmenge\./g, () => '$ <b class="ug-yes">صحيحة</b>: العدد ينتمي إلى مجموعة الحل.'],
        [/\$ ist <b class="ug-no">falsch<\/b>: Die Zahl gehört nicht dazu\./g, () => '$ <b class="ug-no">خاطئة</b>: العدد لا ينتمي إليها.'],
        // book ar-6 mathegy7-ar:
        // waage: a division in the column of the steps and in the hint is ÷ (notation.md): "$\big|\; :\,4$" → "$\big|\; \div 4$"
        [/\\big\|\\; :(?:\\,)?/g, '\\big|\\; \\div '],
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // koerper: the units after the formulas, only in its own output ("$V = \pi r^2 h \approx 226{,}19\,\text{cm}^3$" →
        // "$V = \pi r^2 h \approx 226{,}19$ سم³"); every line that starts with a formula gets U+200F (right to left)
        ...(() => {
            const pw = p => p === '^2' ? '²' : p === '^3' ? '³' : '';
            const units = s => s.replace(/\$([^$]*?\\text\{cm\}[^$]*)\$/g, (m, body, at, all) => {
                let last = null;
                body = body.replace(/\s*(?:\\,)?\s*\\text\{cm\}(\^[23])?/g, (x, p) => { last = 'سم' + pw(p); return ''; });
                // w390b: a formula line and its unit in one left-to-right isolate after an RLM (as in ar-2): «V = πr²h ≈ 226,19 سم³»
                if (/=|\\approx/.test(body) && /(^|>)\s*$/.test(all.slice(0, at)) && /^\s*(<|$)/.test(all.slice(at + m.length))) return '\u200F\u2066$' + body + '$\u00A0' + last + '\u2069';
                return '$' + body + '$ ' + last;
            }).replace(/(^<p [^>]*>|<br>)(?=\$)/g, '$1\u200f');
            return [[/^<p style="margin:0;line-height:2">\$V = \\(?:pi r\^2 h|tfrac13 \\pi r\^2 h|tfrac43 \\pi r\^3)[\s\S]*$/, units]];
        })(),
        // (end ar-10)

        // book ar-16 mathe11-ar:
        // binom: the slider labels "Länge $a$", "Länge $b$" (no unit; the word of os7.js, with a unit, wins where it is loaded)
        [/(^|>)Länge \$([ab])\$(?=<|$)/g, (m, pre, v) => pre + 'الطول $' + v + '$'],
        // (end ar-16)
    ]
});
