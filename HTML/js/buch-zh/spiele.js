/* js/buch-zh/spiele.js — Chinese for the widgets of js/buch-spiele.js.
 * Loaded by the Chinese editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('spiele', {
    word: {
        // book zh-24 pruefung-zh (Abitur: start page, abi-*):
        // the whole module (first Chinese book with the widgets of js/buch-spiele.js)
        // helpers: the random variables on two dice (RV, the keys of verteilung); 'Augensumme', 'Zufallsgröße' as js/buch-zh/stochastik.js
        'Augensumme': '点数之和', 'Zufallsgröße': '随机变量', 'Differenz': '点数之差', 'Maximum': '最大值', 'Anzahl Sechsen': '六点的个数',
        // the games of spielstreuung (GAMES): Münzwette = 掷硬币赌局, Los = 彩票, Einsatz = 赌注, Wappen = 正面, Zahl = 反面
        'Glücksrad': '幸运转盘', 'Münzwette': '掷硬币赌局', 'Los': '彩票',
        'Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.': '赌注 1 欧元。正面：返还 2 欧元，反面：什么也没有。',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.': '赌注 1 欧元。以 $\\tfrac{1}{10}$ 的概率返还 10 欧元，否则什么也没有。',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.': '赌注 1 欧元。以 $\\tfrac{1}{100}$ 的概率返还 100 欧元，否则什么也没有。',
        // verteilung: two dice, 36 ordered pairs
        'Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße': '两颗骰子的 36 种结果及随机变量的值', '2. Würfel →': '第 2 颗骰子 →',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': '概率分布的条形图',
        // spielstreuung: the eight players and their balances
        'Spiel': '游戏', 'Noch einmal spielen': '再玩一次', 'Runde': '轮', 'Kontostand in €': '账户余额（欧元）',
        'Kontostände von acht Spielern über hundert Runden': '八名玩家一百轮中的账户余额',
        // fairesspiel: Pasch = 对子, Einsatz = 赌注, Auszahlung = 返还金额
        'Beim Schulfest wirft man zwei Würfel. Ein <b>Pasch</b> (zwei gleiche Augenzahlen) bringt den ersten Preis, die <b>Augensumme 7</b> den zweiten, alles andere nichts. Der Einsatz ist in jedem Fall weg.':
        '校园节上掷两颗骰子。<b>对子</b>（两颗点数相同）得一等奖，<b>点数之和为 7</b> 得二等奖，其他情况什么也没有。赌注无论如何都不退还。',
        'Einsatz $e$': '赌注 $e$', 'Auszahlung bei Pasch': '对子的返还金额', 'Auszahlung bei Summe 7': '点数和为 7 的返还金额',
        'Fairen Einsatz einstellen': '设为公平赌注', '1000 Spiele': '1000 局', 'Ergebnis': '结果', 'Pasch': '对子', 'Summe 7': '和为 7', 'sonst': '其他',
        'Gewinn $x_i$ in €': '收益 $x_i$（欧元）', 'Das Spiel ist <b>fair</b>.': '这个游戏是 <b>公平的</b>。',
        'Lass das Spiel 1000-mal laufen und vergleiche den mittleren Gewinn mit dem Erwartungswert.': '让游戏运行 1000 次，把平均收益与数学期望比较。',
        // book zh-12 mathegy8-zh:
        // check helper: the class name check.mjs reads as text
        'b-svgbox sp-grid': 'b-svgbox sp-grid',
    },
    phrase: [
        // book zh-24 pruefung-zh (Abitur: start page, abi-*):
        // helpers: the sentences of the random variables (RV.say): "$X$ = die Summe der beiden Augenzahlen."
        ['die Summe der beiden Augenzahlen', '两颗骰子的点数之和'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', '两颗骰子点数之差，大的减小的'],
        ['die größere der beiden Augenzahlen', '两颗骰子中较大的点数'],
        ['wie viele der beiden Würfel eine Sechs zeigen', '两颗骰子中掷出六点的个数'],
        // verteilung
        ['. Tippe auf ein Feld oder einen Wert.', '。点一个格子或一个值。'],
        ['Alle Wahrscheinlichkeiten zusammen ergeben $1$.', '所有概率之和为 $1$。'],
        // spielstreuung
        [' = 0$: Das Spiel ist <b>fair</b>.', ' = 0$：这个游戏是 <b>公平的</b>。'],
        ['Standardabweichung $\\sigma = \\sqrt{V(X)} \\approx ', '标准差 $\\sigma = \\sqrt{V(X)} \\approx '],
        ['$ € · gestrichelt: $\\pm\\sigma\\sqrt{n}$, nach 100 Runden $\\pm ', '$ 欧元 · 虚线：$\\pm\\sigma\\sqrt{n}$，100 轮后 $\\pm '],
        ['Kontostände nach 100 Runden: ', '100 轮后的账户余额：'],
        [' €. Gleicher Erwartungswert, aber je größer $\\sigma$, desto weiter liegen Gewinner und Verlierer auseinander: <b>$\\sigma$ misst das Risiko.</b>',
        ' 欧元。数学期望相同，但 $\\sigma$ 越大，赢家和输家相差越远：<b>$\\sigma$ 衡量风险。</b>'],
        // fairesspiel: the verdict before " Fair wäre der Einsatz …"
        ['Das Spiel ist <b>fair</b>.', '这个游戏是 <b>公平的</b>。'],
        // book zh-20 mathegy10-zh:
        // verteilung: where js/buch-zh/stochastik.js is loaded first, its rule has already written "$X$ = …。", the hint follows
        // without its full stop; the piece of the result sentence as the source writes it (the whole sentence is the rule below)
        [' Tippe auf ein Feld oder einen Wert.', '点一个格子或一个值。'],
        [' der 36 gleich wahrscheinlichen Ergebnisse gehören dazu. Alle Wahrscheinlichkeiten zusammen ergeben $1$.', ' 种属于它（共 36 种等可能结果）。所有概率之和为 $1$。'],
        // spielstreuung: the notation rule of js/buch-zh/stochastik.js has already written V(X) as D(X) (人教A版); the pieces of the
        // first line as the source writes them (the whole line is the rule of zh-24 below)
        ['Standardabweichung $\\sigma = \\sqrt{D(X)} \\approx ', '标准差 $\\sigma = \\sqrt{D(X)} \\approx '],
        ['Gewinn $X$ pro Spiel: $', '每局的盈利 $X$：$'], ['$ € mit $', '$ 欧元，概率为 $'],
    ],
    rule: [
        // book zh-24 pruefung-zh (Abitur: start page, abi-*):
        // verteilung: "· 6 der 36 gleich wahrscheinlichen Ergebnisse gehören dazu."
        [/ · (\d+) der 36 gleich wahrscheinlichen Ergebnisse gehören dazu\./g, ' · 36 种等可能结果中有 $1 种属于它。'],
        // spielstreuung: "Gewinn $X$ pro Spiel: $1$ € mit $\tfrac12$, $-1$ € mit $\tfrac12$ · "
        [/Gewinn \$X\$ pro Spiel: \$([^$]*)\$ € mit \$([^$]*)\$, \$([^$]*)\$ € mit \$([^$]*)\$ · /g,
        (m, v1, p1, v2, p2) => '每局收益 $X$：以 $' + p1 + '$ 的概率得 $' + v1 + '$ 欧元，以 $' + p2 + '$ 的概率得 $' + v2 + '$ 欧元 · '],
        // fairesspiel: the verdict, the fair stake and the simulation
        [/Für die Spielerin oder den Spieler <b>(un)?günstig<\/b>: Die Klasse (verdient|verliert) im Mittel ([-\d.,]+) (?:€|欧元) pro Spiel\./g,
        (m, un, v, x) => '对玩家 <b>' + (un ? '不利' : '有利') + '</b>：班级平均每局' + (v === 'verdient' ? '赚' : '亏') + ' ' + x + ' 欧元。'],
        [/ Fair wäre der Einsatz \$e = ([^$]*)\$ €\./g, '公平的赌注应为 $e = $1$ 欧元。'],
        // (the count comes from toLocaleString('de-DE'): its thousands point is dropped, "1.000" would read as a decimal)
        [/Gespielt: ([\d.,]+) Spiele, mittlerer Gewinn <b>([^<]*?) ?(?:€|欧元)<\/b> pro Spiel \(Erwartungswert ([^)]*?) ?(?:€|欧元)\)\./g,
            (m, n, g, e) => '已玩 ' + n.replace(/\./g, '') + ' 局，每局平均收益 <b>' + g + ' 欧元</b>（数学期望 ' + e + ' 欧元）。'],
        // book zh-20 mathegy10-zh:
        // spielstreuung: "… nach 100 Runden $\pm 10$ €</p>" → "… $ 欧元</p>"
        [/\$ €<\/p>/g, '$ 欧元</p>'],
        // book zh-19 mathe10-zh:
        // fairesspiel: the amount of the verdict with the decimal point (the rule of zh-24 above keeps the German "0,50")
        [/(班级平均每局[赚亏] )(\d+),(\d+)/g, '$1$2.$3'],
    ]
});
