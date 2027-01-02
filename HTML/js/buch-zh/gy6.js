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
        ['Das abgeschnittene Dreieck rückt nach rechts. Aus dem Parallelogramm wird ein Rechteck mit derselben Grundseite und derselben Höhe.', '剪下的三角形移到右边。平行四边形变成了一个底和高都相同的长方形。'],
        ['Eine Kopie des Dreiecks dreht sich um die Mitte einer Seite. Zusammen ergeben beide ein Parallelogramm. Das Dreieck ist die Hälfte davon.', '三角形的一个复制品绕一条边的中点旋转。两个三角形合起来组成一个平行四边形。三角形是它的一半。'],
        ['Eine Kopie des Trapezes dreht sich um die Mitte eines Schenkels. Zusammen ergeben beide ein Parallelogramm mit der Grundseite $a + c$.', '梯形的一个复制品绕一条腰的中点旋转。两个梯形合起来组成一个底为 $a + c$ 的平行四边形。'],
        ['Die vier Dreiecke im Drachen klappen nach außen. Sie füllen das Rechteck aus den beiden Diagonalen genau zur Hälfte.', '筝形中的四个三角形向外翻折。它们恰好填满由两条对角线组成的长方形的一半。'],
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
    ]
});
