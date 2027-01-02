/* js/buch-zh/os9.js — Chinese for the widgets of js/buch-os9.js.
 * Loaded by the Chinese editions right after js/buch-os9.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grade 9: 人教版 初中 words; the p-q formula and D = (p/2)² - q stay as in mathegy9-zh).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('os9', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book zh-18 mathe9-zh:
        // abstandos9
        'Zwei verschiebbare Punkte und ihr Abstand als Hypotenuse': '两个可以拖动的点，它们之间的距离是斜边',
        // umkehros9 (Umkehrung = 逆定理, pythagoreische Zahlentripel = 勾股数; 'Seite $a$' as trigonometrie.js)
        'Seite $a$': '边 $a$', 'Seite $b$': '边 $b$', 'Seite $c$': '边 $c$',
        'Kein Dreieck möglich': '不能构成三角形', 'Aus diesen Seiten entsteht kein Dreieck.': '这三条边不能构成三角形。',
        'Zwei Seiten zusammen müssen länger sein als die dritte.': '任意两边之和必须大于第三边。',
        // rwdreieckos9 (Gegenkathete / Ankathete = 对边 / 邻边; 'Gegeben' as trigonometrie.js)
        'Gegeben': '已知', 'Rechtwinkliges Dreieck mit dem rechten Winkel bei C': '直角在 C 处的直角三角形',
        'Die Kathete $a$ muss kürzer sein als die Hypotenuse $c$.': '直角边 $a$ 必须比斜边 $c$ 短。',
        // steigungos9 (Steigung in Prozent = 坡度（百分比）, Steigungswinkel = 坡角)
        'Steigung in Prozent': '坡度（百分比）', '100 m waagerecht': '水平 100 m',
        '100 % sind genau $45^\\circ$: Es geht so weit hoch wie nach vorn.': '100% 正好是 $45^\\circ$：向上升高的和向前走的一样多。',
        'Mehr als 100 % ist steiler als $45^\\circ$, das gibt es nur bei Treppen und Bergbahnen.': '超过 100% 就比 $45^\\circ$ 还陡，只有楼梯和登山铁路才有这样的坡度。',
        'Die Prozentzahl wächst nicht im gleichen Maß wie der Winkel: Doppelte Prozent sind nicht doppelter Winkel.':
            '百分数和角度增长得不一样快：百分数加倍，角度并不加倍。',
        // kugelos9 (Kugel = 球; surface O and cylinder V_Z keep their German letters)
        'Radius gegeben': '已知半径', 'Volumen gegeben': '已知体积', 'Volumen $V$': '体积 $V$',
        'Radius': '半径', 'Oberfläche': '表面积', 'Volumen': '体积', 'Zylinder darum': '外切圆柱',
        'Eine Kugel in einem Zylinder, der genau um sie passt': '一个球放在正好套住它的圆柱里',
        // turmos9 (Halbkugel = 半球; 'Zylinder', 'Kegel' as gleichungen.js, 'Körper' as geometrie.js)
        'Turm: Zylinder + Kegel': '塔：圆柱 + 圆锥', 'Silo: Zylinder + Halbkugel': '筒仓：圆柱 + 半球', 'Körper': '几何体',
        'Höhe des Zylinders $h$': '圆柱的高 $h$', 'Höhe des Kegels $h_K$': '圆锥的高 $h_K$',
        'Zylinder': '圆柱', 'Kegel': '圆锥', 'Halbkugel': '半球', 'Mantellinie': '母线',
        'Turm aus einem Zylinder mit einem Kegeldach': '由圆柱和圆锥形屋顶组成的塔',
        'Silo aus einem Zylinder mit einer Halbkugel als Dach': '由圆柱和半球形顶组成的筒仓',
        'Zur Oberfläche gehören nur die Außenflächen: Der Deckkreis des Zylinders liegt innen und zählt nicht mit.':
            '表面积只算外面的面：圆柱的上底在里面，不算在内。',
        // parabelos9 (Normalparabel = 标准抛物线 as exponential.js, Scheitelpunkt S = 顶点 S; the vertex form y = (x - h)^2 + k with
        // S(h, k): the slider keeps its value d = -h, e = k; 'Streckfaktor $a$' as funktionen.js, 'Verschiebung $c$' as analysis.js)
        'Form': '形式', '$y = (x + d)^2 + e$': '$y = (x - h)^2 + k$', '$y = x^2 + p x + q$': '$y = x^2 + p x + q$',
        'Streckfaktor $a$': '系数 $a$', 'Verschiebung $c$': '平移量 $c$', '$d$ (nach links, wenn positiv)': '$d = -h$（为正时向左）',
        '$e$ (nach oben, wenn positiv)': '$e = k$（为正时向上）', '$p$': '$p$', '$q$': '$q$',
        'Graph einer quadratischen Funktion mit Scheitelpunkt': '二次函数的图象及其顶点',
        // quadglos9
        'Drei Parabeln mit zwei, einer und keiner Nullstelle': '分别有两个、一个和没有零点的三条抛物线',
        'Parabel y = x² + p x + q mit ihren Nullstellen': '抛物线 y = x² + p x + q 及其零点',
        // fibonaccios9 (Quotient = 商 as gy8.js, 'Wert' as gy5.js)
        'Anzahl der Fibonacci-Zahlen $n$': '斐波那契数的个数 $n$', 'Quotient': '商', 'Wert': '数值',
        'Quotienten benachbarter Fibonacci-Zahlen nähern sich der Zahl 1,618': '相邻斐波那契数的商趋近于 1.618',
        'Jede Zahl ist die Summe der beiden davor. Die Quotienten springen abwechselnd über und unter die grüne Linie $\\Phi \\approx 1{,}618$ und kommen ihr immer näher.':
            '每个数都是前两个数的和。这些商交替地跳到绿线 $\\Phi \\approx 1.618$ 的上方和下方，并且越来越接近它。',
        // spannweiteos9 (Spannweite = 极差, Zentralwert = 中位数, Ausreißer = 离群值; 'Spannweite', 'Mittelwert', 'Ausreißer weg',
        // 'Streuung von B' are words of daten.js, which this page loads)
        'Ausreißer zu A (5,8 m)': '给 A 加上离群值（5.8 m）', 'GRUPPE A': 'A 组', 'GRUPPE B': 'B 组',
        'Weitsprungweiten zweier Gruppen mit Mittelwert und Spannweite': '两组跳远成绩及其平均数和极差',
        'kleinster Wert': '最小值', 'größter Wert': '最大值', 'Zentralwert': '中位数',
        'Weiße Linie: Mittelwert. Die Klammer unter den Punkten reicht vom kleinsten bis zum größten Wert, ihre Länge ist die Spannweite. Ausgedachte Werte.':
            '白线：平均数。点下面的括线从最小值延伸到最大值，它的长度就是极差。虚构的数据。',
        // dachos9 (Satteldach = 双坡屋顶, First = 屋脊, Sparren = 椽子, Giebel = 山墙; 'Dachfläche' as vektoren.js)
        'Hausbreite $b$': '房宽 $b$', 'Dachneigung $\\alpha$': '屋顶坡角 $\\alpha$', 'Hauslänge $l$': '房长 $l$',
        'Firsthöhe': '屋脊高度', 'Sparrenlänge': '椽子长度', 'Dachfläche': '屋顶',
        'Die Höhe teilt den Giebel in zwei gleiche rechtwinklige Dreiecke. Dachüberstände sind hier nicht mitgerechnet.':
            '高把山墙分成两个全等的直角三角形。这里没有算屋檐伸出的部分。',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book zh-18 mathe9-zh:
        // titelbildos9 (a phrase: the label sits inside the svg tag)
        ['Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel',
            '封面图：一个各边上画着正方形的直角三角形、一条抛物线轨迹、一个圆锥和一个球'],
        // abstandos9
        ['Die Strecke ist die Hypotenuse eines rechtwinkligen Dreiecks, die Katheten laufen parallel zu den Achsen.',
            '这条线段是一个直角三角形的斜边，两条直角边分别与坐标轴平行。'],
        // umkehros9
        ['Gleich: Nach der Umkehrung des Satzes von Pythagoras hat das Dreieck bei $C$ einen rechten Winkel.',
            '相等：根据勾股定理的逆定理，这个三角形在 $C$ 处是直角。'],
        ['Ganze Zahlen mit $a^2 + b^2 = c^2$ heißen pythagoreische Zahlentripel.', '满足 $a^2 + b^2 = c^2$ 的正整数叫作勾股数。'],
        // steigungos9
        ['Steigungswinkel: $', '坡角：$'],
        // kugelos9
        ['Die Kugel füllt immer genau $\\tfrac{2}{3}$ des Zylinders, der um sie passt. Das hat Archimedes entdeckt.',
            '球的体积总是正好等于它的外切圆柱体积的 $\\tfrac{2}{3}$。这是阿基米德发现的。'],
        // parabelos9
        ['$: Für $a = 0$ ist der Graph keine Parabel mehr, sondern eine waagerechte Gerade.', '$：$a = 0$ 时，图象不再是抛物线，而是一条水平的直线。'],
        ['$ · Scheitelpunkt $S(', '$ · 顶点 $S('], [')$ (weiß)', ')$（白色）'], ['Quadratische Ergänzung: $', '配方：$'],
        // fibonaccios9
        ['Fibonacci-Zahlen: ', '斐波那契数：'],
        // rwdreieckos9
        ['Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.',
            '$\\alpha$ 的对边是 $a$，邻边是 $b$，斜边是 $c$。计算器设在 DEG（角度制）。'],
        // quadglos9
        ['Der Scheitelpunkt liegt auf der x-Achse.', '顶点在 x 轴上。'],
        ['Aus einer negativen Zahl zieht man keine Wurzel. Die Parabel liegt ganz über der x-Achse.', '负数不能开平方。抛物线整个在 x 轴上方。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-18 mathe9-zh:
        // umkehros9: the triangle's label, the angle at C
        [/(\$a\^2 \+ b\^2 = [^$]*\$) (?:und|和) (\$c\^2 = \d+\$)\./, '$1，$2。'],
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, '三边为 $1、$2、$3 的三角形'],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$([^$]*)\$\./,
            (m, k, w) => '不相等：$C$ 处的角' + (k === 'kleiner' ? '小于' : '大于') + ' $90^\\circ$，约为 $' + w + '$。'],
        // steigungos9: the sentence under the picture, the label of the triangle
        [/\$(\d+)\\,\\%\$ Steigung: auf 100 m waagerecht (\d+) m höher, also (\$[^$]*\$)\./, (m, p, h, f) => '坡度 $' + p + '\\,\\%$：水平前进 100 m，升高 ' + h + ' m，所以 ' + f + '。'],
        [/^Steigungsdreieck einer Straße mit (\d+) Prozent Steigung$/, '坡度为 $1% 的道路的坡度三角形'],
        // turmos9: the bold sums of the table (a word cannot start with <b>)
        [/<td><b>(Volumen|Oberfläche)<\/b><\/td>/g, (m, w) => '<td><b>' + (w === 'Volumen' ? '体积' : '表面积') + '</b></td>'],
        // parabelos9: opening and form, range and monotony, the zeros
        [/Die Parabel ist nach (oben|unten) geöffnet und (so weit wie die Normalparabel|enger als die Normalparabel \(gestreckt\)|weiter als die Normalparabel \(gestaucht\))\. Der Scheitelpunkt ist ein <b>(Minimum|Maximum)<\/b>\./,
            (m, o, f, x) => '抛物线开口向' + (o === 'oben' ? '上' : '下') + '，' +
                (f[0] === 's' ? '开口大小与标准抛物线相同' : f[0] === 'e' ? '比标准抛物线窄（伸长）' : '比标准抛物线宽（压缩）') +
                '。顶点是<b>' + (x === 'Minimum' ? '最低点' : '最高点') + '</b>。'],
        [/Wertebereich: \$y (\\geq|\\leq) ([^$]*)\$\. (Fallend|Steigend) für \$x &lt; ([^$]*)\$, (?:steigend|fallend) für \$x &gt; ([^$]*)\$\./,
            (m, rel, v, d, x1, x2) => '值域：$y ' + rel + ' ' + v + '$。当 $x &lt; ' + x1 + '$ 时，y 随 x 的增大而' + (d === 'Fallend' ? '减小' : '增大') +
                '；当 $x &gt; ' + x2 + '$ 时，y 随 x 的增大而' + (d === 'Fallend' ? '增大' : '减小') + '。'],
        [/Nullstellen \(türkis\): ([^<]*)\.<\/p>/, (m, z) => '零点（青色）：' + z.replace(/\$, \$/g, '$，$').replace(/^genau eine, /, '只有一个，')
            .replace(/^keine, die Parabel trifft die x-Achse nicht/, '没有，抛物线与 x 轴不相交') + '。</p>'],
        // quadglos9: the p-q formula stays (D = (p/2)^2 - q as in mathegy9-zh); the sentences around it
        [/ &nbsp; mit \$p = (-?\d+)\$, \$q = (-?\d+)\$/, (m, p, q) => ' &nbsp; 其中 $p = ' + p + '$，$q = ' + q + '$'],
        [/<b>Zwei Lösungen<\/b>, weil die Diskriminante (\$D = [^$]*\$) ist: (\$x_1 [^$]*\$), (\$x_2 [^$]*\$)\./, '<b>两个解</b>，因为判别式 $1：$2，$3。'],
        [/<b>Genau eine Lösung<\/b>, weil (\$D = 0\$) ist: (\$x = [^$]*\$)\. /, '<b>只有一个解</b>，因为 $1：$2。'],
        [/<b>Keine Lösung<\/b>, weil (\$D = [^$]*\$) ist: /, '<b>无解</b>，因为 $1：'],
        // dachos9
        [/^Querschnitt eines Satteldachs mit Neigung (\d+) Grad$/, '坡角为 $1 度的双坡屋顶的横截面'],
    ]
});
