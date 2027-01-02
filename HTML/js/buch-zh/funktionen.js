/* js/buch-zh/funktionen.js — Chinese for the widgets of js/buch-funktionen.js.
 * Loaded by the Chinese editions right after js/buch-funktionen.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese (a whole label is looked up before the number and point rules: write it with the
 *           Chinese notation already, 1.5 and S(1, 2))
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package ZH0 (20.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment
 * line, every entry ending with a comma. Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js).
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('funktionen', {
    word: {
        // zh0: the cover of the start page (BGY 11 mathe11) and the helpers of the module (outside every widget; check.mjs funktionen/*)
        'Titelbild: Parabel, Sinuskurve, Exponentialfunktion und Gerade': '封面图：抛物线、正弦曲线、指数函数和直线',
        'Parabel': '抛物线', 'Liegende Spitze': '横卧的尖点曲线', 'Liegende Parabel': '横卧的抛物线', 'Wurzel': '平方根',
        'Hyperbel': '双曲线', 'Betrag': '绝对值',
        'Rechts von $x = -1$ trifft jede senkrechte Gerade die Kurve zweimal: Zu $x = 1$ gehören $y = 2$ und $y = -2$.':
            '在 $x = -1$ 的右侧，每条竖直直线都与曲线相交两次：$x = 1$ 对应 $y = 2$ 和 $y = -2$。',
        'Zu $x = 2$ gehören $y = 2$ und $y = -2$. Eine Funktion ordnet jedem $x$ aber genau ein $y$ zu.':
            '$x = 2$ 对应 $y = 2$ 和 $y = -2$。而函数对每个 $x$ 只对应唯一的一个 $y$。',
        'zwei Nullstellen $x = 1 \\pm \\sqrt{1 - a}$': '两个零点 $x = 1 \\pm \\sqrt{1 - a}$',
        'eine (doppelte) Nullstelle $x = 1$': '一个（二重）零点 $x = 1$',
        'keine Nullstelle': '没有零点',
        'Diskriminante: $x^2 - 2x + a = 0$ hat $D = 1 - a$.': '判别式：$x^2 - 2x + a = 0$ 的 $\\Delta = 4 - 4a$。',
        'zwei Nullstellen $x = 0$ und $x = -a$': '两个零点 $x = 0$ 和 $x = -a$',
        'eine doppelte Nullstelle $x = 0$': '一个二重零点 $x = 0$',
        'Ausklammern: $x^2 + ax = x(x + a) = 0$. Die Scheitel $S\\left(-\\tfrac{a}{2} \\mid -\\tfrac{a^2}{4}\\right)$ liegen alle auf der Parabel $y = -x^2$ (gestrichelt).':
            '提取公因式：$x^2 + ax = x(x + a) = 0$。所有顶点 $S\\left(-\\tfrac{a}{2}, -\\tfrac{a^2}{4}\\right)$ 都在抛物线 $y = -x^2$（虚线）上。',
        'zwei Nullstellen $x = \\pm \\tfrac{2}{\\sqrt{k}}$': '两个零点 $x = \\pm \\tfrac{2}{\\sqrt{k}}$',
        'keine Parabel, sondern die Gerade $y = -4$: keine Nullstelle': '不是抛物线，而是直线 $y = -4$：没有零点',
        'nach unten geöffnet mit dem Scheitel $(0 \\mid -4)$: keine Nullstelle': '开口向下，顶点为 $(0, -4)$：没有零点',
        '$kx^2 = 4$ hat nur für $k > 0$ Lösungen. Der Fall $k = 0$ muss extra betrachtet werden, weil dann das $x^2$ verschwindet.':
            '只有当 $k > 0$ 时 $kx^2 = 4$ 才有解。$k = 0$ 的情况要单独讨论，因为这时 $x^2$ 项消失了。',
        'Zaun an der Mauer': '靠墙的围栏',
        'Rechteck mit Umfang 24 cm': '周长为 24 cm 的矩形',
        // book zh-1 mathe11-zh:
        // detektiv: the answers are whole labels, so the Chinese word order needs no rule
        'Graph der gewählten Funktion': '所选函数的图象', 'Alle aufdecken': '全部显示', 'aufdecken': '显示',
        'Definitionsbereich': '定义域', 'Wertebereich': '值域', 'Nullstellen': '零点', 'Monotonie': '单调性',
        'Symmetrie': '对称性', 'Periodisch?': '周期性？', 'Asymptoten': '渐近线', 'nein': '否', 'keine': '无',
        '$x = 0$ (doppelt)': '$x = 0$（二重）', '$x = -2$ und $x = 2$': '$x = -2$ 和 $x = 2$',
        '$x = k \\cdot \\pi$ mit $k \\in \\mathbb{Z}$': '$x = k\\pi$，$k \\in \\mathbb{Z}$',
        'fallend für $x \\leq 0$, steigend für $x \\geq 0$': '当 $x \\leq 0$ 时递减，当 $x \\geq 0$ 时递增',
        'überall steigend': '在整个定义域上递增', 'fallend auf $x < 0$ und fallend auf $x > 0$': '在 $x < 0$ 上递减，在 $x > 0$ 上也递减',
        'abwechselnd steigend und fallend': '递增与递减交替',
        'achsensymmetrisch zur $y$-Achse': '关于 $y$ 轴对称', 'punktsymmetrisch zum Ursprung': '关于原点对称',
        'ja, Periode $2\\pi$': '是，周期为 $2\\pi$',
        '$x = 0$ (senkrecht) und $y = 0$ (waagerecht)': '$x = 0$（竖直）和 $y = 0$（水平）',
        '$y = 0$ für $x \\to -\\infty$': '当 $x \\to -\\infty$ 时趋近 $y = 0$',
        // wachstum
        'Sparen': '储蓄', 'Kernzerfall': '核衰变', 'Eigene Werte': '自定义数值',
        'Lineares und exponentielles Wachstum': '线性增长与指数增长', 'Startwert $a$': '初始值 $a$',
        'linear: Änderung $m$ pro Schritt': '线性：每步变化量 $m$', 'exponentiell: Faktor $q$': '指数：每步乘以 $q$',
        'Zeitraum': '时间跨度',
        // gerade, parabel, wurf (the vertex form of Chinese schools: y = a(x − h)² + k)
        'Gerade durch zwei verschiebbare Punkte': '过两个可拖动点的直线',
        'Streckfaktor $a$': '系数 $a$', 'Verschiebung nach rechts $d$': '向右平移 $h$',
        'Verschiebung nach oben $e$': '向上平移 $k$', 'Parabel mit verschiebbarem Scheitelpunkt': '顶点可拖动的抛物线',
        'Abwurfhöhe $h_0$': '抛出高度 $h_0$', 'Abwurfgeschwindigkeit $v_0$': '初速度 $v_0$',
        'Höhe beim senkrechten Wurf': '竖直上抛的高度', 't in s': 't/s', 'h in m': 'h/m',
        // einheitskreis, sinus, tageslaenge
        'Abspielen': '播放', 'Anhalten': '暂停', 'Winkel $\\alpha$': '角 $\\alpha$', 'Einheitskreis und Sinuskurve': '单位圆与正弦曲线',
        'Amplitude $a$': '振幅 $a$', 'Faktor $b$ (Periode $\\tfrac{2\\pi}{b}$)': '系数 $b$（周期 $\\tfrac{2\\pi}{b}$）',
        'Verschiebung $c$ nach rechts': '向右平移 $c$', 'Verschiebung $d$ nach oben': '向上平移 $d$',
        'Sinusfunktion mit Parametern': '含参数的正弦函数',
        'Tag des Jahres': '一年中的第几天', 't in Tagen': 't/天', 'Stunden': '小时', 'Tageslänge in Dresden': '德累斯顿的白昼时长',
        // regression, anscombe
        'Kerze': '蜡烛', 'Bremsweg': '刹车距离', 'Abkühlen': '冷却', 'Weltbevölkerung': '世界人口',
        'Brenndauer in h': '燃烧时间/h', 'Länge in cm': '长度/cm', 'Tempo in km/h': '车速/(km/h)',
        'Bremsweg in m': '刹车距离/m', 'Zeit in min': '时间/min', 'ΔT in °C': 'ΔT/°C', 'Jahr': '年份', 'Mrd. Menschen': '人口/十亿',
        'Messreihe': '测量数据',
        'Messpunkte und Regressionskurve': '测量点与回归曲线', 'Messpunkte lassen sich verschieben': '测量点可以拖动',
        'Für ein exponentielles Modell müssen die Werte positiv sein.': '指数模型要求所有数值都为正。',
        'Datensatz': '数据集', 'Anscombe-Quartett': '安斯库姆四重奏',
        // umkehr, expgleichung, parameter, graphquiz
        'Funktion und Umkehrfunktion, gespiegelt an y = x': '函数与其反函数，关于 y = x 对称',
        'Basis $a$': '底数 $a$', 'rechte Seite $b$': '右边 $b$', 'Lösen': '求解',
        'Die Basis muss positiv und von 1 verschieden sein.': '底数必须为正数且不等于 1。',
        'Grundfunktion': '基本函数', 'Grundfunktion und veränderte Funktion': '基本函数与变换后的函数',
        'Das ist die Grundfunktion selbst.': '这就是基本函数本身。',
        'Graph, zu dem der Term gesucht ist': '要求出解析式的图象', 'Nächster Graph': '下一个图象',
        // book zh-7 mathefos12-zh:
        // ganzrational (FOS 12, 2.3): Vielfachheit = 重数, einfach / doppelt / dreifach = 单重 / 二重 / 三重 (零点)
        'Vielfachheit': '重数', 'Vielfachheit kleiner': '减小重数', 'Vielfachheit größer': '增大重数',
        'Zieh die Nullstellen auf der $x$-Achse. Vielfachheit 0 nimmt den Linearfaktor heraus.': '在 $x$ 轴上拖动零点。重数为 0 时去掉这个一次因式。',
        'Ganzrationale Funktion mit verschiebbaren Nullstellen': '零点可以移动的多项式函数',
        // book zh-6 mathefos11-zh:
        // funktion: the vertical line test (竖直线检验; the curve names are zh0)
        'Kurve': '曲线', 'keine Funktion': '不是函数', 'Richtig.': '正确。', 'Nicht ganz.': '不完全对。',
        'Zieh den türkisen Punkt unten: Die senkrechte Gerade wandert mit. Wie oft trifft sie die Kurve?': '拖动下面的青色点：竖直线随之移动。它与曲线相交几次？',
        'Kurve mit verschiebbarer senkrechter Gerade': '曲线和一条可以移动的竖直线',
        'Ist die Kurve der Graph einer Funktion?': '这条曲线是函数的图象吗？',
        'Entscheide mit den Knöpfen. Danach siehst du Definitions- und Wertebereich.': '用按钮作出判断。之后你会看到定义域和值域。',
        // lage: y = mx + n (斜率 m, 纵截距 n); the example buttons are seg labels
        '$g$: Anstieg $m_1$': '$g$：斜率 $m_1$', '$g$: Achsenabschnitt $n_1$': '$g$：纵截距 $n_1$',
        '$h$: Anstieg $m_2$': '$h$：斜率 $m_2$', '$h$: Achsenabschnitt $n_2$': '$h$：纵截距 $n_2$',
        'Zwei Geraden und ihre Lage zueinander': '两条直线及其位置关系',
        'schneidend': '相交', 'identisch': '重合',
        'orthogonal': '垂直', 'parallel': '平行',
        // parabelschar (the cases and reasons are zh0 helpers)
        'Funktionenschar': '函数族', 'Parameter': '参数', 'Schar von Parabeln mit einem hervorgehobenen Mitglied': '一族抛物线，其中一条被突出显示',
        // ganzrational: Vielfachheit = 重数 of a zero, einfach / doppelt … = 一重 / 二重 …
        'Faktor $a$': '系数 $a$', 
        'einfach': '一重', 'doppelt': '二重', 'dreifach': '三重', 'vierfach': '四重', 'fünffach': '五重', 'sechsfach': '六重',
        'siebenfach': '七重', 'achtfach': '八重', 'neunfach': '九重',
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // potenzfunktion (blf-funktionen): 幂函数; 递增 / 递减; 极点（变号 / 不变号）
        'Exponent': '指数', 'Verwandte zeigen': '显示同类', 'Graph einer Potenzfunktion': '一个幂函数的图象',
        'keine, $f$ ist nur für $x \\geq 0$ definiert': '无，$f$ 只在 $x \\geq 0$ 时有定义',
        'achsensymmetrisch zur $y$-Achse, denn $f(-x) = f(x)$': '关于 $y$ 轴对称，因为 $f(-x) = f(x)$',
        'punktsymmetrisch zum Ursprung, denn $f(-x) = -f(x)$': '关于原点中心对称，因为 $f(-x) = -f(x)$',
        'steigt für $x \\geq 0$': '当 $x \\geq 0$ 时递增', 'steigt überall': '处处递增',
        'fällt für $x < 0$, steigt für $x > 0$': '当 $x < 0$ 时递减，当 $x > 0$ 时递增',
        'steigt für $x < 0$, fällt für $x > 0$': '当 $x < 0$ 时递增，当 $x > 0$ 时递减',
        'fällt für $x < 0$ und fällt für $x > 0$': '当 $x < 0$ 时递减，当 $x > 0$ 时也递减',
        'Nullstelle': '零点', 'Polstelle': '极点', 'Gemeinsame Punkte': '公共点',
        '$x = 0$, ohne Vorzeichenwechsel': '$x = 0$，不变号', '$x = 0$, mit Vorzeichenwechsel': '$x = 0$，变号',
        'senkrecht $x = 0$, waagerecht $y = 0$': '竖直 $x = 0$，水平 $y = 0$',
        // book zh-20 mathegy10-zh:
        // cover (chapter 4.4)
        'Graphen der Grundfunktionen': '基本函数的图象',
        // book zh-8 mathegy12-zh: its widget words are already in the blocks above
        // book zh-13 mathegy9-zh:
        // extremwert (lb1-4): Zielgröße = 目标量, Nebenbedingung = 约束条件, Gehege = 围栏; axis labels as elsewhere ("x in m" → x/m)
        'Aufgabe': '问题',
        'Seite $x$': '边长 $x$',
        'Flächeninhalt in Abhängigkeit von x': '面积随 x 的变化',
        'MAUER': '墙',
        'A in m²': 'A/m²',
        'A in cm²': 'A/cm²',
        'x in m': 'x/m',
        'x in cm': 'x/cm',
    },
    phrase: [
        // zh0: the cover of the start page (BGY 11 mathe11) and the helpers of the module (outside every widget; check.mjs funktionen/*)
        // funktion: the two reasons (zh0 words) also stand behind "<b class=…>Nicht ganz.</b>" in one text part, so they are pieces too
        ['Rechts von $x = -1$ trifft jede senkrechte Gerade die Kurve zweimal: Zu $x = 1$ gehören $y = 2$ und $y = -2$.',
            '在 $x = -1$ 的右侧，每条竖直直线都与曲线相交两次：$x = 1$ 对应 $y = 2$ 和 $y = -2$。'],
        ['Zu $x = 2$ gehören $y = 2$ und $y = -2$. Eine Funktion ordnet jedem $x$ aber genau ein $y$ zu.',
            '$x = 2$ 对应 $y = 2$ 和 $y = -2$。而函数对每个 $x$ 只对应唯一的一个 $y$。'],
        // book zh-1 mathe11-zh:
        // parameter: the sentence "Der Graph ist …" (a rule below turns it as a whole; this piece only if the rule finds no end)
        ['Der Graph ist ', '与基本函数相比，图象'],
        // parameter: c = 0 in f(c·x)
        ['mit $c = 0$ ist $g(x) = f(0)$ konstant', '当 $c = 0$ 时 $g(x) = f(0)$ 是常数函数'],
        // wachstum (the numbers of years, days and steps: rules below)
        ['einfache Zinsen (30 € pro Jahr)', '单利（每年 30 欧元）'], ['Zinseszins (3 % pro Jahr)', '复利（每年 3%）'],
        ['linear: jeden Tag 6,25 Prozentpunkte weniger', '线性：每天减少 6.25 个百分点'],
        ['Jod-131: Halbwertszeit 8 Tage', '碘-131：半衰期 8 天'],
        [' — in jedem Schritt wird mit <b>demselben Faktor</b> multipliziert', '——每一步都乘以<b>同一个因子</b>'],
        [' — in jedem Schritt ', '——每一步'], ['geht <b>gleich viel</b> weg', '<b>减少同样多</b>'],
        ['kommt <b>gleich viel</b> hinzu.', '<b>增加同样多</b>。'],
        ['linear', '线性'], ['exponentiell', '指数'], ['linear:', '线性：'], ['exponentiell:', '指数：'],
        // gerade
        ['Beide Punkte liegen senkrecht übereinander. Die Gerade $x = ', '两个点在同一条竖直线上。直线 $x = '],
        ['$ ist <b>kein</b> Funktionsgraph.', '$ <b>不是</b>函数的图象。'],
        ['Steigung $m = ', '斜率 $m = '], ['Achsenabschnitt $n = ', '纵截距 $b = '], ['$ (weißer Punkt)', '$（白点）'],
        [' · Nullstelle $x_0 = ', ' · 零点 $x_0 = '], [' · waagerechte Gerade', ' · 水平直线'],
        // parabel
        ['Für $a = 0$ ist der Graph keine Parabel, sondern eine Gerade.', '当 $a = 0$ 时，图象不是抛物线，而是一条直线。'],
        ['eine (doppelte) Nullstelle: $x = ', '一个（二重）零点：$x = '], ['Nullstellen: $x_1 = ', '零点：$x_1 = '],
        ['Scheitelpunktform: $f(x) = ', '顶点式：$f(x) = '], [' · Scheitel $S(', ' · 顶点 $S('], ['Normalform: $f(x) = ', '一般式：$f(x) = '],
        // einheitskreis, sinus, tageslaenge
        ['$ im Bogenmaß · ', '$（弧度制）· '], ['Amplitude $|a| = ', '振幅 $|a| = '], [' · Periode $p = ', ' · 周期 $T = '],
        [' · Mittellinie $y = ', ' · 平衡位置 $y = '], [' · Wertebereich $', ' · 值域 $'], ['$ · am ', '$ · '],
        [' min</b> Tageslicht', ' min</b> 白昼'],
        // regression, anscombe
        ['Wann ist die Kerze abgebrannt?', '蜡烛什么时候烧完？'], ['Bremsweg bei 150 km/h?', '车速 150 km/h 时的刹车距离？'],
        ['Temperaturunterschied nach 45 min?', '45 min 后的温差？'], ['Prognose für 2050?', '2050 年的预测？'],
        ['Regressionsfunktion: $', '回归函数：$'], [' &nbsp;mit $x$ = Jahre seit 1950', ' &nbsp;（$x$ 为 1950 年以来的年数）'],
        ['Bestimmtheitsmaß $R^2 = ', '决定系数 $R^2 = '], ['(passt sehr gut)', '（拟合得很好）'], ['(passt gut)', '（拟合得较好）'],
        ['(passt mäßig)', '（拟合一般）'], [' Das Modell sagt: $f(', ' 模型预测：$f('], ['Regressionsgerade: $', '回归直线：$'],
        ['Datensatz', '数据集'],
        // umkehr, expgleichung (the points have their comma already: js/buch-zh.js)
        ['$ · Der Punkt $P(', '$ · $f$ 上的点 $P('], ['$ auf $f$ wird zum Punkt $P', '$ 变为 $f^{-1}$ 上的点 $P'], ['$ auf $f^{-1}$.', '$。'],
        ['Keine Lösung: $', '无解：$'], ['Probe: $', '检验：$'],
        // parameter: the slider labels "$c \cdot f(x)$: strecken in $y$-Richtung" (the sentence "Der Graph ist …": rules below)
        [': strecken in $y$-Richtung', '：沿 $y$ 方向伸缩'], [': verschieben in $y$-Richtung', '：沿 $y$ 方向平移'],
        [': stauchen in $x$-Richtung', '：沿 $x$ 方向伸缩'], [': verschieben in $x$-Richtung', '：沿 $x$ 方向平移'],
        // book zh-7 mathefos12-zh:
        // ganzrational (FOS 12, 2.3): the list of the zeros and the end behaviour (the rule below has turned "Für $x \to …$ geht" first)
        ['$: einfach → ', '$：单重零点 → '], ['$: doppelt → ', '$：二重零点 → '], ['$: dreifach → ', '$：三重零点 → '], ['$: vierfach → ', '$：四重零点 → '], ['$: fünffach → ', '$：五重零点 → '], ['$: sechsfach → ', '$：六重零点 → '], ['$: siebenfach → ', '$：七重零点 → '], ['$: achtfach → ', '$：八重零点 → '], ['$: neunfach → ', '$：九重零点 → '],
        ['Vorzeichenwechsel, der Graph <b>schneidet</b> die $x$-Achse', '变号，图象与 $x$ 轴<b>相交</b>'],
        ['Vorzeichenwechsel, der Graph schneidet die $x$-Achse <b>flach</b> (Sattelpunkt)', '变号，图象<b>平缓地</b>穿过 $x$ 轴（鞍点）'],
        ['kein Vorzeichenwechsel, der Graph <b>berührt</b> die $x$-Achse', '不变号，图象与 $x$ 轴<b>相切</b>'],
        ['$ · Grad $', '$ · 次数 $'], ['$, 当 $', '$；当 $'],
        ['$. Es entscheidet nur der Summand mit der höchsten Potenz: $', '$。只有最高次项起决定作用：$'], ['Es entscheidet nur der Summand mit der höchsten Potenz: $', '只有最高次项起决定作用：$'],
        // book zh-6 mathefos11-zh:
        // funktion: "$y = …$ und $y = …$" (the sentence itself is a rule below)
        ['$ und $y = ', '$ 和 $y = '],
        ['Jede senkrechte Gerade trifft die Kurve höchstens einmal: eine Funktion. ', '每条竖直线与曲线至多相交一次：是函数。'],
        ['$ · Bei $x = ', '$ · 在 $x = '], ['$ trifft die Senkrechte die Kurve <b>', '$ 处，竖直线与曲线<b>'], ['gar nicht', '没有交点'], ['genau einmal', '恰好相交一次'],
        ['<b class="ug-yes">Richtig.</b> ', '<b class="ug-yes">正确。</b>'], ['<b class="ug-no">Nicht ganz.</b> ', '<b class="ug-no">不完全对。</b>'],
        ['Entscheide mit den Knöpfen. Danach siehst du Definitions- und Wertebereich.', '用按钮作出判断。之后你会看到定义域和值域。'],
        ['Ist die Kurve der Graph einer Funktion?', '这条曲线是函数的图象吗？'], ['>keine Funktion<', '>不是函数<'],
        // lage
        ['Gleicher Anstieg und gleicher Achsenabschnitt: <b>identisch</b>. Jeder Punkt ist gemeinsam.', '斜率相同，纵截距也相同：<b>重合</b>。每个点都是公共点。'],
        ['Gleicher Anstieg $m_1 = m_2$, verschiedene Achsenabschnitte: <b>parallel</b>. Es gibt keinen Schnittpunkt.', '斜率相同 $m_1 = m_2$，纵截距不同：<b>平行</b>。没有交点。'],
        ['$: Die Geraden sind <b>orthogonal</b> (senkrecht zueinander).', '$：两条直线<b>垂直</b>。'],
        ['Verschiedene Anstiege: Die Geraden <b>schneiden</b> sich.', '斜率不同：两条直线<b>相交</b>。'],
        ['Gleichsetzen: $', '令两式相等：$'], ['$ ergibt $x = \\dfrac{n_2 - n_1}{m_1 - m_2} = ', '$，得 $x = \\dfrac{n_2 - n_1}{m_1 - m_2} = '],
        ['$, also ', '$，所以 '], [' · Schnittwinkel $', ' · 夹角 $'], ['parallel zur $x$-Achse', '与 $x$ 轴平行'],
        // parabelschar: the vertex; "für $a = …$" is a rule below
        ['Nullstellen: $', '零点：$'], ['$ · keine Nullstelle', '$ · 没有零点'], [' · Scheitel $(', ' · 顶点 $('],
        // ganzrational
        ['Für $x \\to +\\infty$ geht $f(x) \\to ', '当 $x \\to +\\infty$ 时 $f(x) \\to '],
        ['$, für $x \\to -\\infty$ geht $f(x) \\to ', '$，当 $x \\to -\\infty$ 时 $f(x) \\to '],
        // parabelschar: the piece of "… für $a = 2$ · " for check.mjs (the sentence has its rule)
        ['$ für $', '$，$'],
        // ganzrational: the aria-label inside the button string (check.mjs reads it as a piece)
        ['aria-label="Vielfachheit größer"', 'aria-label="重数加 1"'], ['aria-label="Vielfachheit kleiner"', 'aria-label="重数减 1"'],
        // book zh-13 mathegy9-zh:
        // extremwert (lb1-4); the sentences ending in "$." also with "。" (the rule "$.</p>" of vektoren, where that module is loaded)
        ['Rechteckiges Gehege an einer Mauer mit 40 m Zaun', '靠墙用 40 m 篱笆围成的矩形围栏'],
        ['Rechteck mit festem Umfang 24 cm', '周长固定为 24 cm 的矩形'],
        ['Zielgröße $A = x \\cdot (40 - 2x)$, Nebenbedingung: Zaunlänge $x + (40 - 2x) + x = 40$.', '目标量 $A = x \\cdot (40 - 2x)$，约束条件：篱笆长 $x + (40 - 2x) + x = 40$。'],
        ['Zielgröße $A = x \\cdot y$, Nebenbedingung $2x + 2y = 24$, also $y = 12 - x$.', '目标量 $A = x \\cdot y$，约束条件 $2x + 2y = 24$，所以 $y = 12 - x$。'],
        ['Zielgröße $A = x \\cdot y$, Nebenbedingung $2x + 2y = 24$, also $y = 12 - x$。', '目标量 $A = x \\cdot y$，约束条件 $2x + 2y = 24$，所以 $y = 12 - x$。'],
        ['Jetzt: $A(', '当前：$A('],
        ['Scheitelpunktform: $A(x) = ', '顶点式：$A(x) = '],
        ['Maximum: $x = 10\\,\\text{m}$, Breite $20\\,\\text{m}$, $A = 200\\,\\text{m}^2$.', '最大值：$x = 10\\,\\text{m}$，宽 $20\\,\\text{m}$，$A = 200\\,\\text{m}^2$。'],
        ['Maximum: $x = 10\\,\\text{m}$, Breite $20\\,\\text{m}$, $A = 200\\,\\text{m}^2$。', '最大值：$x = 10\\,\\text{m}$，宽 $20\\,\\text{m}$，$A = 200\\,\\text{m}^2$。'],
        ['Such die größte Fläche. Sie liegt am Scheitel der Parabel.', '找出最大的面积。它在抛物线的顶点处。'],
        ['Maximum: das Quadrat mit $6\\,\\text{cm}$ Seitenlänge, $A = 36\\,\\text{cm}^2$.', '最大值：边长为 $6\\,\\text{cm}$ 的正方形，$A = 36\\,\\text{cm}^2$。'],
        ['Maximum: das Quadrat mit $6\\,\\text{cm}$ Seitenlänge, $A = 36\\,\\text{cm}^2$。', '最大值：边长为 $6\\,\\text{cm}$ 的正方形，$A = 36\\,\\text{cm}^2$。'],
        ['Welches Rechteck mit Umfang $24\\,\\text{cm}$ hat die größte Fläche?', '周长为 $24\\,\\text{cm}$ 的矩形中，哪个面积最大？'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-1 mathe11-zh:
        // tageslaenge: "21. Jun" → "6月21日"
        [/(\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)(?![a-zä])/g, (m, d, mo) => ({ Jan: 1, Feb: 2, 'Mär': 3, Apr: 4, Mai: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Okt: 10, Nov: 11, Dez: 12 }[mo]) + '月' + d + '日'],
        // wachstum: "40 Jahre" → "40 年"
        [/^(\d+) (Jahre|Tage|Schritte)$/, (m, n, u) => n + ' ' + ({ Jahre: '年', Tage: '天', Schritte: '步' }[u])],
        [/\. Nach \$([^$]*)\$ (Jahren|Tagen|Schritten) wäre alles verbraucht\./g,
            (m, x, u) => '。$' + x + '$ ' + { Jahren: '年', Tagen: '天', Schritten: '步' }[u] + '后就会全部用完。'],
        [/, das sind ([+−])([\d.,]+) % pro Schritt\. /g, (m, s, p) => '，即每步 ' + s + p + '%。'],
        [/(Verdopplungszeit|Halbwertszeit): \$([^$]*)\$ (Jahre|Tage|Schritte)\./g,
            (m, w, x, u) => (w === 'Verdopplungszeit' ? '倍增时间' : '半衰期') + '：$' + x + '$ ' + { Jahre: '年', Tage: '天', Schritte: '步' }[u] + '。'],
        // parabel
        [/keine Nullstellen: Der Scheitel liegt (über|unter) der \$x\$-Achse und die Parabel ist nach (oben|unten) geöffnet\./g,
            (m, a, b) => '没有零点：顶点在 $x$ 轴' + (a === 'über' ? '上方' : '下方') + '，且抛物线开口向' + (b === 'oben' ? '上' : '下') + '。'],
        // wurf: "Höchster Punkt nach $t_S = …\,\text{s}$ in $8.84\,\text{m}$ Höhe. Aufprall nach $…\,\text{s}$."
        [/Höchster Punkt nach \$t_S = ([^$]*)\$ in \$([^$]*)\$ Höhe\. /g, (m, t, h) => '在 $t_S = ' + t + '$ 时到达最高点，高度为 $' + h + '$。'],
        [/Aufprall nach \$([^$]*)\$\./g, (m, t) => '$' + t + '$ 后落地。'],
        // expgleichung
        [/\^x\$ ist immer positiv, kann also nie \$([^$]*)\$ werden\./g, (m, b) => '^x$ 总是正数，所以永远不可能等于 $' + b + '$。'],
        // parameter: the parts of "Der Graph ist …" the way Chinese textbooks describe a transformation
        // ("纵坐标伸长为原来的 2 倍", "向左平移 1 个单位"), then the whole sentence
        [/gespiegelt an der \$([xy])\$-Achse und mit \$([^$]+)\$ (gestreckt|gestaucht)/g,
            (m, ax, f, w) => '关于 $' + ax + '$ 轴对称，且纵坐标' + (w === 'gestreckt' ? '伸长' : '缩短') + '为原来的 $' + f + '$ 倍'],
        [/gespiegelt an der \$([xy])\$-Achse, in \$x\$-Richtung mit Faktor (\$[^$]+\$)/g,
            (m, ax, f) => '关于 $' + ax + '$ 轴对称，且横坐标变为原来的 ' + f + ' 倍'],
        [/gespiegelt an der \$([xy])\$-Achse/g, (m, ax) => '关于 $' + ax + '$ 轴对称'],
        [/in \$([xy])\$-Richtung mit Faktor (\$[^$]+\$) (gestreckt|gestaucht)/g,
            (m, ax, f, w) => (ax === 'y' ? '纵' : '横') + '坐标' + (w === 'gestreckt' ? '伸长' : '缩短') + '为原来的 ' + f + ' 倍'],
        [/um \$([^$]+)\$ nach (links|rechts|oben|unten) verschoben/g,
            (m, c, d) => '向' + { links: '左', rechts: '右', oben: '上', unten: '下' }[d] + '平移 $' + c + '$ 个单位'],
        [/Der Graph ist ([^<]+)\.(?=<\/p>)/g, (m, t) => '与基本函数相比，图象' + t.split(', ').join('，') + '。'],
        // graphquiz score: "3 richtig" → "答对 3 题"
        [/^(\d+) richtig$/, '答对 $1 题'],
        // book zh-7 mathefos12-zh:
        // ganzrational: "Für $x \to +\infty$ geht $f(x) \to …$, für $x \to -\infty$ geht …" → "当 $x \to +\infty$ 时，$f(x) \to …$；当 …"
        [/[Ff]ür (\$x \\to [-+]\\infty\$) geht (\$f\(x\) \\to )/g, '当 $1 时，$2'],
        // ganzrational: the last sentence ends with the leading term: "… höchsten Potenz: $2x^{3}$.</p>" → "…$。</p>"
        [/(höchsten Potenz: \$[^$]*\$)\.<\/p>/g, '$1。</p>'],
        // book zh-6 mathefos11-zh:
        // funktion: "Bei $x = 1$ trifft die Senkrechte die Kurve <b>genau einmal</b>: $y = …$." → "在 $x = 1$ 处，竖直线与曲线<b>恰好相交一次</b>：$y = …$。"
        [/Bei \$x = ([^$]*)\$ trifft die Senkrechte die Kurve <b>(gar nicht|genau einmal|\d+-mal)<\/b>(:?)((?:(?!<\/p>)[\s\S])*)\.<\/p>/g, (m, x, n, c, rest) => '在 $x = ' + x + '$ 处，竖直线与曲线<b>' +
            (n === 'gar nicht' ? '没有交点' : n === 'genau einmal' ? '恰好相交一次' : '相交 ' + n.replace('-mal', '') + ' 次') + '</b>' + (c ? '：' : '') + rest.replace(/^ /, '') + '。</p>'],
        // parabelschar: "$f_a(x) = …$ für $a = 2$ · " → "$f_a(x) = …$（$a = 2$）· "
        [/\$ für \$([ak]) = ([^$]*)\$ · (keine Nullstelle)?/g, (m, p, v, k) => '$（$' + p + ' = ' + v + '$）· ' + (k ? '没有零点' : '')],
        // lage: "$g$: $y = …$ · $\tan \alpha = 0.5$, $\alpha \approx 26.6^\circ$" with full-width signs between the formulas
        [/(\$[gh]\$<\/span>): \$/g, '$1：$'], [/(\$\\tan \\alpha = [^$]*)\$, \$\\alpha/g, '$1$，$\\alpha'],
        // ganzrational: the full stops after "… für $x \to -\infty$ geht $f(x) \to …$." and "… der höchsten Potenz: $…$."
        [/(für \$x \\to -\\infty\$ geht \$f\(x\) \\to [^$]*)\$\. ?/g, '$1$。'], [/(Summand mit der höchsten Potenz: \$[^$]*)\$\./g, '$1$。'],
        // parabel, parabelschar: "Nullstellen: $x_1 = …$, $x_2 = …$" with a full-width comma
        [/(Nullstellen: \$[^$]*)\$, \$/g, '$1$，$'],
    ]
});
