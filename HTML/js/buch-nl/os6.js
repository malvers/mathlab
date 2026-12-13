/* js/buch-nl/os6.js — Dutch for the widgets of js/buch-os6.js.
 * Loaded by the Dutch editions right after js/buch-os6.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl4-prep (13.12.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('os6', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os6/*)
        // the helpers of the module (the pieces of the tangram, the start shapes of wuerfelbauos6), reported for every page that loads it;
        // the same Dutch as mathe6-nl (nl-15) writes for them
        'Quadrat': 'Vierkant', 'Parallelogramm': 'Parallellogram', 'Treppe': 'Trap', 'Turm': 'Toren', 'Mauer': 'Muur', 'Selbst bauen': 'Zelf bouwen',
        // book nl-14 mathe5-nl:
        // wuerfelbauos6 (lb3-2): exactly the Dutch of mathe6-nl (nl-15), identical copies for the merge
        'vorne': 'voor', 'Körper aus Würfeln im Schrägbild': 'Ruimtefiguur van kubussen in scheve projectie',
        'Bauplan: Draufsicht mit den Höhen': 'Bouwplan: bovenaanzicht met de hoogtes', 'Bauplan': 'Bouwplan',
        'von vorn': 'van voren', 'von rechts': 'van rechts',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'Tik in het bouwplan op een vakje: het getal zegt hoeveel kubussen daar op elkaar staan (tot 3, daarna weer 0). Ribbe 1 cm.',
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os6/*)
        // the pieces of the tangram
        ['großes Dreieck', 'grote driehoek'], ['mittleres Dreieck', 'middelgrote driehoek'], ['kleines Dreieck', 'kleine driehoek'],
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-14 mathe5-nl:
        // wuerfelbauos6: "<b>7</b> Würfel · Volumen $7 cm³$ · Oberfläche $30 cm²$" (the rules of mathe6-nl, nl-15, identical copies)
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, (m, n) => '<b>' + n + '</b> ' + (n === '1' ? 'kubus' : 'kubussen') + ' · inhoud $'], [/\$ · Oberfläche \$/g, '$$ · oppervlakte $$'],
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
    ]
});
