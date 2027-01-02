/* js/buch-zh/gy12lk.js — Chinese for the widgets of js/buch-gy12lk.js.
 * Loaded by the Chinese editions right after js/buch-gy12lk.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy12lk', {
    word: {
        // book zh-5 mathe13lk-zh:
        // helpers of the module: the solids of rotation (BODIES of rotation) and the improper integrals (UFN of uneigentlich)
        'Kegel': '圆锥', 'Kugel': '球', 'Paraboloid': '旋转抛物面', 'Fass': '木桶', '1/√x bei 0': '0 处的 1/√x',
        // normalverteilung and moivre (lb4): Dichte = 密度, Verteilungsfunktion = 分布函数, Säule = 柱
        'Standardabweichung $\\sigma$': '标准差 $\\sigma$', '$\\sigma$-Regeln': '$\\sigma$ 原则', 'Dichte': '密度', 'Verteilungsfunktion': '分布函数', 'Ansicht': '视图',
        'Dichtefunktion der Normalverteilung mit markierter Fläche': '正态分布的密度函数，标出了一块面积', 'Histogramm': '直方图', 'standardisiert': '标准化',
        'erfüllt': '满足', 'nicht erfüllt': '不满足',
        'Histogramm der Binomialverteilung mit der Glockenkurve gleichen Erwartungswerts und gleicher Standardabweichung': '二项分布的直方图，以及期望和标准差都相同的钟形曲线',
        // hesse2d (wp1-1): Hessesche Normalform = 黑塞法线式, Lot = 垂线
        'Richtung des Normalenvektors': '法向量的方向',
        'Gerade mit Normaleneinheitsvektor, ein Punkt P und sein Lot auf die Gerade': '带单位法向量的直线、一个点 P 以及 P 到直线的垂线',
        'P liegt auf der Geraden.': 'P 在直线上。', 'Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.': '为正：P 在 $\\vec n_0$ 所指的一侧。',
        'Negativ: P liegt auf der anderen Seite.': '为负：P 在另一侧。',
        // rotation (lb3-4): Rotationskörper = 旋转体, Kreisscheibe = 圆片
        'Ziehen zum Drehen': '拖动可旋转', 'Welcher Körper?': '哪个旋转体？', 'Kreisscheiben $n$': '圆片个数 $n$', 'aus': '关',
        'Rotationskörper im räumlichen Koordinatensystem, durch Ziehen drehbar': '空间直角坐标系中的旋转体，拖动可旋转',
        'Schalte Kreisscheiben zu: Jede Scheibe hat das Volumen $\\pi \\, r^2 \\, \\Delta x$ mit $r = f(x)$.': '加上圆片：每个圆片的体积为 $\\pi \\, r^2 \\, \\Delta x$，其中 $r = f(x)$。',
        // abstand3d (lb7-2): Lotfußpunkt = 垂足; the presets of mode gg are words of vektoren.js
        'Das 3D-Modul fehlt.': '缺少三维模块。', 'Beispiel 3': '例 3', 'Ursprungsgerade': '过原点的直线', 'P auf g': 'P 在 g 上',
        // integralfunktion (lb3-2): Integralfunktion = 积分函数, untere Grenze = 积分下限
        'Welche Funktion?': '哪个函数？', 'untere Grenze $a$': '积分下限 $a$', 'Graph von f mit der Fläche von a bis x': 'f 的图象以及从 a 到 x 的面积',
        'Graph der Integralfunktion mit Tangente': '积分函数的图象及其切线',
    },
    phrase: [
        // book zh-5 mathe13lk-zh:
        // normalverteilung and moivre (lb4)
        [' mit $\\mu = ', '，其中 $\\mu = '], ['$ und $\\sigma = ', '$，$\\sigma = '],
        ['Standardisieren: $Z = \\dfrac{X - \\mu}{\\sigma}$ ist standardnormalverteilt.', '标准化：$Z = \\dfrac{X - \\mu}{\\sigma}$ 服从标准正态分布。'],
        ['. Das ist die gelbe Fläche.', '。这就是黄色的面积。'], ['. Das ist der gelbe Anstieg der Verteilungsfunktion.', '。这就是分布函数黄色的增量。'],
        ['Standardisiert: Jede Säule wird um $\\mu$ verschoben, in der Breite durch $\\sigma$ geteilt und in der Höhe mit $\\sigma$ multipliziert. Für großes $n$ legen sich alle Histogramme auf dieselbe Kurve $\\varphi$.',
        '标准化：每个柱平移 $\\mu$，宽度除以 $\\sigma$，高度乘 $\\sigma$。$n$ 很大时，所有直方图都贴合在同一条曲线 $\\varphi$ 上。'],
        ['Größte Abweichung zwischen $P(X = k)$ und der Glockenkurve an der Stelle $k$: $', '$P(X = k)$ 与钟形曲线在 $k$ 处的值之间的最大偏差：$'],
        ['$, Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$，标准差 $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        ['Laplace-Bedingung $\\sigma > 3$: ', '拉普拉斯条件 $\\sigma > 3$：'],
        // hesse2d
        ['Hessesche Normalform: $', '黑塞法线式：$'], ['mit $|\\vec n_0| = 1$.', '，其中 $|\\vec n_0| = 1$。'], ['mit $|\\vec n_0| = 1$。', '，其中 $|\\vec n_0| = 1$。'], ['Punkt einsetzen: $', '代入点的坐标：$'],
        ['Abstand $d(P, g) \\approx ', '距离 $d(P, g) \\approx '],
        ['$. P liegt auf der Geraden.', '$。P 在直线上。'], ['$. Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.', '$。为正：P 在 $\\vec n_0$ 所指的一侧。'],
        ['$. Negativ: P liegt auf der anderen Seite.', '$。为负：P 在另一侧。'],
        // rotation
        ['$, Abweichung $', '$，偏差 $'],
        // abstand3d
        ['Lotfußpunkt: $', '垂足：$'], ['$ gibt $t = ', '$ 得 $t = '], ['Kontrolle mit dem Vektorprodukt: $', '用向量积检验：$'],
        ['. $P$ liegt auf $g$.', '。$P$ 在 $g$ 上。'], ['. $P$ liegt auf $g$。', '。$P$ 在 $g$ 上。'],
        ['$: Die Geraden sind parallel. Dann ist ihr Abstand der Abstand des Punktes $Q$ von $g$: $d ', '$：两条直线平行。它们之间的距离就是点 $Q$ 到 $g$ 的距离：$d '],
        [', sie sind identisch.', '，两条直线重合。'], ['$ steht auf beiden Geraden senkrecht, $', '$ 与两条直线都垂直，$'],
        // integralfunktion
        [' (x links von a: das Integral zählt rückwärts)', '（x 在 a 的左边：积分反向计算）'],
        ['Die pinke Tangente an $I$ hat die Steigung $', '$I$ 的图象上那条粉色切线的斜率为 $'], ['$, und das ist genau $f(', '$，正好等于 $f('],
        [')$. Das ist der Hauptsatz: $I_a\'(x) = f(x)$.', ')$。这就是基本定理：$I_a\'(x) = f(x)$。'],
    ],
    rule: [
        // book zh-5 mathe13lk-zh:
        // normalverteilung: N(μ; σ²) with symbols only takes a comma
        [/N\(\\mu;\\ \\sigma\^2\)/g, 'N(\\mu, \\sigma^2)'],
        // rotation: "$f(x) = …$ auf $[-2;\ 2]$ dreht sich um die $x$-Achse: " in Chinese word order, the interval with a comma
        [/\$ auf \$\[([^\]$]*)\]\$ dreht sich um die \$x\$-Achse: /g, (m, l) => '$ 在 $[' + l.replace(/;\\ |,\\ /, ', ') + ']$ 上的图象绕 $x$ 轴旋转：'],
        // rotation: "Summe der 12 Kreisscheiben (Radius in der Mitte jedes Streifens): "
        [/Summe der (\d+) Kreisscheiben \(Radius in der Mitte jedes Streifens\): /g, '$1 个圆片的体积之和（半径取每个窄条中点处的值）：'],
        // abstand3d: intersection point S, skew lines with the feet F and G
        [/\. Abstand \$0\$: Die Geraden <b>schneiden<\/b> sich in \$S\(([^)]*)\)\$[.。]/g, '。距离为 $$0$$：两条直线<b>相交</b>于 $$S($1)$$。'],
        [/\. <b>Windschief<\/b>; das kürzeste Verbindungsstück \(pink\) verbindet \$F\(([^)]*)\)\$ und \$G\(([^)]*)\)\$[.。]/g, '。两条直线<b>异面</b>；最短的连接线段（粉色）连接 $$F($1)$$ 和 $$G($2)$$。'],
        // integralfunktion: "An der Stelle $x = 2$: "
        [/An der Stelle \$x = ([^$]*)\$: /g, '在 $$x = $1$$ 处：'],
    ]
});
