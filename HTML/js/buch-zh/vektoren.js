/* js/buch-zh/vektoren.js — Chinese for the widgets of js/buch-vektoren.js.
 * Loaded by the Chinese editions right after js/buch-vektoren.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese (after the number rules of
 *           js/buch-zh.js: a key with a product of two numbers is written with \times, "2 \times 15")
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package zh-2 (31.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment line.
 * Vectors as 人教A版 (选择性必修第一册, 空间向量) writes them: 向量 · 位置向量 (Ortsvektor) · 向量 AB (Verbindungsvektor, no
 * term of its own: "终点减起点") · 模 / 长度 |a| (Betrag) · 零向量 0 · 相反向量 (Gegenvektor) · 数乘 (Vielfaches) ·
 * 数量积 a · b (Skalarprodukt, German a ∘ b) · 垂直 a ⊥ b (orthogonal). Points with commas A(2, −1, 1), also the bars
 * between the coordinate inputs "( 2 | -1 | 1 )"; column vectors as in the German book.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('vektoren', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // the 3D stage and the coordinate inputs
        'Räumliches Koordinatensystem': '空间直角坐标系', 'Ziehen zum Drehen': '拖动可旋转', 'Beispiele:': '示例：', '|': ',',
        // book zh-2 mathe12-zh:
        // raum-hero, raum3d (lb5-1): Ortsvektor = 位置向量, Verbindungsvektor = 向量 AB, Betrag = 模 (长度), Mittelpunkt = 中点 M,
        // Nullvektor = 零向量, Vielfaches = 数乘, Faktor = 系数 (as in lgs and funktionen)
        'Räumliches Koordinatensystem mit einem Punkt und seinem Ortsvektor': '空间直角坐标系中的一个点及其位置向量',
        'Punkte und Verbindungsvektor': '点与向量 AB', 'Summe und Differenz': '和与差', 'Vielfaches': '数乘',
        'Was wird gezeigt?': '显示内容', 'Mittelpunkt M zeigen': '显示中点 M', 'Summe oder Differenz': '和或差',
        'Faktor $r$': '系数 $r$',
        // skalarprodukt, viereck3d (lb5-2): Skalarprodukt = 数量积 (a · b, rule below), orthogonal = 垂直, spitz / stumpf = 锐角 /
        // 钝角, Raute = 菱形, Rechteck = 矩形, Viereck = 四边形
        'spitzer Winkel': '锐角', 'orthogonal': '垂直', 'stumpfer Winkel': '钝角', 'parallel': '平行',
        'Parallelogramm': '平行四边形', 'Rechteck': '矩形', 'Raute': '菱形', 'Quadrat': '正方形', 'Trapez': '梯形',
        // book zh-3 mathe13-zh:
        // gerade3d, ebene3d (wp1-1, wp1-2): Stützpunkt = 定点, Richtungs-/Spannvektor = 方向向量, Punktprobe = 点的检验,
        // Spurpunkt = 迹点 (与坐标平面 / 坐标轴的交点), Koordinatenform = 坐标方程; the letters (S for an intersection point) stay
        'Parameter $t$': '参数 $t$', 'keine': '无', 'Ebene und Normalenvektor': '平面与法向量', 'Liegt der Punkt in E?': '点在平面 E 内吗？',
        'Gerade schneidet Ebene': '直线与平面相交',
        // geradenlage (wp1-2): identisch = 重合, schneidend = 相交, windschief = 异面
        'identisch': '重合', 'schneidend': '相交', 'windschief': '异面',
        // pyramide (wp1-3): Grundfläche = 底面积 G, Mantel = 侧面积 M, Oberfläche = 表面积 O, Spitze = 顶点 S
        'Pyramide': '棱锥', 'Prisma (schief möglich)': '棱柱（可以是斜棱柱）', 'Körper': '几何体', 'Grundkante $a$': '底面边长 $a$',
        'Höhe $h$': '高 $h$', 'Verschiebung der Spitze in $x$': '顶点沿 $x$ 方向的平移',
        // book zh-7 mathefos12-zh:
        // lot3d (FOS 12, 1.4): presets and the slider (Lotgerade = 垂线, Lotfußpunkt = 垂足 F, Spiegelpunkt = 对称点 P′)
        'Punkt über E': '平面上方的点', 'Ursprung': '原点', 'Punkt unter E': '平面下方的点', 'Punkt in E': '平面内的点',
        'Konstante $d$ in $\\vec{n} \\circ \\vec{x} = d$': '常数 $d$（$\\vec{n} \\cdot \\vec{x} = d$）', 'Konstante $d$ in $\\vec{n} \\cdot \\vec{x} = d$': '常数 $d$（$\\vec{n} \\cdot \\vec{x} = d$）',
        // kreuzprodukt (FOS 12, 1.3): presets and the area switch (Vektorprodukt = 向量积)
        'zwei Vektoren': '两个向量', 'Dachfläche': '屋顶', 'in der x-y-Ebene': '在 xy 平面内', 'Dreieck': '三角形', 
        'Welche Fläche?': '哪种图形？',
        // kreuzprodukt (FOS 12, 1.3): the area switch
        'Flächeneinheiten': '面积单位',
        // zentralprojektion (FOS 12, W): Zentralprojektion = 中心投影, Fluchtpunkt = 灭点, Horizont = 视平线
        'Abstand des Auges $a$': '眼睛的距离 $a$', 'Horizont': '视平线',
        'Zieh den Fluchtpunkt V. Er liegt auf dem Horizont in Augenhöhe.': '拖动灭点 V。它位于与眼睛等高的视平线上。',
        'Zentralprojektion eines Quaders und einer Pfostenreihe mit Fluchtpunkt': '一个长方体和一排立柱的中心投影及其灭点',
        // book zh-5 mathe13lk-zh:
        // gerade3d, ebene3d (wp1-1, wp1-2): Stützpunkt = 定点, Richtungsvektor = 方向向量, Spannvektor = 方向向量 (of a plane), Punktprobe = 代入检验,
        // Spurpunkt = 迹点 S (the letters stay), Koordinatenform = 坐标方程
        // geradenlage (wp1-2): identisch = 重合, schneidend = 相交, windschief = 异面
        // pyramide (wp1-3): Grundfläche = 底面积 G, Mantel = 侧面积 M, Oberfläche = 表面积 O, Spitze = 顶点 S
        // lot3d (wp1-3): Lotgerade = 垂线, Lotfußpunkt = 垂足, Spiegelpunkt = 对称点
        'Spiegelpunkt P′ zeigen': '显示对称点 P′',
        'Der Normalenvektor darf nicht der Nullvektor sein.': '法向量不能是零向量。',
        // lot3d (wp1-3): the examples and the slider
        // book zh-8 mathegy12-zh:
        // kreuzprodukt (lb7-1): Vektorprodukt = 向量积 (as zh-7)
        // winkel3d (lb7-2): Schnittwinkel = 夹角 (直线与平面所成的角, 二面角 for two planes as 人教A版)
        'Gerade – Gerade': '直线与直线', 'stumpfe Vektoren': '夹角为钝角的向量', 'Gerade – Ebene': '直线与平面', 'schräg': '倾斜', 'Ebene – Ebene': '平面与平面',
        'Dach und Boden': '屋顶与地面', 'Welcher Winkel?': '哪个角？',
        'spitz': '锐角', 'senkrecht': '垂直',
        // lot3d (lb7-3): the keys are those of zh-5
        // book zh-23 mathegy12lk-zh:
        // winkel3d (lb8-2; keys of the tr-8 block, which zh has no block of yet): Schnittwinkel = 夹角
        'Gerade – Gerade': '直线 – 直线',
        'stumpfe Vektoren': '成钝角的向量',
        'Gerade – Ebene': '直线 – 平面',
        'Ebene – Ebene': '平面 – 平面',
        'Welcher Winkel?': '哪种夹角？',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // two formulas side by side in a result line: "$\vec{OA} = …$, $\vec{OB} = …$" → "…$，$…"
        ['$, $', '$，$'], ['$ und $', '$ 和 $'], [', also $', '，所以 $'],
        // book zh-2 mathe12-zh:
        // raum3d (the switch label is a piece of its <label> in the source)
        ['Mittelpunkt M zeigen', '显示中点 M'],
        ['Ortsvektoren $\\vec{OA} = ', '位置向量 $\\vec{OA} = '], ['$ · Verbindungsvektor $\\vec{AB}', '$ · 向量 $\\vec{AB}'],
        ['Länge: $|\\vec{AB}|', '长度：$|\\vec{AB}|'],
        ['Mittelpunkt: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, also $', '中点：$\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$，所以 $'],
        ['Subtrahieren heißt: den Gegenvektor $-\\vec{b}$ anhängen.', '减去 $\\vec{b}$，就是接上它的相反向量 $-\\vec{b}$。'],
        ['Addieren heißt: $\\vec{b}$ an die Spitze von $\\vec{a}$ hängen. Die Summe ist die Diagonale des Parallelogramms.',
            '相加，就是把 $\\vec{b}$ 的起点接到 $\\vec{a}$ 的终点。和向量是平行四边形的对角线。'],
        ['Ein negativer Faktor dreht die Richtung um.', '系数为负数时，方向变为相反。'], ['Mit $r = 0$ entsteht der Nullvektor.', '$r = 0$ 时得到零向量。'],
        [' Die Länge wird mit $|r| = ', '长度变为原来的 $|r| = '], ['$ multipliziert: $|r', '$ 倍：$|r'],
        // skalarprodukt, viereck3d
        ['<b>orthogonal</b>: $', '<b>垂直</b>：$'],
        [' (stumpf: das Skalarprodukt ist negativ)', '（钝角：数量积为负）'], [' (spitz: das Skalarprodukt ist positiv)', '（锐角：数量积为正）'],
        [' (parallel, gleiche Richtung)', '（平行，方向相同）'], ['Mit dem Nullvektor gibt es keinen Winkel.', '零向量的方向不确定，没有夹角。'],
        ['kein ebenes Viereck: Die vier Punkte liegen nicht in einer Ebene.', '不是平面四边形：这四个点不在同一个平面内。'],
        ['ein <b>Quadrat</b>', '是<b>正方形</b>。'], ['ein <b>Rechteck</b>', '是<b>矩形</b>。'], ['eine <b>Raute</b>', '是<b>菱形</b>。'],
        ['ein <b>Parallelogramm</b>', '是<b>平行四边形</b>。'], ['ein <b>Trapez</b> (ein Paar paralleler Seiten)', '是<b>梯形</b>（有一组对边平行）。'],
        ['ein allgemeines Viereck', '是一般四边形。'], ['$: gegenüberliegende Seiten parallel und gleich lang', '$：对边平行且相等'],
        ['$: rechter Winkel bei $A$', '$：$A$ 处是直角'], ['$: benachbarte Seiten gleich lang', '$：邻边相等'],
        ['$: Diagonalen senkrecht zueinander', '$：对角线互相垂直'], ['$ABCD$ ist ', '$ABCD$ '],
        // book zh-3 mathe13-zh:
        // gerade3d (wp1-1)
        ['Der Richtungsvektor darf nicht der Nullvektor sein.', '方向向量不能是零向量。'],
        ['Alle Zeilen liefern $t = ', '每一行都得到 $t = '], ['$, also <b>$Q \\in g$</b>.', '$，所以 <b>$Q \\in g$</b>。'],
        ['Die Zeilen liefern verschiedene Werte für $t$, also <b>$Q \\notin g$</b>.', '各行得到的 $t$ 值不同，所以 <b>$Q \\notin g$</b>。'],
        ['Spurpunkte: ', '迹点：'],
        // ebene3d (wp1-1, wp1-2)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel, sie spannen keine Ebene auf.', '$\\vec{u}$ 与 $\\vec{v}$ 平行，它们不能确定一个平面。'],
        ['Normalenvektor $\\vec{n} = ', '法向量 $\\vec{n} = '], ['$ · Koordinatenform: $', '$ · 坐标方程：$'],
        ['Spurpunkte mit den Achsen: ', '迹点（与坐标轴的交点）：'], ['Punktprobe: $', '点的检验：$'], ['$: <b>$Q$ liegt in $E$</b>.', '$：<b>点 $Q$ 在平面 $E$ 内</b>。'],
        ['$: <b>$Q$ liegt nicht in $E$</b>. Abstand $\\approx ', '$：<b>点 $Q$ 不在平面 $E$ 内</b>。距离 $\\approx '],
        [': Die Gerade ist parallel zur Ebene ', '：直线与平面平行，'], ['und liegt in ihr.', '并且在平面内。'], ['und schneidet sie nicht.', '并且与平面没有公共点。'],
        ['Einsetzen von $g$ in $E$: $t = ', '把 $g$ 代入 $E$：$t = '], ['$, Schnittpunkt $S(', '$，交点 $S('], [' · Schnittwinkel: $', ' · 夹角：$'],
        // geradenlage (wp1-2)
        ['Richtungsvektoren dürfen nicht der Nullvektor sein.', '方向向量不能是零向量。'],
        ['Die Richtungsvektoren sind parallel ($\\vec{v} = ', '两个方向向量平行（$\\vec{v} = '],
        ['Der Stützpunkt $Q$ liegt auf $g$: <b>identisch</b>.', '定点 $Q$ 在 $g$ 上：<b>重合</b>。'],
        ['Der Stützpunkt $Q$ liegt nicht auf $g$: <b>echt parallel</b>.', '定点 $Q$ 不在 $g$ 上：<b>平行</b>（不重合）。'],
        ['Nicht parallel. Gleichsetzen ergibt $t = ', '不平行。联立方程得 $t = '],
        ['Nicht parallel und das Gleichungssystem hat keine Lösung: <b>windschief</b>. Kürzester Abstand (rot gestrichelt) $\\approx ',
            '不平行，并且方程组无解：<b>异面</b>。最短距离（红色虚线）$\\approx '],
        // pyramide (wp1-3)
        ['Grundfläche $G = ', '底面积 $G = '], ['$, Spitze $S(', '$，顶点 $S('], ['$, Höhe $h = ', '$，高 $h = '], ['$ (rot)', '$（红色）'],
        ['Volumen $V = ', '体积 $V = '], ['$ · Mantel (4 Dreiecke, je $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx ', '$ · 侧面积 $M$（4 个三角形，每个 $\\tfrac12 |\\vec{a} \\times \\vec{b}|$）$\\approx '],
        ['Oberfläche $O = G + M \\approx ', '表面积 $O = G + M \\approx '],
        ['$ · Verschiebst du die Spitze waagerecht, bleibt das Volumen gleich, der Mantel nicht.', '$ · 把顶点水平移动，体积不变，侧面积却会改变。'],
        ['$, Verschiebung der Deckfläche $\\vec{w} = ', '$，上底面的平移 $\\vec{w} = '],
        ['$ (Prinzip von Cavalieri: auch schief) · Mantel (4 Parallelogramme, je $|\\vec{a} \\times \\vec{w}|$) $\\approx ', '$（祖暅原理：斜棱柱也成立）· 侧面积 $M$（4 个平行四边形，每个 $|\\vec{a} \\times \\vec{w}|$）$\\approx '],
        ['Oberfläche $O = 2G + M \\approx ', '表面积 $O = 2G + M \\approx '],
        // book zh-7 mathefos12-zh:
        // lot3d (FOS 12, 1.4): the result lines
        ['Der Normalenvektor darf nicht der Nullvektor sein.', '法向量不能是零向量。'], ['$ · Lotgerade $l\\colon \\vec{x} = ', '$ · 垂线 $l\\colon \\vec{x} = '],
        ['$l$ in $E$ einsetzen: $', '把 $l$ 代入 $E$：$'], ['$ · Lotfußpunkt $F(', '$ · 垂足 $F('],
        ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0', '$t = 0$：点 $P$ 本身就在平面内，它到平面的距离为 $0'],
        ['Abstand: $|\\vec{PF}| = |t| \\cdot |\\vec{n}| = ', '距离：$|\\vec{PF}| = |t| \\cdot |\\vec{n}| = '], ['$ · ohne Lotfußpunkt: $\\dfrac{|', '$ · 不求垂足：$\\dfrac{|'],
        ["Spiegelpunkt: $t$ verdoppeln, $\\vec{OP'} = \\vec{OP} + 2t \\cdot \\vec{n}$, also $P'(", "对称点：把 $t$ 加倍，$\\vec{OP'} = \\vec{OP} + 2t \\cdot \\vec{n}$，所以 $P'("],
        // kreuzprodukt (FOS 12, 1.3): the result lines under the picture (the triangle line in both forms: the number rule of
        // js/buch-zh.js writes "\tfrac12 \times 5" when a number follows)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel: Das Vektorprodukt ist der Nullvektor, sie spannen keine Fläche auf.',
            '$\\vec{u}$ 与 $\\vec{v}$ 平行：向量积是零向量，它们张不成图形，面积为零。'],
        ['Probe: $(', '检验：$('], ['$: Das Vektorprodukt steht senkrecht auf beiden Vektoren', '$：向量积与这两个向量都垂直'],
        [' (im Bild verkürzt gezeichnet)', '（图中缩短画出）'],
        ['Dreieck: $A = \\tfrac12\\,|\\vec{u} \\times \\vec{v}| = \\tfrac12 \\cdot ', '三角形：$A = \\tfrac12\\,|\\vec{u} \\times \\vec{v}| = \\tfrac12 \\cdot '],
        ['Dreieck: $A = \\tfrac12\\,|\\vec{u} \\times \\vec{v}| = \\tfrac12 \\times ', '三角形：$A = \\tfrac12\\,|\\vec{u} \\times \\vec{v}| = \\tfrac12 \\times '],
        ['Parallelogramm: $A = |\\vec{u} \\times \\vec{v}| = ', '平行四边形：$A = |\\vec{u} \\times \\vec{v}| = '], ['$ Flächeneinheiten', '$ 面积单位'],
        // lot3d (FOS 12, 1.4): the switch
        [' Spiegelpunkt P′ zeigen', ' 显示对称点 P′'],
        // zentralprojektion (FOS 12, W): the switch and the result lines
        [' Fluchtlinien zeigen', ' 显示消失线'], ['Fluchtpunkt $V(', '灭点 $V('],
        [')$ · Bildebene vor dem Quader, Auge im Abstand $a = ', ')$ · 画面在长方体前方，眼睛在画面前方 $a = '], ['$ davor', '$ 处'],
        ['Alle Kanten, die in die Tiefe laufen, treffen sich in $V$. Kanten parallel zur Bildebene bleiben parallel und behalten ihr Verhältnis.',
            '所有伸向纵深的棱都交于 $V$。与画面平行的棱仍然平行，并且保持原来的比例。'],
        ['Ein Pfosten in der Tiefe $z$ erscheint mit dem Faktor $\\dfrac{a}{a + z}$: bei $z = 8$ also $\\dfrac{',
            '深度为 $z$ 处的立柱按系数 $\\dfrac{a}{a + z}$ 缩小：$z = 8$ 时，它的高度是最前面立柱的 $\\dfrac{'],
        ['$ so hoch wie vorn.', '$ 倍。'],
        // book zh-5 mathe13lk-zh:
        // gerade3d (wp1-1)
        // ebene3d (wp1-1, wp1-2)
        // geradenlage (wp1-2)
        // pyramide (wp1-3)
        // lot3d (wp1-3)
        ['Spiegelpunkt: $t$ verdoppeln, $', '对称点：把 $t$ 加倍，$'], ['Abstand: $|\\vec{PF}| = ', '距离：$|\\vec{PF}| = '],
        // lot3d (wp1-3): the rule "$.</p>" → "$。</p>" of zh0 runs before the pieces, so the sentence ends with "。"
        ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$。', '$t = 0$：点 $P$ 本身就在平面上，它的距离为 $0$。'],
        ['Spiegelpunkt: $t$ verdoppeln, $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$, also $P\'(', '对称点：把 $t$ 加倍，$\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$，所以 $P\'('],
        // book zh-8 mathegy12-zh:
        // kreuzprodukt (lb7-1)
        ['Probe: $(\\vec{u} \\times \\vec{v})', '检验：$(\\vec{u} \\times \\vec{v})'], ['Dreieck: $A = ', '三角形：$A = '], ['Parallelogramm: $A = ', '平行四边形：$A = '],
        [' Flächeneinheiten', ' 个面积单位'],
        // winkel3d (lb7-2)
        ['Der Nullvektor hat keine Richtung, er liefert keinen Winkel.', '零向量没有方向，得不到夹角。'],
        ['Die Richtungsvektoren sind parallel: Die Geraden sind parallel oder identisch, sie schneiden sich nicht unter einem Winkel.', '方向向量平行：两条直线平行或重合，不会相交成一个角。'],
        ['Die Vektoren selbst schließen $', '这两个向量本身的夹角为 $'],
        ['$ ein, also einen stumpfen Winkel. Die Geraden bilden den spitzen Nebenwinkel $180^\\circ - ', '$，是钝角。两条直线所成的角是它的邻补角，即锐角 $180^\\circ - '],
        ['$; dafür steht der Betrag im Zähler.', '$；公式分子中取绝对值正是为了这一点。'],
        ['Das Skalarprodukt ist $0$: Die Geraden schneiden sich senkrecht.', '数量积为 $0$：两条直线互相垂直。'],
        ['Das Skalarprodukt ist positiv, der Winkel zwischen den Vektoren ist schon spitz.', '数量积为正，两个向量的夹角已经是锐角。'],
        ['Winkel zwischen $\\vec{u}$ und dem Normalenvektor: $\\cos\\alpha = ', '$\\vec{u}$ 与法向量的夹角：$\\cos\\alpha = '],
        ['Der Winkel zur Ebene ergänzt ihn zu $90^\\circ$: $\\sin\\varphi = ', '直线与平面所成的角与它互余（两角之和为 $90^\\circ$）：$\\sin\\varphi = '],
        ['. Das Skalarprodukt ist $0$: $g$ ist parallel zu $E$ oder liegt in $E$。', '。数量积为 $0$：$g$ 与 $E$ 平行或在 $E$ 内。'],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$。', '。$\\vec{u}$ 是 $\\vec{n}$ 的倍数：$g$ 垂直于 $E$。'],
        ['. Das Skalarprodukt ist $0$: $g$ ist parallel zu $E$ oder liegt in $E$.', '。数量积为 $0$：$g$ 与 $E$ 平行或在 $E$ 内。'],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$.', '。$\\vec{u}$ 是 $\\vec{n}$ 的倍数：$g$ 垂直于 $E$。'],
        ['. Gelb gestrichelt: die Projektion von $g$ in die Ebene.', '。黄色虚线：$g$ 在平面内的投影。'],
        ['Die Normalenvektoren sind parallel: Die Ebenen sind parallel oder identisch.', '法向量平行：两个平面平行或重合。'],
        ['Weiß: die Schnittgerade $s$ mit dem Richtungsvektor $\\vec{n}_1 \\times \\vec{n}_2 = ', '白色：交线 $s$，方向向量为 $\\vec{n}_1 \\times \\vec{n}_2 = '],
        ['$. Gemessen wird der Winkel senkrecht zu ihr, zwischen den beiden farbigen Linien in den Ebenen.', '$。夹角是在垂直于交线的方向上量的，即两个平面内两条彩色直线之间的角。'],
        // lot3d (lb7-3)
        ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$.', '$t = 0$：点 $P$ 本身就在平面上，它的距离为 $0$。'],
        ['$ in $E$ einsetzen: $', '$ 代入 $E$：$'], ['Abstand: $|\\vec{PF}|', '距离：$|\\vec{PF}|'],
        ['Die Richtungsvektoren sind parallel: Die Geraden sind parallel oder identisch, sie schneiden sich nicht unter einem Winkel.', '方向向量平行：两条直线平行或重合，它们不会以某个角度相交。'],
        ['Die Vektoren selbst schließen $', '两个向量本身所成的角为 $'],
        ['$ ein, also einen stumpfen Winkel. Die Geraden bilden den spitzen Nebenwinkel $180^\\circ - ', '$，是钝角。两条直线所成的角是它的锐角邻补角 $180^\\circ - '],
        ['$; dafür steht der Betrag im Zähler.', '$；分子中的绝对值正是为此。'],
        ['Das Skalarprodukt ist $0$: Die Geraden schneiden sich senkrecht.', '数量积为 $0$：两条直线垂直相交。'],
        ['Das Skalarprodukt ist positiv, der Winkel zwischen den Vektoren ist schon spitz.', '数量积为正，两个向量所成的角已经是锐角。'],
        ['Winkel zwischen $\\vec{u}$ und dem Normalenvektor: $\\cos\\alpha = ', '$\\vec{u}$ 与法向量所成的角：$\\cos\\alpha = '],
        ['Der Winkel zur Ebene ergänzt ihn zu $90^\\circ$: $\\sin\\varphi = ', '直线与平面所成的角与它互余（和为 $90^\\circ$）：$\\sin\\varphi = '],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$.', '。$\\vec{u}$ 是 $\\vec{n}$ 的倍数：$g$ 与 $E$ 垂直。'],
        ['$. Gemessen wird der Winkel senkrecht zu ihr, zwischen den beiden farbigen Linien in den Ebenen.', '$。夹角垂直于交线来量，即两个平面内两条彩色线之间的角。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the coordinate inputs: aria-label "Vektor a, x-Koordinate" / "Punkt A, y-Koordinate" → "向量 a 的 x 坐标" / "点 A 的 y 坐标"
        [/^(Vektor|Punkt) (\S+), ([xyz])-Koordinate$/, (m, w, n, ax) => (w === 'Vektor' ? '向量 ' : '点 ') + n + ' 的 ' + ax + ' 坐标'],
        // the scalar product is a · b in Chinese schools (数量积), German a ∘ b: every " \circ " between two terms; degrees "^\circ"
        // have no space before and stay
        [/ \\circ /g, ' \\cdot '],
        // × between two numbers also before a bracketed negative number, as the number rule of js/buch-zh.js does it before a
        // digit: "1 \cdot (-2)" → "1 \times (-2)"
        [/(\d) \\cdot (?=\([-−]?\d)/g, '$1 \\times '],
        // a result line that ends with a formula ends with a full stop: "… \approx 6.633$.</p>" → "…$。</p>"
        [/\$\.<\/p>/g, '$。</p>'],
        // book zh-2 mathe12-zh:
        // book zh-3 mathe13-zh:
        // gerade3d: "Punktprobe für $Q(1, 2, 3)$: …" → "点 $Q(1, 2, 3)$ 的检验：…"
        [/Punktprobe für (\$Q\([^$]*\)\$): /g, '点 $1 的检验：'],
        // geradenlage: "… $s = 1$: <b>schneidend</b> im Punkt $S(3, 2, 1)$." → "… $s = 1$：<b>相交</b>，交点为 $S(3, 2, 1)$。"
        [/\$: <b>schneidend<\/b> im Punkt (\$S\([^$]*\)\$)\./g, '$：<b>相交</b>，交点为 $1。'],
        // geradenlage: the sentence after the bracket "($\vec{v} = 2 \cdot \vec{u}$). Der …" → "（…）。定点……"
        [/( \\cdot \\vec\{u\}\$)\)\. /g, '$1）。'],
        // the trace points of a line: their pieces are joined with " · "; "$t = 0.5$: $X(…)$" in gerade3d
        [/(\$t = [^$]*\$): (\$X\()/g, '$1：$2'],
        // ebene3d: a result line that ends with the distance: "Abstand $\approx 1.23$." → "…$。"
        [/(Abstand \$\\approx [^$]*\$)\./g, '$1。'],
        // book zh-7 mathefos12-zh:
        // kreuzprodukt: "… auf beiden Vektoren (im Bild …).</p>" → "…。</p>"
        [/(auf beiden Vektoren(?: \(im Bild verkürzt gezeichnet\))?)\.<\/p>/g, '$1。</p>'],
        // book zh-5 mathe13lk-zh:
        // gerade3d: "Punktprobe für $Q(1, 2, 3)$: …" → "对 $Q(1, 2, 3)$ 作代入检验：…"
        [/Punktprobe für (\$Q\([^$]*\)\$): /g, '对 $1 作代入检验：'],
        // geradenlage: "… $s = 1$: <b>schneidend</b> im Punkt $S(3, 2, 1)$." → "… $s = 1$：<b>相交</b>于点 $S(3, 2, 1)$。"
        [/\$: <b>schneidend<\/b> im Punkt \$S\(([^$]*)\)\$[.。]/g, '$$：<b>相交</b>于点 $$S($1)$$。'],
    ]
});
