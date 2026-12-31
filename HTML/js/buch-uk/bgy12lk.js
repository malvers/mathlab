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
        // verteilungsfunktion (lb1-2): Verteilungsfunktion = функція розподілу, Wahrscheinlichkeitsfunktion = функція ймовірностей,
        // Treppenfunktion = східчаста функція; 'Würfel' on the seg button is a rule (gy7 has the word 'Куб' for the solid)
        'Gesuchte Wahrscheinlichkeit': 'Шукана ймовірність',
        'Wahrscheinlichkeitsfunktion als Stabdiagramm': 'Функція ймовірностей у вигляді стовпчастої діаграми',
        'Verteilungsfunktion als Treppenfunktion': 'Функція розподілу у вигляді сходинок',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book uk-16 mathe12lk-uk:
        // titelbildbgy12lk: the cover of the start page (an SVG aria-label matches only as a phrase)
        ['Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt',
            'Обкладинка: функція розподілу у вигляді сходинок над стовпчиками, крива з дотичною, яка замінює її біля точки дотику, і трикутна піраміда з її центром мас'],
        // verteilungsfunktion: "$X$ = <x>. Oben die …, unten die …"
        ['Anzahl Wappen bei drei Münzwürfen', 'кількість гербів при трьох підкиданнях монети'], ['Augenzahl eines Würfels', 'кількість очок на кубику'],
        ['Gewinn in € (Auszahlung minus 2 € Einsatz)', 'виграш у € (виплата мінус ставка 2 €)'],
        ['. Oben die Wahrscheinlichkeitsfunktion', '. Угорі — функція ймовірностей'], [', unten die Verteilungsfunktion', ', унизу — функція розподілу'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book uk-16 mathe12lk-uk:
        // verteilungsfunktion: the die on its seg button (as stochastik.js does for zufallsgroesse)
        [/(data-v="wuerfel">)Würfel(?=<)/g, '$1Кубик'],
        // verteilungsfunktion: "$X$ = кількість …" → "$X$ — кількість …" (the Ukrainian dash of a definition), before or after the phrases
        [/^\$X\$ = (?=кількість гербів при|кількість очок на кубику|виграш у € \(|Anzahl Wappen bei drei|Augenzahl eines Würfels|Gewinn in € \()/, '$X$ — '],
    ]
});
