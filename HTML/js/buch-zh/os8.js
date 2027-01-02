/* js/buch-zh/os8.js — Chinese for the widgets of js/buch-os8.js.
 * Loaded by the Chinese editions right after js/buch-os8.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line,
 * every entry ending with a comma (as js/buch-tr/os8.js). Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-zh/*.js): check.mjs wants one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grade 8: the words of 人教版 初中; the letters of the German formulas stay, as shuyu.md line 118).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('os8', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs os8/*)
        // the materials of zylinderos8 (RHO; 'Holz', 'Aluminium' as js/buch-zh/os7.js and 'Stahl' as gy7.js of zh-rest-d), the three
        // examples of tarifos8 (TARIFE: Handy = 手机, Carsharing = 共享汽车) and of zaehlenos8 (ZAEHL: Zahlenschloss = 密码锁)
        'Holz': '木头', 'Aluminium': '铝', 'Stahl': '钢',
        'Handy': '手机', 'Minuten': '分钟', '€ pro Minute': '欧元/分钟', 'Strom': '电费', 'kWh im Jahr': '每年用电 kWh',
        '€ pro kWh': '欧元/kWh', 'Carsharing': '共享汽车', 'Kilometer': '千米', '€ pro km': '欧元/km',
        'Zahlenschloss': '密码锁', '1. Ring': '第 1 个转轮', '2. Ring': '第 2 个转轮', '3. Ring': '第 3 个转轮', 'Kombinationen': '种组合',
        'Menü': '套餐', 'Vorspeise': '前菜', 'Hauptgericht': '主菜', 'Nachtisch': '甜点', 'Menüs': '种套餐',
        'Outfit': '搭配', 'T-Shirt': 'T 恤', 'Hose': '裤子', 'Schuhe': '鞋', 'Outfits': '种搭配',
        // book zh-17 mathe8-zh:
        // termwertos8 (Term = 式子 as js/buch-zh/gy8.js, Termwert = 式子的值, gleichwertig = 等价; the sentences with "Für $x = …$" are rules below)
        'Termpaar': '式子对', 'Einsetzen: $x$': '代入：$x$',
        // flaecheos8 ('Term' as gy8.js, 'Darstellung' as stochastik.js, 'Faktor $a$' as funktionen.js, 'Länge $b$' as gleichungen.js: modules this page does not load)
        'Term': '式子', 'Darstellung': '显示方式', 'mit Zahlen': '用数', 'mit x': '用 x',
        'Faktor $a$': '系数 $a$', 'Länge $b$': '长度 $b$', 'Länge $c$': '长度 $c$',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b plus c)': '高为 a 的长方形，分成两部分：a 乘（b 加 c）',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b minus c)': '高为 a 的长方形，分成两部分：a 乘（b 减 c）',
        // linearos8 (Steigung = 斜率 m, y-Achsenabschnitt = y 轴上的截距 n, as mathegy8-zh; the canvas label "m = 2" stays)
        'Steigung $m$': '斜率 $m$', 'y-Achsenabschnitt $n$': 'y 轴上的截距 $n$',
        'Graph einer proportionalen Funktion mit Steigungsdreieck': '带斜率三角形的正比例函数的图象',
        'Graph einer linearen Funktion mit Steigungsdreieck': '带斜率三角形的一次函数的图象',
        'Der Graph ist eine Gerade durch den Ursprung $(0 \\mid 0)$.': '图象是一条经过原点 $(0, 0)$ 的直线。',
        'Der Graph ist eine Gerade durch den Ursprung $(0, 0)$.': '图象是一条经过原点 $(0, 0)$ 的直线。',
        // lgsgrafos8 ('Nächster Schritt' as lgs.js, 'Alle Schritte' as gy8.js, 'Von vorn' as bgy13lk.js, 'Beispiel' as gy11lk-stoch.js,
        // 'Beispiel 3' as gy12lk.js: the same Chinese, modules this page does not load)
        'Gleichungssystem': '方程组', 'Nächster Schritt': '下一步', 'Alle Schritte': '全部步骤', 'Von vorn': '从头开始',
        'Beispiel': '例子', 'Beispiel 1': '例 1', 'Beispiel 2': '例 2', 'Beispiel 3': '例 3', 'Beispiel 4': '例 4', 'Beispiel 5': '例 5',
        'Zwei Geraden eines Gleichungssystems im Koordinatensystem': '坐标系中一个方程组的两条直线',
        'Unendlich viele Lösungen.': '有无数个解。',
        'Keine Lösung: $L = \\{\\,\\}$': '无解：解集为 $\\varnothing$',
        // tarifos8 (Tarif = 套餐, Grundgebühr = 基本费; the three examples are zh0 words)
        'Tarif A: Grundgebühr': '套餐 A：基本费', 'Tarif B: Grundgebühr': '套餐 B：基本费',
        'Tarif A: € pro Minute': '套餐 A：欧元/分钟', 'Tarif B: € pro Minute': '套餐 B：欧元/分钟',
        'Tarif A: € pro kWh': '套餐 A：欧元/kWh', 'Tarif B: € pro kWh': '套餐 B：欧元/kWh',
        'Tarif A: € pro km': '套餐 A：欧元/km', 'Tarif B: € pro km': '套餐 B：欧元/km',
        'Kosten der Tarife A und B in Abhängigkeit vom Verbrauch': '套餐 A 和 B 的费用随用量的变化',
        // kreisflaecheos8 (the circumference u stays, as the pages; the picture's label "u : 2 = π · r" as a word)
        'Anzahl der Stücke $n$': '份数 $n$', 'u : 2 = π · r': 'u ÷ 2 = π · r',
        // rosetteos8 (Rosette = 花瓣图案, Blatt = 花瓣)
        'Hilfslinien ein/aus': '辅助线 开/关', 'Zweiter Ring ein/aus': '第二圈 开/关', 'Anzahl der Blätter $n$': '花瓣数 $n$',
        'Bei 6 Blättern passt alles genau: Der Radius lässt sich sechsmal auf der Kreislinie abtragen. Jeder Bogen um einen der Punkte geht durch den Mittelpunkt und die beiden Nachbarpunkte. Die Blätter berühren sich gerade.':
            '6 片花瓣时一切正好吻合：半径正好可以在圆上截取六次。以其中一个点为圆心的每条弧都经过圆心和两个相邻的点。花瓣恰好相接。',
        // zylinderos8 (Kreiszylinder = 圆柱, Hohlzylinder = 空心圆柱, Mantel = 侧面; the letters A_G, A_M, O, u, ϱ stay; 'Körper' as vektoren.js,
        // 'Schrägbild', 'Netz' as the gy5/gy6/gy7 modules of the other zh branches, 'Radius $r$' as trigonometrie.js, 'Höhe $h$' as vektoren.js,
        // 'Größe' as gy5.js of zh-rest-b, 'Volumen' as gy5.js of zh-rest-b)
        'Kreiszylinder': '圆柱', 'Hohlzylinder': '空心圆柱', 'Körper': '几何体', 'Schrägbild': '直观图', 'Netz': '展开图',
        'Material': '材料', 'Radius $r$': '半径 $r$', 'Innenradius $r_i$': '内半径 $r_i$', 'Höhe $h$': '高 $h$',
        'Mantel': '侧面', 'u = 2πr': 'u = 2πr', 'Größe': '量', 'Formel und Wert': '公式和数值',
        'Grundfläche (Kreisring)': '底面积（圆环）', 'Außenmantel': '外侧面', 'Innenmantel': '内侧面',
        'Grundfläche': '底面积', 'Oberfläche': '表面积', 'Volumen': '体积',
        'Der Mantel ist ein Rechteck: so breit wie der Umfang des Grundkreises, so hoch wie der Zylinder.':
            '侧面是一个长方形：它的长等于底面圆的周长，宽等于圆柱的高。',
        'Im Schrägbild wird der Grundkreis zur flachen Ellipse. Verdeckte Linien sind gestrichelt.':
            '在直观图中，底面圆变成一个扁平的椭圆。看不见的线画成虚线。',
        // zaehlenos8 (Zählprinzip = 乘法原理 as mathegy8-zh, Anordnung = 排列, Möglichkeit = 种可能; 'Art' as gy11lk.js; the examples are zh0 words)
        'Anordnungen': '排列', 'Zählprinzip': '乘法原理', 'Art': '类型', 'Anzahl der Personen $n$': '人数 $n$',
        '1. Ring: Möglichkeiten': '第 1 个转轮：可能数', '2. Ring: Möglichkeiten': '第 2 个转轮：可能数', '3. Ring: Möglichkeiten': '第 3 个转轮：可能数',
        'Vorspeise: Möglichkeiten': '前菜：可能数', 'Hauptgericht: Möglichkeiten': '主菜：可能数', 'Nachtisch: Möglichkeiten': '甜点：可能数',
        'T-Shirt: Möglichkeiten': 'T 恤：可能数', 'Hose: Möglichkeiten': '裤子：可能数', 'Schuhe: Möglichkeiten': '鞋：可能数',
        'Das sind zu viele, um sie alle aufzuschreiben. Bei 4 Personen sind es noch 24.': '这太多了，没法全部写出来。4 个人时还只有 24 种。',
        // stromos8 (Abschlag = 每月预付款, Nachzahlung = 补缴, Guthaben = 退款, Grundpreis = 基本费, Arbeitspreis = 电量电价)
        'Verbrauch im Jahr': '每年用电量', 'Arbeitspreis in ct/kWh': '电量电价（欧分/kWh）', 'Grundpreis im Monat': '每月基本费',
        'Abschlag im Monat': '每月预付款', 'Kosten': '费用', 'gezahlt': '已付',
        'Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge': '条形图：由电量电价和基本费构成的全年费用与已付的预付款对比',
        'Arbeitspreis': '电量电价', 'Grundpreis': '基本费', 'Jahreskosten': '全年费用', 'Abschläge': '预付款',
        'Kosten und Abschläge sind genau gleich.': '费用和预付款正好相等。',
        // raumos8 (Verschnitt = 损耗; 'Länge $a$' as gleichungen.js, 'Breite $b$' as gy7.js of zh-rest-d: modules this page does not load)
        'Länge $a$': '长度 $a$', 'Breite $b$': '宽 $b$', 'Raumhöhe $h$': '房间高度 $h$', 'Türen': '门', 'Fenster': '窗',
        'Verschnitt beim Boden': '地板的损耗',
        'Grundriss eines Zimmers und seine vier Wände nebeneinander, mit Türen und Fenstern': '一个房间的平面图，以及并排展开的四面墙，带门和窗',
        'Bodenfläche': '地面面积', 'Wandfläche': '墙面面积', 'Farbe (2 Anstriche)': '涂料（刷 2 遍）', 'Material zusammen': '材料合计',
        'Luftraum des Zimmers': '房间的空间体积',
        // fahrrados8 (Kettenblatt = 牙盘, Ritzel = 飞轮, Trittfrequenz = 踏频, Übersetzung = 传动比, Kurbelumdrehung = 曲柄转一圈,
        // Zoll = 英寸; u stays; 'Geschwindigkeit' as gy7.js of zh-rest-d)
        'Reifengröße': '轮胎尺寸', 'Kettenblatt vorn (Zähne)': '前牙盘（齿数）', 'Ritzel hinten (Zähne)': '后飞轮（齿数）',
        'Trittfrequenz (pro Minute)': '踏频（每分钟）', 'Übersetzung': '传动比', 'Radumfang': '车轮周长',
        'Weg pro Kurbelumdrehung': '曲柄每转一圈的路程', 'Geschwindigkeit': '速度', 'Kurbelumdrehungen pro km': '每千米曲柄转数',
        'Vereinfacht ist hier der Raddurchmesser die Zollangabe mal $2.54\\,\\text{cm}$. Großes Kettenblatt und kleines Ritzel: schnell, aber schwer zu treten.':
            '这里简化地把车轮直径取为英寸数乘 $2.54\\,\\text{cm}$。大牙盘配小飞轮：骑得快，但踩起来费力。',
        // reifenos8
        'Reifen': '轮胎', 'Reifenbreite': '轮胎宽度', 'Raddurchmesser': '车轮直径', 'in Zoll': '英寸', 'Umdrehungen pro km': '每千米转数',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs os8/*)
        // book zh-17 mathe8-zh:
        // titelbildos8 (a phrase: the label sits inside the svg tag)
        ['Titelbild: zwei sich schneidende Geraden, ein Kreiszylinder im Schrägbild, eine zentrische Streckung, ein Baumdiagramm und ein Kettenblatt',
            '封面图：两条相交的直线，一个圆柱的直观图，一个位似变换，一个树状图和一个牙盘'],
        // termwertos8
        ['In allen Zeilen derselbe Wert. Die Tabelle beweist es nicht, aber eine Umformung zeigt: Die Terme sind <b>gleichwertig</b>.',
            '每一行的值都相同。表格并不能证明这一点，但变形可以说明：这两个式子<b>等价</b>。'],
        // check helpers: the source pieces of the termwertos8 sentences the rules below translate whole
        ['$ sind die Werte verschieden: Die Terme sind <b>nicht gleichwertig</b>.', '$ 时两个值不同：这两个式子<b>不等价</b>。'],
        [' Dass sie in ', '在 '], [' Zeile', ' 行'], [' Zeilen', ' 行'], [' übereinstimmen, reicht nicht.', '中相同还不够。'],
        // flaecheos8 (the aria label is built inside the svg string: phrases; 'Probe mit $x = ' a check helper of the rule below)
        ['Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b plus c)', '高为 a 的长方形，分成两部分：a 乘（b 加 c）'],
        ['Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b minus c)', '高为 a 的长方形，分成两部分：a 乘（b 减 c）'],
        ['aria-label="Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal ', 'aria-label="高为 a 的长方形，分成两部分：a 乘'], ['Probe mit $x = ', '用 $x = '],
        ['Ausmultiplizieren: ', '去括号：'], ['Ausklammern, von rechts nach links gelesen: $', '提取公因式，从右往左读：$'],
        ['Vom ganzen Rechteck $a \\cdot b$ wird der schraffierte Streifen $a \\cdot c$ abgezogen.', '从整个长方形 $a \\cdot b$ 中减去画了阴影的长条 $a \\cdot c$。'],
        ['Das ganze Rechteck ist so groß wie seine beiden Teile zusammen.', '整个长方形的大小等于它两部分的和。'],
        [' Jeder Summand in der Klammer wird mit dem Faktor $a$ multipliziert.', '括号里的每一项都乘因数 $a$。'],
        // linearos8
        ['Der Graph verläuft <b>waagerecht</b>.', '图象是<b>水平的</b>。'],
        // check helpers: the source pieces of the trend sentences the rules below translate whole
        ['Der Graph <b>steigt</b>: Geht man 1 nach rechts, geht es ', '图象<b>上升</b>：向右走 1，就向上走 '], [' nach oben.', '。'],
        ['Der Graph <b>fällt</b>: Geht man 1 nach rechts, geht es ', '图象<b>下降</b>：向右走 1，就向下走 '], [' nach unten.', '。'],
        ['Jede Stelle ist eine Nullstelle.', '每个 $x$ 都是零点。'], ['Es gibt keine Nullstelle.', '没有零点。'],
        ['Nullstelle (türkis): $0 = ', '零点（青绿色）：$0 = '], ['$, also $x_0 = ', '$，所以 $x_0 = '],
        ['Schnittpunkt mit der y-Achse (weiß): $', '与 y 轴的交点（白色）：$'],
        // lgsgrafos8 (after the point rule of js/buch-zh.js the point is (0, n) already; the intersection S stays)
        ['<b>Schritt 1:</b> Beide Gleichungen nach $y$ umstellen: $y = ', '<b>第 1 步：</b>由两个方程分别解出 $y$：$y = '],
        ['$ und $y = ', '$ 和 $y = '],
        ['<b>Schritt 2:</b> Beide Geraden zeichnen: Start bei $(0, n)$, dann mit dem Steigungsdreieck weiter.',
            '<b>第 2 步：</b>画出两条直线：从 $(0, n)$ 出发，再用斜率三角形画下去。'],
        ['<b>Schritt 3:</b> Schnittpunkt ablesen: $S(', '<b>第 3 步：</b>读出交点：$S('], ['$. Probe: $', '$。检验：$'],
        ['<b>Schritt 3:</b> Beide Gleichungen beschreiben <b>dieselbe Gerade</b>. Jeder Punkt auf ihr erfüllt beide Gleichungen.',
            '<b>第 3 步：</b>两个方程表示的是<b>同一条直线</b>。它上面的每个点都满足两个方程。'],
        ['<b>Schritt 3:</b> Gleiche Steigung, verschiedene y-Achsenabschnitte: Die Geraden sind <b>parallel</b> und schneiden sich nie.',
            '<b>第 3 步：</b>斜率相同，y 轴上的截距不同：两条直线<b>平行</b>，永远不相交。'],
        // tarifos8
        ['Tarif A: $y = ', '套餐 A：$y = '], ['Tarif B: $y = ', '套餐 B：$y = '],
        ['($x$ in Minuten, $y$ in €)', '（$x$ 的单位是分钟，$y$ 的单位是欧元）'], ['($x$ in kWh im Jahr, $y$ in €)', '（$x$ 是每年的用电量 kWh，$y$ 的单位是欧元）'],
        ['($x$ in Kilometer, $y$ in €)', '（$x$ 的单位是千米，$y$ 的单位是欧元）'],
        ['Beide Tarife kosten gleich viel pro Einheit, die Geraden sind parallel. ', '两种套餐每单位的价钱相同，两条直线平行。'],
        ['Die Tarife sind gleich teuer.', '两种套餐一样贵。'],
        ['Gleichsetzen: $', '令两式相等：$'], ['$ ergibt $x \\approx ', '$，得 $x \\approx '],
        // tarifos8: check helpers for the pieces of the sentences the rules below translate whole
        ['Tarif A: ', '套餐 A：'], ['Tarif B: ', '套餐 B：'], ['Tarif ', '套餐 '], [' ist immer günstiger.', ' 总是更便宜。'],
        ['$. Dann kosten beide etwa $', '$。这时两者都约为 $'], ['Bis etwa ', '大约 '], [' ist Tarif ', ' 以内套餐 '],
        [' günstiger, darüber Tarif ', ' 更便宜，超过以后套餐 '],
        ['Die Geraden schneiden sich nicht bei positivem Verbrauch: Tarif ', '用量为正时两条直线不相交：套餐 '],
        // kreisflaecheos8
        ['\\%$ von $r$), ', '\\%$），'],
        ['seine Länge ist der halbe Umfang $\\dfrac{u}{2} = \\pi \\cdot r$. Je mehr Stücke, desto genauer stimmt es:',
            '它的长是周长的一半 $\\dfrac{u}{2} = \\pi \\cdot r$。份数越多，就越精确：'],
        // rosetteos8
        ['Jedes Blatt besteht aus zwei Kreisbögen mit dem Radius $r$ vom Mittelpunkt zu einem Punkt auf der Kreislinie. ',
            '每片花瓣由两条半径为 $r$ 的圆弧组成，从圆心连到圆上的一个点。'],
        ['Weil jedes Blatt $60^\\circ$ breit ist, bleiben bei weniger als 6 Blättern Lücken.', '因为每片花瓣宽 $60^\\circ$，少于 6 片时会留下空隙。'],
        ['Weil jedes Blatt $60^\\circ$ breit ist, überlappen sich die Blätter bei mehr als 6.', '因为每片花瓣宽 $60^\\circ$，多于 6 片时花瓣会互相重叠。'],
        // rosetteos8 and kreisflaecheos8: check helpers for the pieces of the label and the sentence the rules below translate whole
        ['aria-label="Rosette mit ', 'aria-label="用圆规画出的 '], [' Blättern, mit dem Zirkel konstruiert"', ' 片花瓣的图案"'],
        ['Die Punkte teilen den Kreis in ', '这些点把圆分成 '], [' gleiche Teile von je $', ' 等份，每份 $'],
        ['aria-label="Ein Kreis in ', 'aria-label="一个圆被切成 '], [' Stücke geschnitten und die Stücke abwechselnd nebeneinandergelegt"', ' 份，各份交错地并排摆放"'],
        [' Stücke bilden fast ein Rechteck. Seine Höhe ist fast der Radius $r$ (hier $', ' 份几乎拼成一个长方形。它的宽几乎等于半径 $r$（这里是 $r$ 的 $'],
        // zylinderos8: the mass row
        ['Masse (Holz, $', '质量（木头，$'], ['Masse (Aluminium, $', '质量（铝，$'], ['Masse (Stahl, $', '质量（钢，$'],
        // zylinderos8: check helpers for the pieces of the picture's label (a rule below) and of the mass row
        [' mit dem Radius ', ' 半径为 '], [' cm und der Höhe ', ' cm、高为 '], ['Masse (', '质量（'],
        // zaehlenos8
        ['Die Wahrscheinlichkeit, dass eine zufällige Sitzordnung genau die alphabetische ist: $', '随机排出的座位顺序正好是按字母顺序的概率：$'],
        ['Vorspeise: ', '前菜：'], ['Hauptgericht: ', '主菜：'], ['Nachtisch: ', '甜点：'], ['T-Shirt: ', 'T 恤：'], ['Hose: ', '裤子：'], ['Schuhe: ', '鞋：'],
        ['$ Kombinationen', '$ 种组合'], ['$ Menüs', '$ 种套餐'], ['$ Outfits', '$ 种搭配'],
        // zaehlenos8: check helpers for the pieces of the slider label and of the sentence the rule below translates whole
        [': Möglichkeiten', '：可能数'], [' Personen auf ', ' 个人坐 '], [' Plätzen: Für den ersten Platz gibt es ', ' 个座位：第一个座位有 '],
        [' Möglichkeiten, für den zweiten noch ', ' 种可能，第二个座位还有 '], [', und so weiter bis zum letzten Platz.', ' 种，依此类推，直到最后一个座位。'],
        ['Für jede Wahl im ersten Schritt gibt es alle Möglichkeiten des zweiten, für jede dieser Kombinationen alle des dritten: Die Anzahlen werden multipliziert.',
            '第一步的每一种选法，都可以配第二步的所有可能；这些组合中的每一种，又都可以配第三步的所有可能：把各步的可能数相乘。'],
        [' Wer die Kombination rät, trifft beim ersten Versuch mit der Wahrscheinlichkeit $', '猜密码的人第一次就猜中的概率为 $'],
        // stromos8 (the amounts are TeX money)
        ['<b>Nachzahlung</b>: $', '<b>补缴</b>：$'], ['$. Die Abschläge waren zu niedrig.', '$。预付款太少了。'],
        ['<b>Guthaben</b>: $', '<b>退款</b>：$'], ['$ werden zurückgezahlt.', '$ 将退还。'],
        [' Ein passender neuer Abschlag wäre etwa $', '合适的新预付款大约是每月 $'], ['\\,\\text{€}$ im Monat.', '\\,\\text{€}$。'],
        // stromos8: the label inside the svg tag (a phrase, the word above covers a bare label)
        ['Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge', '条形图：由电量电价和基本费构成的全年费用与已付的预付款对比'],
        // raumos8: check helpers for the pieces of the label, the table and the note the rules below translate whole
        ['Wände abgewickelt: ', '展开的墙面：'],
        ['aria-label="Grundriss eines Zimmers und seine vier Wände nebeneinander, mit Türen und Fenstern"', 'aria-label="一个房间的平面图，以及并排展开的四面墙，带门和窗"'],
        [' % Verschnitt', '% 损耗'], [' Pakete zu $', ' 包，每包 $'], [' Eimer', ' 桶'], ['Annahmen: Laminat im Paket zu ', '假设：复合地板每包 '],
        // reifenos8
        ['Aufschrift auf dem Reifen: ', '轮胎上的标记：'], [' (Breite in mm, dann Felgendurchmesser in mm)', '（先是宽度 mm，然后是轮辋直径 mm）'],
        // fahrrados8 and reifenos8: check helpers for the pieces of the labels and sentences the rules below translate whole
        [' Zoll', ' 英寸'], ['Ritzel ', '飞轮 '], ['aria-label="Kettenantrieb: Kettenblatt mit ', 'aria-label="链传动：'],
        [' Zähnen, Ritzel mit ', ' 齿的牙盘、'], [' Zähnen und das Hinterrad"', ' 齿的飞轮和后轮"'],
        ['aria-label="Laufrad mit Felge ', 'aria-label="轮辋 '], [' mm und Reifen ', ' mm、轮胎宽 '],
        ['Die Zollangabe ist eher ein Name: Ein „', '英寸数更像是一个名称：这里一个“'], ['-Zoll-Rad“ hat hier $', ' 英寸的车轮”是 $'],
        ['$ Zoll. Genauer ist die Millimeterangabe.', '$ 英寸。毫米数更精确。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-17 mathe8-zh:
        // termwertos8: "Für $x = …$ ist $3(x + 2) = …$" / "und $…$." on the second line, the verdict and "Dass sie in 3 Zeilen übereinstimmen, reicht nicht."
        [/Für \$x = ([^$]+)\$ sind die Werte verschieden: Die Terme sind <b>nicht gleichwertig<\/b>\./g, '当 $$x = $1$$ 时两个值不同：这两个式子<b>不等价</b>。'],
        [/Für \$x = ([^$]+)\$ ist \$/g, '当 $$x = $1$$ 时，$$'],
        [/(<p style="margin:4px 0 0">)und \$/g, '$1以及 $$'],
        [/ Dass sie in (\d+) Zeilen? übereinstimmen, reicht nicht\./g, '在 $1 行中相同还不够。'],
        // flaecheos8: "Probe mit $x = 5$: $3 \cdot (5 + 2) = 21$ und $3 \cdot 5 + 6 = 21$."
        [/Probe mit \$x = ([^$]+)\$: (\$[^$]+\$) und (\$[^$]+\$)\./g, '用 $$x = $1$$ 检验：$2，$3。'],
        // linearos8: the trend sentence
        [/Der Graph <b>steigt<\/b>: Geht man 1 nach rechts, geht es ([\d.]+) nach oben\./g, '图象<b>上升</b>：向右走 1，就向上走 $1。'],
        [/Der Graph <b>fällt<\/b>: Geht man 1 nach rechts, geht es ([\d.]+) nach unten\./g, '图象<b>下降</b>：向右走 1，就向下走 $1。'],
        // lgsgrafos8: "Genau eine Lösung: $L = \{(2 \mid 3)\}$" (解集 as shuyu.md)
        [/(class="b-res">)Genau eine Lösung: \$L = /g, '$1唯一解：解集为 $$'],
        // tarifos8: the money after the formula and the verdicts
        [/\$\. Dann kosten beide etwa \$([^$]*)\$\./g, (m, v) => '$。这时两者都约为 $' + v + '$。'],
        [/Die Geraden schneiden sich nicht bei positivem Verbrauch: Tarif ([AB]) ist immer günstiger\./g, '用量为正时两条直线不相交：套餐 $1 总是更便宜。'],
        [/Tarif ([AB]) ist immer günstiger\./g, '套餐 $1 总是更便宜。'],
        [/Bis etwa ([\d.,]+) (min|kWh|km) ist Tarif ([AB]) günstiger, darüber Tarif ([AB])\./g,
            (m, x, u, a, b) => '大约 ' + x + ' ' + u + ' 以内套餐 ' + a + ' 更便宜，超过以后套餐 ' + b + ' 更便宜。'],
        // kreisflaecheos8: the label of the picture and the sentence with the number of pieces
        [/Ein Kreis in (\d+) Stücke geschnitten und die Stücke abwechselnd nebeneinandergelegt/g, '一个圆被切成 $1 份，各份交错地并排摆放'],
        [/Die (\d+) Stücke bilden fast ein Rechteck\. Seine Höhe ist fast der Radius \$r\$ \(hier \$/g,
            (m, n) => '这 ' + n + ' 份几乎拼成一个长方形。它的宽几乎等于半径 $r$（这里是 $r$ 的 $'],
        // rosetteos8: the label of the picture and "Die Punkte teilen den Kreis in 5 gleiche Teile von je $72^\circ$. "
        [/Rosette mit (\d+) Blättern, mit dem Zirkel konstruiert/g, '用圆规画出的 $1 片花瓣的图案'],
        [/Die Punkte teilen den Kreis in (\d+) gleiche Teile von je \$([^$]+)\$\. /g, (m, n, a) => '这些点把圆分成 ' + n + ' 等份，每份 $' + a + '$。'],
        // zylinderos8: the picture's label
        [/(Hohlzylinder|Kreiszylinder) mit dem Radius ([\d.]+) cm und der Höhe ([\d.]+) cm/g,
            (m, k, r, h) => '半径为 ' + r + ' cm、高为 ' + h + ' cm 的' + (k === 'Hohlzylinder' ? '空心圆柱' : '圆柱')],
        // zaehlenos8: "3 Personen auf 3 Plätzen: …" and the rings of the lock in the summary line "1. Ring: 10 · 2. Ring: 10 · …"
        [/(\d+) Personen auf (\d+) Plätzen: Für den ersten Platz gibt es (\d+) Möglichkeiten, für den zweiten noch (\d+), und so weiter bis zum letzten Platz\./g,
            '$1 个人坐 $2 个座位：第一个座位有 $3 种可能，第二个座位还有 $4 种，依此类推，直到最后一个座位。'],
        [/([123])\. Ring: /g, '第 $1 个转轮：'],
        // raumos8: the unrolled walls, the waste, the packs and tins (the division as \div), the note with the prices
        [/Wände abgewickelt: ([\d.]+) m lang, ([\d.]+) m hoch/g, '展开的墙面：长 $1 m，高 $2 m'],
        [/mit (\d+)[  ]?% Verschnitt/g, '含 $1% 损耗'],
        [/ → (\d+) Pakete zu \$/g, ' → $1 包，每包 $$'],
        [/\\text\{m\}\^2 : 7 \\approx /g, '\\text{m}^2 \\div 7 \\approx '],
        [/\\,\\ell\$ → (\d+) Eimer zu 5 ℓ/g, (m, n) => '\\,\\text{L}$ → ' + n + ' 桶（每桶 5 L）'],
        // (21[,.]90: js/buch-zh/finanz.js, loaded before this file on lb6, turns "21,90 €" into "21.90 €" first)
        [/Annahmen: Laminat im Paket zu ([\d.]+) m² für 21[,.]90 €, Tür 1,8 m², Fenster 1,56 m², 1 ℓ Farbe reicht für 7 m², Eimer zu 5 ℓ für 24[,.]95 €\. Pakete und Eimer gibt es nur ganz: Es wird aufgerundet\./g,
            (m, p) => '假设：复合地板每包 ' + p + ' m²，21.90 欧元；门 1.8 m²，窗 1.56 m²；1 L 涂料可刷 7 m²，每桶 5 L，24.95 欧元。地板和涂料只能整包、整桶买：向上取整。'],
        // fahrrados8: the chain drive and the labels in its picture
        [/Kettenantrieb: Kettenblatt mit (\d+) Zähnen, Ritzel mit (\d+) Zähnen und das Hinterrad/g, '链传动：$1 齿的牙盘、$2 齿的飞轮和后轮'],
        [/>Kettenblatt (\d+)</g, '>牙盘 $1<'], [/>Ritzel (\d+)</g, '>飞轮 $1<'],
        // reifenos8: the wheel in the picture, the divisions as \div, the remark on the inch size (before the buttons below)
        [/Laufrad mit Felge (\d+) mm und Reifen (\d+) mm breit/g, '轮辋 $1 mm、轮胎宽 $2 mm 的车轮'],
        [/\$(\d+) : 25\.4 \\approx /g, '$$$1 \\div 25.4 \\approx '], [/\$1\\,000\\,000 : /g, '$$1\\,000\\,000 \\div '],
        [/Die Zollangabe ist eher ein Name: Ein „(\d+)-Zoll-Rad“ hat hier \$([\d{}.]+)\$ Zoll\. Genauer ist die Millimeterangabe\./g,
            (m, z, v) => '英寸数更像是一个名称：这里一个“' + z + ' 英寸的车轮”是 $' + v + '$ 英寸。毫米数更精确。'],
        // fahrrados8, reifenos8: "28 Zoll" on the buttons
        [/(\d+) Zoll\b/g, '$1 英寸'],
    ]
});
