/* js/buch-uk/gleichungen.js — Ukrainian for the widgets of js/buch-gleichungen.js.
 * Loaded by the Ukrainian editions right after js/buch-gleichungen.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gleichungen.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gleichungen', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-13 mathe11-uk:
        // book uk-18 mathefos11-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-13 mathe11-uk:
        // book uk-18 mathefos11-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-13 mathe11-uk:
        // book uk-18 mathefos11-uk:
    ]
});
