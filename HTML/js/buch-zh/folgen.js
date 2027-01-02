/* js/buch-zh/folgen.js — Chinese for the widgets of js/buch-folgen.js.
 * Loaded by the Chinese editions right after js/buch-folgen.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The number rule of js/buch-zh.js runs first, so a German 0{,}5 in a piece is written 0.5 here.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('folgen', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ, LIM: the names of the sequences (等差数列 / 等比数列 as in Chinese schools)
        'arithmetisch': '等差', 'geometrisch': '等比', 'alternierend': '摆动',
        // book zh-20 mathegy10-zh:
        // folge, epsilonschlauch: Folge = 数列, Glied = 项, Grenzwert = 极限, the strip around the limit = ε 带
        'Folge': '数列', 'Anzahl der Glieder': '项数', 'Glieder einer Zahlenfolge als Punkte': '用点表示的数列的项',
        'Breite $\\varepsilon$ des Schlauchs': '带宽 $\\varepsilon$', 'Folgenglieder und ein Streifen um den Grenzwert': '数列的项和极限周围的一条带',
        // kreisparameter ('Kurve', 'Abspielen', 'Anhalten' are words of js/buch-zh/funktionen.js)
        'Kreis': '圆', 'Ellipse (Ausblick)': '椭圆（展望）', 'Parameter $t$ (Winkel)': '参数 $t$（角）', 'Radius $r$': '半径 $r$',
        'Halbachse $a$': '半轴 $a$', 'Halbachse $b$': '半轴 $b$',
        // folge: the names of the last two sequences (the stepper labels of SEQ)
        'Fibonacci': '斐波那契', 'Heron (√2)': '海伦法 (√2)',
        'Ein Punkt läuft auf einem Kreis, gesteuert vom Parameter t': '一个点在参数 t 的控制下沿圆运动',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ: what the widget folge says about each sequence (单调性、有界性、极限)
        ['streng monoton <b>steigend</b>: $a_{n+1} - a_n = 3 > 0$', '<b>单调递增</b>：$a_{n+1} - a_n = 3 > 0$'],
        ['nach unten beschränkt ($a_n \\geq 2$), nach oben <b>nicht</b> beschränkt', '有下界（$a_n \\geq 2$），<b>没有</b>上界'],
        ['kein Grenzwert: Die Glieder wachsen über jede Grenze.', '没有极限：各项无限增大。'],
        ['streng monoton <b>fallend</b>: $\\tfrac{a_{n+1}}{a_n} = 0.5 < 1$', '<b>单调递减</b>：$\\tfrac{a_{n+1}}{a_n} = 0.5 < 1$'],
        ['streng monoton <b>fallend</b>: $\\tfrac1n$ wird immer kleiner', '<b>单调递减</b>：$\\tfrac1n$ 越来越小'],
        ['<b>nicht</b> monoton: Das Vorzeichen wechselt bei jedem Glied', '<b>不</b>单调：每一项都变号'],
        ['Grenzwert $0$, von beiden Seiten abwechselnd', '极限为 $0$，从两侧交替趋近'],
        ['ab dem zweiten Glied streng monoton <b>steigend</b>', '从第二项起<b>单调递增</b>'], ['nach oben <b>nicht</b> beschränkt', '<b>没有</b>上界'],
        ['kein Grenzwert. Aber die Quotienten $\\tfrac{a_{n+1}}{a_n}$ nähern sich dem goldenen Schnitt $1.618\\ldots$', '没有极限。但商 $\\tfrac{a_{n+1}}{a_n}$ 趋近黄金分割比 $1.618\\ldots$'],
        ['ab dem zweiten Glied streng monoton <b>fallend</b>', '从第二项起<b>单调递减</b>'],
        ['Grenzwert $\\sqrt2 \\approx 1.414214$, schon $a_5$ stimmt auf elf Nachkommastellen', '极限为 $\\sqrt2 \\approx 1.414214$，$a_5$ 就已经有十一位小数正确'],
        ['beschränkt: $', '有界：$'], ['Grenzwert $', '极限为 $'],
        // book zh-20 mathegy10-zh:
        // folge: the formulas (通项式 / 递推式, as exponential.js) and the three headings
        ['explizit: keine einfache Formel, die Folge ist <b>rekursiv</b> festgelegt.', '通项式：没有简单的公式，数列由<b>递推</b>给出。'],
        ['explizit: $', '通项式：$'], ['rekursiv: $', '递推式：$'],
        ['<b>Monotonie:</b> ', '<b>单调性：</b>'], ['<b>Schranken:</b> ', '<b>有界性：</b>'], ['<b>Grenzwert:</b> ', '<b>极限：</b>'],
        // epsilonschlauch (the last sentence is a rule below)
        ['$ hat den Grenzwert $g = ', '$ 的极限为 $g = '], ['$. Schlauch: $', '$。ε 带：$'],
        // kreisparameter
        ['$ im Bogenmaß · ', '$（弧度制）· '],
        ['Probe: $x^2 + y^2 = r^2(\\cos^2 t + \\sin^2 t) = r^2 = ', '检验：$x^2 + y^2 = r^2(\\cos^2 t + \\sin^2 t) = r^2 = '],
        ['$. Jeder Wert von $t$ liefert einen Punkt, der genau $r$ vom Mittelpunkt entfernt ist.', '$。$t$ 的每一个值都给出一个到圆心的距离恰好为 $r$ 的点。'],
        ['Mit zwei verschiedenen Halbachsen wird der Kreis in einer Richtung gestreckt: eine <b>Ellipse</b>, $\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1$. So laufen Planeten um die Sonne.',
            '两个半轴不同时，圆在一个方向上被拉伸：得到一个<b>椭圆</b>，$\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1$。行星就是这样绕太阳运行的。'],
    ],
    rule: [
        // zh0: notation of the module, for every book (lg is the common logarithm in China too: nothing to change)
        // book zh-20 mathegy10-zh:
        // epsilonschlauch: "Ab $n_0 = 7$ liegen alle weiteren Glieder im Schlauch, davor liegen 6 außerhalb. …"
        [/Ab \$n_0 = (\d+)\$ liegen <b>alle<\/b> weiteren Glieder im Schlauch, davor (?:liegen (\d+) außerhalb|keines außerhalb)\. Mach \$\\varepsilon\$ kleiner: \$n_0\$ wird größer, aber es gibt <b>immer<\/b> eins\. Genau das bedeutet „Grenzwert“\./g,
            (m, n0, k) => '从 $n_0 = ' + n0 + '$ 起，后面<b>所有的</b>项都在 ε 带内；在此之前' + (k ? '有 ' + k + ' 项在带外' : '没有项在带外') +
                '。把 $\\varepsilon$ 变小：$n_0$ 会变大，但<b>总</b>存在这样的 $n_0$。这正是“极限”的含义。'],
    ]
});
