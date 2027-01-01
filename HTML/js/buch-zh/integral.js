/* js/buch-zh/integral.js — Chinese for the widgets of js/buch-integral.js.
 * Loaded by the Chinese editions right after js/buch-integral.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('integral', {
    word: {
        // book zh-3 mathe13-zh:
        // the cover of the start page (BGY 13)
        'Titelbild: Glockenkurve über dem Histogramm eines Tests mit Ablehnungsbereich, eine Ebene im Raum mit Normalenvektor und Gerade':
            '封面图：带拒绝域的检验直方图上方的钟形曲线，空间中的一个平面及其法向量和一条直线',
        // stammfunktion (lb3-1): Stammfunktion = 原函数, Schar = 一族, Steigung = 斜率
        'Konstante $C$': '常数 $C$', 'Schar von Stammfunktionen': '一族原函数', 'Die Funktion f': '函数 f',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
            '上图：原函数 F + C（选中的那条较亮），拖动这个点。下图：f。F 在该点处的斜率恰好等于函数值 f(x₀)。',
        // bestand (lb3-2): Bestand = 总量, Änderungsrate = 变化率, Zuflussrate = 流入速度; axis labels as in Chinese physics (t/s, h/m)
        'Wassertank': '水箱', 'Zuflussrate in l/min': '流入速度/(l/min)', 'Wasser in l': '水量/l', 'Autofahrt': '汽车行驶',
        'Bis $t = 6$ fließt Wasser zu, danach läuft es ab (negative Änderungsrate). Der Bestand ist bei $t = 6$ am größten.':
            '到 $t = 6$ 为止水流入，之后水流出（变化率为负）。在 $t = 6$ 时总量最大。',
        'Die Fläche unter dem Geschwindigkeitsgraphen ist der zurückgelegte Weg.': '速度图象下方的面积就是行驶的路程。',
        'Änderungsrate mit Fläche': '变化率及其下方的面积', 'Rekonstruierter Bestand': '由变化率重建的总量', 'Zeit $t$': '时间 $t$',
        // integral (lb3-2, lb3-3)
        'Bestimmtes Integral zwischen zwei Grenzen': '两个积分限之间的定积分',
        // zwischenflaeche (lb3-3): Schnittstelle = 交点的横坐标
        'Parabel und Gerade': '抛物线与直线', 'Kubik und Parabel': '三次函数与抛物线', 'Sinus und Kosinus': '正弦与余弦',
        'Funktionen': '函数', 'Fläche zwischen zwei Graphen': '两个图象之间的面积', 'Zu wenige Schnittstellen im Bild.': '图中的交点太少。',
        'v in m/s': 'v/(m/s)', 's in m': 's/m',
        // book zh-5 mathe13lk-zh:
        // stammfunktion (lb3-1): Stammfunktion = 原函数, Schar = 族
        'Konstante $C$': '常数 $C$', 'Schar von Stammfunktionen': '原函数族', 'Die Funktion f': '函数 f',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
        '上方：原函数 F + C（选中的那条较亮）。拖动这个点。下方：f。F 在该点处的斜率正好等于函数值 f(x₀)。',
        // bestand (lb3-2): Bestand = 总量, Änderungsrate = 变化率, Zuflussrate = 流入速率
        'Wassertank': '水箱', 'Zuflussrate in l/min': '流入速率 (l/min)', 'Wasser in l': '水量 (l)', 'Autofahrt': '开车',
        'Bis $t = 6$ fließt Wasser zu, danach läuft es ab (negative Änderungsrate). Der Bestand ist bei $t = 6$ am größten.':
        '到 $t = 6$ 为止水流入，之后水流出（变化率为负）。总量在 $t = 6$ 时最大。',
        'Die Fläche unter dem Geschwindigkeitsgraphen ist der zurückgelegte Weg.': '速度图象下方的面积就是走过的路程。',
        'Änderungsrate mit Fläche': '变化率及其面积', 'Rekonstruierter Bestand': '由变化率重建的总量', 'Zeit $t$': '时间 $t$',
        // integral (lb3-2, lb3-3)
        'Bestimmtes Integral zwischen zwei Grenzen': '两个积分限之间的定积分',
        // zwischenflaeche (lb3-3): Schnittstelle = 交点的横坐标
        'Parabel und Gerade': '抛物线与直线', 'Kubik und Parabel': '三次函数与抛物线', 'Sinus und Kosinus': '正弦与余弦',
        'Funktionen': '函数', 'Fläche zwischen zwei Graphen': '两个图象之间的面积', 'Zu wenige Schnittstellen im Bild.': '图中的交点太少。',
        'v in m/s': 'v/(m/s)', 's in m': 's/m',
    },
    phrase: [
        // book zh-3 mathe13-zh:
        // two formulas side by side in a result line ("$f(x) = …$, $g(x) = …$", the list of the intersections)
        ['$, $', '$，$'],
        // stammfunktion (lb3-1)
        ['$ · Stammfunktionen $F(x) = ', '$ · 原函数 $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$，因为 $F\'(x) = f(x)$。'],
        ['Bei $x_0 = ', '在 $x_0 = '], ['$: Steigung von $F$ $= f(', '$ 处：$F$ 的斜率 $= f('], ['$, egal welches $C$.', '$，与 $C$ 的取值无关。'],
        // the same line on a page that also loads analysis.js (its rule ">Bei $…$: " → ">当 $…$ 时：" runs first)
        ['Steigung von $F$ $= f(', '$F$ 的斜率 $= f('],
        // bestand (lb3-2)
        ['$ · Anfangsbestand $', '$ · 初始量 $'],
        // integral (lb3-2, lb3-3): Teilstück = 各段, Nullstelle = 零点
        ['Teilstücke zwischen den Nullstellen: ', '零点之间的各段：'], ['Flächeninhalt zwischen Graph und $x$-Achse: $A \\approx ', '图象与 $x$ 轴之间的面积：$A \\approx '],
        [' · Das Integral ist kleiner, weil Flächen unter der Achse (rot) negativ zählen.', ' · 积分值更小，因为 $x$ 轴下方的面积（红色）按负值计算。'],
        [' · Achtung: $a > b$ dreht das Vorzeichen.', ' · 注意：$a > b$ 时符号相反。'],
        // zwischenflaeche (lb3-3)
        ['$ · Schnittstellen: ', '$ · 交点的横坐标：'], ['Zu wenige Schnittstellen im Bild.', '图中的交点太少。'],
        // book zh-5 mathe13lk-zh:
        // stammfunktion (lb3-1)
        ['$ · Stammfunktionen $F(x) = ', '$ · 原函数 $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$，因为 $F\'(x) = f(x)$。'],
        ['Bei $x_0 = ', '在 $x_0 = '], ['$: Steigung von $F$ $= f(', '$ 处：$F$ 的斜率 $= f('], ['$, egal welches $C$.', '$，与 $C$ 无关。'],
        // stammfunktion on pages that also load analysis.js: its rule ">Bei $…$: " runs first, so the phrase "$: Steigung von …" no longer matches
        ['Steigung von $F$ $= f(', '$F$ 的斜率 $= f('],
        // bestand (lb3-2)
        ['$ · Anfangsbestand $', '$ · 初始总量 $'],
        // integral (lb3-2, lb3-3): Teilstück = 部分, Nullstelle = 零点
        ['Teilstücke zwischen den Nullstellen: ', '零点之间的各部分：'], ['Flächeninhalt zwischen Graph und $x$-Achse: $A \\approx ', '图象与 $x$ 轴之间的面积：$A \\approx '],
        [' · Das Integral ist kleiner, weil Flächen unter der Achse (rot) negativ zählen.', ' · 积分值更小，因为 $x$ 轴下方的面积（红色）按负值计算。'],
        [' · Achtung: $a > b$ dreht das Vorzeichen.', ' · 注意：$a > b$ 会使符号反过来。'],
        // zwischenflaeche (lb3-3)
        ['$ · Schnittstellen: ', '$ · 交点横坐标：'], ['Zu wenige Schnittstellen im Bild.', '图中的交点太少。'],
    ],
    rule: [
        // book zh-3 mathe13-zh:
        // bestand: "Bestand nach $t = 4$: $…$" → "$t = 4$ 时的总量：$…$"
        [/Bestand nach (\$t = [^$]*\$): /g, '$1 时的总量：'],
        // book zh-5 mathe13lk-zh:
        // bestand: "Bestand nach $t = 4$: $…$" → "$t = 4$ 时的总量：$…$"
        [/Bestand nach (\$t = [^$]*\$): /g, '$1 时的总量：'],
    ]
});
