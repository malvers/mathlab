/* js/buch-zh/gy11lk.js — Chinese for the widgets of js/buch-gy11lk.js.
 * Loaded by the Chinese editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy11lk', {
    word: {
        // book zh-4 mathe12lk-zh:
        // zh0 helpers of the module (outside every widget): the examples of epsdelta, stetigkeit, linapprox, the products of
        // verflechtung ("Classic" and "Mix" stay as product names)
        'x² bei 1': 'x²，在 1 处', '(x² − 4)/(x − 2) bei 2': '(x² − 4)/(x − 2)，在 2 处', 'sin x / x bei 0': 'sin x / x，在 0 处', '√x bei 4': '√x，在 4 处',
        'Sprung bei 0': '在 0 处跳跃', 'zwei Parabel- und Geradenstücke': '抛物线段与直线段', 'Parameter $a$': '参数 $a$',
        'Gerade und Wurzel': '直线与根式', 'Lücke füllen': '填补“洞”', 'Funktionswert $b$ an der Stelle 1': '在 1 处的函数值 $b$',
        'eˣ bei 0': 'eˣ，在 0 处', 'sin x bei 0': 'sin x，在 0 处', 'ln x bei 1': 'ln x，在 1 处',
        'Kakao': '可可', 'Zucker': '糖', 'Milch': '牛奶', 'Zartbitter': '黑巧克力', 'Vollmilch': '牛奶巧克力', 'Classic': 'Classic', 'Mix': 'Mix',
        // stetigkeit (lb2-1): stetig = 连续, Sprungstelle = 跳跃间断点, hebbare Unstetigkeit = 可去间断点
        'Abschnittsweise definierte Funktion mit Übergangsstelle': '有分段点的分段函数',
        // linapprox (lb2-2): lineare Approximation = 线性近似, Ausschnitt = 窗口
        'Ausschnitt: halbe Breite $r$': '窗口：半宽 $r$',
        'Funktionsgraph und Tangente in einem Ausschnitt, der sich verkleinern lässt': '可以缩小的窗口中的函数图象和切线',
        // produktregel (lb2-4): Produktregel = 积的法则, Zuwachs = 增量, Streifen = 窄条, Ecke = 角
        'Zuwachs $h$ von $x$': '$x$ 的增量 $h$',
        'Rechteck mit den Seiten u und v und seinem Zuwachs aus zwei Streifen und einer Ecke': '边长为 u 和 v 的矩形，以及由两个窄条和一个角组成的增量',
        // randextrema (lb2-5): lokal / global = 极值 / 最值, Rand = 端点
        'Funktionsgraph mit einem Intervall, seinen lokalen und globalen Extrema': '函数图象、一个区间以及其上的极值和最值',
        'linker Rand $a$': '左端点 $a$', 'rechter Rand $b$': '右端点 $b$', 'lokales Maximum': '极大值',
        'lokales Minimum': '极小值', 'Rand': '端点', 'Art': '类型', 'Globales Maximum': '最大值', 'globales Minimum': '最小值',
        // rettung (lb2-8): Rettungsschwimmerin = 救生员, Lot = 法线, Brechungsgesetz = 折射定律（斯涅尔定律）
        'Tempo im Sand $v_1$ (m/s)': '在沙滩上的速度 $v_1$ (m/s)', 'Tempo im Wasser $v_2$ (m/s)': '在水中的速度 $v_2$ (m/s)',
        'Strand und Wasser: der Weg der Rettungsschwimmerin von A über den Punkt P an der Wasserlinie zum Schwimmer B':
            '沙滩和水：救生员从 A 经过水边的点 P 到达游泳者 B 的路线',
        'Die Zeit T in Abhängigkeit vom Punkt x, an dem sie ins Wasser geht': '时间 T 随她入水点 x 的变化',
        'Sand': '沙滩', 'Wasser': '水', 'T in s': 'T/s',
        // produktregel: class names that check.mjs takes for text (identity)
        'b-svgbox lk-prod': 'b-svgbox lk-prod', 'lk-lab lk-small': 'lk-lab lk-small',
        // book zh-5 mathe13lk-zh:
        // helpers of the module: the examples of epsdelta, stetigkeit, linapprox ("x² bei 1" = "x² 在 1 处"), the products of verflechtung
        // ("Classic" and "Mix" stay as product names)
        // verflechtung (wp2-2): the chocolate factory of the widget
        'Tafeln „Classic“ $e_1$': '“Classic”巧克力板 $e_1$', 'Boxen „Mix“ $e_2$': '“Mix”礼盒 $e_2$',
        'Gozinto-Graph: drei Rohstoffe, zwei Zwischenprodukte, zwei Endprodukte, an den Pfeilen die benötigten Mengen': '零件需求图：三种原料、两种中间产品、两种最终产品，箭头上标有所需的数量',
        // book zh-22 mathegy11lk-zh:
        'Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz': '封面图：一条带切线的曲线、一个点周围的 epsilon-delta 带状区域，以及蛛网图形式的不动点迭代',
        // epsdelta (lb1-1): Streifen = 带状区域, Behauptung = 断言
        'Streifenbreite $\\varepsilon$': '带宽 $\\varepsilon$',
        'Graph mit einem waagerechten Streifen der Breite Epsilon um den Grenzwert und einem senkrechten Streifen der Breite Delta um die Stelle': '函数图象：极限周围有一条宽为 epsilon 的水平带状区域，该点周围有一条宽为 delta 的竖直带状区域',
        // ablnachdef (lb1-2): Schrittweite = 步长, Sekante = 割线, Tangente = 切线 (the canvas label)
        'Schrittweite $h = 10^{-k}$': '步长 $h = 10^{-k}$', '$a = e$ setzen': '取 $a = e$', 'Tangente': '切线',
        'Graph von a hoch x mit Sekante durch (0|1) und Tangente': 'y = aˣ 的图象，以及过点 (0, 1) 的割线和切线',
        // drehraum (lb2): Drehachse = 旋转轴, Drehmatrix = 旋转矩阵
        'Dieses Bild braucht js/buch-vektoren.js.': '这张图需要 js/buch-vektoren.js。', 'Drehachse:': '旋转轴：', 'Drehachse': '旋转轴',
        'x-Achse': 'x 轴', 'y-Achse': 'y 轴', 'z-Achse': 'z 轴',
        'Ein Haus wird im Raum um eine Koordinatenachse gedreht': '空间中的一座房子绕一条坐标轴旋转',
        // fixpunkt (wb2): Fixpunkt = 不动点, anziehend / abstoßend = 吸引的 / 排斥的, Spinnennetz = 蛛网图
        'Nächster Schritt': '下一步', 'Zurücksetzen': '重置',
        'Funktion φ': '函数 φ', 'Fixpunktiteration: Spinnennetz zwischen dem Graphen von φ und der Geraden y = x': '不动点迭代：φ 的图象与直线 y = x 之间的蛛网图',
    },
    phrase: [
        // book zh-4 mathe12lk-zh:
        // stetigkeit ("<b>Stetig an der Stelle 1:</b>" has its rule below; the piece is for check.mjs)
        ['<b>Stetig an der Stelle ', '<b>在 '],
        [':</b> linksseitiger Grenzwert, rechtsseitiger Grenzwert und Funktionswert stimmen überein. Der Graph lässt sich ohne Absetzen zeichnen.',
            '：</b>左极限、右极限和函数值相等。画图象时不用抬笔。'],
        ['<b>Sprungstelle:</b> Die einseitigen Grenzwerte sind verschieden, der Graph springt um ', '<b>跳跃间断点：</b>左右极限不相等，图象跳跃了 '],
        ['. Stetig wird $f$ nur für $', '。只有当 $'], ['<b>Hebbare Unstetigkeit:</b> Der Grenzwert ', '<b>可去间断点：</b>极限 '],
        [' existiert, aber der Funktionswert ist ', ' 存在，但函数值是 '], ['. Mit $b = ', '。取 $b = '], ['$ wird die Lücke geschlossen.', '$，“洞”就被填上了。'],
        // linapprox ("Tangente in $x_0 = …$:" and "weicht … ab, das sind … pro Einheit von $h$" have their rules below)
        ['$, also $f(x_0 + h)', '$，所以 $f(x_0 + h)'], ['$, Tangente in $x_0 = ', '$，切线：$x_0 = '],
        ['$) weicht die Tangente höchstens um ', '$），切线的偏差至多为 '], [' ab, das sind ', '，即 '], ['Am Rand des Ausschnitts ($h = \\pm', '在窗口的边缘（$h = \\pm'],
        [' pro Einheit von $h$. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            '。缩小 $r$：误差比 $h$ 缩小得更快，在很小的范围内，曲线看起来就像它的切线。'],
        ['. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            '。缩小 $r$：误差比 $h$ 缩小得更快，在很小的范围内，曲线看起来就像它的切线。'],
        // produktregel (the number rule of js/buch-zh.js has already written 1{,}5 as 1.5)
        ['$ bei $x = 1.5$. Wächst $x$ um $h$, wächst die Fläche $u \\cdot v$ um zwei Streifen und eine Ecke:',
            '$，在 $x = 1.5$ 处。当 $x$ 增加 $h$ 时，面积 $u \\cdot v$ 增加两个窄条和一个角：'],
        ['Für $h \\to 0$ geht die Ecke $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ gegen $0 \\cdot v\'$, übrig bleibt $u\\,v\' + u\'\\,v = ',
            '当 $h \\to 0$ 时，角 $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ 趋近于 $0 \\cdot v\'$，剩下 $u\\,v\' + u\'\\,v = '],
        ['$: die <b>Produktregel</b>.', '$：这就是<b>积的法则</b>。'],
        // randextrema
        ['$ auf $[', '$，区间 $['],
        [']$. Kandidaten: die Stellen mit $f\'(x) = 0$ und Vorzeichenwechsel im Inneren, dazu die beiden Ränder.',
            ']$。候选点：区间内部满足 $f\'(x) = 0$ 且变号的点，再加上两个端点。'],
        [' auf dem Intervall. ', '（在该区间上）。'],
        ['Ein globales Extremum liegt am <b>Rand</b>: Dort ist $f\'$ nicht null.', '有一个最值在<b>端点</b>处取得：那里 $f\'$ 不为零。'],
        ['Hier liegen beide globalen Extrema im Inneren.', '这里最大值和最小值都在区间内部取得。'],
        // rettung
        ['Bei $x = ', '当 $x = '], ['$ m braucht sie ', '$ m 时，她需要 '], [' s, am schnellsten ist sie bei <b>$x \\approx ', ' s；在 <b>$x \\approx '],
        ['$ m</b> mit ', '$ m</b> 时最快，用时 '], [' s (grün).', ' s（绿色）。'],
        ['Winkel zum Lot: im Sand $\\alpha = ', '与法线的夹角：在沙滩上 $\\alpha = '], ['$, im Wasser $\\beta = ', '$，在水中 $\\beta = '],
        ['$. Im Optimum ist $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: ', '$。在最优点处 $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$：'],
        ['$, das Brechungsgesetz.', '$，这就是折射定律（斯涅尔定律）。'],
        // book zh-5 mathe13lk-zh:
        // verflechtung (wp2-2)
        ['In einem Schritt: $C = A \\cdot B = ', '一步算出：$C = A \\cdot B = '], ['$ gibt den Rohstoffbedarf je Endprodukt an, und $C \\cdot \\vec{e} = ', '$ 给出每种最终产品的原料需求量，而 $C \\cdot \\vec{e} = '],
        ['Zwischenprodukte: $\\vec{z} = B \\cdot \\vec{e} = ', '中间产品：$\\vec{z} = B \\cdot \\vec{e} = '], ['Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', '原料：$\\vec{r} = A \\cdot \\vec{z} = '],
        // book zh-22 mathegy11lk-zh:
        // titelbildgy11lk: the aria-label inside the picture's string (check.mjs reads it as a piece)
        ['Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz', '封面图：一条带切线的曲线、一个点周围的 epsilon-delta 带状区域，以及蛛网图形式的不动点迭代'],
        // epsdelta ("Orange: alle $y$ mit …" and "Blau: Für alle $x \neq …$ mit …" have their rules below)
        // (the piece "Blau: Für alle $x \neq " is for check.mjs; in the page the rule below has already turned the sentence)
        ['Blau: Für alle $x \\neq ', '蓝色：对所有 $x \\neq '],
        ['$, Behauptung: $', '$，断言：$'], [' (exakt: $', '（精确值：$'],
        ['\\text{ rechts, } ', '\\text{（右侧），} '], ['\\text{ links, also } ', '\\text{（左侧），所以 } '],
        ['. Mach $\\varepsilon$ kleiner: Es gibt immer noch ein $\\delta > 0$. Genau das heißt „Grenzwert“.', '。缩小 $\\varepsilon$：仍然存在一个 $\\delta > 0$。这正是“极限”的含义。'],
        ['$). Mach $\\varepsilon$ kleiner: Es gibt immer noch ein $\\delta > 0$. Genau das heißt „Grenzwert“.', '$）。缩小 $\\varepsilon$：仍然存在一个 $\\delta > 0$。这正是“极限”的含义。'],
        ['Kein $\\delta$ passt:', '没有合适的 $\\delta$：'],
        ['So nah man der 0 von links auch kommt, dort ist $f(x) = -1$, also mindestens 2 vom behaupteten Grenzwert entfernt. Für $\\varepsilon < 2$ scheitert jede Wahl. Die Funktion hat bei 0 keinen Grenzwert, nur einseitige.',
            '无论从左边多么接近 0，那里都有 $f(x) = -1$，与所断言的极限至少相差 2。当 $\\varepsilon < 2$ 时，任何选择都不行。这个函数在 0 处没有极限，只有单侧极限。'],
        // ablnachdef ("Für $a = 2$ geht der Quotient gegen …" has its rule below)
        // (the two pieces are for check.mjs; in the page the rule below has already turned the sentence)
        ['Für $a = ', '当 $a = '], ['$ geht der Quotient gegen $\\ln a \\approx ', '$ 时，这个商趋于 $\\ln a \\approx '],
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0, 1)$.', '：只需知道当 $h \\to 0$ 时 $\\dfrac{a^h - 1}{h}$ 的极限，即在 $(0, 1)$ 处的斜率。'],
        ['$, also $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. ', '$，所以 $\\left(a^x\\right)\' = \\ln a \\cdot a^x$。'],
        ['Für $a = e$ ist der Grenzwert genau 1: $\\left(e^x\\right)\' = e^x$.', '当 $a = e$ 时，极限恰好是 1：$\\left(e^x\\right)\' = e^x$。'],
        ['Bei welcher Basis ist der Grenzwert genau 1?', '底数取多少时，极限恰好是 1？'],
        // drehraum ("Drehung um die z-Achse um 90°:" has its rule below)
        // (the two pieces are for check.mjs; in the page the rule below has already turned the heading)
        ['Drehung um die ', '绕 '], ['-Achse um ', ' 轴旋转 '],
        ['$. Die Koordinate längs der Drehachse bleibt gleich, ', '$。沿旋转轴方向的坐标保持不变，'], ['die beiden anderen werden wie in der Ebene gedreht.', '另外两个坐标像在平面中一样旋转。'],
        // fixpunkt
        ['10 Schritte', '10 步'],
        ['Hier ist $\\varphi\'(x^*) = 0$: Die Folge konvergiert extrem schnell, die Zahl der richtigen Stellen verdoppelt sich etwa bei jedem Schritt (das ist das Newton-Verfahren für $x^2 - 2 = 0$).',
            '这里 $\\varphi\'(x^*) = 0$：数列收敛得极快，正确的位数大约每一步翻一番（这就是求解 $x^2 - 2 = 0$ 的牛顿法）。'],
        ['Wegen $|\\varphi\'(x^*)| < 1$ ist der Fixpunkt <b>anziehend</b>: Nahe bei $x^*$ schrumpft der Fehler bei jedem Schritt etwa um diesen Faktor.',
            '由于 $|\\varphi\'(x^*)| < 1$，这个不动点是<b>吸引的</b>：在 $x^*$ 附近，误差每一步大约按这个因子缩小。'],
        [' Weil $\\varphi\' < 0$ ist, springt die Folge um den Fixpunkt herum (Spirale).', '由于 $\\varphi\' < 0$，数列在不动点两侧来回跳动（螺旋形）。'],
        [' Weil $\\varphi\' > 0$ ist, nähert sie sich von einer Seite (Treppe).', '由于 $\\varphi\' > 0$，数列从一侧逼近不动点（阶梯形）。'],
        ['Hier ist $|\\varphi\'(x^*)| = 1$: Der Satz sagt nichts. Bei $\\varphi(x) = \\tfrac2x$ springt die Folge ewig zwischen zwei Werten hin und her, ein Zyklus.',
            '这里 $|\\varphi\'(x^*)| = 1$：定理对此不作判断。对于 $\\varphi(x) = \\tfrac2x$，数列永远在两个值之间来回跳动，形成一个循环。'],
        ['Wegen $|\\varphi\'(x^*)| > 1$ ist der Fixpunkt <b>abstoßend</b>: Selbst ganz nahe bei $x^*$ wächst der Fehler, die Folge läuft weg.',
            '由于 $|\\varphi\'(x^*)| > 1$，这个不动点是<b>排斥的</b>：即使非常接近 $x^*$，误差也会增大，数列会远离它。'],
        ['$ mit $\\varphi(x) = ', '$，其中 $\\varphi(x) = '], ['$, Fixpunkt $x^* \\approx ', '$，不动点 $x^* \\approx '], ['$ (grün), $|\\varphi\'(x^*)| \\approx ', '$（绿色），$|\\varphi\'(x^*)| \\approx '],
        ['\\text{sehr groß}', '\\text{很大}'],
    ],
    rule: [
        // book zh-4 mathe12lk-zh:
        // stetigkeit: "<b>Stetig an der Stelle 1:</b>" → "<b>在 1 处连续：</b>" (the colon comes with the phrase above)
        [/<b>Stetig an der Stelle ([^:<]+):/g, '<b>在 $1 处连续:'],
        // stetigkeit: ". Stetig wird $f$ nur für $b = 2$." → "。只有当 $b = 2$ 时 $f$ 才连续。"
        [/\. Stetig wird \$f\$ nur für \$([^$]+)\$\./g, '。只有当 $$$1$ 时 $f$ 才连续。'],
        // linapprox: "$f(x) = x^2$, Tangente in $x_0 = 1$: $t(x) = …$" → "…，在 $x_0 = 1$ 处的切线：$t(x) = …$"
        [/, Tangente in \$x_0 = ([^$]+)\$: \$/g, '，在 $x_0 = $1$ 处的切线：$'],
        // linapprox: "… höchstens um 0.0123 ab, das sind 0.0246 pro Einheit von $h$" → "…）切线的偏差至多为 0.0123，即每单位 h 0.0246"
        [/\) weicht die Tangente höchstens um ([^ <]+) ab, das sind ([^ <]+) pro Einheit von \$h\$/g, (m, e, q) => '），切线的偏差至多为 ' + e + '，即 $h$ 每单位 ' + q],
        // randextrema: the German interval with a thin space and a space after the semicolon → [0, 6], [0.5, 6]
        [/\[([-−]?\d+(?:\.\d+)?);\\, ([-−]?\d+(?:\.\d+)?)\]/g, '[$1, $2]'],
        // randextrema: "Globales Maximum 18, globales Minimum −2" with a full-width comma between the two parts
        [/(<\/span> [^<,]*), (<span style="color:rgb\(160,200,90\)">)/g, '$1，$2'],
        // rettung: the full stop after the formula of T(x)
        [/(\$T\(x\) = \\dfrac\{\\sqrt\{30\^2 \+ x\^2\}\}[^$]*)\$\. /g, '$1$。'],
        // linapprox: the full stop after "$f(x_0 + h) \approx f(x_0) + f'(x_0) \cdot h$."
        [/(f'\(x_0\) \\cdot h)\$\.<\/p>/g, '$1$。</p>'],
        // book zh-5 mathe13lk-zh:
        // verflechtung (wp2-2): the order sentence in Chinese word order
        [/Für ([\d.,  ]+) Tafeln und ([\d.,  ]+) Boxen braucht man <b>([\d.,  ]+) ME Kakao, ([\d.,  ]+) ME Zucker und ([\d.,  ]+) ME Milch<\/b>\./g, '生产 $1 块巧克力板和 $2 个礼盒，需要 <b>$3 ME 可可、$4 ME 糖和 $5 ME 牛奶</b>。'],
        // verflechtung: full-width punctuation between the formulas and the next Chinese sentence
        [/\$, Rohstoffe: \$/g, '$$，Rohstoffe: $$'], [/\$\. (?=生产 )/g, '$$。'],
        // book zh-22 mathegy11lk-zh:
        // epsdelta: "Orange: alle $y$ mit $|y - 1| < \varepsilon = 0.5$." → "橙色：满足 $|y - 1| < … $ 的所有 $y$。"
        [/\. Orange: alle \$y\$ mit (\$\|y - [^$]*\$)\./g, (m, c) => '。橙色：满足 ' + c + ' 的所有 $y$。'],
        // epsdelta: "Blau: Für alle $x \neq 1$ mit $|x - 1| < \delta$ liegt $f(x)$ im orangen Streifen. Das größte passende $\delta$ ist hier etwa"
        [/Blau: Für alle (\$x \\neq [^$]*\$) mit (\$\|x - [^$]*\| < \\delta\$) liegt \$f\(x\)\$ im orangen Streifen\. Das größte passende \$\\delta\$ ist hier etwa /g,
            (m, a, b) => '蓝色：对所有满足 ' + b + ' 的 ' + a + '，$f(x)$ 都落在橙色带状区域内。这里合适的 $\\delta$ 最大约为 '],
        // ablnachdef: "Für $a = 2$ geht der Quotient gegen $\ln a \approx 0.69315$" → "当 $a = 2$ 时，这个商趋于 $\ln a \approx …$"
        [/Für (\$a = [^$]*\$) geht der Quotient gegen (\$\\ln a \\approx [^$]*)\$/g, (m, a, l) => '当 ' + a + ' 时，这个商趋于 ' + l + '$'],
        // drehraum: "Drehung um die z-Achse um 90°:" → "绕 z 轴旋转 90°："
        [/Drehung um die ([xyz])-Achse um (\d+)°:/g, '绕 $1 轴旋转 $2°：'],
        // fixpunkt: the full stop after the first line
        [/(\|\\varphi'\(x\^\*\)\| \\approx [^$]*)\$\.<\/p>/g, '$1$。</p>'],
    ]
});
