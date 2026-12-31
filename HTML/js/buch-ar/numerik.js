/* js/buch-ar/numerik.js — Arabic for the widgets of js/buch-numerik.js.
 * Loaded by the Arabic editions right after js/buch-numerik.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/numerik.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('numerik', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // bisektion (wb2): Bisektion = طريقة التنصيف, Startintervall = فترة البداية, Mitte = المنتصف
        'Bisektionsverfahren': 'طريقة التنصيف', 'Intervall halbieren': 'تنصيف الفترة', '5 Schritte': '5 خطوات',
        'Schritt': 'الخطوة', 'Mitte $m$': 'المنتصف $m$', 'Breite': 'العرض',
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // flaeche (mathegy12 wb5, mathe11 wb3): Rechteck- / Trapezverfahren = طريقة المستطيلات / أشباه المنحرف, Streifen = شريط; the same German
        // labels are in js/buch-gy12.js (ar-14), which mathe11 does not load; the interval in a left-to-right isolate (U+2066 … U+2069),
        // the Arabic word first decides the direction of the button
        'Rechtecke links': 'مستطيلات بالطرف الأيسر', 'Rechtecke Mitte': 'مستطيلات بنقطة المنتصف', 'Trapeze': 'أشباه منحرف', 'Verfahren': 'الطريقة',
        'Anzahl der Streifen $n$': 'عدد الشرائط $n$', 'x² auf [0; 2]': 'الدالة x² على \u2066[0; 2]\u2069', '√x auf [0; 4]': 'الدالة √x على \u2066[0; 4]\u2069', 'sin x auf [0; π]': 'الدالة sin x على \u2066[0; π]\u2069',
        'Flächeninhalt mit Streifen angenähert': 'المساحة تقريبيًا بالشرائط',
        // mc-flaeche (mathe11 wb3): the buttons "+1 000 Punkte" as «1 000 نقطة أخرى» (U+00A0; a leading plus jumps in a right-to-left line)
        '+100 Punkte': '100 نقطة أخرى', '+1 000 Punkte': '1 000 نقطة أخرى', '+10 000 Punkte': '10 000 نقطة أخرى',
        // on an Arabic page toLocaleString('de-DE') may already write the group with U+00A0, so the button says "+1\u00a0000"
        '+1\u00a0000 Punkte': '1 000 نقطة أخرى', '+10\u00a0000 Punkte': '10 000 نقطة أخرى',
        // (end ar-15)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // bisektion (wb2)
        ['$ · Startintervall $', '$، فترة البداية $'], ['$ mit $f(', '$ مع $f('], ['$ und $f(', '$ و$f('],
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // flaeche ("Näherung mit $n = 4$: $A \approx …$ · genauer Wert … · Fehler …"; «،» instead of the "·" after a number)
        ['Näherung mit $n = ', 'التقريب عند $n = '], ['$ · genauer Wert $', '$، القيمة الدقيقة $'], ['$ · Fehler $', '$، الخطأ $'],
        // mc-flaeche (the aria-label of the plot only matches as a phrase)
        ['Zufallspunkte im Rechteck, Treffer unter der Parabel', 'نقاط عشوائية في المستطيل، والإصابات تحت القطع المكافئ'],
        ['Wirf Zufallspunkte in das Rechteck $0 \\leq x \\leq 2$, $0 \\leq y \\leq 4$. Der Anteil der Treffer unter $y = x^2$ schätzt den Anteil der Fläche.',
            'ارمِ نقاطًا عشوائية في المستطيل $0 \\leq x \\leq 2$، $0 \\leq y \\leq 4$. نسبة الإصابات تحت $y = x^2$ تقدّر نسبة المساحة.'],
        ['$ Punkten liegen $', '$ نقطة تقع $'], ['$ unter der Parabel. Rechteck: $2 \\cdot 4 = 8$. ', '$ تحت القطع المكافئ. المستطيل: $2 \\cdot 4 = 8$. '],
        ['Schätzwert: $A \\approx \\tfrac{', 'القيمة التقديرية: $A \\approx \\tfrac{'], ['$ · genau: $', '$، بالضبط: $'],
        // (end ar-15)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // mc-flaeche: "Von $100$ Punkten liegen $34$ unter der Parabel." → «من بين $100$ نقطة، تقع $34$ تحت القطع المكافئ.»
        [/Von \$(\d+)\$ Punkten liegen \$(\d+)\$ unter der Parabel\. /g, (m, t, h) => 'من بين $' + t + '$ نقطة، تقع $' + h + '$ تحت القطع المكافئ. '],
        // (end ar-15)

        // book ar-20 mathefos12-ar:
        // flaeche (FOS 12 lb3): next to Arabic-Indic digits the middle dot between two formulas reads like a zero, so the
        // separators of the result line become «،» (the same Arabic as the ar-15 phrases)
        [/\$ · genauer Wert \$/g, '$، القيمة الدقيقة $'], [/\$ · Fehler \$/g, '$، الخطأ $'],
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
