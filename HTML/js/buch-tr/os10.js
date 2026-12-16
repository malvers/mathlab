/* js/buch-tr/os10.js — Turkish for the widgets of js/buch-os10.js.
 * Loaded by the Turkish editions right after js/buch-os10.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os10', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os10/*)
        // the materials of stumpfos10 (Holz = Ahşap, Stahl = Çelik as os7 / os8) and the four social insurances of lohnos10 (the German
        // payslip, said on lb4-1 of mathe10-tr)
        'Holz': 'Ahşap', 'Beton': 'Beton', 'Stahl': 'Çelik',
        'Rentenversicherung': 'Emeklilik sigortası', 'Krankenversicherung': 'Sağlık sigortası', 'Pflegeversicherung': 'Bakım sigortası',
        'Arbeitslosen\u00adversicherung': 'İşsizlik\u00adsigortası',
        // book tr-19 mathe10-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os10/*)
        // book tr-19 mathe10-tr:
        // titelbildos10 (the start page; a phrase, because the label sits inside the svg string)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            'Kapak: α, β ve γ açılarıyla bir üçgen, bir sinüs eğrisi, bir üstel eğri, bir kesik koni ve bir zar'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-19 mathe10-tr:
    ]
});
