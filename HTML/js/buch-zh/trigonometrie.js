/* js/buch-zh/trigonometrie.js — Chinese for the widgets of js/buch-trigonometrie.js.
 * Loaded by the Chinese editions right after js/buch-trigonometrie.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('trigonometrie', {
    word: {
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // the whole module (first Chinese book with the widgets of js/buch-trigonometrie.js); the letters stay (h_s, M, O, S, r)
        // Geo (the canvas of the triangle widgets)
        'Geometrische Figur': '几何图形', 'Dreieck': '三角形',
        // messkurve (MESS): the four measurements and their axes; Mittellage = 中线
        'Ebbe und Flut': '潮汐', 'Riesenrad': '摩天轮', 'EKG': '心电图', 'Sonnenflecken': '太阳黑子',
        't in h': 't/h', 't in min': 't/min', 't in s': 't/s', 'Jahr': '年份', 'Jahre': '年',
        'Wasserstand in m': '水位（m）', 'Höhe in m': '高度（m）', 'Spannung in mV': '电压（mV）', 'Fleckenzahl': '黑子数',
        'Wasserstand an einem Pegel an der Nordsee, bezogen auf das mittlere Niveau (vereinfachte Werte).':
        '北海一个水位站相对平均水平的水位（简化数值）。',
        'Höhe einer Gondel über dem Boden: Das Rad hat 50 m Durchmesser, die Achse liegt 27 m hoch, eine Umdrehung dauert 20 Minuten.':
        '一个座舱离地面的高度：摩天轮直径 50 m，轮轴高 27 m，转一圈需要 20 分钟。',
        'Ein Elektrokardiogramm zeichnet die elektrische Spannung am Herzen auf (vereinfachte Kurve). Periodisch, aber keine Sinuskurve.':
        '心电图记录心脏处的电压（简化曲线）。它是周期性的，但不是正弦曲线。',
        'Monatsmittel der Sonnenflecken als geglättetes Modell mit dem Zyklus von etwa 11 Jahren (vereinfachte Werte, nicht die Messreihe).':
        '太阳黑子的月平均数，用周期约为 11 年的平滑模型表示（简化数值，不是实测序列）。',
        // dreieckloeser (CASES): the congruence cases as in Chinese books (S 边, A 角) and the sliders
        'SSS': 'SSS', 'SWS': 'SAS', 'WSW': 'ASA', 'SSW': 'SSA',
        'Seite $a$': '边 $a$', 'Seite $b$': '边 $b$', 'Seite $c$': '边 $c$', 'Winkel $\\alpha$': '角 $\\alpha$', 'Winkel $\\beta$': '角 $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': '角 $\\alpha$（$a$ 的对角）',
        // titelbildgy10
        'Titelbild: eine Sinuswelle, eine Exponentialkurve, ein allgemeines Dreieck mit Umkreis und eine Zahlenfolge, die sich ihrem Grenzwert nähert':
        '封面图：一条正弦波，一条指数曲线，一个带外接圆的一般三角形，以及一个趋近于极限的数列',
        // messkurve
        'Messreihe': '测量数据', 'Marker auf zwei Hochpunkte': '把标记放到两个最高点上', 'Messkurve mit zwei verschiebbaren Markern': '带两个可移动标记的测量曲线',
        'Mittellage': '中线',
        // sinussatz, kosinussatz: the circumradius stays r
        'Höhe $h_c$': '高 $h_c$', 'Umkreis': '外接圆', 'Hilfslinie': '辅助线', 'Dreieck mit verschiebbaren Ecken': '顶点可移动的三角形',
        'Dreieck mit Quadraten über den drei Seiten': '三边上带正方形的三角形',
        // dreieckloeser: the step tags are the upper-case names
        'Gegeben': '已知', 'Das berechnete Dreieck': '算出的三角形',
        'Kosinussatz': '余弦定理', 'Sinussatz': '正弦定理', 'Winkelsumme': '内角和',
        'KOSINUSSATZ': '余弦定理', 'SINUSSATZ': '正弦定理', 'WINKELSUMME': '内角和',
        'Kein Dreieck: Jede Seite muss kürzer sein als die beiden anderen zusammen (Dreiecksungleichung).':
        '不能构成三角形：每条边都必须比另两边之和短（三角形不等式）。',
        // dreiecksflaeche
        'eingeschlossener Winkel $\\gamma$': '夹角 $\\gamma$', 'Dreieck aus zwei Seiten und dem eingeschlossenen Winkel': '由两边及其夹角确定的三角形',
        // tangensfunktion
        'Einheitskreis mit Tangente an der Stelle 1': '单位圆及其在 1 处的切线', 'Graph der Tangensfunktion mit Polstellen': '正切函数的图象及其极点',
        // pyramidekegel: Seitenhöhe = 斜高 h_s, Seitenkante = 侧棱 s, Mantellinie = 母线 s, apex S, M, O (shuyu.md)
        'Quadratische Pyramide': '正四棱锥', 'Kegel': '圆锥', 'Körper': '几何体',
        'Höhe – Seitenhöhe': '高 – 斜高', 'Höhe – Seitenkante': '高 – 侧棱', 'Höhe – Mantellinie': '高 – 母线',
        'Rechtwinkliges Dreieck': '直角三角形', 'Grundkante $a$': '底面边长 $a$', 'Radius $r$': '半径 $r$', 'Höhe $h$': '高 $h$',
    },
    phrase: [
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // dreieckloeser (CASES): what is given, after "Gegeben: "
        ['drei Seiten', '三条边'], ['zwei Seiten und der eingeschlossene Winkel', '两边及其夹角'],
        ['eine Seite und die beiden anliegenden Winkel', '一边及其两个邻角'],
        ['zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt', '两边及其中一边的对角'],
        // messkurve
        ['Abstand der Marker: <b>$', '标记之间的距离：<b>$'],
        ['</b> · Liegen beide Marker auf benachbarten Hochpunkten, ist das die <b>Periode</b>.', '</b> · 如果两个标记在相邻的最高点上，这就是<b>周期</b>。'],
        ['Größter Wert $', '最大值 $'], ['$, kleinster Wert $', '$，最小值 $'], [' · Amplitude $', ' · 振幅 $'],
        // sinussatz
        ['Die Höhe aus zwei Richtungen: ', '从两个方向算高：'], ['$ und $h_c = ', '$ 和 $h_c = '],
        ['$. Gleichsetzen und teilen ergibt $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.', '$。令两式相等再相除，得 $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$。'],
        ['Alle drei Quotienten sind so groß wie der <b>Durchmesser des Umkreises</b>: $2r = ', '三个商都等于<b>外接圆的直径</b>：$2r = '],
        // kosinussatz
        ['$: Der Korrekturterm ist null, es bleibt der <b>Satz des Pythagoras</b> $c^2 = a^2 + b^2$.', '$：修正项为零，剩下<b>勾股定理</b> $c^2 = a^2 + b^2$。'],
        [', das Quadrat über $c$ ist <b>kleiner</b> als die beiden anderen zusammen.', '，$c$ 上的正方形比另两个之和<b>小</b>。'],
        [', das Quadrat über $c$ ist <b>größer</b> als die beiden anderen zusammen.', '，$c$ 上的正方形比另两个之和<b>大</b>。'],
        [' Zieh $C$, bis der Winkel genau $90^\\circ$ hat.', ' 拖动 $C$，直到这个角恰好是 $90^\\circ$。'],
        // dreieckloeser
        ['Gegeben: ', '已知：'],
        ['. Die Bezeichnungen sind die üblichen: $a$ liegt $A$ gegenüber, $\\alpha$ liegt bei $A$.', '。采用通常的记法：$a$ 是 $A$ 的对边，$\\alpha$ 在 $A$ 处。'],
        ['Kein Dreieck: Die beiden Winkel sind zusammen schon $', '不能构成三角形：两个角之和已经是 $'], ['^\\circ$, für $\\gamma$ bleibt nichts übrig.', '^\\circ$，$\\gamma$ 什么也不剩了。'],
        ['\\text{ zu groß, }', '\\text{ 太大，}'],
        [' > 1$ ist unmöglich: Die Seite $a$ ist zu kurz, sie erreicht die andere Schenkellinie gar nicht. <b>Kein Dreieck.</b>', ' > 1$ 是不可能的：边 $a$ 太短，根本够不到角的另一边。<b>不能构成三角形。</b>'],
        ['<b>Zwei Dreiecke</b> passen zu den Angaben: Die Seite $a$ schneidet die Schenkellinie zweimal. Das ist der mehrdeutige Fall von SSW (der gegebene Winkel liegt der <b>kürzeren</b> Seite gegenüber).',
        '有<b>两个三角形</b>符合已知条件：边 $a$ 与角的另一边相交两次。这是 SSA 的多解情况（已知角是<b>较短</b>边的对角）。'],
        ['Genau <b>ein</b> Dreieck: Der Winkel liegt der <b>längeren</b> (oder gleich langen) Seite gegenüber, dann ist SSW eindeutig.',
        '恰有<b>一个</b>三角形：这个角是<b>较长</b>（或等长）边的对角，这时 SSA 是唯一确定的。'],
        ['Genau <b>ein</b> Dreieck: Hier berührt $a$ die Schenkellinie nur, das Dreieck ist rechtwinklig.', '恰有<b>一个</b>三角形：这里 $a$ 与角的另一边只相切，三角形是直角三角形。'],
        // dreiecksflaeche
        ['Höhe $h = ', '高 $h = '], ['$ Flächeneinheiten', '$ 面积单位'],
        [' · Bei $90^\\circ$ ist die Fläche am größten.', ' · 在 $90^\\circ$ 时面积最大。'], [' · Derselbe Flächeninhalt bei $', ' · 在 $'],
        ['^\\circ$, denn $', '^\\circ$ 时面积相同，因为 $'],
        // tangensfunktion
        ['$: Hier ist $\\cos\\alpha = 0$. Der Radius läuft parallel zur Tangente, $\\tan\\alpha$ ist <b>nicht definiert</b>. Der Graph hat eine <b>Polstelle</b>.',
        '$：这里 $\\cos\\alpha = 0$。半径与切线平行，$\\tan\\alpha$ <b>没有定义</b>。图象有一个<b>极点</b>。'],
        ['$ · Am Kreis: die Länge des Abschnitts auf der Tangente bei $x = 1$', '$ · 在圆上：$x = 1$ 处切线上截得的线段的长度'],
        [' (nach unten, also negativ)', '（向下，所以为负）'],
        // pyramidekegel
        ['Schrägbild einer quadratischen Pyramide', '正四棱锥的斜二测图'], ['Schrägbild eines Kegels', '圆锥的斜二测图'],
        [' mit einem rechtwinkligen Dreieck', '，带一个直角三角形'],
        ['Seitenhöhe $h_s = ', '斜高 $h_s = '], ['Neigungswinkel der Seitenfläche:', '侧面的倾斜角：'],
        ['Seitenkante $s = ', '侧棱 $s = '], ['$ mit der Diagonale $d = ', '$，其中对角线 $d = '],
        ['Neigungswinkel der Seitenkante:', '侧棱的倾斜角：'], ['Mantellinie $s = ', '母线 $s = '],
        ['Volumen $V = ', '体积 $V = '], ['$ · Oberfläche $O = ', '$ · 表面积 $O = '], ['$ · Mantel $M = ', '$ · 侧面积 $M = '],
        ['halber Öffnungswinkel:', '半顶角：'], ['$ · Öffnungswinkel $2', '$ · 顶角 $2'],
    ],
    rule: [
        // book zh-24b pruefung-zh (BLF, Vergleichsarbeit: blf-*, va-*):
        // messkurve: the unit after the distance of the markers (MESS: h, min, s, Jahre)
        [/\$ (h|min|Jahre)<\/b>/g, (m, u) => '$ ' + ({ h: '小时', min: '分钟', Jahre: '年' })[u] + '</b>'],
    ]
});
