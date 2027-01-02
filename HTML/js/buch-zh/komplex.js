/* js/buch-zh/komplex.js — Chinese for the widgets of js/buch-komplex.js.
 * Loaded by the Chinese editions right after js/buch-komplex.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('komplex', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs komplex/*): none
        // book zh-20 mathegy10-zh:
        // quadkomplex: x² + px + q = 0 keeps p, q and D = (p/2)² − q (shuyu question 23: "即 Δ/4" once in the widget)
        'Parabel y = x² + px + q': '抛物线 y = x² + px + q', 'Die beiden Lösungen in der Gaußschen Zahlenebene': '复平面内的两个解',
        // zeiger: Betrag = 模, Argument = 辐角, Gaußsche Zahlenebene = 复平面
        'Betrag und Argument': '模与辐角', 'mal $\\mathrm{i}$': '乘 $\\mathrm{i}$', 'Quadrat $z^2$': '平方 $z^2$', 'Ansicht': '视图',
        'Komplexe Zahl als Pfeil in der Gaußschen Zahlenebene': '复平面内用箭头表示的复数',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs komplex/*): none
        // book zh-20 mathegy10-zh:
        // quadkomplex
        ['$ · Diskriminante $D = \\left(\\tfrac{p}{2}\\right)^2 - q = ', '$ · 判别式 $D = \\left(\\tfrac{p}{2}\\right)^2 - q = \\tfrac{\\Delta}{4} = '],
        ['$D > 0$: zwei reelle Lösungen $x_{1,2} = ', '$D > 0$：两个实数解 $x_{1,2} = '],
        ['$, die Parabel schneidet die $x$-Achse zweimal.', '$，抛物线与 $x$ 轴有两个交点。'],
        ['$D = 0$: genau eine Lösung $x = ', '$D = 0$：恰好一个解 $x = '], ['$, die Parabel berührt die $x$-Achse.', '$，抛物线与 $x$ 轴相切。'],
        ['$D < 0$: keine reelle Lösung, die Parabel bleibt über der $x$-Achse. In $\\mathbb{C}$: $z_{1,2} = ', '$D < 0$：没有实数解，抛物线始终在 $x$ 轴上方。在 $\\mathbb{C}$ 中：$z_{1,2} = '],
        ['\\,\\mathrm{i}$, zwei <b>konjugiert komplexe</b> Zahlen, gespiegelt an der reellen Achse.', '\\,\\mathrm{i}$，两个关于实轴对称的<b>共轭复数</b>。'],
        ['Vieta stimmt auch hier: $z_1 + z_2 = ', '韦达定理在这里也成立：$z_1 + z_2 = '], [' = -p$ und $z_1 \\cdot z_2 = ', ' = -p$，$z_1 \\cdot z_2 = '],
        // zeiger
        ['$ · Realteil $', '$ · 实部 $'], ['$, Imaginärteil $', '$，虚部 $'], ['Betrag $|z| = \\sqrt{', '模 $|z| = \\sqrt{'],
        ['$ (Pythagoras) · Argument $\\varphi \\approx ', '$（勾股定理）· 辐角 $\\varphi \\approx '], ['^\\circ$, der Winkel zur positiven reellen Achse', '^\\circ$，即与实轴正方向所成的角'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird der Pfeil um $90^\\circ$ <b>gegen den Uhrzeigersinn gedreht</b>, der Betrag bleibt $', '因为 $\\mathrm{i}^2 = -1$，箭头<b>按逆时针方向旋转</b> $90^\\circ$，模仍为 $'],
        ['$. Viermal mal $\\mathrm{i}$ ergibt eine volle Drehung: $\\mathrm{i}^4 = 1$.', '$。乘四次 $\\mathrm{i}$ 正好转一整圈：$\\mathrm{i}^4 = 1$。'],
        ['Der Betrag wird quadriert ($', '模被平方（$'], ['$), das Argument verdoppelt ($\\approx ', '$），辐角加倍（$\\approx '],
    ],
    rule: [
        // zh0: notation of the module, for every book: none
    ]
});
