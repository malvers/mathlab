/* js/buch-ar/os10.js — Arabic for the widgets of js/buch-os10.js.
 * Loaded by the Arabic editions right after js/buch-os10.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/os10.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('os10', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-11 mathe10-ar:
        // the helpers of the module (outside every widget; check.mjs os10/*): the materials of stumpfos10 (Holz, Stahl as os9 /
        // geometrie) and the four social insurances of lohnos10 (the German payslip, explained in lb4-1: Rente = التقاعد)
        'Holz': 'الخشب', 'Beton': 'الخرسانة', 'Stahl': 'الفولاذ',
        'Rentenversicherung': 'تأمين التقاعد', 'Krankenversicherung': 'التأمين الصحي', 'Pflegeversicherung': 'تأمين الرعاية',
        'Arbeitslosen\u00adversicherung': 'تأمين البطالة',
        // stumpfos10 (lb4-2): Kegelstumpf / Pyramidenstumpf = مخروط ناقص / هرم ناقص (mustalahat ar-6); 'Körper' and 'Höhe $h$' are in geometrie
        'Kegelstumpf': 'مخروط ناقص', 'Pyramidenstumpf': 'هرم ناقص', 'Material': 'المادة',
        'Radius unten $R$': 'نصف القطر السفلي $R$', 'Radius oben $r$': 'نصف القطر العلوي $r$', 'Kante unten $a_1$': 'الحرف السفلي $a_1$', 'Kante oben $a_2$': 'الحرف العلوي $a_2$',
        // lohnos10 (lb4-1): Bruttolohn / Nettolohn = الأجر الإجمالي / الصافي, Lohnsteuer = ضريبة الأجور, Sozialabgaben = اشتراكات
        // التأمينات الاجتماعية, Arbeitgeberanteil = حصة صاحب العمل
        'Bruttolohn im Monat': 'الأجر الإجمالي الشهري', 'Lohnsteuer (angenommen)': 'ضريبة الأجور (مفترضة)',
        'Posten': 'البند', 'Prozentsatz': 'النسبة المئوية', 'Betrag im Monat': 'المبلغ الشهري', 'Lohnsteuer': 'ضريبة الأجور', 'Nettolohn': 'الأجر الصافي',
        // (end ar-11)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-11 mathe10-ar:
        // stumpfos10: the picture label, the volume as a difference, the slant height (الراسم) and the lateral area M (المساحة الجانبية)
        ['Kegelstumpf im Achsenschnitt und als Körper', 'مخروط ناقص في المقطع المحوري وكمجسّم'], ['Pyramidenstumpf im Achsenschnitt und als Körper', 'هرم ناقص في المقطع المحوري وكمجسّم'],
        [' im Achsenschnitt und als Körper', ' في المقطع المحوري وكمجسّم'],
        ['Als Differenz: ', 'كفرق: '], ['ganzer Kegel', 'المخروط الكامل'], ['ganze Pyramide', 'الهرم الكامل'], [' (Höhe $', ' (الارتفاع $'],
        [' minus abgeschnittene Spitze ', ' ناقص الرأس المقطوع '], ['Mantellinie $s = ', 'الراسم $s = '], [', Mantel $M = ', '، المساحة الجانبية $M = '],
        ['Oben und unten gleich groß: das ist ein Zylinder', 'الأعلى والأسفل متساويان: هذه أسطوانة'],
        ['Oben und unten gleich groß: das ist ein Quader mit quadratischer Grundfläche', 'الأعلى والأسفل متساويان: هذا متوازي مستطيلات قاعدته مربعة'],
        ['Oben und unten gleich groß: das ist ein ', 'الأعلى والأسفل متساويان: هذا '], ['Zylinder', 'الأسطوانة'],
        ['Quader mit quadratischer Grundfläche', 'متوازي مستطيلات قاعدته مربعة'], ['): Masse $', '): الكتلة $'],
        ['Holz (', 'الخشب ('], ['Beton (', 'الخرسانة ('], ['Stahl (', 'الفولاذ ('],
        // lohnos10: the bar (svg label), the legend under it and the summary (the euro amounts by the rule below)
        ['Bruttolohn aufgeteilt in Netto, Lohnsteuer und Sozialabgaben, rechts der gestrichelten Linie der Anteil des Arbeitgebers',
            'الأجر الإجمالي مقسّمًا إلى الصافي وضريبة الأجور واشتراكات التأمينات الاجتماعية، وبعد الخط المتقطّع حصة صاحب العمل'],
        ['gestrichelt: Ende des Bruttolohns ', 'الخط المتقطّع: نهاية الأجر الإجمالي '],
        ['Alle Sätze sind angenommen und vereinfacht. Abzüge zusammen ', 'كل النسب مفترضة ومبسّطة. مجموع الاقتطاعات '], [', das sind ', '، أي '],
        [' des Bruttolohns. ', ' من الأجر الإجمالي. '],
        ['Der Betrieb zahlt die Sozialabgaben noch einmal als Arbeitgeberanteil: Die Stelle kostet ihn ', 'تدفع المنشأة اشتراكات التأمينات الاجتماعية مرة أخرى بصفتها حصة صاحب العمل: تكلّفها الوظيفة '],
        [' im Monat.', ' شهريًا.'],
        ['Netto', 'الصافي'], ['Lohnsteuer', 'ضريبة الأجور'], ['Sozialabgaben', 'التأمينات الاجتماعية'], ['Arbeitgeberanteil', 'حصة صاحب العمل'],
        // titelbildos10 (the start page; a phrase, because the label sits inside the svg string)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            'صورة الغلاف: مثلث زواياه α وβ وγ، ومنحنى جيبي، ومنحنى أسّي، ومخروط ناقص، وحجر نرد'],
        // (end ar-11)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-11 mathe10-ar:
        // stumpfos10: the units leave the formula ("\ \text{cm}^3$" → "$ سم³") and follow it; the slider values "5,0 cm" with a
        // no-break space; the half edges "a₁ : 2" of the picture are a division (÷; the digit gets 'Arabic Ziffern' by js/buch-ar.js)
        [/\\ \\text\{cm\}\^([23])\$/g, (m, p) => '$ سم' + (p === '3' ? '³' : '²')],
        [/\$ g\/cm³/g, '$$ غ/سم³'], [/\$ cm³/g, '$$ سم³'], [/\$ cm(?![A-Za-z²³])/g, '$$ سم'], [/\$ g(?=<|$)/g, '$$ غ'],
        [/^(\d+(?:,\d+)?) cm$/, '$1\u00a0سم'], [/>(a[₁₂]) : 2</g, '>$1 ÷ 2<'],
        // lohnos10: the euro amounts ("1712\u00a0€" in the legend and the table, " €, das sind", " € im Monat.", the slider "2400 €")
        [/(\d)\u00a0€/g, '$1\u00a0يورو'], [/(\d) €(?=, das sind | im Monat\.| \d|<\/span>)/g, '$1 يورو'], [/^(\d+) €$/, '$1\u00a0يورو'],
        // (end ar-11)
    ]
});
