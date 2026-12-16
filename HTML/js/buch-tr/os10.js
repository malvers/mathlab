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
        // stumpfos10 (lb4-2): kesik koni / kesik piramit (gy7), alt / üst yarıçap and ayrıt; 'Körper' and 'Höhe $h$' are in geometrie,
        // 'Material' repeats os8 letter for letter (os8 is not loaded on lb4-2)
        'Kegelstumpf': 'Kesik koni', 'Pyramidenstumpf': 'Kesik piramit', 'Material': 'Malzeme',
        'Radius unten $R$': 'Alt yarıçap $R$', 'Radius oben $r$': 'Üst yarıçap $r$', 'Kante unten $a_1$': 'Alt ayrıt $a_1$', 'Kante oben $a_2$': 'Üst ayrıt $a_2$',
        'Kegelstumpf im Achsenschnitt und als Körper': 'Kesik koni: eksen kesiti ve cisim',
        'Pyramidenstumpf im Achsenschnitt und als Körper': 'Kesik piramit: eksen kesiti ve cisim',
        // lohnos10 (lb4-1): the German payslip, Lohnsteuer = gelir vergisi, Sozialabgaben = sosyal sigorta primleri, Arbeitgeberanteil = işveren payı
        'Bruttolohn im Monat': 'Aylık brüt ücret', 'Lohnsteuer (angenommen)': 'Gelir vergisi (varsayılan)',
        'Bruttolohn aufgeteilt in Netto, Lohnsteuer und Sozialabgaben, rechts der gestrichelten Linie der Anteil des Arbeitgebers':
            'Net ücret, gelir vergisi ve sosyal sigorta primlerine bölünmüş brüt ücret; kesikli çizginin sağında işveren payı',
        'Posten': 'Kalem', 'Prozentsatz': 'Oran', 'Betrag im Monat': 'Aylık tutar', 'Lohnsteuer': 'Gelir vergisi', 'Nettolohn': 'Net ücret',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os10/*)
        // book tr-19 mathe10-tr:
        // titelbildos10 (the start page; a phrase, because the label sits inside the svg string)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            'Kapak: α, β ve γ açılarıyla bir üçgen, bir sinüs eğrisi, bir üstel eğri, bir kesik koni ve bir zar'],
        // stumpfos10: the volume as a difference, the slant height (ana doğru s) and the lateral area A_y (M → A_y), material and mass
        ['Als Differenz: ', 'Fark olarak: '], ['ganzer Kegel', 'bütün koni'], ['ganze Pyramide', 'bütün piramit'], [' (Höhe $', ' (yükseklik $'],
        [' minus abgeschnittene Spitze ', ' eksi kesilen tepe '], ['Mantellinie $s = ', 'Ana doğru $s = '],
        ['$ cm, Mantel $M = \\pi s (R + r)', '$ cm, yanal alan $A_y = \\pi s (R + r)'],
        ['Oben und unten gleich groß: das ist ein Zylinder', 'Alt ve üst yüz eşit büyüklükte: bu bir silindir'],
        ['Oben und unten gleich groß: das ist ein Quader mit quadratischer Grundfläche', 'Alt ve üst yüz eşit büyüklükte: bu, tabanı kare olan bir dikdörtgenler prizması'],
        ['Holz (', 'Ahşap ('], ['Stahl (', 'Çelik ('], ['): Masse ', '): kütle '],
        // the same sentences as the source pieces check.mjs sees (at run time the whole sentences and labels above match first)
        [' im Achsenschnitt und als Körper', ': eksen kesiti ve cisim'],
        ['Oben und unten gleich groß: das ist ein ', 'Alt ve üst yüz eşit büyüklükte: bu bir '], ['Zylinder', 'silindir'],
        ['Quader mit quadratischer Grundfläche', 'tabanı kare olan dikdörtgenler prizması'],
        // lohnos10: the legend and the summary; the share of the deductions without a suffix after the percent ("brüt ücrete oranı %20,5")
        ['Netto', 'Net ücret'], ['Lohnsteuer', 'Gelir vergisi'], ['Sozialabgaben', 'Sosyal sigorta primleri'], ['Arbeitgeberanteil', 'İşveren payı'],
        ['gestrichelt: Ende des Bruttolohns ', 'kesikli çizgi: brüt ücretin sonu '],
        ['Alle Sätze sind angenommen und vereinfacht. Abzüge zusammen ', 'Bütün oranlar varsayılmış ve basitleştirilmiştir. Kesintilerin toplamı '],
        [' €, das sind ', ' €, brüt ücrete oranı '], [' % des Bruttolohns. ', ' %. '],
        ['Der Betrieb zahlt die Sozialabgaben noch einmal als Arbeitgeberanteil: Die Stelle kostet ihn ',
            'İşletme sosyal sigorta primlerini işveren payı olarak bir kez daha öder: Bu iş yerinin işletmeye aylık maliyeti '],
        [' € im Monat.', ' €.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-19 mathe10-tr:
        // stumpfos10: the half edges of the pyramid in the axial section with the division sign of the ortaokul ("a₁ ÷ 2")
        [/>a([₁₂]) : 2</g, '>a$1 ÷ 2<'],
    ]
});
