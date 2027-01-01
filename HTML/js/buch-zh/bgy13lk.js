/* js/buch-zh/bgy13lk.js — Chinese for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Chinese editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('bgy13lk', {
    word: {
        // book zh-5 mathe13lk-zh:
        // helpers of the module (LEO, UEB): the three sectors 农业, 工业, 服务业 (the letters L, I, D of the table stay); the stages of the beetle and the three providers
        'Landwirtschaft': '农业', 'Industrie': '工业', 'Dienstleistung': '服务业',
        'Eier': '卵', 'Larven': '幼虫', 'Käfer': '甲虫', 'Anbieter A': '供应商 A', 'Anbieter B': '供应商 B', 'Anbieter C': '供应商 C',
        // the cover of the start page (titelbildbgy13lk)
        'Titelbild: Trapeze unter einer Kurve, eine Glockenkurve mit rotem Ablehnungsbereich, ein Kreislauf Ei, Larve, Käfer':
        '封面图：曲线下方的梯形、带红色拒绝域的钟形曲线、卵—幼虫—甲虫的循环',
        // uebergang (wp2-3): beetle cycle and customer flow
        'Käferpopulation': '甲虫种群', 'Kundenwanderung': '顾客流动', 'Eier je Käfer $f$': '每只甲虫的产卵数 $f$',
        'Verlauf der drei Klassen über die Schritte n': '三个类别随步数 n 的变化',
        'Übergangsgraph mit drei Zuständen und den Übergangsanteilen an den Pfeilen': '有三个状态的转移图，箭头上标有转移比例',
        // matrixinverse (wp2-1): Gauss-Jordan scheme (A | E); E stays the identity matrix as in 人教A版
        'nicht invertierbar': '不可逆', 'Beispielmatrix': '示例矩阵',
        // biquadratisch (lb7-1)
        'Koeffizient $p$': '系数 $p$', 'Koeffizient $q$': '系数 $q$', 'Keine Lösung': '无解', 'Eine Lösung': '一个解',
        'Die Parabel h(z) = z² + p·z + q mit ihren Nullstellen': '抛物线 h(z) = z² + p·z + q 及其零点',
        'Der Graph von f(x) = x⁴ + p·x² + q mit seinen Nullstellen': 'f(x) = x⁴ + p·x² + q 的图象及其零点',
        // leontief (wp2-2): the column of the final demand
        'Markt': '市场',
    },
    phrase: [
        // book zh-5 mathe13lk-zh:
        // uebergang (wp2-3): the buttons and the result lines
        ['1 Schritt', '1 步'], ['10 Schritte', '10 步'], ['Zurück auf Start', '回到起点'],
        [' \\cdot E$: Nach jeweils drei Schritten ist jede Klasse ', ' \\cdot E$：每经过三步，每一类都'],
        ['<b>genau so groß wie vorher</b>, die Population schwankt zyklisch.', '<b>和原来完全一样大</b>，种群呈周期性波动。'],
        ['um den Faktor ', '<b>增长</b>为原来的 '], [' <b>gewachsen</b>.', ' 倍。'],
        ['auf das ', '<b>缩小</b>为原来的 '], ['-Fache <b>geschrumpft</b>, die Population stirbt langfristig aus.', ' 倍，从长远看种群会灭绝。'],
        ['$. Mit wachsendem $n$ werden die Spalten von $P^n$ gleich: Sie nähern sich der <b>Grenzmatrix</b>, deren Spalten alle der <b>Fixvektor</b> sind.',
        '$。随着 $n$ 增大，$P^n$ 的各列趋于相同：它们趋近于<b>极限矩阵</b>，其每一列都是<b>不动向量</b>。'],
        ['Fixvektor aus $P \\cdot \\vec{v} = \\vec{v}$ und $v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx ', '由 $P \\cdot \\vec{v} = \\vec{v}$ 和 $v_1 + v_2 + v_3 = 1$ 求不动向量：$\\vec{v} \\approx '],
        ['$. Langfristig: ', '$。从长远看，顾客的分布为：'], [' der Kundschaft, egal wie es anfing.', '，与开始时的情况无关。'],
        // uebergang: the class names inside the lists "(Eier 800, Larven 200, Käfer 50)" and "Anbieter A 42.1%"
        ['(Eier ', '（卵 '], [', Larven ', '，幼虫 '], [', Käfer ', '，甲虫 '], ['Anbieter A ', '供应商 A '], ['Anbieter B ', '供应商 B '], ['Anbieter C ', '供应商 C '],
        // leontief (wp2-2): Endnachfrage = 最终需求, Markt = 市场, ME (Mengeneinheit) stays as the unit symbol
        ['Endnachfrage Landwirtschaft ', '农业的最终需求 '], ['Endnachfrage Industrie ', '工业的最终需求 '],
        ['Endnachfrage Dienstleistung ', '服务业的最终需求 '], ['Endnachfrage ', '最终需求 '],
        ['Zeile: liefernder Sektor, Spalte: empfangender Sektor. ', '行：供应部门，列：接收部门。'],
        ['L = Landwirtschaft, I = Industrie, D = Dienstleistung', 'L = 农业，I = 工业，D = 服务业'],
        ['. Summe = Produktion, alle Angaben gerundet in ME.', '。合计 = 总产出，所有数据均已取整，单位为 ME。'],
        ['Technologiematrix $A = ', '技术矩阵 $A = '], ['$, Leontief-Inverse $', '$，里昂惕夫逆矩阵 $'],
        ['$. Jede Zeile der Tabelle geht auf: Lieferungen an die drei Sektoren plus Endnachfrage ergeben die Produktion. ', '$。表中的每一行都是平衡的：向三个部门的供应加上最终需求等于总产出。'],
        ['Insgesamt werden ', '总共要生产 '], [' ME erzeugt, damit ', ' ME，才能使 '], [' ME den Markt erreichen.', ' ME 进入市场。'],
        // matrixinverse (wp2-1)
        ['Alle Schritte', '全部步骤'], ['Von vorn', '从头开始'], ['Weiter mit „Nächster Schritt“.', '点击“下一步”继续。'], ['Nächster Schritt', '下一步'],
        ['Neben $A$ steht die Einheitsmatrix $E$. Ziel: links $E$ erzeugen, mit denselben Zeilenumformungen wie rechts.', '$A$ 的右边是单位矩阵 $E$。目标：通过对左右两边作相同的初等行变换，使左边变成 $E$。'],
        ['Die dritte Zeile von $A$ ist die Summe der ersten beiden. Dann hat $A \\cdot \\vec{x} = \\vec{b}$ entweder keine oder unendlich viele Lösungen, nie genau eine.', '$A$ 的第三行是前两行之和。这时 $A \\cdot \\vec{x} = \\vec{b}$ 要么无解，要么有无穷多解，永远不会有唯一解。'],
        ['Links lässt sich keine Einheitsmatrix mehr erzeugen: Eine Zeile wird links ganz null, oder in einer Spalte gibt es keine Zahl $\\neq 0$ mehr.', '左边再也变不出单位矩阵了：左边有一行全变成零，或者某一列中不再有 $\\neq 0$ 的数。'],
        [' <b>$A$ ist nicht invertierbar.</b>', '<b>$A$ 不可逆。</b>'],
        ['Links steht $E$, rechts steht $A^{-1}$.', '左边是 $E$，右边就是 $A^{-1}$。'],
        ['$. Probe: $A \\cdot A^{-1} = E$, zum Beispiel erste Zeile mal erste Spalte: $', '$。检验：$A \\cdot A^{-1} = E$，例如第一行乘第一列：$'],
        ['Das Gleichungssystem $A \\cdot \\vec{x} = ', '方程组 $A \\cdot \\vec{x} = '], ['$ hat die Lösung $\\vec{x} = A^{-1} \\cdot \\vec{b} = ', '$ 的解为 $\\vec{x} = A^{-1} \\cdot \\vec{b} = '],
        // biquadratisch (lb7-1): the widget computes p²/4 − q, a quarter of the discriminant of z² + pz + q
        [' = 0$ wird mit $z = x^2$ zu $z^2', ' = 0$ 用 $z = x^2$ 换元后变为 $z^2'], ['$, Diskriminante $\\tfrac{p^2}{4} - q = ', '$，$\\tfrac{\\Delta}{4} = \\tfrac{p^2}{4} - q = '],
        [' liefert $x = \\pm', ' 得出 $x = \\pm'], [' liefert $x = 0$', ' 得出 $x = 0$'], [' liefert nichts, denn $x^2$ ist nie negativ', ' 无解，因为 $x^2$ 不可能为负'],
        ['keine Lösung $z$, die Diskriminante ist negativ', '$z$ 无解，判别式为负'], [' Lösungen', ' 个解'],
    ],
    rule: [
        // book zh-5 mathe13lk-zh:
        // matrixinverse: the steps with the row numbers I, II, III
        [/Zeilen (I{1,3}) und (I{1,3}) tauschen, damit in Spalte (\d) oben keine Null steht\./g, '交换第 $1 行和第 $2 行，使第 $3 列最上面不是零。'],
        [/Zeile (I{1,3}) durch \$([^$]+)\$ teilen: Das Pivotelement wird 1\./g, '第 $1 行除以 $$$2$$：主元变为 1。'],
        [/In Spalte (\d) Nullen erzeugen: \$/g, '把第 $1 列的其余元素消成零：$$'],
        [/Schritt (\d+) von (\d+): /g, '第 $1 步（共 $2 步）：'],
        // biquadratisch: the list of the z values with a Chinese semicolon, the solution set with commas
        [/\$; \$z = /g, '$$；$$z = '],
        [/x \\in \\\{([^}]*)\\\}/g, (m, l) => 'x \\in \\{' + l.replace(/;\\ /g, ', ') + '\\}'],
        // uebergang: full-width punctuation around the Chinese class names (the phrases run after the rules, so the rules match the German words)
        [/\$, &nbsp; \$\\vec\{x\}_\{/g, '$$，$$\\vec{x}_{'], [/ \(Eier ([^,]*), Larven ([^,]*), Käfer ([^)]*)\)\./g, '（卵 $1，幼虫 $2，甲虫 $3）。'],
        [/(\d) ?%, (?=Anbieter [BC] )/g, '$1%，'],
    ]
});
