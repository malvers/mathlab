/* js/buch-zh/numerik.js — Chinese for the widgets of js/buch-numerik.js.
 * Loaded by the Chinese editions right after js/buch-numerik.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package ZH0 (20.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment line.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('numerik', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs numerik/*)
        // book zh-1 mathe11-zh:
        // bisektion, flaeche, mc-flaeche
        'Bisektionsverfahren': '二分法', 'Intervall halbieren': '区间折半', '5 Schritte': '5 步',
        'Schritt': '步数', 'Mitte $m$': '中点 $m$', 'Breite': '宽度',
        'x² auf [0; 2]': 'x² 在 [0, 2] 上', '√x auf [0; 4]': '√x 在 [0, 4] 上', 'sin x auf [0; π]': 'sin x 在 [0, π] 上',
        'Rechtecke links': '左端点矩形', 'Rechtecke Mitte': '中点矩形', 'Trapeze': '梯形', 'Verfahren': '方法',
        'Anzahl der Streifen $n$': '分割条数 $n$', 'Flächeninhalt mit Streifen angenähert': '用窄条近似计算面积',
        'Zufallspunkte im Rechteck, Treffer unter der Parabel': '矩形内的随机点，落在抛物线下方的点',
        // book zh-8 mathegy12-zh: its widget words are already in the blocks above
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs numerik/*)
        // book zh-1 mathe11-zh:
        // bisektion, flaeche, mc-flaeche
        [' · Startintervall $', ' · 初始区间 $'], ['$ mit $f(', '$，其中 $f('], ['$ und $f(', '$ 且 $f('],
        [' · genauer Wert $', ' · 精确值 $'], [' · Fehler $', ' · 误差 $'],
        ['$ · genauer Wert $', '$ · 精确值 $'], ['$ · Fehler $', '$ · 误差 $'],
        ['Schätzwert: $A', '估计值：$A'], [' · genau: $', ' · 精确值：$'], ['Wirf Zufallspunkte in das Rechteck ', '向矩形 '],
        ['. Der Anteil der Treffer unter ', ' 内随机投点。落在 '], [' schätzt den Anteil der Fläche.', ' 下方的点所占的比例，就是面积所占比例的估计值。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-1 mathe11-zh:
        // flaeche: "Näherung mit $n = 8$: $A \approx …$" → "$n = 8$ 时的近似值：$A \approx …$"
        [/Näherung mit \$n = (\d+)\$: /g, (m, n) => '$n = ' + n + '$ 时的近似值：'],
        // the buttons "+1 000 Punkte" (a narrow space as the widget writes it, kept as the thousands space) → "+1 000 个点"
        [/\+(\d[\d\s\u00a0\u202f]*) Punkte(?=<|$)/g, (m, n) => '+' + n + ' 个点'],
        // mc-flaeche "Von $500$ Punkten liegen $160$ unter der Parabel. Rechteck: …"
        [/Von \$(\d+)\$ Punkten liegen \$(\d+)\$ unter der Parabel\. Rechteck: (\$[^$]*\$)\. /g,
            (m, n, k, r) => '$' + n + '$ 个点中有 $' + k + '$ 个落在抛物线下方。矩形：' + r + '。'],
    ]
});
