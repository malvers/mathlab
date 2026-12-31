/* js/buch-ar/komplex.js — Arabic for the widgets of js/buch-komplex.js.
 * Loaded by the Arabic editions right after js/buch-komplex.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/komplex.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('komplex', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-12 mathegy10-ar:
        // komplexe Zahl = عدد مركّب, Realteil / Imaginärteil = الجزء الحقيقي / الجزء التخيّلي, imaginäre Einheit = الوحدة التخيّلية,
        // konjugiert komplex = مترافقان, Betrag = القيمة المطلقة (ar-8), Argument = العمدة (not السعة: that is the Amplitude of lb1-2),
        // Gaußsche Zahlenebene = مستوى غاوس (tools/buch-ar/mustalahat.md ar-12)
        // quadkomplex, zeiger (wb)
        'Parabel y = x² + px + q': 'القطع المكافئ y = x² + px + q', 'Die beiden Lösungen in der Gaußschen Zahlenebene': 'الحلّان في مستوى غاوس',
        'Betrag und Argument': 'القيمة المطلقة والعمدة', 'mal $\\mathrm{i}$': 'الضرب في $\\mathrm{i}$', 'Quadrat $z^2$': 'المربع $z^2$', 'Ansicht': 'المنظر',
        'Komplexe Zahl als Pfeil in der Gaußschen Zahlenebene': 'عدد مركّب على شكل سهم في مستوى غاوس',
        // (end ar-12)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-12 mathegy10-ar:
        // quadkomplex (wb): the case of the discriminant (Diskriminante = المميّز as ar-8/ar-9) and Vieta
        ['$ · Diskriminante $D = ', '$، المميّز $D = '],
        [': zwei reelle Lösungen $x_{1,2} = ', ': حلّان حقيقيان $x_{1,2} = '], ['$, die Parabel schneidet die $x$-Achse zweimal.', '$، والقطع المكافئ يقطع محور $x$ مرتين.'],
        [': genau eine Lösung $x = ', ': حلّ واحد بالضبط $x = '], ['$, die Parabel berührt die $x$-Achse.', '$، والقطع المكافئ يمسّ محور $x$.'],
        [': keine reelle Lösung, die Parabel bleibt über der $x$-Achse. In $\\mathbb{C}$: $z_{1,2} = ', ': لا يوجد حلّ حقيقي، والقطع المكافئ يبقى فوق محور $x$. في $\\mathbb{C}$: $z_{1,2} = '],
        ['$, zwei <b>konjugiert komplexe</b> Zahlen, gespiegelt an der reellen Achse.', '$، عددان <b>مركّبان مترافقان</b>، كلٌّ منهما انعكاس للآخر في المحور الحقيقي.'],
        ['Vieta stimmt auch hier: $', 'مبرهنة فييتا صحيحة هنا أيضًا: $'], [' = -p$ und $', ' = -p$ و$'],
        // zeiger (wb)
        ['$ · Realteil $', '$، الجزء الحقيقي $'], ['$, Imaginärteil $', '$، الجزء التخيّلي $'], ['Betrag $|z| = ', 'القيمة المطلقة $|z| = '],
        ['$ (Pythagoras) · Argument $\\varphi \\approx ', '$ (فيثاغورس)، العمدة $\\varphi \\approx '],
        ['^\\circ$, der Winkel zur positiven reellen Achse', '^\\circ$، أي الزاوية مع الاتجاه الموجب للمحور الحقيقي'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird der Pfeil um $90^\\circ$ <b>gegen den Uhrzeigersinn gedreht</b>, der Betrag bleibt $',
            'بما أن $\\mathrm{i}^2 = -1$ <b>يدور السهم بزاوية $90^\\circ$ عكس اتجاه عقارب الساعة</b>، وتبقى القيمة المطلقة $'],
        ['$. Viermal mal $\\mathrm{i}$ ergibt eine volle Drehung: $\\mathrm{i}^4 = 1$.', '$. والضرب في $\\mathrm{i}$ أربع مرات يعطي دورة كاملة: $\\mathrm{i}^4 = 1$.'],
        ['Der Betrag wird quadriert ($', 'القيمة المطلقة تُربَّع ($'], ['$), das Argument verdoppelt ($\\approx ', '$)، والعمدة تتضاعف ($\\approx '],
        // (end ar-12)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-12 mathegy10-ar:
        // (end ar-12)
    ]
});
