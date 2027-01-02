/* js/buch-zh/zahlen.js — Chinese for the widgets of js/buch-zahlen.js.
 * Loaded by the Chinese editions right after js/buch-zahlen.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('zahlen', {
    word: {
        // book zh-6 mathefos11-zh:
        // zh0 helpers of the module: schaltung (CIRCUITS); Wechselschaltung = 双控开关电路 (staircase circuit)
        'Reihe (UND)': '串联（与）', 'Parallel (ODER)': '并联（或）', 'Wechselschaltung': '双控开关电路',
        'Die Lampe leuchtet nur, wenn <b>beide</b> Schalter geschlossen sind.': '只有<b>两个</b>开关都闭合时，灯才亮。',
        'Die Lampe leuchtet, wenn <b>mindestens einer</b> der Schalter geschlossen ist.': '只要<b>至少一个</b>开关闭合，灯就亮。',
        'Treppenhaus: Jeder der beiden Schalter kann die Lampe ein- und ausschalten. Sie leuchtet, wenn beide Schalter <b>gleich</b> stehen.': '楼梯间：两个开关中的每一个都能开灯和关灯。两个开关位置<b>相同</b>时，灯亮。',
        // zahlenbereiche: the labels of the numbers in the diagram with a decimal point
        '0,25': '0.25', '0,3̅': '0.3̅', '−1,5': '−1.5', '0,10100…': '0.10100…', '√0,49': '√0.49', '−0,6̅': '−0.6̅',
        'b-out zb-card': 'b-out zb-card',   // a class name that check.mjs takes for text (identity)
        'Kleinster Bereich:': '最小的数集：', 'Nächste Zahl': '下一个数', 'DIE ZAHL': '这个数', 'Richtig!': '正确！',
        'In welchen <b>kleinsten</b> Zahlenbereich gehört sie? Tippe auf einen Knopf oder ins Bild.': '它属于哪个<b>最小的</b>数集？点一个按钮或点图中的区域。',
        'Zahlenbereiche als ineinander liegende Mengen: N in Z in Q in R': '数集是一层套一层的集合：N 在 Z 中，Z 在 Q 中，Q 在 R 中',
        // komplex (exkurse)
        'Rechenart': '运算', 'Gaußsche Zahlenebene mit zwei komplexen Zahlen als Pfeile': '复平面，两个复数用箭头表示',
        'Ergebnis': '结果',
        // schaltung (exkurse)
        'Schaltung': '电路', 'Schalter $a$ umlegen': '拨动开关 $a$', 'Schalter $b$ umlegen': '拨动开关 $b$',
        'Schalter a': '开关 a', 'Schalter b': '开关 b', 'Quelle': '电源',
        'Stromkreis mit zwei Schaltern und einer Lampe': '有两个开关和一盏灯的电路',
        // schaltung: the pieces of "→ Lampe <b>an</b>" for check.mjs (at run time the rule above has turned the whole)
        'aus': '关', 'an': '开',
        // book zh-13 mathegy9-zh: its widget words are already in the blocks above
    },
    phrase: [
        // book zh-6 mathefos11-zh:
        // zh0 helpers of the module: the cover and why a number belongs to its set (helpers NUMS, SET_NAME)
        ['Titelbild: zwei Geraden mit Schnittpunkt, eine Parabel, eine Funktion dritten Grades mit drei Nullstellen und ein Säulendiagramm',
            '封面图：两条相交的直线、一条抛物线、一个有三个零点的三次函数和一个柱形图'],
        ['eine natürliche Zahl', '一个自然数'], ['eine negative ganze Zahl', '一个负整数'],
        ['ein Bruch, der keine ganze Zahl ist', '一个不是整数的分数'], ['periodisch: ', '循环小数：'],
        ['$ ist irrational: nicht abbrechend und nicht periodisch', '$ 是无理数：无限不循环小数'],
        ['$ ist irrational', '$ 是无理数'], [' ist irrational', ' 是无理数'],
        ['nicht abbrechend und nicht periodisch, also irrational', '无限不循环，所以是无理数'],
        ['$5$ ist keine Quadratzahl, also ist $\\sqrt{5}$ irrational', '$5$ 不是平方数，所以 $\\sqrt{5}$ 是无理数'],
        ['der Betrag: ', '绝对值：'],
        ['natürliche Zahlen', '自然数'], ['ganze Zahlen', '整数'], ['rationale Zahlen', '有理数'], ['reelle Zahlen', '实数'],
        // zahlenbereiche: the answers (the word order is in the rules below)
        ['. Damit liegt sie auch in jedem größeren Bereich.', '。因此它也属于每一个更大的数集。'],
        ['. Tipp: ', '。提示：'], ['Lässt sie sich als Bruch schreiben?', '它能写成分数吗？'], ['Rechne sie zuerst aus.', '先把它算出来。'],
        [' · Richtig: ', ' · 正确：'], ['Richtig: ', '正确：'], [' von ', ' / '], ['Sie liegt zwar in $', '它虽然属于 $'],
        ['$, aber es gibt einen <b>kleineren</b> Bereich.', '$，但还有一个<b>更小</b>的数集。'], ['Nein, $', '不对，$'], ['$ gehört nicht zu den ', '$ 不属于'],
        // komplex
        ['\\text{(an der reellen Achse gespiegelt)}', '\\text{（关于实轴对称）}'], [' · Betrag $', ' · 模 $'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird aus dem letzten Summanden eine reelle Zahl. Die Beträge multiplizieren sich, die Winkel addieren sich.', '因为 $\\mathrm{i}^2 = -1$，最后一项变成了实数。模相乘，辐角相加。'],
        // schaltung: L is the lamp
        ['Term: $L = ', '式子：$L = '], ['$ · jetzt: $a = ', '$ · 现在：$a = '],
        ['$ → Lampe <b>', '$ → 灯<b>'],
    ],
    rule: [
        // book zh-6 mathefos11-zh:
        // zahlenbereiche: "Richtig: 3 von 5" → "5 次中答对 3 次" and the Chinese word order of the answers
        [/Richtig: (\d+) von (\d+)/g, '正确：$2 次中答对 $1 次'],
        [/\$ liegt in \$(\\mathbb\{[NZQR]\})\$: /g, (m, k) => '$ 属于 $' + k + '$：'],
        [/Sie liegt zwar in \$(\\mathbb\{[NZQR]\})\$, aber es gibt einen <b>kleineren<\/b> Bereich\./g, (m, k) => '它虽然属于 $' + k + '$，但还有一个<b>更小</b>的数集。'],
        [/^Nein, \$(.+?)\$ gehört nicht zu den (natürliche|ganze|rationale|reelle) Zahlen\. Tipp: /, (m, x, k) => '不对，$' + x + '$ 不是' + { 'natürliche': '自然数', 'ganze': '整数', 'rationale': '有理数', 'reelle': '实数' }[k] + '。提示：'],
        // schaltung: "→ Lampe <b>an</b>" / "<b>aus</b>" (the rules run before the pieces)
        [/→ Lampe <b>an<\/b>/g, '→ 灯<b>亮</b>'], [/→ Lampe <b>aus<\/b>/g, '→ 灯<b>灭</b>'],
    ]
});
