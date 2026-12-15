/* js/buch-tr/os6.js — Turkish for the widgets of js/buch-os6.js.
 * Loaded by the Turkish editions right after js/buch-os6.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os6', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // tangramos6 (os6 tr0 belongs to mathe5-tr; what OS 7 needs stands here): the pieces (TANS, lower case as in German;
        // "Quadrat", "Parallelogramm" are words of gy6.js)
        'großes Dreieck': 'büyük üçgen', 'mittleres Dreieck': 'orta üçgen', 'kleines Dreieck': 'küçük üçgen',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // tangramos6 (the list of the pieces of the same size is a rule below)
        ['Tangram: sieben Teile in einem Quadrat', 'Tangram: bir karenin içinde yedi parça'], ['Anteil am Quadrat: $', 'Karedeki payı: $'],
        ['Ist das Quadrat 4 cm × 4 cm groß, hat das Teil $', 'Kare 4 cm × 4 cm ise parçanın alanı: $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'Bir parçaya dokun. Yedi parçanın hepsi birlikte karenin tamamını oluşturur: $'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // tangramos6: the pieces of the same size, tied to their sentence
        [/Genauso groß: ([^<]*) \(hell markiert\)\./g, (m, l) => 'Aynı büyüklükte: ' + l.split(', ').map(n => ({ 'großes Dreieck': 'büyük üçgen',
            'mittleres Dreieck': 'orta üçgen', 'kleines Dreieck': 'küçük üçgen', 'Quadrat': 'kare', 'Parallelogramm': 'paralelkenar' })[n] || n).join(', ') +
            ' (açık renkle işaretli).'],
    ]
});
