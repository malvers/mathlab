/* js/buch-zh/gy12.js — Chinese for the widgets of js/buch-gy12.js.
 * Loaded by the Chinese editions right after js/buch-gy12.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy12', {
    word: {
        // book zh-5 mathe13lk-zh:
        // summen (lb3-2): Untersumme U_n = 下和, Obersumme O_n = 上和 (the letters stay); the methods as in numerik.js
        'Hier ist das Verfahren schon exakt.': '这里这种方法已经是精确的。',
        'Rechtecke links': '左端点矩形', 'Rechtecke rechts': '右端点矩形', 'Rechtecke Mitte': '中点矩形', 'Trapeze': '梯形',
        'Verfahren': '方法', 'Anzahl der Streifen $n$': '分割条数 $n$', 'Streifen unter einem Funktionsgraphen': '函数图象下方的窄条',
        'Näherung': '近似值', 'Fehler': '误差',
        // schaetzen (lb5-1): Stichprobe = 样本, Sollwert = 标准值, Prüferin = 质检员
        'Stichprobenumfang $n$': '样本容量 $n$', 'Neue Stichprobe': '新样本', '+1000 Stichproben': '+1000 个样本', 'Anzahl': '个数',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': '样本中各瓶灌装量的点图，标出样本均值和标准值',
        'Sollwert': '标准值',
        // book zh-8 mathegy12-zh: its widget words are already in the blocks above
    },
    phrase: [
        // book zh-5 mathe13lk-zh:
        // schaetzen (lb5-1)
        ['(wahr: ', '（真实值：'],
        // summen (lb3-2)
        [' mit $n = ', '，$n = '],
        ['Untersumme (grün) $U_{', '下和（绿色）$U_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · 上和（红色，在上面）$O_{'],
        ['$ · Unterschied $', '$ · 差 $'], ['Dazwischen liegt immer $', '两者之间总是 $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.',
        '$。窄条越多，$U_n$ 和 $O_n$ 就越接近；它们共同的极限就是积分。'],
        ['$ · genauer Wert $', '$ · 精确值 $'], ['$ kleiner.', '$。'], [' (ohne Stammfunktion, nur numerisch)', '（没有初等原函数，只能数值计算）'],
        ['Hier ist das Verfahren schon exakt.', '这里这种方法已经是精确的。'],
        ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', '窄条数加倍：误差大约缩小为原来的 1/$'],
        // schaetzen
        [' Werte)', ' 个值）'], ['Stichprobe: ', '样本：'], ['Im Mittel über ', ''], [' Stichproben: $\\bar{x} \\approx ', ' 个样本的平均：$\\bar{x} \\approx '],
        ['$ (wahr: ', '$（真实值：'], ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '用 $\\tfrac{1}{n-1}$ 计算的 $s^2$：$'], ['$, mit $\\tfrac1n$: $', '$，用 $\\tfrac1n$：$'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', '除以 $n$ 得到的结果平均偏小，是真实值的 $\\tfrac{n-1}{n} = '], ['$ zu tief.', '$ 倍。'],
        ['Die Anlage füllt im Mittel $\\mu = ', '灌装机平均灌装 $\\mu = '], ['$ ml mit der Standardabweichung $\\sigma = ', '$ ml，标准差为 $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ ml。但质检员并不知道这些：她要根据样本来估计这两个值。'],
    ],
    rule: [
        // book zh-5 mathe13lk-zh:
        // schaetzen (lb5-1): "Im Mittel über N Stichproben" in Chinese word order
        [/Im Mittel über (\d+) Stichproben: /g, '$1 个样本的平均：'],
        // summen (verfahren): "Trapeze mit $n = 4$: $…$" → "梯形，$n = 4$：$…$"
        [/(<p style="margin:0 0 6px">)(Rechtecke links|Rechtecke rechts|Rechtecke Mitte|Trapeze) mit \$n = (\d+)\$: /g,
        (m, p, k, n) => p + { 'Rechtecke links': '左端点矩形', 'Rechtecke rechts': '右端点矩形', 'Rechtecke Mitte': '中点矩形', 'Trapeze': '梯形' }[k] + '，$n = ' + n + '$：'],
    ]
});
