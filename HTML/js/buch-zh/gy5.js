/* js/buch-zh/gy5.js — Chinese for the widgets of js/buch-gy5.js.
 * Loaded by the Chinese editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grades 5-7: 人教版 小学/初中 words). After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 * zh0 (book zh-21, 02.01.2027, for GY 5, OS 5 and OS 6): the Chinese number words of wort() (四百七十三万八千二百一十六, decimals
 * digit by digit: 三点零四七), the points (2, 1), the division sign ÷ and the multiplication sign × of Chinese primary schools in
 * the plain text of the widgets.
 */
window.BuchZH && BuchZH.add('gy5', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book zh-14 mathe5-zh:
        // book zh-15 mathe6-zh:
        // quader5: 长方体, 直观图, 展开图, 单位小正方体 (the letters V and O stay, as the pages)
        'Schrägbild': '直观图', 'Netz': '展开图', 'Einheitswürfel': '小正方体', 'Ansicht': '视图',
        'Länge a (cm)': '长 a（cm）', 'Breite b (cm)': '宽 b（cm）', 'Höhe c (cm)': '高 c（cm）',
        'hinten': '后', 'oben': '上', 'vorn': '前', 'unten': '下', 'links': '左', 'rechts': '右',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': '相对的面颜色相同：它们的面积相等。',
        'Alle Kanten gleich lang: ein Würfel.': '所有的棱都一样长：这是一个正方体。',
        // bruch5: 分子, 分母, 扩分, 约分; 真分数 / 假分数, 带分数
        'Kreis': '圆', 'Rechteck': '矩形', 'Streifen': '条形', 'Bild': '图', 'Zähler': '分子', 'Nenner': '分母',
        'weniger': '减少', 'mehr': '增加', 'Erweitern mit 2': '分子分母同乘 2', 'mit 3': '同乘 3', 'Kürzen': '约分',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            '输入像 3/4 这样的分数或像 0.7 这样的小数，也可以输入大于 1 的数，最大到 3。',
        'Zahlenstrahl mit zwei Zahlen': '标有两个数的数轴', 'Zahl A': '数 A', 'Zahl B': '数 B',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': '输入两个 0 和 3 之间的数，例如 3/4 或 0.7。',
        // komma5: the reset button ('Neu' as the zh-21 block)
        'Neu': '重来',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            '乘 10 时，每个数字都向左移动一位；除以 10 时，向右移动一位。简单地说：小数点移动了。',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': '不行：数字会移出数位表。',
        // mittel5: the arithmetic mean as fair sharing (移多补少)
        'Ausgleichen': '移多补少', 'Neue Werte': '换一组数', 'Säulen mit dem Mittelwert': '标有平均数的条形',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            '把条形往上或往下拖。“移多补少”把所有的量平均分配：每个条形得到同样多。',
        // winkelpaare5: 对顶角, 邻补角, 同位角, 内错角
        'Scheitelwinkel': '对顶角', 'Nebenwinkel': '邻补角', 'Stufenwinkel': '同位角', 'Wechselwinkel': '内错角',
        'Winkelpaar': '角对', 'Anderes Paar': '换一对', 'h kippen': '倾斜 h',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            '拖动直线 s 上的点来转动它。点“倾斜 h”后，g 和 h 就不再平行。',
        'Zwei Geraden g und h, geschnitten von s': '两条直线 g 和 h 被直线 s 所截',
        // rechteck5: 面积 A 和周长 u (the letters stay), 分割 or 补全
        'Zusammengesetzte Figur': '组合图形', 'Figur': '图形', 'Zerlegen': '分割', 'Ergänzen': '补全', 'Weg': '方法',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.': '拖动顶点。一个小方格长 1 cm、宽 1 cm，面积是 1 cm²。',
        'Ein Quadrat: alle vier Seiten gleich lang.': '一个正方形：四条边都一样长。',
        'Zerlegen in zwei Rechtecke:': '分割成两个长方形：',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': '补成一个大长方形，再减去缺少的部分：',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            '真奇妙：周长和整个长方形的周长一样，因为台阶的长度正好等于缺少的边长。',
        // book zh-21 mathegy5-zh:
        // titelbildgy5 (the cover of GY 5)
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            '封面图：一个由小正方体组成的长方体、一个涂了八分之三的圆、一个带刻度的角、一个经过轴对称变换的筝形、一条数轴和玛雅数字',
        // stellenwert5: 数位顺序表; the German table groups by three digits (the column names are a rule below)
        'MRD.': '十亿', 'MILLIONEN': '百万', 'TAUSENDER': '千', 'EINER': '个',
        'Zufallszahl': '随机数', 'Alles auf 0': '全部归零', 'plus': '加', 'minus': '减',
        'Tippe auf ▲ oder ▼, um eine Ziffer zu ändern. Jede Stelle ist zehnmal so viel wert wie die Stelle rechts daneben.':
            '点 ▲ 或 ▼ 改变一个数字。每一位上的计数单位都是它右边一位的 10 倍。',
        'Eine natürliche Zahl, keine Stelle nach dem Komma.': '一个自然数，小数点后面没有数位。',
        // zahlenstrahl5: 四舍五入, 精确到十位、百位……
        'Zehner': '十位', 'Hunderter': '百位', 'Tausender': '千位', 'Zehntausender': '万位',
        'Hunderttausender': '十万位', 'Millionen': '百万位', 'Runden auf': '精确到', 'Neue Zahl': '换一个数', 'Mitte': '中点',
        'Zieh den Punkt. Liegt er genau in der Mitte oder rechts davon, wird aufgerundet, sonst abgerundet.':
            '拖动这个点。如果它正好在中点或在中点右边，就用“五入”，否则用“四舍”。',
        // quader5: 长方体, 直观图, 展开图, 小正方体; volume V, surface area O (letters as the German book)
        'Schrägbild': '直观图', 'Netz': '展开图', 'Einheitswürfel': '小正方体', 'Ansicht': '视图',
        'Länge a (cm)': '长 a（cm）', 'Breite b (cm)': '宽 b（cm）', 'Höhe c (cm)': '高 c（cm）',
        'hinten': '后', 'oben': '上', 'vorn': '前', 'unten': '下', 'links': '左', 'rechts': '右',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': '相对的面颜色相同：它们的面积相等。',
        'Alle Kanten gleich lang: ein Würfel.': '所有的棱都一样长：这是一个正方体。',
        // sieb5: 埃拉托色尼筛法, 划去, 分解质因数
        'Nächster Schritt': '下一步', 'Von vorn': '从头开始',
        'Tippe auf eine Zahl: Du siehst alle ihre Teiler und ihre Zerlegung in Primfaktoren.': '点一个数：你会看到它的所有因数和它分解质因数的结果。',
        'Starte das Sieb mit „Nächster Schritt“.': '点“下一步”开始筛。',
        'Die 1 ist <b>keine Primzahl</b>: Sie hat nur einen einzigen Teiler.': '1 <b>不是质数</b>：它只有一个因数。',
        'Die 2 ist die erste Primzahl. Alle ihre Vielfachen 4, 6, 8, … sind gestrichen.': '2 是第一个质数。它的倍数 4, 6, 8, … 都被划去了。',
        'Die 3 ist die nächste Primzahl. Ihre Vielfachen 6, 9, 12, … sind gestrichen.': '3 是下一个质数。它的倍数 6, 9, 12, … 都被划去了。',
        'Die 5 ist die nächste Primzahl. Gestrichen: 10, 15, 20, …': '5 是下一个质数。划去：10, 15, 20, …',
        'Die 7 ist die nächste Primzahl. Neu gestrichen: 49, 77, 91 und die anderen Vielfachen.': '7 是下一个质数。新划去的有 49, 77, 91 和它的其他倍数。',
        'Fertig! Die nächste Zahl wäre 11, aber 11 · 11 = 121 liegt schon über 100. Alle übrigen Zahlen sind <b>Primzahlen</b>: Es sind 25 Stück.':
            '完成！下一个数是 11，但 11 × 11 = 121 已经大于 100。剩下的数都是<b>质数</b>：一共 25 个。',
        'Die 1 hat nur sich selbst als Teiler.': '1 的因数只有它自己。',
        'Zerlegung in Primfaktoren': '分解质因数',
        // bruch5: 分子, 分母, 约分, 扩分 (multiply numerator and denominator); 真分数 / 假分数, 带分数
        'Kreis': '圆', 'Rechteck': '矩形', 'Streifen': '条形', 'Bild': '图', 'Zähler': '分子', 'Nenner': '分母',
        'weniger': '减少', 'mehr': '增加', 'Erweitern mit 2': '分子分母同乘 2', 'mit 3': '同乘 3', 'Kürzen': '约分',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            '输入像 3/4 这样的分数或像 0.7 这样的小数，也可以输入大于 1 的数，最大到 3。',
        'Zahlenstrahl mit zwei Zahlen': '标有两个数的数轴', 'Zahl A': '数 A', 'Zahl B': '数 B',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': '输入两个 0 和 3 之间的数，例如 3/4 或 0.7。',
        // komma5: the reset button
        'Neu': '重来',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            '乘 10 时，每个数字都向左移动一位；除以 10 时，向右移动一位。简单地说：小数点移动了。',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': '不行：数字会移出数位表。',
        // mittel5: 平均数 as fair sharing (移多补少)
        'Ausgleichen': '移多补少', 'Neue Werte': '换一组数', 'Säulen mit dem Mittelwert': '标有平均数的条形',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            '把条形往上或往下拖。“移多补少”把所有的量平均分配：每个条形得到同样多。',
        // winkel5: 量角, 估计, 角的边, 逆时针; the kinds of angle are a rule below
        'Messen': '量一量', 'Schätzen': '估一估', 'Modus': '模式', 'Deine Schätzung': '你的估计', 'Schätzung in Grad': '估计的度数',
        'Neuer Winkel': '换一个角', 'Bitte eine Zahl eingeben.': '请输入一个数。', 'Ausgezeichnet': '非常好',
        'Zieh am Ende des zweiten Schenkels. Gemessen wird gegen den Uhrzeigersinn, vom liegenden Schenkel aus.':
            '拖动第二条边的端点。从水平的那条边开始，按逆时针方向量。',
        'Wie groß ist dieser Winkel? Schätze, ohne zu messen, und tippe auf „Prüfen“.': '这个角是多少度？不量，先估一估，再点“检查”。',
        // winkelpaare5: 对顶角, 邻补角, 同位角, 内错角 (人教版 七年级)
        'Scheitelwinkel': '对顶角', 'Nebenwinkel': '邻补角', 'Stufenwinkel': '同位角', 'Wechselwinkel': '内错角',
        'Winkelpaar': '角对', 'Anderes Paar': '换一对', 'h kippen': '倾斜 h',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            '拖动直线 s 上的点来转动它。点“倾斜 h”后，g 和 h 就不再平行。',
        'Zwei Geraden g und h, geschnitten von s': '两条直线 g 和 h 被直线 s 所截',
        // koord5: 平面直角坐标系（第一象限）, 格点, 平行与垂直
        'Geraden ein/aus': '显示/隐藏直线', 'Finde den Punkt': '找点', 'Koordinatensystem mit vier Punkten': '有四个点的坐标系',
        'Zieh die Punkte. Sie rasten auf den Gitterpunkten ein. Erst nach rechts (x), dann nach oben (y).':
            '拖动这些点，它们会落在格点上。先向右数（x），再向上数（y）。',
        'g ∥ h: Die Geraden sind <b>parallel</b>, sie schneiden sich nie.': 'g ∥ h：两条直线<b>平行</b>，永不相交。',
        'g ⊥ h: Die Geraden stehen <b>senkrecht</b> aufeinander.': 'g ⊥ h：两条直线互相<b>垂直</b>。',
        'g und h sind weder parallel noch senkrecht. Versuche, sie parallel oder senkrecht zu stellen.':
            'g 和 h 既不平行也不垂直。试着让它们平行或垂直。',
        // spiegel5: 轴对称（翻折）, 平移, 旋转 (around the centre Z), 对称轴, 谜题
        'Spiegelung': '轴对称', 'Verschiebung': '平移', 'Drehung': '旋转', 'Rätsel': '谜题', 'Bewegung': '变换',
        'Achse senkrecht': '竖直的轴', 'waagerecht': '水平', 'schräg': '倾斜', 'Achse': '轴', 'Drehwinkel': '旋转角',
        'Neues Rätsel': '新谜题',
        'Zieh an der Spiegelachse. Jeder Bildpunkt liegt auf der Senkrechten zur Achse, gleich weit von ihr entfernt.':
            '拖动对称轴。每个对应点都在与对称轴垂直的直线上，而且到对称轴的距离相等。',
        'Zieh an der Pfeilspitze: Jeder Punkt wird um denselben Pfeil verschoben.': '拖动箭头的尖端：每个点都沿同一个箭头平移。',
        'Stell den Drehwinkel ein. Gedreht wird gegen den Uhrzeigersinn um den Punkt Z.': '调节旋转角。图形绕点 Z 按逆时针方向旋转。',
        'Welche Bewegung bringt die gelbe Figur auf die grüne?': '哪种变换能把黄色图形变到绿色图形上？',
        'Figur und Bildfigur im Koordinatensystem': '坐标系中的图形和它变换后的图形',
        'Tippe auf deine Antwort.': '点你的答案。',
        'Die Bildfigur ist gleich groß, aber <b>umgeklappt</b>: Der Umlaufsinn A → B → C → D dreht sich um.':
            '得到的图形大小不变，但被<b>翻折</b>了：A → B → C → D 的环绕方向反过来了。',
        'Jeder Punkt bleibt gleich weit von Z entfernt. Die Figur wird nicht umgeklappt.': '每个点到 Z 的距离都不变。图形没有被翻折。',
        // symmetrie5: 图案工作室
        'Achse waagerecht': '水平的轴', 'zwei Achsen': '两条轴', 'Punkt': '中心对称', 'Symmetrie': '对称性', 'Leeren': '清空',
        'Muster-Werkstatt': '图案工作室',
        'Tippe auf Kästchen, um sie zu färben. Die gespiegelten Kästchen färben sich von selbst mit.':
            '点小方格给它涂色。对称的方格会自动一起涂色。',
        // rechteck5: 面积 A 和周长 u (letters as the German book), 分割或补全
        'Zusammengesetzte Figur': '组合图形', 'Figur': '图形', 'Zerlegen': '分割', 'Ergänzen': '补全', 'Weg': '方法',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.': '拖动顶点。一个小方格长 1 cm、宽 1 cm，面积是 1 cm²。',
        'Ein Quadrat: alle vier Seiten gleich lang.': '一个正方形：四条边都一样长。',
        'Zerlegen in zwei Rechtecke:': '分割成两个长方形：',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': '补成一个大长方形，再减去缺少的部分：',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            '真奇妙：周长和整个长方形的周长一样，因为台阶的长度正好等于缺少的边长。',
        // einheiten5: 单位阶梯（长度、质量、时间、面积、体积）; the SI symbols stay
        'Länge': '长度', 'Masse': '质量', 'Zeit': '时间', 'Fläche': '面积', 'Volumen': '体积', 'Größe': '量',
        'Wert': '数值', 'von Einheit': '原单位', 'in Einheit': '目标单位', 'in': '→',
        'Bitte eine Zahl eingeben, zum Beispiel 3,5.': '请输入一个数，例如 3.5。',
        'Gleiche Einheit, nichts zu tun.': '单位相同，不用换算。',
        // zahlschrift5: 古埃及、罗马、玛雅数字, 二进制
        'Ägypten': '古埃及', 'Rom': '罗马', 'Maya': '玛雅', 'Zweiersystem': '二进制', 'Zahlschrift': '记数法', 'Zahl': '数',
        'eins weniger': '减 1', 'eins mehr': '加 1',
        // linien5: Adam Ries 的线算板和算筹币; 摆、加上、进位
        'erste Zahl': '第一个数', 'zweite Zahl': '第二个数',
        'Legen': '摆数', 'Dazulegen': '加上', 'Bündeln': '进位', 'Alles bündeln': '全部进位',
        'Fünf Pfennige auf einer Linie werden zu einem Pfennig im Feld darüber, zwei Pfennige in einem Feld zu einem auf der nächsten Linie. So rechnete man vor 500 Jahren.':
            '一条线上的五枚算币换成上面空格里的一枚，一个空格里的两枚算币换成上一条线上的一枚。500 年前人们就是这样计算的。',
        'Fertig gebündelt. Jetzt kann man das Ergebnis ablesen.': '进位完成。现在可以读出结果了。',
        'Rot markiert: Hier muss noch gebündelt werden.': '红色标记：这里还要进位。',
        'Linienbrett mit Rechenpfennigen': '摆着算币的线算板',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book zh-14 mathe5-zh:
        // book zh-15 mathe6-zh:
        // quader5
        ['Alle 12 Kanten zusammen: ', '12 条棱的总长：'],
        // bruch5: 真分数, 假分数, 带分数, 小数
        ['Null Teile: der Bruch hat den Wert 0.', '零份：这个分数的值是 0。'],
        ['Ein <b>echter Bruch</b>: weniger als ein Ganzes.', '这是<b>真分数</b>：比一个整体少。'],
        ['Genau <b>ein Ganzes</b>.', '正好是<b>一个整体</b>。'],
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', '这是<b>假分数</b>：比一个整体多'],
        [', als gemischte Zahl $', '，写成带分数是 $'],
        ['Der Bruch lässt sich nicht weiter kürzen.', '这个分数已经是最简分数。'],
        ['Als Dezimalzahl: ', '化成小数：'], [' · in Prozent: ', ' · 化成百分数：'],
        ['Als Dezimalzahl ungefähr ', '化成小数约为 '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '。分母含有 2 和 5 以外的质因数，所以化成的小数不会结束。'],
        // bruchstrahl5
        ['$ und $', '$ 和 $'], ['Jetzt vergleicht man nur die Zähler: ', '现在只要比较分子：'],
        ['Als Dezimalzahlen: ', '化成小数：'], ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '。在数轴上越靠右的数越大。'],
        // mittel5
        ['Mittelwert', '平均数'], ['Summe: ', '总和：'], ['Geteilt durch die Anzahl: ', '除以个数：'],
        ['Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).', '线上方多出的部分（灰色虚线）正好填满空缺（黄色）。'],
        // book zh-21 mathegy5-zh:
        // stellenwert5 (the number in words is the zh0 rule)
        ['Als Zehnerbruch: ', '写成分母是 10、100、1000 的分数：'],
        // zahlenstrahl5
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', '是 5, 6, 7, 8 或 9，<b>五入</b>。'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', '是 0, 1, 2, 3 或 4，<b>四舍</b>。'],
        // quader5
        ['Alle 12 Kanten zusammen: ', '12 条棱的总长：'],
        // bruch5
        ['Null Teile: der Bruch hat den Wert 0.', '零份：这个分数的值是 0。'],
        ['Ein <b>echter Bruch</b>: weniger als ein Ganzes.', '这是<b>真分数</b>：比一个整体少。'],
        ['Genau <b>ein Ganzes</b>.', '正好是<b>一个整体</b>。'],
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', '这是<b>假分数</b>：比一个整体多'],
        [', als gemischte Zahl $', '，写成带分数是 $'],
        ['Der Bruch lässt sich nicht weiter kürzen.', '这个分数已经是最简分数。'],
        ['Als Dezimalzahl: ', '化成小数：'], [' · in Prozent: ', ' · 化成百分数：'],
        ['Als Dezimalzahl ungefähr ', '化成小数约为 '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '。分母含有 2 和 5 以外的质因数，所以化成的小数不会结束。'],
        // bruchstrahl5
        ['$ und $', '$ 和 $'], ['Jetzt vergleicht man nur die Zähler: ', '现在只要比较分子：'],
        ['Als Dezimalzahlen: ', '化成小数：'], ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '。在数轴上越靠右的数越大。'],
        // mittel5
        ['Mittelwert', '平均数'], ['Summe: ', '总和：'], ['Geteilt durch die Anzahl: ', '除以个数：'],
        ['Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).', '线上方多出的部分（灰色虚线）正好填满空缺（黄色）。'],
        // winkel5
        ['Deine Schätzung: ', '你的估计：'],
        // winkelpaare5: the rule under the picture
        ['Scheitelwinkel liegen sich am selben Schnittpunkt gegenüber. Sie sind <b>immer gleich groß</b>.',
            '对顶角在同一个交点处相对。它们<b>总是相等</b>。'],
        ['Nebenwinkel liegen am selben Schnittpunkt nebeneinander und bilden zusammen einen gestreckten Winkel: Sie ergänzen sich <b>immer zu 180°</b>.',
            '邻补角在同一个交点处相邻，合起来是一个平角：它们的和<b>总是 180°</b>。'],
        ['Stufenwinkel liegen an verschiedenen Schnittpunkten auf derselben Seite von s und derselben Seite der Geraden. ',
            '同位角在不同的交点处，位于 s 的同一侧，并且在两条直线的同一方。'],
        ['Wechselwinkel liegen an verschiedenen Schnittpunkten auf verschiedenen Seiten von s und zwischen den Geraden. ',
            '内错角在不同的交点处，位于 s 的两侧，并且在两条直线之间。'],
        ['An <b>parallelen</b> Geraden sind sie <b>gleich groß</b>.', '两条直线<b>平行</b>时，它们<b>相等</b>。'],
        ['Weil g und h <b>nicht parallel</b> sind, sind sie verschieden groß.', '因为 g 和 h <b>不平行</b>，所以它们不相等。'],
        // spiegel5
        ['Spiegelachse ', '对称轴 '],
        ['Tipp: Ist die Figur umgeklappt, ist es eine Spiegelung. Zeigen alle Seiten in dieselbe Richtung wie vorher, ist es eine Verschiebung.',
            '提示：图形被翻折了，就是轴对称。所有的边都和原来朝同一个方向，就是平移。'],
        // einheiten5
        ['Rechnung: ', '算式：'],
        ['Treppe hinunter zur kleineren Einheit: Die Maßzahl wird größer, man <b>multipliziert</b>.', '下台阶，换成较小的单位：数变大，要<b>乘</b>。'],
        ['Treppe hinauf zur größeren Einheit: Die Maßzahl wird kleiner, man <b>dividiert</b>.', '上台阶，换成较大的单位：数变小，要<b>除</b>。'],
        ['Bei Flächen ist die Umrechnungszahl immer 100.', '面积单位之间的进率总是 100。'],
        ['Bei Volumen ist die Umrechnungszahl immer 1000.', '体积单位之间的进率总是 1000。'],
        ['Achtung: Bei der Zeit gibt es keine Zehnerschritte.', '注意：时间单位之间的进率不是 10。'],
        // zahlschrift5: the Egyptian signs 竖线、脚镣（弓形）、绳圈、莲花 (as the chapter W)
        ['Jedes Zeichen wird so oft hingeschrieben, wie es gebraucht wird. Die Reihenfolge ist egal, eine Null braucht man nicht. Strich 1, Fessel 10, Seil 100, Lotus 1000.',
            '每个符号需要几个就写几个。顺序无所谓，也不需要零。竖线 1，脚镣 10，绳圈 100，莲花 1000。'],
        ['I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, XC = 90, CM = 900.',
            'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000。小的符号写在大的符号前面时，要减去它：IV = 4, XC = 90, CM = 900。'],
        ['Die Maya zählten mit Zwanzigern. Punkt = 1, Strich = 5. Von unten nach oben ist jede Stufe zwanzigmal so viel wert. Für eine leere Stufe hatten sie ein Zeichen für die Null, die Muschel.',
            '玛雅人二十进位。点 = 1，横线 = 5。从下往上，每一层的计数单位都是下一层的 20 倍。空的一层用表示零的符号——贝壳。'],
        ['Im Zweiersystem gibt es nur die Ziffern 0 und 1. Jede Stelle ist doppelt so viel wert wie die rechts daneben. So rechnen Computer.',
            '二进制只有 0 和 1 两个数字。每一位的计数单位都是右边一位的 2 倍。计算机就是这样计算的。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the numbers in words of the helper wort() (stellenwert5) as Chinese reads them (人教版 四年级: 四百七十三万八千二百一十六,
        // 一千零五, 十五); a decimal number digit by digit after 点 (三点零四七); read from the number above the words
        ...(() => {
            const D = '零一二三四五六七八九';
            const sec = x => {
                let s = '', zero = false;
                [[1000, '千'], [100, '百'], [10, '十'], [1, '']].forEach(([u, w]) => {
                    const d = Math.floor(x / u) % 10;
                    if (!d) { if (s) zero = true; return; }
                    if (zero) { s += '零'; zero = false; }
                    s += D[d] + w;
                });
                return s;
            };
            const words = n => {
                if (!n) return '零';
                let s = '', gap = false;
                [[1e8, '亿'], [1e4, '万'], [1, '']].forEach(([u, w]) => {
                    const g = Math.floor(n / u) % 10000;
                    if (u === 1e8 && n >= 1e8) { s += words(Math.floor(n / 1e8)) + w; return; }
                    if (!g) { if (s) gap = true; return; }
                    if (s && (gap || g < 1000)) s += '零';
                    s += sec(g) + w; gap = false;
                });
                return s.replace(/^一十/, '十');
            };
            const num = s => +s.replace(/[\s  ]/g, '');
            const G = '\\d[\\d\\u202f ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + '读作：' + words(num(n))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:\\.\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split('.');
                    return a + n + b + '读作：' + words(num(i)) + (f ? '点' + [...f].map(c => D[+c]).join('') : '');
                }],
            ];
        })(),
        // points in the plain text of the widgets (koord5, spiegel5): A(2 | 1) → A(2, 1) (the TeX points are the rule of js/buch-zh.js)
        [/\(([-−]?\d+(?:\.\d+)?) \| ([-−]?\d+(?:\.\d+)?)\)/g, '($1, $2)'],
        // the signs of Chinese primary schools in the plain text of the widgets: "24.5 : 10 =" → "24.5 ÷ 10 =", "3 · 4" → "3 × 4";
        // a formula in $…$ is left alone
        [/\$[^$]*\$|(\d) : (?=\d)/g, (m, d) => d === undefined ? m : d + ' ÷ '],
        [/\$[^$]*\$|(\d|cm) · (?=[\d(])/g, (m, d) => d === undefined ? m : d + ' × '],
        // book zh-14 mathe5-zh:
        // book zh-15 mathe6-zh:
        // quader5: the aria label, the layers of unit cubes (the surface letter O stays)
        [/^Quader (\d+) mal (\d+) mal (\d+)$/, '长 $1、宽 $2、高 $3 的长方体'],
        [/(\d+) Schicht(?:en)? mit je (\d+) · (\d+) = (\d+) Würfeln\./g, '$1 层，每层 $2 · $3 = $4 个小正方体。'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => '分数 ' + z + '/' + n + ' 的' +
            ({ 'Kreis': '圆形', 'Streifen': '条形', 'Rechteck': '矩形' })[f] + '图'],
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
        // book zh-21 mathegy5-zh:
        // stellenwert5: the column names of the 数位顺序表 (German Mrd HM ZM M HT ZT T H Z E, z h t after the comma) - only inside these tables
        [/<table class="g5-sw[^"]*">[\s\S]*?<\/table>/g, t => {
            const P = { Mrd: '十亿', HM: '亿', ZM: '千万', M: '百万', HT: '十万', ZT: '万', T: '千', H: '百', Z: '十', E: '个', z: '十分', h: '百分', t: '千分' };
            return t.replace(/(<th[^>]*>)(Mrd|HM|ZM|M|HT|ZT|T|H|Z|E|z|h|t)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/Das sind (\d+) Stellen\./, '这是一个 $1 位数。'], [/Das ist 1 Stelle\./, '这是一个一位数。'],
        // zahlenstrahl5: 精确到十位、百位……
        [/Gerundet auf (Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)\. Entscheidend ist die Ziffer rechts davon: /, (m, p) => '精确到' +
            ({ 'Zehner': '十位', 'Hunderter': '百位', 'Tausender': '千位', 'Zehntausender': '万位',
                'Hunderttausender': '十万位', 'Millionen': '百万位' })[p] + '。关键看它右边一位上的数：'],
        [/(上的数：<b>\d<\/b>)\. /, '$1，'],
        [/^Zahlenstrahl mit der Zahl (.+) zwischen (.+) und (.+)$/, '数轴：$2 和 $3 之间的数 $1'],
        // quader5: the aria label, the layers of unit cubes
        [/^Quader (\d+) mal (\d+) mal (\d+)$/, '长 $1、宽 $2、高 $3 的长方体'],
        [/(\d+) Schicht(?:en)? mit je (\d+) × (\d+) = (\d+) Würfeln\./g, '$1 层，每层 $2 × $3 = $4 个小正方体。'],
        // sieb5: the divisors of the tapped number
        [/<b>Teiler von (\d+):<\/b> (.*?) \((\d+) Stück\)/, '<b>$1 的因数：</b>$2（共 $3 个）'],
        [/(\d+) ist eine Primzahl<\/span>: genau zwei Teiler, 1 und (\d+)\./, '$1 是质数</span>：它恰好有两个因数，1 和 $2。'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => '分数 ' + z + '/' + n + ' 的' +
            ({ 'Kreis': '圆形', 'Streifen': '条形', 'Rechteck': '矩形' })[f] + '图'],
        [/, genau (\d+) Ganze\./, '，正好是 $1 个整体。'],
        [/Kürzen mit (\d+) ergibt (\$[^$]*\$)\./, '分子分母同除以 $1，约分得 $2。'],
        // bruchstrahl5
        [/Auf denselben Nenner (\d+) gebracht: /, '通分，分母都化成 $1：'],
        [/\$\. Jetzt vergleicht man nur die Zähler: (\d+) ([<>=]) (\d+)\./, '$$。现在只要比较分子：$1 $2 $3。'],
        [/Als Dezimalzahlen: A ≈ ([\d.]+), B ≈ ([\d.]+)\. Weiter rechts auf dem Zahlenstrahl heißt größer\./, '化成小数：A ≈ $1，B ≈ $2。在数轴上越靠右的数越大。'],
        // komma5: ÷ on the division buttons (": 10")
        [/(<button type="button" class="b-btn" data-o="d" data-k="\d+">): /g, '$1÷ '],
        [/(<button type="button" class="b-btn" data-o="m" data-k="\d+">)· /g, '$1× '],
        // winkel5: the kinds of angle (锐角, 直角, 钝角, 平角, 周角; 零角, 优角 between 180° and 360°)
        ...(() => {
            const K = { 'Nullwinkel': '零角', 'spitzer Winkel': '锐角', 'rechter Winkel': '直角', 'stumpfer Winkel': '钝角',
                'gestreckter Winkel': '平角', 'überstumpfer Winkel': '优角', 'Vollwinkel': '周角' };
            const KS = Object.keys(K).join('|');
            return [
                [new RegExp('<p>Ein <b>(' + KS + ')</b>(?:: (.*?))?\\.</p>'), (m, k, r) => '<p>这是<b>' + K[k] + '</b>' + (r ? '：' + r : '') + '。</p>'],
                [new RegExp('Es ist ein (' + KS + ')\\.'), (m, k) => '这是' + K[k] + '。'],
            ];
        })(),
        [/Tipp zum Messen: Miss den Rest bis zum Vollwinkel, (\d+)°, und rechne 360° − (\d+)°\./,
            '量角提示：量出到周角还差的 $1°，再算 360° − $2°。'],
        [/Deine Schätzung: (\d+)°\. /, '你的估计：$1°。'],
        [/, nur (\d+)° daneben!/, '，只差 $1°！'], [/Gut, (\d+)° daneben\./, '不错，差 $1°。'],
        [/(\d+)° daneben\. Vergleiche mit 90° und 180°: Wo liegt der Winkel dazwischen\?/, '差 $1°。和 90°、180° 比一比：这个角在哪个范围？'],
        [/^Winkel von (\d+) Grad$/, '$1 度的角'],
        // winkelpaare5: "g und h sind (nicht) parallel."
        [/g und h sind (nicht )?parallel\./g, (m, n) => 'g 和 h ' + (n ? '不平行。' : '平行。')],
        // koord5: the sentences around a point (the zh0 rule has already written it as (3, 4))
        [/<\/span> geht durch A und B, (<span[^>]*>h<\/span>) durch C und D\./, '</span> 经过 A 和 B，$1 经过 C 和 D。'],
        [/Getroffen! A liegt auf (\([^)]*\))\./, '找到了！A 在 $1。'],
        [/<b>Aufgabe:<\/b> Zieh A auf den Punkt (\([^)]*\))\./, '<b>任务：</b>把 A 拖到点 $1。'],
        // spiegel5: the steps of a translation, the oblique axis, the quiz answer
        [/Jeder Punkt wandert (\d+) nach (links|rechts) und (\d+) nach (unten|oben)\./, (m, a, lr, b, du) => '每个点向' +
            (lr === 'links' ? '左' : '右') + '平移 ' + a + ' 格，再向' + (du === 'oben' ? '上' : '下') + '平移 ' + b + ' 格。'],
        [/schräg durch (\([^)]*\))/, '经过 $1 的斜线'],
        [/Drehung um Z(\([^)]*\)) um (\d+)°\./, '绕 Z$1 旋转 $2°。'],
        [/(Richtig, es ist|Nicht ganz\. Es ist) eine (Spiegelung|Verschiebung|Drehung)\./, (m, p, k) => (p[0] === 'R' ? '对，这是' : '不完全对。这是') +
            ({ 'Spiegelung': '轴对称', 'Verschiebung': '平移', 'Drehung': '旋转' })[k] + '。'],
        // symmetrie5: the colours
        [/^Farbe (\d)$/, '颜色 $1'],
        // rechteck5: the rows of unit squares, the total, the aria label
        [/Das ist 1 Reihe mit (\d+) Kästchen\./, '1 行，有 $1 个小方格。'],
        [/Das sind (\d+) Reihen mit je (\d+) Kästchen\./, '$1 行，每行 $2 个小方格。'],
        [/<p>Zusammen (\d+) cm²/, '<p>合计 $1 cm²'],
        [/^Rechteck aus (\d+) Einheitsquadraten$/, '由 $1 个小正方形组成的长方形'],
        // einheiten5: ÷ on the steps (": 1000"), the aria label of the stairs
        [/(<text[^>]*>): (?=\d)/g, '$1÷ '],
        [/(<text[^>]*>)· (?=\d)/g, '$1× '],
        [/^Einheitentreppe (Länge|Masse|Zeit|Fläche|Volumen)$/, (m, k) =>
            ({ 'Länge': '长度', 'Masse': '质量', 'Zeit': '时间', 'Fläche': '面积', 'Volumen': '体积' })[k] + '单位阶梯'],
        // zahlschrift5: the aria label
        [/^Die Zahl (\d+) in (aegypten|rom|maya|binaer)$/, (m, v, k) =>
            ({ aegypten: '用古埃及数字写的', rom: '用罗马数字写的', maya: '用玛雅数字写的', binaer: '用二进制写的' })[k] + '数 ' + v],
        // linien5
        [/Fünf Pfennige auf der Linie (\d[\d  ]*) werden zu einem im Feld (\d[\d  ]*)\./, '$1 线上的五枚算币换成 $2 格里的一枚。'],
        [/Zwei Pfennige im Feld (\d[\d  ]*) werden zu einem auf der Linie (\d[\d  ]*)\./, '$1 格里的两枚算币换成 $2 线上的一枚。'],
        [/(\d[\d  ]*) ist gelegt\./, '$1 已经摆好。'],
        [/(\d[\d  ]*) dazugelegt\. Jetzt muss gebündelt werden\./, '加上了 $1。现在要进位。'],
    ]
});
