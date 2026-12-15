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
        // histogramm (lb4): Klasse = grup, Klassenbreite = grup genişliği, absolute / relative Häufigkeit = mutlak / göreli sıklık
        'absolute Häufigkeit': 'mutlak sıklık', 'relative Häufigkeit': 'göreli sıklık', 'Häufigkeit': 'Sıklık', 'Klassenbreite': 'Grup genişliği',
        'Erste Klasse ab': 'İlk grup başlangıcı', 'Körpergröße in cm': 'Boy (cm)',
        // mittelwerte (lb4): Modalwert = tepe değer, Median = ortanca, Mittelwert = ortalama, Ausreißer = aykırı değer
        'Ausreißer dazu (75 min)': 'Aykırı değer ekle (75 min)', 'Ausreißer weg': 'Aykırı değeri çıkar', 'Zurücksetzen': 'Sıfırla',
        'Fahrzeit in min': 'Yolculuk süresi (min)', 'Median': 'Ortanca', 'Mittelwert': 'Ortalama', 'Modalwert': 'Tepe değer',
        // streuung (lb4): Spannweite = açıklık, Varianz = varyans
        'Streuung von B': 'B\'nin yayılımı', 'Stadt am Meer': 'Deniz kıyısındaki şehir', 'Stadt im Binnenland': 'İç bölgedeki şehir',
        'Monatsmittel in °C': 'Aylık ortalama (°C)', 'Spannweite': 'Açıklık', 'Varianz $s^2$': 'Varyans $s^2$',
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
        // histogramm, mittelwerte, streuung (lb4): the arias inside the svg tags and the sentences
        ['Histogramm der Körpergrößen', 'Boy ölçümlerinin histogramı'],
        ['Sehr schmale Klassen zeigen fast nur Einzelwerte, sehr breite verwischen alles. Dazwischen erkennt man die Form der Verteilung.',
            'Çok dar gruplar neredeyse yalnızca tek tek değerleri gösterir, çok geniş gruplar her şeyi bulanıklaştırır. Arada dağılımın biçimi görülür.'],
        ['Punktdiagramm der Fahrzeiten mit Median und Mittelwert', 'Ortanca ve ortalamayla yolculuk sürelerinin nokta grafiği'],
        ['Geordnet ($n = ', 'Sıralı ($n = '], ['keiner (jeder Wert kommt nur einmal vor)', 'yok (her değer yalnızca bir kez geçiyor)'],
        ['Zieh die Punkte. Ein einzelner weiter Weg verschiebt den Mittelwert deutlich, den Median kaum.',
            'Noktaları sürükle. Tek bir uzun yol ortalamayı belirgin biçimde kaydırır, ortancayı neredeyse hiç.'],
        ['Zwei Datenreihen mit gleichem Mittelwert und unterschiedlicher Streuung', 'Ortalaması aynı, yayılımı farklı iki veri dizisi'],
        ['STADT AM MEER', 'DENİZ KIYISINDAKİ ŞEHİR'], ['STADT IM BINNENLAND', 'İÇ BÖLGEDEKİ ŞEHİR'],
        ['Gleiches Jahresmittel, ganz anderes Klima. Der helle Streifen reicht von $\\bar{x} - s$ bis $\\bar{x} + s$. Modellwerte, keine Messdaten.',
            'Yıllık ortalama aynı, iklim bambaşka. Açık renkli şerit $\\bar{x} - s$ ile $\\bar{x} + s$ arasında uzanır. Model değerleri, ölçüm verisi değil.'],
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
        // histogramm (lb4): "6 Klassen der Breite 5 cm · häufigste Klasse $[165;\,170)$ mit 9 von 40 Werten (22,5 %)" in Turkish word order, and the
        // percent in the bars ("23%" → "%23", tied to the bar labels d-num)
        [/(\d+) Klassen der Breite (\d+) cm · häufigste Klasse (\$\[[^$]*\)\$) mit (\d+) von (\d+) Werten \(([\d,]+) %\)/g,
            (m, k, w, c, h, n, p) => k + ' grup, genişlik ' + w + ' cm · en sık grup ' + c.replace(';\\,', ', ') + ': ' + n + ' değerden ' + h + ' tane (%' + p + ')'],
        [/(class="d-num" style="fill:#fff">)(\d+)%</g, '$1%$2<'],
        // mittelwerte: two modal values "15 und 20 min"
        [/(<span class="g-phi">Modalwert<\/span> \d+(?: und \d+)+) min/g, m => m.replace(/ und /g, ' ve ')],
        // book tr-16 mathe7-tr:
        // book tr-18 mathe9-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
