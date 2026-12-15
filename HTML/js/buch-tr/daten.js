/* js/buch-tr/daten.js — Turkish for the widgets of js/buch-daten.js.
 * Loaded by the Turkish editions right after js/buch-daten.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('daten', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book tr-11 mathegy7-tr:
        // achsentrick (also on the GY 9 pages; Säulendiagramm = sütun grafiği)
        'Abgeschnittene Achse': 'Kesik eksen', 'Bild statt Balken': 'Sütun yerine resim', 'Achse beginnt bei': 'Eksenin başlangıcı', 'Trick': 'Hile',
        'Säulendiagramm Mitglieder eines Sportvereins': 'Sütun grafiği: bir spor kulübünün üyeleri',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
            'Eksen sıfırdan başlamıyor. Sütunlarda bu her zaman yanıltır, çünkü göz sütunların yüksekliklerini karşılaştırır. Çizgi grafiklerinde eksenin daha geç başlaması olağandır, ama o zaman belirgin bir kırık işaretiyle.',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': 'Eksen sıfırdan başlıyor: Yükseklikler dürüstçe karşılaştırılabilir.',
        '2020: 100 Mio. €': '2020: 100 milyon €', '2025: 200 Mio. €': '2025: 200 milyon €',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': 'İki para simgesi, ikincisi iki kat yüksek ve iki kat geniş',
        'Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.':
            'Ciro <b>iki katına çıktı</b>. Sağdaki resim iki kat yüksek, ama aynı zamanda iki kat geniş.',
        'Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.':
            'Göz alanları karşılaştırır: $2 \\cdot 2 = 4$, resim <b>dört kat</b> büyük görünür. Cisim olarak çizilirse $2^3 = 8$ kat bile.',
        // book tr-13 mathegy9-tr:
        // book tr-16 mathe7-tr:
        // book tr-18 mathe9-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book tr-11 mathegy7-tr:
        // achsentrick
        ['Tatsächlich: $', 'Gerçekte: $'],
        // book tr-13 mathegy9-tr:
        // book tr-16 mathe7-tr:
        // book tr-18 mathe9-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-11 mathegy7-tr:
        // achsentrick: "Mitglieder eines Sportvereins. Die letzte Säule <b>wirkt</b> 3,7-mal so hoch wie die erste.", "also ein Plus von 6,1 %"
        // (no case suffix after the percent: "yani artış: %6,1")
        [/Mitglieder eines Sportvereins\. Die letzte Säule <b>wirkt<\/b> ([\d,]+)-mal so hoch wie die erste\./g,
            'Bir spor kulübünün üyeleri. Son sütun ilkinden $1 kat yüksek <b>görünüyor</b>.'],
        [/\$, also ein Plus von ([\d,]+) %\./g, '$$, yani artış: $1 %.'],
        // book tr-13 mathegy9-tr:
        // book tr-16 mathe7-tr:
        // book tr-18 mathe9-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
