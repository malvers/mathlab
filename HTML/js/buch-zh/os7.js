/* js/buch-zh/os7.js — Chinese for the widgets of js/buch-os7.js.
 * Loaded by the Chinese editions right after js/buch-os7.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (Parkett = 密铺, Quadrant = 象限). After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('os7', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs os7/*)
        // the materials of dichteos7 (STOFF) and the tilings of parkettos7 (PARK); Fichtenholz and the four plain names repeat the words
        // of gy7.js letter for letter, so a page with os7 but without gy7 has them too
        'Holz': '木头', 'Fichtenholz': '云杉木', 'Eis': '冰', 'Aluminium': '铝', 'Eisen': '铁', 'Gold': '金',
        'Dreiecke': '三角形', 'Quadrate': '正方形', 'Sechsecke': '六边形', 'Fünfecke': '五边形',
        'Achtecke und Quadrate': '八边形和正方形', 'Sechsecke und Dreiecke': '六边形和三角形',
        // book zh-16 mathe7-zh:
        // titelbildos7
        'Titelbild: ein Hunderterfeld mit 25 hellen Feldern, ein Parkett aus Sechsecken, ein Zahlenstrahl von minus 3 bis 3, ein Prisma und ein Kreisdiagramm':
            '封面图：一个有 25 个浅色格子的百格图、一个由六边形组成的密铺、一条从 −3 到 3 的数轴、一个棱柱和一幅扇形统计图',
        // tageszinsos7: the letters K (本金), Z (利息) and the rate p % as on the pages
        'Kapital $K$': '本金 $K$', 'Zinssatz $p\\,\\%$': '利率 $p\\%$', 'Tage $t$': '天数 $t$', 'Jahr': '年份', 'Tag': '天',
        // dichteos7 ('Stoff', 'Länge $a$', 'Breite $b$' are words of gy7.js and gleichungen.js)
        'Höhe $c$': '高 $c$',
        // quadrantos7 (Quadrant = 象限)
        'nur P': '只有 P', 'an der x-Achse': '关于 x 轴', 'an der y-Achse': '关于 y 轴', 'am Ursprung': '关于原点', 'Spiegeln': '对称',
        // parkettos7
        'Parkett': '密铺',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs os7/*)
        // parkettos7: the angles at one vertex (PARK)
        ['6 Dreiecke: $6 \\times 60^\\circ = 360^\\circ$', '6 个三角形：$6 \\times 60^\\circ = 360^\\circ$'],
        ['4 Quadrate: $4 \\times 90^\\circ = 360^\\circ$', '4 个正方形：$4 \\times 90^\\circ = 360^\\circ$'],
        ['3 Sechsecke: $3 \\times 120^\\circ = 360^\\circ$', '3 个六边形：$3 \\times 120^\\circ = 360^\\circ$'],
        ['3 Fünfecke: $3 \\times 108^\\circ = 324^\\circ$ – es bleibt eine Lücke von $36^\\circ$. 4 Fünfecke: $432^\\circ$, das ist zu viel.',
            '3 个五边形：$3 \\times 108^\\circ = 324^\\circ$——还剩下 $36^\\circ$ 的缺口。4 个五边形：$432^\\circ$，太多了。'],
        ['2 Achtecke und 1 Quadrat: $2 \\times 135^\\circ + 90^\\circ = 360^\\circ$', '2 个八边形和 1 个正方形：$2 \\times 135^\\circ + 90^\\circ = 360^\\circ$'],
        ['2 Sechsecke und 2 Dreiecke: $2 \\times 120^\\circ + 2 \\times 60^\\circ = 360^\\circ$', '2 个六边形和 2 个三角形：$2 \\times 120^\\circ + 2 \\times 60^\\circ = 360^\\circ$'],
        // book zh-16 mathe7-zh:
        // tageszinsos7 (the order "$90$ 天的利息：$Z" is a rule below)
        ['Zinsjahr mit 360 Tagen, davon ', '一个计息年按 360 天计，其中 '], [' Tage; Jahreszinsen und Tageszinsen als Säulen', ' 天；年利息和按天计算的利息用长条表示'],
        ['Jahreszinsen: $Z', '年利息：$Z'],
        ['Bei Banken hat ein Zinsjahr meist 360 Tage und jeder Monat 30 Tage. Gerundet wird erst am Ende auf ganze Cent.',
            '银行通常把一个计息年算作 360 天，每个月算作 30 天。到最后才四舍五入到整分（欧分）。'],
        // dichteos7: the density ϱ as the widget writes it
        ['Quader aus Holz, ', '木头做的长方体，'], ['Quader aus Eis, ', '冰做的长方体，'],
        ['Quader aus Aluminium, ', '铝做的长方体，'], ['Quader aus Eisen, ', '铁做的长方体，'],
        ['Quader aus Gold, ', '金做的长方体，'], [' cm mal ', ' cm × '],
        ['Volumen: $V', '体积：$V'], ['Masse: $m = \\varrho \\cdot V', '质量：$m = \\varrho \\cdot V'],
        ['Dichte von Fichtenholz: $\\varrho', '云杉木的密度：$\\varrho'], ['Dichte von Eis: $\\varrho', '冰的密度：$\\varrho'],
        ['Dichte von Aluminium: $\\varrho', '铝的密度：$\\varrho'], ['Dichte von Eisen: $\\varrho', '铁的密度：$\\varrho'],
        ['Dichte von Gold: $\\varrho', '金的密度：$\\varrho'],
        ['Die Dichte ist kleiner als die von Wasser ($1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$): Der Körper schwimmt.',
            '密度比水的密度（$1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$）小：这个物体会浮起来。'],
        ['Die Dichte ist größer als die von Wasser ($1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$): Der Körper geht unter.',
            '密度比水的密度（$1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$）大：这个物体会沉下去。'],
        // quadrantos7 (the point in the label of the picture is a rule below; $P(3 \mid 2)$ → $P(3, 2)$ by js/buch-zh.js)
        ['Koordinatensystem mit vier Quadranten, ', '有四个象限的坐标系，'], [')$ liegt ', ')$ '], ['Spiegelpunkt: $P', '对称点：$P'],
        ['auf einer Achse', '在坐标轴上'], ['im I. Quadranten', '在第一象限'], ['im II. Quadranten', '在第二象限'],
        ['im III. Quadranten', '在第三象限'], ['im IV. Quadranten', '在第四象限'],
        ['An der x-Achse ändert die y-Koordinate ihr Vorzeichen.', '关于 x 轴对称时，y 坐标变号。'],
        ['An der y-Achse ändert die x-Koordinate ihr Vorzeichen.', '关于 y 轴对称时，x 坐标变号。'],
        ['Am Ursprung ändern beide Koordinaten ihr Vorzeichen.', '关于原点对称时，两个坐标都变号。'],
        ['Ziehe P. Zuerst kommt die x-Koordinate (nach rechts oder links), dann die y-Koordinate (nach oben oder unten).',
            '拖动 P。先是 x 坐标（向右或向左），再是 y 坐标（向上或向下）。'],
        // parkettos7
        ['Parkett: Dreiecke', '密铺：三角形'], ['Parkett: Quadrate', '密铺：正方形'], ['Parkett: Sechsecke', '密铺：六边形'],
        ['Parkett: Fünfecke', '密铺：五边形'], ['Parkett: Achtecke und Quadrate', '密铺：八边形和正方形'],
        ['Parkett: Sechsecke und Dreiecke', '密铺：六边形和三角形'], ['An einer Ecke: ', '一个顶点处：'],
        ['Ein Parkett bedeckt die Ebene ohne Lücken und ohne Überlappung. Das geht nur, wenn die Winkel an jeder Ecke zusammen genau $360^\\circ$ ergeben. ',
            '密铺既没有空隙也不重叠地铺满平面。只有当每个顶点处的角加起来恰好是 $360^\\circ$ 时才能做到。'],
        ['Mit nur einer Sorte regelmäßiger Vielecke klappt das bei Dreiecken, Quadraten und Sechsecken.',
            '只用一种正多边形时，只有正三角形、正方形和正六边形可以做到。'],
        // escheros7
        ['Parkett aus einer verformten Quadratkachel', '由一块变形的正方形瓷砖组成的密铺'],
        ['Ziehe den <b>roten</b> Punkt: Die linke Kante biegt sich, die rechte Kante macht genau dieselbe Form. Ziehe den <b>lila</b> Punkt: Unten und oben ändern sich gemeinsam.',
            '拖动<b>红色</b>的点：左边弯曲，右边变成完全相同的形状。拖动<b>紫色</b>的点：下边和上边一起变化。'],
        ['Was auf einer Seite weggenommen wird, kommt auf der gegenüberliegenden Seite dazu. Darum hat die Kachel immer denselben Flächeninhalt wie das Quadrat – und sie füllt die Ebene lückenlos.',
            '在一边去掉的部分，会加到对边上。所以这块瓷砖的面积总是和正方形的面积相同——而且它能没有空隙地铺满平面。'],
        ['So arbeitete M. C. Escher: Er veränderte Kanten eines Vielecks, verschob oder drehte die Änderung auf eine andere Kante und malte in die Kachel ein Tier.',
            'M. C. 埃舍尔就是这样创作的：他改变一个多边形的边，把这个变化平移或旋转到另一条边上，再在瓷砖里画上一只动物。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-16 mathe7-zh:
        // tageszinsos7: the day labels of the strip and the slider, and the order "$90$ 天的利息：$Z"
        [/>(\d+) Tage</g, '>$1 天<'], [/>1 Tag</g, '>1 天<'], [/^(\d+) Tage$/, '$1 天'], [/^1 Tag$/, '1 天'],
        [/für \$(\d+)\$ Tage?: \$Z/g, '$$$1$$ 天的利息：$$Z'],
        // quadrantos7: the point in the label of the picture, P(3 | 2) → 点 P(3, 2)
        [/Punkt P\((-?\d+) \| (-?\d+)\)/g, '点 P($1, $2)'],
        // the full stop after the quadrant ("$P(3 \mid 2)$ liegt im I. Quadranten.")
        [/((?:liegt|\)\$) (?:auf einer Achse|im (?:I|II|III|IV)\. Quadranten))\.(?=<\/p>)/g, '$1。'],
    ]
});
