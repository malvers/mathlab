/* js/buch-uk/os9.js — Ukrainian for the widgets of js/buch-os9.js.
 * Loaded by the Ukrainian editions right after js/buch-os9.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os9.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os9', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os9/*)
        // rwdreieckos9: the choices of the given pieces (RWD, outside the widget)
        '$c$ und $\\alpha$': '$c$ і $\\alpha$', '$b$ und $\\alpha$': '$b$ і $\\alpha$', '$a$ und $\\alpha$': '$a$ і $\\alpha$',
        '$a$ und $b$': '$a$ і $b$', '$a$ und $c$': '$a$ і $c$',
        // book uk-5 mathe9-uk:
        // abstandos9 (the distance PQ as Ukrainian textbooks write a length; the points get their semicolon from the engine)
        'Zwei verschiebbare Punkte und ihr Abstand als Hypotenuse': 'Дві рухомі точки й відстань між ними як гіпотенуза',
        // umkehros9 (Umkehrung = обернена теорема, pythagoreische Zahlentripel = піфагорові трійки)
        'Seite $a$': 'Сторона $a$', 'Seite $b$': 'Сторона $b$', 'Seite $c$': 'Сторона $c$',
        'Kein Dreieck möglich': 'Трикутник неможливий', 'Aus diesen Seiten entsteht kein Dreieck.': 'З таких сторін трикутник не утвориться.',
        'Zwei Seiten zusammen müssen länger sein als die dritte.': 'Будь-які дві сторони разом мають бути довшими за третю.',
        // rwdreieckos9 ('Winkel $\\alpha$' is in geometrie, 'Seite $a$' … above)
        'Gegeben': 'Дано', 'Rechtwinkliges Dreieck mit dem rechten Winkel bei C': 'Прямокутний трикутник із прямим кутом при вершині C',
        'Die Kathete $a$ muss kürzer sein als die Hypotenuse $c$.': 'Катет $a$ має бути коротшим за гіпотенузу $c$.',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book uk-5 mathe9-uk:
        // titelbildos9 (a phrase: the label sits inside the svg tag)
        ['Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel',
            'Обкладинка: прямокутний трикутник із квадратами на сторонах, парабола кидка, конус і куля'],
        // abstandos9
        ['\\overline{PQ} = \\sqrt{\\Delta x^2', 'PQ = \\sqrt{\\Delta x^2'],
        ['Die Strecke ist die Hypotenuse eines rechtwinkligen Dreiecks, die Katheten laufen parallel zu den Achsen.',
            'Відрізок — це гіпотенуза прямокутного трикутника, катети паралельні осям.'],
        // umkehros9
        ['$ und $c^2 = ', '$ і $c^2 = '],
        ['Gleich: Nach der Umkehrung des Satzes von Pythagoras hat das Dreieck bei $C$ einen rechten Winkel.',
            'Дорівнює: за теоремою, оберненою до теореми Піфагора, кут трикутника при вершині $C$ прямий.'],
        ['Ganze Zahlen mit $a^2 + b^2 = c^2$ heißen pythagoreische Zahlentripel.', 'Натуральні числа, для яких $a^2 + b^2 = c^2$, називають піфагоровими трійками.'],
        // rwdreieckos9
        ['Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.',
            'Протилежний катет кута $\\alpha$ — $a$, прилеглий — $b$, гіпотенуза — $c$. Калькулятор налаштовано на градуси (DEG).'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book uk-5 mathe9-uk:
        // umkehros9: the triangle's label and the angle at C
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, 'Трикутник зі сторонами $1, $2 і $3'],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$([^$]*)\$\./,
            (m, k, w) => 'Не дорівнює: кут при вершині $C$ ' + (k === 'kleiner' ? 'менший' : 'більший') + ' за $90^\\circ$, а саме приблизно $' + w + '$.'],
    ]
});
