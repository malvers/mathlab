/* js/buch-zh/daten.js — Chinese for the widgets of js/buch-daten.js.
 * Loaded by the Chinese editions right after js/buch-daten.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('daten', {
    word: {
        // book zh-11 mathegy7-zh:
        // achsentrick (also on the GY 9 pages; Säulendiagramm = 条形统计图)
        'Abgeschnittene Achse': '截断的坐标轴', 'Bild statt Balken': '用图画代替长条', 'Achse beginnt bei': '坐标轴起点', 'Trick': '花招',
        'Säulendiagramm Mitglieder eines Sportvereins': '条形统计图：一个体育俱乐部的会员人数',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
            '坐标轴不是从零开始的。对条形图来说这总是会误导人，因为眼睛比较的是长条的高度。在折线统计图中，坐标轴从较大的数开始是常见的，但这时要画上明显的折断符号。',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': '坐标轴从零开始：高度可以如实地比较。',
        '2020: 100 Mio. €': '2020 年：1 亿欧元', '2025: 200 Mio. €': '2025 年：2 亿欧元',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': '两个钱币符号，第二个的高度和宽度都是第一个的两倍',
        'Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.':
            '营业额<b>翻了一番</b>。右边的图画高度是左边的两倍，可是宽度也是两倍。',
        'Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.':
            '眼睛比较的是面积：$2 \\cdot 2 = 4$，图画看起来大了<b>四倍</b>。如果画成立体的，甚至是 $2^3 = 8$ 倍。',
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // the whole module (first Chinese book with the widgets of js/buch-daten.js)
        // achsentrick: Säulendiagramm = 柱形图
        'Abgeschnittene Achse': '截断的坐标轴', 'Bild statt Balken': '用图画代替柱子', 'Achse beginnt bei': '坐标轴起点', 'Trick': '把戏',
        'Säulendiagramm Mitglieder eines Sportvereins': '柱形图：一家体育协会的会员',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
        '坐标轴不是从零开始的。对柱形图来说这总会造成误导，因为眼睛比较的是柱子的高度。在折线图中坐标轴从较大的值开始很常见，但这时要有明显的截断符号。',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': '坐标轴从零开始：高度可以如实比较。',
        '2020: 100 Mio. €': '2020：1 亿欧元', '2025: 200 Mio. €': '2025：2 亿欧元',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': '两个钱的符号，第二个的高和宽都是第一个的两倍',
        'Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.':
        '营业额<b>翻了一番</b>。右边的图画高是两倍，但宽也是两倍。',
        'Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.':
        '眼睛比较的是面积：$2 \\cdot 2 = 4$，图画看起来有<b>四倍</b>大。画成立体的话甚至是 $2^3 = 8$ 倍。',
        // histogramm: Klasse = 组, Klassenbreite = 组距, absolute / relative Häufigkeit = 频数 / 频率
        'absolute Häufigkeit': '频数', 'relative Häufigkeit': '频率', 'Häufigkeit': '频数', 'Klassenbreite': '组距',
        'Erste Klasse ab': '第一组起点', 'Körpergröße in cm': '身高（cm）',
        // mittelwerte: Modalwert = 众数, Median = 中位数, Mittelwert = 平均数, Ausreißer = 离群值
        'Ausreißer dazu (75 min)': '加上离群值（75 min）', 'Ausreißer weg': '去掉离群值', 'Zurücksetzen': '重置',
        'Fahrzeit in min': '路上时间（min）', 'Median': '中位数', 'Mittelwert': '平均数', 'Modalwert': '众数',
        // streuung: Spannweite = 极差, Varianz = 方差
        'Streuung von B': 'B 的离散程度', 'Stadt am Meer': '海边城市', 'Stadt im Binnenland': '内陆城市',
        'Monatsmittel in °C': '月平均（°C）', 'Spannweite': '极差', 'Varianz $s^2$': '方差 $s^2$',
    },
    phrase: [
        // book zh-11 mathegy7-zh:
        // achsentrick
        ['Tatsächlich: $', '实际上：$'],
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // achsentrick
        ['Tatsächlich: $', '实际上：$'],
        // histogramm, mittelwerte, streuung: the arias inside the svg tags and the sentences
        ['Histogramm der Körpergrößen', '身高的频率分布直方图'],
        ['Sehr schmale Klassen zeigen fast nur Einzelwerte, sehr breite verwischen alles. Dazwischen erkennt man die Form der Verteilung.',
        '组距很小时几乎只显示单个的值，组距很大时一切都模糊了。介于两者之间时，才能看出分布的形状。'],
        ['Punktdiagramm der Fahrzeiten mit Median und Mittelwert', '路上时间的点图，标有中位数和平均数'],
        ['Geordnet ($n = ', '排序后（$n = '], ['keiner (jeder Wert kommt nur einmal vor)', '无（每个值只出现一次）'],
        ['Zieh die Punkte. Ein einzelner weiter Weg verschiebt den Mittelwert deutlich, den Median kaum.',
        '拖动这些点。单独一个很远的路程会使平均数明显移动，而中位数几乎不动。'],
        ['Zwei Datenreihen mit gleichem Mittelwert und unterschiedlicher Streuung', '平均数相同、离散程度不同的两组数据'],
        ['STADT AM MEER', '海边城市'], ['STADT IM BINNENLAND', '内陆城市'],
        ['Gleiches Jahresmittel, ganz anderes Klima. Der helle Streifen reicht von $\\bar{x} - s$ bis $\\bar{x} + s$. Modellwerte, keine Messdaten.',
        '年平均相同，气候却完全不同。浅色条带从 $\\bar{x} - s$ 到 $\\bar{x} + s$。模型数值，不是实测数据。'],
    ],
    rule: [
        // book zh-11 mathegy7-zh:
        // achsentrick: "Mitglieder eines Sportvereins. Die letzte Säule <b>wirkt</b> 3.7-mal so hoch wie die erste.", "also ein Plus von 6.1 %"
        [/Mitglieder eines Sportvereins[.。] Die letzte Säule <b>wirkt<\/b> ([\d.,]+)-mal so hoch wie die erste[.。]/g,
            '一个体育俱乐部的会员人数。最后一个长条<b>看起来</b>是第一个的 $1 倍高。'],
        [/\$, also ein Plus von ([\d.,]+) ?%[.。]/g, '$$，也就是只增加了 $1%。'],
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // achsentrick: "Mitglieder eines Sportvereins. Die letzte Säule <b>wirkt</b> 3,7-mal so hoch wie die erste.", "also ein Plus von 6,1 %"
        [/Mitglieder eines Sportvereins\. Die letzte Säule <b>wirkt<\/b> ([\d.,]+)-mal so hoch wie die erste\./g,
        (m, x) => '一家体育协会的会员。最后一根柱子<b>看起来</b>是第一根的 ' + x.replace(',', '.') + ' 倍高。'],
        [/\$, also ein Plus von ([\d.,]+) ?%\./g, (m, x) => '$，也就是增长 ' + x.replace(',', '.') + '%。'],
        // histogramm: "6 Klassen der Breite 5 cm · häufigste Klasse $[165;\,170)$ mit 9 von 40 Werten (22,5 %)" (the interval with a comma as in Chinese books)
        [/(\d+) Klassen der Breite (\d+) cm · häufigste Klasse (\$\[[^$]*\)\$) mit (\d+) von (\d+) Werten \(([\d.,]+) ?%\)/g,
        (m, k, w, c, h, n, p) => k + ' 组，组距 ' + w + ' cm · 频数最多的组 ' + c.replace(';\\,', ',\\,') + '：' + n + ' 个值中有 ' + h + ' 个（' + p.replace(',', '.') + '%）'],
        // mittelwerte: two modal values "15 und 20 min"
        [/(\d) und (?=\d+(?: und \d+)* min)/g, '$1 和 '],
    ]
});
