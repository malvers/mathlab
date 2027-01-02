/* js/buch-zh/gy8.js — Chinese for the widgets of js/buch-gy8.js.
 * Loaded by the Chinese editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy8', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book zh-16 mathe7-zh (the widgets of OS 7; keys of the tr-12 block, which zh has no block of yet):
        // termbaum8 (Term = 式子, Teilterm = 部分式子, Knoten = 结点)
        'Term': '式子', 'Wert für $x$': '$x$ 的值',
        // gluecksrad8 (Glücksrad = 幸运转盘, Feld = 格, Laplace-Versuch = 古典概型（拉普拉斯试验）; the counts are rules below)
        'Felder': '格数', 'ein Feld weniger': '减少一格', 'ein Feld mehr': '增加一格', 'gleich groß': '大小相同',
        'verschieden groß': '大小不同', 'Größe der Felder': '各格的大小', 'Drehen': '转动',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book zh-16 mathe7-zh:
        // termbaum8 (the sentences with the term in them are rules below)
        ['Gerechnet wird von unten nach oben.', '从下往上计算。'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', '点一个结点：它对应的部分式子就会亮起来。'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', '点转盘上的格：它们组成事件 $E$（黄色）。然后转动转盘。'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', '所有的格大小相同：这是一个<b>古典概型</b>（拉普拉斯试验）。'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', '各格<b>大小不同</b>：这<b>不是</b>古典概型。'],
        ['$ wäre falsch.', '$ 是错的。'], ['Es zählt der Anteil am ganzen Rad: ', '要看它占整个转盘的比例：'],
        [' · Wahrscheinlichkeit $P(E)', ' · 概率 $P(E)'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the division sign ÷ of Chinese schools in what the gy8 widgets write, tied to their markup (a map scale 1 : 1000 keeps its colon)
        // termbaum8: the node ":" of the tree, the term buttons and the aria label of the tree ("(x + 6) : 2"), the TeX of its sentences
        [/(<text class="tb8-op"[^>]*>):(?=<)/g, '$1÷'],
        [/(<button type="button" data-v="[a-z]">[^<$]*\)) (?::|\\div) (?=\d)/g, '$1 ÷ '],
        [/(Rechenbaum des Terms [^"<$]*\)) (?::|\\div) (?=\d)/g, '$1 ÷ '],
        [/^[\s\S]*(?:Der Term \$|der Teilterm \$)[\s\S]*$/, s => s.replace(/\$[^$]*\$/g, t => t.replace(/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '))],
        // the operation behind the bar of an equation (the waage of js/buch-gleichungen.js on pages with gy8 widgets): "\big|\\; :4" → "\big|\\; \div 4"
        [/\\big\|\\; :/g, m => m.slice(0, -1) + '\\div '],
        // sets of whole numbers written by the widgets (gluecksrad8 …): Chinese schools separate the elements with commas, {1, 2, 3}
        [/\\\{((?:\d+|\\ldots)(?:; (?:\d+|\\ldots))+)\\\}/g, (m, l) => '\\{' + l.replace(/; /g, ', ') + '\\}'],
        // book zh-16 mathe7-zh:
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$." and the selected node
        // (和、差、积、商、乘方; 加数、被减数与减数、因数、被除数与除数、底数与指数)
        ...(() => {
            const K = { Summe: '和', Differenz: '差', Produkt: '积', Quotient: '商', Potenz: '乘方' };
            const LAST = { Summe: '加法', Differenz: '减法', Produkt: '乘法', Quotient: '除法', Potenz: '乘方' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => '式子 $' + t + '$ 是一个<b>' + K[k] + '</b>：最后一步做的是' + LAST[k] + '。'],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => ({ 'Summanden': '两个加数', 'Minuend und Subtrahend': '被减数和减数', 'Faktoren': '两个因数', 'Dividend und Divisor': '被除数和除数' })[p] + '：$' + a + '$ 和 $' + b + '$。'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => '底数 $' + a + '$，指数 $' + b + '$。'],
                [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => '当 $x = ' + v + '$ 时，它的值为 '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => '已选：部分式子 $' + t + '$，是一个值为 $' + v + '$ 的' + K[k] + '。'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => '已选：字母 $x$，它的值为 $' + v + '$。'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => '已选：数 $' + v + '$。'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => '式子 ' + t + ' 的运算树'],
            ];
        })(),
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, '有 $1 个格的幸运转盘'],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => '最近一次：第 <b>' + f + '</b> 格，事件 $E$ ' + (n ? '没有发生。' : '发生了。')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => '已转动：$' + a + '$ 次 · $E$ 发生：$' + b + '$ 次 · 频率 '],
    ]
});
