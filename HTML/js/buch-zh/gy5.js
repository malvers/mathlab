/* js/buch-zh/gy5.js — Chinese for the widgets of js/buch-gy5.js.
 * Loaded by the Chinese editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grade 5 and 6: the words of 人教版 小学). After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang zh
 * zh0: the Chinese number words of wort() (四百七十三万八千二百一十六; a decimal is read digit by digit after 点, 三点零四七),
 * the plain-text points (2, 1) and the division sign ÷ in the plain text of the widgets.
 */
window.BuchZH && BuchZH.add('gy5', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book zh-15 mathe6-zh:
        // quader5: 长方体, 直观图, 展开图, 单位小正方体 (the letters V and O stay, as the pages)
        'Schrägbild': '直观图', 'Netz': '展开图', 'Einheitswürfel': '单位小正方体', 'Ansicht': '视图',
        'Länge a (cm)': '长 a（cm）', 'Breite b (cm)': '宽 b（cm）', 'Höhe c (cm)': '高 c（cm）',
        'hinten': '后', 'oben': '上', 'vorn': '前', 'unten': '下', 'links': '左', 'rechts': '右',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': '相对的面颜色相同：它们的面积相等。',
        'Alle Kanten gleich lang: ein Würfel.': '所有的棱都一样长：这是一个正方体。',
        // bruch5: 分子, 分母, 扩分, 约分; 真分数 / 假分数, 带分数
        'Kreis': '圆', 'Rechteck': '矩形', 'Streifen': '长条', 'Bild': '图形', 'Zähler': '分子', 'Nenner': '分母',
        'weniger': '减少', 'mehr': '增加', 'Erweitern mit 2': '用 2 扩分', 'mit 3': '用 3', 'Kürzen': '约分',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            '输入像 3/4 这样的分数或像 0.7 这样的小数，也可以输入大于 1 的数，最大到 3。',
        'Zahlenstrahl mit zwei Zahlen': '标有两个数的数射线', 'Zahl A': '数 A', 'Zahl B': '数 B',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': '请输入两个 0 到 3 之间的数，例如 3/4 或 0.7。',
        // komma5
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            '乘以 10 时，每个数字向左移动一位，除以 10 时向右移动一位。简单地说：小数点移动了。',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': '不行：数字会移出数位表。',
        // mittel5: the arithmetic mean as fair sharing (移多补少)
        'Ausgleichen': '移多补少', 'Neue Werte': '新的数值', 'Säulen mit dem Mittelwert': '标出平均数的长条',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            '把长条拉高或压低。“移多补少”把所有的量公平地分配：每个长条都一样多。',
        // winkelpaare5: 对顶角, 邻补角, 同位角, 内错角
        'Scheitelwinkel': '对顶角', 'Nebenwinkel': '邻补角', 'Stufenwinkel': '同位角', 'Wechselwinkel': '内错角',
        'Winkelpaar': '角的类型', 'Anderes Paar': '换一对角', 'h kippen': '让 h 倾斜',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            '拖动直线 s 上的点来旋转它。点“让 h 倾斜”后，g 和 h 就不再平行了。',
        'Zwei Geraden g und h, geschnitten von s': '被直线 s 所截的两条直线 g 和 h',
        // rechteck5: 面积 A 和周长 u (the letters stay), 分割 or 补全
        'Zusammengesetzte Figur': '组合图形', 'Figur': '图形', 'Zerlegen': '分割', 'Ergänzen': '补全', 'Weg': '路径',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.': '拖动顶点。一个小方格长 1 cm、宽 1 cm，所以面积是 1 cm²。',
        'Ein Quadrat: alle vier Seiten gleich lang.': '一个正方形：四条边都一样长。',
        'Zerlegen in zwei Rechtecke:': '分割成两个矩形：',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': '补成一个大矩形，再减去缺少的部分：',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            '真奇妙：周长和整个矩形的周长一样，因为台阶的边正好和缺少的边一样长。',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book zh-15 mathe6-zh:
        // quader5
        ['Alle 12 Kanten zusammen: ', '12 条棱的总长：'],
        // bruch5: 真分数, 假分数, 带分数, 小数
        ['Null Teile: der Bruch hat den Wert 0.', '零份：这个分数的值是 0。'],
        ['Ein <b>echter Bruch</b>: weniger als ein Ganzes.', '一个<b>真分数</b>：比一个整体少。'],
        ['Genau <b>ein Ganzes</b>.', '正好是<b>一个整体</b>。'],
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', '一个<b>假分数</b>：比一个整体多'],
        [', als gemischte Zahl $', '，写成带分数是 $'],
        ['Der Bruch lässt sich nicht weiter kürzen.', '这个分数不能再约分了。'],
        ['Als Dezimalzahl: ', '写成小数：'], [' · in Prozent: ', ' · 写成百分数：'],
        ['Als Dezimalzahl ungefähr ', '写成小数约为 '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '。分母有 2 和 5 以外的质因数，所以这个小数不会结束。'],
        // bruchstrahl5
        ['$ und $', '$ 和 $'], ['Jetzt vergleicht man nur die Zähler: ', '现在只需比较分子：'],
        ['Als Dezimalzahlen: ', '化成小数：'], ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '。在数射线上越靠右越大。'],
        // mittel5
        ['Mittelwert', '平均数'], ['Summe: ', '总和：'], ['Geteilt durch die Anzahl: ', '除以个数：'],
        ['Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).', '线上面多出的部分（灰色虚线）正好填满空缺（黄色）。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the numbers in words of the helper wort() (stellenwert5) in Chinese: groups of four digits (万, 亿), 零 for the zeros
        // inside, 十 without 一 at the very start; a decimal is read digit by digit after 点
        ...(() => {
            const D = '零一二三四五六七八九';
            const four = (n, lead) => {
                const d = [Math.floor(n / 1000), Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10], u = ['千', '百', '十', ''];
                let s = '', zero = false, started = false;
                d.forEach((x, i) => {
                    if (!x) { if (started) zero = true; return; }
                    if (zero) s += '零';
                    zero = false;
                    s += (x === 1 && i === 2 && !started && lead ? '' : D[x]) + u[i];
                    started = true;
                });
                return s;
            };
            const words = n => {
                if (!n) return '零';
                const g = [Math.floor(n / 1e8), Math.floor(n / 1e4) % 1e4, n % 1e4], un = ['亿', '万', ''];
                let s = '', first = true, gap = false;
                g.forEach((x, i) => {
                    if (!x) { if (!first) gap = true; return; }
                    if (!first && (gap || x < 1000)) s += '零';
                    s += four(x, first) + un[i];
                    first = false; gap = false;
                });
                return s;
            };
            const num = t => +t.replace(/[\s. ]/g, '');
            const G = '\\d[\\d\\u202f ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + words(num(n))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:,\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split(',');
                    return a + n + b + '读作：' + words(num(i)) + (f ? '点' + [...f].map(c => D[+c]).join('') : '');
                }],
            ];
        })(),
        // points in the plain text of the widgets (koord5, spiegel5): A(2 | 1) → A(2, 1) (the TeX points are the rule of js/buch-zh.js)
        [/\(([-−]?\d+(?:,\d+)?) \| ([-−]?\d+(?:,\d+)?)\)/g, (m, x, y) => '(' + x + (/,/.test(x + y) ? '; ' : ', ') + y + ')'],
        // the division sign ÷ in the plain text of the widgets ("30 : 5 = 6"); a formula in $…$ is left alone (gy6.js writes \div there)
        [/\$[^$]*\$|(\d) : (?=\d)/g, (m, d) => d === undefined ? m : d + ' ÷ '],
        // book zh-15 mathe6-zh:
        // quader5: the aria label, the layers of unit cubes (the surface letter O stays)
        [/^Quader (\d+) mal (\d+) mal (\d+)$/, '长 $1、宽 $2、高 $3 的长方体'],
        [/(\d+) Schicht(?:en)? mit je (\d+) · (\d+) = (\d+) Würfeln\./g, '$1 层，每层 $2 · $3 = $4 个小正方体。'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => '分数 ' + z + '/' + n + ' 的' +
            ({ 'Kreis': '圆形', 'Streifen': '长条', 'Rechteck': '矩形' })[f] + '图'],
        [/, genau (\d+) Ganze\./, '，正好是 $1 个整体。'],
        [/Kürzen mit (\d+) ergibt (\$[^$]*\$)\./, '用 $1 约分得 $2。'],
        // bruchstrahl5
        [/Auf denselben Nenner (\d+) gebracht: /, '通分成分母 $1：'],
        // bruchstrahl5: the full stops after the two fractions and after the comparison, the comma between A and B
        [/(\}\$)\. (Jetzt vergleicht man nur die Zähler: [^.]*?)\.<\/p>/g, '$1。$2。</p>'],
        [/(Als Dezimalzahlen: A ≈ [^,<]*), (B ≈ )/g, '$1，$2'],
        // komma5: ÷ on the division buttons (": 10")
        [/(<button type="button" class="b-btn" data-o="d" data-k="\d+">): /g, '$1÷ '],
        // winkelpaare5: "g und h sind (nicht) parallel."
        [/g und h sind (nicht )?parallel\./g, (m, n) => 'g 和 h ' + (n ? '不平行。' : '平行。')],
        // rechteck5: the rows of unit squares, the total, the aria label (the perimeter letter u stays)
        [/Das ist 1 Reihe mit (\d+) Kästchen\./, '这是 1 行，有 $1 个小方格。'],
        [/Das sind (\d+) Reihen mit je (\d+) Kästchen\./, '这是 $1 行，每行 $2 个小方格。'],
        [/<p>Zusammen (\d+) cm²/, '<p>合计 $1 cm²'],
        [/^Rechteck aus (\d+) Einheitsquadraten$/, '由 $1 个单位正方形组成的矩形'],
    ]
});
