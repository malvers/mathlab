/* js/buch-zh/os6.js — Chinese for the widgets of js/buch-os6.js.
 * Loaded by the Chinese editions right after js/buch-os6.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('os6', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs os6/*)
        // TANS (tangramos6): the names of the seven tans ("Quadrat", "Parallelogramm" as gy6.js)
        'großes Dreieck': '大三角形', 'mittleres Dreieck': '中三角形', 'kleines Dreieck': '小三角形', 'Quadrat': '正方形', 'Parallelogramm': '平行四边形',
        // book zh-15 mathe6-zh:
        // wuerfelbauos6 (lb4): a solid of unit cubes (搭建图 = the plan from above with the heights; 从正面看 / 从右面看)
        'Körper': '几何体', 'vorne': '前面', 'Körper aus Würfeln im Schrägbild': '由小正方体组成的立体图形的直观图',
        'Bauplan: Draufsicht mit den Höhen': '搭建图：标有高度的俯视图', 'Bauplan': '搭建图', 'von vorn': '从正面看', 'von rechts': '从右面看',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            '点一下搭建图中的一个格子：数字表示那里叠放着几个小正方体（最多 3 个，然后又回到 0）。棱长 1 cm。',
        // hanoios6 (chapter W): 圆盘, 柱子, 步
        '3 Scheiben': '3 个圆盘', '4 Scheiben': '4 个圆盘', '5 Scheiben': '5 个圆盘', '6 Scheiben': '6 个圆盘', 'Anzahl der Scheiben': '圆盘个数',
        'Lösung zeigen': '显示解法', 'Mit der kleinstmöglichen Zahl von Zügen.': '用尽可能少的步数。',
        'Nicht erlaubt: Eine größere Scheibe darf nie auf einer kleineren liegen.': '不允许：大圆盘绝不能放在小圆盘上面。',
        'Bringe alle Scheiben von A nach C. Tippe erst auf den Stab, von dem du nimmst, dann auf den Ziel-Stab. Immer nur eine Scheibe, nie eine größere auf eine kleinere.':
            '把所有圆盘从 A 移到 C。先点你要取圆盘的柱子，再点目标柱子。每次只能移动一个圆盘，大圆盘绝不能放在小圆盘上面。',
        // nimos6 (chapter W): 火柴, 取
        '15 Hölzer': '15 根火柴', '21 Hölzer': '21 根火柴', '30 Hölzer': '30 根火柴', 'Anzahl der Hölzer': '火柴根数', 'ohne Hilfe': '不要提示',
        'Vierer zeigen': '显示 4 根一组', 'Hilfe': '提示', 'Nimm 1': '取 1 根', 'Nimm 2': '取 2 根', 'Nimm 3': '取 3 根',
        'Der Computer überlegt …': '计算机正在思考……', 'Du bist dran: Nimm 1, 2 oder 3 Hölzer.': '轮到你了：取 1 根、2 根或 3 根火柴。',
        // schiebeos6 (chapter W): 数字推盘, 方块, 空格 ("Mischen", "Ordnen" are words of the zh-16 block)
        '3 × 3 · 8 Steine': '3 × 3 · 8 个方块', '4 × 4 · 15 Steine': '4 × 4 · 15 个方块',
        'Geordnet. Tippe auf „Mischen“.': '已排好。点“打乱”。',
        'Tippe auf einen Stein neben der Lücke, er rutscht hinein. Ordne die Zahlen der Reihe nach, die Lücke unten rechts.':
            '点一下空格旁边的方块，它就会滑进空格。把数字按顺序排好，空格留在右下角。',
        'Grün: Der Stein steht schon richtig. Gemischt wird nur mit erlaubten Zügen, darum ist jedes Puzzle lösbar. Vertauscht man dagegen zwei Steine, geht es nie mehr auf.':
            '绿色：这个方块已经在正确的位置上。打乱时只用允许的移动，所以每个推盘都能还原。但如果把两个方块对调，就再也还原不了。',
        // augensummeos6 (chapter W): two dice
        'Die 36 Ergebnisse zweier Würfel mit ihrer Augensumme': '两颗骰子的 36 个结果及其点数之和',
        'Säulendiagramm: relative Häufigkeiten der Augensummen': '条形统计图：各点数之和的频率',
        // book zh-16 mathe7-zh:
        // the presets of wuerfelbauos6 (module data outside the widgets, check.mjs os6/*)
        'Treppe': '台阶', 'Turm': '塔', 'Mauer': '墙', 'Selbst bauen': '自己搭',
        // tangramos6 (the buttons "Mischen", "Ordnen", the aria label "Größe" as js/buch-zh/gy5.js; the list of the pieces of the same size is a rule below)
        'Tangram: sieben Teile in einem Quadrat': '七巧板：一个正方形中的七块', 'Größe': '量', 'Mischen': '打乱', 'Ordnen': '排好',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book zh-15 mathe6-zh:
        // titelbildos6 (the cover)
        ['Titelbild: ein Tangram-Quadrat aus sieben Teilen, ein Kreis mit drei farbigen Vierteln, ein Zahlenstrahl, der Turm von Hanoi und ein Körper aus Würfeln',
            '封面图：一个由七块组成的七巧板正方形、一个有三个彩色四分之一的圆、一条数射线、汉诺塔和一个由小正方体组成的立体图形'],
        // tangramos6: the entries of the zh-16 block
        // hanoios6 and schiebeos6: the count of the moves
        ['Züge: <b>', '步数：<b>'], ['Mindestens nötig: $', '最少需要：$'], ['<b>Geschafft!</b>', '<b>成功了！</b>'],
        // nimos6: the end of the game and the help line
        ['Du hast das letzte Holz genommen und gewonnen!', '你取走了最后一根火柴，你赢了！'], ['Der Computer hat das letzte Holz genommen.', '计算机取走了最后一根火柴。'],
        [' Probier es noch einmal.', '再试一次。'], ['Wer das letzte Holz nimmt, gewinnt.', '取走最后一根火柴的人获胜。'],
        [' Die Farben zeigen Vierergruppen vom Ende her: Lass dem Computer immer ein Vielfaches von 4 übrig.', '颜色表示从最后开始数的 4 根一组：总是给计算机留下 4 的倍数根火柴。'],
        // augensummeos6: the help line around the list of the six ways to make 7
        ['Tippe auf ein Feld oder eine Säule. Die gestrichelte Linie zeigt den Anteil der Felder. Die 7 hat die meisten Felder (', '点一个格子或一个长条。虚线表示格子所占的比例。7 的格子最多（'],
        ['), die 2 und die 12 nur eins.', '），2 和 12 都只有一个。'],
        // book zh-16 mathe7-zh:
        // tangramos6: the pieces and the lines under the piece's name (the bold name on its own line is a word)
        ['großes Dreieck', '大三角形'], ['mittleres Dreieck', '中三角形'], ['kleines Dreieck', '小三角形'],
        ['Anteil am Quadrat: $', '占正方形的：$'], ['Ist das Quadrat 4 cm × 4 cm groß, hat das Teil $', '如果正方形是 4 cm × 4 cm，这一块的面积是 $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', '点一块。七块合起来就是整个正方形：$'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-15 mathe6-zh:
        // wuerfelbauos6: "<b>7</b> Würfel · Volumen $7 cm³$ · Oberfläche $30 cm²$"
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, '<b>$1</b> 个小正方体 · 体积 $$'], [/\$ · Oberfläche \$/g, '$$ · 表面积 $$'],
        // tangramos6: the bold name of the piece on its own line is a word of zh0; "Genauso groß" is the rule of the zh-16 block
        // hanoios6
        [/^Turm von Hanoi mit (\d+) Scheiben$/, '有 $1 个圆盘的汉诺塔'], [/Es geht auch mit (\d+) Zügen\./g, '用 $1 步也能完成。'],
        // nimos6: the log "Du: 1 · Computer: 3", the picture, "Noch 17 Hölzer."
        [/\bDu: (?=\d)/g, '你：'], [/\bComputer: (?=\d)/g, '计算机：'],
        [/^(\d+) Hölzer liegen noch$/, '还剩 $1 根火柴'],
        [/<p style="margin:0">Noch <b>(\d+)<\/b> Hölzer\.<\/p>/g, '<p style="margin:0">还剩 <b>$1</b> 根火柴。</p>'],
        // schiebeos6
        [/^Schiebepuzzle mit (\d+) Steinen$/, '有 $1 个方块的数字推盘'],
        [/<b>Geschafft in (\d+) Zügen!<\/b>/g, '<b>用 $1 步完成了！</b>'],
        // augensummeos6: "100 Würfe · zuletzt 3 + 4 = 7", "Augensumme 7: 17-mal, relativ $…$", " · im Gitter 6 von 36 Feldern, also $…$"
        [/<p style="margin:0">(\d+) Würfe/g, '<p style="margin:0">掷了 $1 次'], [/ · zuletzt (?=\d)/g, ' · 最近一次：'],
        [/Augensumme <b>(\d+)<\/b>: (\d+)-mal(, relativ \$)?/g, (m, s, k, r) => '点数之和 <b>' + s + '</b>：' + k + ' 次' + (r ? '，频率 $' : '')],
        [/ · im Gitter (\d+) von 36 Feldern, also \$/g, ' · 表格中 36 个格子里有 $1 个，也就是 $$'],
        // book zh-16 mathe7-zh:
        // tangramos6: the full stop after the area of the piece and after the sum of the seven
        [/(\\text\{ cm\}\^2\$|= 1\$)\.(?=<\/p>)/g, '$1。'],
        // tangramos6: the pieces of the same size, tied to their sentence
        [/Genauso groß: ([^<]*?) \(hell markiert\)\./g, (m, l) => '同样大的：' + l.split(', ').map(n => ({ 'großes Dreieck': '大三角形',
            'mittleres Dreieck': '中三角形', 'kleines Dreieck': '小三角形', 'Quadrat': '正方形', 'Parallelogramm': '平行四边形' })[n] || n).join('、') +
            '（浅色标出）。'],
    ]
});
