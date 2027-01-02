/* js/buch-zh/gy11.js — Chinese for the widgets of js/buch-gy11.js.
 * Loaded by the Chinese editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy11', {
    word: {
        // book zh-4 mathe12lk-zh:
        // kettenregel (lb2-4): Kettenregel = 链式法则, äußere / innere Funktion = 外层函数 / 内层函数
        'Äußere Funktion u(z)': '外层函数 u(z)', 'Innere Funktion v(x)': '内层函数 v(x)',
        'Verkettete Funktion mit Tangente an einem verschiebbaren Punkt': '复合函数及其在一个可拖动点处的切线',
        // kettenregel: the button of the inner function −0,5x with a decimal point
        '−0,5x': '−0.5x',
        // book zh-5 mathe13lk-zh:
        // matrixprodukt (wp2-1): Typ (m, n) = (m, n) 型, verkettet = 可乘, Reihenfolge = 顺序; drehmatrix (lb7-2): Drehmatrix = 旋转矩阵, Drehwinkel = 旋转角
        'Typen der Matrizen': '矩阵的型', 'Reihenfolge': '顺序', 'Neue Zahlen': '换一组数', 'nicht definiert': '没有定义',
        '(2,2) · (2,2)': '(2, 2) · (2, 2)', '(2,3) · (3,1)': '(2, 3) · (3, 1)', '(2,3) · (3,2)': '(2, 3) · (3, 2)', '(3,3) · (3,1)': '(3, 3) · (3, 1)',
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': '一个图形用旋转矩阵绕原点旋转',
        'Drehwinkel $\\varphi$': '旋转角 $\\varphi$',
        // book zh-9 mathegy11-zh:
        // matrixprodukt, drehmatrix (lb2): as zh-5 above; newton (wb2): Newton-Verfahren = 牛顿法, Startwert = 初始值
        'Nächster Schritt': '下一步',
        'Zurücksetzen': '重置',
        'Die Folge läuft weg: anderer Startwert.': '数列跑远了：换一个初始值。',
        'Newton-Verfahren: Tangenten führen zur Nullstelle': '牛顿法：切线引向零点',
    },
    phrase: [
        // book zh-4 mathe12lk-zh:
        // kettenregel
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$ &nbsp;·&nbsp; 外层 $u(z) = '], ['$, innen $v(x) = ', '$，内层 $v(x) = '],
        ['An der Stelle $x_0 = ', '在 $x_0 = '], ['$ ist $v(x_0) = ', '$ 处，$v(x_0) = '], ['$: $v(x_0) = ', '$ 处：$v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$：$f$ 在那里没有定义或不可导。把点拖到别处。'],
        ["$, also $f'(x_0) \\approx ", "$，所以 $f'(x_0) \\approx "],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0.0001$): $', '$。用差商检验（$h = 0.0001$）：$'],
        // book zh-5 mathe13lk-zh:
        // matrixprodukt (wp2-1): the sentences with a type are rules below
        ['Typen: $', '型：$'], ['$ · Klick auf ein Feld des Ergebnisses.', '$ · 点击结果中的一个位置。'],
        ['$ ist nicht definiert.', '$ 没有定义。'], ['$ ergibt hier zufällig dasselbe.', '$ 在这里碰巧得到相同的结果。'],
        ['$ ergibt andere Zahlen.', '$ 得到的是别的数。'], ['Andersherum: ', '反过来：'],
        [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', '一般来说，矩阵乘法不满足交换律。'],
        // drehmatrix (lb7-2)
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · 绕原点按逆时针方向旋转。'],
        // book zh-9 mathegy11-zh:
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung', '封面图：逐渐接近一条切线的割线、牛顿法中通向零点的切线、一个被直线穿过的平面，以及一个二项分布的条形'],
        // newton (wb2)
        ['Newton-Verfahren: Tangenten führen zur Nullstelle', '牛顿法：切线引向零点'],
        ["$ und $f'(x) = ", "$，$f'(x) = "],
        ["$. Iteration: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. Den Startwert verschiebst du mit dem weißen Punkt auf der $x$-Achse.",
            "$。迭代公式：$x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$。用 $x$ 轴上的白点移动初始值。"],
        // newton: the pieces of the sentence at f'(x) = 0 as the source writes them (the whole sentence is a rule below)
        ["}$ ist $f'(x) = 0$: Die Tangente ist waagerecht, das Verfahren bricht ab.", "}$ 处 $f'(x) = 0$：切线是水平的，方法中断。"],
        ['5 Schritte', '5 步'],
        ['Die Folge läuft weg: anderer Startwert.', '数列跑远了：换一个初始值。'],
        // (the two pieces are for check.mjs; in the page the rule below has already turned the sentence)
        ['Bei $x_{', '在 $x_{'],
    ],
    rule: [
        // book zh-4 mathe12lk-zh:
        // kettenregel: the full stop after the last formula of the sentence (after the number rule: 0{,}0001 → 0.0001)
        [/(\(\$h = 0\.0001\$\): \$[^$]*)\$\./g, '$1$。'],
        // book zh-5 mathe13lk-zh:
        // matrixprodukt (wp2-1): the types (2,3) with a space after the comma, rows and columns in Chinese word order
        [/<p style="margin:0">\$([AB])\$ hat den Typ \$\((\d),(\d)\)\$, \$([AB])\$ den Typ \$\((\d),(\d)\)\$\. [AB] hat (\d) Spalten, [AB] aber (\d) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\.<\/p>/g,
        (m, p, a, b, q, c, d, sp, ze) => '<p style="margin:0">$' + p + '$ 是 $(' + a + ', ' + b + ')$ 型，$' + q + '$ 是 $(' + c + ', ' + d + ')$ 型。$' + p + '$ 有 ' + sp + ' 列，而 $' + q + '$ 有 ' + ze + ' 行：按这个顺序，这两个矩阵不可乘，乘积不存在。</p>'],
        [/<p style="margin:0 0 6px">Typen: \$\((\d),(\d)\) \\cdot \((\d),(\d)\) = \((\d),(\d)\)\$ · Klick auf ein Feld des Ergebnisses\.<\/p>/g,
        (m, a, b, c, d, e, f) => '<p style="margin:0 0 6px">型：$(' + a + ', ' + b + ') \\cdot (' + c + ', ' + d + ') = (' + e + ', ' + f + ')$ · 点击结果中的一个位置。</p>'],
        [/<p style="margin:0">Zeile (\d) von \$([AB])\$ mal Spalte (\d) von \$([AB])\$: /g, (m, i, p, j, q) => '<p style="margin:0">$' + p + '$ 的第 ' + i + ' 行乘 $' + q + '$ 的第 ' + j + ' 列：'],
        [/\$ hat den Typ \$\((\d),(\d)\)\$, ist also etwas ganz anderes\./g, (m, a, b) => '$ 是 $(' + a + ', ' + b + ')$ 型的，完全是另一回事。'],
        // book zh-9 mathegy11-zh:
        // newton (wb2): "Bei $x_{3}$ ist $f'(x) = 0$: …", "Die Folge läuft weg: …" (the full stop may already be 。)
        [/Bei \$x_\{(\d+)\}\$ ist \$f'\(x\) = 0\$: Die Tangente ist waagerecht, das Verfahren bricht ab[.。]/g,
            (m, n) => "在 $x_{" + n + "}$ 处 $f'(x) = 0$：切线是水平的，方法中断。"],
        [/Die Folge läuft weg: anderer Startwert[.。]/g, '数列越跑越远：换一个初始值。'],
        // book zh-22 mathegy11lk-zh:
        [/Bei \$x_\{(\d+)\}\$ ist \$f'\(x\) = 0\$: Die Tangente ist waagerecht, das Verfahren bricht ab\./g,
            (m, n) => "在 $x_{" + n + "}$ 处 $f'(x) = 0$：切线是水平的，方法中断。"],
    ]
});
