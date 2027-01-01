/* js/buch-zh/gy11lk.js — Chinese for the widgets of js/buch-gy11lk.js.
 * Loaded by the Chinese editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy11lk', {
    word: {
        // book zh-5 mathe13lk-zh:
        // helpers of the module: the examples of epsdelta, stetigkeit, linapprox ("x² bei 1" = "x² 在 1 处"), the products of verflechtung
        // ("Classic" and "Mix" stay as product names)
        'x² bei 1': 'x² 在 1 处', '(x² − 4)/(x − 2) bei 2': '(x² − 4)/(x − 2) 在 2 处', 'sin x / x bei 0': 'sin x / x 在 0 处', '√x bei 4': '√x 在 4 处',
        'Sprung bei 0': '0 处的跳跃', 'zwei Parabel- und Geradenstücke': '抛物线段与直线段', 'Parameter $a$': '参数 $a$',
        'Gerade und Wurzel': '直线与平方根函数', 'Lücke füllen': '补上缺口', 'Funktionswert $b$ an der Stelle 1': '在 1 处的函数值 $b$',
        'eˣ bei 0': 'eˣ 在 0 处', 'sin x bei 0': 'sin x 在 0 处', 'ln x bei 1': 'ln x 在 1 处',
        'Kakao': '可可', 'Zucker': '糖', 'Milch': '牛奶', 'Zartbitter': '黑巧克力', 'Vollmilch': '牛奶巧克力', 'Classic': 'Classic', 'Mix': 'Mix',
        // verflechtung (wp2-2): the chocolate factory of the widget
        'Tafeln „Classic“ $e_1$': '“Classic”巧克力板 $e_1$', 'Boxen „Mix“ $e_2$': '“Mix”礼盒 $e_2$',
        'Gozinto-Graph: drei Rohstoffe, zwei Zwischenprodukte, zwei Endprodukte, an den Pfeilen die benötigten Mengen': '零件需求图：三种原料、两种中间产品、两种最终产品，箭头上标有所需的数量',
    },
    phrase: [
        // book zh-5 mathe13lk-zh:
        // verflechtung (wp2-2)
        ['In einem Schritt: $C = A \\cdot B = ', '一步算出：$C = A \\cdot B = '], ['$ gibt den Rohstoffbedarf je Endprodukt an, und $C \\cdot \\vec{e} = ', '$ 给出每种最终产品的原料需求量，而 $C \\cdot \\vec{e} = '],
        ['Zwischenprodukte: $\\vec{z} = B \\cdot \\vec{e} = ', '中间产品：$\\vec{z} = B \\cdot \\vec{e} = '], ['Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', '原料：$\\vec{r} = A \\cdot \\vec{z} = '],
    ],
    rule: [
        // book zh-5 mathe13lk-zh:
        // verflechtung (wp2-2): the order sentence in Chinese word order
        [/Für ([\d.,  ]+) Tafeln und ([\d.,  ]+) Boxen braucht man <b>([\d.,  ]+) ME Kakao, ([\d.,  ]+) ME Zucker und ([\d.,  ]+) ME Milch<\/b>\./g, '生产 $1 块巧克力板和 $2 个礼盒，需要 <b>$3 ME 可可、$4 ME 糖和 $5 ME 牛奶</b>。'],
        // verflechtung: full-width punctuation between the formulas and the next Chinese sentence
        [/\$, Rohstoffe: \$/g, '$$，Rohstoffe: $$'], [/\$\. (?=生产 )/g, '$$。'],
    ]
});
