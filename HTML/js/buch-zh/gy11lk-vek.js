/* js/buch-zh/gy11lk-vek.js — Chinese for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Chinese editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy11lk-vek', {
    word: {
        // book zh-5 mathe13lk-zh:
        // helpers of the module (eqRow): the aria labels of the four number fields "E₁, Koeffizient von x" (phrases below)
        'Koeffizient von x': 'x 的系数', 'Koeffizient von y': 'y 的系数', 'Koeffizient von z': 'z 的系数', 'rechte Seite': '右边',
        // ebenenlage (wp1-2): Schnittgerade = 交线, Spurgerade = 迹线, Dach = 屋顶 (the saddle roof of the page)
        'Dach': '屋顶', 'Spurgerade': '迹线', 'Zwei Ebenen im Raum und ihre Schnittgerade': '空间中的两个平面及其交线',
        'Mindestens ein Koeffizient von $x$, $y$, $z$ muss ungleich null sein, sonst ist es keine Ebene.': '$x$、$y$、$z$ 的系数中至少有一个不为零，否则就不是平面。',
        // book zh-22 mathegy11lk-zh:
        // koordsys3d (lb3-1): Zylinder- / Kugelkoordinaten = 柱面坐标 / 球面坐标, Länge / Breite = 经度 / 纬度
        'Welches Koordinatensystem?': '哪种坐标系？', 'Ein Punkt im Raum mit seinen Zylinder- oder Kugelkoordinaten': '空间中的一个点及其柱面坐标或球面坐标',
        'Abstand $r$ zur $z$-Achse': '到 $z$ 轴的距离 $r$', 'Winkel $\\varphi$': '角 $\\varphi$', 'Höhe $z$': '高度 $z$',
        'Abstand $r$ zum Ursprung': '到原点的距离 $r$', 'Länge $\\varphi$': '经度 $\\varphi$', 'Breite $\\vartheta$': '纬度 $\\vartheta$',
        // linabh3d (lb3-2): linear (un)abhängig = 线性相关 / 线性无关, komplanar = 共面, kollinear = 共线
        'unabhängig': '线性无关', 'komplanar': '共面', 'zwei parallel': '两个平行',
        'Drei Vektoren vom Ursprung aus und die Ebene, die zwei von ihnen aufspannen': '从原点出发的三个向量，以及由其中两个向量确定的平面',
        // varignon3d (lb3-2): Mittenviereck = 中点四边形, räumliches Viereck = 空间四边形
        // varignon3d, ebenelim: a class name that check.mjs takes for text (identity)
        'vk-inputs vk-four': 'vk-inputs vk-four',
        'eben': '平面的', 'räumlich': '空间的', 'nicht konvex': '非凸的',
        'Ein Viereck im Raum mit dem Parallelogramm seiner Seitenmitten': '空间中的一个四边形，以及由其各边中点构成的平行四边形',
        // ebenelim (lb3-3): Koordinatenform = 坐标方程, Spurpunkt = 迹点, Durchstoßpunkt = 交点
        'Koordinatenform': '坐标方程', 'Gerade und Ebene': '直线与平面', 'Eine Ebene im Raum mit ihrem Spurdreieck': '空间中的一个平面及其迹三角形',
    },
    phrase: [
        // book zh-5 mathe13lk-zh:
        // eqRow: the aria labels of the four number fields "E₁, Koeffizient von x"
        [', Koeffizient von x', ' 中 x 的系数'], [', Koeffizient von y', ' 中 y 的系数'], [', Koeffizient von z', ' 中 z 的系数'], [', rechte Seite', ' 的右边'],
        // ebenenlage (wp1-2)
        ['Beide Gleichungen sind gleichwertig: <b>identisch</b>.', '两个方程等价：<b>重合</b>。'],
        ['Das System hat keine Lösung: <b>parallel</b> und verschieden.', '方程组无解：<b>平行</b>且不重合。'],
        ['Die linken Seiten sind keine Vielfachen: Die Ebenen <b>schneiden</b> sich in einer Geraden. ', '左边不成倍数关系：两个平面<b>相交</b>于一条直线。'],
        ['Gelöst: $', '解得：$'], ['Schnittgerade: ', '交线：'], ['. Ganzzahliger Richtungsvektor: $', '。整数坐标的方向向量：$'],
        // book zh-22 mathegy11lk-zh:
        // koordsys3d (the tuple of the coordinates has its rule below)
        ['Zylinderkoordinaten', '柱面坐标'], ['Kugelkoordinaten', '球面坐标'], ['Kartesisch: $', '直角坐标：$'],
        ['$ mit der Länge $\\varphi$ und der Breite $\\vartheta$', '$，经度为 $\\varphi$，纬度为 $\\vartheta$'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einem Zylindermantel um die $z$-Achse.', '$。$r$ 相同的所有点都在以 $z$ 轴为轴的同一个圆柱面上。'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einer Kugel um den Ursprung; auf der Erde sind $\\varphi$ und $\\vartheta$ die geografische Länge und Breite.',
            '$。$r$ 相同的所有点都在以原点为球心的同一个球面上；在地球上，$\\varphi$ 和 $\\vartheta$ 就是地理经度和纬度。'],
        // linabh3d (the zero vector written as in the pages, $\vec{0}$)
        ['$r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{o}$ als Gleichungssystem: $', '$r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{0}$ 写成方程组：$'],
        ['Das Gauß-Verfahren führt auf die Einheitsmatrix: Nur $r = s = t = 0$ löst das System. Die Vektoren sind <b>linear unabhängig</b>, sie liegen nicht in einer Ebene.',
            '高斯消元法得到单位矩阵：只有 $r = s = t = 0$ 是方程组的解。这些向量<b>线性无关</b>，它们不在同一个平面内。'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind, denn $', '方程组也有不全为零的解，因为 $'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind', '方程组也有不全为零的解'],
        ['. Die Vektoren sind <b>linear abhängig</b>: ', '。这些向量<b>线性相关</b>：'],
        ['$\\vec{c}$ liegt in der Ebene von $\\vec{a}$ und $\\vec{b}$ (komplanar).', '$\\vec{c}$ 在 $\\vec{a}$ 和 $\\vec{b}$ 确定的平面内（共面）。'],
        ['$\\vec{a}$ und $\\vec{b}$ sind parallel (kollinear).', '$\\vec{a}$ 与 $\\vec{b}$ 平行（共线）。'],
        // varignon3d
        ['Gleiche Vektoren: Zwei Gegenseiten des Mittenvierecks sind parallel und gleich lang, beide halb so lang wie die Diagonale $AC$. Ebenso $',
            '相等的向量：中点四边形的两条对边平行且相等，长度都等于对角线 $AC$ 的一半。同样，$'],
        ['Die Ecken $A$, $B$, $C$, $D$ liegen in einer Ebene.', '顶点 $A$、$B$、$C$、$D$ 在同一个平面内。'],
        ['Die Ecken liegen <b>nicht</b> in einer Ebene: ein räumliches Viereck.', '这些顶点<b>不</b>在同一个平面内：这是一个空间四边形。'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>Parallelogramm</b>.', '尽管如此，中点四边形总是一个平面<b>平行四边形</b>。'],
        // ebenelim (the sentences with numbers have their rules below)
        ['$\\vec{u}$ und $\\vec{v}$ sind linear abhängig. Sie spannen keine Ebene auf.', '$\\vec{u}$ 和 $\\vec{v}$ 线性相关，它们不能确定一个平面。'],
        ['Koordinatenweise: $', '按坐标写出：$'], ['$, $s$-Glieder $', '$；含 $s$ 的项 $'], ['$s$-Glieder $', '含 $s$ 的项 $'],
        ['Koordinatenform: <b>$', '坐标方程：<b>$'], ['$</b>. Spurpunkte: keine', '$</b>。迹点：无'], ['$</b>. Spurpunkte: ', '$</b>。迹点：'], ['Koordinatenform $', '坐标方程 $'],
        // ("$: <b>$Q$ liegt in $E$</b>." comes from vektoren.js)
        ['$: <b>$Q$ liegt nicht in $E$</b>.', '$：<b>点 $Q$ 不在平面 $E$ 内</b>。'],
        ['$, also $', '$，所以 $'],
        ['Der Richtungsvektor $\\vec{w}$ darf nicht der Nullvektor sein.', '方向向量 $\\vec{w}$ 不能是零向量。'],
        ['Immer wahr: <b>$g$ liegt in $E$</b>.', '恒成立：<b>$g$ 在 $E$ 内</b>。'],
        ['Ein Widerspruch: <b>$g$ ist parallel zu $E$</b> und hat keinen Punkt mit ihr gemeinsam.', '矛盾：<b>$g$ 与 $E$ 平行</b>，与它没有公共点。'],
        [')$</b>.', ')$</b>。'],
        // (the pieces below are for check.mjs; in the page the rules below have already turned these sentences)
        ['Die Zeilen mit ', '把各行分别乘以 '], [' und ', ' 和 '], [' multiplizieren und addieren. Dann fallen die Parameter weg: $r$-Glieder $', ' 再相加。这样参数就消去了：含 $r$ 的项 $'],
        ['$. Einsetzen von $Q(', '$。代入 $Q('], ['In der Parameterform gehört $Q$ zu $r = ', '在参数式中，$Q$ 对应于 $r = '], ['$ und $s = ', '$ 和 $s = '],
        ['$ in $', '$ 代入 $'], ['$ einsetzen: $', '$：$'], ['Genau eine Lösung $t = ', '恰好有一个解 $t = '], ['$: <b>Durchstoßpunkt $S(', '$：<b>交点 $S('],
    ],
    rule: [
        // book zh-5 mathe13lk-zh:
        // ebenenlage (wp1-2): the two sentences with numbers and variables in Chinese word order
        [/Die linke Seite von \$E_2\$ ist das ([^ ]+)-Fache der linken Seite von \$E_1\$\. Rechts: /g, '$$E_2$$ 的左边是 $$E_1$$ 的左边的 $1 倍。右边：'],
        [/Freie Variable \$([xyz]) = t\$, übrig bleibt für \$([xyz])\$ und \$([xyz])\$: /g, '自由变量 $$$1 = t$$，剩下关于 $$$2$$ 和 $$$3$$ 的方程：'],
        // book zh-22 mathegy11lk-zh:
        // koordsys3d: the coordinate tuples with commas, (r, φ, z) = (3, 50°, 2.5)
        [/\((r;\\,\\varphi;\\,(?:z|\\vartheta))\) = \(([^;()]+);\\,([^;()]+);\\,([^()]+)\)/g, (m, h, a, b, c) => '(' + h.replace(/;\\,/g, ', ') + ') = (' + a + ', ' + b + ', ' + c + ')'],
        // varignon3d: the full stop after the last vector
        [/(\\tfrac\{1\}\{2\}\(\\vec\{d\} - \\vec\{b\}\) = [^$]*)\$\.<\/p>/g, '$1$。</p>'],
        // ebenelim: the sentences with numbers in Chinese word order
        [/Die Zeilen mit (.+?) und (\S+) multiplizieren und addieren\. Dann fallen die Parameter weg: \$r\$-Glieder \$/g,
            (m, a, b) => '把各行分别乘以 ' + a.replace(/, /g, '、') + ' 和 ' + b + ' 再相加。这样参数就消去了：含 $r$ 的项 $'],
        [/(\$s\$-Glieder \$[^$]*)\$\.<\/p>/g, '$1$。</p>'],
        [/\$\. Einsetzen von (\$Q\([^$]*\)\$): /g, '$$。代入 $1：'],
        [/In der Parameterform gehört \$Q\$ zu (\$r = [^$]*\$) und (\$s = [^$]*\$)\./g, '在参数式中，$$Q$$ 对应于 $1 和 $2。'],
        [/(\$g\\colon \\vec\{x\} = [^$]*\$) in (\$[^$]*\$) einsetzen: \$/g, '把 $1 代入 $2：$$'],
        [/Genau eine Lösung (\$t = [^$]*\$): <b>Durchstoßpunkt \$S\(/g, '恰好有一个解 $1：<b>交点 $$S('],
    ]
});
