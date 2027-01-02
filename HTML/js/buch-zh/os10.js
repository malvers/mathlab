/* js/buch-zh/os10.js — Chinese for the widgets of js/buch-os10.js.
 * Loaded by the Chinese editions right after js/buch-os10.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * The number rule of js/buch-zh.js runs first, so a German 0{,}5 in a piece is written 0.5 here.
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('os10', {
    word: {
        // zh0: the helpers of the module (outside every widget; check.mjs os10/*)
        // the materials of stumpfos10 (Holz = 木头, Stahl = 钢 as os7 / os8) and the four social insurances of lohnos10 (the German payslip)
        'Holz': '木头', 'Beton': '混凝土', 'Stahl': '钢',
        'Rentenversicherung': '养老保险', 'Krankenversicherung': '医疗保险', 'Pflegeversicherung': '护理保险',
        'Arbeitslosen\u00adversicherung': '失业保险',
        // book zh-19 mathe10-zh:
        // stumpfos10 (lb4-2): 圆台 / 棱台, 下底 / 上底 radius and edge; 'Körper' and 'Höhe $h$' are in geometrie, 'Material' as os8
        'Kegelstumpf': '圆台', 'Pyramidenstumpf': '棱台', 'Material': '材料',
        'Radius unten $R$': '下底半径 $R$', 'Radius oben $r$': '上底半径 $r$', 'Kante unten $a_1$': '下底边长 $a_1$', 'Kante oben $a_2$': '上底边长 $a_2$',
        'Kegelstumpf im Achsenschnitt und als Körper': '圆台的轴截面和立体图',
        'Pyramidenstumpf im Achsenschnitt und als Körper': '棱台的轴截面和立体图',
        // lohnos10 (lb4-1): the German payslip, Bruttolohn = 税前工资, Lohnsteuer = 工资税, Sozialabgaben = 社会保险费, Arbeitgeberanteil = 雇主承担部分
        'Bruttolohn im Monat': '每月税前工资', 'Lohnsteuer (angenommen)': '工资税（假设）',
        'Bruttolohn aufgeteilt in Netto, Lohnsteuer und Sozialabgaben, rechts der gestrichelten Linie der Anteil des Arbeitgebers':
            '税前工资分成税后工资、工资税和社会保险费，虚线右边是雇主承担的部分',
        'Posten': '项目', 'Prozentsatz': '百分率', 'Betrag im Monat': '每月金额', 'Lohnsteuer': '工资税', 'Nettolohn': '税后工资',
    },
    phrase: [
        // zh0: the helpers of the module (outside every widget; check.mjs os10/*)
        // book zh-19 mathe10-zh:
        // titelbildos10 (the start page; a phrase, because the label sits inside the svg string)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            '封面：一个角分别为 α、β 和 γ 的三角形、一条正弦曲线、一条指数曲线、一个圆台和一个骰子'],
        // stumpfos10: the volume as a difference, the slant height (母线 s) and the lateral area M (侧面积), material and mass
        ['Als Differenz: ', '用差来算：'], ['ganzer Kegel', '整个圆锥'], ['ganze Pyramide', '整个棱锥'], [' (Höhe $', '（高 $'],
        [' minus abgeschnittene Spitze ', ' 减去截掉的锥顶 '], ['Mantellinie $s = ', '母线 $s = '],
        ['$ cm, Mantel $M = \\pi s (R + r)', '$ cm，侧面积 $M = \\pi s (R + r)'],
        ['Oben und unten gleich groß: das ist ein Zylinder', '上下底一样大：这是一个圆柱'],
        ['Oben und unten gleich groß: das ist ein Quader mit quadratischer Grundfläche', '上下底一样大：这是一个底面为正方形的长方体'],
        [', $V = G \\cdot h$.', '，$V = G \\cdot h$。'],
        ['Holz (', '木头（'], ['Beton (', '混凝土（'], ['Stahl (', '钢（'], ['$ g/cm³): Masse ', '$ g/cm³）：质量 '],
        // the same sentences as the source pieces check.mjs sees (at run time the whole sentences and labels above match first)
        [' im Achsenschnitt und als Körper', '的轴截面和立体图'],
        ['Oben und unten gleich groß: das ist ein ', '上下底一样大：这是一个'], ['Zylinder', '圆柱'],
        ['Quader mit quadratischer Grundfläche', '底面为正方形的长方体'],
        // lohnos10: the legend and the summary
        ['Netto', '税后工资'], ['Lohnsteuer', '工资税'], ['Sozialabgaben', '社会保险费'], ['Arbeitgeberanteil', '雇主承担部分'],
        ['gestrichelt: Ende des Bruttolohns ', '虚线：税前工资到此为止，'],
        ['Alle Sätze sind angenommen und vereinfacht. Abzüge zusammen ', '所有比率都是假设的，并作了简化。扣款合计 '],
        [' €, das sind ', ' €，占税前工资的 '], [' % des Bruttolohns. ', ' %。'],
        ['Der Betrieb zahlt die Sozialabgaben noch einmal als Arbeitgeberanteil: Die Stelle kostet ihn ',
            '企业还要以雇主承担部分的形式再缴一次社会保险费：这个岗位每月让企业花费 '],
        [' € im Monat.', ' €。'],
    ],
    rule: [
        // zh0: notation of the module, for every book
        // book zh-19 mathe10-zh:
        // stumpfos10: the half edges of the pyramid in the axial section with the division sign of the Chinese primary / junior school ("a₁ ÷ 2");
        // the closing bracket after the height of the whole cone or pyramid
        [/>a([₁₂]) : 2</g, '>a$1 ÷ 2<'],
        [/ \(Höhe \$([^$]*)\$ cm\) /g, (m, h) => '（高 $' + h + '$ cm）'],
        // lohnos10: the percentages and amounts of the slider, the legend and the table with the decimal point of Chinese schools
        // ("9,3 %" → "9.3%", "223,20 €" → "223.20 欧元"); the no-break space before % and € becomes a plain one for POST of js/buch-zh.js
        [/(\d),(\d+)(?=(?:\u00a0| )?[%€])/g, '$1.$2'], [/(\d)\u00a0(?=[%€])/g, '$1 '],
        // stumpfos10: the values of the sliders ("5,0 cm" → "5.0 cm"; the whole output, nothing else has this form)
        [/^(\d+),(\d+) cm$/, '$1.$2 cm'],
    ]
});
