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
        // book zh-16 mathe7-zh:
        // the presets of wuerfelbauos6 (module data outside the widgets, check.mjs os6/*)
        'Treppe': '台阶', 'Turm': '塔', 'Mauer': '墙', 'Selbst bauen': '自己搭',
        // tangramos6 (the buttons "Größe", "Mischen", "Ordnen"; the list of the pieces of the same size is a rule below)
        'Tangram: sieben Teile in einem Quadrat': '七巧板：一个正方形中的七块', 'Größe': '大小', 'Mischen': '打乱', 'Ordnen': '排好',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book zh-16 mathe7-zh:
        // tangramos6: the pieces and the lines under the piece's name (the bold name on its own line is a word)
        ['großes Dreieck', '大三角形'], ['mittleres Dreieck', '中三角形'], ['kleines Dreieck', '小三角形'],
        ['Anteil am Quadrat: $', '占正方形的：$'], ['Ist das Quadrat 4 cm × 4 cm groß, hat das Teil $', '如果正方形是 4 cm × 4 cm，这一块的面积是 $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', '点一块。七块合起来就是整个正方形：$'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-16 mathe7-zh:
        // tangramos6: the full stop after the area of the piece and after the sum of the seven
        [/(\\text\{ cm\}\^2\$|= 1\$)\.(?=<\/p>)/g, '$1。'],
        // tangramos6: the pieces of the same size, tied to their sentence
        [/Genauso groß: ([^<]*?) \(hell markiert\)\./g, (m, l) => '同样大的：' + l.split(', ').map(n => ({ 'großes Dreieck': '大三角形',
            'mittleres Dreieck': '中三角形', 'kleines Dreieck': '小三角形', 'Quadrat': '正方形', 'Parallelogramm': '平行四边形' })[n] || n).join('、') +
            '（浅色标出）。'],
    ]
});
