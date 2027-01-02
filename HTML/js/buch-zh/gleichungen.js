/* js/buch-zh/gleichungen.js — Chinese for the widgets of js/buch-gleichungen.js.
 * Loaded by the Chinese editions right after js/buch-gleichungen.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package ZH0 (20.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment line.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gleichungen', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book zh-1 mathe11-zh:
        // waage, binom, koerper
        'z. B. −3 oder :4 oder −2x': '例如 −3 或 :4 或 −2x', 'Anwenden': '应用', 'Neue Gleichung': '新方程',
        'Länge $a$': '长度 $a$', 'Länge $b$': '长度 $b$', 'Quadrat mit Seitenlänge a + b': '边长为 a + b 的正方形',
        'Zylinder': '圆柱', 'Kegel': '圆锥', 'Kugel': '球', 'Körper': '几何体', 'Radius $r$ in cm': '半径 $r$/cm',
        'Höhe $h$ in cm': '高 $h$/cm', 'Skizze des Körpers': '几何体示意图',
        // book zh-6 mathefos11-zh:
        // ungleichung
        'Relationszeichen': '不等号', '$a$ (Zahl vor dem $x$)': '$a$（$x$ 的系数）', '$c$ (rechte Seite)': '$c$（右边）',
        'Zahlenstrahl mit der Lösungsmenge': '数轴上的解集', 'wahr': '成立', 'falsch': '不成立', 'Probe': '检验',
        // ungleichung: class names that check.mjs takes for text (identity)
        'b-out ug-steps': 'b-out ug-steps', 'b-svgbox ug-line': 'b-svgbox ug-line',
        // book zh-13 mathegy9-zh: its widget words are already in the blocks above
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book zh-1 mathe11-zh:
        // waage
        ['Gelöst: $x = ', '解得：$x = '], ['$. Mach die Probe: Setz den Wert in die erste Zeile ein.', '$。请检验：把这个值代入第一行。'],
        ['Beide Seiten sind gleich: Jede Zahl ist Lösung, ', '两边完全相同：任何数都是解，'],
        ['Widerspruch: Es gibt keine Lösung, ', '矛盾：方程无解，'],
        ['Schreib die Umformung, die du auf <b>beide</b> Seiten anwenden willst.', '写出你想对<b>两边</b>同时进行的变形。'],
        ['Das verstehe ich nicht. Beispiele: ', '我看不懂。示例：'], ['Hinter dem Rechenzeichen fehlt eine Zahl.', '运算符号后面缺少一个数。'],
        ['Mit $x$ multiplizieren oder durch $x$ teilen ist keine sichere Umformung, $x$ könnte $0$ sein.', '乘以 $x$ 或除以 $x$ 不是可靠的变形，因为 $x$ 可能等于 $0$。'],
        ['Durch $0$ darf man nicht teilen.', '不能除以 $0$。'],
        ['Mit $0$ multiplizieren macht aus jeder Gleichung $0 = 0$, dabei geht die Information verloren.', '乘以 $0$ 会把任何方程都变成 $0 = 0$，方程中的信息就丢失了。'],
        ['Bring alle $x$ auf eine Seite: ', '把含 $x$ 的项都移到一边：'], ['Bring die Zahl auf die andere Seite: ', '把常数项移到另一边：'],
        ['Teile durch die Zahl vor dem $x$: ', '两边同除以 $x$ 的系数：'],
        // binom, koerper
        ['Der häufigste Fehler: ', '最常见的错误：'], ['. Im Bild fehlen dann die beiden blauen Rechtecke, hier ', '。这样图中就少了两个蓝色矩形，这里是 '],
        ['Mantellinie $s = ', '母线 $s = '],
        // book zh-6 mathefos11-zh:
        // ungleichung
        ['heißt $', '即 $'], ['Das stimmt für jede Zahl: ', '这对任何数都成立：'], ['Das stimmt für keine Zahl: ', '这对任何数都不成立：'],
        ['durch eine negative Zahl: Das Zeichen dreht sich um!', '除以一个负数：不等号改变方向！'],
        ['Zieh die <b>Probe</b> über den Zahlenstrahl. $x = ', '沿数轴拖动<b>检验</b>点。$x = '],
        [': Die Zahl gehört zur Lösungsmenge.', '：这个数属于解集。'], [': Die Zahl gehört nicht dazu.', '：这个数不属于解集。'],
        ['$ ist ', '$，'], ['aria-label="Zahlenstrahl mit der Lösungsmenge"', 'aria-label="数轴上的解集"'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // zh0: the solution set in words, as Chinese textbooks write it: $L = \mathbb{R}$ → 解集为 $\mathbb{R}$, $L = \{\,\}$ → 解集为 $\varnothing$
        [/\$L = \\\{\\,\\\}\$\.?/g, () => '解集为 $\\varnothing$。'], [/\$L = \\mathbb\{R\}\$\.?/g, () => '解集为 $\\mathbb{R}$。'],
        [/\$L = (?=\\mathbb\{R\}|\\\{)/g, () => '解集为 $'],
        // book zh-1 mathe11-zh:
        // koerper: the volume, the lateral area M and the surface area O get their Chinese names in front (the letters stay,
        // as in the chapter text: 侧面积 M, 表面积 O)
        [/^\$V = /, () => '体积 $V = '], [/<br>\$M = (?=2\\pi r h)/g, () => '<br>侧面积 $M = '], [/<br>\$O = /g, () => '<br>表面积 $O = '],
        // book zh-6 mathefos11-zh:
        // binom: the full stop after the last formula "… hier $2 \cdot 3 = 6$." (after the number rule: \cdot → \times)
        [/(Rechtecke, hier \$[^$]*)\$\./g, '$1$。'],
        // ungleichung: "… = 3 < 5$ ist <b class="ug-yes">wahr</b>" → "… = 3 < 5$，<b class="ug-yes">成立</b>"
        [/\$ ist (<b class="ug-(?:yes|no)">)/g, (m, b) => '$，' + b],
        // ungleichung: the division step "| : (−2)" with the sign of Chinese schools, "| ÷ (−2)"
        [/\\big\|\\; : /g, '\\big|\\; \\div '],
        // ungleichung: "… $x = 1$: $\;-2 \cdot 1 + 3 = …$" with a full-width colon
        [/(Probe<\/b> über den Zahlenstrahl\. \$x = [^$]*\$): \$/g, '$1：$'],
    ]
});
