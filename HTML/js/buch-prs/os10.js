/* js/buch-prs/os10.js — Dari for the widgets of js/buch-os10.js.
 * Loaded by the Dari editions right after js/buch-os10.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('os10', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-11 mathe10-prs:
        // the helpers of the module (outside every widget; check.mjs os10/*): the materials of stumpfos10 (Beton = کانکریت as prs-5)
        // and the four social insurances of lohnos10 (the German payslip, explained in lb4-1: Rente = تقاعد, Kranken- = صحی)
        'Holz': 'چوب', 'Beton': 'کانکریت', 'Stahl': 'فولاد',
        'Rentenversicherung': 'بیمهٔ تقاعد', 'Krankenversicherung': 'بیمهٔ صحی', 'Pflegeversicherung': 'بیمهٔ مراقبت',
        'Arbeitslosen\u00adversicherung': 'بیمهٔ بیکاری',
        // stumpfos10 (lb4-2): Kegelstumpf / Pyramidenstumpf = مخروط ناقص / هرم ناقص (prs-6, prs-9); 'Körper' and 'Höhe $h$' are in geometrie
        'Kegelstumpf': 'مخروط ناقص', 'Pyramidenstumpf': 'هرم ناقص', 'Material': 'ماده',
        'Radius unten $R$': 'شعاع پایین $R$', 'Radius oben $r$': 'شعاع بالا $r$', 'Kante unten $a_1$': 'ضلع پایین $a_1$', 'Kante oben $a_2$': 'ضلع بالا $a_2$',
        // lohnos10 (lb4-1): Bruttolohn / Nettolohn = معاش ناخالص / خالص, Lohnsteuer = مالیات معاش, Sozialabgaben = سهم بیمه‌های اجتماعی,
        // Arbeitgeberanteil = سهم کارفرما
        'Bruttolohn im Monat': 'معاش ناخالص ماهانه', 'Lohnsteuer (angenommen)': 'مالیات معاش (فرضی)',
        'Posten': 'قلم', 'Prozentsatz': 'نرخ فیصدی', 'Betrag im Monat': 'مقدار در ماه', 'Lohnsteuer': 'مالیات معاش', 'Nettolohn': 'معاش خالص',
        // (end prs-11)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-11 mathe10-prs:
        // stumpfos10: the picture label, the volume as a difference, the slant height (مولد) and the lateral area M (سطح جانبی)
        ['Kegelstumpf im Achsenschnitt und als Körper', 'مخروط ناقص در مقطع محوری و به شکل جسم'], ['Pyramidenstumpf im Achsenschnitt und als Körper', 'هرم ناقص در مقطع محوری و به شکل جسم'],
        [' im Achsenschnitt und als Körper', ' در مقطع محوری و به شکل جسم'],
        ['Als Differenz: ', 'به شکل تفاضل: '], ['ganzer Kegel', 'مخروط کامل'], ['ganze Pyramide', 'هرم کامل'], [' (Höhe $', ' (ارتفاع $'],
        [' minus abgeschnittene Spitze ', ' منفی رأس بریده‌شده '], ['Mantellinie $s = ', 'مولد $s = '], [', Mantel $M = ', '، سطح جانبی $M = '],
        ['Oben und unten gleich groß: das ist ein Zylinder', 'بالا و پایین یک اندازه اند: این یک استوانه است'],
        ['Oben und unten gleich groß: das ist ein Quader mit quadratischer Grundfläche', 'بالا و پایین یک اندازه اند: این یک مکعب مستطیل با قاعدهٔ مربعی است'],
        ['Oben und unten gleich groß: das ist ein ', 'بالا و پایین یک اندازه اند: این یک '], ['Zylinder', 'استوانه'],
        ['Quader mit quadratischer Grundfläche', 'مکعب مستطیل با قاعدهٔ مربعی'], ['): Masse $', '): کتله $'],
        ['Holz (', 'چوب ('], ['Beton (', 'کانکریت ('], ['Stahl (', 'فولاد ('],
        // lohnos10: the bar (svg label), the legend under it and the summary (the euro amounts by the rule below)
        ['Bruttolohn aufgeteilt in Netto, Lohnsteuer und Sozialabgaben, rechts der gestrichelten Linie der Anteil des Arbeitgebers',
            'معاش ناخالص تقسیم‌شده به معاش خالص، مالیات معاش و سهم بیمه‌های اجتماعی؛ بعد از خط نقطه‌چین سهم کارفرما'],
        ['gestrichelt: Ende des Bruttolohns ', 'خط نقطه‌چین: آخر معاش ناخالص '],
        ['Alle Sätze sind angenommen und vereinfacht. Abzüge zusammen ', 'همهٔ نرخ‌ها فرضی و ساده‌شده اند. مجموع کسرها '], [', das sind ', '، یعنی '],
        [' des Bruttolohns. ', ' معاش ناخالص. '],
        ['Der Betrieb zahlt die Sozialabgaben noch einmal als Arbeitgeberanteil: Die Stelle kostet ihn ', 'کارخانه سهم بیمه‌های اجتماعی را یک بار دیگر به حیث سهم کارفرما می‌پردازد: این وظیفه برای آن ماهانه '],
        [' im Monat.', ' مصرف دارد.'],
        ['Netto', 'معاش خالص'], ['Lohnsteuer', 'مالیات معاش'], ['Sozialabgaben', 'سهم بیمه‌های اجتماعی'], ['Arbeitgeberanteil', 'سهم کارفرما'],
        // titelbildos10 (the start page; a phrase, because the label sits inside the svg string)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            'تصویر جلد: یک مثلث با زاویه‌های α، β و γ، یک منحنی ساین، یک منحنی نمایی، یک مخروط ناقص و یک دانهٔ تاس'],
        // (end prs-11)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-11 mathe10-prs:
        // stumpfos10: the units leave the formula ("\ \text{cm}^3$" → "$ سانتی‌متر مکعب") and follow it spelled out; the slider
        // values "5,0 cm" with a no-break space; the half edges "a₁ : 2" of the picture are a division (÷),
        // the 2 in Raleway (its digits are Persian on the Dari pages; the label's own Times New Roman would show a Latin 2)
        [/\\ \\text\{cm\}\^([23])\$/g, (m, p) => '$ سانتی‌متر ' + (p === '3' ? 'مکعب' : 'مربع')],
        [/\$ g\/cm³/g, '$$ گرام فی سانتی‌متر مکعب'], [/\$ cm³/g, '$$ سانتی‌متر مکعب'], [/\$ cm(?![A-Za-z²³])/g, '$$ سانتی‌متر'], [/\$ g(?=<|$)/g, '$$ گرام'],
        [/^(\d+(?:,\d+)?) cm$/, '$1\u00a0سانتی‌متر'], [/>(a[₁₂]) : 2</g, '>$1 ÷ <tspan style="font-family:Raleway;font-style:normal">2</tspan><'],
        // lohnos10: the euro amounts ("1712\u00a0€" in the legend and the table, " €, das sind", " € im Monat.", the slider "2400 €")
        [/(\d)\u00a0€/g, '$1\u00a0یورو'], [/(\d) €(?=, das sind | im Monat\.| \d|<\/span>)/g, '$1 یورو'], [/^(\d+) €$/, '$1\u00a0یورو'],
        // (end prs-11)
    ]
});
