/* js/buch-zh/gy7.js — Chinese for the widgets of js/buch-gy7.js.
 * Loaded by the Chinese editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grade 7: 人教版 初中 words). After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy7', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // the solids of BODY and the 3D stage; "Würfel" (the cube) is a rule below, tied to the markup of the widgets: in other
        // books "Würfel" is the die (js/buch-zh/stochastik.js: 骰子)
        'Quader': '长方体', 'Dreiecksprisma': '三棱柱', 'Sechseckprisma': '六棱柱', 'Quadratische Pyramide': '正四棱锥',
        'Quadr. Pyramide': '正四棱锥', 'Dreieckspyramide': '三棱锥', 'Pyramidenstumpf': '棱台', 'Tetraeder': '正四面体',
        'Oktaeder': '正八面体', 'Dodekaeder': '正十二面体', 'Ikosaeder': '正二十面体', 'Körper in 3D': '三维几何体', 'Ziehen zum Drehen': '拖动可旋转',
        // book zh-11 mathegy7-zh:
        // titelbildgy7
        'Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl':
            '封面图：一个圆和以直径为边的直角三角形、一个棱锥的直观图、一个正二十面体、一幅扇形统计图，以及标出一个数和它的相反数的数轴',
        // kreisgerade7 (Passante = 相离的直线, Sekante = 割线, Tangente = 切线, Sehne = 弦; the sentences are rules)
        'Passante': '相离', 'Sekante': '割线', 'Tangente': '切线',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            '拖动直线上的两个点。当距离 $d$ 接近半径 $r$ 时，直线会自动吸附成切线。',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': '一个圆，以及一条与它相离的直线、一条割线和一条切线',
        'Kreis mit einer verschiebbaren Geraden': '圆和一条可以移动的直线',
        // dreieckkreise7 (Umkreis = 外接圆 with the centre U, Inkreis = 内切圆 with the centre I; the letters stay as the German widget draws them)
        'Umkreis': '外接圆', 'Inkreis': '内切圆', 'Dreieck mit Umkreis': '三角形及其外接圆', 'Dreieck mit Inkreis': '三角形及其内切圆',
        'Zieh an den Ecken. In der Nähe von $90^\\circ$ rastet der Winkel an der gezogenen Ecke als rechter Winkel ein.':
            '拖动顶点。在 $90^\\circ$ 附近，被拖动的顶点处的角会自动吸附成直角。',
        'Das Dreieck ist <b>rechtwinklig</b>: $U$ liegt genau in der Mitte der längsten Seite. Das ist der Satz des Thales von der anderen Seite gesehen.':
            '这个三角形是<b>直角三角形</b>：$U$ 恰好在最长边的中点。这就是从另一个角度看的泰勒斯定理。',
        'Das Dreieck ist <b>stumpfwinklig</b>: $U$ liegt <b>außerhalb</b> des Dreiecks.': '这个三角形是<b>钝角三角形</b>：$U$ 在三角形<b>外部</b>。',
        'Das Dreieck ist <b>spitzwinklig</b>: $U$ liegt <b>innerhalb</b> des Dreiecks.': '这个三角形是<b>锐角三角形</b>：$U$ 在三角形<b>内部</b>。',
        'Der Inkreis berührt jede Seite. $I$ liegt immer innerhalb des Dreiecks.': '内切圆与每条边都相切。$I$ 总在三角形内部。',
        'Die drei Ecken liegen fast auf einer Geraden. Zieh eine Ecke weiter weg.': '三个顶点几乎在一条直线上。把一个顶点拖得远一些。',
        // kreiswinkel7 (Peripheriewinkel = 圆周角, Zentriwinkel = 圆心角, Sehnenviereck = 圆内接四边形; the theorems are phrases)
        'Thales': '泰勒斯', 'Peripheriewinkel': '圆周角', 'Sehnenviereck': '圆内接四边形', 'Satz': '定理', 'Zentriwinkel': '圆心角',
        'Beweisidee zeigen': '显示证明思路',
        'Satz des Thales: Dreieck über dem Durchmesser': '泰勒斯定理：以直径为边的三角形',
        'Peripheriewinkel und Zentriwinkel über einem Kreisbogen': '同一段弧所对的圆周角和圆心角',
        'Sehnenviereck mit seinen vier Winkeln': '圆内接四边形及其四个角',
        '$\\alpha$ bei $A$ und bei $C$': '$A$ 处和 $C$ 处的 $\\alpha$', '$\\beta$ bei $B$ und bei $C$': '$B$ 处和 $C$ 处的 $\\beta$',
        // konstruktion7 (the circle k stays k; the steps are whole list items)
        'Tangenten von P': '过 P 作切线', 'Dreieck aus c, α, β': '由 c、α、β 作三角形', 'Tangenten an zwei Kreise': '两圆的公切线',
        'Konstruktion': '作图', '◀ Zurück': '◀ 上一步', 'Weiter ▶': '下一步 ▶', 'Alle Schritte': '全部步骤', 'Von vorn': '从头开始', 'Nächster Schritt': '下一步',
        'Winkel $\\alpha$': '角 $\\alpha$', 'Winkel $\\beta$': '角 $\\beta$',
        'Konstruktion der Tangenten von einem Punkt an einen Kreis': '过圆外一点作圆的切线',
        'Konstruktion eines Dreiecks aus einer Seite und zwei Winkeln': '已知一边和两角作三角形',
        'Konstruktion der gemeinsamen Tangenten an zwei Kreise': '作两圆的公切线',
        'Gegeben sind ein Kreis $k$ um $M$ mit $r = 2$ cm und ein Punkt $P$ außerhalb von $k$.':
            '已知以 $M$ 为圆心、$r = 2$ cm 的圆 $k$ 和 $k$ 外一点 $P$。',
        'Verbinde $M$ und $P$.': '连接 $M$ 和 $P$。',
        'Konstruiere die Mittelsenkrechte von $\\overline{MP}$: zwei Kreisbögen um $M$ und $P$ mit demselben Radius. Sie schneidet $\\overline{MP}$ im Mittelpunkt $H$.':
            '作线段 $\\overline{MP}$ 的垂直平分线：分别以 $M$ 和 $P$ 为圆心、以相同的半径画两段弧。垂直平分线与 $\\overline{MP}$ 交于中点 $H$。',
        'Zeichne den Kreis um $H$ durch $M$ und $P$, den Thaleskreis über $\\overline{MP}$.': '以 $H$ 为圆心画经过 $M$ 和 $P$ 的圆，即以 $\\overline{MP}$ 为直径的泰勒斯圆。',
        'Er schneidet $k$ in $B_1$ und $B_2$. Nach dem Satz des Thales sind die Winkel $\\angle MB_1P$ und $\\angle MB_2P$ rechte Winkel.':
            '它与 $k$ 交于 $B_1$ 和 $B_2$。根据泰勒斯定理，$\\angle MB_1P$ 和 $\\angle MB_2P$ 都是直角。',
        'Die Geraden $PB_1$ und $PB_2$ stehen in $B_1$ und $B_2$ senkrecht auf dem Radius: Das sind die beiden Tangenten von $P$ an $k$.':
            '直线 $PB_1$ 和 $PB_2$ 分别在 $B_1$ 和 $B_2$ 处与半径垂直：它们就是过 $P$ 所作的 $k$ 的两条切线。',
        'Fertige eine Planfigur an und markiere, was gegeben ist: $c = 6$ cm, $\\alpha$ und $\\beta$. Das ist der Fall WSW.':
            '画一个草图，标出已知条件：$c = 6$ cm、$\\alpha$ 和 $\\beta$。这是“角边角”（ASA）的情形。',
        'Zeichne die Strecke $\\overline{AB}$ mit $c = 6$ cm.': '画线段 $\\overline{AB}$，使 $c = 6$ cm。',
        'Trage in $A$ den Winkel $\\alpha$ an.': '在 $A$ 处作角 $\\alpha$。', 'Trage in $B$ den Winkel $\\beta$ an.': '在 $B$ 处作角 $\\beta$。',
        'Die freien Schenkel schneiden sich im Punkt $C$.': '两个角的另一边相交于点 $C$。',
        'Zeichne das Dreieck $ABC$. Probe: Miss $\\gamma$ und vergleiche mit $180^\\circ - \\alpha - \\beta$.':
            '画出三角形 $ABC$。检验：量出 $\\gamma$，与 $180^\\circ - \\alpha - \\beta$ 比较。',
        'Gegeben sind $k_1$ um $M_1$ mit $r_1 = 2$ cm und $k_2$ um $M_2$ mit $r_2 = 1$ cm. Gesucht sind die beiden gemeinsamen äußeren Tangenten.':
            '已知以 $M_1$ 为圆心、$r_1 = 2$ cm 的圆 $k_1$ 和以 $M_2$ 为圆心、$r_2 = 1$ cm 的圆 $k_2$。求作两条外公切线。',
        'Zeichne den Hilfskreis $h$ um $M_1$ mit dem Radius $r_1 - r_2 = 1$ cm.': '以 $M_1$ 为圆心、$r_1 - r_2 = 1$ cm 为半径画辅助圆 $h$。',
        'Konstruiere die Tangenten von $M_2$ an $h$ wie bei „Tangenten von P“: Der Thaleskreis über $\\overline{M_1M_2}$ schneidet $h$ in $T_1$ und $T_2$.':
            '像“过 P 作切线”那样过 $M_2$ 作 $h$ 的切线：以 $\\overline{M_1M_2}$ 为直径的泰勒斯圆与 $h$ 交于 $T_1$ 和 $T_2$。',
        'Verlängere $M_1T_1$ und $M_1T_2$ bis zum Kreis $k_1$: die Berührungspunkte $B_1$ und $B_2$.':
            '延长 $M_1T_1$ 和 $M_1T_2$，与圆 $k_1$ 相交：得到切点 $B_1$ 和 $B_2$。',
        'Verschiebe die Hilfstangenten um $r_2$ nach außen: Die Parallelen durch $B_1$ und $B_2$ sind die gemeinsamen Tangenten. Sie berühren $k_2$ dort, wo der Radius senkrecht auf ihnen steht.':
            '把辅助切线向外平移 $r_2$：过 $B_1$ 和 $B_2$ 的平行线就是公切线。它们在半径与它们垂直的地方与 $k_2$ 相切。',
        'Du kannst $P$ verschieben, in jedem Schritt.': '每一步都可以移动 $P$。', 'Du kannst $M_2$ verschieben, in jedem Schritt.': '每一步都可以移动 $M_2$。',
        // zahlengerade7 (Betrag = 绝对值, Gegenzahl = 相反数; "Start" is a phrase)
        'Gegenzahlen': '相反数', 'Addieren': '加法', 'Subtrahieren': '减法', 'Rechenart': '运算',
        'erste Zahl $a$': '第一个数 $a$', 'zweite Zahl $b$': '第二个数 $b$',
        'Zieh die Punkte $a$ und $b$ auf der Zahlengeraden. Sie rasten in halben Schritten ein.': '在数轴上拖动点 $a$ 和 $b$。它们每次移动半个单位。',
        'Zahlengerade mit rationalen Zahlen': '标有有理数的数轴', 'Rechnen als Bewegung auf der Zahlengeraden': '把运算看作在数轴上的移动',
        'Betrag:': '绝对值：', ', der Abstand von der Null · Gegenzahl:': '，即到原点的距离 · 相反数：', ', gespiegelt an der Null': '，即关于原点对称的数',
        'Eine positive Zahl addieren: nach rechts. Eine negative Zahl addieren: nach links.': '加一个正数：向右移。加一个负数：向左移。',
        // zahlbereiche7 (ℕ with 0; gebrochene Zahlen ℚ⁺ = 非负分数, the fractions without a minus sign; the same words as zahlen.js)
        'Wohin gehört die Zahl?': '这个数属于哪里？', 'Nächste Zahl': '下一个数', 'DIE ZAHL': '这个数',
        '$\\mathbb{Z}$, aber nicht $\\mathbb{N}$': '属于 $\\mathbb{Z}$，但不属于 $\\mathbb{N}$', '$\\mathbb{Q}^+$, aber nicht $\\mathbb{N}$': '属于 $\\mathbb{Q}^+$，但不属于 $\\mathbb{N}$',
        'nur $\\mathbb{Q}$': '只属于 $\\mathbb{Q}$', 'Nur das Bild': '只看图', 'Teilmengen': '子集', 'Schnittmenge': '交集', 'Vereinigung': '并集', 'Mengen': '集合',
        'rationale Zahlen': '有理数', 'ganze Zahlen': '整数', 'gebrochene Zahlen': '非负分数', 'natürliche': '自然数',
        'Mengendiagramm: natürliche, ganze, gebrochene und rationale Zahlen': '集合图：自然数、整数、非负分数和有理数',
        'In welchen Teil des Bildes gehört sie? Tippe auf einen Knopf oder ins Bild.': '它属于图中的哪一部分？点一个按钮，或者直接点图。',
        'Die <b>ganzen</b> Zahlen $\\mathbb{Z}$ und die <b>gebrochenen</b> Zahlen $\\mathbb{Q}^+$ überlappen sich. Im Überlapp liegen die <b>natürlichen</b> Zahlen $\\mathbb{N}$. Alles zusammen liegt in den <b>rationalen</b> Zahlen $\\mathbb{Q}$.':
            '<b>整数</b> $\\mathbb{Z}$ 和<b>非负分数</b> $\\mathbb{Q}^+$ 有重叠部分。重叠的部分是<b>自然数</b> $\\mathbb{N}$。它们合在一起都属于<b>有理数</b> $\\mathbb{Q}$。',
        // vorzeichen7 (Potenz = 乘方; the switch "Potenzen" is a rule)
        'Multiplizieren': '乘法', 'Muster': '规律', 'erster Faktor': '第一个因数', 'Nächste Zeile': '下一行',
        'positiv': '正', 'negativ': '负', 'Die Ergebnisse auf der Zahlengeraden': '数轴上的结果',
        'Wie geht das Muster weiter? Überlege, bevor du die nächste Zeile aufdeckst.': '规律怎样继续下去？先想一想，再打开下一行。',
        'Plus mal minus ergibt minus.': '正数乘负数得负数。', 'Minus mal minus ergibt plus. Minus mal plus ergibt minus.': '负数乘负数得正数。负数乘正数得负数。',
        'Gerader Exponent: positiv. Ungerader Exponent: negativ. Denn je zwei Minuszeichen heben sich auf.': '指数是偶数：结果为正。指数是奇数：结果为负。因为每两个负号互相抵消。',
        'Vorsicht: $-2^2 = -(2 \\cdot 2) = -4$, aber $(-2)^2 = 4$. Die Klammer entscheidet.': '注意：$-2^2 = -(2 \\cdot 2) = -4$，而 $(-2)^2 = 4$。括号决定结果。',
        'Start': '起点',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            '一架平衡的天平：左边是三个盒子 x 和两个砝码，右边是一个盒子 x 和六个砝码',
        // umstellen7 (perimeter u, density ϱ as the German widget writes them; the buttons "nach $b$" show only the letter)
        'Rechteck': '矩形', 'Umfang': '周长', 'Geschwindigkeit': '速度', 'Pyramide': '棱锥', 'Formel': '公式', 'Dichte': '密度',
        '⇄ Seiten tauschen': '⇄ 交换两边', 'umstellen nach': '求出',
        // prozent7 (Grundwert = 基准量 G, Prozentwert = 比较量 W, Prozentsatz = 百分率 p %, as pruefung-zh; the sentences with numbers are rules)
        'Grundwert $G$': '基准量 $G$', 'Prozentsatz $p\\,\\%$': '百分率 $p\\%$', 'Änderung um': '变化',
        'Danach um denselben Prozentsatz zurück': '然后按同样的百分率变回去', 'Balken vor und nach der Änderung': '变化前后的长条',
        'Die drei Grundaufgaben:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$':
            '三种基本问题：<br>$W = p\\% \\cdot G$ · $p\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\%}$',
        'Neuer Wert:': '新的值：',
        // diagramm7 (Säulen- / Linien- / Kreisdiagramm = 条形 / 折线 / 扇形统计图; the names of the class election stay German)
        'Wie kommst du zur Schule? Umfrage in einer Klasse': '你怎样上学？一个班级里的调查', 'Antworten': '回答', 'zu Fuß': '步行',
        'Fahrrad': '自行车', 'Bus, Bahn': '公交车、火车', 'Auto': '汽车', 'Klassensprecherwahl: Stimmen': '班长选举：票数', 'Stimmen': '票数',
        'Höhe einer Sonnenblume, jede Woche gemessen': '每周测量一次的一株向日葵的高度',
        'Säulendiagramm': '条形统计图', 'Liniendiagramm': '折线统计图', 'Kreisdiagramm': '扇形统计图', 'Diagramm': '统计图',
        'Woche': '周', 'Winkel': '圆心角', 'Anteil': '所占比例', 'weniger': '减少', 'mehr': '增加',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            '这里不适合用折线统计图：各个类别没有先后顺序，它们之间也没有中间值。',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            '这里不适合用扇形统计图：它表示各部分占总体的百分比。把各周的高度加起来并不能得到一个有意义的总体。',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': '折线统计图是合适的：它表示一个量随时间怎样变化。',
        // schraegbild7 (Schrägbild = 直观图 (斜二测画法), Zweitafelbild = 两视图: Aufriss / Grundriss = 主视图 / 俯视图, Rissachse = 投影轴 x₁₂,
        // Ordnungslinie = 投影连线, wahre Länge = 实长; the apex S and the letters M, O, u, h_s stay as the German widget writes them)
        'Schrägbild': '直观图', 'Zweitafelbild': '两视图', 'Wahre Länge': '实长', 'Darstellung': '显示方式', 'Körper': '几何体',
        'Kante $b$': '棱长 $b$', 'Deckkante $b$': '上底边长 $b$', 'Breite $b$': '宽 $b$', 'Grundkante $a$': '底面边长 $a$', 'Höhe $h$': '高 $h$',
        'AUFRISS': '主视图', 'GRUNDRISS': '俯视图', 'Stoff': '材料', 'Fichtenholz': '云杉木', 'Glas': '玻璃', 'Stahl': '钢',
        // faltnetz7
        'Falten': '折叠', '▶ Zusammenfalten': '▶ 折起来', '◀ Auffalten': '◀ 展开', 'Ein Netz faltet sich zu einem Körper': '一个展开图折成一个几何体',
        // drittel7
        'Zusammenschieben': '拼合', '▶ Zusammenschieben': '▶ 拼起来', '◀ Auseinander': '◀ 分开',
        'Drei gleiche Pyramiden ergeben einen Würfel': '三个完全相同的棱锥拼成一个正方体',
        'Der Würfel hat die Kantenlänge $a$. Alle drei Pyramiden haben ihre Spitze in derselben Würfelecke. Jede hat ein Quadrat mit $G = a^2$ als Grundfläche und die Höhe $h = a$.':
            '正方体的棱长为 $a$。三个棱锥的顶点都在正方体的同一个顶点上。每个棱锥的底面都是面积 $G = a^2$ 的正方形，高都是 $h = a$。',
        '$V_{\\text{Pyramide}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$': '$V_{\\text{棱锥}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$',
        // eckenwinkel7 (regular polygons around one vertex)
        'Dreiecke': '三角形', 'Quadrate': '正方形', 'Fünfecke': '五边形', 'Sechsecke': '六边形', 'Vieleck': '多边形', 'Anzahl an der Ecke': '一个顶点处的个数', 'flach': '平铺',
        'Genau $360^\\circ$: Die Vielecke liegen flach in der Ebene, ein Parkett. Eine Ecke eines Körpers entsteht nicht.':
            '恰好 $360^\\circ$：这些多边形平铺在平面上，形成密铺。不能形成几何体的一个顶点。',
        'Mehr als $360^\\circ$: Die Vielecke überlappen sich. Daraus lässt sich keine Ecke falten.': '超过 $360^\\circ$：这些多边形会互相重叠。不能由它们折出一个顶点。',
        'Spalten: wie viele Vielecke an einer Ecke. Genau fünf Felder haben ein Häkchen: Es gibt genau fünf platonische Körper.':
            '列：一个顶点处有几个多边形。恰好有五个格子打了勾：正多面体（柏拉图立体）恰好有五种。',
        // book zh-18 mathe9-zh (copied with this file from the branch that wrote it; own keys below):
        // book zh-17 mathe8-zh (copied with this file from the branch that wrote it; own keys below):
        // check helpers for mathe8 (pages without stochastik.js): 'Würfel' of the module data as js/buch-zh/stochastik.js, a class name
        'Würfel': '骰子',
        'b-canvasbox vk-stage': 'b-canvasbox vk-stage',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book zh-11 mathegy7-zh:
        // kreisgerade7: the first line of the output
        ['$r = 3\\,\\text{cm}$ · Abstand der Geraden vom Mittelpunkt: $d \\approx ', '$r = 3\\,\\text{cm}$ · 圆心到直线的距离：$d \\approx '],
        // kreiswinkel7: the theorems in bold and the proof ideas, one piece per line of the widget source
        ['<b>Satz des Thales:</b> Liegt $C$ auf dem Kreis über dem Durchmesser $\\overline{AB}$, so ist der Winkel bei $C$ ein rechter Winkel.',
            '<b>泰勒斯定理：</b>如果 $C$ 在以 $\\overline{AB}$ 为直径的圆上，那么 $C$ 处的角是直角。'],
        ['Die Strecke $\\overline{MC}$ teilt das Dreieck in zwei <b>gleichschenklige</b> Dreiecke, denn $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. ',
            '线段 $\\overline{MC}$ 把三角形分成两个<b>等腰</b>三角形，因为 $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$。'],
        ['Ihre Basiswinkel sind gleich: ', '它们的底角相等：'],
        ['Winkelsumme: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, also $\\gamma = \\alpha + \\beta = 90^\\circ$.',
            '内角和：$\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$，所以 $\\gamma = \\alpha + \\beta = 90^\\circ$。'],
        ['<b>Zentri-Peripheriewinkelsatz:</b> Der Zentriwinkel ist doppelt so groß wie jeder Peripheriewinkel über demselben Bogen. ',
            '<b>圆周角定理：</b>同一段弧所对的圆心角是每个圆周角的两倍。'],
        ['<b>Peripheriewinkelsatz:</b> Alle Peripheriewinkel über demselben Bogen sind gleich groß. Zieh $P$ auf seinem Bogen hin und her.',
            '<b>圆周角定理的推论：</b>同一段弧所对的圆周角都相等。把 $P$ 在它所在的弧上来回拖动。'],
        ['Beweisidee: Der Durchmesser durch $P$ zerlegt die Figur in gleichschenklige Dreiecke mit der Spitze $M$. ',
            '证明思路：过 $P$ 的直径把图形分成以 $M$ 为顶点的等腰三角形。'],
        ['An jedem ist der Außenwinkel bei $M$ doppelt so groß wie ein Basiswinkel. Liegt $M$ nicht zwischen den Schenkeln, braucht der Beweis eine Fallunterscheidung.',
            '在每个等腰三角形中，$M$ 处的外角是一个底角的两倍。如果 $M$ 不在角的两边之间，证明就需要分情况讨论。'],
        ['<b>Satz über die Gegenwinkel im Sehnenviereck:</b> In einem Viereck, dessen Ecken auf einem Kreis liegen, ergänzen sich gegenüberliegende Winkel zu $180^\\circ$.',
            '<b>圆内接四边形的对角定理：</b>在顶点都在同一个圆上的四边形中，对角之和为 $180^\\circ$（对角互补）。'],
        ['Beweisidee: Die vier Radien zerlegen das Viereck in vier gleichschenklige Dreiecke. Jeder Winkel des Vierecks besteht aus zwei Basiswinkeln. ',
            '证明思路：四条半径把四边形分成四个等腰三角形。四边形的每个角都由两个底角组成。'],
        ['$\\alpha + \\gamma$ enthält jeden der vier verschiedenen Basiswinkel genau einmal, ebenso $\\beta + \\delta$. Beide Summen sind also gleich, zusammen $360^\\circ$, jede $180^\\circ$. ',
            '$\\alpha + \\gamma$ 恰好包含四种不同的底角各一次，$\\beta + \\delta$ 也是这样。所以两个和相等，合起来是 $360^\\circ$，各为 $180^\\circ$。'],
        ['(So einfach geht es, wenn $M$ im Viereck liegt.)', '（当 $M$ 在四边形内部时就这么简单。）'],
        // konstruktion7: the warning after "$\alpha + \beta = 190^\circ$"
        [': Die freien Schenkel schneiden sich nicht. Ein solches Dreieck gibt es nicht, denn die Winkelsumme im Dreieck beträgt $180^\\circ$.',
            '：两个角的另一边不相交。这样的三角形不存在，因为三角形的内角和是 $180^\\circ$。'],
        // zahlengerade7: order and distance (adding as a move is a rule)
        ['b$, denn $', 'b$，因为 $'], [' liegt weiter <b>links</b>.', ' 在更<b>左</b>边。'], ['Abstand von $a$ und $b$: $', '$a$ 与 $b$ 之间的距离：$'],
        ['Eine Zahl subtrahieren heißt ihre <b>Gegenzahl addieren</b>. ', '减去一个数，等于<b>加上这个数的相反数</b>。'],
        ['Minus mal minus: Wer $', '负负得正：减去 $'], ['$ abzieht, geht nach rechts.', '$ 的人向右走。'],
        // zahlbereiche7: why a number belongs to its set, the hint and the set operations
        ['<b>Richtig!</b> $', '<b>正确！</b>$'], ['eine natürliche Zahl', '一个自然数'], [', also natürlich', '，所以是自然数'],
        ['der Betrag von $-4$ ist $4$', '$-4$ 的绝对值是 $4$'], ['ganz und negativ', '是整数，而且是负数'], ['ein Bruch ohne Minuszeichen', '一个没有负号的分数'],
        ['zwischen 2 und 3, nicht ganz', '在 2 和 3 之间，不是整数'], ['negativ und nicht ganz', '是负数，而且不是整数'],
        ['Noch nicht. Tipp: ', '还不对。提示：'], ['Hat die Zahl ein Minuszeichen, wenn du sie ausrechnest?', '把这个数算出来，它有负号吗？'],
        ['Rechne die Zahl zuerst aus. Ist sie ganz?', '先把这个数算出来。它是整数吗？'],
        ['<b>Teilmenge:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ und $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Jede natürliche Zahl ist auch eine ganze Zahl, aber nicht umgekehrt: $-3 \\in \\mathbb{Z}$, aber $-3 \\notin \\mathbb{N}$.',
            '<b>子集：</b>$\\mathbb{N} \\subset \\mathbb{Z}$，$\\mathbb{N} \\subset \\mathbb{Q}^+$，$\\mathbb{Z} \\subset \\mathbb{Q}$，$\\mathbb{Q}^+ \\subset \\mathbb{Q}$。每个自然数也都是整数，但反过来不成立：$-3 \\in \\mathbb{Z}$，但 $-3 \\notin \\mathbb{N}$。'],
        ['<b>Schnittmenge:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Das sind die Zahlen, die in beiden Mengen liegen: ganz <b>und</b> ohne Minuszeichen.',
            '<b>交集：</b>$\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$。这是同时属于两个集合的数：是整数，<b>并且</b>没有负号。'],
        ['<b>Vereinigungsmenge:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ enthält alle Zahlen, die in mindestens einer der beiden Mengen liegen. Das ist noch nicht ganz $\\mathbb{Q}$: $-\\tfrac12$ liegt in keiner von beiden.',
            '<b>并集：</b>$\\mathbb{Z} \\cup \\mathbb{Q}^+$ 包含至少属于两个集合之一的所有数。这还不是整个 $\\mathbb{Q}$：$-\\tfrac12$ 不属于其中任何一个。'],
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', '完成。代入数值：'], ['. Probe: ', '。检验：'], ['Stahl, $', '钢，$'], ['Wasser, $', '水，$'],
        // prozent7: the bars, the check, the way back
        ['vorher ', '变化前 '], ['nachher ', '变化后 '], ['zurück ', '变回 '], ['Probe: $', '检验：$'],
        ['Zurückrechnen auf den Grundwert: $', '倒推基准量：$'],
        // diagramm7: the chart title in bold above the table
        ['Wie kommst du zur Schule? Umfrage in einer Klasse', '你怎样上学？一个班级里的调查'],
        ['Klassensprecherwahl: Stimmen', '班长选举：票数'], ['Höhe einer Sonnenblume, jede Woche gemessen', '每周测量一次的一株向日葵的高度'],
        // schraegbild7: the counts under the name of the solid, the three representations
        [' · Ecken $', ' · 顶点数 $'], ['$ · Kanten $', '$ · 棱数 $'], ['$ · Flächen $', '$ · 面数 $'],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>直观图（斜二测画法）：</b>向后延伸的棱画成与水平方向成 $45^\\circ$ 角，长度缩短为原来的<b>一半</b>。其他所有的棱都保持实长。看不见的棱画成虚线。'],
        ['<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. ',
            '<b>主视图</b>（上方）：从前面看几何体。<b>俯视图</b>（下方）：从上面看。互相对应的点在一条与投影轴 $x_{12}$ 垂直的<b>投影连线</b>上。'],
        ['Bezeichnung: $A\'$ im Grundriss, $A\'\'$ im Aufriss.', '记法：俯视图中记作 $A\'$，主视图中记作 $A\'\'$。'],
        ['Gemessen: $\\overline{SB} \\approx ', '量得：$\\overline{SB} \\approx '],
        // schraegbild7 with data-calc
        ['$h_s$ ist die Höhe einer Seitenfläche, hier gemessen: $h_s \\approx ', '$h_s$ 是侧面的高（斜高），这里量得：$h_s \\approx '],
        ['$: Ergänze den Stumpf zur ganzen Pyramide (Höhe $', '$：把棱台补成完整的棱锥（高为 $'], ['$ cm) und ziehe die kleine Spitze ab.', '$ cm），再减去上面的小棱锥。'],
        // faltnetz7: Euler with the German letters e, k, f (Ecken, Kanten, Flächen), named once in the chapter
        ['Ecken $e = ', '顶点数 $e = '], ['$ · Kanten $k = ', '$ · 棱数 $k = '], ['$ · Flächen $f = ', '$ · 面数 $f = '],
        // drittel7
        ['Drei gleiche Pyramiden füllen den Würfel: $3 \\cdot V_{\\text{Pyramide}} = a^3$, also', '三个完全相同的棱锥填满正方体：$3 \\cdot V_{\\text{棱锥}} = a^3$，所以'],
        // eckenwinkel7
        ['Jeder Innenwinkel: $', '每个内角：$'], ['^\\circ$ · an der Ecke: $', '^\\circ$ · 在顶点处：$'],
        ['Weniger als $360^\\circ$: Klappt man die Lücke zu, entsteht eine räumliche Ecke. ', '小于 $360^\\circ$：把缺口合上，就形成一个空间中的顶点。'],
        // book zh-18 mathe9-zh (copied with this file from the branch that wrote it; own keys below):
        // book zh-17 mathe8-zh (copied with this file from the branch that wrote it; own keys below):
        // umstellen7: the source pieces of the instruction the zh-11 rule translates whole (check helpers)
        ['nach $', '求 $'],
        ['Die Formel $', '把公式 $'],
        ['$ nach $', '$ 变形，求出 $'],
        ['$ umstellen: auf <b>beiden</b> Seiten dasselbe tun, bis $', '$：在等式<b>两边</b>做同样的运算，直到 $'],
        ['$ allein steht.', '$ 单独在一边。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the division sign ÷ of Chinese schools in the formulas the widgets write ("3{,}6 : 0{,}4", "(-12) : 4"); only inside TeX,
        // so the term buttons of termbaum8 (their own rule in gy8.js) and a map scale 1 : 1000 keep their colon
        [/\$[^$]*\$/g, t => t.replace(/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div ')],
        // the cube of BODY: the button of faltnetz7 (followed by the next solid, never by the die of other modules),
        // the name in bold before the counts ("<b>Würfel</b> · Ecken", "<b>Würfel</b>: 6 Vierecke")
        [/(data-v="wuerfel">)(?:Würfel|骰子|\u0003\d+\u0004)(?=<\/button><button type="button" data-v="(?:quader|oktaeder)">)/g, '$1正方体'],
        [/<b>(?:Würfel|骰子)<\/b>(?= · (?:Ecken|顶点数)|: |：)/g, '<b>正方体</b>'],
        // the operation behind the bar of an equation (umstellen7, and the waage of js/buch-gleichungen.js on the same pages): "\big|\; :4" → "\big|\; \div 4"
        [/\\big\|\\; :/g, '\\big|\\; \\div '],
        // decimal commas that a widget writes by hand into an SVG label ("−7,5" on the hero number line) → a decimal point
        [/(>−?\d+),(\d+<)/g, '$1.$2'],
        // prisms and pyramids with data-calc (schraegbild7): \text{groß} / \text{klein} of the frustum
        [/\\text\{groß\}/g, '\\text{大}'], [/\\text\{klein\}/g, '\\text{小}'],
        // book zh-11 mathegy7-zh:
        // kreisgerade7: the three cases in Chinese word order, the chord S₁S₂
        [/\$d > r\$: Die Gerade hat <b>keinen<\/b> Punkt mit dem Kreis gemeinsam\. Sie ist eine (<b [^>]*>)Passante<\/b>\./g,
            '$$d > r$$：直线与圆<b>没有</b>公共点。直线与圆$1相离</b>。'],
        [/\$d = r\$: Die Gerade hat <b>genau einen<\/b> Punkt \$B\$ mit dem Kreis gemeinsam, den Berührungspunkt\. Sie ist eine (<b [^>]*>)Tangente<\/b>\. Der Radius \$\\overline\{MB\}\$ steht senkrecht auf ihr\./g,
            '$$d = r$$：直线与圆<b>只有一个</b>公共点 $$B$$，即切点。这条直线是圆的$1切线</b>。半径 $$\\overline{MB}$$ 与它垂直。'],
        [/\$d < r\$: Die Gerade schneidet den Kreis in <b>zwei<\/b> Punkten \$S_1\$ und \$S_2\$\. Sie ist eine (<b [^>]*>)Sekante<\/b>\. Die Strecke \$\\overline\{S_1S_2\}\$ ist eine <b>Sehne<\/b>, hier etwa \$([^$]*)\$ lang\./g,
            '$$d < r$$：直线与圆交于<b>两</b>点 $$S_1$$ 和 $$S_2$$。这条直线是圆的$1割线</b>。线段 $$\\overline{S_1S_2}$$ 是一条<b>弦</b>，这里长约 $$$2$$。'],
        [/ Die Sekante geht durch \$M\$: Die Sehne ist ein Durchmesser\./g, '割线经过 $$M$$：这条弦是直径。'],
        // dreieckkreise7: the aria label of the switch, the two sentences with the coloured lines
        [/^Kreis$/, '圆'],
        [/Die drei (<span class="g-cy">)(?:Mittelsenkrechten|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$U\$\. Er ist von allen drei Ecken gleich weit entfernt:/g,
            '三条$1垂直平分线$2相交于一点 $$U$$。它到三个顶点的距离相等：'],
        [/Die drei (<span class="g-cy">)(?:Winkelhalbierenden|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$I\$\. Er hat von allen drei <b>Seiten<\/b> denselben Abstand:/g,
            '三条$1角平分线$2相交于一点 $$I$$。它到三条<b>边</b>的距离相等：'],
        // konstruktion7: "SCHRITT 2 VON 5"
        [/SCHRITT (\d+) VON (\d+)/g, '第 $1 步（共 $2 步）'],
        // zahlbereiche7: the colon after the number and the full stop before the count of the right answers
        [/(<b>Richtig!<\/b> \$[^$]*\$): /g, '$1：'], [/\. · Richtig: (\d+) von (\d+)/g, '。正确：$2 次中答对 $1 次'],
        // zahlbereiche7: "Richtig: 3 von 5" (as zahlen.js)
        [/Richtig: (\d+) von (\d+)/g, '正确：$2 次中答对 $1 次'],
        // zahlengerade7: "Start bei $-2$, dann $3$ nach <b>rechts</b>." as a move in Chinese word order
        [/Start bei \$([^$]*)\$, dann \$([^$]*)\$ nach <b>(rechts|links)<\/b>\./g, (m, a, e, d) => '从 $' + a + '$ 出发，再向<b>' + (d === 'rechts' ? '右' : '左') + '</b>移动 $' + e + '$。'],
        [/Start bei \$([^$]*)\$, dann \$([^$]*)\$ gar nicht\./g, '从 $$$1$$ 出发，不移动。'],
        // vorzeichen7: the switch "Potenzen" (乘方), the pattern sentence
        [/(data-v="potenz">)(?:Potenzen|\u0003\d+\u0004)(?=<\/button>)/g, '$1乘方'],
        [/Von Zeile zu Zeile wird das Ergebnis um 3 (kleiner|größer)\. Damit das Muster weitergeht, muss \$([^$]+)\$ sein\./g,
            (m, w, f) => '每往下一行，结果' + (w === 'kleiner' ? '减少' : '增加') + ' 3。要使规律继续下去，必须有 $' + f + '$。'],
        // umstellen7: the instruction, the buttons "nach $b$" → "$b$"
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g,
            '把公式 $$$1$$ 变形，求出 $$$2$$：在等式<b>两边</b>做同样的运算，直到 $$$3$$ 单独在一边。'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(<\/button>)/g, '$1$2$3'],
        // prozent7: the hundred square, the values (G, W, p %), increase "um" / "auf", the way back
        [/(\d+) von 100 Feldern/g, '100 个格子中的 $1 个'],
        [/^Hunderterfeld mit (\d+) gefärbten Feldern( und Prozentstreifen)?$/, (m, n, s) => '涂了 ' + n + ' 个格子的百格图' + (s ? '和百分比长条' : '')],
        [/Grundwert \$G = ([^$]+)\$ · Prozentsatz \$p\\,?\\% = ([^$]+)\$/g, '基准量 $$G = $1$$ · 百分率 $$p\\% = $2$$'],
        [/Prozentwert (<span class="g-lam">)\$W = (\d+)\\,?\\% \\text\{ von \} /g, '比较量 $1$$W = $2\\% \\times '],
        [/(Steigerung|Senkung) um \$(\d+)\\,?\\%\$ heißt (?:Steigerung|Senkung) <b>auf<\/b> \$(\d+)\\,?\\%\$\. Der Faktor ist \$/g,
            (m, k, a, b) => (k === 'Steigerung' ? '增加' : '减少') + ' $' + a + '\\%$，就是' + (k === 'Steigerung' ? '增加' : '减少') + '<b>到</b>原来的 $' + b + '\\%$。因数是 $'],
        [/(因数是 \$[^$]*\$)\./g, '$1。'],
        [/Danach um \$(\d+)\\,?\\%\$ (senken|erhöhen): /g, (m, p, v) => '然后' + (v === 'senken' ? '减少' : '增加') + ' $' + p + '\\%$：'],
        [/<b class="g-warn">Nicht<\/b> der alte Wert! Die zweiten \$(\d+)\\,?\\%\$ beziehen sich auf einen anderen Grundwert\./g,
            '<b class="g-warn">不是</b>原来的值！第二次的 $$$1\\%$$ 是相对于另一个基准量的。'],
        // diagramm7: the aria "<title> als Säulendiagramm" and the line under the table
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, c) => ({ 'Wie kommst du zur Schule? Umfrage in einer Klasse': '你怎样上学？一个班级里的调查',
            'Klassensprecherwahl: Stimmen': '班长选举：票数', 'Höhe einer Sonnenblume, jede Woche gemessen': '每周测量一次的一株向日葵的高度' }[t] || t) +
            '：' + ({ Säulendiagramm: '条形统计图', Liniendiagramm: '折线统计图', Kreisdiagramm: '扇形统计图' }[c])],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 ?% = 360°\. Im Kreisdiagramm gehören zu 1 ?% genau 3[,.]6°\./g,
            (m, n, u) => '合计：' + n + (u === 'Antworten' ? ' 个回答' : ' 票') + ' = 100% = 360°。在扇形统计图中，1% 恰好对应 3.6°。'],
        // schraegbild7: the true length in Chinese word order, the trapezia of the frustum, the material of the mass, the aria
        [/Die Seitenkante (<span class="g-cy">)\$\\overline\{SB\}\$(<\/span>) liegt schräg im Raum\. In beiden Rissen erscheint sie <b>verkürzt<\/b>\. Drehe sie im Grundriss um \$S'\$, bis sie parallel zur Rissachse liegt: \$B_0'\$\. /g,
            '侧棱 $1$$\\overline{SB}$$$2 在空间中是倾斜的。在两个视图中它都<b>缩短</b>了。在俯视图中把它绕 $$S\'$$ 旋转，直到它与投影轴平行：$$B_0\'$$。'],
        [/Die Ordnungslinie führt zu \$B_0''\$\. Die Strecke (<span class="g-lam">)\$\\overline\{S''B_0''\}\$(<\/span>) zeigt die <b>wahre Länge<\/b>\./g,
            '投影连线通到 $$B_0\'\'$$。线段 $1$$\\overline{S\'\'B_0\'\'}$$$2 显示的就是<b>实长</b>。'],
        [/(hier gemessen: \$h_s \\approx [^$]*\$)\./g, '$1。'], [/(<\/span>)\.(<\/p>)/g, '$1。$2'],
        [/Die vier Seitenflächen sind Trapeze mit der Höhe \$h_s \\approx ([^$]+)\$\./g, '四个侧面是高为 $$h_s \\approx $1$$ 的梯形。'],
        [/Masse aus (Fichtenholz|Glas|Stahl) \(/g, (m, s) => ({ Fichtenholz: '用云杉木', Glas: '用玻璃', Stahl: '用钢' }[s]) + '制作时的质量（'],
        [/^(.+) im (Schrägbild|Zweitafelbild)$/, (m, b, v) => ({ 'Würfel': '正方体', 'Quader': '长方体', 'Dreiecksprisma': '三棱柱', 'Sechseckprisma': '六棱柱',
            'Quadratische Pyramide': '正四棱锥', 'Dreieckspyramide': '三棱锥', 'Pyramidenstumpf': '棱台' }[b] || b) + (v === 'Schrägbild' ? '的直观图' : '的两视图')],
        // faltnetz7: "6 Vierecke", "1 Viereck, 4 Dreiecke" after the name, the sentence about the regular solids
        [/(\d+) (Dreiecke?|Vierecke?|Fünfecke?|Sechsecke?)(?=, |<\/p>)/g, (m, n, w) => n + ' 个' + ({ Dreieck: '三角形', Viereck: '四边形', Fünfeck: '五边形',
            Sechseck: '六边形' }[w.replace(/e$/, '')])],
        [/(\d+ 个(?:三角形|四边形|五边形|六边形)), (?=\d+ 个)/g, '$1，'], [/(<p style="margin:0"><b>[^<]*<\/b>): (?=\d)/g, '$1：'],
        [/Alle Flächen sind gleiche regelmäßige (Dreiecke|Vierecke|Fünfecke|Sechsecke), an jeder Ecke stoßen (\d+) zusammen\./g, (m, w, n) => '所有的面都是全等的' +
            { Dreiecke: '正三角形', Vierecke: '正方形', Fünfecke: '正五边形', Sechsecke: '正六边形' }[w] + '，每个顶点处有 ' + n + ' 个面相交。'],
        // eckenwinkel7: "So ist das <b>Ikosaeder</b> gebaut.", the gap, the aria
        [/So ist (?:der|das) <b>([^<]+)<\/b> gebaut\./g, (m, s) => '<b>' + ({ 'Tetraeder': '正四面体', 'Würfel': '正方体', '骰子': '正方体', 'Oktaeder': '正八面体',
            'Dodekaeder': '正十二面体', 'Ikosaeder': '正二十面体' }[s] || s) + '</b>就是这样构成的。'],
        [/>Lücke (\d+)°</g, '>缺口 $1°<'],
        [/^(\d+) regelmäßige (\d+)-Ecke an einer Ecke$/, (m, n, k) => '一个顶点处有 ' + n + ' 个' + ({ 3: '正三角形', 4: '正方形', 5: '正五边形', 6: '正六边形' }[k] || '正 ' + k + ' 边形')],
        // book zh-18 mathe9-zh (copied with this file from the branch that wrote it; own keys below):
    ]
});
