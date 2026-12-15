/* js/buch-tr/gy8.js — Turkish for the widgets of js/buch-gy8.js.
 * Loaded by the Turkish editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr3-prep (15.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('gy8', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book tr-12 mathegy8-tr:
        // titelbildgy8
        'Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm':
            'Kapak resmi: bir merkezden büyütülen bir üçgen, a², iki kez ab ve b² parçalarından bir kare, kesişim noktalarıyla iki doğru ve bir ağaç diyagramı',
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book tr-12 mathegy8-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-12 mathegy8-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    ]
});
