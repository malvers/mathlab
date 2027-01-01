/* js/buch-zh/gy11.js — Chinese for the widgets of js/buch-gy11.js.
 * Loaded by the Chinese editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy11', {
    word: {
        // book zh-5 mathe13lk-zh:
        // matrixprodukt (wp2-1): Typ (m, n) = (m, n) 型, verkettet = 可乘, Reihenfolge = 顺序; drehmatrix (lb7-2): Drehmatrix = 旋转矩阵, Drehwinkel = 旋转角
        'Typen der Matrizen': '矩阵的型', 'Reihenfolge': '顺序', 'Neue Zahlen': '换一组数', 'nicht definiert': '没有定义',
        '(2,2) · (2,2)': '(2, 2) · (2, 2)', '(2,3) · (3,1)': '(2, 3) · (3, 1)', '(2,3) · (3,2)': '(2, 3) · (3, 2)', '(3,3) · (3,1)': '(3, 3) · (3, 1)',
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': '一个图形用旋转矩阵绕原点旋转',
        'Drehwinkel $\\varphi$': '旋转角 $\\varphi$',
    },
    phrase: [
        // book zh-5 mathe13lk-zh:
        // matrixprodukt (wp2-1): the sentences with a type are rules below
        ['Typen: $', '型：$'], ['$ · Klick auf ein Feld des Ergebnisses.', '$ · 点击结果中的一个位置。'],
        ['$ ist nicht definiert.', '$ 没有定义。'], ['$ ergibt hier zufällig dasselbe.', '$ 在这里碰巧得到相同的结果。'],
        ['$ ergibt andere Zahlen.', '$ 得到的是别的数。'], ['Andersherum: ', '反过来：'],
        [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', '一般来说，矩阵乘法不满足交换律。'],
        // drehmatrix (lb7-2)
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · 绕原点按逆时针方向旋转。'],
    ],
    rule: [
        // book zh-5 mathe13lk-zh:
        // matrixprodukt (wp2-1): the types (2,3) with a space after the comma, rows and columns in Chinese word order
        [/<p style="margin:0">\$([AB])\$ hat den Typ \$\((\d),(\d)\)\$, \$([AB])\$ den Typ \$\((\d),(\d)\)\$\. [AB] hat (\d) Spalten, [AB] aber (\d) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\.<\/p>/g,
        (m, p, a, b, q, c, d, sp, ze) => '<p style="margin:0">$' + p + '$ 是 $(' + a + ', ' + b + ')$ 型，$' + q + '$ 是 $(' + c + ', ' + d + ')$ 型。$' + p + '$ 有 ' + sp + ' 列，而 $' + q + '$ 有 ' + ze + ' 行：按这个顺序，这两个矩阵不可乘，乘积不存在。</p>'],
        [/<p style="margin:0 0 6px">Typen: \$\((\d),(\d)\) \\cdot \((\d),(\d)\) = \((\d),(\d)\)\$ · Klick auf ein Feld des Ergebnisses\.<\/p>/g,
        (m, a, b, c, d, e, f) => '<p style="margin:0 0 6px">型：$(' + a + ', ' + b + ') \\cdot (' + c + ', ' + d + ') = (' + e + ', ' + f + ')$ · 点击结果中的一个位置。</p>'],
        [/<p style="margin:0">Zeile (\d) von \$([AB])\$ mal Spalte (\d) von \$([AB])\$: /g, (m, i, p, j, q) => '<p style="margin:0">$' + p + '$ 的第 ' + i + ' 行乘 $' + q + '$ 的第 ' + j + ' 列：'],
        [/\$ hat den Typ \$\((\d),(\d)\)\$, ist also etwas ganz anderes\./g, (m, a, b) => '$ 是 $(' + a + ', ' + b + ')$ 型的，完全是另一回事。'],
    ]
});
