/* js/buch-prs/komplex.js — Dari for the widgets of js/buch-komplex.js.
 * Loaded by the Dari editions right after js/buch-komplex.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('komplex', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-12 mathegy10-prs:
        // komplexe Zahl = عدد مختلط, Realteil / Imaginärteil = قسمت حقیقی / قسمت موهومی, imaginäre Einheit = واحد موهومی,
        // konjugiert komplex = مختلط مزدوج, Betrag = قیمت مطلقه (prs-8), Argument = آرگومنت, Gaußsche Zahlenebene = صفحهٔ گاوس (estelahat.md prs-12)
        // quadkomplex, zeiger (wb)
        'Parabel y = x² + px + q': 'پارابول y = x² + px + q', 'Die beiden Lösungen in der Gaußschen Zahlenebene': 'دو حل در صفحهٔ گاوس',
        'Betrag und Argument': 'قیمت مطلقه و آرگومنت', 'mal $\\mathrm{i}$': 'ضرب در $\\mathrm{i}$', 'Quadrat $z^2$': 'مربع $z^2$', 'Ansicht': 'نما',
        'Komplexe Zahl als Pfeil in der Gaußschen Zahlenebene': 'عدد مختلط به شکل تیر در صفحهٔ گاوس',
        // (end prs-12)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-12 mathegy10-prs:
        // quadkomplex (wb): the case of the discriminant (Diskriminante = دیسکریمینانت as prs-10, unified by prs-k) and Vieta
        ['$ · Diskriminante $D = ', '$ · دیسکریمینانت $D = '],
        [': zwei reelle Lösungen $x_{1,2} = ', ': دو حل حقیقی $x_{1,2} = '], ['$, die Parabel schneidet die $x$-Achse zweimal.', '$، پارابول محور $x$ را دو بار قطع می‌کند.'],
        [': genau eine Lösung $x = ', ': پوره یک حل $x = '], ['$, die Parabel berührt die $x$-Achse.', '$، پارابول با محور $x$ تماس دارد.'],
        [': keine reelle Lösung, die Parabel bleibt über der $x$-Achse. In $\\mathbb{C}$: $z_{1,2} = ', ': حل حقیقی ندارد، پارابول بالای محور $x$ می‌ماند. در $\\mathbb{C}$: $z_{1,2} = '],
        ['$, zwei <b>konjugiert komplexe</b> Zahlen, gespiegelt an der reellen Achse.', '$، دو عدد <b>مختلط مزدوج</b> که نسبت به محور حقیقی قرینهٔ یک‌دیگر اند.'],
        ['Vieta stimmt auch hier: $', 'قضیهٔ ویت این جا هم درست است: $'], [' = -p$ und $', ' = -p$ و $'],
        // zeiger (wb)
        ['$ · Realteil $', '$ · قسمت حقیقی $'], ['$, Imaginärteil $', '$، قسمت موهومی $'], ['Betrag $|z| = ', 'قیمت مطلقه $|z| = '],
        ['$ (Pythagoras) · Argument $\\varphi \\approx ', '$ (فیثاغورث) · آرگومنت $\\varphi \\approx '],
        ['^\\circ$, der Winkel zur positiven reellen Achse', '^\\circ$، زاویه با جهت مثبت محور حقیقی'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird der Pfeil um $90^\\circ$ <b>gegen den Uhrzeigersinn gedreht</b>, der Betrag bleibt $',
            'به دلیل $\\mathrm{i}^2 = -1$ تیر به اندازهٔ $90^\\circ$ <b>خلاف جهت عقربه‌های ساعت دوران می‌کند</b>، قیمت مطلقه $'],
        ['$. Viermal mal $\\mathrm{i}$ ergibt eine volle Drehung: $\\mathrm{i}^4 = 1$.', '$ باقی می‌ماند. چهار بار ضرب در $\\mathrm{i}$ یک دوران کامل می‌دهد: $\\mathrm{i}^4 = 1$.'],
        ['Der Betrag wird quadriert ($', 'قیمت مطلقه به توان دو می‌رسد ($'], ['$), das Argument verdoppelt ($\\approx ', '$)، آرگومنت دو برابر می‌شود ($\\approx '],
        // (end prs-12)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-12 mathegy10-prs:
        // (end prs-12)
    ]
});
