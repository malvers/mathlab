/* js/buch-zh/bgy12lk.js — Chinese for the widgets of js/buch-bgy12lk.js.
 * Loaded by the Chinese editions right after js/buch-bgy12lk.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('bgy12lk', {
    word: {
        // book zh-4 mathe12lk-zh:
        // titelbildbgy12lk: the cover of the start page (BGY 12 Leistungskurs)
        'Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt':
            '封面图：一个分布函数像阶梯一样位于它的条形之上，一条曲线和在切点附近代替它的切线，还有一个三棱锥和它的重心',
        // verteilungsfunktion (lb1-2): Verteilungsfunktion = 分布函数, Wahrscheinlichkeitsfunktion = 概率函数
        'Gesuchte Wahrscheinlichkeit': '要求的概率', 'Wahrscheinlichkeitsfunktion als Stabdiagramm': '用条形图表示的概率函数',
        'Verteilungsfunktion als Treppenfunktion': '用阶梯函数表示的分布函数',
    },
    phrase: [
        // book zh-4 mathe12lk-zh:
        // titelbildbgy12lk: the same label once more as a piece, for the aria-label inside the SVG string (check.mjs reads it there)
        ['Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt',
            '封面图：一个分布函数像阶梯一样位于它的条形之上，一条曲线和在切点附近代替它的切线，还有一个三棱锥和它的重心'],
        // verteilungsfunktion: "$X$ = Anzahl Wappen bei drei Münzwürfen. Oben die …, unten die …"
        ['Anzahl Wappen bei drei Münzwürfen', '掷三次硬币时正面朝上的次数'], ['Augenzahl eines Würfels', '掷一枚骰子的点数'],
        ['Gewinn in € (Auszahlung minus 2 € Einsatz)', '净收益（单位：欧元，奖金减去 2 欧元赌注）'],
        ['. Oben die Wahrscheinlichkeitsfunktion', '。上面是概率函数'], [', unten die Verteilungsfunktion', '，下面是分布函数'],
        // the same after a random variable whose sentence already ends with 。 (the 'X = …' word of stochastik)
        ['。 Oben die Wahrscheinlichkeitsfunktion', '。上面是概率函数'],
    ],
    rule: [
        // book zh-4 mathe12lk-zh:
        // verteilungsfunktion: the euro rule has already written "2 欧元" when the pieces come
        [/Gewinn in € \(Auszahlung minus 2 (?:€|欧元) Einsatz\)/g, '净收益（单位：欧元，奖金减去 2 欧元赌注）'],
    ]
});
