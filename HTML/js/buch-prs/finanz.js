/* js/buch-prs/finanz.js — Dari for the widgets of js/buch-finanz.js.
 * Loaded by the Dari editions right after js/buch-finanz.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-5 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('finanz', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // zins (Zins = ربح, Zinseszins = ربح مرکب, einfache Verzinsung = ربح ساده, Kapital = سرمایه, Zinssatz = نرخ ربح, Laufzeit = مدت)
        'Startkapital $K_0$ in €': 'سرمایهٔ اولیه $K_0$ به یورو', 'Zinssatz $p$': 'نرخ ربح $p$', 'Laufzeit $n$': 'مدت $n$',
        'Jahre': 'سال‌ها', 'Kapital in €': 'سرمایه به یورو', 'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': 'سرمایه سال به سال: ربح مرکب و ربح ساده',
        'mit Zinseszins &nbsp;': 'با ربح مرکب &nbsp;', 'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': 'ربح ساده (بالای ربح، ربح داده نمی‌شود)',
        'doppeltes Startkapital': 'دو برابر سرمایهٔ اولیه',
        // (end prs-5)

        // book prs-7 mathe8-prs:
        // (end prs-7)

        // book prs-11 mathe10-prs:
        // tilgung (Kredit = قرضه, Rate = قسط, Tilgung = بازپرداخت, Restschuld = قرض باقی‌مانده, Annuität = قسط ثابت سالانه, low;
        // Zinsen = ربح, Kapital = سرمایه as prs-5)
        'Annuitätendarlehen': 'قرضه با قسط ثابت', 'Ratentilgung': 'بازپرداخت مساوی اصل قرض', 'Sparplan': 'پلان پس‌انداز',
        'Kredit $S_0$ in €': 'قرضه $S_0$ به یورو', 'Sparrate je Jahr $R$ in €': 'پس‌انداز سالانه $R$ به یورو', '€': 'یورو',
        'Zahlungen Jahr für Jahr als gestapelte Säulen': 'پرداخت‌ها سال به سال به شکل ستون‌های روی هم',
        'Kapital am Anfang': 'سرمایه در آغاز سال', 'Zinsen': 'ربح', 'Einzahlung': 'پرداخت', 'Kapital am Ende': 'سرمایه در آخر سال',
        'Restschuld am Anfang': 'قرض باقی‌مانده در آغاز سال', 'Tilgung': 'بازپرداخت', 'Rate': 'قسط', 'Restschuld am Ende': 'قرض باقی‌مانده در آخر سال',
        // (end prs-11)

        // book prs-17 mathefos11-prs:
        // tilgung: the first column of the tables (the word of funktionen.js, for a page without it)
        'Jahr': 'سال',
        // (end prs-17)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // zins
        ['Zinseszins: $', 'ربح مرکب: $'], ['Einfache Verzinsung: $', 'ربح ساده: $'],
        // (end prs-5)

        // book prs-7 mathe8-prs:
        // (end prs-7)

        // book prs-11 mathe10-prs:
        // tilgung: the colour keys, the two result lines of each model (the euro amounts by the rules)
        ['Zinsen (Kapital am Jahresende)', 'ربح (سرمایه در آخر سال)'], ['Tilgung (zusammen: die Rate)', 'بازپرداخت (با هم: قسط)'], ['eingezahlt', 'پرداخت‌شده'], ['Zinsen', 'ربح'],
        ['Endkapital: $K_n = ', 'سرمایهٔ نهایی: $K_n = '], ['Eingezahlt: ', 'پرداخت‌شده: '], [' · Zinsen: <b>', ' · ربح: <b>'],
        ['</b> (Einzahlung jeweils am Jahresende)', '</b> (هر پرداخت در آخر سال)'],
        ['Annuität (jedes Jahr gleich): $A = ', 'قسط ثابت سالانه (هر سال یکسان): $A = '],
        ['Die Zinsen werden jedes Jahr kleiner, die Tilgung wächst. Zinsen insgesamt: <b>', 'ربح هر سال کمتر می‌شود و بازپرداخت زیاد می‌شود. مجموع ربح: <b>'],
        ['Tilgung (jedes Jahr gleich): $T = ', 'بازپرداخت (هر سال یکسان): $T = '], [' · erste Rate ', ' · قسط اول '], [', letzte Rate ', '، قسط آخر '],
        ['$ € · erste Rate ', '$ یورو · قسط اول '],
        ['Die Rate sinkt, weil die Restschuld und damit die Zinsen sinken. Zinsen insgesamt: <b>', 'قسط کم می‌شود، زیرا قرض باقی‌مانده و همراه آن ربح کم می‌شود. مجموع ربح: <b>'],
        // (end prs-11)

        // book prs-17 mathefos11-prs:
        // (end prs-17)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // zins: the slider "20 J." → «20 سال», the gain of the compound interest, the doubling time; money after a formula is یورو
        [/^(\d+) J\.$/, (m, n) => n + ' سال'],
        [/\$ € · Zinseszins bringt <b>([^<]*)<\/b> mehr/g, (m, v) => '$ یورو · ربح مرکب <b>' + v + '</b> بیشتر می‌دهد'],
        [/Verdopplung nach \$n = \\dfrac\{\\ln 2\}\{\\ln q\} \\approx ([^$]*)\$ Jahren \(Faustregel \$72 : p \\approx ([^$]*)\$\)/g,
            (m, a, b) => 'دو برابر شدن بعد از $n = \\dfrac{\\ln 2}{\\ln q} \\approx ' + a + '$ سال (قاعدهٔ سرانگشتی $72 : p \\approx ' + b + '$)'],
        [/\$ €(?=<\/p>| ·)/g, '$$ یورو'],
        // (end prs-5)

        // book prs-7 mathe8-prs:
        // (end prs-7)

        // book prs-11 mathe10-prs:
        // money of tilgung: "1.234,56 €" in a cell, before " ·" or "," → "1 234,56 یورو" (thousands with U+00A0; only there, so no
        // euro sentence of another module's phrases is changed before it is looked up)
        [/(\d{1,3}(?:\.\d{3})*)(,\d+)? €(?=<| ·|,)/g, (m, n, d) => n.replace(/\./g, '\u00a0') + (d || '') + ' یورو'],
        // (end prs-11)

        // book prs-17 mathefos11-prs:
        // (end prs-17)
    ]
});
