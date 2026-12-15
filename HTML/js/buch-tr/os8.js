/* js/buch-tr/os8.js — Turkish for the widgets of js/buch-os8.js.
 * Loaded by the Turkish editions right after js/buch-os8.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os8', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os8/*)
        // the materials of zylinderos8 (RHO; the same Turkish as gy7.js and os7.js, so a page without them has them too), the three
        // examples of tarifos8 (TARIFE: Handy = telefon, Carsharing = araç paylaşımı) and of zaehlenos8 (ZAEHL: Zahlenschloss = şifreli kilit)
        'Holz': 'Ahşap', 'Aluminium': 'Alüminyum', 'Stahl': 'Çelik',
        'Handy': 'Telefon', 'Minuten': 'dakika', '€ pro Minute': 'dakika başına €', 'Strom': 'Elektrik', 'kWh im Jahr': 'yıllık kWh',
        '€ pro kWh': 'kWh başına €', 'Carsharing': 'Araç paylaşımı', 'Kilometer': 'kilometre', '€ pro km': 'km başına €',
        'Zahlenschloss': 'Şifreli kilit', '1. Ring': '1. halka', '2. Ring': '2. halka', '3. Ring': '3. halka', 'Kombinationen': 'kombinasyon',
        'Menü': 'Menü', 'Vorspeise': 'Başlangıç', 'Hauptgericht': 'Ana yemek', 'Nachtisch': 'Tatlı', 'Menüs': 'menü',
        'Outfit': 'Kıyafet', 'T-Shirt': 'Tişört', 'Hose': 'Pantolon', 'Schuhe': 'Ayakkabı', 'Outfits': 'kıyafet',
        // book tr-17 mathe8-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os8/*)
        // book tr-17 mathe8-tr:
        // titelbildos8 (a phrase: the label sits inside the svg tag)
        ['Titelbild: zwei sich schneidende Geraden, ein Kreiszylinder im Schrägbild, eine zentrische Streckung, ein Baumdiagramm und ein Kettenblatt',
            'Kapak resmi: kesişen iki doğru, eğik görünümde bir dik dairesel silindir, bir homoteti, bir ağaç diyagramı ve bir aynakol dişlisi'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-17 mathe8-tr:
    ]
});
