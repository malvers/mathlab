/* js/buch-tr/komplex.js — Turkish for the widgets of js/buch-komplex.js.
 * Loaded by the Turkish editions right after js/buch-komplex.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr3-prep (15.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('komplex', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs komplex/*)
        // book tr-20 mathegy10-tr:
        // quadkomplex: the Turkish x² + bx + c = 0 with Δ = b² − 4ac (sözlük 1); the widget's p, q are b, c and its D = (p/2)² − q is Δ/4
        '$p$': '$b$', '$q$': '$c$', 'Parabel y = x² + px + q': 'y = x² + bx + c parabolü', 'Die beiden Lösungen in der Gaußschen Zahlenebene': 'Karmaşık düzlemde iki çözüm',
        // zeiger: Betrag = mutlak değer, Argument = argüman, Gaußsche Zahlenebene = karmaşık düzlem (sözlük tr-6)
        'Betrag und Argument': 'Mutlak değer ve argüman', 'mal $\\mathrm{i}$': '$\\mathrm{i}$ ile çarpım', 'Quadrat $z^2$': 'Kare $z^2$', 'Ansicht': 'Görünüm',
        'Komplexe Zahl als Pfeil in der Gaußschen Zahlenebene': 'Karmaşık düzlemde ok olarak karmaşık sayı',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs komplex/*)
        // book tr-20 mathegy10-tr:
        // quadkomplex
        ['$ · Diskriminante $D = \\left(\\tfrac{p}{2}\\right)^2 - q = ', '$ · diskriminant $\\tfrac{\\Delta}{4} = \\left(\\tfrac{b}{2}\\right)^2 - c = '],
        ['$D > 0$: zwei reelle Lösungen $x_{1,2} = ', '$\\Delta > 0$: iki gerçek çözüm $x_{1,2} = '],
        ['$, die Parabel schneidet die $x$-Achse zweimal.', '$; parabol $x$ eksenini iki kez keser.'],
        ['$D = 0$: genau eine Lösung $x = ', '$\\Delta = 0$: tam bir çözüm $x = '], ['$, die Parabel berührt die $x$-Achse.', '$; parabol $x$ eksenine değer.'],
        ['$D < 0$: keine reelle Lösung, die Parabel bleibt über der $x$-Achse. In $\\mathbb{C}$: $z_{1,2} = ', '$\\Delta < 0$: gerçek çözüm yok, parabol $x$ ekseninin üstünde kalır. $\\mathbb{C}$ kümesinde: $z_{1,2} = '],
        ['\\,\\mathrm{i}$, zwei <b>konjugiert komplexe</b> Zahlen, gespiegelt an der reellen Achse.', '\\,\\mathrm{i}$; gerçek eksene göre birbirinin yansıması olan iki <b>eşlenik karmaşık</b> sayı.'],
        ['Vieta stimmt auch hier: $z_1 + z_2 = ', 'Vieta formülleri burada da geçerlidir: $z_1 + z_2 = '], [' = -p$ und $z_1 \\cdot z_2 = ', ' = -b$ ve $z_1 \\cdot z_2 = '],
        // zeiger
        ['$ · Realteil $', '$ · gerçek kısım $'], ['$, Imaginärteil $', '$, sanal kısım $'], ['Betrag $|z| = \\sqrt{', 'Mutlak değer $|z| = \\sqrt{'],
        ['$ (Pythagoras) · Argument $\\varphi \\approx ', '$ (Pisagor) · argüman $\\varphi \\approx '], ['^\\circ$, der Winkel zur positiven reellen Achse', '^\\circ$, pozitif gerçek eksenle yapılan açı'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird der Pfeil um $90^\\circ$ <b>gegen den Uhrzeigersinn gedreht</b>, der Betrag bleibt $', '$\\mathrm{i}^2 = -1$ olduğundan ok <b>saat yönünün tersine</b> $90^\\circ$ <b>döner</b>, mutlak değer $'],
        ['$. Viermal mal $\\mathrm{i}$ ergibt eine volle Drehung: $\\mathrm{i}^4 = 1$.', "$ olarak kalır. Dört kez $\\mathrm{i}$ ile çarpmak tam bir tur eder: $\\mathrm{i}^4 = 1$."],
        ['Der Betrag wird quadriert ($', 'Mutlak değerin karesi alınır ($'], ['$), das Argument verdoppelt ($\\approx ', '$), argüman iki katına çıkar ($\\approx '],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-20 mathegy10-tr:
        // quadkomplex: "… = q$." at the end of the Vieta line → c
        [/( = [-−]?[\d{},]+) = q\$\.<\/p>/g, '$1 = c$.</p>'],
    ]
});
