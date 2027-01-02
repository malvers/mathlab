/* js/buch-zh/gy8.js — Chinese for the widgets of js/buch-gy8.js.
 * Loaded by the Chinese editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line,
 * every entry ending with a comma (as js/buch-tr/gy8.js). Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-zh/*.js): check.mjs wants one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grade 8: the words of 人教版 初中). After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy8', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book zh-12 mathegy8-zh:
        // titelbildgy8
        'Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm':
            '封面图：一个三角形从一个中心出发作位似变换，一个由 a²、两个 ab 和 b² 组成的正方形，两条直线及其交点，以及一个树状图',
        // termbaum8 (Term = 式子 as js/buch-zh/exponential.js, Teilterm = 子式, Knoten = 节点, Rechenbaum = 运算树)
        'Term': '式子', 'Wert für $x$': '$x$ 的值', 'b-svgbox g-svg tb8-pic': 'b-svgbox g-svg tb8-pic',
        // check helpers: the pieces of TNAME, which the rules below consume in their sentences ('Differenz' as js/buch-zh/spiele.js)
        'eine': '一个', 'ein': '一个', 'Summanden': '加数', 'Differenz': '点数之差', 'Minuend und Subtrahend': '被减数和减数', 'Produkt': '积',
        'Faktoren': '因数', 'Quotient': '商', 'Dividend und Divisor': '被除数和除数', 'Potenz': '乘方', 'Basis und Exponent': '底数和指数',
        // binomformeln8 (binomische Formeln = 乘法公式: 完全平方公式 (1, 2), 平方差公式 (3))
        '1. Formel': '公式 1', '2. Formel': '公式 2', '3. Formel': '公式 3', 'Binomische Formel': '乘法公式',
        'Binomische Formel als Flächenbild': '用面积图表示的乘法公式',
        // gluecksrad8 (Glücksrad = 转盘, Feld = 扇区, Laplace-Versuch = 等可能试验; the counts are rules below)
        'Felder': '扇区', 'ein Feld weniger': '少一个扇区', 'ein Feld mehr': '多一个扇区', 'gleich groß': '大小相等',
        'verschieden groß': '大小不等', 'Größe der Felder': '扇区的大小', 'Drehen': '转动',
        // ziffern8 (coin: Wappen = 正面, Zahl = 反面; "Würfel" is the die here; the sentences with numbers are rules below)
        'b-btn b-hintbtn': 'b-btn b-hintbtn',
        'als Münze': '当作硬币', 'als Würfel': '当作骰子', 'Lesart': '读法', 'Neue Tabelle': '新表格',
        // wegzeit8 (Mia stays Mia: German names stay; axis labels as Chinese physics, t/min)
        'Zeit $t$ in min': '时间 $t$/min', 't in min': 't/min', 's in m': 's/m', 'Weg-Zeit-Diagramm des Schulwegs': '上学路上的路程-时间图',
        'Zuhause': '家', 'Haltestelle': '车站', 'Schule': '学校',
        // check helpers: the string pieces of the sentences the rules below translate whole
        'b-svgbox wz8-road': 'b-svgbox wz8-road',
        'geht zu Fuß zur Haltestelle': '步行去车站', 'wartet an der Haltestelle': '在车站等车', 'fährt mit dem Bus': '乘公共汽车',
        'geht das letzte Stück zur Schule': '步行走完去学校的最后一段路',
        'Der Schulweg als Strecke, der Punkt zeigt, wo Mia gerade ist': '上学路线画成一条线段，点表示 Mia 此刻所在的位置',
        // lgs8 (Einsetzungs-, Gleichsetzungs-, Additionsverfahren = 代入消元法, 等值法, 加减消元法 as shuyu.md question 17;
        // 'Verfahren' and 'Alle Schritte' as js/buch-zh/gy12.js and bgy13lk.js say them, not loaded on these pages)
        'Einsetzungsverfahren': '代入消元法', 'Gleichsetzungsverfahren': '等值法', 'Additionsverfahren': '加减消元法',
        'b-out lg8-sys': 'b-out lg8-sys', 'header.b-top': 'header.b-top',
        'Verfahren': '方法', 'Alle Schritte': '全部步骤', 'Neues Gleichungssystem': '新方程组',
        'Die beiden Geraden des Gleichungssystems und ihr Schnittpunkt': '方程组的两条直线及其交点',
        // streckung8 (zentrische Streckung = 位似, Streckzentrum = 位似中心 Z (the letter of the German drawing stays), Streckfaktor = 位似比 k)
        'Streckfaktor $k$': '位似比 $k$',
        // aehnlich8 (Ähnlichkeit = 相似, Hauptähnlichkeitssatz = 两角分别相等的两个三角形相似; the table and the verdicts are rules below)
        'Ein Beispiel zeigen': '显示一个例子', 'gegeben': '已知', 'dein Dreieck': '你的三角形',
        'Ein gegebenes Dreieck und ein zweites Dreieck zum Vergleichen': '一个已知三角形和一个用来比较的三角形',
        // gulliver8
        'Streckfaktor': '位似比',
        // check helpers: the button of k = 12 and the label in the svg string (the rules below translate the label in place)
        'k = 12 (Gulliver)': 'k = 12（格列佛）', 'Einheitswürfel': '单位正方体',
        // schatten8 (Schattenmethode = 影子法, Försterdreieck = 林务员三角板; the shadows s, S and the height H stay)
        'Schattenmethode': '影子法', 'Försterdreieck': '林务员三角板', 'Methode': '方法', 'Sonnenhöhe': '太阳高度',
        'Abstand $d$ zum Baum': '到树的距离 $d$', 'Höhe ausrechnen': '算出高度', 'Neuer Baum': '换一棵树', 'Stab 2 m': '2 m 高的杆',
        'Baum und Stab mit ihren Schatten': '树和杆及其影子', 'Höhenmessung mit dem Försterdreieck': '用林务员三角板测量高度',
        // rueckwaerts8 ('Richtig!' as js/buch-zh/zahlen.js)
        'Rückwärts: ein Schritt': '逆推：一步', 'rw8-chain rw8-back': 'rw8-chain rw8-back', 'geteilt durch': '除以', 'Neues Rätsel': '新谜题', 'Startzahl': '起始数',
        // mcpi8 (Viertelkreis = 四分之一圆; the counts are rules below)
        'Zufallspunkte in einem Quadrat, Treffer im Viertelkreis gelb': '正方形中的随机点，落在四分之一圆内的点为黄色',
        // sammel8 (Sammelalbum = 集卡册, Bild = 卡片, Tüte = 包; the sentences with numbers are rules below)
        'Größe des Albums': '集卡册的大小', 'b-svgbox sm8-hist': 'b-svgbox sm8-hist', 'g8-lab sc8-lam': 'g8-lab sc8-lam', 'Eine Tüte öffnen': '打开一包', 'Bis das Album voll ist': '直到集满', '1000 Alben': '1000 本集卡册',
        'Neues Album': '新集卡册', 'Voll!': '集满了！', 'Anzahl der Tüten bis zum vollen Album': '集满一本集卡册所需的包数',
        'Histogramm: wie viele Tüten 1000 Alben gebraucht haben': '直方图：1000 本集卡册各用了多少包',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book zh-12 mathegy8-zh:
        // titelbildgy8 (a phrase too, so that the aria-label inside the svg string is reached)
        ['Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm',
            '封面图：一个三角形从一个中心出发作位似变换，一个由 a²、两个 ab 和 b² 组成的正方形，两条直线及其交点，以及一个树状图'],
        // termbaum8 (the sentences with the term in them are rules below)
        ['Gerechnet wird von unten nach oben.', '从下往上计算。'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', '点一下一个节点：它的子式就会亮起来。'],
        // check helpers: the source pieces of the sentences the rules below translate whole ('$ ist ' as js/buch-zh/gleichungen.js)
        ['Der Term $', '式子 $'], ['$ ist ', '$，'], ['</b>: Zuletzt wird ', '</b>：最后一步做的是'], ['Basis $', '底数 $'], ['$, Exponent $', '$，指数 $'],
        ['Für $x = ', '当 $x = '], ['$ hat er den Wert ', '$ 时，它的值为 '], ['Ausgewählt: ', '选中：'], ['der Teilterm $', '子式 $'],
        [' mit dem Wert $', '，值为 $'], ['die Variable $x$ mit dem Wert $', '变量 $x$，值为 $'], ['die Zahl $', '数 $'],
        // binomformeln8 (the aria label of the svg string as a phrase, as js/buch-zh/gleichungen.js does it)
        ['aria-label="Binomische Formel als Flächenbild"', 'aria-label="用面积图表示的乘法公式"'],
        ['Das große Quadrat besteht aus vier Teilen: $a^2$, zweimal $ab$ und $b^2$. Wer nur $a^2 + b^2$ rechnet, vergisst die beiden blauen Rechtecke.',
            '大正方形由四部分组成：$a^2$、两个 $ab$ 和 $b^2$。只算 $a^2 + b^2$ 的人，忘掉了两个蓝色的长方形。'],
        ['Vom Quadrat $a^2$ nimmst du die beiden roten Streifen $ab$ weg. Das grüne Eckquadrat $b^2$ steckt in beiden Streifen, du hast es also zweimal weggenommen. Einmal kommt es zurück: $+\\,b^2$.',
            '从正方形 $a^2$ 中去掉两个红色的长条 $ab$。绿色的角上的小正方形 $b^2$ 在两个长条中都有，所以你把它去掉了两次。要把它加回一次：$+\\,b^2$。'],
        ['Aus dem Quadrat $a^2$ wird die Ecke $b^2$ herausgeschnitten. Das blaue Stück wird gedreht und rechts angelegt: Es entsteht ein Rechteck mit den Seiten $a + b$ und $a - b$.',
            '从正方形 $a^2$ 中剪去角上的 $b^2$。把蓝色的部分转过来拼到右边：得到一个边长为 $a + b$ 和 $a - b$ 的长方形。'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', '点一下转盘上的扇区：它们构成事件 $E$（黄色）。然后转动转盘。'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', '所有扇区大小相等：这是一个<b>等可能试验</b>。'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', '扇区<b>大小不等</b>：这<b>不是</b>等可能试验。'],
        ['$ wäre falsch. ', '$ 是错误的。'], ['$ wäre falsch.', '$ 是错误的。'], ['Es zählt der Anteil am ganzen Rad: ', '重要的是它占整个转盘的比例：'],
        [' · Wahrscheinlichkeit $P(E)', ' · 概率 $P(E)'],
        // check helpers: the source pieces of the sentences the rules below translate whole
        ['aria-label="Glücksrad mit ', 'aria-label="转盘，扇区数 '], ['Zuletzt: Feld <b>', '上一次：扇区 <b>'], [', $E$ ist nicht eingetreten.', '，事件 $E$ 没有发生。'],
        [', $E$ ist eingetreten.', '，事件 $E$ 发生了。'], ['Gedreht: $', '转动：$'], ['$-mal · $E$ eingetreten: $', '$ 次 · $E$ 发生：$'], ['$-mal · relative Häufigkeit ', '$ 次 · 频率 '],
        // ziffern8
        ['Gerade Ziffer (0, 2, 4, 6, 8) = Wappen, ungerade = Zahl. Jede Ziffer ist ein Münzwurf.', '偶数数字（0、2、4、6、8）= 正面，奇数数字 = 反面。每个数字代表掷一次硬币。'],
        // check helpers: the source pieces of the sentences the rules below translate whole
        ['Wappen: $', '正面：$'], ['$ · Zahl: $', '$ · 反面：$'], ['$ · relative Häufigkeit von Wappen: $', '$ · 正面的频率：$'],
        ['Ziffern 1 bis 6 sind Augenzahlen, 0, 7, 8 und 9 werden übersprungen (grau). So entstehen ', '数字 1 到 6 是点数，0、7、8 和 9 跳过（灰色）。这样得到 '], [' Würfe.', ' 次投掷。'],
        // wegzeit8
        // check helpers: the source pieces of the sentences the rules below translate whole
        ['Nach $t = ', '$t = '], ['$ min ist Mia ', '$ min 时，Mia 离家 '], [' von zu Hause entfernt.', '。'], ['Sie ', '她'], ['$ m pro Minute. ', '$ m/min。'],
        ['Mia ist in der Schule angekommen.', 'Mia 到学校了。'], ['Der Graph steigt gleichmäßig.', '图象均匀地上升。'],
        ['Der Graph verläuft waagerecht: Die Zeit läuft, der Weg bleibt gleich.', '图象是水平的：时间在流逝，路程保持不变。'],
        ['Hier steigt der Graph am steilsten.', '这里图象上升得最陡。'], ['Der Graph steigt flacher als beim ersten Fußweg.', '图象比第一段步行时上升得平缓。'],
        // lgs8 (the steps with a variable or a number in them are rules below)
        ['<b>Probe</b> in beiden Gleichungen, dann die Lösungsmenge.', '在两个方程中<b>检验</b>，然后写出解集。'],
        ['Klammer auflösen und zusammenfassen.', '去括号，合并同类项。'],
        // check helpers: the source pieces of the steps the rules below translate whole (' von ' as js/buch-zh/zahlen.js)
        ['Löse Gleichung I nach $', '由方程 I 解出 $'], ['$ auf.', '$。'], ['Setze das für $', '把它代入方程 II 中的 $'], ['$ in Gleichung II ein.', '$。'], ['Nach $', '解出 $'], ['$ auflösen.', '$。'],
        ['Setze $', '把 $'], ['$ in die umgestellte Gleichung ein.', '$ 代入变形后的方程。'], ['Setze $x = ', '把 $x = '],
        ['$ in Gleichung I (umgestellt) ein.', '$ 代入变形后的方程 I。'], ['$ in Gleichung I ein.', '$ 代入方程 I。'],
        ['Schritt ', '第 '], [' von ', ' / '], [': erst selbst überlegen, dann aufdecken.', '：先自己想一想，再揭开。'],
        ['Löse beide Gleichungen nach $y$ auf.', '由两个方程分别解出 $y$。'],
        ['Die rechten Seiten sind beide gleich $y$, also sind sie gleich: Gleichsetzen.', '两个右边都等于 $y$，所以它们相等：令它们相等。'],
        ['Alle $x$ nach links, alle Zahlen nach rechts, dann teilen.', '把含 $x$ 的项都移到左边，把数都移到右边，然后系数化为 1。'],
        ['Multipliziere so, dass die Zahlen vor $y$ entgegengesetzt gleich werden.', '两边同乘适当的数，使 $y$ 的系数互为相反数。'],
        ['Addiere die beiden Gleichungen: $y$ fällt weg.', '把两个方程相加：$y$ 就消去了。'],
        // streckung8 (the sentences with k are rules below)
        ['Mit $k = 0$ fallen alle Bildpunkte auf $Z$: Das Bild ist nur noch ein Punkt.', '当 $k = 0$ 时，所有的像点都落在 $Z$ 上：像只剩下一个点。'],
        ['Mit $k = 1$ bleibt jeder Punkt, wo er ist.', '当 $k = 1$ 时，每个点都留在原处。'],
        ['Mit $k = -1$ ist die Streckung eine Punktspiegelung an $Z$.', '当 $k = -1$ 时，这个位似变换就是关于点 $Z$ 的中心对称。'],
        [' Alle Winkel bleiben gleich.', '所有的角都保持不变。'],
        // check helpers: the source pieces of the sentences the rules below translate whole
        ['Bei negativem $k$ liegt jeder Bildpunkt auf der anderen Seite von $Z$. Die Bildstrecken sind $|k| = ', '当 $k$ 为负数时，每个像点都在 $Z$ 的另一侧。像线段的长度是原来的 $|k| = '],
        ['$-mal so lang.', '$ 倍。'], ['Eine <b>Vergrößerung</b>', '<b>放大</b>'], ['<b>Eine Verkleinerung</b>', '<b>缩小</b>'],
        [': Jede Strecke wird $', '：每条线段的长度都变为原来的 $'], ['$-mal so lang, die Fläche $k^2 = ', '$ 倍，面积变为原来的 $k^2 = '], ['$-mal so groß.', '$ 倍。'],
        ['Zieh an $Z$, $A$, $B$ und $C$. Die gestrichelten Strahlen beginnen in $Z$ und gehen durch Punkt und Bildpunkt.',
            '拖动 $Z$、$A$、$B$ 和 $C$。虚线射线从 $Z$ 出发，经过原来的点和它的像点。'],
        // aehnlich8
        ['Die drei Punkte liegen auf einer Geraden: Das ist kein Dreieck.', '这三个点在同一条直线上：这不是三角形。'],
        [' Mit $k = 1$ sind die Dreiecke sogar kongruent.', '由于 $k = 1$，这两个三角形甚至全等。'],
        // check helpers: the aria label in the svg string and the piece of the verdict the rule below translates whole
        ['aria-label="Ein gegebenes Dreieck und ein zweites Dreieck zum Vergleichen"', 'aria-label="一个已知三角形和一个用来比较的三角形"'],
        ['Ähnlich!</b> Alle Winkel stimmen überein, und alle Seiten sind mit demselben Faktor $k \\approx ', '相似！</b>所有的角都相等，所有的边都按同一个比 $k \\approx '],
        ['Noch nicht ähnlich: ', '还不相似：'], ['Nur ein Winkel stimmt.', '只有一个角相等。'], ['Kein Winkel stimmt.', '没有一个角相等。'],
        [' Die Seitenverhältnisse sind verschieden.', '边的比不相等。'],
        ['Zieh die gelben Ecken auf die Gitterpunkte. Schaffst du ein Dreieck, das ähnlich zum gegebenen ist, aber anders liegt?',
            '把黄色的顶点拖到格点上。你能作出一个与已知三角形相似、但位置不同的三角形吗？'],
        // gulliver8
        ['Gulliver ist 12-mal so groß wie ein Liliputaner. Seine Haut hat also die $144$-fache Fläche, sein Körper das $1728$-fache Volumen. ',
            '格列佛的身高是小人国居民的 12 倍。所以他的皮肤面积是 $144$ 倍，身体的体积是 $1728$ 倍。'],
        ['Bei Jonathan Swift rechnen die Mathematiker des Kaisers genau so und geben ihm jeden Tag Essen für 1724 Liliputaner, vier weniger als $12^3$.',
            '在乔纳森·斯威夫特的书中，皇帝的数学家们正是这样计算的，他们每天给他 1724 个小人国居民的食物，比 $12^3$ 少四份。'],
        // check helpers: the source pieces of the gulliver8 and schatten8 sentences the rules below translate whole
        ['aria-label="Ein Einheitswürfel und ein Würfel aus ', 'aria-label="一个单位正方体，以及一个由 '], [' hoch drei Einheitswürfeln"', ' 的三次方个单位正方体组成的正方体"'],
        ['Alle Längen werden $', '所有的长度都变为原来的 $'], ['$-mal so groß, jede Fläche $', '$ 倍，每个面积变为原来的 $'], ['$-mal so groß, das Volumen $', '$ 倍，体积变为原来的 $'],
        ['Gemessen: Der Stab ist $2$ m hoch, sein Schatten ist $s \\approx ', '测得：杆高 $2$ m，它的影长 $s \\approx '],
        ['$ m lang. Der Schatten des Baums ist $S \\approx ', '$ m。树的影长 $S \\approx '], ['. Tatsächlich ist der Baum $', '。树的实际高度是 $'],
        ['Auf $d = ', '在 $d = '], ['$ m steigt sie um $', '$ m 的距离上，它上升了 $'], ['Du siehst den Baum in $', '你看到的是树上 $'],
        ['$ m Höhe, unter der Spitze: Geh weiter zurück.', '$ m 高的地方，在树梢下方：再往后退一些。'],
        // schatten8 (the number rule of js/buch-zh.js has already written 1{,}6 as 1.6)
        ['Die Sonnenstrahlen fallen parallel ein. Das blaue und das gelbe Dreieck sind deshalb ähnlich: $\\dfrac{H}{2\\,\\text{m}} = \\dfrac{S}{s}$.',
            '太阳光是平行射来的。所以蓝色三角形和黄色三角形相似：$\\dfrac{H}{2\\,\\text{m}} = \\dfrac{S}{s}$。'],
        ['Du hältst ein gleichschenklig-rechtwinkliges Dreieck vor das Auge (Augenhöhe $1.6$ m) und peilst an seiner langen Seite entlang. Diese Linie steigt unter $45^\\circ$: ',
            '你把一个等腰直角三角板举在眼前（眼睛高度 $1.6$ m），沿着它的长边瞄准。这条视线以 $45^\\circ$ 的角度上升：'],
        ['Treffer!</b> Du siehst genau die Spitze.', '正好！</b>你恰好看到树梢。'],
        ['Deine Peillinie geht über die Spitze hinweg: Geh näher heran.', '你的视线从树梢上方经过：走近一些。'],
        // rueckwaerts8
        ['Das passt nicht.', '不对。'], ['Richtig!', '正确！'],
        // check helpers: the source pieces of the sentences the rules below translate whole
        ['Ich denke mir eine Zahl und rechne: ', '我心里想了一个数，然后'], ['. Heraus kommt $', '。结果是 $'], ['$. Welche Zahl war es?', '$。这个数是多少？'],
        ['Mit $', '用 $'], ['Rückwärts von $', '从 $'], ['$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>', '$ 出发，用逆运算倒推回去：起始数是 <b>'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            '在第一个方框里试一个数，或者逆推：每一步运算都换成它的逆运算，加换成减，乘换成除。'],
        // mcpi8
        ['Der Viertelkreis bedeckt $\\tfrac{\\pi}{4}$ des Quadrats, also ist ', '四分之一圆占正方形的 $\\tfrac{\\pi}{4}$，所以 '],
        ['(Abweichung $', '（偏差 $'], ['Noch keine Punkte. Lass es regnen!', '还没有点。让点像雨一样落下吧！'],
        // sammel8 ('Mittelwert' as js/buch-zh/daten.js)
        // check helpers: the source pieces of the mcpi8 and sammel8 sentences the rules below translate whole
        ['Von $', '在 $'], ['$ Punkten liegen $', '$ 个点中有 $'], ['$ im Viertelkreis, das ist der Anteil $', '$ 个在四分之一圆内，所占比例为 $'],
        [' Bilder', ' 张卡片'], ['Geöffnet: $', '已打开：$'], ['$ Tüten · im Album: $', '$ 包 · 册中已有：$'], ['$ Bildern · doppelt: $', '$ 张 · 重复：$'],
        ['Jede Tüte enthält ein Bild. Alle ', '每包里有一张卡片。所有 '], [' Bilder sind gleich häufig. Wie viele Tüten brauchst du, bis das Album voll ist?', ' 张卡片出现的机会相同。要集满这本集卡册，你需要多少包？'],
        ['1000 Alben: Im Mittel brauchte man ', '1000 本集卡册：平均需要 '], ['$ Tüten', '$ 包'], [' (am wenigsten $', '（最少 $'], [' Punkte', ' 个点'], ['$, am meisten $', '$ 包，最多 $'],
        ['Mittelwert', '平均数'], ['Man kann es auch ausrechnen, mit Mitteln aus der Oberstufe: $', '也可以用高中的数学方法算出来：$'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the division sign ÷ of Chinese junior-high books in what the gy8 widgets write (as js/buch-tr/gy8.js); tied to their markup,
        // so a ratio or a map scale (1 : 1000) of another widget on a page that loads gy8 keeps its colon
        [/(<text class="tb8-op"[^>]*>):(?=<)/g, '$1÷'],
        [/(<button type="button" data-v="[a-z]">[^<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/(Rechenbaum des Terms [^"<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/^[\s\S]*(?:Der Term \$|der Teilterm \$)[\s\S]*$/, s => s.replace(/\$[^$]*\$/g, t => t.replace(/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '))],
        [/(class="rw8-op[^"]*">(?:← )?):/g, '$1÷'],
        // the operation behind the bar of an equation: "\big|\\; :4" → "\big|\\; \div 4"
        [/\\big\|\\; :/g, m => m.slice(0, -1) + '\\div '],
        // sets of whole numbers written by the widgets (gluecksrad8 …): Chinese schools separate the elements with commas, {1, 2, 3}
        [/\\\{((?:\d+|\\ldots)(?:; (?:\d+|\\ldots))+)\\\}/g, (m, l) => '\\{' + l.replace(/; /g, ', ') + '\\}'],
        // book zh-12 mathegy8-zh:
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$." and the selected node
        // (和, 差, 积, 商, 乘方; the parts 加数, 被减数 / 减数, 因数, 被除数 / 除数, 底数 / 指数)
        ...(() => {
            const K = { Summe: '和', Differenz: '差', Produkt: '积', Quotient: '商', Potenz: '乘方' };
            const LAST = { Summe: '加法', Differenz: '减法', Produkt: '乘法', Quotient: '除法', Potenz: '乘方' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => '式子 $' + t + '$ 是一个<b>' + K[k] + '</b>：最后一步做的是' + LAST[k] + '。'],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => ({ 'Summanden': '加数', 'Minuend und Subtrahend': '被减数和减数', 'Faktoren': '因数', 'Dividend und Divisor': '被除数和除数' })[p] + '：$' + a + '$ 和 $' + b + '$。'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => '底数 $' + a + '$，指数 $' + b + '$。'],
                [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => '当 $x = ' + v + '$ 时，它的值为 '],
                [/(<\/span>)\. Gerechnet wird von unten nach oben\./g, '$1。从下往上计算。'],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => '选中：子式 $' + t + '$，一个值为 $' + v + '$ 的' + K[k] + '。'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => '选中：变量 $x$，它的值为 $' + v + '$。'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => '选中：数 $' + v + '$。'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => '式子 ' + t + ' 的运算树'],
            ];
        })(),
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, '有 $1 个扇区的转盘'],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => '上一次：扇区 <b>' + f + '</b>，事件 $E$ ' + (n ? '没有发生。' : '发生了。')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => '转动：$' + a + '$ 次 · $E$ 发生：$' + b + '$ 次 · 频率 '],
        // ziffern8: the coin count, the dice and the table of the dice reading (absolut / relativ = 频数 / 频率)
        [/Wappen: \$(\d+)\$ · Zahl: \$(\d+)\$ · relative Häufigkeit von Wappen: \$/g, (m, a, b) => '正面：$' + a + '$ · 反面：$' + b + '$ · 正面的频率：$'],
        [/Ziffern 1 bis 6 sind Augenzahlen, 0, 7, 8 und 9 werden übersprungen \(grau\)\. So entstehen (\d+) Würfe\./g,
            '数字 1 到 6 是点数，0、7、8 和 9 跳过（灰色）。这样得到 $1 次投掷。'],
        [/(<table class="b-table g-tab"><tr><th>)Augenzahl(?=<\/th>)/g, '$1点数'], [/<tr><td>absolut<\/td>/g, '<tr><td>频数</td>'], [/<tr><td>relativ<\/td>/g, '<tr><td>频率</td>'],
        // wegzeit8: "Nach $t = 5$ min ist Mia <span …>$400$ m</span> von zu Hause entfernt." and "Sie fährt mit dem Bus: $300$ m pro Minute. "
        [/Nach \$t = ([^$]*)\$ min ist Mia (<span class="b-res">\$[^$]*\$ m<\/span>) von zu Hause entfernt\./g, (m, t, d) => '$t = ' + t + '$ min 时，Mia 离家 ' + d + '。'],
        [/Sie (geht zu Fuß zur Haltestelle|wartet an der Haltestelle|fährt mit dem Bus|geht das letzte Stück zur Schule)(?:: \$(\d+)\$ m pro Minute\. |\. )/g,
            (m, d, v) => ({ 'geht zu Fuß zur Haltestelle': '她步行去车站', 'wartet an der Haltestelle': '她在车站等车', 'fährt mit dem Bus': '她乘公共汽车',
                'geht das letzte Stück zur Schule': '她步行走完去学校的最后一段路' })[d] + (v ? '：每分钟 $' + v + '$ m。' : '。')],
        // lgs8: the solution set (解集 as shuyu.md) and the steps with a variable or a number
        [/(<p class="lg8-m">)\$L = /g, (m, p) => p + '解集为 $'],
        [/Löse Gleichung I nach \$([xy])\$ auf\./g, '由方程 I 解出 $$$1$$。'],
        [/Setze das für \$([xy])\$ in Gleichung II ein\./g, '把它代入方程 II 中的 $$$1$$。'],
        [/Nach \$([xy])\$ auflösen\./g, '解出 $$$1$$。'],
        [/Setze \$([xy]) = (-?\d+)\$ in die umgestellte Gleichung ein\./g, '把 $$$1 = $2$$ 代入变形后的方程。'],
        [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I \(umgestellt\) ein\./g, '把 $$$1 = $2$$ 代入变形后的方程 I。'],
        [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I ein\./g, '把 $$$1 = $2$$ 代入方程 I。'],
        [/Schritt (\d+) von (\d+): erst selbst überlegen, dann aufdecken\./g, '第 $1 步，共 $2 步：先自己想一想，再揭开。'],
        // streckung8: the aria label, the sentences with k and the table (Original = 原图形, Bild = 像, Verhältnis = 比)
        [/Zentrische Streckung des Dreiecks ABC am Zentrum Z mit dem Faktor ([^"<]*)/g, (m, k) => '三角形 ABC 以 Z 为位似中心、位似比为 ' + k + ' 的位似变换'],
        [/Bei negativem \$k\$ liegt jeder Bildpunkt auf der anderen Seite von \$Z\$\. Die Bildstrecken sind \$\|k\| = ([^$]*)\$-mal so lang\./g,
            (m, k) => '当 $k$ 为负数时，每个像点都在 $Z$ 的另一侧。像线段的长度是原来的 $|k| = ' + k + '$ 倍。'],
        [/(Eine <b>Vergrößerung<\/b>|<b>Eine Verkleinerung<\/b>): Jede Strecke wird \$([^$]*)\$-mal so lang, die Fläche \$k\^2 = ([^$]*)\$-mal so groß\./g,
            (m, w, a, b) => (/Vergr/.test(w) ? '<b>放大</b>' : '<b>缩小</b>') + '：每条线段的长度都变为原来的 $' + a + '$ 倍，面积变为原来的 $k^2 = ' + b + '$ 倍。'],
        // (on pages that load geometrie its word "Verhältnis" may have parked the third head cell before the rules run)
        [/<th>Original<\/th><th>Bild<\/th><th>(?:Verhältnis|\u0003\d+\u0004)<\/th>/g, '<th>原图形</th><th>像</th><th>比</th>'],
        [/<td>Winkel bei \$A\$<\/td>/g, '<td>$$A$$ 处的角</td>'], [/<td>gleich<\/td>/g, '<td>相等</td>'], [/<tr><td>Fläche<\/td>/g, '<tr><td>面积</td>'],
        // aehnlich8: the table (klein, mittel, groß; the head "Seiten­verhältnis" has a soft hyphen) and the verdict with k
        [/<th>klein<\/th><th>mittel<\/th><th>groß<\/th>/g, '<th>小</th><th>中</th><th>大</th>'],
        [/<tr><td>Winkel, gegeben<\/td>/g, '<tr><td>已知三角形的角</td>'], [/<tr><td>Winkel bei dir<\/td>/g, '<tr><td>你的三角形的角</td>'],
        [/<tr><td>Seiten­verhältnis<\/td>/g, '<tr><td>边的比</td>'],
        [/Ähnlich!<\/b> Alle Winkel stimmen überein, und alle Seiten sind mit demselben Faktor \$k \\approx ([^$]*)\$ gestreckt\./g,
            (m, k) => '相似！</b>所有的角都相等，所有的边都按同一个比 $k \\approx ' + k + '$ 伸缩。'],
        // gulliver8: the unit cube, the aria label, the table and the sentence for the other k
        [/(<text class="g8-lab"[^>]*>)Einheitswürfel(?=<)/g, '$1单位正方体'],
        [/Ein Einheitswürfel und ein Würfel aus (\d+) hoch drei Einheitswürfeln/g, '一个单位正方体，以及一个由 $1 × $1 × $1 个单位正方体组成的正方体'],
        [/<th>(?:Einheitswürfel|\u0003\d+\u0004)<\/th><th>großer Würfel<\/th><th>(?:Faktor|\u0003\d+\u0004)<\/th>/g, '<th>单位正方体</th><th>大正方体</th><th>倍数</th>'],
        [/<tr><td>Kantenlänge<\/td>/g, '<tr><td>棱长</td>'], [/<tr><td>Oberfläche<\/td>/g, '<tr><td>表面积</td>'], [/<tr><td>Volumen<\/td>/g, '<tr><td>体积</td>'],
        [/Alle Längen werden \$1\$-mal so groß, jede Fläche \$1\^2 = 1\$-mal so groß, das Volumen \$1\^3 = 1\$-mal so groß\./g, '当 $$k = 1$$ 时，长度、面积和体积都不变。'],
        [/Alle Längen werden \$(\d+)\$-mal so groß, jede Fläche \$(\d+\^2 = \d+)\$-mal so groß, das Volumen \$(\d+\^3 = \d+)\$-mal so groß\./g,
            (m, a, b, c) => '所有的长度都变为原来的 $' + a + '$ 倍，每个面积变为原来的 $' + b + '$ 倍，体积变为原来的 $' + c + '$ 倍。'],
        // schatten8: the measured lengths and the forester's triangle
        [/Gemessen: Der Stab ist \$2\$ m hoch, sein Schatten ist \$s \\approx ([^$]*)\$ m lang\. Der Schatten des Baums ist \$S \\approx ([^$]*)\$ m lang\./g,
            (m, a, b) => '测得：杆高 $2$ m，它的影长 $s \\approx ' + a + '$ m。树的影长 $S \\approx ' + b + '$ m。'],
        [/\. Tatsächlich ist der Baum \$([^$]*)\$ m hoch\./g, (m, h) => '。树的实际高度是 $' + h + '$ m。'],
        [/Auf \$d = ([^$]*)\$ m steigt sie um \$([^$]*)\$ m\./g, (m, a, b) => '在 $d = ' + a + '$ m 的距离上，它上升了 $' + b + '$ m。'],
        [/Du siehst den Baum in \$([^$]*)\$ m Höhe, unter der Spitze: Geh weiter zurück\./g, (m, h) => '你看到的是树上 $' + h + '$ m 高的地方，在树梢下方：再往后退一些。'],
        // rueckwaerts8: the puzzle in words ("加 5，再乘 3，再除以 2 …"), the try and the backward solution
        ...(() => {
            const op = q => q.replace(/^plus (\d+)$/, '加 $1').replace(/^minus (\d+)$/, '减 $1').replace(/^mal (\d+)$/, '乘 $1').replace(/^geteilt durch (\d+)$/, '除以 $1');
            return [
                [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g,
                    (m, ops, e) => '我心里想了一个数，然后' + ops.split(', dann ').map(op).join('，再') + '。结果是 $' + e + '$。这个数是多少？'],
                [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => '用 $' + a + '$ 得到 $' + b + '$。'],
                [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>([^<]*)<\/b>\./g, (m, e, s) => '从 $' + e + '$ 出发，用逆运算倒推回去：起始数是 <b>' + s + '</b>。'],
            ];
        })(),
        // mcpi8: the buttons "+100 Punkte" ("+1 000" with a narrow space), the counts and the full stop after the deviation
        [/\+(\d[\d\s ]*?) Punkte</g, '+$1 个点<'],
        [/Von \$([^$]*)\$ Punkten liegen \$([^$]*)\$ im Viertelkreis, das ist der Anteil \$/g, (m, a, b) => '在 $' + a + '$ 个点中有 $' + b + '$ 个在四分之一圆内，所占比例为 $'],
        [/\(Abweichung (\$[^$]*\$)\)\./g, '（偏差 $1）。'],
        // sammel8: the album in numbers (the sentence rules before the album sizes "10 Bilder")
        [/Jede Tüte enthält ein Bild\. Alle (\d+) Bilder sind gleich häufig\. Wie viele Tüten brauchst du, bis das Album voll ist\?/g,
            '每包里有一张卡片。所有 $1 张卡片出现的机会相同。要集满这本集卡册，你需要多少包？'],
        [/Geöffnet: \$(\d+)\$ Tüten · im Album: \$(\d+)\$ von \$(\d+)\$ Bildern · doppelt: \$/g,
            (m, p, g, n) => '已打开：$' + p + '$ 包 · 册中已有：$' + n + '$ 张中的 $' + g + '$ 张 · 重复：$'],
        [/1000 Alben: Im Mittel brauchte man <span class="b-res">\$([^$]*)\$ Tüten<\/span> \(am wenigsten \$(\d+)\$, am meisten \$(\d+)\$\)\. /g,
            (m, a, b, c) => '1000 本集卡册：平均需要 <span class="b-res">$' + a + '$ 包</span>（最少 $' + b + '$ 包，最多 $' + c + '$ 包）。'],
        [/(aus der Oberstufe: \$[^$]*)\$\./g, '$1$。'],
        [/(\d+) Bilder\b/g, '$1 张卡片'], [/title="Bild (\d+)"/g, 'title="卡片 $1"'],
        // book zh-17 mathe8-zh:
        // streckung8 on pages that load js/buch-zh/gy6.js too: there the word 'Bild' (图) parks the header cell before the zh-12 rule
        [/<th>Original<\/th><th>(?:Bild|\u0003\d+\u0004)<\/th><th>(?:Verhältnis|\u0003\d+\u0004)<\/th>/g, '<th>原图形</th><th>像</th><th>比</th>'],
    ]
});
