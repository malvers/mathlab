/* js/buch-zh/finanz.js — Chinese for the widgets of js/buch-finanz.js.
 * Loaded by the Chinese editions right after js/buch-finanz.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('finanz', {
    word: {
        // book zh-6 mathefos11-zh:
        // zh0 helpers and zins (the letters K and p as on the pages)
        'Startkapital $K_0$ in €': '初始本金 $K_0$（欧元）', 'Zinssatz $p$': '利率 $p$', 'Laufzeit $n$': '期限 $n$',
        'Jahre': '年', 'Kapital in €': '本金（欧元）', 'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': '逐年的本金：复利与单利',
        'mit Zinseszins &nbsp;': '复利 &nbsp;', 'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': '单利（利息不再计息）',
        'doppeltes Startkapital': '初始本金的 2 倍',
        // tilgung: Annuität = 年金（等额本息）, Ratentilgung = 等额本金还款, Tilgung = 还本, Rate = 还款额
        'Annuitätendarlehen': '等额本息贷款', 'Ratentilgung': '等额本金还款', 'Sparplan': '储蓄计划',
        'Kredit $S_0$ in €': '贷款 $S_0$（欧元）', 'Sparrate je Jahr $R$ in €': '每年存入 $R$（欧元）',
        'Zahlungen Jahr für Jahr als gestapelte Säulen': '用堆积柱形图表示的逐年付款',
        'Kapital am Anfang': '年初本金', 'Zinsen': '利息', 'Einzahlung': '存入', 'Kapital am Ende': '年末本金',
        'Restschuld am Anfang': '年初剩余本金', 'Tilgung': '还本', 'Rate': '还款额', 'Restschuld am Ende': '年末剩余本金',
        'eingezahlt &nbsp;': '存入 &nbsp;', 'Zinsen (Kapital am Jahresende)': '利息（年末本金）', 'Zinsen &nbsp;': '利息 &nbsp;',
        'Tilgung (zusammen: die Rate)': '还本（合起来就是还款额）', 'Jahr': '年份',
        // tilgung: a class name that check.mjs takes for text (identity)
        'b-table-wrap b-scroll fz-tab': 'b-table-wrap b-scroll fz-tab',
    },
    phrase: [
        // book zh-6 mathefos11-zh:
        // zins
        ['Zinseszins: $', '复利：$'], ['Einfache Verzinsung: $', '单利：$'],
        [' · Zinseszins bringt <b>', ' · 复利多带来 <b>'], ['</b> mehr', '</b>'],
        ['Verdopplung nach $n = ', '翻一番需要 $n = '], ['$ Jahren (Faustregel $', '$ 年（72 法则 $'],
        ['Verdopplung nach $n = \\dfrac{\\ln 2}{\\ln q} \\approx ', '翻一番需要 $n = \\dfrac{\\ln 2}{\\ln q} \\approx '], ['$ Jahren (Faustregel $72 : p \\approx ', '$ 年（72 法则 $72 \\div p \\approx '],
        // tilgung
        ['Endkapital: $', '本利和：$'], ['Eingezahlt: ', '存入：'], [' · Zinsen: <b>', ' · 利息：<b>'],
        ['</b> (Einzahlung jeweils am Jahresende)', '</b>（每次都在年末存入）'],
        ['Annuität (jedes Jahr gleich): $', '年金（每年相同）：$'],
        ['Die Zinsen werden jedes Jahr kleiner, die Tilgung wächst. Zinsen insgesamt: <b>', '利息每年减少，还本增加。利息合计：<b>'],
        ['Tilgung (jedes Jahr gleich): $', '还本（每年相同）：$'], [' · erste Rate ', ' · 第一期还款 '], [', letzte Rate ', '，最后一期还款 '],
        ['Die Rate sinkt, weil die Restschuld und damit die Zinsen sinken. Zinsen insgesamt: <b>', '还款额递减，因为剩余本金减少，利息也随之减少。利息合计：<b>'],
    ],
    rule: [
        // book zh-6 mathefos11-zh:
        // slider values: "20 J." → "20 年"
        [/^(\d+) J\.$/, '$1 年'],
        // zins, tilgung: an amount in a formula followed by the euro sign, "$9030.56$ €" → "$9030.56$ 欧元"
        [/\$ €/g, '$ 欧元'],
        // zins, tilgung: the amounts of eur() are German numbers (toLocaleString('de-DE')): 1.030,56 € → 1 030.56 €, the euro rule
        // of js/buch-zh.js then writes 欧元 (the slider values "5.000" never reach the dictionary: no letter in them)
        [/(\d{1,3}(?:\.\d{3})*),(\d{2}) €/g, (m, a, b) => a.replace(/\./g, ' ') + '.' + b + ' €'],
        // zins: the closing bracket of "(Faustregel $72 : p \approx 24$)" full-width, as the opening one of the piece above
        [/(Faustregel \$72 : p \\approx [^$]*)\$\)/g, '$1$）'],
    ]
});
