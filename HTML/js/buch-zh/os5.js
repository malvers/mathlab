/* js/buch-zh/os5.js — Chinese for the widgets of js/buch-os5.js.
 * Loaded by the Chinese editions right after js/buch-os5.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grade 5: the words of 人教版 小学). After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang zh
 * zh0 (book zh-14, 02.01.2027): the steps of written arithmetic (schriftlichos5) the Chinese primary school way: 竖式, 进位 (carry),
 * 退位 (Entbündeln, "1 个十 → 10 个一"), 往上加 (Ergänzen), 验算 / 估算; ÷ for division, inside TeX too.
 */
(function () {
    'use strict';
    // the places of the step-by-step arithmetic: column names (个位:) and the unit after a number (1 个十 → 10 个一)
    const PL = { Tausendstel: '千分位', Hundertstel: '百分位', Zehntel: '十分位', Einer: '个位', Zehner: '十位',
        Hunderter: '百位', Tausender: '千位', Zehntausender: '万位', Hunderttausender: '十万位', Millionen: '百万位',
        Zehnmillionen: '千万位', Hundertmillionen: '亿位', Milliarden: '十亿位' };
    const UN = { Tausendstel: '个千分之一', Hundertstel: '个百分之一', Zehntel: '个十分之一', Einer: '个一', Zehner: '个十',
        Hunderter: '个百', Tausender: '个千', Zehntausender: '个万', Hunderttausender: '个十万', Million: '个百万',
        Millionen: '个百万', Zehnmillion: '个千万', Zehnmillionen: '个千万', Hundertmillion: '个亿',
        Hundertmillionen: '个亿', Milliarden: '个十亿' };
    const PK = Object.keys(PL).join('|'), UK = Object.keys(UN).sort((a, b) => b.length - a.length).join('|');

window.BuchZH && BuchZH.add('os5', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs os5/*)
        // askRow: the feedback after "检查"
        'noch nicht': '还不对',
        // schriftlichos5 (buildAdd, buildSub, buildMul, buildDiv): the first step and the errors
        'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer. Gerechnet wird von rechts nach links.':
            '把两个数的相同数位对齐，上下写好：个位对个位。从右往左算。',
        'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer, Komma unter Komma. Fehlende Stellen hinter dem Komma füllst du mit Nullen auf. Gerechnet wird von rechts nach links.':
            '把两个数的相同数位对齐，上下写好：个位对个位，小数点对小数点。小数点后面不够的位数用 0 补足。从右往左算。',
        'Schreibe die Zahlen stellengerecht untereinander. Gerechnet wird von rechts nach links, beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.':
            '把两个数的相同数位对齐，上下写好。从右往左算；退位时，从前一位退 1，在这一位上当 10。',
        'Schreibe die Zahlen stellengerecht untereinander, Komma unter Komma. Gerechnet wird von rechts nach links, beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.':
            '把两个数的相同数位对齐，小数点对小数点，上下写好。从右往左算；退位时，从前一位退 1，在这一位上当 10。',
        'Schreibe die Zahlen stellengerecht untereinander. Gerechnet wird von rechts nach links, beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?':
            '把两个数的相同数位对齐，上下写好。从右往左算；往上加时要问：从下面的数到上面的数还差多少？',
        'Schreibe die Zahlen stellengerecht untereinander, Komma unter Komma. Gerechnet wird von rechts nach links, beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?':
            '把两个数的相同数位对齐，小数点对小数点，上下写好。从右往左算；往上加时要问：从下面的数到上面的数还差多少？',
        'Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal.':
            '把算式横着写。用第一个因数依次去乘第二个因数的每一位数字。',
        'Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal, zuerst ohne auf das Komma zu achten.':
            '把算式横着写。用第一个因数依次去乘第二个因数的每一位数字，先不看小数点。',
        'Die zweite Zahl ist größer als die erste. In den natürlichen Zahlen geht diese Subtraktion nicht.':
            '第二个数比第一个数大。在自然数中，这个减法做不了。',
        'Der zweite Faktor muss hier eine natürliche Zahl sein. Tausche die Faktoren, wenn nötig.':
            '这里第二个因数必须是自然数。需要的话，把两个因数交换一下。',
        'Bitte höchstens sieben Ziffern im ersten und drei im zweiten Faktor.': '第一个因数最多七位，第二个因数最多三位。',
        'Hier teilst du durch eine einstellige Zahl von 1 bis 9.': '这里除数是 1 到 9 之间的一位数。',
        'Bitte höchstens acht Ziffern.': '最多八位数字。',
        // vorrangSteps: the rule of every step (运算顺序) and the errors
        'Klammer zuerst': '先算括号', 'Klammer zuerst, darin Punkt vor Strich': '先算括号，括号里先乘除后加减',
        'Klammer zuerst, von links nach rechts': '先算括号，从左往右',
        'Klammer zuerst, darin Punkt vor Strich, von links nach rechts': '先算括号，括号里先乘除后加减，从左往右',
        'Punkt vor Strich': '先乘除后加减', 'Punkt vor Strich, von links nach rechts': '先乘除后加减，从左往右',
        'von links nach rechts': '从左往右', 'die letzte Rechnung': '最后一步', 'Ergebnis': '结果',
        'Durch 0 kann man nicht teilen.': '不能除以 0。',
        // MOTIF (bandos5): the three motifs
        'Fahne': '旗子', 'Schlüssel': '钥匙', 'Blume': '花',
        // book zh-14 mathe5-zh:
        // titelbildos5 (the cover of OS 5)
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            '封面图：一个正方体的直观图和它的展开图、一个有两个彩色三分之一的圆、一只轴对称的蝴蝶、巴比伦楔形文字的数和一条数轴',
        // zahlenstrahlos5: 分度 (the step from mark to mark), 前一个数 / 后一个数
        'Erkunden': '探索', 'Ablesen': '读数', 'Einteilung': '分度', 'Welche Zahl ist markiert?': '标出的是哪个数？',
        'Neue Aufgabe': '换一题',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            '从左边的数开始数刻度线。相邻两条刻度线之间的一步有多大？',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            '在数轴上拖动这个点。越往右，数越大。',
        // schriftlichos5: 竖式加法、减法（往上加 / 退位）、乘法、除法 ("Ergänzen" is the gy5 word 补全)
        'Addieren': '加法', 'Subtrahieren': '减法', 'Multiplizieren': '乘法', 'Dividieren': '除法', 'Rechenart': '运算',
        'Entbündeln': '退位', 'Verfahren': '方法', 'Alles zeigen': '全部显示',
        'Bitte zwei Zahlen eingeben, zum Beispiel 4738 und 1296.': '请输入两个数，例如 4738 和 1296。',
        'Bitte höchstens drei Stellen nach dem Komma.': '小数点后面最多三位。',
        'Bitte Zahlen mit höchstens neun Stellen vor dem Komma.': '小数点前面最多九位。',
        // vorrangos5: 式子 (Term), 运算顺序
        'Eigener Term': '自己的式子', 'Alle Schritte': '全部步骤',
        'Das ist kein vollständiger Term. Prüfe Zahlen, Rechenzeichen und Klammern.': '这不是一个完整的式子。检查一下数、运算符号和括号。',
        'Unterstrichen ist, was als Nächstes gerechnet wird.': '画线的部分是下一步要算的。',
        'Erlaubt sind natürliche Zahlen, + − · : und Klammern. Für · darfst du auch * tippen, für : auch /.':
            '可以用自然数、+ − · ÷ 和括号。· 也可以输入 *，÷ 也可以输入 /。',
        // zehnerpotenzos5: 10 的乘方, 指数 (Hochzahl), 去掉末尾的 0, the calculator display
        'Zehnerpotenzen': '10 的乘方', 'Nullen abtrennen': '分出末尾的 0', 'Hochzahl': '指数', 'Anzeige des Taschenrechners': '计算器的显示',
        'Bitte eine natürliche Zahl mit höchstens 15 Stellen eingeben, zum Beispiel 4 700 000.': '请输入一个最多 15 位的自然数，例如 4 700 000。',
        'Die Zahl hat keine Endnull. Hier kann man keine Zehnerpotenz abtrennen.': '这个数的末尾没有 0。这里分不出 10 的乘方。',
        'Vor dem Malpunkt steht keine Endnull mehr: Das ist die kürzeste Schreibweise.': '乘号前面的数末尾已经没有 0 了：这是最短的写法。',
        'So zeigt ein Taschenrechner mit 10 Stellen die Zahl:': '一个能显示 10 位的计算器这样显示这个数：', 'Die Zahl passt in die Anzeige.': '这个数能显示得下。',
        // quadratos5: 平方数, 平方根; Plättchen = 小方片
        'Quadrieren': '求平方', 'Wurzel ziehen': '求平方根', 'Richtung': '方向', 'Seitenlänge n': '边长 n', 'Anzahl Plättchen': '小方片的个数',
        '1 Reihe mit 1 Plättchen ergibt ein Quadrat aus 1 Plättchen.': '1 行 1 个小方片，组成一个由 1 个小方片组成的正方形。',
        'Bitte eine Zahl von 1 bis 440 eingeben.': '请输入 1 到 440 之间的一个数。',
        // probierenos5: 通过尝试解方程和不等式
        'Aufgabe': '问题', 'Einsetzen': '代入', 'Alle Zahlen prüfen': '检验所有的数', 'stimmt!': '对了！',
        'Nimm eine größere Zahl.': '换一个大一点的数。', 'Nimm eine kleinere Zahl.': '换一个小一点的数。',
        'erfüllt die Ungleichung.': '满足这个不等式。', 'erfüllt sie nicht.': '不满足这个不等式。',
        'Zahlenstrahl mit den eingesetzten Zahlen': '标出代入过的数的数轴',
        // teilbarkeitos5: 整除的特征, 各位数字之和, 因数, 质数
        'Bitte eine natürliche Zahl von 1 bis 999 999 999 eingeben.': '请输入 1 到 999 999 999 之间的一个自然数。',
        'Durch 2 und durch 3 teilbar.': '能被 2 整除，也能被 3 整除。', 'Durch 2, aber nicht durch 3 teilbar.': '能被 2 整除，但不能被 3 整除。',
        'Durch 3, aber nicht durch 2 teilbar.': '能被 3 整除，但不能被 2 整除。', 'Weder durch 2 noch durch 3 teilbar.': '既不能被 2 整除，也不能被 3 整除。',
        'Die 1 hat nur einen Teiler. Sie ist keine Primzahl.': '1 只有一个因数。它不是质数。',
        // bruchteilos5: a fraction of a quantity in groups ("Zähler", "Nenner" are gy5 words)
        'Ganzes': '整体',
        'Das Ganze lässt sich nur in gleich große Gruppen teilen, wenn es ein Vielfaches des Nenners ist. Darum springt es in Schritten.':
            '只有当整体是分母的倍数时，才能把它平均分成几组。所以它是一步一步跳的。',
        'Alle Gruppen: Das ist das Ganze.': '所有的组：这就是整体。', 'Genau die Hälfte.': '正好是一半。',
        // halbesos5: two fractions compared by reasoning (分母相同, 分子相同, 和二分之一比, 离整体还差多少)
        'Zwei Bruchstreifen untereinander, mit der Marke für ein Halbes': '上下两条分数条，标出了二分之一的位置',
        'Die gefärbten Längen sind genau gleich: zwei Namen für dieselbe Zahl.': '涂色部分的长度完全相同：同一个数的两种写法。',
        'Hier hilft das Bild: Der längere gefärbte Streifen gehört zum größeren Bruch. Genau nachrechnen kannst du das in Klasse 6, wenn du Brüche erweiterst.':
            '这里看图有帮助：涂色部分更长的那条，分数更大。到 6 年级学了扩分，你就能准确地算出来。',
        // rundenos5: rounding decimals (精确到整数、十分位、百分位)
        'auf Ganze': '精确到整数', 'auf Zehntel': '精确到十分位', 'auf Hundertstel': '精确到百分位', 'Runden': '求近似数',
        'Der Zahlenstrahl zeigt nur den Ausschnitt zwischen den beiden möglichen Ergebnissen, wie unter einer Lupe. Zieh den Punkt.':
            '数轴只显示两个可能结果之间的那一段，就像在放大镜下一样。拖动这个点。',
        // wuerfelnetzos5: 正方体的展开图 (11 种), 骰子
        'Zufälliges Netz': '随机展开图', 'Alles löschen': '全部清除',
        'Tippe Quadrate an, um sie hinzuzufügen oder wegzunehmen. Sechs zusammenhängende Quadrate werden sofort geprüft.':
            '点正方形来添加或去掉它们。六个连在一起的正方形会立刻被检验。',
        'Die Quadrate hängen nicht alle zusammen.': '这些正方形没有全部连在一起。',
        'Jedes Quadrat muss mit einer ganzen Kante an ein anderes stoßen.': '每个正方形都必须有一整条边和另一个正方形相连。',
        'Kein Würfelnetz.': '不是正方体的展开图。',
        'Beim Falten würden die rot markierten Quadrate aufeinanderliegen, und eine Fläche des Würfels bliebe offen.':
            '折起来时，标成红色的正方形会重叠，正方体就有一个面空着。',
        'Ein Würfelnetz!': '是正方体的展开图！',
        'Die Zahlen zeigen, wie ein Spielwürfel beschriftet wäre: Gegenüberliegende Flächen haben dieselbe Farbe und ergeben zusammen 7.':
            '数字表示骰子上的点数会怎样排：相对的面颜色相同，点数之和是 7。',
        'Ein Würfel hat 6 Flächen, also besteht jedes Würfelnetz aus 6 Quadraten.': '正方体有 6 个面，所以每个正方体的展开图都由 6 个正方形组成。',
        // bandos5: 带状图案 (图案单元, 平移, 轴对称; "Bewegung" is the gy5 word 变换)
        'Motiv': '图案', 'Verschieben': '平移', 'Spiegeln, senkrechte Achsen': '轴对称，竖直的对称轴', 'Spiegeln, waagerechte Achse': '轴对称，水平的对称轴',
        'Verschiebungspfeil': '平移箭头',
        'Alle Motive sind deckungsgleich: gleiche Form, gleiche Größe.': '所有的图案都能完全重合：形状相同，大小相同。',
        // zahlzeichenos5: 刻痕计数棒 and 划记表 (五个一组), 巴比伦楔形文字 (竖楔 1, 角楔 10)
        'Kerbholz und Strichliste': '刻痕计数棒和划记表', 'Babylonische Keilschrift': '巴比伦楔形文字', 'Zahlzeichen': '数的符号',
        'Auf 0': '归零', 'eins weniger': '减 1', 'eins mehr': '加 1',
        'Auf dem Kerbholz ist jede fünfte Kerbe länger. So muss man nicht jede einzelne Kerbe zählen, sondern nur die Bündel.':
            '计数棒上每第五道刻痕长一些。这样就不用一道一道地数，只要数有几组。',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs os5/*)
        // schriftlichos5: 进位 (carry), 估算 and 验算 (estimate and check)
        [' (Übertrag)', '（进位）'], [' (gemerkt)', '（进位）'], ['Überschlag: ', '估算：'], ['Probe: ', '验算：'],
        // the stepper's aria label ("Zähler größer") as js/buch-zh/stochastik.js
        [' größer">', ' 加 1">'], [' kleiner">', ' 减 1">'],
        // book zh-14 mathe5-zh:
        // titelbildos5 (a phrase too: the aria label sits inside the svg string)
        ['Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl',
            '封面图：一个正方体的直观图和它的展开图、一个有两个彩色三分之一的圆、一只轴对称的蝴蝶、巴比伦楔形文字的数和一条数轴'],
        // zahlenstrahlos5
        ['Richtig: ', '正确：'],
        // zehnerpotenzos5
        ['Alle Schreibweisen: ', '所有的写法：'],
        // quadratos5
        ['Umgekehrt: ', '反过来：'], ['$, denn $', '$，因为 $'], ['$ ist zu klein, $', '$ 太小，$'], ['$ ist zu groß. ', '$ 太大。'],
        // probierenos5
        ['Einsetzen: ', '代入：'], [' ist zu klein.', ' 太小了。'], [' ist zu groß.', ' 太大了。'], ['Lösung: ', '解：'],
        ['. Mit der Umkehraufgabe geht es direkt: ', '。用逆运算可以直接求出：'], ['Alle Lösungen: ', '所有的解：'],
        [', … und jede größere Zahl.', '，……以及每个更大的数。'], ['Bisher gefundene Lösungen: ', '到现在找到的解：'],
        ['Noch keine Lösung gefunden.', '还没有找到解。'], [' Eine Ungleichung hat oft viele Lösungen.', '不等式常常有很多个解。'],
        // teilbarkeitos5
        ['<b>Alle Teiler</b> (', '<b>所有的因数</b>（'],
        // zahlzeichenos5
        ['Ein senkrechter Keil zählt 1, ein Winkelhaken 10. Jede Stelle nach links ist 60-mal so viel wert.',
            '一个竖楔表示 1，一个角楔表示 10。往左每一位的值是前一位的 60 倍。'],
        [' Eine leere Stelle hatte lange kein eigenes Zeichen: Man sah nur eine Lücke.', '很长时间里，空位没有自己的符号：只能看到一个空隙。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // schriftlichos5 (buildAdd … buildDiv): the bold place before every step, the steps, ÷ and 余 for the remainder
        [new RegExp('<b>(' + PK + '):</b>', 'g'), (m, p) => '<b>' + PL[p] + '：</b>'],
        [/\. Schreibe (\d+) und übertrage (\d+) in die nächste Spalte\./g, '。写 $1，向前一位进 $2。'],
        [/Der letzte Übertrag (\d+) kommt vorn ins Ergebnis\./g, '最后进的 $1 写在结果的最前面。'],
        [/ \(Übertrag\) = (\d+)\. (?=Von )/g, ' (Übertrag) = $1。'],
        [/Von (\d+) bis (\d+) sind (\d+)\./g, '从 $1 到 $2 差 $3。'],
        [/\. Übertrag 1 in die nächste Spalte\./g, '。向前一位进 1。'],
        [/(\d+) ist kleiner als (\d+)\. Entbündle: (.*?)\. (?=\d)/g, (m, x, y, ch) => x + ' < ' + y + '，所以要退位：' +
            ch.replace(new RegExp('1 (' + UK + ') → 10 (' + UK + ')', 'g'), (z, a, b) => '1 ' + UN[a] + ' → 10 ' + UN[b]).replace(/, dann /g, '，然后 ') + '。'],
        [/ Eine Null ganz vorn schreibt man nicht\./g, '最前面的 0 不写。'],
        [/\. Schreibe (\d+), merke (\d+)\./g, '。写 $1，进 $2。'],
        [/\. Das ist die letzte Ziffer: Schreibe (\d+) ganz hin\./g, '。这是最后一位数字：把 $1 全部写下。'],
        [/\. Die letzte Ziffer steht genau unter der (\d) des zweiten Faktors\./g, '。末位数字正好写在第二个因数的 $1 的下面。'],
        [/Addiere die Teilprodukte stellengerecht, so wie sie stehen\. Das ergibt ([^<]+)\./g, '把各部分的积按数位对齐相加。结果是 $1。'],
        [/Der erste Faktor hat (\d+) Stellen? nach dem Komma, also auch das Ergebnis: ([^<]+)\./g, '第一个因数有 $1 位小数，所以积也有 $1 位小数：$2。'],
        [/\. Schreibe (\d+)\./g, '。写 $1。'],
        [/<p>Teile von links nach rechts\. Frage bei jeder Stelle: Wie oft passt die (\d) hinein\?/g, '<p>从左往右除。每一位都问：里面有几个 $1？'],
        [/ Hinten hängst du Nullen an, das ändert den Wert nicht\./g, '在末尾添上 0，数的大小不变。'],
        [/Hole die (\d) herunter: (\d+)\. /g, '把 $1 移下来：$2。'],
        [/In die (\d) passt die (\d) nicht, nimm die ersten (\d+) Ziffern: (\d+)\. /g, '$1 里不够 $2，就看前 $3 位：$4。'],
        [/, denn (\d+) [·×] (\d) = (\d+)\. /g, '，因为 $1 × $2 = $3。'],
        [/Es bleibt (\d+)\./g, '余 $1。'], [/Es bleibt nichts übrig\./g, '没有余数。'],
        [/ Hier kommt das Komma: Setze es auch im Ergebnis\./g, '这里有小数点：商里也点上小数点。'],
        [/(<td class="os5-r">): /g, '$1÷ '], [/ Rest (\d+)/g, ' 余 $1'],
        // the notes under the written sums: the full stops after the estimate and the check ("Überschlag: 4 700 + 1 300 = 6 000. Probe: …")
        [/((?:Überschlag|Probe): [\d\u202f ·×÷:+−=,.]+?)\.(?= |<|$)/g, '$1。'],
        [/Die Division geht nicht auf\. Nach (\d+) Stellen hinter dem Komma wird abgebrochen\./g, '这个除法除不尽。算到小数点后 $1 位就停下。'],
        // vorrangSteps: the errors
        [/([\d\u202f ]+) − ([\d\u202f ]+) geht in den natürlichen Zahlen nicht\./g, '$1 − $2 在自然数中算不了。'],
        [/([\d\u202f ]+) [:÷] ([\d\u202f ]+) geht nicht ohne Rest auf\. Wähle andere Zahlen\./g, '$1 ÷ $2 有余数。换别的数。'],
        // ÷ for division in the formulas of the widgets (gy6's zh0 rule is not loaded on these pages)
        [/\$[^$]*\$/g, m => m.replace(/([\d}a-z]) : (?=[\d\\a-z(])/g, '$1 \\div ')],
        // book zh-14 mathe5-zh:
        // zahlenstrahlos5: the step buttons ("Schritt 1 000" → "每步 1 000"), the aria label, the sentences
        [/(<button type="button" data-v="\d+">)Schritt ([\d\u202f ]+)(?=<\/button>)/g, '$1每步 $2'],
        [/^Zahlenstrahl von (.+) bis (.+)$/, '从 $1 到 $2 的数轴'],
        [/Von ([\d\u202f ]+) bis ([\d\u202f ]+) sind es 10 Schritte, einer ist ([\d\u202f ]+) groß\./, '从 $1 到 $2 共 10 步，每一步是 $3。'],
        [/<p>Links steht ([\d\u202f ]+), rechts ([\d\u202f ]+)\. Dazwischen liegen 10 gleich große Schritte\.<\/p>/, '<p>左边是 $1，右边是 $2。中间有 10 个同样大的步长。</p>'],
        [/<p>Ein Schritt von Strich zu Strich ist <b>([\d\u202f ]+)<\/b>\. Der Punkt liegt (\d+) Schritte? rechts von ([\d\u202f ]+)\.<\/p>/,
            '<p>相邻两条刻度线之间的一步是 <b>$1</b>。这个点在 $3 右边 $2 步。</p>'],
        [/<p class="g5-dim">Vorgänger ([^,<]+), Nachfolger ([^<]+)\.<\/p>/, '<p class="g5-dim">前一个数 $1，后一个数 $2。</p>'],
        [/<p class="g5-dim">Die Zahl liegt zwischen ([\d\u202f ]+) und ([\d\u202f ]+)\.<\/p>/, '<p class="g5-dim">这个数在 $1 和 $2 之间。</p>'],
        // schriftlichos5: the step counter
        [/<p class="g5-dim">Schritt (\d+) von (\d+)<\/p>/g, '<p class="g5-dim">第 $1 步（共 $2 步）</p>'],
        // vorrangos5: ÷ in the preset buttons and in the TeX of the steps
        [/(<button type="button" class="b-btn" data-p="\d+">)([^<]*)/g, (m, a, t) => a + t.replace(/ : /g, ' ÷ ')],
        [/(<p class="os5-st[^"]*"><span>\$)([^$]*)/g, (m, a, t) => a + t.replace(/ : /g, ' \\div ')],
        // zehnerpotenzos5: "指数 6 表示", the number words of the powers of ten, the sentences around the zeros
        ...(() => {
            const TEN = { 'eins': '一', 'zehn': '十', 'hundert': '一百', 'tausend': '一千', 'zehntausend': '一万', 'hunderttausend': '十万',
                'eine Million': '一百万', 'zehn Millionen': '一千万', 'hundert Millionen': '一亿', 'eine Milliarde': '十亿',
                'zehn Milliarden': '一百亿', 'hundert Milliarden': '一千亿', 'eine Billion': '一万亿' };
            return [[/Die Hochzahl (\d+) sagt: \d+ Faktoren? 10, also (eine|\d+) Nullen?\. Das ist <b>([^<]+)<\/b>\./, (m, n, z, w) =>
                '指数 ' + n + ' 表示：' + n + ' 个因数 10 相乘，也就是 ' + (z === 'eine' ? '1' : z) + ' 个 0。这就是 <b>' + (TEN[w] || w) + '</b>。']];
        })(),
        [/Du kannst noch (\d+) (?:Nullen|Null) mehr abtrennen\./, '你还可以再分出 $1 个 0。'],
        [/Die Zahl ist zu lang\. Der Rechner zeigt (\$[^$]*\$): Rücke das Komma um (\d+) Stellen nach rechts, dann hast du die Zahl\./,
            '这个数太长了。计算器显示 $1：把小数点向右移动 $2 位，就得到这个数。'],
        // quadratos5
        [/^(\d+) mal (\d+) Plättchen(?: und (\d+) weitere)?$/, (m, a, b, e) => a + ' × ' + b + ' 个小方片' + (e ? '，另外还有 ' + e + ' 个' : '')],
        [/(\d+) Reihen mit je (\d+) Plättchen ergeben ein Quadrat aus ([\d\u202f ]+) Plättchen\./, '$1 行，每行 $2 个小方片，组成一个由 $3 个小方片组成的正方形。'],
        [/(\d+) ist eine Quadratzahl: Die Plättchen bilden ein Quadrat mit der Seite (\d+)\./, '$1 是平方数：这些小方片组成一个边长为 $2 的正方形。'],
        [/(<p class="g5-big">)(\d+) ist keine Quadratzahl\./, '$1$2 不是平方数。'],
        [/Es bleiben (\d+) Plättchen übrig, zum nächsten Quadrat fehlen (\d+)\./, '剩下 $1 个小方片，要组成下一个正方形还差 $2 个。'],
        [/\$ liegt zwischen (\d+) und (\d+)\./, '$$ 在 $1 和 $2 之间。'],
        [/(, denn \$[^$]*\$)\.(?=<\/p>)/g, '$1。'],
        // probierenos5: ÷ in the task buttons, the count
        [/(<button type="button" data-v="\d">x) : (6 = 9<\/button>)/, '$1 ÷ $2'],
        [/ \((\d+) Zahlen\)\./, '（$1 个数）。'],
        // teilbarkeitos5: "能被 2 整除", the reason of every rule
        [/<b>durch (\d+)( nicht)?:<\/b>/g, (m, d, n) => '<b>' + (n ? '不能' : '能') + '被 ' + d + ' 整除：</b>'],
        [/Die letzte Ziffer (\d) ist (gerade|ungerade)\./g, (m, x, g) => '末位数字 ' + x + ' 是' + (g === 'gerade' ? '偶数。' : '奇数。')],
        [/Quersumme ([^<]*?) ist (nicht )?durch (\d) teilbar\./g, (m, q, n, d) => '各位数字之和 ' + q + (n ? '，不能' : '，能') + '被 ' + d + ' 整除。'],
        [/Die letzten zwei Ziffern bilden (\d+), das ist (nicht )?durch 4 teilbar\./g, (m, x, n) => '末两位组成 ' + x + '，它' + (n ? '不能' : '能') + '被 4 整除。'],
        [/Die letzte Ziffer ist (\d)(, nicht 0 oder 5|, nicht 0)?\./g, (m, x, n) => '末位数字是 ' + x + (n ? (/5/.test(n) ? '，不是 0 或 5。' : '，不是 0。') : '。')],
        [/<b>Alle Teiler<\/b> \((\d+)\): /g, '<b>所有的因数</b>（共 $1 个）：'],
        [/([\d\u202f ]+) ist eine Primzahl: genau zwei Teiler\./, '$1 是质数：正好有两个因数。'], [/([\d\u202f ]+) ist keine Primzahl\./, '$1 不是质数。'],
        // bruchteilos5 and halbesos5: a fraction of a quantity ("24 的 $\tfrac23$ 是 16"), the steppers, the reasons; the units of the fractions
        ...(() => {
            const N = { Ganze: 1, Halbe: 2, Drittel: 3, Viertel: 4, 'Fünftel': 5, Sechstel: 6, Siebtel: 7, Achtel: 8, Neuntel: 9, Zehntel: 10, Elftel: 11, 'Zwölftel': 12 };
            const CN = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
            const one = k => N[k] === 1 ? '个整体' : '个' + CN[N[k]] + '分之一';
            const unit = k => N[k] === 1 ? '整体' : CN[N[k]] + '分之一';
            const NK = Object.keys(N).join('|');
            const cmp = { 'weniger als': '小于', 'mehr als': '大于', 'genau': '正好是' };
            return [
                [/(<p class="g5-big">)(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+) sind (\d+)\./, '$1$3 的 $2 是 $4。'],
                [/(<p class="g5-big">)(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+)(?=<\/p>)/, '$1$3 的 $2'],
                [/<p>1\. Teile das Ganze in (\d+) gleich große Gruppen: (\$[^$]*\$)\./, '<p>1. 把整体平均分成 $1 组：$2。'],
                [/<p>2\. Nimm (\d+) Gruppen?: (\$[^$]*\$)\./, '<p>2. 取 $1 组：$2。'],
                [/^(\d+) von (\d+) Gruppen zu je (\d+) (?:ist|sind) gefärbt$/, '$2 组（每组 $3 个）中有 $1 组涂了颜色'],
                [/^(Zähler|Nenner|Ganzes)( [AB])? (kleiner|größer)$/, (m, k, ab, d) => ({ 'Zähler': '分子', 'Nenner': '分母', 'Ganzes': '整体' })[k] + (ab || '') + (d === 'kleiner' ? ' 减 1' : ' 加 1')],
                [new RegExp('<b>Gleicher Nenner:</b> Beide Male sind es (' + NK + '), also gleich große Stücke\\. Es kommt nur darauf an, wie viele: (\\d+ [<>] \\d+)\\.'),
                    (m, k, c) => '<b>分母相同：</b>两次都是' + unit(k) + '，也就是同样大的块。只要看有几块：' + c + '。'],
                [new RegExp('<b>Gleicher Zähler:</b> Beide Male sind es (\\d+) Stücke?\\. (' + NK + ') sind größer als (' + NK + '): Je größer der Nenner, desto kleiner die Stücke\\.'),
                    (m, z, a, b) => '<b>分子相同：</b>两次都是 ' + z + ' 块。' + unit(a) + '比' + unit(b) + '大：分母越大，每块越小。'],
                [/<b>Vergleich mit 1:<\/b> (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Ganzes, (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Ganzes\./,
                    (m, a, x, b, y) => '<b>和 1 比：</b>' + a + ' ' + cmp[x] + '一个整体，' + b + ' ' + cmp[y] + '一个整体。'],
                [/<b>Vergleich mit einem Halben:<\/b> (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Halbes, denn (\d+) ist (weniger als|mehr als|genau) die Hälfte von (\d+)\. (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Halbes\./,
                    (m, a, x, z, x2, n, b, y) => '<b>和二分之一比：</b>' + a + ' ' + cmp[x] + '二分之一，因为 ' + z + ' ' + cmp[x2] + ' ' + n + ' 的一半。' + b + ' ' + cmp[y] + '二分之一。'],
                [new RegExp('<b>Was fehlt zum Ganzen\\?</b> Bei A (?:fehlt|fehlen) (\\d+) (' + NK + '), bei B (\\d+) (' + NK + ')\\. (' + NK + ') sind kleiner, also fehlt bei ([AB]) weniger\\.'),
                    (m, a, ka, b, kb, kk, w) => '<b>离整体还差多少？</b>A 差 ' + a + ' ' + one(ka) + '，B 差 ' + b + ' ' + one(kb) + '。' + unit(kk) + '更小，所以 ' + w + ' 差得少。'],
            ];
        })(),
        // rundenos5: the middle mark, the aria label, the sentence of the deciding digit
        ...(() => {
            const TO = { Ganze: '整数', Zehntel: '十分位', Hundertstel: '百分位' }, OF = { Zehntel: '十分位', Hundertstel: '百分位', Tausendstel: '千分位' };
            return [
                [/(<text [^>]*>)Mitte ([\d\u202f ,.]+)(<\/text>)/g, '$1中点 $2$3'],
                [/^Zahlenstrahl zwischen (.+) und (.+)$/, '$1 和 $2 之间的数轴'],
                [/Gerundet auf (Ganze|Zehntel|Hundertstel)\. Entscheidend ist die Ziffer der (Zehntel|Hundertstel|Tausendstel): /, (m, a, b) =>
                    '精确到' + TO[a] + '。要看' + OF[b] + '上的数字：'],
                [/(上的数字：<b>\d<\/b>)\. (?=Bei )/, '$1。'],
                [/Die Null am Ende bleibt stehen: Sie zeigt, dass auf (Zehntel|Hundertstel) gerundet wurde\./, (m, a) => '末尾的 0 要保留：它表示精确到了' + TO[a] + '。'],
            ];
        })(),
        // wuerfelnetzos5: the counters and the aria label
        [/^Gitter mit (\d+) ausgewählten Quadraten$/, '选了 $1 个正方形的方格'],
        [/<p>Wähle 6 Quadrate aus(?:, es fehlen noch (\d+))?\.<\/p>/, (m, k) => '<p>选 6 个正方形' + (k ? '，还差 ' + k + ' 个' : '') + '。</p>'],
        [/Das sind (\d+) Quadrate\. Ein Würfel hat nur 6 Flächen\./, '这是 $1 个正方形。正方体只有 6 个面。'],
        [/Gefunden: (\d+) von 11 verschiedenen Würfelnetzen\./, '已找到：11 种不同的正方体展开图中的 $1 种。'],
        // bandos5: the sentence under the band
        [/<b>Verschiebung:<\/b> Jedes Motiv entsteht aus dem vorigen durch dieselbe Verschiebung nach rechts, um eine Kästchenbreite\. Alle Motive zeigen in dieselbe Richtung\./, '<b>平移：</b>每个图案都是把前一个图案向右平移同样的距离（一个方格宽）得到的。所有的图案都朝同一个方向。'],
        [/<b>Spiegelung an senkrechten Achsen:<\/b> Jedes Motiv ist das Spiegelbild seines Nachbarn\. Die grünen Linien sind die Spiegelachsen\. Jedes zweite Motiv ist umgeklappt\./, '<b>关于竖直对称轴的轴对称：</b>每个图案都和相邻的图案成轴对称。绿色的线是对称轴。每隔一个图案翻转一次。'],
        [/<b>Spiegelung an einer waagerechten Achse:<\/b> Die untere Reihe ist das Spiegelbild der oberen\. Oben und unten ist vertauscht, links und rechts nicht\./, '<b>关于水平对称轴的轴对称：</b>下面一排和上面一排成轴对称。上下颠倒了，左右没有变。'],
        // bandos5: the aria label with the motif
        [/^Bandornament aus dem Motiv (Fahne|Schlüssel|Blume)$/, (m, k) => '由' + ({ 'Fahne': '旗子', 'Schlüssel': '钥匙', 'Blume': '花' })[k] + '图案组成的带状图案'],
        // zahlzeichenos5: the aria labels and the bundles of five
        [/^Kerbholz und Strichliste mit (\d+) Strichen$/, '有 $1 道刻痕的计数棒和划记表'],
        [/^Die Zahl ([\d\u202f ]+) in babylonischer Keilschrift$/, '用巴比伦楔形文字写的数 $1'],
        [/<p>(\d+) Fünferbündel(?: und (\d+) (?:einzelner Strich|einzelne Striche))?(: )?/, (m, b, r, c) => '<p>' + b + ' 个五道一组' + (r ? '，另外 ' + r + ' 道' : '') + (c ? '：' : '')],
        [/<p>(\d+) (?:einzelner Strich|einzelne Striche)<\/p>/, '<p>$1 道单独的线</p>'],
        [/<p>(\d+) (?:einzelner Strich|einzelne Striche)/, '<p>$1 道'],
    ]
});
})();
