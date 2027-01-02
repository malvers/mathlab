/* js/buch-zh/exponential.js — Chinese for the widgets of js/buch-exponential.js.
 * Loaded by the Chinese editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('exponential', {
    word: {
        // book zh-24 pruefung-zh (Abitur: start page, abi-*):
        // the whole module (first Chinese book with the widgets of js/buch-exponential.js)
        // wachstumsmodell: the four models, their examples, sliders and axis labels; the letters B, d, q, k, S stay ("上界 S")
        'beschränkt': '有界', 'logistisch': '逻辑斯谛',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': '存钱罐：开始时 50 欧元，每周再存入 20 欧元。',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': '细菌培养：200 个细菌，每小时增加 30%。',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
        '一杯从冰箱里拿出来的饮料（6 °C）升温到室温（22 °C）。与室温的差每分钟缩小 15%。',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': '一所有 800 名学生的学校里流传一个谣言：开始时有 10 人知道。',
        'Anzahl': '个数', 'Betrag in €': '金额（欧元）', 'Temperatur in °C': '温度（°C）', 'kennen es': '知道的人数',
        'Anfangsbestand $B_0$': '初始量 $B_0$', 'Zunahme $d$ pro Schritt': '每步增加量 $d$', 'Wachstumsfaktor $q$': '增长因子 $q$',
        'Anteil $k$ des Abstands pro Schritt': '每步缩小的距离比例 $k$', 'Wachstumskonstante $k$': '增长常数 $k$',
        'Schranke $S$': '上界 $S$', 'Anzahl der Schritte': '步数', 'Bestand Schritt für Schritt': '逐步的数量',
        'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': '相邻两个值的 <b>差</b> 是常数。',
        // logfunktion: the base a and the shifts d, e stay
        'Verschiebung $d$ nach rechts': '向右平移 $d$', 'Verschiebung $e$ nach oben': '向上平移 $e$',
        'Logarithmusfunktion mit Asymptote': '对数函数及其渐近线', 'senkrechte Asymptote': '竖直渐近线',
        'Die Basis $a = 1$ ist nicht erlaubt: $1^y$ ist immer $1$, man kann also nicht nach $y$ auflösen.':
        '底数 $a = 1$ 是不允许的：$1^y$ 总是 $1$，所以无法解出 $y$。',
        // rechenschieber: Rechenschieber = 计算尺
        'Faktor $b$': '因数 $b$', 'Rechenschieber: verschiebbare Zunge über einer festen Skala': '计算尺：固定尺身上可滑动的滑尺',
        // verkettung: Verknüpfung = 运算
        'Verknüpfung:': '运算：', 'Verknüpfung': '运算', 'Ergebnis': '结果', 'Funktion f': '函数 f', 'Funktion g': '函数 g',
        'Zwei Funktionen und ihre Verknüpfung': '两个函数及其运算结果',
        'Beim Quotienten fallen außerdem alle Stellen weg, an denen $g(x) = 0$ ist.': '对于商，还要去掉所有使 $g(x) = 0$ 的点。',
        'Der Definitionsbereich ist der Bereich, in dem <b>beide</b> Funktionen definiert sind.': '定义域是 <b>两个</b> 函数都有定义的范围。',
        'Im Allgemeinen ist $f(g(x)) \\neq g(f(x))$: Probier die andere Reihenfolge.': '一般地 $f(g(x)) \\neq g(f(x))$：试试另一种顺序。',
        // expanwendung (APPS): the situations, their units and sentences; the question is a rule below
        'Medikament': '药物', 'Bakterien': '细菌', 'Sachverhalt': '情境', 'Zielwert $Z$': '目标值 $Z$',
        'Wachstums- oder Zerfallskurve mit Zielwert': '带目标值的增长或衰减曲线',
        '2000 € werden mit 3 % pro Jahr verzinst.': '2000 欧元按每年 3% 计息。',
        'Kohlenstoff-14 zerfällt mit einer Halbwertszeit von 5730 Jahren.': '碳-14 衰变的半衰期为 5730 年。',
        '400 mg eines Wirkstoffs, der Körper baut pro Stunde 20 % ab.': '某种药物成分 400 mg，身体每小时分解掉 20%。',
        '500 Bakterien, die Anzahl verdoppelt sich alle 3 Stunden.': '500 个细菌，数量每 3 小时翻一番。',
        't in Jahre': 't（年）', 't in Stunden': 't（小时）', 'in €': '（欧元）', 'in %': '（%）', 'in mg': '（mg）',
        // funktionsklassen (CLASSES): the classes, the rows of the profile, the canvas labels (lg x as in Chinese schools)
        'ganzrational': '多项式函数', 'gebrochenrational': '分式函数', 'logarithmisch': '对数函数', 'trigonometrisch': '三角函数',
        'Term': '式子', 'Verlauf': '变化趋势', 'Besonderheit': '特点', 'Asymptote': '渐近线', 'Nullstelle und Asymptote': '零点与渐近线',
        'Funktionsklasse': '函数类型', 'Typische Graphen der gewählten Funktionsklasse': '所选函数类型的典型图象',
        '$a_n x^n + \\ldots + a_1 x + a_0$, zum Beispiel $x^2$ oder $x^3 - 3x$': '$a_n x^n + \\ldots + a_1 x + a_0$，例如 $x^2$ 或 $x^3 - 3x$',
        'alle reellen Zahlen': '全体实数', 'höchstens $n$ Stück (Grad $n$)': '最多 $n$ 个（次数为 $n$）',
        'für große $|x|$ bestimmt der Summand mit dem höchsten Exponenten den Verlauf, keine Asymptoten':
        '$|x|$ 很大时，由次数最高的项决定变化趋势，没有渐近线',
        'nur gerade Exponenten: achsensymmetrisch zur $y$-Achse, nur ungerade: punktsymmetrisch zum Ursprung':
        '只有偶次幂：关于 $y$ 轴对称；只有奇次幂：关于原点中心对称',
        'ein Bruch mit $x$ im Nenner, zum Beispiel $\\tfrac{1}{x}$ oder $\\tfrac{2}{x - 1} + 1$': '分母中含 $x$ 的分式，例如 $\\tfrac{1}{x}$ 或 $\\tfrac{2}{x - 1} + 1$',
        'alle reellen Zahlen außer den Nullstellen des Nenners': '除分母的零点以外的全体实数',
        'Fahrzeit $t = \\tfrac{s}{v}$ bei fester Strecke': '路程一定时的行驶时间 $t = \\tfrac{s}{v}$',
        '$\\sqrt{x}$, verschoben oder gestreckt': '$\\sqrt{x}$，经过平移或伸缩',
        '$x \\geq 0$ (beim Grundtyp)': '$x \\geq 0$（基本函数）', '$y \\geq 0$ (beim Grundtyp)': '$y \\geq 0$（基本函数）',
        'Umkehrfunktion von $y = x^2$ für $x \\geq 0$, keine Asymptote': '$x \\geq 0$ 时 $y = x^2$ 的反函数，没有渐近线',
        '$a \\cdot b^x$ mit $b > 0$, $b \\neq 1$': '$a \\cdot b^x$，其中 $b > 0$，$b \\neq 1$',
        '$y > 0$ (für $a > 0$), also keine Nullstelle': '$y > 0$（当 $a > 0$ 时），所以没有零点',
        'die $x$-Achse, alle Graphen $b^x$ gehen durch $(0 \\mid 1)$': '$x$ 轴；所有 $b^x$ 的图象都经过 $(0, 1)$',
        'Wachstum und Zerfall, Zinseszins': '增长与衰减，复利',
        '$\\log_a x$ mit $a > 0$, $a \\neq 1$': '$\\log_a x$，其中 $a > 0$，$a \\neq 1$',
        'Nullstelle $x = 1$, senkrechte Asymptote: die $y$-Achse': '零点 $x = 1$，竖直渐近线：$y$ 轴',
        'Richterskala, Dezibel, pH-Wert': '里氏震级，分贝，pH 值',
        '$\\sin x$, $\\cos x$, $\\tan x$, auch $a \\cdot \\sin(b(x - c)) + d$': '$\\sin x$，$\\cos x$，$\\tan x$，以及 $a \\cdot \\sin(b(x - c)) + d$',
        'Sinus und Kosinus: alle reellen Zahlen; Tangens: ohne $\\tfrac{\\pi}{2} + k\\pi$': '正弦和余弦：全体实数；正切：去掉 $\\tfrac{\\pi}{2} + k\\pi$',
        'Sinus und Kosinus: $-1 \\leq y \\leq 1$; Tangens: alle reellen Zahlen': '正弦和余弦：$-1 \\leq y \\leq 1$；正切：全体实数',
        'Schwingungen, Gezeiten, Tageslänge': '振动，潮汐，白昼长度',
        // skizze (SK): the steps in Chinese school notation (顶点, 中线, 极大值点 / 极小值点)
        'Grundfunktion $2^x$, um 4 nach <b>unten</b> verschoben: waagerechte Asymptote $y = -4$.': '基本函数 $2^x$，向 <b>下</b> 平移 4 个单位：水平渐近线 $y = -4$。',
        'Schnittpunkt mit der $y$-Achse: $f(0) = 1 - 4 = -3$.': '与 $y$ 轴的交点：$f(0) = 1 - 4 = -3$。',
        'Nullstelle: $2^x = 4 \\Rightarrow x = 2$.': '零点：$2^x = 4 \\Rightarrow x = 2$。',
        'Ein Punkt mehr: $f(3) = 8 - 4 = 4$. Streng monoton steigend.': '再取一个点：$f(3) = 8 - 4 = 4$。严格单调递增。',
        'Scheitelpunktform: Scheitel $S(1 \\mid 4)$, nach <b>unten</b> geöffnet, so breit wie die Normalparabel.': '顶点式：顶点 $S(1, 4)$，开口向 <b>下</b>，与标准抛物线一样宽。',
        'Nullstellen: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, also $x = -1$ und $x = 3$.': '零点：$(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$，所以 $x = -1$ 和 $x = 3$。',
        'Schnittpunkt mit der $y$-Achse: $f(0) = -1 + 4 = 3$, gespiegelt an $x = 1$ auch $(2 \\mid 3)$.': '与 $y$ 轴的交点：$f(0) = -1 + 4 = 3$；关于 $x = 1$ 对称的点 $(2, 3)$ 也在图象上。',
        'Grundfunktion $\\tfrac1x$, um 2 nach rechts verschoben: <b>Polstelle</b> $x = 2$ mit senkrechter Asymptote.': '基本函数 $\\tfrac1x$，向右平移 2 个单位：<b>极点</b> $x = 2$，有竖直渐近线。',
        'Um 1 nach oben verschoben: waagerechte Asymptote $y = 1$.': '向上平移 1 个单位：水平渐近线 $y = 1$。',
        'Nullstelle: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.': '零点：$\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$。',
        '$y$-Achse: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; rechts der Polstelle zum Beispiel $f(3) = 2$.': '$y$ 轴：$f(0) = -\\tfrac12 + 1 = \\tfrac12$；在极点右边，例如 $f(3) = 2$。',
        'Grundfunktion $\\log_2 x$, um 1 nach <b>links</b> verschoben: Definitionsbereich $x > -1$, senkrechte Asymptote $x = -1$.': '基本函数 $\\log_2 x$，向 <b>左</b> 平移 1 个单位：定义域 $x > -1$，竖直渐近线 $x = -1$。',
        'Nullstelle: $x + 1 = 1 \\Rightarrow x = 0$. Sie ist zugleich der Schnittpunkt mit der $y$-Achse.': '零点：$x + 1 = 1 \\Rightarrow x = 0$。它同时也是与 $y$ 轴的交点。',
        'Weitere Punkte an Zweierpotenzen: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.': '在 2 的幂附近的更多点：$f(1) = 1$，$f(3) = 2$，$f(7) = 3$。',
        'Mittellinie $y = 1$, Amplitude 2: Die Werte liegen zwischen $-1$ und $3$.': '中线 $y = 1$，振幅 2：函数值在 $-1$ 和 $3$ 之间。',
        'Periode $2\\pi$ wie beim Sinus. Hochpunkt bei $\\tfrac{\\pi}{2}$, Tiefpunkt bei $\\tfrac{3\\pi}{2}$.': '周期与正弦函数一样为 $2\\pi$。极大值点在 $\\tfrac{\\pi}{2}$ 处，极小值点在 $\\tfrac{3\\pi}{2}$ 处。',
        'Auf der Mittellinie bei $0$, $\\pi$ und $2\\pi$.': '在 $0$、$\\pi$ 和 $2\\pi$ 处位于中线上。',
        'Ausklammern: $x(x^2 - 4) = x(x - 2)(x + 2)$, Nullstellen $-2$, $0$ und $2$.': '提取公因式：$x(x^2 - 4) = x(x - 2)(x + 2)$，零点为 $-2$、$0$ 和 $2$。',
        'Nur ungerade Exponenten: <b>punktsymmetrisch</b> zum Ursprung. Für große $x$ entscheidet $x^3$: rechts nach oben, links nach unten.':
        '只有奇次幂：关于原点 <b>中心对称</b>。$x$ 很大时由 $x^3$ 决定：右边向上，左边向下。',
        'Zwei Punkte: $f(1) = -3$ und, symmetrisch, $f(-1) = 3$.': '两个点：$f(1) = -3$，以及对称的 $f(-1) = 3$。',
        'Graph zeigen': '显示图象', 'Andere Funktion': '换一个函数',
        'Skizze: charakteristische Punkte und Asymptoten': '草图：特征点与渐近线',
        'Überleg zuerst selbst: Welche Grundfunktion steckt darin? Wie ist sie verschoben oder gestreckt? Dann Schritt für Schritt aufdecken.':
        '先自己想一想：里面是哪个基本函数？它是怎样平移或伸缩的？然后一步一步揭晓。',
        // wachstumsmodell, expanwendung: the time units of MODELS and APPS
        'Wochen': '周', 'Minuten': '分钟', 'Tage': '天', 'Jahre': '年',
        // book zh-20 mathegy10-zh:
        // funktionsklassen, the stepper of the pages without stochastik/lgs: the same Chinese as there
        'Beispiel': '例子', 'Nächster Schritt': '下一步',
    },
    phrase: [
        // book zh-24 pruefung-zh (Abitur: start page, abi-*):
        // wachstumsmodell
        ['rekursiv: $B_0 = ', '递推式：$B_0 = '], ['explizit: $', '通项式：$'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', '相邻两个值的 <b>商</b> 是常数：'], ['Der Bestand bleibt gleich.', '数量保持不变。'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', '<b>到上界的距离</b> 按因子 $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$ 缩小，数量越来越接近 $S$，但不会超过它。'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', '开始时数量几乎按指数增长，在 $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
        '$ 附近增长最快，然后上界使它减慢。对这种逐步计算没有简单的通项公式，只能一步一步地算，最好用电子表格。'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>注意：</b>$k$ 这么大时，数量会跳过上界并来回振荡。'],
        [' % pro Schritt (Abnahme).', '%（每步，减少）。'], [' % pro Schritt.', '%（每步）。'],
        // logfunktion
        ['streng monoton <b>steigend</b> ($a > 1$)', '严格单调 <b>递增</b>（$a > 1$）'], ['streng monoton <b>fallend</b> ($0 < a < 1$)', '严格单调 <b>递减</b>（$0 < a < 1$）'],
        ['Definitionsbereich $x > ', '定义域 $x > '], ['$ · Wertebereich: alle reellen Zahlen · ', '$ · 值域：全体实数 · '],
        ['Nullstelle: $', '零点：$'], [' · weiße Punkte: $(', ' · 白色的点：$('],
        // rechenschieber
        ['Der Anfang der oberen Skala steht über $a = ', '上尺的起点对准 $a = '], ['$, der Läufer über $b = ', '$，游标对准上尺的 $b = '],
        ['$ auf der oberen Skala. Unten liest man ab: <b>$', '$。在下尺读出：<b>$'],
        [' · Weil $a \\cdot b > 10$ ist, steht hier der <b>rechte</b> Index über $a$, man liest $\\tfrac{a \\cdot b}{10}$ ab: $a \\cdot b = ',
        ' · 因为 $a \\cdot b > 10$，这里对准 $a$ 的是 <b>右端</b> 的标记，读出的是 $\\tfrac{a \\cdot b}{10}$：$a \\cdot b = '],
        ['Längen auf der Skala sind Logarithmen: $\\log ', '尺上的长度是对数：$\\log '], ['Längen auf der Skala sind Logarithmen: $\\lg ', '尺上的长度是对数：$\\lg '],
        ['$. Aus dem Addieren der Längen wird ein Multiplizieren der Zahlen.', '$。长度相加就变成了数相乘。'],
        // verkettung (FN.dom and the notes)
        ['Unter der Wurzel darf keine negative Zahl stehen.', '根号下不能是负数。'], ['Ein Nenner darf nicht null werden.', '分母不能为零。'],
        ['Innere Funktion: $', '内层函数：$'], ['$, äußere Funktion: $', '$，外层函数：$'],
        ['$. Man setzt die innere in die äußere ein.', '$。把内层函数代入外层函数。'],
        [' Darum muss man prüfen, für welche $x$ die innere Funktion einen erlaubten Wert liefert.', ' 所以必须检查，对哪些 $x$ 内层函数给出允许的值。'],
        // funktionsklassen: two cells that start with <b>
        ['<b>Polstellen</b> mit senkrechten Asymptoten, oft eine waagerechte Asymptote', '<b>极点</b> 处有竖直渐近线，常常还有一条水平渐近线'],
        ['<b>periodisch</b>: Periode $2\\pi$ bei Sinus und Kosinus, $\\pi$ beim Tangens', '<b>周期性</b>：正弦和余弦的周期为 $2\\pi$，正切为 $\\pi$'],
        // skizze
        ['Skizziere ohne Taschenrechner:', '不用计算器画出草图：'],
        ['Jetzt die Punkte glatt verbinden und die Asymptoten beachten. So sieht der Graph aus.', '现在把这些点光滑地连起来，注意渐近线。图象就是这样的。'],
        [')$ und $(', ')$ 和 $('],
        // book zh-20 mathegy10-zh:
        // logfunktion, expanwendung: the source fragments of the two rules of zh-24 (check.mjs reads them piecewise)
        [' · Gespiegelt an $y = x$ wird daraus die Exponentialfunktion $y = ', ' · 关于 $y = x$ 作对称，就得到指数函数 $y = '],
        [' übrig', ' 剩余'],
    ],
    rule: [
        // book zh-24 pruefung-zh (Abitur: start page, abi-*):
        // wachstumsmodell: "+30 % pro Schritt." → "每步 +30%。"
        [/konstant: ([+−])(\d+(?:[.,]\d+)?) % pro Schritt( \(Abnahme\))?\./g, (m, s, n, a) => 'konstant: 每步 ' + s + n + '%' + (a ? '（减少）' : '') + '。'],
        // logfunktion: "· Gespiegelt an $y = x$ wird daraus die Exponentialfunktion $y = 2^x$."
        [/ · Gespiegelt an \$y = x\$ wird daraus die Exponentialfunktion \$y = ([^$]*)\^x\$\./g, ' · 关于 $y = x$ 作对称，就得到指数函数 $y = $1^x$。'],
        // expanwendung: the question above the solution and the unit after the result
        [/>Wann ist das Kapital auf ([\d.,]+) €\?</g, '>什么时候本金达到 $1 欧元？<'],
        [/>Wann ist der Anteil auf ([\d.,]+) %\?</g, '>什么时候比例降到 $1%？<'],
        [/>Wann sind nur noch ([\d.,]+) mg übrig\?</g, '>什么时候只剩下 $1 mg？<'],
        [/>Wann sind es ([\d.,]+)\?</g, '>什么时候达到 $1？<'],
        [/\$ (Jahre|Stunden)<\/p>/g, (m, u) => '$ ' + (u === 'Jahre' ? '年' : '小时') + '</p>'],
        // skizze: "(Funktion 1 von 6)"
        [/\(Funktion (\d+) von (\d+)\)/g, '（第 $1 个函数，共 $2 个）'],
    ]
});
