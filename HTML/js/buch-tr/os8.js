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
        // termwertos8 (Term = cebirsel ifade, Termwert = ifadenin değeri, gleichwertig = denk; the sentences with "Für $x = …$" are rules below)
        'Termpaar': 'İfade çifti', 'Einsetzen: $x$': 'Yerine koy: $x$',
        // flaecheos8 ('Term' as gy8, 'Darstellung' as gy7, 'Faktor $a$' as funktionen, 'Länge $b$' as gleichungen: modules this page does not load)
        'Term': 'İfade', 'Darstellung': 'Gösterim', 'mit Zahlen': 'sayılarla', 'mit x': 'x ile',
        'Faktor $a$': 'Çarpan $a$', 'Länge $b$': 'Uzunluk $b$', 'Länge $c$': 'Uzunluk $c$',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b plus c)': 'Yüksekliği a olan, iki parçaya bölünmüş dikdörtgen: a çarpı (b artı c)',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b minus c)': 'Yüksekliği a olan, iki parçaya bölünmüş dikdörtgen: a çarpı (b eksi c)',
        // linearos8 (Steigung = eğim m, y-Achsenabschnitt = y eksenini kestiği nokta n, as funktionen.js; the canvas label "m = 2" stays)
        'Steigung $m$': 'Eğim $m$', 'y-Achsenabschnitt $n$': '$y$ eksenini kestiği nokta $n$',
        'Graph einer proportionalen Funktion mit Steigungsdreieck': 'Eğim üçgeniyle doğru orantılı bir fonksiyonun grafiği',
        'Graph einer linearen Funktion mit Steigungsdreieck': 'Eğim üçgeniyle doğrusal bir fonksiyonun grafiği',
        'Der Graph ist eine Gerade durch den Ursprung $(0 \\mid 0)$.': 'Grafik, orijinden $(0, 0)$ geçen bir doğrudur.',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os8/*)
        // book tr-17 mathe8-tr:
        // titelbildos8 (a phrase: the label sits inside the svg tag)
        ['Titelbild: zwei sich schneidende Geraden, ein Kreiszylinder im Schrägbild, eine zentrische Streckung, ein Baumdiagramm und ein Kettenblatt',
            'Kapak resmi: kesişen iki doğru, eğik görünümde bir dik dairesel silindir, bir homoteti, bir ağaç diyagramı ve bir aynakol dişlisi'],
        // termwertos8
        ['In allen Zeilen derselbe Wert. Die Tabelle beweist es nicht, aber eine Umformung zeigt: Die Terme sind <b>gleichwertig</b>.',
            'Bütün satırlarda aynı değer. Tablo bunu kanıtlamaz, ama bir dönüşüm gösterir: İfadeler <b>denktir</b>.'],
        // flaecheos8
        ['Ausmultiplizieren: ', 'Çarpımı açmak: '], ['Ausklammern, von rechts nach links gelesen: $', 'Ortak paranteze almak, sağdan sola okunur: $'],
        ['Vom ganzen Rechteck $a \\cdot b$ wird der schraffierte Streifen $a \\cdot c$ abgezogen.', 'Bütün $a \\cdot b$ dikdörtgeninden taralı $a \\cdot c$ şeridi çıkarılır.'],
        ['Das ganze Rechteck ist so groß wie seine beiden Teile zusammen.', 'Bütün dikdörtgen, iki parçasının toplamı kadar büyüktür.'],
        [' Jeder Summand in der Klammer wird mit dem Faktor $a$ multipliziert.', ' Parantezdeki her terim $a$ çarpanıyla çarpılır.'],
        // linearos8
        ['Der Graph verläuft <b>waagerecht</b>.', 'Grafik <b>yataydır</b>.'],
        ['Jede Stelle ist eine Nullstelle.', 'Her $x$ bir köktür.'], ['Es gibt keine Nullstelle.', 'Kök yoktur.'],
        ['Nullstelle (türkis): $0 = ', 'Kök (turkuaz): $0 = '], ['$, also $x_0 = ', '$, yani $x_0 = '],
        ['Schnittpunkt mit der y-Achse (weiß): $', '$y$ eksenini kestiği nokta (beyaz): $'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-17 mathe8-tr:
        // termwertos8: "Für $x = …$ ist $3(x + 2) = …$" / "und $…$." on the second line, the verdict and "Dass sie in 3 Zeilen übereinstimmen, reicht nicht."
        [/Für \$x = ([^$]+)\$ ist \$/g, '$x = $1$ için $'],
        [/(<p style="margin:4px 0 0">)und \$/g, '$1ve $'],
        [/Für \$x = ([^$]+)\$ sind die Werte verschieden: Die Terme sind <b>nicht gleichwertig<\/b>\./g, '$x = $1$ için değerler farklı: İfadeler <b>denk değildir</b>.'],
        [/ Dass sie in (\d+) Zeilen? übereinstimmen, reicht nicht\./g, ' $1 satırda aynı olmaları yetmez.'],
        // flaecheos8: "Probe mit $x = 5$: $3 \cdot (5 + 2) = 21$ und $3 \cdot 5 + 6 = 21$."
        [/Probe mit \$x = ([^$]+)\$: (\$[^$]+\$) und (\$[^$]+\$)\./g, '$x = $1$ ile sağlama: $2 ve $3.'],
        // linearos8: the trend sentence
        [/Der Graph <b>steigt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach oben\./g, 'Grafik <b>yükselir</b>: 1 birim sağa gidilince $1 birim yukarı çıkılır.'],
        [/Der Graph <b>fällt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach unten\./g, 'Grafik <b>alçalır</b>: 1 birim sağa gidilince $1 birim aşağı inilir.'],
    ]
});
