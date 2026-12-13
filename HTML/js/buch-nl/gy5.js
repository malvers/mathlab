/* js/buch-nl/gy5.js — Dutch for the widgets of js/buch-gy5.js.
 * Loaded by the Dutch editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('gy5', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
        // titelbildgy5 (the cover of GY 5)
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            'Omslag: een balk van eenheidskubusjes, een cirkel met drie achtste, een hoek met een gradenboog, een gespiegelde vlieger, een getallenlijn en Maya-cijfers',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
    ]
});
