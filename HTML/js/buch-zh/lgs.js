/* js/buch-zh/lgs.js — Chinese for the widgets of js/buch-lgs.js.
 * Loaded by the Chinese editions right after js/buch-lgs.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Package ZH0 (20.12.2026): what every book needs goes below the zh0 line, what one book needs below its own comment line.
 * The equations of a system keep their Roman numbers I, II, III (Chinese textbooks number them ①②③: open question, README).
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('lgs', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs lgs/*)
        // book zh-1 mathe11-zh:
        // gauss, geraden, matrizen, pagerank
        'Ausführen': '执行', 'Nächster Schritt': '下一步', 'Neues LGS': '新方程组',
        'Zeile + k · Zeile': '行 + k · 行', 'Zeile · k': '行 · k', 'tauschen': '交换', 'Zielzeile': '目标行', 'zweite Zeile': '第二行', 'Faktor k': '系数 k',
        'Ziel I': '目标 I', 'Ziel II': '目标 II', 'Ziel III': '目标 III', 'mit I': '用 I', 'mit II': '用 II', 'mit III': '用 III',
        'eine Lösung': '唯一解', 'keine Lösung': '无解', 'unendlich viele': '无穷多解', 'Zwei Geraden': '两条直线',
        'mit $r =$': '$r =$', 'Neue Matrizen': '新矩阵', 'Wähle eine Rechnung.': '选择一种运算。',
        '1 Schritt': '1 步', '10 Schritte': '10 步', 'Vier Webseiten und ihre Links': '四个网页及其链接',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs lgs/*)
        // book zh-1 mathe11-zh:
        // gauss, geraden, matrizen, pagerank
        ['Fertig: $x = ', '完成：$x = '],
        ['Stufenform erreicht. Jetzt kannst du von unten nach oben einsetzen oder mit „Nächster Schritt“ weiter umformen (Gauß-Jordan).',
            '已化为阶梯形。现在可以从下往上回代，也可以点“下一步”继续变形（高斯-若尔当消元法）。'],
        ['Wähle eine Umformung und führe sie aus, oder lass dir mit „Nächster Schritt“ helfen.', '选择一种变形并执行，或者点“下一步”获得帮助。'],
        ['Wähle zwei verschiedene Zeilen.', '请选择两个不同的行。'], ['Gib für $k$ eine Zahl ein, z. B. -2 oder 1/3.', '请为 $k$ 输入一个数，例如 -2 或 1/3。'],
        ['Mit $0$ multiplizieren ist keine Äquivalenzumformung.', '乘以 $0$ 不是同解变形。'],
        ['Eine Zeile zu sich selbst zu addieren ändert die Lösungsmenge. Wähle eine andere Zeile.', '把一行加到它自身会改变解集。请选择另一行。'],
        ['Gleichung I ist fest: ', '方程 I 固定不变：'], ['. Verändere Gleichung II: ', '。改变方程 II：'],
        ['Gleichung II lautet $0 = 0$, sie schränkt nichts ein.', '方程 II 变为 $0 = 0$，不构成任何限制。'], ['Gleichung II lautet $0 = ', '方程 II 变为 $0 = '],
        ['$: ein Widerspruch, keine Lösung.', '$：矛盾，无解。'],
        ['<b>Unendlich viele Lösungen</b>: Beide Gleichungen beschreiben dieselbe Gerade.', '<b>无穷多解</b>：两个方程表示同一条直线。'],
        ['<b>Keine Lösung</b>: Die Geraden sind parallel und verschieden.', '<b>无解</b>：两条直线平行且不重合。'],
        ['Gleiche Stellen werden addiert.', '对应位置的元素相加。'], ['Gleiche Stellen werden subtrahiert.', '对应位置的元素相减。'],
        ['Jeder Eintrag wird mit $r$ multipliziert.', '每个元素都乘以 $r$。'],
        ['Aus Zeilen werden Spalten: aus einer $2 \\times 3$- wird eine $3 \\times 2$-Matrix.', '行变成列：$2 \\times 3$ 矩阵变成 $3 \\times 2$ 矩阵。'],
        ['Summe: $', '和：$'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-1 mathe11-zh:
        // geraden: "Die Geraden schneiden sich in $S(x, y)$." (the point has its comma already: js/buch-zh.js)
        [/<b>Genau eine Lösung<\/b>: Die Geraden schneiden sich in \$S\(([^$]*)\)\$\./g, (m, p) => '<b>唯一解</b>：两条直线相交于点 $S(' + p + ')$。'],
        // gauss, pagerank
        [/In Spalte (\d) gibt es keinen Pivot mehr: Das LGS hat keine oder unendlich viele Lösungen\./g,
            '第 $1 列已没有主元：方程组无解或有无穷多解。'],
        [/Schritt (\d+):/g, '第 $1 步：'],
    ]
});
