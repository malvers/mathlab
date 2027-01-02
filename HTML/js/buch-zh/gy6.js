/* js/buch-zh/gy6.js — Chinese for the widgets of js/buch-gy6.js.
 * Loaded by the Chinese editions right after js/buch-gy6.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The module's helpers (outside every widget) go below the zh0 line, everything a book needs below its own comment line.
 * Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-zh/*.js): one Chinese per German key.
 * Terms: tools/buch-zh/shuyu.md (grades 5-7: 人教版 小学/初中 words). After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy6', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // titelbildgy6 (the cover of GY 6)
        'Titelbild: ein Kreis mit drei farbigen Achteln, die Primzahlen bis 30 als leuchtende Punkte, ein Dreieck mit seinen drei Winkeln und der Parallelen durch die Spitze, ein Dreiecksprisma im Schrägbild':
            '封面图：一个有三个彩色八分之一的圆、用发光的点表示的 30 以内的质数、一个三角形及其三个角和过顶点的平行线、一个三棱柱的直观图',
        // book zh-16 mathe7-zh (the widgets of OS 7; keys of the tr-10 block, which zh has no block of yet):
        // the data of the module outside the widgets (check.mjs gy6/*: the keys of the tr-10 block that the pages of OS 7 reach;
        // German names stay: Lena, Tom, Max)
        'Der Bruch ist eine natürliche Zahl.': '这个分数是一个自然数。',
        '5 ist eine natürliche Zahl, und jede natürliche Zahl ist auch eine gebrochene Zahl: $5 = \\tfrac51$.': '5 是自然数，而每个自然数也都是非负分数：$5 = \\tfrac51$。',
        '$\\tfrac34$ liegt zwischen 0 und 1. Das ist keine natürliche Zahl.': '$\\tfrac34$ 在 0 和 1 之间。它不是自然数。',
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': '$0{,}5 = \\tfrac12$ 在 0 和 1 之间。',
        '$\\tfrac{12}{4} = 3$. Der Bruch sieht nur anders aus als die 3.': '$\\tfrac{12}{4} = 3$。这个分数只是看起来和 3 不一样。',
        'In der Schule zählt die 0 zu den natürlichen Zahlen.': '在学校里，0 也算自然数。',
        '$2{,}5$ liegt zwischen 2 und 3.': '$2{,}5$ 在 2 和 3 之间。',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': '$\\tfrac13 = 0{,}\\overline{3}$ 在 0 和 1 之间。',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4{,}0 = 4$。小数点后面的 0 不改变什么。',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': '$\\tfrac92 = 4{,}5$ 在 4 和 5 之间。',
        'Punkt vor Strich': '先乘除后加减', 'Klammern zuerst': '先算括号', 'Mit Komma': '带小数', 'Von links nach rechts': '从左往右',
        'Rechenvorteil': '简便运算', 'Fertig.': '完成。',
        'Fertig. Mit der Klammer kommt etwas anderes heraus als ohne.': '完成。有括号和没有括号，结果不一样。',
        'Fertig. Wer von links rechnet, erhält falsch $6$.': '完成。直接从左往右算的人会错误地得到 $6$。',
        'Jetzt die Strichrechnung.': '现在算加减法。',
        'Distributivgesetz: $\\tfrac25$ ausklammern.': '乘法分配律：提出 $\\tfrac25$。',
        'Schüler → Vorname': '学生 → 名字', 'Vorname → Schüler': '名字 → 学生', 'Schüler → Sitzplatz': '学生 → 座位',
        'Zahl → Teiler': '数 → 因数', 'Zahl → Doppeltes': '数 → 2 倍', 'Zahl → Rest bei : 3': '数 → 除以 3 的余数',
        'Lena Berg': 'Lena Berg', 'Tom Klein': 'Tom Klein', 'Lena Roth': 'Lena Roth', 'Max Vogel': 'Max Vogel', 'Lena': 'Lena', 'Max': 'Max', 'Tom': 'Tom',
        'Platz 1': '座位 1', 'Platz 2': '座位 2', 'Platz 3': '座位 3', 'Platz 4': '座位 4',
        'Würfel': '骰子', 'Zahl': '反面', 'Grün': '绿',
        'Kerze': '蜡烛', 'Temperatur': '温度', 'Fahrradverleih': '自行车出租',
        'Zeit in h': '时间/h', 'Höhe in cm': '高度/cm', 'Uhrzeit': '时刻', 'Temperatur in °C': '温度（°C）',
        'Leihzeit in h': '租用时间/h', 'Preis in €': '价格/欧元',
        'direkt proportional': '成正比例', 'indirekt proportional': '成反比例', 'keins von beiden': '都不是',
        'Äpfel': '苹果', 'Kuchen': '蛋糕', 'Taxi': '出租车', 'Äpfel: 1 kg kostet 2,50 €': '苹果：1 kg 2.50 欧元',
        'Masse in kg': '质量/kg', 'Personen': '人数', 'Stück pro Person': '每人块数', 'Strecke in km': '路程/km',
        'Pumpen': '水泵', 'Hefte': '练习本', 'Futter': '饲料', 'Kaninchen': '兔子', 'Tage': '天',
        '3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?': '3 kg 苹果 7.50 欧元。5 kg 多少钱？',
        '4 Pumpen leeren ein Becken in 6 Stunden. Wie lange brauchen 3 Pumpen?': '4 台水泵 6 小时能把一个水池抽空。3 台水泵要多长时间？',
        '5 Hefte kosten 4 €. Wie viel kosten 8 Hefte?': '5 本练习本 4 欧元。8 本练习本多少钱？',
        'Ein Futtervorrat reicht für 12 Kaninchen 10 Tage. Wie lange reicht er für 8 Kaninchen?': '一批饲料够 12 只兔子吃 10 天。它够 8 只兔子吃多久？',
        '5 kg Äpfel kosten 12,50 €.': '5 kg 苹果 12.50 欧元。', '3 Pumpen brauchen 8 Stunden.': '3 台水泵要 8 小时。',
        '8 Hefte kosten 6,40 €.': '8 本练习本 6.40 欧元。', 'Für 8 Kaninchen reicht das Futter 15 Tage.': '这批饲料够 8 只兔子吃 15 天。',
        'Dreieck': '三角形', 'Seite $a$': '边 $a$', 'Seite $b$': '边 $b$', 'Seite $c$': '边 $c$', 'Seite $a$ gegenüber $\\alpha$': '$\\alpha$ 的对边 $a$',
        'Mittelsenkrechten': '垂直平分线', 'Winkelhalbierende': '角平分线', 'Höhen': '高', 'Seitenhalbierende': '中线',
        'Umkreismittelpunkt': '外接圆的圆心', 'Inkreismittelpunkt': '内切圆的圆心', 'Höhenschnittpunkt': '垂心', 'Schwerpunkt': '重心',
        'gleichschenklige Trapez': '等腰梯形',
        // zufall6 (the die and the coin side "Zahl" are rules below; Kopf = 正面, Zahl = 反面 as stochastik.js)
        'Ergebnis': '结果', 'Münze': '硬币', 'Glücksrad': '幸运转盘', 'Versuch': '试验', 'Kopf': '正面', 'Blau': '蓝',
        '1-mal': '1 次', '10-mal': '10 次', '100-mal': '100 次', 'Löschen': '清除',
        'Säulendiagramm der relativen Häufigkeiten': '频率的条形统计图',
        'absolut': '频数', 'relativ': '频率', 'in %': '（%）',
        // flaeche6: Drachenviereck = 筝形; g (底) and h (高) stay, as the picture draws them
        'Parallelogramm': '平行四边形', 'Trapez': '梯形', 'Drachenviereck': '筝形', 'Figur': '图形',
        'Grundseite $g$': '底 $g$', 'Höhe $h$': '高 $h$', 'Diagonale $e$': '对角线 $e$', 'Diagonale $f$': '对角线 $f$',
        'Zerlegen und verschieben': '分割与平移',
        // vierecke6 (the sentence "Jedes … ist auch …" is a rule below)
        'Quadrat': '正方形', 'Rechteck': '矩形', 'Raute': '菱形', 'Viereck': '四边形', 'gleichschenkliges': '等腰',
        'gleichschenkliges Trapez': '等腰梯形', 'Haus der Vierecke': '四边形之家',
        'parallele Seiten': '平行的边', 'gleich lange Seiten': '相等的边', 'rechte Winkel': '直角', 'Symmetrieachsen': '对称轴',
        'Diagonalen halbieren sich': '对角线互相平分', 'Diagonalen senkrecht': '对角线互相垂直', 'Diagonalen gleich lang': '对角线相等',
        '2 Paare': '2 组', '1 Paar': '1 组', 'alle vier': '四条都是', 'je zwei gegenüber': '对边两两', 'keine nötig': '不需要',
        'keins nötig': '不需要', 'die beiden Schenkel': '两腰', 'je zwei benachbarte': '邻边两两',
        'nur eine die andere': '只有一条平分另一条', 'mindestens 1': '至少 1', 'ja': '是', 'nein': '否',
        'Das <b>Viereck</b> steht ganz unten: Es braucht nur vier Ecken und vier Seiten, sonst nichts.':
            '<b>四边形</b>在最下面：它只需要四个顶点和四条边，别的什么都不需要。',
        'Tipp auf ein Viereck im Haus. Was weiter unten steht, ist allgemeiner, was weiter oben steht, hat mehr Eigenschaften.':
            '点一下“房子”里的一个四边形。越往下越一般，越往上性质越多。',
        // prisma6 (直观图 = Schrägbild, 展开图 = Netz; G, M, O, u stay as the German widget writes them)
        'Dreiecksprisma': '三棱柱', 'Quader': '长方体', 'Trapezprisma': '四棱柱（底面为梯形）', 'Sechseckprisma': '六棱柱',
        'Schrägbild': '直观图', 'Netz': '展开图', 'Prisma': '棱柱',
        'Grundkante $a$': '底面边长 $a$', 'Höhe $h$ des Prismas': '棱柱的高 $h$',
        // kreisdiagramm6: the survey "Wie kommst du zur Schule?"
        'zu Fuß': '步行', 'Fahrrad': '自行车', 'Bus oder Bahn': '公交车或火车', 'Auto': '汽车', 'Anteil': '百分比', 'Winkel': '圆心角', 'zusammen': '合计',
        // book zh-10 mathegy6-zh (the keys of the tr-10 block that the block of zh-16 above does not have yet):
        // bruchbild6: 分子, 分母 (人教版 小学); Dezimalzahl = 小数
        'Zähler': '分子', 'Nenner': '分母', 'Kreis': '圆', 'Streifen': '条形', 'Bild': '图',
        'Zähler kleiner': '分子减 1', 'Zähler größer': '分子加 1', 'Nenner kleiner': '分母减 1', 'Nenner größer': '分母加 1',
        // mengen6: ℕ with 0 (as in Chinese schools), ℚ⁺ the non-negative fractions (非负分数, as the block of zh-16 above)
        'Mengendiagramm: die natürlichen Zahlen liegen innerhalb der gebrochenen Zahlen': '集合图：自然数在非负分数的内部',
        'Richtig.': '正确。', 'Noch nicht.': '还不对。', 'Noch einmal': '再来一次',
        'Rechne den Wert aus: Ist das eine ganze Zahl ohne Rest?': '算出它的值：这是一个没有余数的整数吗？',
        'Liegt die Zahl vielleicht zwischen zwei natürlichen Zahlen?': '这个数是不是在两个自然数之间？',
        'in $\\mathbb{N}$ (und damit auch in $\\mathbb{Q}^+$)': '在 $\\mathbb{N}$ 中（因而也在 $\\mathbb{Q}^+$ 中）',
        'nur in $\\mathbb{Q}^+$': '只在 $\\mathbb{Q}^+$ 中',
        '$\\mathbb{N}$: die natürlichen Zahlen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: die gebrochenen Zahlen, also alle Zahlen, die man als Bruch $\\tfrac{p}{q}$ schreiben kann.<br>Jede natürliche Zahl ist auch eine gebrochene Zahl: $\\mathbb{N} \\subset \\mathbb{Q}^+$.':
            '$\\mathbb{N}$：自然数 $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$：非负分数，即所有能写成分数 $\\tfrac{p}{q}$ 的数。<br>每个自然数也都是非负分数：$\\mathbb{N} \\subset \\mathbb{Q}^+$。',
        // bruchop6: the four operations
        'plus': '加', 'minus': '减', 'mal': '乘', 'durch': '除以', 'Rechenart': '运算',
        'Zähler 1': '分子 1', 'Nenner 1': '分母 1', 'Zähler 2': '分子 2', 'Nenner 2': '分母 2',
        'erster Zähler kleiner': '第一个分子减 1', 'erster Zähler größer': '第一个分子加 1',
        'erster Nenner kleiner': '第一个分母减 1', 'erster Nenner größer': '第一个分母加 1',
        'zweiter Zähler kleiner': '第二个分子减 1', 'zweiter Zähler größer': '第二个分子加 1',
        'zweiter Nenner kleiner': '第二个分母减 1', 'zweiter Nenner größer': '第二个分母加 1',
        'Das Ergebnis wäre kleiner als null.': '结果会小于零。',
        'Für das Bild sind die Zahlen zu groß.': '这些数太大，画不出图。',
        'Das Bild zeigt nur Brüche bis 1.': '图只显示不超过 1 的分数。',
        'Mal null ist null.': '乘以零得零。', 'Durch null kann man nicht teilen.': '不能除以零。',
        '1. Bruch': '第 1 个分数', '2. Bruch': '第 2 个分数',
        'Streifenbild der Rechnung': '算式的条形图', 'Rechteckbild: ein Teil von einem Teil': '长方形图：一部分的一部分',
        'Wie oft passt der zweite Bruch in den ersten?': '第一个分数里包含几个第二个分数？',
        'Zähler mal Zähler, Nenner mal Nenner. Vorher kürzen spart Arbeit.': '分子乘分子，分母乘分母。先约分可以省事。',
        'Durch einen Bruch teilt man, indem man mit seinem Kehrwert malnimmt.': '除以一个分数，等于乘这个分数的倒数。',
        // vorrang6
        'Aufgabe': '问题', 'Nächster Schritt': '下一步', 'Von vorn': '从头开始',
        // probieren6
        'Einsetzen': '代入', 'Alle Werte prüfen': '检验所有的值',
        'Zahlenstrahl: grün erfüllt, rot nicht': '数轴：绿色满足，红色不满足',
        'Passt.': '满足。', 'Passt nicht.': '不满足。',
        'Probe: Einsetzen ergibt eine wahre Aussage.': '检验：代入后得到一个正确的等式。',
        'Die linke Seite ist zu klein.': '左边太小了。', 'Die linke Seite ist zu groß.': '左边太大了。',
        // pfeile6: mehrdeutig 一对多, eindeutig 唯一对应, eineindeutig 一一对应 (German names stay)
        'Zuordnung': '对应', 'Welche Art von Zuordnung ist das?': '这是哪一种对应？',
        'mehrdeutig': '一对多', 'eindeutig': '唯一对应', 'eineindeutig': '一一对应',
        'Richtig:': '正确：', 'Nicht ganz.': '不完全对。',
        // darstellung6
        'Zeile wählen': '选择一行', 'Wortform:': '文字：', 'Tabelle:': '表格：', 'Gleichung:': '等式：',
        'Keine. Die Temperatur kann man nur messen, nicht ausrechnen.': '没有。温度只能测量，不能计算。',
        // proportional6, dreisatz6 (归一法)
        'Beispiel': '例子', 'Antwort:': '答：',
        'Schritt 1: Schreib auf, was du weißt.': '第 1 步：写出已知条件。', 'Schritt 3: Rechne auf die gesuchte Menge hoch.': '第 3 步：推算到所求的量。',
        // winkelsumme6
        'Beweisfigur': '证明图', 'Ansicht': '视图',
        'Dreieck mit seinen Innenwinkeln': '三角形及其内角',
        'Dreieck mit seinen Innenwinkeln und der Parallelen durch C': '三角形及其内角和过 C 的平行线',
        'Zieh an den Ecken. Die Winkel ändern sich, ihre Summe bleibt. Die Werte sind auf ganze Grad gerundet.':
            '拖动顶点。各个角会变，它们的和不变。数值已取整到整度数。',
        // konstruktion6: the congruence cases as in Chinese books (S 边, A 角): SSS, SAS, ASA, SSA (the angle opposite the larger side), AAA
        'sss': 'SSS', 'sws': 'SAS', 'wsw': 'ASA', 'SsW': 'SSA', 'www': 'AAA', 'Gegeben': '已知',
        'Winkel $\\alpha$': '角 $\\alpha$', 'Winkel $\\beta$': '角 $\\beta$',
        'Genau ein Dreieck.': '恰好一个三角形。', 'Kein Dreieck.': '没有三角形。', 'Zwei Dreiecke.': '两个三角形。',
        'Unendlich viele Dreiecke.': '无数个三角形。',
        'Die Kreise um $A$ mit $r = b$ und um $B$ mit $r = a$ schneiden sich oberhalb von $c$ in genau einem Punkt.':
            '以 $A$ 为圆心、$r = b$ 的圆和以 $B$ 为圆心、$r = a$ 的圆在 $c$ 的上方恰好交于一点。',
        'Auf dem Schenkel von $\\alpha$ trägt man $b$ ab. Der Endpunkt ist $C$.': '在 $\\alpha$ 的边上截取 $b$。端点就是 $C$。',
        'Der Kreis um $B$ schneidet den Schenkel zweimal. Die Angaben legen das Dreieck nicht fest.':
            '以 $B$ 为圆心的圆与角的边交于两点。这些条件不能确定三角形。',
        'Die gegenüberliegende Seite $a$ ist die größere: $a \\geq c$.': '对边 $a$ 是较长的边：$a \\geq c$。',
        'Der Kreis berührt den Schenkel nur.': '圆与角的边只相切。',
        'Der Kreis um $B$ erreicht den Schenkel nicht.': '以 $B$ 为圆心的圆碰不到角的边。',
        'Alle haben dieselbe Form, aber verschiedene Größen. Drei Winkel legen kein Dreieck fest.':
            '它们形状相同，但大小不同。三个角不能确定一个三角形。',
        'Den dritten Winkel kennt man ohnehin: $\\gamma = 180^\\circ - \\alpha - \\beta$. Es fehlt eine Länge.':
            '第三个角本来就知道：$\\gamma = 180^\\circ - \\alpha - \\beta$。缺少的是一个长度。',
        // seitenwinkel6
        'Dreieck aus drei Stäben': '用三根小棒围成的三角形', 'Die Stäbe ergeben kein Dreieck': '这些小棒围不成三角形',
        // linien6
        'Linien': '线',
        // sieb6 and primfaktor6 (Primzahl = 质数, ggT = 最大公因数, kgV = 最小公倍数 as in 人教版)
        'Nächste Primzahl': '下一个质数', 'Alle Schritte': '全部步骤',
        '1 ist keine Primzahl: Sie hat nur einen Teiler. Tipp auf „Nächste Primzahl“.': '1 不是质数：它只有一个因数。点“下一个质数”。',
        'Sieb des Eratosthenes: die Zahlen von 1 bis 100': '埃拉托色尼筛法：1 到 100 的数',
        'Vielfache von 2': '2 的倍数', 'von 3': '3 的倍数', 'von 5': '5 的倍数', 'von 7': '7 的倍数',
        'ggT': '最大公因数', 'kgV': '最小公倍数',
        'Gib für $a$ eine natürliche Zahl von 2 bis 9999 ein.': '给 $a$ 输入一个 2 到 9999 之间的自然数。',
        // kreisdiagramm6: the table head "Anteil" next to "Prozent" (百分比) as 所占的比 (the later key of this object wins)
        'Anteil': '所占的比',
        // mengen6: five reasons of the block of zh-16 above again, with the decimal point of Chinese schools in the value
        // (whole labels are looked up before the number rule; the later key of this object wins)
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': '$0.5 = \\tfrac12$ 在 0 和 1 之间。',
        '$2{,}5$ liegt zwischen 2 und 3.': '$2.5$ 在 2 和 3 之间。',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': '$\\tfrac13 = 0.\\overline{3}$ 在 0 和 1 之间。',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4.0 = 4$。小数点后面的 0 不改变什么。',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': '$\\tfrac92 = 4.5$ 在 4 和 5 之间。',
        // book zh-17 mathe8-zh (copied with this file from the branch that wrote it; own keys below):
        // pfeile6: the name of the type the zh-10 rule consumes (check helper)
        'eindeutig, aber nicht eineindeutig': '唯一对应，但不是一一对应',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // book zh-16 mathe7-zh:
        // the data of the module outside the widgets (check.mjs gy6/*; the stepper's aria label as js/buch-zh/stochastik.js)
        [' größer">', ' 加 1">'], [' kleiner">', ' 减 1">'],
        ['Punktrechnung zuerst: $', '先算乘除：$'], ['Hauptnenner 4: $', '公分母 4：$'], ['Die Klammer zuerst: $', '先算括号：$'],
        ['Punkt vor Strich: $', '先乘除后加减：$'], ['Zwei Punktrechnungen: die linke zuerst. $', '两个乘除运算：先算左边的。$'],
        ['Fertig. Ohne Ausklammern: $', '完成。不提公因数：$'], ['$, mehr Arbeit.', '$，更麻烦。'],
        ['Eine Kerze ist 20 cm hoch. Jede Stunde brennt sie 2,5 cm herunter.', '一支蜡烛高 20 cm。每小时烧掉 2.5 cm。'],
        ['An einem Herbsttag wird alle zwei Stunden die Temperatur gemessen.', '一个秋日里，每两小时测一次温度。'],
        ['Ein Fahrrad kostet 3 € pro Stunde Leihzeit.', '租一辆自行车每小时 3 欧元。'],
        ['24 Stück Kuchen werden gerecht verteilt', '24 块蛋糕公平地分'],
        ['Taxi: 3 € Grundgebühr und 2 € pro km', '出租车：起步价 3 欧元，每千米 2 欧元'],
        ['Von jedem Element links geht genau ein Pfeil aus, und rechts kommt bei jedem genau ein Pfeil an. Auch rückwärts ist die Zuordnung eindeutig.',
            '左边的每个元素恰好引出一个箭头，右边的每个元素恰好有一个箭头指向它。反过来，这个对应也是唯一的。'],
        ['Von jedem Element links geht genau ein Pfeil aus. ', '左边的每个元素恰好引出一个箭头。'],
        // check helpers: the source pieces of the two reasons of pfeile6, which the rules below translate whole
        ['Von „', '从“'], [' Pfeile aus.', ' 个箭头。'], ['Bei „', '但是指向“'], ['“ kommen aber ', '”的箭头有 '],
        [' Pfeile an, rückwärts ist die Zuordnung also nicht eindeutig.', ' 个，所以反过来这个对应不是唯一的。'],
        // zufall6
        ['Relative Häufigkeit = absolute Häufigkeit : Anzahl der Versuche. Die gestrichelte Linie zeigt die Chance',
            '频率 = 频数 ÷ 试验次数。虚线表示可能性的大小'],
        [' (Rot ist das halbe Rad, Blau ein Drittel, Grün ein Sechstel)', '（红色占转盘的一半，蓝色占三分之一，绿色占六分之一）'],
        ['. Je mehr Versuche, desto näher kommen die Säulen meistens heran.', '。试验次数越多，长条通常就越接近它。'],
        // flaeche6: the picture's name and the four explanations
        [': zerlegen und verschieben', '：分割与平移'],
        ['Parallelogramm: zerlegen und verschieben', '平行四边形：分割与平移'], ['Dreieck: zerlegen und verschieben', '三角形：分割与平移'],
        ['Trapez: zerlegen und verschieben', '梯形：分割与平移'], ['Drachenviereck: zerlegen und verschieben', '筝形：分割与平移'],
        ['Das abgeschnittene Dreieck rückt nach rechts. Aus dem Parallelogramm wird ein Rechteck mit derselben Grundseite und derselben Höhe.', '剪下的三角形移到右边。平行四边形变成了一个底和高都相同的矩形。'],
        ['Eine Kopie des Dreiecks dreht sich um die Mitte einer Seite. Zusammen ergeben beide ein Parallelogramm. Das Dreieck ist die Hälfte davon.', '三角形的一个复制品绕一条边的中点旋转。两个三角形合起来组成一个平行四边形。三角形是它的一半。'],
        ['Eine Kopie des Trapezes dreht sich um die Mitte eines Schenkels. Zusammen ergeben beide ein Parallelogramm mit der Grundseite $a + c$.', '梯形的一个复制品绕一条腰的中点旋转。两个梯形合起来组成一个底为 $a + c$ 的平行四边形。'],
        ['Die vier Dreiecke im Drachen klappen nach außen. Sie füllen das Rechteck aus den beiden Diagonalen genau zur Hälfte.', '筝形中的四个三角形向外翻折。它们恰好填满由两条对角线组成的矩形的一半。'],
        // prisma6: the three result lines, the explanations
        ['Grundfläche $G ', '底面积 $G '], ['\\,\\text{cm}^2$, Umfang der Grundfläche $u ', '\\,\\text{cm}^2$，底面周长 $u '],
        ['Mantel $M = u \\cdot h ', '侧面积 $M = u \\cdot h '], ['Oberfläche $O = 2 \\cdot G + M ', '表面积 $O = 2 \\cdot G + M '], ['Volumen $V = ', '体积 $V = '],
        ['Kavalierperspektive: Die Grundfläche liegt vorn in wahrer Größe. Die Kanten nach hinten laufen unter $45^\\circ$ und sind halb so lang. Verdeckte Kanten sind gestrichelt.',
            '斜二测画法：底面在前面，保持实际大小。向后延伸的棱与水平方向成 $45^\\circ$ 角，长度为原来的一半。看不见的棱画成虚线。'],
        ['Das Netz besteht aus den beiden Grundflächen und dem Mantel. Der Mantel ist ein Rechteck: so breit wie der Umfang $u$, so hoch wie $h$.',
            '展开图由两个底面和侧面组成。侧面展开是一个长方形：长等于底面周长 $u$，宽等于 $h$。'],
        // kreisdiagramm6: picture, table head, survey and the angle sentence
        ['Kreisdiagramm: Wie kommst du zur Schule?', '扇形统计图：你怎样上学？'],
        ['Umfrage in einer Klasse: Wie kommst du zur Schule?', '一个班级里的调查：你怎样上学？'],
        ['Winkel = Anteil · 360°. ', '圆心角 = 百分比 × 360°。'],
        ['Eine Person entspricht hier $', '这里一个人对应 $'],
        // kreisdiagramm6: the aria labels of the steppers ("zu Fuß kleiner")
        ['zu Fuß größer', '步行增加'], ['zu Fuß kleiner', '步行减少'], ['Fahrrad größer', '自行车增加'], ['Fahrrad kleiner', '自行车减少'],
        ['Bus oder Bahn größer', '公交车或火车增加'], ['Bus oder Bahn kleiner', '公交车或火车减少'], ['Auto größer', '汽车增加'], ['Auto kleiner', '汽车减少'],
        // book zh-10 mathegy6-zh:
        // bruchbild6
        ['Bruch: $', '分数：$'], ['Dezimalzahl: $', '小数：$'], ['Prozent: $', '百分数：$'],
        ['Der gekürzte Nenner ', '约分后的分母 '],
        [' hat nur die Primfaktoren 2 und 5. Erweitern mit $', ' 只有质因数 2 和 5。分子分母同乘 $'],
        ['. Die Dezimalzahl <b>bricht ab</b>.', '。这个小数是<b>有限小数</b>。'],
        [' enthält den Primfaktor $', ' 含有质因数 $'],
        ['$. Auf 10, 100, 1000 … kann man nicht erweitern: Die Dezimalzahl ist <b>periodisch</b>.', '$。不能把分母化成 10、100、1000……：这个小数是<b>循环小数</b>。'],
        // mengen6: "$5 \\in \\mathbb{Q}^+$ und $5 \\in \\mathbb{N}$", "…, aber $x \\notin \\mathbb{N}$"
        ['$ und $', '$ 和 $'], [', aber $', '，但 $'],
        // bruchop6
        ['$: Bei den gebrochenen Zahlen geht diese Subtraktion nicht. Negative Zahlen lernst du in Klasse 7 kennen.',
            '$：在非负分数中不能做这个减法。负数你会在 7 年级学到。'],
        ['Hauptnenner: $', '公分母：$'], ['$ (das kleinste gemeinsame Vielfache von $', '$（$'],
        ['$: Wie oft passt nichts in etwas? Diese Frage hat keine Antwort. Durch $0$ teilt man nie.',
            '$：一个数里包含几个“没有”？这个问题没有答案。永远不能除以 $0$。'],
        // vorrang6
        ['<b>Jetzt:</b> ', '<b>现在：</b>'],
        // probieren6: "$x = 2$: $… = …$, und $… < …$"
        [', und $', '，而 $'], ['Es passen: ', '满足的有：'], ['Bisher passt keiner.', '到目前为止一个也不满足。'],
        // pfeile6
        ['Pfeildarstellung: ', '箭头图：'],
        // pfeile6: the six names inside the picture's aria label (the buttons are words of zh-16 above)
        ['Schüler → Vorname', '学生 → 名字'], ['Vorname → Schüler', '名字 → 学生'], ['Schüler → Sitzplatz', '学生 → 座位'],
        ['Zahl → Teiler', '数 → 因数'], ['Zahl → Doppeltes', '数 → 2 倍'], ['Zahl → Rest bei : 3', '数 → 除以 3 的余数'],
        ['<b>mehrdeutig:</b> von einem Element gehen mehrere Pfeile aus. <b>eindeutig:</b> von jedem genau einer. <b>eineindeutig:</b> eindeutig, und auch rückwärts eindeutig.',
            '<b>一对多：</b>从一个元素引出几个箭头。<b>唯一对应：</b>从每个元素恰好引出一个箭头。<b>一一对应：</b>是唯一对应，并且反过来也是唯一对应。'],
        // darstellung6
        ['Diagramm: ', '图象：'], ['Gewählt: ', '已选：'],
        ['Die Kerze brennt gleichmäßig, auch zwischen den vollen Stunden. Darum darf man die Punkte mit einer Linie verbinden.',
            '蜡烛在整点之间也均匀地燃烧。所以可以用一条线把这些点连起来。'],
        ['Die gestrichelte Linie verbindet nur die Messpunkte. Was dazwischen geschah, weiß man nicht genau.',
            '虚线只是把测量点连起来。中间发生了什么，并不确切知道。'],
        ['Abgerechnet wird nur nach ganzen Stunden, darum gibt es nur einzelne Punkte.', '只按整小时收费，所以只有一个个单独的点。'],
        // proportional6
        ['Graph der Zuordnung ', '对应的图象：'], ['. Zieh den gelben Punkt.', '。拖动黄色的点。'],
        ['Der Quotient $y : x$ ist immer $2.5$: <b>direkt proportional</b>. Der Graph ist eine Gerade durch den Ursprung.',
            '商 $y : x$ 总是 $2.5$：<b>成正比例</b>。图象是一条经过原点的直线。'],
        ['Das Produkt $x \\cdot y$ ist immer $24$: <b>indirekt proportional</b>. Doppelt so viele Personen, halb so viel Kuchen.',
            '积 $x \\cdot y$ 总是 $24$：<b>成反比例</b>。人数是 2 倍，每人的蛋糕就是一半。'],
        ['Je mehr Kilometer, desto teurer. Aber der Quotient ändert sich: <b>nicht proportional</b>. Die Gerade geht nicht durch den Ursprung.',
            '千米数越多，就越贵。但商在变化：<b>不成比例</b>。这条直线不经过原点。'],
        // dreisatz6
        ['Schritt 2: Rechne auf eins zurück. ', '第 2 步：先求一份。'],
        // dreisatz6, proportional6: the sentences with a euro sign again as pieces (inside <b> the whole label is looked up only
        // after the euro rule; the same Chinese as the words of zh-16 above)
        ['3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?', '3 kg 苹果 7.50 欧元。5 kg 多少钱？'], ['5 kg Äpfel kosten 12,50 €.', '5 kg 苹果 12.50 欧元。'],
        ['5 Hefte kosten 4 €. Wie viel kosten 8 Hefte?', '5 本练习本 4 欧元。8 本练习本多少钱？'], ['8 Hefte kosten 6,40 €.', '8 本练习本 6.40 欧元。'],
        ['Äpfel: 1 kg kostet 2,50 €', '苹果：1 kg 2.50 欧元'],
        ['direkt proportional: Beide Seiten werden mit derselben Zahl gerechnet.', '成正比例：两边用同一个数做同样的运算。'],
        ['indirekt proportional: Rechts wird umgekehrt gerechnet. Aus „: 4“ links wird „· 4“ rechts.',
            '成反比例：右边做相反的运算。左边的“÷ 4”到右边变成“× 4”。'],
        // winkelsumme6
        ['Die gestrichelte Linie ist parallel zu $\\overline{AB}$. $\\alpha\'$ und $\\alpha$ sind Wechselwinkel an Parallelen, also gleich groß. Ebenso $\\beta\'$ und $\\beta$. ',
            '虚线与 $\\overline{AB}$ 平行。$\\alpha\'$ 和 $\\alpha$ 是平行线间的内错角，所以相等。$\\beta\'$ 和 $\\beta$ 也是这样。'],
        ['Zusammen mit $\\gamma$ bilden $\\alpha\'$ und $\\beta\'$ einen gestreckten Winkel: $180^\\circ$.', '$\\alpha\'$ 和 $\\beta\'$ 与 $\\gamma$ 合起来组成一个平角：$180^\\circ$。'],
        // konstruktion6: the criteria, the sentences with a computed number
        ['<b>Kongruenzsatz sss:</b> Wenn zwei Dreiecke in allen drei Seiten übereinstimmen, dann sind sie kongruent.',
            '<b>全等判定 SSS：</b>如果两个三角形的三条边分别相等，那么这两个三角形全等。'],
        ['<b>Kongruenzsatz sws:</b> Wenn zwei Dreiecke in zwei Seiten und dem eingeschlossenen Winkel übereinstimmen, dann sind sie kongruent.',
            '<b>全等判定 SAS：</b>如果两个三角形的两边及其夹角分别相等，那么这两个三角形全等。'],
        ['<b>Kongruenzsatz wsw:</b> Wenn zwei Dreiecke in einer Seite und den beiden anliegenden Winkeln übereinstimmen, dann sind sie kongruent.',
            '<b>全等判定 ASA：</b>如果两个三角形的两角及其夹边分别相等，那么这两个三角形全等。'],
        ['<b>Kongruenzsatz SsW:</b> Wenn zwei Dreiecke in zwei Seiten und dem Winkel übereinstimmen, der der <b>größeren</b> Seite gegenüberliegt, dann sind sie kongruent.',
            '<b>全等判定 SSA：</b>如果两个三角形的两边以及<b>较长</b>边所对的角分别相等，那么这两个三角形全等。'],
        ['Die freien Schenkel der Winkel schneiden sich in $C$. ', '两个角的另一边相交于 $C$。'],
        ['. Für $\\gamma$ bleibt nichts übrig, die Schenkel laufen auseinander.', '。留给 $\\gamma$ 的什么也没有了，两边越分越开。'],
        ['$\\alpha + \\beta$ ist schon $', '$\\alpha + \\beta$ 已经是 $'],
        ['Die Kreise berühren sich nur auf der längsten Seite.', '两个圆只在最长的边上相碰。'],
        ['Die Kreise treffen sich nicht.', '两个圆不相交。'],
        // seitenwinkel6
        ['Alle Seiten gleich lang: alle Winkel $60^\\circ$. ', '三条边都相等：三个角都是 $60^\\circ$。'],
        ['Zwei Seiten sind gleich lang: Das Dreieck ist gleichschenklig, und die Basiswinkel sind gleich groß.',
            '两条边相等：这个三角形是等腰三角形，两个底角相等。'],
        ['Die beiden kürzeren Stäbe sind zusammen genau so lang wie der längste: Sie liegen flach auf ihm. Das ist kein Dreieck.',
            '两根较短的小棒合起来正好和最长的一样长：它们平躺在最长的小棒上。这不是三角形。'],
        ['Die beiden kürzeren Stäbe reichen nicht bis zueinander, egal wie man sie dreht.', '不管怎么转，两根较短的小棒都碰不到一起。'],
        [' <b>Dreiecksungleichung:</b> Zwei Seiten zusammen müssen immer länger sein als die dritte.', ' <b>三角形三边关系：</b>任意两边之和必须大于第三边。'],
        // linien6: the aria labels and the explanations (U, I, H, S stay, as the German drawing)
        ['Dreieck mit seinen Mittelsenkrechten', '三角形及其垂直平分线'], ['Dreieck mit seinen Winkelhalbierende', '三角形及其角平分线'],
        ['Dreieck mit seinen Höhen', '三角形及其高'], ['Dreieck mit seinen Seitenhalbierende', '三角形及其中线'],
        ['Jeder Punkt der Mittelsenkrechten ist von den beiden Ecken gleich weit entfernt. Ihr Schnittpunkt $U$ ist von <b>allen drei Ecken</b> gleich weit entfernt: der Mittelpunkt des Umkreises.',
            '垂直平分线上的每一点到两个顶点的距离相等。它们的交点 $U$ 到<b>三个顶点</b>的距离都相等：它是外接圆的圆心。'],
        [' Bei einem stumpfwinkligen Dreieck liegt $U$ außerhalb.', ' 在钝角三角形中，$U$ 在三角形外部。'],
        [' Beim rechtwinkligen Dreieck liegt $U$ genau auf der längsten Seite.', ' 在直角三角形中，$U$ 正好在最长的边上。'],
        [' Bei einem spitzwinkligen Dreieck liegt $U$ innen.', ' 在锐角三角形中，$U$ 在三角形内部。'],
        ['Jeder Punkt einer Winkelhalbierenden ist von den beiden Schenkeln gleich weit entfernt. Ihr Schnittpunkt $I$ ist von <b>allen drei Seiten</b> gleich weit entfernt: der Mittelpunkt des Inkreises. Er liegt immer innen.',
            '角平分线上的每一点到角的两边的距离相等。它们的交点 $I$ 到<b>三条边</b>的距离都相等：它是内切圆的圆心，总在三角形内部。'],
        ['Eine Höhe ist das Lot von einer Ecke auf die gegenüberliegende Seite. Die drei Höhen schneiden sich in einem Punkt $H$.',
            '高是从一个顶点向对边所作的垂线。三条高相交于一点 $H$。'],
        [' Beim stumpfwinkligen Dreieck liegt $H$ außerhalb: Man muss die Seiten verlängern (gestrichelt).', ' 在钝角三角形中，$H$ 在三角形外部：需要延长边（虚线）。'],
        [' Beim rechtwinkligen Dreieck ist $H$ die Ecke mit dem rechten Winkel.', ' 在直角三角形中，$H$ 就是直角的顶点。'],
        ['Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der gegenüberliegenden Seite. Ihr Schnittpunkt $S$ ist der Schwerpunkt: Ein Dreieck aus Pappe kann man dort auf einer Nadelspitze balancieren.',
            '中线连接一个顶点和对边的中点。它们的交点 $S$ 是重心：一个硬纸板三角形可以在这一点用针尖顶住保持平衡。'],
        // sieb6
        ['Gefunden: ', '已找到：'], [' Primzahlen. Gestrichen: ', ' 个质数。已划去：'],
        // primfaktor6
        ['Zahl $a$ ', '数 $a$ '], ['Zahl $b$ ', '数 $b$ '],
        ['$ ist eine <b>Primzahl</b>.', '$ 是一个<b>质数</b>。'],
        ['Der ggT besteht aus den Primfaktoren, die in <b>beiden</b> Zerlegungen vorkommen. Das kgV enthält jeden Primfaktor so oft, wie er <b>höchstens</b> vorkommt. ',
            '最大公因数由在<b>两个</b>分解式中都出现的质因数组成。最小公倍数包含每个质因数，个数取它<b>最多</b>出现的次数。'],
        ['Damit kürzt man: $', '用它来约分：$'],
        ['Die beiden Zahlen haben keinen gemeinsamen Teiler außer 1.', '这两个数除了 1 以外没有公因数。'],
        ['Die Zuordnung ist ', '这个对应是'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // the division sign ÷ of Chinese schools in the formulas the widgets write ("3{,}6 : 0{,}4", "\tfrac34 : \tfrac12")
        [/\$[^$]*\$/g, t => t.replace(/(\d|\}) : (?=\d|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div ')],
        // book zh-16 mathe7-zh:
        // the data of the module outside the widgets (check.mjs gy6/*): the reasons of pfeile6, the colours of the wheel,
        // the points of linien6 (U, I, H, S stay, as the German drawing)
        [/Von „([^“]+)“ gehen (\d+) Pfeile aus\./g, '从“$1”引出 $2 个箭头。'],
        [/Bei „([^“]+)“ kommen aber (\d+) Pfeile an, rückwärts ist die Zuordnung also nicht eindeutig\./g, '但是有 $2 个箭头指向“$1”，所以反过来这个对应不是唯一的。'],
        [/^Rot$/, '红'],
        // kreisdiagramm6: the full stop after the angle of one person
        [/Eine Person entspricht hier \$([^$]*)\$\./g, '这里一个人对应 $$$1$$。'],
        [/ · Schnittpunkt \$([UIHS])\$: (Umkreismittelpunkt|Inkreismittelpunkt|Höhenschnittpunkt|Schwerpunkt)/g, (m, p, w) => ' · 交点 $' + p + '$：' +
            ({ 'Umkreismittelpunkt': '外接圆的圆心', 'Inkreismittelpunkt': '内切圆的圆心', 'Höhenschnittpunkt': '垂心', 'Schwerpunkt': '重心' })[w]],
        // zufall6: the die (a rule: "Würfel" is also the cube of other books), the coin side "Zahl" (反面), the number of trials
        [/(data-v="wuerfel">)(?:Würfel|骰子|\u0003\d+\u0004)(<\/button><button type="button" data-v="rad">)/g, '$1骰子$2'],
        [/(<td>|<text class="d-num"[^>]*>)Zahl(<\/)/g, '$1反面$2'],
        [/>(\d+) Versuche</g, '>$1 次试验<'],
        // the colour "Rot" of the wheel (a rule: the word "Rot" is the red ball of stochastik.js)
        [/>Rot</g, '>红<'],
        // vierecke6: "Jedes <b>Quadrat</b> ist auch ein Rechteck, eine Raute, …" → "每个<b>正方形</b>也都是矩形、菱形……"
        [/Jede[s]? <b>([^<]+)<\/b> ist auch ([^<]+)\.<\/p>/g, (m, s, list) => {
            const N = { 'Quadrat': '正方形', 'Rechteck': '矩形', 'Raute': '菱形', 'Parallelogramm': '平行四边形',
                'gleichschenkliges Trapez': '等腰梯形', 'gleichschenklige Trapez': '等腰梯形', 'Drachenviereck': '筝形', 'Trapez': '梯形', 'Viereck': '四边形' };
            const L = list.replace(/ und /g, ', ').split(', ').map(x => { const k = x.replace(/^(?:ein|eine|einer|eines)\s+/, ''); return N[k] || k; });
            return '每个<b>' + (N[s] || s) + '</b>也都是' + L.join('、') + '。</p>';
        }],
        // prisma6: the names in the two pictures' labels ("Netz des Quaders")
        [/(Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma) im Schrägbild: Grundfläche vorn in wahrer Größe, Tiefe unter 45 Grad und halb so lang/g, (m, k) =>
            ({ 'Dreiecksprisma': '三棱柱', 'Quader': '长方体', 'Trapezprisma': '底面为梯形的四棱柱', 'Sechseckprisma': '六棱柱' })[k] +
            '的直观图：底面在前面保持实际大小，深度方向成 45 度角、长度减半'],
        [/Netz des (Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma)s: zwei Grundflächen und der Mantel aus Rechtecken/g, (m, k) =>
            ({ 'Dreiecksprisma': '三棱柱', 'Quader': '长方体', 'Trapezprisma': '底面为梯形的四棱柱', 'Sechseckprisma': '六棱柱' })[k] +
            '的展开图：两个底面和由长方形组成的侧面'],
        // kreisdiagramm6: the two table heads that are not plain words
        [/<th>Anzahl<\/th>/g, '<th>人数</th>'], [/<th>Prozent<\/th>/g, '<th>百分比</th>'],
        // book zh-10 mathegy6-zh:
        // bruchbild6: the picture's name and the sentence for zero parts
        [/Bild des Bruches (\d+) durch (\d+)/g, '分数 $1/$2 的图'],
        [/Null Teile von (\d+) sind nichts: \$0\$[.。]/g, '$1 份中的 0 份就是没有：$$0$$。'],
        // mengen6: the question and the end
        [/Zahl (\d+) von (\d+): Wohin gehört <b>(\$[^$]*\$)<\/b>[?？]/g, '第 $1 个数（共 $2 个）：<b>$3</b> 属于哪里？'],
        [/Alle Zahlen sind einsortiert, (\d+) von (\d+) gleich beim ersten Versuch richtig[.。]/g, '所有的数都已归类，$2 个数中有 $1 个第一次就放对了。'],
        [/Alle Zahlen sind einsortiert[.。]/g, '所有的数都已归类。'],
        // bruchop6: the steps of the sums, the picture of the product and the division in Chinese word order
        [/Erst gleichnamig machen, dann die Zähler (addieren|subtrahieren)[.。] Der Nenner bleibt[.。]/g,
            (m, v) => '先通分，再把分子' + (v === 'addieren' ? '相加' : '相减') + '。分母不变。'],
        [/\$ und \$(\d+)\$\)<\/p>/g, '$ 和 $$$1$ 的最小公倍数）</p>'],
        [/: \$(\d+)\$ von \$(\d+)\$ Kästchen[.。] Das ist \$([^$]*)\$ von \$([^$]*)\$[.。]/g, '：$$$2$ 个小格中的 $$$1$ 个。这就是 $$$4$ 的 $$$3$。'],
        [/\$([^$]*)\$ passt \$([^$]*)\$-mal in \$([^$]*)\$[.。]/g, '$$$3$ 里包含 $$$2$ 个 $$$1$。'],
        // probieren6: the inequalities and the count of the values tried
        [/Gesucht sind alle Zahlen, für die die linke Seite (kleiner|größer) als (\$[^$]*\$) ist[.。]/g, (m, r, x) =>
            '要找出使左边' + (r === 'kleiner' ? '小于 ' : '大于 ') + x + ' 的所有数。'],
        [/Geprüft: (\d+) von (\d+) Werten[.。] /g, '已检验 $2 个值中的 $1 个。'],
        // probieren6: "$x = 2$: &nbsp; $…$" with a full-width colon
        [/(\$[a-z] = [^$]*\$): &nbsp; (?=\$)/g, '$1：'],
        // pfeile6: the type (the two reasons are rules of zh-16 above)
        [/Die Zuordnung ist (mehrdeutig|eindeutig, aber nicht eineindeutig|eineindeutig)[.。] /g, (m, k) => '这个对应是' +
            ({ 'mehrdeutig': '一对多的', 'eindeutig, aber nicht eineindeutig': '唯一对应，但不是一一对应', 'eineindeutig': '一一对应' })[k] + '。'],
        // darstellung6: "Gewählt: Uhrzeit 12 → Temperatur 14."
        [/Gewählt: Uhrzeit /g, 'Gewählt: 时刻 '], [/ → Temperatur /g, ' → 温度 '],
        [/Gewählt: ([^<]*?)\. /g, '已选：$1。'],
        // dreisatz6: "4 Pumpen" → "4 台水泵"; the arrows "↓ : 3" → "↓ ÷ 3"
        [/>([\d.,]+) (Pumpen|Hefte|Kaninchen|Tage)</g, (m, n, u) => '>' + n + ' ' + ({ 'Pumpen': '台水泵', 'Hefte': '本练习本', 'Kaninchen': '只兔子', 'Tage': '天' })[u] + '<'],
        [/(↓ ): (?=\d)/g, '$1÷ '],
        [/(↓ )· (?=\d)/g, '$1× '],
        // proportional6: the head of the quotient column
        [/<th>\$y : x\$<\/th>/g, '<th>$$y \\div x$$</th>'],
        // konstruktion6: the sentence with the two lengths, the picture's aria label
        [/Die beiden kürzeren Seiten sind zusammen ([\d.,]+) cm lang, die längste ([\d.,]+) cm[.。] /g, '两条较短的边合起来长 $1 cm，最长的边长 $2 cm。'],
        [/^Konstruktion aus (sss|sws|wsw|SsW|www)$/, (m, k) => '按 ' + ({ sss: 'SSS', sws: 'SAS', wsw: 'ASA', SsW: 'SSA', www: 'AAA' })[k] + ' 作图'],
        // seitenwinkel6: the largest angle lies opposite the longest side
        [/Der <span class="g-lam">längsten Seite \$([abc])\$<\/span> liegt der <span class="g-lam">größte Winkel \$(\\[a-z]+)\$<\/span> gegenüber, der <span class="g-cy">kürzesten \$([abc])\$<\/span> der kleinste[.。] /g,
            (m, s1, w, s2) => '<span class="g-lam">最长的边 $' + s1 + '$</span> 所对的是<span class="g-lam">最大的角 $' + w + '$</span>，<span class="g-cy">最短的边 $' + s2 + '$</span> 所对的是最小的角。'],
        // sieb6: the message after a step (digits and the list vary) and the end
        [/Die \$(\d+)\$ ist nicht gestrichen, also eine Primzahl[.。] Gestrichen werden ihre Vielfachen ab \$(\d+) \\(?:cdot|times) (\d+) = (\d+)\$: (\d+) Zahlen \(([^)]*)\)[.。]( Kleinere Vielfache wie \$(\d+)\$ waren schon weg[.。])?/g,
            (m, p, a, b, c, n, list, more, w) => '$' + p + '$ 没有被划去，所以它是质数。从 $' + a + ' \\times ' + b + ' = ' + c + '$ 起划去它的倍数：' +
                n + ' 个数（' + list + '）。' + (more ? '像 $' + w + '$ 这样较小的倍数早已划去了。' : '')],
        [/Schon \$([^$]*)\$ ist größer als 100[.。] Alles, was noch übrig ist, ist eine Primzahl[.。] <b>Fertig: 25 Primzahlen bis 100[.。]<\/b>/g,
            '$$$1$ 已经大于 100。剩下的都是质数。<b>完成：100 以内共有 25 个质数。</b>'],
        // bruchbild6: a decimal comma in front of a period bar ("16{,}\overline{6}") → decimal point
        [/(\d)\{,\}(?=\\overline)/g, '$1.'],
        // mengen6, dreisatz6: a German decimal comma in a label or a cell ("0,5", "7,50 €") → decimal point
        [/>(\d+),(\d+)( €)?</g, '>$1.$2$3<'],
        // primfaktor6: "Faktorbaum von 360" → "360 的因数树"
        // sieb6: the legend "von 2, von 3, … ." with the enumeration comma and a full stop; primfaktor6: the full stop after the fraction
        [/(<\/span>), (?=<span)/g, '$1、'], [/(<\/span>)\.<\/p>/g, '$1。</p>'],
        [/(Damit kürzt man: \$[^$]*\$)\./g, '$1。'],
        [/Faktorbaum von (\d+)/g, '$1 的因数树'],
        [/Gewählt: Uhrzeit /g, '已选：时刻 '],
        // a repeating decimal in TeX (bruchbild6: 83{,}\overline{3}\,\%): the decimal point of Chinese schools
        [/(\d)\{,\}(\d*\\overline\{)/g, '$1.$2'],
        // book zh-15 mathe6-zh:
        // darstellung6: the full stop after the chosen pair ("Gewählt: t 2 → h 15. ")
        [/(Gewählt: [^<.]*?→ [^<]*?\d)\. /g, '$1。'],
        // zufall6 on pages that also load gy5: its word 'Zahl' → 数 parks the coin side "Zahl" before the zh-16 rule below runs, so the
        // coin side 反面 is tied to the place of the placeholder: the last of the two rows of the coin table, the second bar label
        // of the coin chart (x 235; the dice labels are digits, the wheel has three bars at other places)
        [/(<table class="b-table g-tab g6-tab"><tr>(?:<th>[^<]*<\/th>){4}<\/tr><tr><td>[^<]*<\/td>(?:<td>[^<]*<\/td>){3}<\/tr><tr><td>)(?:Zahl|\u0003\d+\u0004)(<\/td>(?:<td>[^<]*<\/td>){3}<\/tr><\/table>)/g, '$1反面$2'],
        [/(<text class="d-num" x="235" y="210" text-anchor="middle">)(?:Zahl|\u0003\d+\u0004)(<\/text>)/g, '$1反面$2'],
    ]
});
