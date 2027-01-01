/* js/buch-zh/analysis.js — Chinese for the widgets of js/buch-analysis.js.
 * Loaded by the Chinese editions right after js/buch-analysis.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese (after the number rules of
 *           js/buch-zh.js: a key with a product of two numbers is written with \times, "2 \times 15")
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package ZH0 (20.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment line.
 * Points of a curve: 极大值点 H, 极小值点 T, 拐点 W, 鞍点 – the letters stay as the widgets draw them.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('analysis', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs analysis/*)
        'Karton mit ausgeschnittenen Ecken': '剪去四角的纸板', 'Zylindrische Dose': '圆柱形罐头', 'Gehege an einer Mauer': '靠墙的围栏场地', 'Mauer': '墙',
        // book zh-2 mathe12-zh:
        'Titelbild: Kurve mit Wendetangente und Ableitung, Binomialverteilung und ein Vektor im Raum': '封面图：带拐点切线的曲线及其导数、二项分布和空间中的一个向量',
        // grenzwert, sekante, ableitungsgraph
        'Annäherung, Schritt $k$': '逼近，第 $k$ 步', 'Graph mit Annäherung an einen Grenzwert': '逼近极限的图象', 'Annäherung:': '逼近方向：',
        'Richtung': '方向', 'Abstand $h$ von $P$ zu $Q$': '$P$ 到 $Q$ 的距离 $h$', 'Tangente zeigen': '显示切线', 'Tangente ausblenden': '隐藏切线',
        'Sekante durch P und Q nähert sich der Tangente': '过 P 和 Q 的割线逼近切线', 'Ganzen Graphen von f′ zeigen': '显示 f′ 的完整图象',
        'Spur löschen': '清除轨迹',
        'Oben: f mit Tangente. Ziehe den Punkt P. Unten: Jede Tangentensteigung wird zu einem Punkt des Graphen von f′.':
            '上图：f 及其切线，拖动点 P。下图：每条切线的斜率都成为 f′ 图象上的一个点。',
        'Graph von f mit Tangente': 'f 的图象及其切线', 'Graph der Ableitung f Strich': '导函数 f′ 的图象',
        // ableiten
        'Potenzen': '幂', 'Summen': '和', 'Wurzeln und Brüche': '根式与分式', 'eˣ und sin x': 'eˣ 与 sin x', 'Produkte': '积', 'Gemischt': '综合',
        'Aufgabenart': '题型', 'z. B. 6x^2 - 2 oder cos x': '例如 6x^2 - 2 或 cos x', 'Lösung': '答案', 'Neue Aufgabe': '换一题',
        // kurve, monotonie, tangente
        '$a$ (vor $x^3$)': '$a$（$x^3$ 的系数）', '$b$ (vor $x^2$)': '$b$（$x^2$ 的系数）', '$c$ (vor $x$)': '$c$（$x$ 的系数）',
        'Zeige auch:': '同时显示：', 'nur f': '只显示 f', 'f′ und f″': 'f′ 和 f″', 'Ableitungen zeigen': '显示导数',
        'Graph einer Funktion dritten Grades mit Extrem- und Wendepunkten': '三次函数的图象，含极值点和拐点',
        'Intervall': '区间', 'konstant': '常数', 'steigt ↗': '递增 ↗', 'fällt ↘': '递减 ↘', 'Tangente und Normale an einen Graphen': '图象的切线和法线',
        // steckbrief, optimieren
        'Parabel durch 3 Punkte': '过 3 个点的抛物线', 'Kubisch: Extrempunkt + 2 Punkte': '三次：极值点 + 2 个点',
        'Kubisch: Wendepunkt mit Tangente + Punkt': '三次：拐点及其切线 + 1 个点', 'Bedingungen': '条件',
        'Steigung im Wendepunkt $m$': '拐点处的斜率 $m$', 'Funktion aus Bedingungen': '由条件确定函数',
        'Schachtel': '盒子', 'Dose': '罐头', 'Problem': '问题', 'Zielfunktion': '目标函数', 'Lösung mit der Ableitung': '用导数求解',
        'x in cm': 'x/cm', 'V in cm³': 'V/cm³', 'r in cm': 'r/cm', 'O in cm²': 'O/cm²', 'x in m': 'x/m', 'A in m²': 'A/m²',
        // zh-2 lb2-6 (31.12.2026): optimieren (the kind of the optimum; in the sentence the rule below writes it)
        'Maximum': '最大值', 'Minimum': '最小值',
        // book zh-5 mathe13lk-zh:
        // integrieren (lb3-1): the kind "Lineare Verkettung" and the placeholder
        'Lineare Verkettung': '线性复合', 'z. B. x^3/3 - 2x oder -cos(2x)/2': '例如 x^3/3 - 2x 或 -cos(2x)/2',
        // schar (lb7-1): Funktionenschar = 函数族, Ortskurve = 轨迹
        'Funktionenschar': '函数族', 'Funktionenschar mit Ortskurve': '函数族及其轨迹', 'Parameter $a$': '参数 $a$',
        // gewinn (lb7-2): Kosten K = 成本, Erlös E = 收入, Gewinn G = 利润 (the letters stay), Gewinnschwelle = 盈亏平衡点, Gewinngrenze = 利润界限
        'Verkaufspreis $p$ (€ pro Stück)': '售价 $p$（欧元/件）', 'x in Stück': 'x（件）', 'Kosten, Erlös und Gewinn': '成本、收入与利润',
        'Bei diesem Preis wird nie Gewinn gemacht.': '在这个价格下永远不会盈利。', 'Kein positives Gewinnmaximum.': '没有正的最大利润。',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs analysis/*)
        ['$ und $', '$ 和 $'], ['$, und $', '$，以及 $'], [', also $', '，所以 $'],
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', '幂函数求导法则 $(x^n)\' = n\\,x^{n-1}$ 和常数因子法则：常数因子保持不变。'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', '和的求导法则：每一项分别求导，常数项求导后为零。'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', '幂函数求导法则对有理数指数也成立：'],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', '和的求导法则；$\\mathrm{e}^x$ 求导后仍是 $\\mathrm{e}^x$。'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit ', '积的求导法则 $(u \\cdot v)\' = u\'v + uv\'$，其中 '],
        ['Produktregel mit $u = ', '积的求导法则，$u = '],
        ['Potenzregel rückwärts: Exponent um 1 erhöhen, durch den neuen Exponenten teilen, ', '把幂函数法则反过来用：指数加 1，再除以新的指数，'],
        ['Summen- und Faktorregel: Jeder Summand wird einzeln integriert, ein Faktor bleibt stehen. Eine Konstante $a$ hat die Stammfunktion $ax$.',
            '和与常数因子法则：每一项分别积分，常数因子保持不变。常数 $a$ 的原函数是 $ax$。'],
        ['$: Exponent $\\tfrac12 + 1 = \\tfrac32$, durch $\\tfrac32$ teilen heißt mit $\\tfrac23$ malnehmen.', '$：指数 $\\tfrac12 + 1 = \\tfrac32$，除以 $\\tfrac32$ 就是乘以 $\\tfrac23$。'],
        ['$: Exponent $-1$, durch $-1$ teilen, also $', '$：指数 $-1$，除以 $-1$，所以 $'],
        ['$: Exponent $\\tfrac12$, durch $\\tfrac12$ teilen heißt verdoppeln.', '$：指数 $\\tfrac12$，除以 $\\tfrac12$ 就是乘以 2。'],
        ['Die Potenzregel gilt für jeden Exponenten $r \\neq -1$: ', '幂函数法则对每个指数 $r \\neq -1$ 都成立：'],
        ['$ ist seine eigene Ableitung, also auch seine eigene Stammfunktion.', '$ 的导数是它本身，所以它的原函数也是它本身。'],
        ['Die Lücke der Potenzregel: ', '幂函数法则的例外：'], ['. Für $x > 0$ reicht $\\ln x$.', '。当 $x > 0$ 时，用 $\\ln x$ 就够了。'],
        ['Lineare Verkettung: ', '线性复合：'], ['. Probe: Die Kettenregel liefert den Faktor $a$, $\\tfrac1a$ hebt ihn auf.', '。检验：链式法则会产生因子 $a$，$\\tfrac1a$ 正好把它抵消。'],
        ['$: erst die Stammfunktion von $\\sin$, dann durch die innere Ableitung $a$ teilen.', '$：先求 $\\sin$ 的原函数，再除以内层函数的导数 $a$。'],
        ['$: Potenzregel für die Klammer, dann durch die innere Ableitung teilen.', '$：对括号用幂函数法则，再除以内层函数的导数。'],
        // book zh-2 mathe12-zh:
        // grenzwert
        ['$x$ links', '$x$ 从左侧'], ['$x$ rechts', '$x$ 从右侧'],
        ['links gegen $-\\infty$, rechts gegen $+\\infty$: kein Grenzwert, senkrechte Asymptote $x = 1$', '左侧趋于 $-\\infty$，右侧趋于 $+\\infty$：极限不存在，竖直渐近线 $x = 1$'],
        ['wächst über alle Grenzen: $f(x) \\to \\infty$, kein Grenzwert', '无限增大：$f(x) \\to \\infty$，极限不存在'],
        ['An der Stelle $x = 1$ ist $f$ nicht definiert, der Graph hat dort ein Loch. Der Grenzwert existiert trotzdem: Kürzen gibt $',
            '$f$ 在 $x = 1$ 处没有定义，图象在那里有一个空洞。但极限仍然存在：约分得 $'],
        ['Bei $x = 0$ ist $f$ nicht definiert. Die Werte kommen trotzdem beliebig nah an 1 heran.', '$f$ 在 $x = 0$ 处没有定义，但函数值可以无限接近 1。'],
        ['Der Graph pendelt um die $x$-Achse, die Ausschläge werden immer kleiner.', '图象围绕 $x$ 轴来回摆动，摆幅越来越小。'],
        ['Waagerechte Asymptote: $y = ', '水平渐近线：$y = '],
        // sekante
        ['$ mit $h = ', '$，$h = '], ['Sekantensteigung (Differenzenquotient): $', '割线斜率（差商）：$'], ['Tangentensteigung: $f', '切线斜率：$f'],
        ['· Für $h \\to 0$ wird aus der Sekante die Tangente.', '· 当 $h \\to 0$ 时，割线变成切线。'], ['· Mach $h$ kleiner.', '· 把 $h$ 变小。'],
        // ableiten
        ['Leite ab: $f(x) = ', '求导：$f(x) = '], ['Das kann ich nicht lesen. Schreibe zum Beispiel ', '我看不懂。可以这样写，例如 '],
        ['<b>Richtig!</b>', '<b>正确！</b>'], ['Noch nicht. Tipp: ', '还不对。提示：'],
        // kurve, tangente
        ['Hochpunkt $H', '极大值点 $H'], ['Tiefpunkt $T', '极小值点 $T'], ['keine Extrempunkte', '没有极值点'], [' · Sattelpunkt bei $x = ', ' · 鞍点：$x = '],
        ['Wendepunkt $W', '拐点 $W'], ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$：此处 $f\'\'(x) = 0$，斜率最小。'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$：此处 $f\'\'(x) = 0$，斜率最大。'],
        ['Für $a = 0$ ist $f$ eine Parabel (oder Gerade) ohne Wendepunkt.', '当 $a = 0$ 时，$f$ 是一条没有拐点的抛物线（或直线）。'],
        ['$ · Berührpunkt $P', '$ · 切点 $P'], ['Tangente: $', '切线：$'],
        ['Normale (senkrecht zur Tangente, $m_n = -\\tfrac{1}{m_t}$): $', '法线（与切线垂直，$m_n = -\\tfrac{1}{m_t}$）：$'],
        // steckbrief
        ['Lösung: $f(x) = ', '解：$f(x) = '], ['Ansatz: $f(x) = ', '设 $f(x) = '],
        ['Achtung: Bei $E$ ist $f\'\'(x) = 0$, das ist ein Sattelpunkt, kein Extrempunkt.', '注意：在 $E$ 处 $f\'\'(x) = 0$，这是鞍点，不是极值点。'],
        ['< 0$, also ein Hochpunkt.', '< 0$，所以是极大值点。'], ['> 0$, also ein Tiefpunkt.', '> 0$，所以是极小值点。'],
        ['Mit diesen Bedingungen hat das Gleichungssystem keine eindeutige Lösung. Zwei Punkte mit gleichem $x$?', '在这些条件下，方程组没有唯一解。是不是有两个点的 $x$ 相同？'],
        // optimieren
        ['Aus einem Karton von 30 cm × 20 cm werden an den Ecken Quadrate mit der Seite $x$ ausgeschnitten und die Ränder hochgeklappt. Für welches $x$ wird das Volumen der offenen Schachtel am größten?',
            '从一张 30 cm × 20 cm 的纸板的四个角各剪去一个边长为 $x$ 的正方形，再把四边折起来。$x$ 取多少时，这个无盖盒子的容积最大？'],
        ['Eine zylindrische Dose soll 1 Liter fassen ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Für welchen Radius $r$ braucht man am wenigsten Blech?',
            '一个圆柱形罐头的容积要求为 1 升（$V = \\pi r^2 h = 1000\\,\\text{cm}^3$）。半径 $r$ 为多少时最省材料？'],
        ['Mit 60 m Zaun soll an einer Mauer ein rechteckiges Gehege abgesteckt werden. Die Mauer bildet eine Seite. Wie groß wird die Fläche höchstens?',
            '用 60 m 长的篱笆靠墙围成一块矩形场地，墙作为其中一边。场地的面积最大是多少？'],
        ['$ ergibt $', '$ 得 $'], ['$ mit $', '$，其中 $'], ['(Maximum)', '（最大值）'], ['(Minimum)', '（最小值）'],
        [' Die zweite Lösung $x \\approx ', ' 第二个解 $x \\approx '], ['$ liegt außerhalb von $0 < x < 10$.', '$ 不在 $0 < x < 10$ 的范围内。'],
        [' Dann ist $h = ', ' 此时 $h = '], ['\\,\\text{cm} = 2r$: Die beste Dose ist so hoch wie breit.', '\\,\\text{cm} = 2r$：最省材料的罐头，高度等于底面直径。'],
        [' Die Seite parallel zur Mauer ist dann $60 - 2 \\times 15 = 30\\,\\text{m}$ lang.', ' 这时与墙平行的一边长 $60 - 2 \\times 15 = 30\\,\\text{m}$。'],
        // zh-2 lb2-6 (31.12.2026): steckbrief (full-width commas between the formulas of the ansatz); optimieren (the
        // sentence after "（最大值）。", whose space the rule below has taken)
        [', $f\'(x) = 3ax^2 + 2bx + c$, $f\'\'(x) = 6ax + 2b$', '，$f\'(x) = 3ax^2 + 2bx + c$，$f\'\'(x) = 6ax + 2b$'],
        ['Die zweite Lösung $x \\approx ', '第二个解 $x \\approx '], ['Dann ist $h = ', '此时 $h = '],
        ['Die Seite parallel zur Mauer ist dann $60 - 2 \\times 15 = 30\\,\\text{m}$ lang.', '这时与墙平行的一边长 $60 - 2 \\times 15 = 30\\,\\text{m}$。'],
        // book zh-5 mathe13lk-zh:
        // integrieren (lb3-1); "· 3 von 5 gelöst" is the rule of zh-1 (ableiten)
        ['Bestimme eine Stammfunktion: $f(x) = ', '求一个原函数：$f(x) = '],
        ['Noch nicht. Leite deine Lösung zur Probe ab. Tipp: ', '还不对。对你的答案求导来检验。提示：'],
        // schar (lb7-1)
        ['Hochpunkt $(', '极大值点 $('], ['Tiefpunkt $(', '极小值点 $('],
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.', '当 $a \\le 0$ 时没有极值点：这时 $f_a\'(x) = 3x^2 - a$ 没有变号的零点。'],
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.', '函数族中的每条抛物线都经过原点，因为对所有 $a$ 都有 $f_a(0) = 0$。'],
        [' Ortskurve der Extrempunkte zeigen', ' 显示极值点的轨迹'], ['Ortskurve aller Extrempunkte (violett): $', '所有极值点的轨迹（紫色）：$'],
        ['Gewinnschwelle bei $x \\approx ', '盈亏平衡点 $x \\approx '], ['$, Gewinngrenze bei $x \\approx ', '$，利润界限 $x \\approx '], ['$ Stück.', '$ 件。'],
        ['Bei diesem Preis wird nie Gewinn gemacht.', '在这个价格下永远不会盈利。'],
        ['Gewinnmaximum: $G\'(x) = 0$ bei $x \\approx ', '最大利润：$G\'(x) = 0$，$x \\approx '], ['$ Stück, $G \\approx ', '$ 件，$G \\approx '],
        ['Kein positives Gewinnmaximum.', '没有正的最大利润。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-2 mathe12-zh:
        // grenzwert: "$f(x) = …$ für $x \to 1$" → "当 $x \to 1$ 时，$f(x) = …$"
        [/(<p style="margin:0 0 8px">)(\$[^$]*\$) für (\$[^$]*\$)(<\/p>)/g, '$1当 $3 时，$2$4'],
        // ableitungsgraph: "· Steigung in $P(1, 2)$: …" → "· 在 $P(1, 2)$ 处的斜率：…"
        [/\$ · Steigung in \$P([^$]*)\$: /g, '$ · 在 $P$1$ 处的斜率：'],
        // ableiten: "· 3 von 5 gelöst" → "· 5 题中已做对 3 题"
        [/ · (\d+) von (\d+) gelöst/g, (m, a, b) => ' · ' + b + ' 题中已做对 ' + a + ' 题'],
        // optimieren: "Bei $x = 2 cm$: $V ≈ …$" → "当 $x = 2 cm$ 时：$V ≈ …$"
        [/>Bei (\$[^$]*\$): /g, '>当 $1 时：'],
        // zh-2 lb2-6 (31.12.2026): optimieren: "$V ≈ 1056.3$ (Maximum). Die zweite …" → "$V ≈ 1056.3$（最大值）。第二个……"
        [/ ?\((Maximum|Minimum)\)\. ?/g, (m, k) => k === 'Maximum' ? '（最大值）。' : '（最小值）。'],
        // book zh-5 mathe13lk-zh:
        // schar: the full stop after the formula of the locus
        [/(Ortskurve aller Extrempunkte \(violett\): \$[^$]*\$)\. /g, '$1。'],
        // gewinn: "Gewinn ab $x \approx 14,9$ Stück." → "从 $x \approx 14.9$ 件起盈利。"
        [/Gewinn ab (\$x \\approx [^$]*\$) Stück\./g, '从 $1 件起盈利。'],
        [/\$ €\.(?=<\/p>|$)/g, '$$ 欧元。'],
    ]
});
