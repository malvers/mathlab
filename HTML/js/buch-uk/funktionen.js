/* js/buch-uk/funktionen.js — Ukrainian for the widgets of js/buch-funktionen.js.
 * Loaded by the Ukrainian editions right after js/buch-funktionen.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/funktionen.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('funktionen', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs funktionen/*)
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // wurf (senkrechter Wurf = кидок вертикально вгору)
        'Abwurfhöhe $h_0$': 'Висота кидка $h_0$', 'Abwurfgeschwindigkeit $v_0$': 'Початкова швидкість $v_0$',
        't in s': 't, с', 'h in m': 'h, м', 'Höhe beim senkrechten Wurf': 'Висота під час кидка вертикально вгору',
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-12 mathegy10-uk:
        // book uk-13 mathe11-uk:
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs funktionen/*)
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-12 mathegy10-uk:
        // book uk-13 mathe11-uk:
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs funktionen/*)
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // wurf: the sentence under the graph with the seconds in Cyrillic (the unit rule of geometrie may already have written м),
        // and the speed of the slider
        [/Höchster Punkt nach \$t_S = \\tfrac\{v_0\}\{g\} \\approx ([^$]*)\\,\\text\{s\}\$ in \$([^$]*)\\,\\text\{[mм]\}\$ Höhe\. Aufprall nach \$([^$]*)\\,\\text\{s\}\$\./,
            (m, t, h, tl) => 'Найвища точка через $t_S = \\tfrac{v_0}{g} \\approx ' + t + '\\,\\text{с}$ на висоті $' + h + '\\,\\text{м}$. Падіння на землю через $' + tl + '\\,\\text{с}$.'],
        [/(\d) m\/s(?![A-Za-z])/g, '$1 м/с'],
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-12 mathegy10-uk:
        // book uk-13 mathe11-uk:
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
