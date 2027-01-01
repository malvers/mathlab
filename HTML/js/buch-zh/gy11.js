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
    },
    phrase: [
        // book zh-4 mathe12lk-zh:
        // kettenregel
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$ &nbsp;·&nbsp; 外层 $u(z) = '], ['$, innen $v(x) = ', '$，内层 $v(x) = '],
        ['An der Stelle $x_0 = ', '在 $x_0 = '], ['$ ist $v(x_0) = ', '$ 处，$v(x_0) = '], ['$: $v(x_0) = ', '$ 处：$v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$：$f$ 在那里没有定义或不可导。把点拖到别处。'],
        ["$, also $f'(x_0) \\approx ", "$，所以 $f'(x_0) \\approx "],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0.0001$): $', '$。用差商检验（$h = 0.0001$）：$'],
    ],
    rule: [
        // book zh-4 mathe12lk-zh:
        // kettenregel: the full stop after the last formula of the sentence (after the number rule: 0{,}0001 → 0.0001)
        [/(\(\$h = 0\.0001\$\): \$[^$]*)\$\./g, '$1$。'],
    ]
});
