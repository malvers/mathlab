/* js/buch-uk/gy11lk-vek.js — Ukrainian for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Ukrainian editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy11lk-vek.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy11lk-vek', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // eqRow: the aria labels of the four number fields «E₁, коефіцієнт при x» (phrases below)
        'Koeffizient von x': 'коефіцієнт при x', 'Koeffizient von y': 'коефіцієнт при y', 'Koeffizient von z': 'коефіцієнт при z', 'rechte Seite': 'права частина',
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
        // koordsys3d (lb3-1): Zylinder- / Kugelkoordinaten = циліндричні / сферичні координати, Länge / Breite = довгота / широта
        'Welches Koordinatensystem?': 'Яка система координат?', 'Ein Punkt im Raum mit seinen Zylinder- oder Kugelkoordinaten': 'Точка в просторі з її циліндричними або сферичними координатами',
        'Abstand $r$ zur $z$-Achse': 'Відстань $r$ до осі $z$', 'Winkel $\\varphi$': 'Кут $\\varphi$', 'Höhe $z$': 'Висота $z$',
        'Abstand $r$ zum Ursprung': 'Відстань $r$ до початку координат', 'Länge $\\varphi$': 'Довгота $\\varphi$', 'Breite $\\vartheta$': 'Широта $\\vartheta$',
        // linabh3d (lb3-2): linear (un)abhängig = лінійно (не)залежні, komplanar / kollinear = компланарні / колінеарні
        'unabhängig': 'незалежні', 'komplanar': 'компланарні', 'zwei parallel': 'два паралельні',
        'Drei Vektoren vom Ursprung aus und die Ebene, die zwei von ihnen aufspannen': 'Три вектори з початку координат і площина, яку задають два з них',
        // varignon3d (lb3-2): Mittenviereck = чотирикутник із середин сторін, räumliches Viereck = просторовий чотирикутник
        'eben': 'плоский', 'räumlich': 'просторовий', 'nicht konvex': 'неопуклий',
        'Ein Viereck im Raum mit dem Parallelogramm seiner Seitenmitten': 'Чотирикутник у просторі й паралелограм із середин його сторін',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        [', Koeffizient von x', ', коефіцієнт при x'], [', Koeffizient von y', ', коефіцієнт при y'], [', Koeffizient von z', ', коефіцієнт при z'], [', rechte Seite', ', права частина'],
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
        // koordsys3d (the coordinate tuples keep their semicolons, as on the pages)
        ['Zylinderkoordinaten', 'Циліндричні координати'], ['Kugelkoordinaten', 'Сферичні координати'], ['Kartesisch: $', 'Декартові координати: $'],
        ['$ mit der Länge $\\varphi$ und der Breite $\\vartheta$', '$, де $\\varphi$ — довгота, а $\\vartheta$ — широта'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einem Zylindermantel um die $z$-Achse.', '$. Усі точки з тим самим $r$ лежать на бічній поверхні циліндра навколо осі $z$.'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einer Kugel um den Ursprung; auf der Erde sind $\\varphi$ und $\\vartheta$ die geografische Länge und Breite.',
            '$. Усі точки з тим самим $r$ лежать на сфері з центром у початку координат; на Землі $\\varphi$ і $\\vartheta$ — географічні довгота й широта.'],
        // linabh3d (the zero vector as on the pages, $\vec{o}$)
        ['$ als Gleichungssystem: $', '$ як система рівнянь: $'],
        ['Das Gauß-Verfahren führt auf die Einheitsmatrix: Nur $r = s = t = 0$ löst das System. Die Vektoren sind <b>linear unabhängig</b>, sie liegen nicht in einer Ebene.',
            'Метод Гаусса приводить до одиничної матриці: систему розв’язує лише $r = s = t = 0$. Вектори <b>лінійно незалежні</b>, вони не лежать в одній площині.'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind, denn $', 'Система має й розв’язки, у яких не всі числа нулі, бо $'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind', 'Система має й розв’язки, у яких не всі числа нулі'],
        ['. Die Vektoren sind <b>linear abhängig</b>: ', '. Вектори <b>лінійно залежні</b>: '],
        ['$\\vec{c}$ liegt in der Ebene von $\\vec{a}$ und $\\vec{b}$ (komplanar).', '$\\vec{c}$ лежить у площині векторів $\\vec{a}$ і $\\vec{b}$ (компланарні).'],
        ['$\\vec{a}$ und $\\vec{b}$ sind parallel (kollinear).', '$\\vec{a}$ і $\\vec{b}$ паралельні (колінеарні).'],
        // varignon3d (the word «Parallelogramm» is turned by a word of another block first, so both forms)
        ['Gleiche Vektoren: Zwei Gegenseiten des Mittenvierecks sind parallel und gleich lang, beide halb so lang wie die Diagonale $AC$. Ebenso $',
            'Рівні вектори: дві протилежні сторони чотирикутника з середин паралельні й однакової довжини, обидві вдвічі коротші за діагональ $AC$. Так само $'],
        ['Die Ecken $A$, $B$, $C$, $D$ liegen in einer Ebene.', 'Вершини $A$, $B$, $C$, $D$ лежать в одній площині.'],
        ['Die Ecken liegen <b>nicht</b> in einer Ebene: ein räumliches Viereck.', 'Вершини <b>не</b> лежать в одній площині: це просторовий чотирикутник.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>Parallelogramm</b>.', ' Чотирикутник із середин сторін однаково завжди є плоским <b>паралелограмом</b>.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>Паралелограм</b>.', ' Чотирикутник із середин сторін однаково завжди є плоским <b>паралелограмом</b>.'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
    ]
});
