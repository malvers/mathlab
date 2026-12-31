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
    ]
});
