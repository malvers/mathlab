/* js/buch-nl/os10.js — Dutch for the widgets of js/buch-os10.js.
 * Loaded by the Dutch editions right after js/buch-os10.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('os10', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os10/*)
        // the materials of stumpfos10 and the four social insurances of lohnos10 (the German payslip, said on lb4-1)
        'Holz': 'Hout', 'Beton': 'Beton', 'Stahl': 'Staal',
        'Rentenversicherung': 'Pensioenverzekering', 'Krankenversicherung': 'Ziektekostenverzekering', 'Pflegeversicherung': 'Verzekering langdurige zorg',
        'Arbeitslosen\u00adversicherung': 'Werkloosheids\u00adverzekering',
        // book nl-19 mathe10-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os10/*)
        // book nl-19 mathe10-nl:
        // titelbildos10 (the die of chapter 3: dobbelsteen)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            'Omslag: een driehoek met de hoeken α, β en γ, een sinusgrafiek, een exponentiële grafiek, een afgeknotte kegel en een dobbelsteen'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-19 mathe10-nl:
    ]
});
