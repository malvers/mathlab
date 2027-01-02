/* js/buch-zh/gy8.js — Chinese for the widgets of js/buch-gy8.js.
 * Loaded by the Chinese editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 * The entries of termbaum8 and gluecksrad8 are those of the zh-12 block (mathegy8-zh) letter for letter.
 */
window.BuchZH && BuchZH.add('gy8', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book zh-15 mathe6-zh: rueckwaerts8 (the entries of the zh-12 block of mathegy8-zh letter for letter; 'Richtig!' as js/buch-zh/zahlen.js)
        'Rückwärts: ein Schritt': '逆推：一步', 'rw8-chain rw8-back': 'rw8-chain rw8-back', 'geteilt durch': '除以', 'Neues Rätsel': '新谜题', 'Startzahl': '起始数',
        // book zh-16 mathe7-zh:
        // termbaum8 (Term = 式子 as js/buch-zh/exponential.js, Teilterm = 子式, Knoten = 节点, Rechenbaum = 运算树)
        'Term': '式子', 'Wert für $x$': '$x$ 的值', 'b-svgbox g-svg tb8-pic': 'b-svgbox g-svg tb8-pic',
        // check helpers: the pieces of TNAME, which the rules below consume in their sentences ('Differenz' as js/buch-zh/spiele.js)
        'eine': '一个', 'ein': '一个', 'Summanden': '加数', 'Differenz': '点数之差', 'Minuend und Subtrahend': '被减数和减数', 'Produkt': '积',
        'Faktoren': '因数', 'Quotient': '商', 'Dividend und Divisor': '被除数和除数', 'Potenz': '乘方', 'Basis und Exponent': '底数和指数',
        // gluecksrad8 (Glücksrad = 转盘, Feld = 扇区, Laplace-Versuch = 等可能试验; the counts are rules below)
        'Felder': '扇区', 'ein Feld weniger': '少一个扇区', 'ein Feld mehr': '多一个扇区', 'gleich groß': '大小相等',
        'verschieden groß': '大小不等', 'Größe der Felder': '扇区的大小', 'Drehen': '转动',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book zh-15 mathe6-zh: rueckwaerts8 (the entries of the zh-12 block letter for letter)
        ['Das passt nicht.', '不对。'], ['Richtig!', '正确！'],
        // check helpers: the source pieces of the sentences the rules below translate whole
        ['Ich denke mir eine Zahl und rechne: ', '我心里想了一个数，然后'], ['. Heraus kommt $', '。结果是 $'], ['$. Welche Zahl war es?', '$。这个数是多少？'],
        ['Mit $', '用 $'], ['Rückwärts von $', '从 $'], ['$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>', '$ 出发，用逆运算倒推回去：起始数是 <b>'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            '在第一个方框里试一个数，或者逆推：每一步运算都换成它的逆运算，加换成减，乘换成除。'],
        // book zh-16 mathe7-zh:
        // termbaum8 (the sentences with the term in them are rules below)
        ['Gerechnet wird von unten nach oben.', '从下往上计算。'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', '点一下一个节点：它的子式就会亮起来。'],
        // check helpers: the source pieces of the sentences the rules below translate whole ('$ ist ' as js/buch-zh/gleichungen.js)
        ['Der Term $', '式子 $'], ['$ ist ', '$，'], ['</b>: Zuletzt wird ', '</b>：最后一步做的是'], ['Basis $', '底数 $'], ['$, Exponent $', '$，指数 $'],
        ['Für $x = ', '当 $x = '], ['$ hat er den Wert ', '$ 时，它的值为 '], ['Ausgewählt: ', '选中：'], ['der Teilterm $', '子式 $'],
        [' mit dem Wert $', '，值为 $'], ['die Variable $x$ mit dem Wert $', '变量 $x$，值为 $'], ['die Zahl $', '数 $'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', '点一下转盘上的扇区：它们构成事件 $E$（黄色）。然后转动转盘。'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', '所有扇区大小相等：这是一个<b>等可能试验</b>。'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', '扇区<b>大小不等</b>：这<b>不是</b>等可能试验。'],
        ['$ wäre falsch. ', '$ 是错误的。'], ['$ wäre falsch.', '$ 是错误的。'], ['Es zählt der Anteil am ganzen Rad: ', '重要的是它占整个转盘的比例：'],
        [' · Wahrscheinlichkeit $P(E)', ' · 概率 $P(E)'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the division sign ÷ of Chinese junior-high books in what the gy8 widgets write (as js/buch-tr/gy8.js); tied to their markup,
        // so a ratio or a map scale (1 : 1000) of another widget on a page that loads gy8 keeps its colon
        [/(<text class="tb8-op"[^>]*>):(?=<)/g, '$1÷'],
        [/(<button type="button" data-v="[a-z]">[^<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/(Rechenbaum des Terms [^"<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/^[\s\S]*(?:Der Term \$|der Teilterm \$)[\s\S]*$/, s => s.replace(/\$[^$]*\$/g, t => t.replace(/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '))],
        [/(class="rw8-op[^"]*">(?:← )?):/g, '$1÷'],
        // the operation behind the bar of an equation: "\big|\\; :4" → "\big|\\; \div 4"
        [/\\big\|\\; :/g, m => m.slice(0, -1) + '\\div '],
        // sets of whole numbers written by the widgets (gluecksrad8 …): Chinese schools separate the elements with commas, {1, 2, 3}
        [/\\\{((?:\d+|\\ldots)(?:; (?:\d+|\\ldots))+)\\\}/g, (m, l) => '\\{' + l.replace(/; /g, ', ') + '\\}'],
        // book zh-15 mathe6-zh: rueckwaerts8 (the entries of the zh-12 block letter for letter): ÷ on the operation boxes,
        // the puzzle in words ("加 5，再乘 3，再除以 2 …"), the try and the backward solution
        [/(class="rw8-op[^"]*">(?:← )?):/g, '$1÷'],
        ...(() => {
            const op = q => q.replace(/^plus (\d+)$/, '加 $1').replace(/^minus (\d+)$/, '减 $1').replace(/^mal (\d+)$/, '乘 $1').replace(/^geteilt durch (\d+)$/, '除以 $1');
            return [
                [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g,
                    (m, ops, e) => '我心里想了一个数，然后' + ops.split(', dann ').map(op).join('，再') + '。结果是 $' + e + '$。这个数是多少？'],
                [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => '用 $' + a + '$ 得到 $' + b + '$。'],
                [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>([^<]*)<\/b>\./g, (m, e, s) => '从 $' + e + '$ 出发，用逆运算倒推回去：起始数是 <b>' + s + '</b>。'],
            ];
        })(),
        // book zh-16 mathe7-zh:
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$." and the selected node
        // (和, 差, 积, 商, 乘方; the parts 加数, 被减数 / 减数, 因数, 被除数 / 除数, 底数 / 指数)
        ...(() => {
            const K = { Summe: '和', Differenz: '差', Produkt: '积', Quotient: '商', Potenz: '乘方' };
            const LAST = { Summe: '加法', Differenz: '减法', Produkt: '乘法', Quotient: '除法', Potenz: '乘方' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => '式子 $' + t + '$ 是一个<b>' + K[k] + '</b>：最后一步做的是' + LAST[k] + '。'],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => ({ 'Summanden': '加数', 'Minuend und Subtrahend': '被减数和减数', 'Faktoren': '因数', 'Dividend und Divisor': '被除数和除数' })[p] + '：$' + a + '$ 和 $' + b + '$。'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => '底数 $' + a + '$，指数 $' + b + '$。'],
                [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => '当 $x = ' + v + '$ 时，它的值为 '],
                [/(<\/span>)\. Gerechnet wird von unten nach oben\./g, '$1。从下往上计算。'],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => '选中：子式 $' + t + '$，一个值为 $' + v + '$ 的' + K[k] + '。'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => '选中：变量 $x$，它的值为 $' + v + '$。'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => '选中：数 $' + v + '$。'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => '式子 ' + t + ' 的运算树'],
            ];
        })(),
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, '有 $1 个扇区的转盘'],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => '上一次：扇区 <b>' + f + '</b>，事件 $E$ ' + (n ? '没有发生。' : '发生了。')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => '转动：$' + a + '$ 次 · $E$ 发生：$' + b + '$ 次 · 频率 '],
    ]
});
