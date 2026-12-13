/* js/buch-nl/komplex.js — Dutch for the widgets of js/buch-komplex.js.
 * Loaded by the Dutch editions right after js/buch-komplex.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl4-prep (13.12.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('komplex', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs komplex/*)
        // book nl-20 mathegy10-nl:
        // quadkomplex: x² + bx + c = 0 with the Dutch discriminant D = b² − 4c (the widget's p, q are b, c; the numbers are rules below)
        '$p$': '$b$', '$q$': '$c$', 'Parabel y = x² + px + q': 'Parabool y = x² + bx + c', 'Die beiden Lösungen in der Gaußschen Zahlenebene': 'De twee oplossingen in het complexe vlak',
        // zeiger (Betrag = modulus, Realteil / Imaginärteil = reële / imaginaire deel, as mathefos11-nl; 'Ansicht' = 'Weergave' as in js/buch-nl/gy6.js)
        'Betrag und Argument': 'Modulus en argument', 'mal $\\mathrm{i}$': 'keer $\\mathrm{i}$', 'Quadrat $z^2$': 'Kwadraat $z^2$', 'Ansicht': 'Weergave',
        'Komplexe Zahl als Pfeil in der Gaußschen Zahlenebene': 'Complex getal als pijl in het complexe vlak',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs komplex/*)
        // book nl-20 mathegy10-nl:
        // quadkomplex (after the rules below)
        ['$D > 0$: zwei reelle Lösungen $x_{1,2} = ', '$D > 0$: twee reële oplossingen $x_{1,2} = \\tfrac{-b \\pm \\sqrt{D}}{2} = '],
        ['$, die Parabel schneidet die $x$-Achse zweimal.', '$, de parabool snijdt de $x$-as twee keer.'],
        ['$D = 0$: genau eine Lösung $x = ', '$D = 0$: precies één oplossing $x = -\\tfrac{b}{2} = '], ['$, die Parabel berührt die $x$-Achse.', '$, de parabool raakt de $x$-as.'],
        ['$D < 0$: keine reelle Lösung, die Parabel bleibt über der $x$-Achse. ', '$D < 0$: geen reële oplossing, de parabool blijft boven de $x$-as. '],
        ['$, zwei <b>konjugiert komplexe</b> Zahlen, gespiegelt an der reellen Achse.', '$, twee <b>geconjugeerde complexe</b> getallen, elkaars spiegelbeeld in de reële as.'],
        // zeiger
        ['$ · Realteil $', '$ · reële deel $'], ['$, Imaginärteil $', '$, imaginaire deel $'], ['Betrag $|z| = \\sqrt{', 'Modulus $|z| = \\sqrt{'],
        ['$ (Pythagoras) · Argument $\\varphi \\approx ', '$ (Pythagoras) · argument $\\varphi \\approx '], ['^\\circ$, der Winkel zur positiven reellen Achse', '^\\circ$, de hoek met de positieve reële as'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird der Pfeil um $90^\\circ$ <b>gegen den Uhrzeigersinn gedreht</b>, der Betrag bleibt $', 'Omdat $\\mathrm{i}^2 = -1$, wordt de pijl over $90^\\circ$ <b>tegen de wijzers van de klok in gedraaid</b>, de modulus blijft $'],
        ['$. Viermal mal $\\mathrm{i}$ ergibt eine volle Drehung: $\\mathrm{i}^4 = 1$.', '$. Vier keer met $\\mathrm{i}$ vermenigvuldigen geeft een volle draai: $\\mathrm{i}^4 = 1$.'],
        ['Der Betrag wird quadriert ($', 'De modulus wordt gekwadrateerd ($'], ['$), das Argument verdoppelt ($\\approx ', '$), het argument wordt verdubbeld ($\\approx '],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-20 mathegy10-nl:
        // quadkomplex: the Dutch discriminant D = b² − 4c is four times the widget's (p/2)² − q; the numbers are recomputed from the widget's
        // own (texNum, decimal comma "{,}"), and the solutions are written with the abc-formule
        [/Diskriminante \$D = \\left\(\\tfrac\{p\}\{2\}\\right\)\^2 - q = (-?[\d{},]+) - (\(-?[\d{},]+\)|-?[\d{},]+) = (-?[\d{},]+)\$/g, (m, a, q, d) => {
            const N = s => parseFloat(s.replace(/[()]/g, '').replace('{,}', '.')), F = v => String(Math.round(v * 1000) / 1000).replace('.', '{,}');
            const c4 = 4 * N(q);
            return 'discriminant $D = b^2 - 4c = ' + F(4 * N(a)) + ' - ' + (c4 < 0 ? '(' + F(c4) + ')' : F(c4)) + ' = ' + F(4 * N(d)) + '$';
        }],
        [/In \$\\mathbb\{C\}\$: \$z_\{1,2\} = (-?[\d{},]+) \\pm \\sqrt\{(-?[\d{},]+)\} = /g, (m, h, d) =>
            'In $\\mathbb{C}$: $z_{1,2} = \\tfrac{-b \\pm \\sqrt{D}}{2} = ' + h + ' \\pm \\tfrac{\\sqrt{' + String(Math.round(4 * parseFloat(d.replace('{,}', '.')) * 1000) / 1000).replace('.', '{,}') + '}}{2} = '],
        [/Vieta stimmt auch hier: \$z_1 \+ z_2 = ([^$]*) = -p\$ und \$z_1 \\cdot z_2 = ([^$]*) = q\$\./g, 'Som en product kloppen ook hier: $z_1 + z_2 = $1 = -b$ en $z_1 \\cdot z_2 = $2 = c$.'],
    ]
});
