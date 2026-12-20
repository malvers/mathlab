/* js/buch-uk/os10.js — Ukrainian for the widgets of js/buch-os10.js.
 * Loaded by the Ukrainian editions right after js/buch-os10.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os10.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os10', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os10/*)
        // the materials of stumpfos10 (Holz = Дерево, Stahl = Сталь as os7 / os8) and the four social insurances of lohnos10 (the German
        // payslip, explained on lb4-1 of mathe10-uk)
        'Holz': 'Дерево', 'Beton': 'Бетон', 'Stahl': 'Сталь',
        'Rentenversicherung': 'Пенсійне страхування', 'Krankenversicherung': 'Медичне страхування', 'Pflegeversicherung': 'Страхування на випадок догляду',
        'Arbeitslosen\u00adversicherung': 'Страхування на випадок безробіття',
        // book uk-6 mathe10-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os10/*)
        // book uk-6 mathe10-uk:
        // titelbildos10 (the start page; a phrase, because the label sits inside the svg string)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            'Обкладинка: трикутник із кутами α, β і γ, синусоїда, графік показникової функції, зрізаний конус і гральний кубик'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os10/*)
        // book uk-6 mathe10-uk:
    ]
});
