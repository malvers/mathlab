/* js/buch-zh/gy11lk-stoch.js — Chinese for the widgets of js/buch-gy11lk-stoch.js.
 * Loaded by the Chinese editions right after js/buch-gy11lk-stoch.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy11lk-stoch', {
    word: {
        // book zh-4 mathe12lk-zh:
        // zh0 helpers of the module (outside every widget): the three examples of umkehrbaum (PRESETS)
        'Schnelltest': '快速检测', 'Spamfilter': '垃圾邮件过滤器', 'Zwei Maschinen': '两台机器', 'Spam': '垃圾邮件',
        // umkehrbaum (lb1-1): the tree and the inverted tree
        'von 10 000': '每 10 000 个', 'Beispiel': '例子', 'Baumdiagramm: erst A, dann B': '树状图：先 A，后 B',
        'Umgekehrtes Baumdiagramm: erst B, dann A': '反过来的树状图：先 B，后 A',
        'Dieses Bild braucht js/buch-stochastik.js.': '这幅图需要 js/buch-stochastik.js。',
        // a class name that check.mjs takes for text (identity, no known.json entry needed)
        'b-svgbox b-scroll': 'b-svgbox b-scroll',
        // galton (lb1-3): Galtonbrett = 高尔顿板, Nagelreihe = 钉子的排数, Fach = 格子, Kugel = 小球
        'Nagelreihen $n$': '钉子排数 $n$', 'nach rechts mit $p$': '以概率 $p$ 向右', 'Leeren': '清空',
        'Relative Häufigkeiten der Fächer im Vergleich mit der Binomialverteilung': '各格子的频率与二项分布的比较',
        // book zh-22 mathegy11lk-zh:
        // geburtstag (lb4-1): Geburtstagsproblem = 生日问题
        'Personen $n$': '人数 $n$', '1000 Klassen simulieren': '模拟 1000 个班级',
        'Wahrscheinlichkeit für mindestens zwei gleiche Geburtstage in Abhängigkeit von der Zahl der Personen': '至少两人生日相同的概率随人数的变化',
    },
    phrase: [
        // book zh-4 mathe12lk-zh:
        // zh0 helpers: the pieces of the example names that the legend rule below translates as a whole
        ['kein Spam', '非垃圾邮件'], ['enthält „Gratis“', '含有“免费”'], ['ohne „Gratis“', '不含“免费”'], ['Maschine 1', '机器 1'],
        ['Maschine 2', '机器 2'], ['in Ordnung', '合格'],
        // umkehrbaum
        ['Der erste Baum liefert Zähler und Nenner, der umgekehrte Baum zeigt das Ergebnis an seinem oberen Ast hinter $B$.',
            '第一个树状图给出分子和分母，反过来的树状图在它上面的分支中 $B$ 的后面显示结果。'],
        ['$: Unter der Bedingung $B$ lässt sich nichts ausrechnen.', '$：在条件 $B$ 下什么也算不出来。'],
        ['In Zahlen: Von ', '用数字表示：在 '], [' Fällen mit „', ' 个“'], ['“ sind ', '”的情形中，有 '],
        // galton
        ['$ für $X \\sim B(', '$，其中 $X \\sim B('], ['Mittleres Fach $', '平均格子 $'], ['$, Erwartungswert $n \\cdot p = ', '$，期望 $n \\cdot p = '],
        ['Lass Kugeln fallen: Jede trifft $n$ Nägel und springt jedes Mal mit $p$ nach rechts.',
            '让小球落下：每个小球碰到 $n$ 颗钉子，每次以概率 $p$ 向右弹。'],
        ['Galtonbrett mit ', '高尔顿板，'], [' Nagelreihen', ' 排钉子'],
        [' Kugeln. Balken: relative Häufigkeit je Fach, Punkte: $P(X = k)$ für $X \\sim B(', ' 个小球。柱：各格子的频率，点：$P(X = k)$，其中 $X \\sim B('],
        // book zh-22 mathegy11lk-zh:
        // geburtstag ("Alle 23 Geburtstage verschieden …" and the simulation sentence have their rules below)
        ['$P(\\text{mindestens zwei gleich}) = 1 - ', '$P(\\text{至少两人相同}) = 1 - '],
        // (the pieces below are for check.mjs; in the page the rules below have already turned these sentences)
        ['Alle ', '全部 '], [' Geburtstage verschieden: $', ' 个生日都不相同：$'], ['$ günstige von $365^{', '$ 个有利结果，共 $365^{'],
        ['}$ gleich wahrscheinlichen Ergebnissen, also $P(\\text{alle verschieden}) \\approx ', '}$ 个等可能的结果，所以 $P(\\text{全都不同}) \\approx '],
        [' In 1000 simulierten Klassen hatten ', '在 1000 个模拟的班级中，有 '], [' einen doppelten Geburtstag.', ' 个班级有人生日相同。'],
    ],
    rule: [
        // book zh-4 mathe12lk-zh:
        // umkehrbaum: the legend "$A$: krank, $\overline{A}$: gesund, $B$: positiv, $\overline{B}$: negativ." with the names of the three examples
        [/\$A\$: (.+?), \$\\overline\{A\}\$: (.+?), \$B\$: (.+?), \$\\overline\{B\}\$: (.+?)\.$/, (m, a, na, b, nb) => {
            const T = { 'krank': '患病', 'gesund': '健康', 'positiv': '阳性', 'negativ': '阴性', 'Spam': '垃圾邮件', 'kein Spam': '非垃圾邮件',
                'enthält „Gratis“': '含有“免费”', 'ohne „Gratis“': '不含“免费”', 'Maschine 1': '机器 1', 'Maschine 2': '机器 2',
                'defekt': '次品', 'in Ordnung': '合格' }, t = x => T[x] || x;
            return '$A$：' + t(a) + '，$\\overline{A}$：' + t(na) + '，$B$：' + t(b) + '，$\\overline{B}$：' + t(nb) + '。';
        }],
        // umkehrbaum: "In Zahlen: Von 680 Fällen mit „positiv“ sind 190 „krank“." - a Chinese sentence for each of the three examples
        [/In Zahlen: Von (\d[\d\u202f\u00a0 ]*?) Fällen mit „(.+?)“ sind (\d[\d\u202f\u00a0 ]*?) „(.+?)“\./g, (m, all, b, hit, a) => {
            const T = { 'positiv': ['检测呈阳性', '患病'], 'enthält „Gratis“': ['含有“免费”一词', '是垃圾邮件'],
                'defekt': ['是次品', '来自机器 1'] }[b];
            return T ? '用数字表示：在 ' + all + ' 个' + T[0] + '的情形中，有 ' + hit + ' 个' + T[1] + '。'
                : '用数字表示：在 ' + all + ' 个“' + b + '”的情形中，有 ' + hit + ' 个“' + a + '”。';
        }],
        // galton: the board in the aria label and the count of balls
        [/Galtonbrett mit (\d+) Nagelreihen/g, '高尔顿板，$1 排钉子'],
        [/(\d[\d\u202f\u00a0 ]*?) Kugeln\. Balken: relative Häufigkeit je Fach, Punkte: \$P\(X = k\)\$ für \$/g, '$1 个小球。柱：各格子的频率，点：$P(X = k)$，其中 $'],
        // umkehrbaum: the full stop after the formula of P(A | B), before the sentence that follows it
        [/\$\. (?=用数字表示|In Zahlen: |Der erste Baum liefert)/g, '$。'],
        // galton: the binomial distribution written B(n, p) as in Chinese textbooks, and the full stop after it
        [/\\sim B\((\d+);\\,([^)]*)\)\$\. ?/g, '\\sim B($1, $2)$。'],
        // book zh-22 mathegy11lk-zh:
        // geburtstag: "Alle 23 Geburtstage verschieden: $365 · … · 343$ günstige von $365^{23}$ gleich wahrscheinlichen Ergebnissen, also $P(\text{alle verschieden})"
        [/Alle (\d+) Geburtstage verschieden: (\$[^$]*\$) günstige von (\$365\^\{\d+\}\$) gleich wahrscheinlichen Ergebnissen, also \$P\(\\text\{alle verschieden\}\)/g,
            (m, n, a, b) => n + ' 个生日全都不同：在 ' + b + ' 个等可能的结果中，有 ' + a + ' 个有利结果，所以 $P(\\text{全都不同})'],
        [/ In 1000 simulierten Klassen hatten (\S+) einen doppelten Geburtstag\./g, '在 1000 个模拟的班级中，有 $1 个班级有人生日相同。'],
        // geburtstag: the full stops after the formulas
        [/(\\text\{全都不同\}\) \\approx [^$]*)\$\.<\/p>/g, '$1$。</p>'], [/(\\text\{mindestens zwei gleich\}\) = 1 - [^$]*)\$\./g, '$1$。'],
    ]
});
