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
        // book zh-3 mathe13-zh:
        // schar (lb6): Funktionenschar = 函数族, Ortskurve = 轨迹（曲线）
        'Funktionenschar': '函数族', 'Funktionenschar mit Ortskurve': '函数族及其极值点的轨迹', 'Parameter $a$': '参数 $a$',
        // gewinn (lb6): Kosten K = 成本, Erlös E = 收入, Gewinn G = 利润 (the letters of the widget stay), Gewinnschwelle = 盈亏平衡点,
        // Gewinngrenze = 盈利上限点
        'Verkaufspreis $p$ (€ pro Stück)': '售价 $p$（欧元/件）', 'x in Stück': 'x/件', 'Kosten, Erlös und Gewinn': '成本、收入与利润', '€': '欧元',
        'Bei diesem Preis wird nie Gewinn gemacht.': '按这个价格永远不会盈利。', 'Kein positives Gewinnmaximum.': '没有为正的最大利润。',
        // book zh-7 mathefos12-zh:
        // efunktion (FOS 12, 2.1 and 4.2): modes, sliders, how often the interest is paid (Verzinsung = 计息方式)
        'Welche Basis?': '哪个底数？', 'a = e setzen': '令 a = e', 'Zinseszins': '复利', 'Was wird gezeigt?': '显示内容',
        'Exponentialfunktionen und die Eulersche Zahl e': '指数函数与欧拉数 e', 'Basis $a$': '底数 $a$', 'Faktor $a$': '系数 $a$',
        'im Exponenten $b$': '指数中的 $b$', 'Verschiebung $c$': '平移量 $c$', 'Verzinsung': '计息方式',
        'jährlich': '每年', 'halbjährlich': '每半年', 'vierteljährlich': '每季度', 'monatlich': '每月', 'wöchentlich': '每周',
        'täglich': '每天', 'stündlich': '每小时', 'minütlich': '每分钟',
        // bruchfunktion (FOS 12, 4.1): Polstelle = 极点 (无穷间断点), (hebbare) Lücke = 空洞 (可去间断点), Zählergrad = 分子的次数
        'Polstelle': '极点', 'Lücke': '空洞', 'ohne Vorzeichenwechsel': '不变号', 'schiefe Asymptote': '斜渐近线',
        'Beispiele:': '示例：', 'Zähler:': '分子：', 'Nenner:': '分母：', 'Grad 0': '0 次', 'Grad 1': '1 次', 'Grad 2': '2 次',
        'Grad des Zählers': '分子的次数', 'Grad des Nenners': '分母的次数', 'Faktor $k$': '系数 $k$',
        'Graph einer gebrochenrationalen Funktion mit Polstellen, Lücken und Asymptoten': '分式函数的图象，含极点、空洞和渐近线',
        // book zh-5 mathe13lk-zh:
        // integrieren (lb3-1): the kind "Lineare Verkettung" and the placeholder
        'Lineare Verkettung': '线性复合', 'z. B. x^3/3 - 2x oder -cos(2x)/2': '例如 x^3/3 - 2x 或 -cos(2x)/2',
        // schar (lb7-1): Funktionenschar = 函数族, Ortskurve = 轨迹
        // gewinn (lb7-2): Kosten K = 成本, Erlös E = 收入, Gewinn G = 利润 (the letters stay), Gewinnschwelle = 盈亏平衡点, Gewinngrenze = 利润界限
        // book zh-8 mathegy12-zh:
        'Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor':
            '封面图：曲线下方用梯形拼成的面积、带红色拒绝域的直方图、一条穿过平面的直线及其交角和法向量',
        // integrieren (lb5-1): the keys are those of zh-5
        // abstandmin (lb8-1): Abstandsfunktion = 距离函数, Lotfußpunkt = 垂足
        'Gerade': '直线',
        'Wurzelkurve': '平方根曲线',
        'Kurve:': '曲线：',
        '$x$-Koordinate von $Q$': '$Q$ 的 $x$ 坐标',
        'Zieh den Punkt P. Der Schieber bewegt Q auf der Kurve, unten wächst und schrumpft der Abstand d(x).': '拖动点 P。滑块让 Q 在曲线上移动，下方的距离 d(x) 随之增大或减小。',
        'Kurve, Punkt P und der Punkt Q auf der Kurve mit ihrem Abstand': '曲线、点 P 和曲线上的点 Q 以及两点间的距离',
        'Abstandsfunktion d(x) mit ihrem Minimum': '距离函数 d(x) 及其最小值',
        // geradenschar (lb8-2): Geradenschar = 直线族, Büschel = 直线束
        'Büschel': '直线束',
        'Parallelen': '平行线',
        'Gerade und Parabel': '直线与抛物线',
        'Geradenschar': '直线族',
        'Geradenschar mit der hervorgehobenen Geraden für den gewählten Parameter': '直线族，突出显示所选参数对应的直线',
        'Wurzelkurve': '平方根函数曲线',
        'Zieh den Punkt P. Der Schieber bewegt Q auf der Kurve, unten wächst und schrumpft der Abstand d(x).': '拖动点 P。滑块让 Q 在曲线上移动，下图中距离 d(x) 随之增大或减小。',
        'Kurve, Punkt P und der Punkt Q auf der Kurve mit ihrem Abstand': '曲线、点 P 以及曲线上的点 Q，还有它们之间的距离',
        'Parallelen': '平行直线',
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
        // book zh-3 mathe13-zh:
        // schar (lb6)
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            '当 $a \\le 0$ 时没有极值点：这时 $f_a\'(x) = 3x^2 - a$ 没有变号零点。'],
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.', '这一族中的每条抛物线都经过原点，因为对所有 $a$ 都有 $f_a(0) = 0$。'],
        [' Ortskurve der Extrempunkte zeigen', ' 显示极值点的轨迹'], ['Ortskurve aller Extrempunkte (violett): $', '所有极值点的轨迹（紫色）：$'],
        ['Hochpunkt $(', '极大值点 $H('], ['Tiefpunkt $(', '极小值点 $T('],
        // gewinn (lb6)
        ['Gewinnschwelle bei $x \\approx ', '盈亏平衡点：$x \\approx '], ['$, Gewinngrenze bei $x \\approx ', '$，盈利上限点：$x \\approx '], ['$ Stück.', '$ 件。'],
        ['Bei diesem Preis wird nie Gewinn gemacht.', '按这个价格永远不会盈利。'],
        ['Gewinnmaximum: $G\'(x) = 0$ bei $x \\approx ', '最大利润：$G\'(x) = 0$，$x \\approx '], ['$ Stück, $G \\approx ', '$ 件，$G \\approx '], ['$ €.', '$ 欧元。'],
        ['Kein positives Gewinnmaximum.', '没有为正的最大利润。'],
        // book zh-7 mathefos12-zh:
        // the cover of the start page (FOS 12), inside a longer string: a phrase
        ['Titelbild: Exponentialkurve mit Hochpunkt, Wendetangente und Rechtecken darunter, eine Hyperbel mit Asymptoten und ein Parallelogramm im Raum mit seinem Vektorprodukt',
            '封面图：带极大值点、拐点切线和下方矩形的指数曲线，带渐近线的双曲线，以及空间中的一个平行四边形及其向量积'],
        // efunktion (FOS 12, 2.1 and 4.2): the result lines (the phrases run after the rules: "(0 \mid 1)" is "(0, 1)" and
        // "2{,}71828" is "2.71828" by then)
        [' · Steigung in $(0, 1)$: $', ' · 在 $(0, 1)$ 处的斜率：$'],
        ["<b>Treffer:</b> Bei $a = \\mathrm{e} \\approx 2.71828$ ist die Steigung genau $1$ und $f'(x) = f(x)$: Die Graphen von $f$ und $f'$ liegen aufeinander.",
            "<b>找到了！</b>当 $a = \\mathrm{e} \\approx 2.71828$ 时，斜率恰好为 $1$，并且 $f'(x) = f(x)$：$f$ 和 $f'$ 的图象重合。"],
        ["Die Ableitung ist $f'(x) = ", "导数为 $f'(x) = "],
        [" \\cdot f(x)$, ein Vielfaches von $f$. Für welche Basis ist der Faktor genau $1$?", " \\cdot f(x)$，是 $f$ 的倍数。底数为多少时，这个系数恰好为 $1$？"],
        [' · Mit $a = 0$ oder $b = 0$ ist $f$ konstant.', ' · 当 $a = 0$ 或 $b = 0$ 时，$f$ 是常数函数。'],
        ['Schnittpunkt mit der $y$-Achse: $', '与 $y$ 轴的交点：$'], [' · Nullstelle: ', ' · 零点：'],
        ['keine, denn $\\mathrm{e}^{bx} > 0$ kann nicht $', '无，因为 $\\mathrm{e}^{bx} > 0$ 不可能等于 $'],
        ['$: waagerechte Asymptote $y = ', '$：水平渐近线 $y = '],
        ['Ein Euro, 100 % Zinsen im Jahr, ', '1 欧元，年利率 100%，'], ['-mal $\\tfrac{', ' 次，每次 $\\tfrac{'], ['$ €', '$ 欧元'],
        // the frequency inside the sentence (a word only translates a whole label)
        ['jährlich verzinst: ', '每年计息一次：'], ['halbjährlich verzinst: ', '每半年计息一次：'], ['vierteljährlich verzinst: ', '每季度计息一次：'], ['monatlich verzinst: ', '每月计息一次：'],
        ['wöchentlich verzinst: ', '每周计息一次：'], ['täglich verzinst: ', '每天计息一次：'], ['stündlich verzinst: ', '每小时计息一次：'], ['minütlich verzinst: ', '每分钟计息一次：'],
        ['Je öfter verzinst wird, desto näher kommt das Guthaben an $\\mathrm{e} = 2.718281\\ldots$ heran, aber nie darüber: $',
            '计息越频繁，存款就越接近 $\\mathrm{e} = 2.718281\\ldots$，但永远不会超过它：$'],
        // bruchfunktion (FOS 12, 4.1): the slider labels and the result lines
        ['Nullstelle des Zählers $z_', '分子的零点 $z_'], ['Nullstelle des Nenners $p_', '分母的零点 $p_'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine Gerade mit einem Loch.', '约分后分母中不再含有 $x$：图象是一条直线，上面有一个空洞。'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine Gerade mit Löchern.', '约分后分母中不再含有 $x$：图象是一条直线，上面有几个空洞。'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine waagerechte Gerade mit einem Loch.', '约分后分母中不再含有 $x$：图象是一条水平直线，上面有一个空洞。'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine waagerechte Gerade mit Löchern.', '约分后分母中不再含有 $x$：图象是一条水平直线，上面有几个空洞。'],
        ['Zählergrad kleiner als Nennergrad: waagerechte Asymptote $y = 0$, die $x$-Achse.', '分子次数小于分母次数：水平渐近线为 $y = 0$，即 $x$ 轴。'],
        ['Zählergrad gleich Nennergrad: waagerechte Asymptote $y = ', '分子次数等于分母次数：水平渐近线 $y = '],
        ['$ (Quotient der Leitkoeffizienten).', '$（最高次项系数之比）。'],
        ['Zählergrad um 1 größer: Polynomdivision ergibt $f(x) = ', '分子次数比分母次数大 1：由多项式除法得 $f(x) = '],
        ['}$, schiefe Asymptote $y = ', '}$，斜渐近线 $y = '],
        ['$ · hebbare Lücken', '$ · 空洞（可去间断点）'], ['$ · hebbare Lücke', '$ · 空洞（可去间断点）'],
        [' · Polstellen: ', ' · 极点：'], ['Nullstellen: ', '零点：'],
        ['$ mit Vorzeichenwechsel', '$，变号'], ['$ ohne Vorzeichenwechsel', '$，不变号'], [' (senkrechte Asymptote)', '（竖直渐近线）'],
        // book zh-5 mathe13lk-zh:
        // integrieren (lb3-1); "· 3 von 5 gelöst" is the rule of zh-1 (ableiten)
        ['Bestimme eine Stammfunktion: $f(x) = ', '求一个原函数：$f(x) = '],
        ['Noch nicht. Leite deine Lösung zur Probe ab. Tipp: ', '还不对。对你的答案求导来检验。提示：'],
        // schar (lb7-1)
        // book zh-8 mathegy12-zh:
        // titelbildgy12 (start page): the aria-label inside the svg tag
        ['Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor',
            '封面图：曲线下方用梯形拼成的面积、带红色拒绝域的直方图、一条穿过平面的直线及其交角和法向量'],
        // abstandmin (lb8-1); a sentence ending in "$." has both forms, the rule "$.</p>" → "$。</p>" of vektoren runs first where it is loaded
        ['Jetzt: $x = ', '当前：$x = '],
        ['$ · am kleinsten bei $x \\approx ', '$ · 最小值在 $x \\approx '],
        ['$: $d_{\\min} \\approx ', '$ 处：$d_{\\min} \\approx '],
        ['$P$ liegt auf der Kurve, der Abstand ist $0$.', '$P$ 在曲线上，距离为 $0$。'],
        ['$P$ liegt auf der Kurve, der Abstand ist $0$。', '$P$ 在曲线上，距离为 $0$。'],
        ['Die kürzeste Strecke (grün) steht senkrecht auf der Tangente: Winkel $\\approx ', '最短线段（绿色）垂直于切线：夹角 $\\approx '],
        ['^\\circ$. Deshalb heißt der Punkt auch Lotfußpunkt.', '^\\circ$。因此这个点也叫作垂足。'],
        ['Das Minimum liegt am Rand des Bereichs, dort muss die Strecke nicht senkrecht auf der Tangente stehen.', '最小值在区间的端点处，那里的线段不一定垂直于切线。'],
        // schar (lb8-2): on pages that also load vektoren, its rule "$.</p>" → "$。</p>" runs before the pieces
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$。', '这一族中的每条抛物线都经过原点，因为对所有 $a$ 都有 $f_a(0) = 0$。'],
        // geradenschar (lb8-2)
        ['Alle Geraden gehen durch $', '所有直线都经过点 $'],
        ['$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.', '$：当 $x = 2$ 时，$a$ 被消去。参数是斜率，但少了一条直线：竖直的直线 $x = 2$。'],
        ['Die Steigung ist immer $0.5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.', '斜率始终是 $0.5$：这些直线互相平行，没有公共点。参数使它们平移。'],
        ['Schnitt mit $y = x^2 + 2$: $x^2 - ', '与 $y = x^2 + 2$ 联立：$x^2 - '],
        ['x + 1 = 0$, Diskriminante $a^2 - 4 = ', 'x + 1 = 0$，判别式 $\\Delta = a^2 - 4 = '],
        ['zwei Schnittpunkte.', '两个交点。'],
        ['kein gemeinsamer Punkt.', '没有公共点。'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', '恰有一个公共点，直线在 $x = '],
        ['$. Das passiert für $a = \\pm 2$.', '$ 处与抛物线<b>相切</b>。$a = \\pm 2$ 时就是这种情况。'],
        ['$. Das passiert für $a = \\pm 2$。', '$ 处与抛物线<b>相切</b>。$a = \\pm 2$ 时就是这种情况。'],
        ['Die kürzeste Strecke (grün) steht senkrecht auf der Tangente: Winkel $\\approx ', '最短的线段（绿色）与切线垂直：夹角 $\\approx '],
        ['^\\circ$. Deshalb heißt der Punkt auch Lotfußpunkt.', '^\\circ$。所以这个点也叫做垂足。'],
        ['Das Minimum liegt am Rand des Bereichs, dort muss die Strecke nicht senkrecht auf der Tangente stehen.', '最小值在范围的端点处，那里的线段不一定与切线垂直。'],
        // geradenschar (lb9-2)
        ['Alle Geraden gehen durch $', '所有直线都经过 $'],
        ['$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.', '$：当 $x = 2$ 时 $a$ 消去了。参数是斜率，但少了一条直线：竖直的 $x = 2$。'],
        ['$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$。', '$：当 $x = 2$ 时 $a$ 消去了。参数是斜率，但少了一条直线：竖直的 $x = 2$。'],
        ['Die Steigung ist immer $0.5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.', '斜率总是 $0.5$：这些直线互相平行，没有公共点。参数使它们平移。'],
        ['Die Steigung ist immer $0{,}5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.', '斜率总是 $0.5$：这些直线互相平行，没有公共点。参数使它们平移。'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', '恰好一个公共点，直线在 $x = '],
        ['$. Das passiert für $a = \\pm 2$.', '$ 处与抛物线<b>相切</b>。这发生在 $a = \\pm 2$ 时。'],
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
        // book zh-3 mathe13-zh:
        // gewinn: "Gewinn ab $x \approx 14.9$ Stück." → "从 $x \approx 14.9$ 件起盈利。"
        [/Gewinn ab (\$x \\approx [^$]*\$) Stück\./g, '从 $1 件起盈利。'],
        // schar: the sentence after the formula of the locus: "$y = x^2$. Jede …" → "$y = x^2$。这一族……"
        [/(Ortskurve aller Extrempunkte \(violett\): \$[^$]*\$)\. /g, '$1。'],
        // book zh-7 mathefos12-zh:
        // efunktion: the sentences of the graph mode, before the rule below: "… $y = 1$. Für $x \to +\infty$ …" → "…$。Für …"
        [/\$\. Für (\$x \\to )/g, '$。Für $1'],
        // efunktion: "Für $x \to -\infty$ geht $f(x) \to 1$" → "当 $x \to -\infty$ 时，$f(x) \to 1$"
        [/Für (\$x \\to [-+]\\infty\$) geht (\$f\(x\) \\to )/g, '当 $1 时，$2'],
        // efunktion: same sentence when funktionen.js is loaded first and its rule has already turned "Für … geht" into "当 … 时，"
        [/\$\. (当 \$x \\to )/g, '$。$1'],
        // efunktion: "… kann nicht $0.5$ sein" → "… 不可能等于 $0.5$" (the beginning is a phrase)
        [/kann nicht (\$[^$]*\$) sein/g, 'kann nicht $1'],
        // efunktion: "$. $f$ ist überall streng monoton steigend, weil $f'(x)$ immer positiv ist." in one piece
        [/\$\.? ?\$f\$ ist überall streng monoton (steigend|fallend), weil \$f'\(x\)\$ immer (positiv|negativ) ist\./g,
            (m, a, b) => '$。因为 $f\'(x)$ 恒为' + (b === 'positiv' ? '正' : '负') + '，所以 $f$ 在整个定义域上单调' + (a === 'steigend' ? '递增' : '递减') + '。'],
        // bruchfunktion: "Kürzen: $f(x) = …$ für $x \neq 2$" → "约分：当 $x \neq 2$ 时，$f(x) = …$"
        [/Kürzen: (\$f\(x\) = [^$]*\$) für (\$x \\neq [^$]*\$)/g, '约分：当 $2 时，$1'],
        // bruchfunktion: "Nullstellen: keine", "Polstellen: keine"; the lists of zeros and poles with a full-width comma
        [/Nullstellen: keine(?![a-zäöüß])/g, '零点：无'], [/Polstellen: keine(?![a-zäöüß])/g, '极点：无'],
        [/(\$x = [^$]*\$(?: (?:mit|ohne) Vorzeichenwechsel)?), (?=\$x = )/g, '$1，'],
        // bruchfunktion, efunktion: a result line that ends with a formula ends with a full stop: "… schiefe Asymptote $y = x + 1$.</p>",
        // "… = \mathrm{e}$.</p>" → "…$。</p>"
        [/(schiefe Asymptote \$y = [^$]*\$|\\mathrm\{e\}\$)\.<\/p>/g, '$1。</p>'],
        // book zh-5 mathe13lk-zh:
        // schar: the full stop after the formula of the locus
        [/(Ortskurve aller Extrempunkte \(violett\): \$[^$]*\$)\. /g, '$1。'],
        // gewinn: "Gewinn ab $x \approx 14,9$ Stück." → "从 $x \approx 14.9$ 件起盈利。"
        [/Gewinn ab (\$x \\approx [^$]*\$) Stück\./g, '从 $1 件起盈利。'],
        [/\$ €\.(?=<\/p>|$)/g, '$$ 欧元。'],
        // book zh-9 mathegy11-zh:
        // bruchfunktion (lb1-4): the sentence after cancelling as a rule - where funktionen.js is loaded first, its rule
        // "Der Graph ist … ." has already cut it ("与基本函数相比，图象…。")
        [/Nach dem Kürzen steht kein \$x\$ mehr im Nenner: (?:Der Graph ist |与基本函数相比，图象)(eine waagerechte Gerade|eine Gerade) mit (Löchern|einem Loch)[.。]/g,
            (m, g, l) => '约分后分母中不再含有 $x$：图象是一条' + (g === 'eine Gerade' ? '直线' : '水平直线') + '，上面有' + (l === 'Löchern' ? '几个' : '一个') + '空洞。'],
        // bruchfunktion: the domain "$D = \mathbb{R} \setminus \{1; -2\}$" with commas (a semicolon stays next to a decimal comma)
        [/(\$D = \\mathbb\{R\} \\setminus \\\{)([^}]*)(\\\}\$)/g, (m, a, b, c) => a + (/\{,\}|\d,\d/.test(b) ? b : b.replace(/; /g, ', ')) + c],
        // book zh-8 mathegy12-zh:
        // geradenschar: "Diskriminante $a^2 - 4 = 5$: zwei …" → "…$：两个…"
        [/(Diskriminante \$a\^2 - 4 = [^$]*\$): /g, '$1：'],
        // book zh-22 mathegy11lk-zh:
        // bruchfunktion: on pages that load js/buch-zh/funktionen.js first, its rule for "Der Graph ist …" has already turned the end
        // of "Nach dem Kürzen … Der Graph ist eine waagerechte Gerade mit einem Loch." before the phrases above can take it whole
        [/Nach dem Kürzen steht kein \$x\$ mehr im Nenner: (?:Der Graph ist |与基本函数相比，图象)(eine waagerechte Gerade|eine Gerade) mit (einem Loch|Löchern)[.。]/g,
            (m, g, l) => '约分后分母中不再含有 $x$：图象是一条' + (g === 'eine Gerade' ? '直线' : '水平直线') + '，上面有' + (l === 'einem Loch' ? '一个' : '几个') + '空洞。'],
        // book zh-23 mathegy12lk-zh:
        // abstandmin: the colon after Q(x, f(x)) full-width
        [/\)\$: \$\\;d\(x\)\^2 = /g, ')$：$\\;d(x)^2 = '],
    ]
});
