/* js/buch-tr/finanz.js — Turkish for the widgets of js/buch-finanz.js.
 * Loaded by the Turkish editions right after js/buch-finanz.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr1-prep (13.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('finanz', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs finanz/*)
        // book tr-6 mathefos11-tr:
        // zins (the letters K and p as on the pages)
        'Startkapital $K_0$ in €': 'Başlangıç sermayesi $K_0$ (€)', 'Zinssatz $p$': 'Faiz oranı $p$', 'Laufzeit $n$': 'Vade $n$',
        'Jahre': 'Yıl', 'Kapital in €': 'Sermaye (€)', 'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': 'Yıldan yıla sermaye: bileşik faiz ve basit faiz',
        'mit Zinseszins &nbsp;': 'bileşik faizle &nbsp;', 'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': 'basit faiz (faize faiz işlemez)',
        'doppeltes Startkapital': 'iki katı başlangıç sermayesi',
        // tilgung: Annuität = annüite (eşit taksit), Ratentilgung = eşit anaparalı geri ödeme, Tilgung = anapara ödemesi, Rate = taksit
        'Annuitätendarlehen': 'Annüite kredisi', 'Ratentilgung': 'Eşit anaparalı ödeme', 'Sparplan': 'Birikim planı',
        'Kredit $S_0$ in €': 'Kredi $S_0$ (€)', 'Sparrate je Jahr $R$ in €': 'Yıllık birikim $R$ (€)',
        'Zahlungen Jahr für Jahr als gestapelte Säulen': 'Yığılmış sütunlar olarak yıldan yıla ödemeler',
        'Kapital am Anfang': 'Yıl başı sermaye', 'Zinsen': 'Faiz', 'Einzahlung': 'Yatırılan', 'Kapital am Ende': 'Yıl sonu sermaye',
        'Restschuld am Anfang': 'Yıl başı kalan borç', 'Tilgung': 'Anapara ödemesi', 'Rate': 'Taksit', 'Restschuld am Ende': 'Yıl sonu kalan borç',
        'eingezahlt &nbsp;': 'yatırılan &nbsp;', 'Zinsen (Kapital am Jahresende)': 'faiz (yıl sonundaki sermaye)', 'Zinsen &nbsp;': 'faiz &nbsp;',
        'Tilgung (zusammen: die Rate)': 'anapara ödemesi (birlikte: taksit)',
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs finanz/*)
        // book tr-6 mathefos11-tr:
        // zins
        ['Zinseszins: $', 'Bileşik faiz: $'], ['Einfache Verzinsung: $', 'Basit faiz: $'],
        ['$ € · Zinseszins bringt <b>', '$ € · bileşik faiz <b>'], ['</b> mehr', '</b> fazla getirir'],
        ['Verdopplung nach $n = ', 'İki katına çıkma: $n = '], ['$ Jahren (Faustregel $', '$ yıl sonra (pratik kural $'],
        // tilgung
        ['Endkapital: $', 'Vade sonu sermaye: $'], ['Eingezahlt: ', 'Yatırılan: '], [' · Zinsen: <b>', ' · faiz: <b>'],
        ['</b> (Einzahlung jeweils am Jahresende)', '</b> (ödemeler hep yıl sonunda)'],
        ['Annuität (jedes Jahr gleich): $', 'Annüite (her yıl aynı): $'],
        ['Die Zinsen werden jedes Jahr kleiner, die Tilgung wächst. Zinsen insgesamt: <b>', 'Faiz her yıl azalır, anapara ödemesi artar. Toplam faiz: <b>'],
        ['Tilgung (jedes Jahr gleich): $', 'Anapara ödemesi (her yıl aynı): $'], [' · erste Rate ', ' · ilk taksit '], [', letzte Rate ', ', son taksit '],
        ['Die Rate sinkt, weil die Restschuld und damit die Zinsen sinken. Zinsen insgesamt: <b>', 'Taksit azalır, çünkü kalan borç ve dolayısıyla faiz azalır. Toplam faiz: <b>'],
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // the thousands in the formulas with the Turkish dot, as in the pages: 5\,000 → 5.000 (only a digit, \, and exactly three digits)
        [/(\d)\\,(?=\d{3}(?!\d))/g, '$1.'],
        // book tr-6 mathefos11-tr:
        // slider values: "20 J." → "20 yıl"
        [/^(\d+) J\.$/, '$1 yıl'],
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
    ]
});
