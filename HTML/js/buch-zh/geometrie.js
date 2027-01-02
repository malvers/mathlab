/* js/buch-zh/geometrie.js — Chinese for the widgets of js/buch-geometrie.js.
 * Loaded by the Chinese editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('geometrie', {
    word: {
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // the whole module (first Chinese book with the widgets of js/buch-geometrie.js); the letters M, O, h_s stay (shuyu.md)
        // kreisteil: Kreisbogen = 圆弧 (b), Kreisausschnitt = 扇形, Mittelpunktswinkel = 圆心角
        'Radius $r$': '半径 $r$', 'Mittelpunktswinkel $\\alpha$': '圆心角 $\\alpha$', 'Kreisbogen': '圆弧', 'Kreisausschnitt': '扇形',
        // pythagoras: Kathetensatz / Höhensatz = 射影定理（直角边 / 高）; p, q, h stay
        'Pythagoras': '勾股定理', 'Kathetensatz': '直角边射影定理', 'Höhensatz': '高的射影定理', 'Satz': '定理', 'gleichschenklig': '等腰',
        'Zieh am Punkt $C$. Er bleibt auf dem Thaleskreis über $\\overline{AB}$, deshalb ist der Winkel bei $C$ immer ein rechter.':
        '拖动点 $C$。它始终在以 $\\overline{AB}$ 为直径的泰勒斯圆上，所以 $C$ 处的角总是直角。',
        // trigo: Gegenkathete / Ankathete = 对边 / 邻边
        'Sinus': '正弦', 'Kosinus': '余弦', 'Tangens': '正切', 'Verhältnis': '比', 'Winkel $\\alpha$': '角 $\\alpha$', 'Hypotenuse $c$': '斜边 $c$',
        'Gegenkathete a': '对边 a', 'Ankathete b': '邻边 b', 'Hypotenuse c': '斜边 c',
        // vieleck
        'Ecken verdoppeln': '顶点数加倍', 'Zurück auf 6': '回到 6', 'Anzahl der Ecken $n$': '顶点数 $n$', 'innen': '内接', 'außen': '外切',
        // spitzkoerper: Seitenhöhe h_s = 斜高, Seitenkante = 侧棱 s, Mantellinie = 母线 s
        'Quadratische Pyramide': '正四棱锥', 'Kreiskegel': '圆锥', 'Körper': '几何体', 'Seitenhöhe': '斜高',
        'Seitenkante': '侧棱', 'Hilfsdreieck': '辅助三角形', 'Grundkante $a$': '底面边长 $a$', 'Höhe $h$': '高 $h$',
        // goldenerschnitt: goldener Schnitt = 黄金分割, goldenes Rechteck = 黄金矩形, goldene Spirale = 黄金螺线
        'Strecke teilen': '分割线段', 'Goldenes Rechteck': '黄金矩形', 'Pentagramm': '五角星', 'Ansicht': '视图',
        'Golden teilen': '黄金分割', 'Quadrate abschneiden': '切去正方形', 'Ganzes : größerer Teil': '全长 : 较长部分',
        'größerer : kleinerer Teil': '较长部分 : 较短部分', 'Seite': '边', 'größerer Teil': '较长部分', 'kleinerer Teil': '较短部分',
        // book zh-13 mathegy9-zh: its widget words are already in the blocks above
    },
    phrase: [
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // titelbildgy9 (a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: rechtwinkliges Dreieck mit den Quadraten über seinen Seiten, ein goldenes Rechteck mit Spirale, ein Kreis zwischen zwei Sechsecken und eine Parabel',
        '封面图：各边上带正方形的直角三角形，带螺线的黄金矩形，夹在两个六边形之间的圆，以及一条抛物线'],
        // kreisteil
        ['Kreis mit Kreisausschnitt und Kreisbogen', '带扇形和圆弧的圆'], ['Anteil am Vollkreis: $', '占整圆的比例：$'],
        ['Zieh am Ende des Bogens. Zum Vergleich der ganze Kreis: $u \\approx ', '拖动弧的端点。作为比较，整个圆：$u \\approx '],
        // pythagoras
        ['Rechtwinkliges Dreieck mit Quadraten über den Seiten', '各边上带正方形的直角三角形'], ['$ und $', '$ 和 $'],
        ['Die beiden Kathetenquadrate haben zusammen genau den Flächeninhalt des Hypotenusenquadrats.', '两个直角边上的正方形面积之和恰好等于斜边上的正方形的面积。'],
        ['Jedes Kathetenquadrat ist so groß wie das Rechteck darunter.', '每个直角边上的正方形都与它下面的矩形一样大。'],
        ['Das Höhenquadrat ist so groß wie das Rechteck aus den beiden Hypotenusenabschnitten.', '高上的正方形与由斜边的两段构成的矩形一样大。'],
        // trigo
        ['Rechtwinkliges Dreieck mit Winkel alpha', '含角 alpha 的直角三角形'], ['\\text{Gegenkathete}', '\\text{对边}'],
        ['\\text{Ankathete}', '\\text{邻边}'], ['\\text{Hypotenuse}', '\\text{斜边}'],
        ['Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.',
        '改变 $c$：三角形变大或变小，三个比值保持不变。它们只取决于角。'],
        // vieleck
        ['Kreis mit einbeschriebenem und umbeschriebenem Vieleck', '带内接和外切多边形的圆'],
        ['Kreis mit $r = 1$, also $u = 2\\pi$. Umfang durch $2$:', '$r = 1$ 的圆，所以 $u = 2\\pi$。周长除以 $2$：'],
        // spitzkoerper: the aria of the picture
        ['Quadratische Pyramide im Schrägbild mit Hilfsdreieck', '正四棱锥的斜二测图，带辅助三角形'],
        ['Kreiskegel im Schrägbild mit Hilfsdreieck', '圆锥的斜二测图，带辅助三角形'],
        // goldenerschnitt
        ['Strecke AB mit Teilungspunkt T', '带分点 T 的线段 AB'], ['Goldenes Rechteck, in Quadrate zerlegt, mit Spirale', '分成若干正方形、带螺线的黄金矩形'],
        ['Regelmäßiges Fünfeck mit Pentagramm', '带五角星的正五边形'],
        ['$\\overline{AB} = 10$ · größerer Teil $', '$\\overline{AB} = 10$ · 较长部分 $'], ['$ · kleinerer Teil $', '$ · 较短部分 $'],
        ['\\text{Ganzes}', '\\text{全长}'], ['\\text{größerer Teil}', '\\text{较长部分}'], ['\\text{kleinerer Teil}', '\\text{较短部分}'],
        ['Beide Verhältnisse sind gleich: goldener Schnitt, $', '两个比值相等：黄金分割，$'],
        ['Zieh den Punkt $T$, bis beide Verhältnisse gleich sind.', '拖动点 $T$，直到两个比值相等。'],
        [' $s$ und Diagonale $d$ des regelmäßigen Fünfecks: $', ' $s$ 和对角线 $d$（正五边形）：$'],
        ['Jede Diagonale wird von einer anderen im goldenen Schnitt geteilt: ', '每条对角线都被另一条对角线黄金分割：'],
        [', und der größere Teil ist genau so lang wie die Seite.', '，而且较长部分恰好和边一样长。'],
    ],
    rule: [
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // vieleck: "Also $3{,}1… < \pi < 3{,}2…$, Abstand $…$"
        [/Also \$([^$<]*) < \\pi < ([^$<]*)\$, Abstand \$/g, (m, lo, hi) => '所以 $' + lo + ' < \\pi < ' + hi + '$，差 $'],
        // goldenerschnitt: the golden rectangle
        [/Seiten \$([^$]*) : 1\$\. Schneidet man das Quadrat über der kurzen Seite ab, bleibt wieder ein goldenes Rechteck übrig, um den Faktor \$\\Phi\$ verkleinert\./g,
        (m, r) => '两边之比 $' + r + ' : 1$。切去短边上的正方形，剩下的又是一个黄金矩形，缩小了 $\\Phi$ 倍。'],
        [/Nach (\d+) Schnitt(?:en)? ist die lange Seite nur noch \$([^$]*)\$ so lang\. Die Viertelkreise bilden die <b>goldene Spirale<\/b>\./g,
        (m, n, f) => '切 ' + n + ' 次后，长边只剩原来的 $' + f + '$。这些四分之一圆组成<b>黄金螺线</b>。'],
    ]
});
