/* js/buch-uk/numerik.js — Ukrainian for the widgets of js/buch-numerik.js.
 * Loaded by the Ukrainian editions right after js/buch-numerik.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/numerik.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('numerik', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs numerik/*)
        // book uk-13 mathe11-uk:
        // flaeche (wb3; the same words as gy12.js, which this book does not load), mc-flaeche (the buttons "+1 000 Punkte")
        'Rechtecke links': 'Ліві прямокутники', 'Rechtecke Mitte': 'Середні прямокутники', 'Trapeze': 'Трапеції', 'Verfahren': 'Спосіб',
        'Anzahl der Streifen $n$': 'Кількість смуг $n$', '+100 Punkte': '+100 точок', '+1 000 Punkte': '+1000 точок', '+10 000 Punkte': '+10 000 точок',
        // book uk-15 mathe13-uk:
        // flaeche (lb3-4): the method buttons and the slider, word for word as uk-21 has them in gy12.js (BGY 13 does not load gy12.js)
        'Rechtecke links': 'Ліві прямокутники', 'Rechtecke Mitte': 'Середні прямокутники', 'Trapeze': 'Трапеції', 'Verfahren': 'Спосіб',
        'Anzahl der Streifen $n$': 'Кількість смуг $n$',
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // bisektion (wb2): Bisektion = метод бісекції (поділу навпіл), Startintervall = початковий проміжок
        'Bisektionsverfahren': 'Метод бісекції', 'Intervall halbieren': 'Поділити проміжок навпіл', '5 Schritte': '5 кроків',
        'Schritt': 'Крок', 'Mitte $m$': 'Середина $m$', 'Breite': 'Ширина',
        // book uk-21 mathegy12-uk:
        // flaeche (wb5): Rechteck- / Trapezverfahren = метод прямокутників / трапецій, Streifen = смуга
        'x² auf [0; 2]': 'x² на [0; 2]', '√x auf [0; 4]': '√x на [0; 4]', 'sin x auf [0; π]': 'sin x на [0; π]',
        'Flächeninhalt mit Streifen angenähert': 'Площа, наближена смугами',
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs numerik/*)
        // book uk-13 mathe11-uk:
        // mc-flaeche (the aria-label of the plot only matches as a phrase; the area is S as in the chapter text)
        ['Zufallspunkte im Rechteck, Treffer unter der Parabel', 'Випадкові точки в прямокутнику, влучання під параболою'],
        ['Wirf Zufallspunkte in das Rechteck $0 \\leq x \\leq 2$, $0 \\leq y \\leq 4$. Der Anteil der Treffer unter $y = x^2$ schätzt den Anteil der Fläche.',
            'Кидай випадкові точки в прямокутник $0 \\leq x \\leq 2$, $0 \\leq y \\leq 4$. Частка влучань під $y = x^2$ оцінює частку площі.'],
        ['$ · genau: $', '$ · точно: $'],
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // bisektion (wb2)
        ['$ · Startintervall $', '$ · початковий проміжок $'], ['$ mit $f(', '$, де $f('], ['$ und $f(', '$ і $f('],
        // book uk-21 mathegy12-uk:
        // flaeche (wb5)
        ['$ · genauer Wert $', '$ · точне значення $'], ['$ · Fehler $', '$ · похибка $'],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs numerik/*)
        // book uk-13 mathe11-uk:
        // mc-flaeche: "Von $100$ Punkten liegen $34$ unter der Parabel. Rechteck: … Schätzwert: $A \approx" → «Під параболою: 34 із 100 точок …»
        [/Von \$(\d+)\$ Punkten liegen \$(\d+)\$ unter der Parabel\. Rechteck: \$2 \\cdot 4 = 8\$\. Schätzwert: \$A \\approx /g,
            (m, t, h) => 'Під параболою: $' + h + '$ із $' + t + '$ ' + BuchUK.plural(+t, 'точки', 'точок', 'точок') + '. Прямокутник: $2 \\cdot 4 = 8$. Оцінка: $S \\approx '],
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // flaeche (wb5): the whole start of the sentence, the area S (German A)
        [/(?:Näherung mit|Наближення при) \$n = (\d+)\$: \$A \\approx /g, 'Наближення при $n = $1$: $S \\approx '],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
    ]
});
