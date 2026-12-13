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
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // tangramos6 (os6 nl0 belongs to mathe5-nl; what OS 7 needs stands here)
        'großes Dreieck': 'Grote driehoek', 'mittleres Dreieck': 'Middelgrote driehoek', 'kleines Dreieck': 'Kleine driehoek',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // tangramos6
        ['Genauso groß: ', 'Even groot: '], [' (hell markiert).', ' (licht gemarkeerd).'],
        ['Tangram: sieben Teile in einem Quadrat', 'Tangram: zeven stukken in een vierkant'], ['Anteil am Quadrat: $', 'Deel van het vierkant: $'],
        ['Ist das Quadrat 4 cm × 4 cm groß, hat das Teil $', 'Is het vierkant 4 cm × 4 cm, dan heeft het stuk $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'Tik op een stuk. Alle zeven samen vormen het hele vierkant: $'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // tangramos6: the list of the pieces of the same size, tied to its sentence
        [/Genauso groß: ([^<]*?) \(hell markiert\)\./g, (m, l) => 'Even groot: ' + l.replace(/großes Dreieck/g, 'grote driehoek').replace(/mittleres Dreieck/g, 'middelgrote driehoek')
            .replace(/kleines Dreieck/g, 'kleine driehoek').replace(/Quadrat/g, 'vierkant').replace(/Parallelogramm/g, 'parallellogram') + ' (licht gemarkeerd).'],
    ]
});
