/* js/buch-uk/komplex.js — Ukrainian for the widgets of js/buch-komplex.js.
 * Loaded by the Ukrainian editions right after js/buch-komplex.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/komplex.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('komplex', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs komplex/*)
        // book uk-12 mathegy10-uk:
        // quadkomplex, zeiger (wb): Gaußsche Zahlenebene = комплексна площина, Betrag = модуль, Realteil / Imaginärteil = дійсна / уявна частина
        'Parabel y = x² + px + q': 'Парабола y = x² + px + q', 'Die beiden Lösungen in der Gaußschen Zahlenebene': 'Обидва розв’язки на комплексній площині',
        'Betrag und Argument': 'Модуль і аргумент', 'mal $\\mathrm{i}$': 'помножити на $\\mathrm{i}$', 'Quadrat $z^2$': 'Квадрат $z^2$', 'Ansicht': 'Вигляд',
        'Komplexe Zahl als Pfeil in der Gaußschen Zahlenebene': 'Комплексне число як стрілка на комплексній площині',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs komplex/*)
        // book uk-12 mathegy10-uk:
        // quadkomplex: the discriminant (German D = (p/2)² − q as in the chapter) and the three cases, Vieta
        ['$ · Diskriminante $D = ', '$ · дискримінант $D = '], ['$D > 0$: zwei reelle Lösungen $x_{1,2} = ', '$D > 0$: два дійсні розв’язки $x_{1,2} = '],
        ['$, die Parabel schneidet die $x$-Achse zweimal.', '$, парабола двічі перетинає вісь $x$.'], ['$D = 0$: genau eine Lösung $x = ', '$D = 0$: рівно один розв’язок $x = '],
        ['$, die Parabel berührt die $x$-Achse.', '$, парабола дотикається до осі $x$.'],
        ['$D < 0$: keine reelle Lösung, die Parabel bleibt über der $x$-Achse. In $\\mathbb{C}$: $z_{1,2} = ', '$D < 0$: дійсних розв’язків немає, парабола лежить вище від осі $x$. У $\\mathbb{C}$: $z_{1,2} = '],
        ['\\,\\mathrm{i}$, zwei <b>konjugiert komplexe</b> Zahlen, gespiegelt an der reellen Achse.', '\\,\\mathrm{i}$ — два <b>комплексно спряжені</b> числа, симетричні відносно дійсної осі.'],
        ['Vieta stimmt auch hier: $z_1 + z_2 = ', 'Теорема Вієта справджується й тут: $z_1 + z_2 = '], [' = -p$ und $z_1 \\cdot z_2 = ', ' = -p$ і $z_1 \\cdot z_2 = '],
        // zeiger: the three views
        ['$ · Realteil $', '$ · дійсна частина $'], ['$, Imaginärteil $', '$, уявна частина $'], ['Betrag $|z| = \\sqrt{', 'Модуль $|z| = \\sqrt{'],
        ['$ (Pythagoras) · Argument $\\varphi \\approx ', '$ (теорема Піфагора) · аргумент $\\varphi \\approx '], ['^\\circ$, der Winkel zur positiven reellen Achse', '^\\circ$ — кут із додатним напрямом дійсної осі'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird der Pfeil um $90^\\circ$ <b>gegen den Uhrzeigersinn gedreht</b>, der Betrag bleibt $',
            'Оскільки $\\mathrm{i}^2 = -1$, стрілка <b>повертається на $90^\\circ$ проти годинникової стрілки</b>, а модуль залишається $'],
        ['$. Viermal mal $\\mathrm{i}$ ergibt eine volle Drehung: $\\mathrm{i}^4 = 1$.', '$. Чотири множення на $\\mathrm{i}$ дають повний оберт: $\\mathrm{i}^4 = 1$.'],
        ['Der Betrag wird quadriert ($', 'Модуль підноситься до квадрата ($'], ['$), das Argument verdoppelt ($\\approx ', '$), аргумент подвоюється ($\\approx '],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs komplex/*)
        // book uk-12 mathegy10-uk:
    ]
});
