/* js/buch-ar/finanz.js — Arabic for the widgets of js/buch-finanz.js.
 * Loaded by the Arabic editions right after js/buch-finanz.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/finanz.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('finanz', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // zins (Zins = الفائدة, Zinseszins = الفائدة المركّبة, einfache Verzinsung = الفائدة البسيطة, Kapital = رأس المال,
        // Zinssatz = معدل الفائدة, Laufzeit = المدة)
        'Startkapital $K_0$ in €': 'رأس المال الابتدائي $K_0$ باليورو', 'Zinssatz $p$': 'معدل الفائدة $p$', 'Laufzeit $n$': 'المدة $n$',
        'Jahre': 'السنوات', 'Kapital in €': 'رأس المال باليورو', 'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': 'رأس المال سنة بعد سنة: الفائدة المركّبة والفائدة البسيطة',
        'mit Zinseszins &nbsp;': 'بالفائدة المركّبة &nbsp;', 'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': 'الفائدة البسيطة (لا تُحسب فائدة على الفوائد)',
        'doppeltes Startkapital': 'ضعف رأس المال الابتدائي',
        // (end ar-5)

        // book ar-7 mathe8-ar:
        // (end ar-7)

        // book ar-11 mathe10-ar:
        // tilgung (Kredit = القرض, Rate = القسط, Tilgung = سداد أصل الدين, Restschuld = الدين المتبقّي, Annuität = القسط السنوي الثابت;
        // Zinsen = الفائدة, Kapital = رأس المال as ar-5)
        'Annuitätendarlehen': 'قرض بقسط ثابت', 'Ratentilgung': 'سداد متساوٍ لأصل الدين', 'Sparplan': 'خطة ادّخار',
        'Kredit $S_0$ in €': 'القرض $S_0$ باليورو', 'Sparrate je Jahr $R$ in €': 'مبلغ الادّخار السنوي $R$ باليورو', '€': 'يورو',
        'Zahlungen Jahr für Jahr als gestapelte Säulen': 'الدفعات سنة بعد سنة أعمدةً متراكبة',
        'Kapital am Anfang': 'رأس المال في بداية السنة', 'Zinsen': 'الفائدة', 'Einzahlung': 'الإيداع', 'Kapital am Ende': 'رأس المال في نهاية السنة',
        'Restschuld am Anfang': 'الدين المتبقّي في بداية السنة', 'Tilgung': 'السداد', 'Rate': 'القسط', 'Restschuld am Ende': 'الدين المتبقّي في نهاية السنة',
        // (end ar-11)

        // book ar-17 mathefos11-ar:
        // tilgung: the first column of the tables (the word of funktionen.js, for a page without it)
        'Jahr': 'السنة',
        // (end ar-17)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // zins
        ['Zinseszins: $', 'الفائدة المركّبة: $'], ['Einfache Verzinsung: $', 'الفائدة البسيطة: $'],
        // (end ar-5)

        // book ar-7 mathe8-ar:
        // (end ar-7)

        // book ar-11 mathe10-ar:
        // tilgung: the colour keys, the two result lines of each model (the euro amounts by the rules)
        ['Zinsen (Kapital am Jahresende)', 'الفائدة (رأس المال في نهاية السنة)'], ['Tilgung (zusammen: die Rate)', 'السداد (معًا: القسط)'], ['eingezahlt', 'المُودَع'], ['Zinsen', 'الفائدة'],
        ['Endkapital: $K_n = ', 'رأس المال النهائي: $K_n = '], ['Eingezahlt: ', 'المُودَع: '], [' · Zinsen: <b>', ' · الفائدة: <b>'],
        ['</b> (Einzahlung jeweils am Jahresende)', '</b> (كل إيداع في نهاية السنة)'],
        ['Annuität (jedes Jahr gleich): $A = ', 'القسط السنوي الثابت (متساوٍ كل سنة): $A = '],
        ['Die Zinsen werden jedes Jahr kleiner, die Tilgung wächst. Zinsen insgesamt: <b>', 'تصغر الفائدة كل سنة، ويكبر السداد. مجموع الفائدة: <b>'],
        ['Tilgung (jedes Jahr gleich): $T = ', 'السداد (متساوٍ كل سنة): $T = '], [' · erste Rate ', ' · القسط الأول '], [', letzte Rate ', '، القسط الأخير '],
        ['$ € · erste Rate ', '$ يورو · القسط الأول '],
        ['Die Rate sinkt, weil die Restschuld und damit die Zinsen sinken. Zinsen insgesamt: <b>', 'ينخفض القسط لأن الدين المتبقّي ينخفض ومعه الفائدة. مجموع الفائدة: <b>'],
        // (end ar-11)

        // book ar-17 mathefos11-ar:
        // (end ar-17)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // zins: the slider "20 J." → «20 سنة» (counted noun: 1 / 2 / 3–10 / 11+), the gain of the compound interest, the
        // doubling time; money after a formula is يورو
        [/^(\d+) J\.$/, (m, n) => +n === 1 ? 'سنة واحدة' : +n === 2 ? 'سنتان' : n + (+n % 100 >= 3 && +n % 100 <= 10 ? ' سنوات' : ' سنة')],
        [/\$ € · Zinseszins bringt <b>([^<]*)<\/b> mehr/g, (m, v) => '$ يورو · الفائدة المركّبة تعطي <b>' + v + '</b> أكثر'],
        [/Verdopplung nach \$n = \\dfrac\{\\ln 2\}\{\\ln q\} \\approx ([^$]*)\$ Jahren \(Faustregel \$72 : p \\approx ([^$]*)\$\)/g,
            (m, a, b) => 'يتضاعف رأس المال بعد $n = \\dfrac{\\ln 2}{\\ln q} \\approx ' + a + '$ سنة (قاعدة تقريبية: $72 : p \\approx ' + b + '$)'],
        [/\$ €(?=<\/p>| ·)/g, '$$ يورو'],
        // (end ar-5)

        // book ar-7 mathe8-ar:
        // (end ar-7)

        // book ar-11 mathe10-ar:
        // money of tilgung: "1.234,56 €" in a cell, before " ·" or "," → "1 234,56 يورو" (thousands with U+00A0; only there, so no
        // euro sentence of another module's phrases is changed before it is looked up)
        [/(\d{1,3}(?:\.\d{3})*)(,\d+)? €(?=<| ·|,)/g, (m, n, d) => n.replace(/\./g, '\u00a0') + (d || '') + ' يورو'],
        // (end ar-11)

        // book ar-17 mathefos11-ar:
        // (end ar-17)
    ]
});
