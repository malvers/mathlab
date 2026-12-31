/* js/buch-ar/gy11lk-vek.js — Arabic for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Arabic editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy11lk-vek.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy11lk-vek', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // the helpers of the module (check.mjs gy11lk-vek/*): eqRow, the aria labels of the four number fields «E₁، معامل x» (phrases
        // below); rechte Seite = الطرف الأيمن
        'Koeffizient von x': 'معامل x', 'Koeffizient von y': 'معامل y', 'Koeffizient von z': 'معامل z', 'rechte Seite': 'الطرف الأيمن',
        // koordsys3d (lb3-1): Zylinder- / Kugelkoordinaten = الإحداثيات الأسطوانية / الكروية, Länge / Breite = خط الطول / خط العرض
        'Welches Koordinatensystem?': 'أي نظام إحداثيات؟', 'Ein Punkt im Raum mit seinen Zylinder- oder Kugelkoordinaten': 'نقطة في الفضاء مع إحداثياتها الأسطوانية أو الكروية',
        'Abstand $r$ zur $z$-Achse': 'البُعد $r$ عن محور $z$', 'Winkel $\\varphi$': 'الزاوية $\\varphi$', 'Höhe $z$': 'الارتفاع $z$',
        'Abstand $r$ zum Ursprung': 'البُعد $r$ عن نقطة الأصل', 'Länge $\\varphi$': 'خط الطول $\\varphi$', 'Breite $\\vartheta$': 'خط العرض $\\vartheta$',
        // linabh3d (lb3-2): linear (un)abhängig = مرتبطة / مستقلة خطيًا, komplanar / kollinear = في مستوى واحد / على استقامة واحدة (§6)
        'unabhängig': 'مستقلة', 'komplanar': 'في مستوى واحد', 'zwei parallel': 'اثنان متوازيان',
        'Drei Vektoren vom Ursprung aus und die Ebene, die zwei von ihnen aufspannen': 'ثلاثة متّجهات من نقطة الأصل والمستوى الذي يولّده اثنان منها',
        // varignon3d (lb3-2): Mittenviereck = رباعي المنتصفات, räumliches Viereck = شكل رباعي فراغي, konvex = محدّب
        'eben': 'مستوٍ', 'räumlich': 'فراغي', 'nicht konvex': 'غير محدّب',
        'Ein Viereck im Raum mit dem Parallelogramm seiner Seitenmitten': 'شكل رباعي في الفضاء مع متوازي الأضلاع الذي رؤوسه منتصفات أضلاعه',
        // ebenenlage (lb3-3): Schnittgerade = مستقيم التقاطع, Spurgerade = مستقيم الأثر, Dach = السقف (the saddle roof of the page)
        'Dach': 'السقف', 'Spurgerade': 'مستقيم الأثر', 'Zwei Ebenen im Raum und ihre Schnittgerade': 'مستويان في الفضاء ومستقيم تقاطعهما',
        // ebenelim (lb3-3): Koordinatenform = الصيغة الإحداثية, Spurdreieck = مثلث الأثر, Durchstoßpunkt = نقطة الاختراق
        'Koordinatenform': 'الصيغة الإحداثية', 'Gerade und Ebene': 'مستقيم ومستوى',
        'Eine Ebene im Raum mit ihrem Spurdreieck': 'مستوى في الفضاء مع مثلث أثره',
        // (end ar-15)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // eqRow: the aria labels «E₁، معامل x»
        [', Koeffizient von x', '، معامل x'], [', Koeffizient von y', '، معامل y'], [', Koeffizient von z', '، معامل z'], [', rechte Seite', '، الطرف الأيمن'],
        // koordsys3d (the coordinate tuples keep their semicolons, as on the pages)
        ['Zylinderkoordinaten', 'الإحداثيات الأسطوانية'], ['Kugelkoordinaten', 'الإحداثيات الكروية'], ['Kartesisch: $', 'الإحداثيات الديكارتية: $'],
        ['$ mit der Länge $\\varphi$ und der Breite $\\vartheta$', '$ مع خط الطول $\\varphi$ وخط العرض $\\vartheta$'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einem Zylindermantel um die $z$-Achse.', '$. كل النقاط التي لها $r$ نفسه تقع على السطح الجانبي لأسطوانة حول محور $z$.'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einer Kugel um den Ursprung; auf der Erde sind $\\varphi$ und $\\vartheta$ die geografische Länge und Breite.',
            '$. كل النقاط التي لها $r$ نفسه تقع على كرة مركزها نقطة الأصل؛ وعلى الأرض تكون $\\varphi$ و$\\vartheta$ خط الطول وخط العرض الجغرافيين.'],
        // linabh3d (the zero vector as on the pages, $\vec{o}$)
        ['$ als Gleichungssystem: $', '$ على شكل نظام معادلات: $'],
        ['Das Gauß-Verfahren führt auf die Einheitsmatrix: Nur $r = s = t = 0$ löst das System. Die Vektoren sind <b>linear unabhängig</b>, sie liegen nicht in einer Ebene.',
            'طريقة غاوس تؤدي إلى مصفوفة الوحدة: فقط $r = s = t = 0$ يحلّ النظام. المتّجهات <b>مستقلة خطيًا</b>، ولا تقع في مستوى واحد.'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind, denn $', 'للنظام أيضًا حلول بأعداد ليست كلها أصفارًا، لأن $'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind', 'للنظام أيضًا حلول بأعداد ليست كلها أصفارًا'],
        ['. Die Vektoren sind <b>linear abhängig</b>: ', '. المتّجهات <b>مرتبطة خطيًا</b>: '],
        ['$\\vec{c}$ liegt in der Ebene von $\\vec{a}$ und $\\vec{b}$ (komplanar).', '$\\vec{c}$ يقع في مستوى $\\vec{a}$ و$\\vec{b}$ (في مستوى واحد).'],
        ['$\\vec{a}$ und $\\vec{b}$ sind parallel (kollinear).', '$\\vec{a}$ و$\\vec{b}$ متوازيان (على استقامة واحدة).'],
        // varignon3d (the word «Parallelogramm» inside <b> may be turned by an older word first, so both forms)
        ['Gleiche Vektoren: Zwei Gegenseiten des Mittenvierecks sind parallel und gleich lang, beide halb so lang wie die Diagonale $AC$. Ebenso $',
            'متّجهات متساوية: ضلعان متقابلان في رباعي المنتصفات متوازيان ومتساويان في الطول، وطول كل منهما نصف طول القطر $AC$. وكذلك $'],
        ['Die Ecken $A$, $B$, $C$, $D$ liegen in einer Ebene.', 'الرؤوس $A$ و$B$ و$C$ و$D$ تقع في مستوى واحد.'],
        ['Die Ecken liegen <b>nicht</b> in einer Ebene: ein räumliches Viereck.', 'الرؤوس <b>لا</b> تقع في مستوى واحد: شكل رباعي فراغي.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>Parallelogramm</b>.', ' ومع ذلك يكون رباعي المنتصفات دائمًا <b>متوازي أضلاع</b> مستويًا.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>متوازي أضلاع</b>.', ' ومع ذلك يكون رباعي المنتصفات دائمًا <b>متوازي أضلاع</b> مستويًا.'],
        // ebenelim (the sentences with numbers have their rules below; the rules run before the phrases)
        ['$\\vec{u}$ und $\\vec{v}$ sind linear abhängig. Sie spannen keine Ebene auf.', '$\\vec{u}$ و$\\vec{v}$ مرتبطان خطيًا، فلا يولّدان مستوى.'],
        ['$s$-Glieder $', 'حدود $s$: $'], ['Koordinatenform: <b>$', 'الصيغة الإحداثية: <b>$'], ['Koordinatenform $', 'الصيغة الإحداثية $'],
        ['$: <b>$Q$ liegt nicht in $E$</b>.', '$: <b>$Q$ لا تقع في $E$</b>.'],
        ['Der Richtungsvektor $\\vec{w}$ darf nicht der Nullvektor sein.', 'يجب ألّا يكون متّجه الاتجاه $\\vec{w}$ هو المتّجه الصفري.'],
        ['Immer wahr: <b>$g$ liegt in $E$</b>.', 'صحيحة دائمًا: <b>$g$ يقع في $E$</b>.'],
        ['Ein Widerspruch: <b>$g$ ist parallel zu $E$</b> und hat keinen Punkt mit ihr gemeinsam.', 'تناقض: <b>$g$ يوازي $E$</b> وليست بينهما أي نقطة مشتركة.'],
        // ebenelim: fallbacks of the rules below for the source pieces (the rules see the whole sentence first)
        [' multiplizieren und addieren. Dann fallen die Parameter weg: $r$-Glieder $', ' ثم اجمع. عندئذ تختفي المعلَمات: حدود $r$: $'],
        ['$. Einsetzen von $Q(', '$. بالتعويض بـ $Q('], ['In der Parameterform gehört $Q$ zu $r = ', 'في الصيغة الوسيطية تقابل $Q$ القيمتين $r = '],
        ['Genau eine Lösung $t = ', 'حل واحد فقط $t = '], ['$: <b>Durchstoßpunkt $S(', '$: <b>نقطة الاختراق $S('],
        // ebenenlage ("identisch" / "parallel" inside <b> may be turned by the words of funktionen.js first, so the converted keys too)
        ['Mindestens ein Koeffizient von $x$, $y$, $z$ muss ungleich null sein, sonst ist es keine Ebene.', 'يجب أن يكون أحد المعاملات $x$ و$y$ و$z$ على الأقل غير صفري، وإلا فليس هذا مستوى.'],
        ['Beide Gleichungen sind gleichwertig: <b>identisch</b>.', 'المعادلتان متكافئتان: <b>منطبقان</b>.'], ['Beide Gleichungen sind gleichwertig: <b>منطبقان</b>.', 'المعادلتان متكافئتان: <b>منطبقان</b>.'],
        ['Das System hat keine Lösung: <b>parallel</b> und verschieden.', 'ليس للنظام حل: <b>متوازيان</b> ومختلفان.'], ['Das System hat keine Lösung: <b>متوازيان</b> und verschieden.', 'ليس للنظام حل: <b>متوازيان</b> ومختلفان.'],
        ['Die linken Seiten sind keine Vielfachen: Die Ebenen <b>schneiden</b> sich in einer Geraden. ', 'الطرفان الأيسران ليسا مضاعفين أحدهما للآخر: المستويان <b>يتقاطعان</b> في مستقيم. '],
        ['Gelöst: $', 'الحل: $'], ['Schnittgerade: ', 'مستقيم التقاطع: '], ['. Ganzzahliger Richtungsvektor: $', '. متّجه اتجاه بإحداثيات صحيحة: $'],
        ['Koordinatenweise: $', 'إحداثيًا: $'], ['$, also $', '$، إذن $'],
        // ebenenlage: fallbacks of the rules below
        ['Die linke Seite von $E_2$ ist das ', 'الطرف الأيسر من $E_2$ يساوي '], ['-Fache der linken Seite von $E_1$. Rechts: $', ' مضروبًا في الطرف الأيسر من $E_1$. الطرف الأيمن: $'],
        ['Freie Variable $', 'المتغيّر الحر $'], [' = t$, übrig bleibt für $', ' = t$، ويبقى للمتغيّرين $'], ['$ und $', '$ و$'],
        // (end ar-15)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // ebenelim: the sentences with numbers in Arabic word order (an Arabic comma between the factors)
        [/Die Zeilen mit (.+?) und (\S+) multiplizieren und addieren\. Dann fallen die Parameter weg: \$r\$-Glieder \$/g, (m, a, b) =>
            'اضرب الصفوف في ' + a.replace(/, /g, '، ') + ' و' + b + ' ثم اجمع. عندئذ تختفي المعلَمات: حدود $r$: $'],
        [/\$\. Einsetzen von (\$Q\([^$]*\)\$): /g, (m, q) => '$. بالتعويض بـ ' + q + ': '],
        [/In der Parameterform gehört \$Q\$ zu (\$r = [^$]*\$) und (\$s = [^$]*\$)\./g, (m, r, t) => 'في الصيغة الوسيطية تقابل $Q$ القيمتين ' + r + ' و' + t + '.'],
        [/(\$g\\colon \\vec\{x\} = [^$]*\$) in (\$[^$]*\$) einsetzen: \$/g, (m, g, e) => 'بالتعويض بـ ' + g + ' في ' + e + ': $'],
        [/Genau eine Lösung (\$t = [^$]*\$): <b>Durchstoßpunkt \$S\(/g, (m, t) => 'حل واحد فقط ' + t + ': <b>نقطة الاختراق $S('],
        // ebenenlage: the factor sentence and the free variable in Arabic word order
        [/Die linke Seite von \$E_2\$ ist das ([^ ]+)-Fache der linken Seite von \$E_1\$\. Rechts: /g, (m, q) => 'الطرف الأيسر من $E_2$ يساوي الطرف الأيسر من $E_1$ مضروبًا في ' + q + '. الطرف الأيمن: '],
        // ebenenlage: the solved line "Gelöst: $x = …$, $\;y = …$, $\;z = t$" with Arabic commas between the formulas
        [/Gelöst: \$([^$]*)\$, \$\\;([^$]*)\$, \$\\;/g, (m, x, y) => 'الحل: $' + x + '$، $\\;' + y + '$، $\\;'],
        [/Freie Variable \$([xyz]) = t\$, übrig bleibt für \$([xyz])\$ und \$([xyz])\$: /g, (m, k, i, j) => 'المتغيّر الحر $' + k + ' = t$، ويبقى للمتغيّرين $' + i + '$ و$' + j + '$: '],
        // (end ar-15)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
