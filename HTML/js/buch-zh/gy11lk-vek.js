/* js/buch-zh/gy11lk-vek.js — Chinese for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Chinese editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-zh.js.
 *   word    a whole label → its Chinese
 *   phrase  German sentence pieces exactly as the widget source writes them → Chinese
 *   rule    word order and notation (after the number and point rules of js/buch-zh.js, before its header rules)
 * Terms: tools/buch-zh/shuyu.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang zh
 */
window.BuchZH && BuchZH.add('gy11lk-vek', {
    word: {
        // book zh-5 mathe13lk-zh:
        // helpers of the module (eqRow): the aria labels of the four number fields "E₁, Koeffizient von x" (phrases below)
        'Koeffizient von x': 'x 的系数', 'Koeffizient von y': 'y 的系数', 'Koeffizient von z': 'z 的系数', 'rechte Seite': '右边',
        // ebenenlage (wp1-2): Schnittgerade = 交线, Spurgerade = 迹线, Dach = 屋顶 (the saddle roof of the page)
        'Dach': '屋顶', 'Spurgerade': '迹线', 'Zwei Ebenen im Raum und ihre Schnittgerade': '空间中的两个平面及其交线',
        'Mindestens ein Koeffizient von $x$, $y$, $z$ muss ungleich null sein, sonst ist es keine Ebene.': '$x$、$y$、$z$ 的系数中至少有一个不为零，否则就不是平面。',
    },
    phrase: [
        // book zh-5 mathe13lk-zh:
        // eqRow: the aria labels of the four number fields "E₁, Koeffizient von x"
        [', Koeffizient von x', ' 中 x 的系数'], [', Koeffizient von y', ' 中 y 的系数'], [', Koeffizient von z', ' 中 z 的系数'], [', rechte Seite', ' 的右边'],
        // ebenenlage (wp1-2)
        ['Beide Gleichungen sind gleichwertig: <b>identisch</b>.', '两个方程等价：<b>重合</b>。'],
        ['Das System hat keine Lösung: <b>parallel</b> und verschieden.', '方程组无解：<b>平行</b>且不重合。'],
        ['Die linken Seiten sind keine Vielfachen: Die Ebenen <b>schneiden</b> sich in einer Geraden. ', '左边不成倍数关系：两个平面<b>相交</b>于一条直线。'],
        ['Gelöst: $', '解得：$'], ['Schnittgerade: ', '交线：'], ['. Ganzzahliger Richtungsvektor: $', '。整数坐标的方向向量：$'],
    ],
    rule: [
        // book zh-5 mathe13lk-zh:
        // ebenenlage (wp1-2): the two sentences with numbers and variables in Chinese word order
        [/Die linke Seite von \$E_2\$ ist das ([^ ]+)-Fache der linken Seite von \$E_1\$\. Rechts: /g, '$$E_2$$ 的左边是 $$E_1$$ 的左边的 $1 倍。右边：'],
        [/Freie Variable \$([xyz]) = t\$, übrig bleibt für \$([xyz])\$ und \$([xyz])\$: /g, '自由变量 $$$1 = t$$，剩下关于 $$$2$$ 和 $$$3$$ 的方程：'],
    ]
});
