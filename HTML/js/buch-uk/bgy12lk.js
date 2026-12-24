/* js/buch-uk/bgy12lk.js — Ukrainian for the widgets of js/buch-bgy12lk.js.
 * Loaded by the Ukrainian editions right after js/buch-bgy12lk.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/bgy12lk.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('bgy12lk', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book uk-16 mathe12lk-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book uk-16 mathe12lk-uk:
        // titelbildbgy12lk: the cover of the start page (an SVG aria-label matches only as a phrase)
        ['Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt',
            'Обкладинка: функція розподілу у вигляді сходинок над стовпчиками, крива з дотичною, яка замінює її біля точки дотику, і трикутна піраміда з її центром мас'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book uk-16 mathe12lk-uk:
    ]
});
