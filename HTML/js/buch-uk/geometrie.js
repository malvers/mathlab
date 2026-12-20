/* js/buch-uk/geometrie.js — Ukrainian for the widgets of js/buch-geometrie.js.
 * Loaded by the Ukrainian editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/geometrie.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('geometrie', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // vieleck (Archimedes: вписаний і описаний многокутник)
        'Ecken verdoppeln': 'Подвоїти кількість вершин', 'Zurück auf 6': 'Знову 6', 'Anzahl der Ecken $n$': 'Кількість вершин $n$',
        'Kreis mit einbeschriebenem und umbeschriebenem Vieleck': 'Коло із вписаним і описаним многокутниками', 'innen': 'усередині', 'außen': 'зовні',
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-7 mathegy5-uk:
        // book uk-8 mathegy6-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // vieleck (the circumference C as the chapter text)
        ['Kreis mit $r = 1$, also $u = 2\\pi$. Umfang durch $2$:', 'Коло з $r = 1$, тобто $C = 2\\pi$. Половина периметра:'],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-7 mathegy5-uk:
        // book uk-8 mathegy6-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // vieleck: "Also $3{,}10583 < \pi < 3{,}21539$, Abstand $0{,}10956$."
        [/Also \$([^$]*)\$, Abstand \$([^$]*)\$\./g, 'Отже, $$$1$$, різниця $$$2$$.'],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-7 mathegy5-uk:
        // book uk-8 mathegy6-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
