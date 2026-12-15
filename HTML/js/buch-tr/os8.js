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
        'Outfit': 'Kıyafet', 'T-Shirt': 'Tişört', 'Hose': 'Pantolon', 'Schuhe': 'Ayakkabı', 'Outfits': 'kıyafet kombini',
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
        // lgsgrafos8 ('Nächster Schritt', 'Alle Schritte', 'Von vorn' as gy6, gy7, gy8; 'Beispiel 3' as gy12lk: the same Turkish, pages that do not load them)
        'Gleichungssystem': 'Denklem sistemi', 'Nächster Schritt': 'Sonraki adım', 'Alle Schritte': 'Bütün adımlar', 'Von vorn': 'Baştan',
        'Beispiel': 'Örnek', 'Beispiel 1': 'Örnek 1', 'Beispiel 2': 'Örnek 2', 'Beispiel 3': 'Örnek 3', 'Beispiel 4': 'Örnek 4', 'Beispiel 5': 'Örnek 5',
        'Zwei Geraden eines Gleichungssystems im Koordinatensystem': 'Koordinat sisteminde bir denklem sisteminin iki doğrusu',
        'Unendlich viele Lösungen.': 'Sonsuz sayıda çözüm.',
        'Keine Lösung: $L = \\{\\,\\}$': 'Çözüm yok: $\\text{Ç} = \\{\\,\\}$',
        // tarifos8 (Tarif = tarife, Grundgebühr = sabit ücret; the three examples are tr0 words)
        'Tarif A: Grundgebühr': 'A tarifesi: sabit ücret', 'Tarif B: Grundgebühr': 'B tarifesi: sabit ücret',
        'Tarif A: € pro Minute': 'A tarifesi: dakika başına €', 'Tarif B: € pro Minute': 'B tarifesi: dakika başına €',
        'Tarif A: € pro kWh': 'A tarifesi: kWh başına €', 'Tarif B: € pro kWh': 'B tarifesi: kWh başına €',
        'Tarif A: € pro km': 'A tarifesi: km başına €', 'Tarif B: € pro km': 'B tarifesi: km başına €',
        'Kosten der Tarife A und B in Abhängigkeit vom Verbrauch': 'A ve B tarifelerinin kullanıma bağlı masrafları',
        // kreisflaecheos8 (u → Ç, as the pages; the picture's label "u : 2 = π · r" as a word)
        'Anzahl der Stücke $n$': 'Parça sayısı $n$', 'u : 2 = π · r': 'Ç ÷ 2 = π · r',
        // rosetteos8 (Rosette = rozet, Blatt = yaprak)
        'Hilfslinien ein/aus': 'Yardımcı çizgiler açık/kapalı', 'Zweiter Ring ein/aus': 'İkinci halka açık/kapalı', 'Anzahl der Blätter $n$': 'Yaprak sayısı $n$',
        'Bei 6 Blättern passt alles genau: Der Radius lässt sich sechsmal auf der Kreislinie abtragen. Jeder Bogen um einen der Punkte geht durch den Mittelpunkt und die beiden Nachbarpunkte. Die Blätter berühren sich gerade.':
            'Altı yaprakta her şey tam oturur: Yarıçap çember üzerinde altı kez işaretlenebilir. Noktalardan birinin çevresindeki her yay merkezden ve iki komşu noktadan geçer. Yapraklar birbirine tam değer.',
        // zylinderos8 (Kreiszylinder = dik dairesel silindir, Hohlzylinder = içi boş silindir, Mantel = yanal yüzey; the letters A_G, A_M, O, u, ϱ →
        // G, A_y, A, Ç, d as the pages (sözlük mathegy6-tr, mathegy7-tr), phrases below; 'Körper', 'Darstellung', 'Schrägbild', 'Netz', 'Größe',
        // 'Volumen', 'Radius $r$', 'Höhe $h$' repeat the words of gy5 … gy8 letter for letter: modules this page does not load)
        'Kreiszylinder': 'Dik dairesel silindir', 'Hohlzylinder': 'İçi boş silindir', 'Körper': 'Cisim', 'Schrägbild': 'Eğik görünüm', 'Netz': 'Açınım',
        'Material': 'Malzeme', 'Radius $r$': 'Yarıçap $r$', 'Innenradius $r_i$': 'İç yarıçap $r_i$', 'Höhe $h$': 'Yükseklik $h$',
        'Mantel': 'Yanal yüzey', 'u = 2πr': 'Ç = 2πr', 'Größe': 'Büyüklük', 'Formel und Wert': 'Formül ve değer',
        'Grundfläche (Kreisring)': 'Taban alanı (daire halkası)', 'Außenmantel': 'Dış yanal yüzey', 'Innenmantel': 'İç yanal yüzey',
        'Grundfläche': 'Taban alanı', 'Oberfläche': 'Yüzey alanı', 'Volumen': 'Hacim',
        'Der Mantel ist ein Rechteck: so breit wie der Umfang des Grundkreises, so hoch wie der Zylinder.':
            'Yanal yüzey bir dikdörtgendir: genişliği taban çemberinin çevresi, yüksekliği silindirin yüksekliği kadardır.',
        'Im Schrägbild wird der Grundkreis zur flachen Ellipse. Verdeckte Linien sind gestrichelt.':
            'Eğik görünümde taban dairesi basık bir elipse dönüşür. Görünmeyen çizgiler kesik çizgiyle çizilir.',
        // zaehlenos8 (Zählprinzip = çarpma yoluyla sayma as mathegy8-tr, Anordnung = sıralama, Möglichkeit = seçenek; 'Art' as gy5; the examples are tr0 words)
        'Anordnungen': 'Sıralamalar', 'Zählprinzip': 'Çarpma yoluyla sayma', 'Art': 'Tür', 'Anzahl der Personen $n$': 'Kişi sayısı $n$',
        '1. Ring: Möglichkeiten': '1. halka: seçenek sayısı', '2. Ring: Möglichkeiten': '2. halka: seçenek sayısı', '3. Ring: Möglichkeiten': '3. halka: seçenek sayısı',
        'Vorspeise: Möglichkeiten': 'Başlangıç: seçenek sayısı', 'Hauptgericht: Möglichkeiten': 'Ana yemek: seçenek sayısı', 'Nachtisch: Möglichkeiten': 'Tatlı: seçenek sayısı',
        'T-Shirt: Möglichkeiten': 'Tişört: seçenek sayısı', 'Hose: Möglichkeiten': 'Pantolon: seçenek sayısı', 'Schuhe: Möglichkeiten': 'Ayakkabı: seçenek sayısı',
        'Das sind zu viele, um sie alle aufzuschreiben. Bei 4 Personen sind es noch 24.': 'Hepsini yazmak için bunlar çok fazla. 4 kişide henüz 24 tanedir.',
        // stromos8 (Abschlag = avans, Nachzahlung = ek ödeme, Guthaben = alacak, Grundpreis = sabit ücret, Arbeitspreis = birim fiyat / tüketim bedeli)
        'Verbrauch im Jahr': 'Yıllık tüketim', 'Arbeitspreis in ct/kWh': 'Birim fiyat (ct/kWh)', 'Grundpreis im Monat': 'Aylık sabit ücret',
        'Abschlag im Monat': 'Aylık avans', 'Kosten': 'Masraf', 'gezahlt': 'ödenen',
        'Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge': 'Çubuklar: tüketim bedeli ve sabit ücretten oluşan yıllık masrafa karşı ödenen avanslar',
        'Arbeitspreis': 'Tüketim bedeli', 'Grundpreis': 'Sabit ücret', 'Jahreskosten': 'Yıllık masraf', 'Abschläge': 'Avanslar',
        'Kosten und Abschläge sind genau gleich.': 'Masraf ve avanslar tam olarak eşittir.',
        // raumos8 (Verschnitt = fire; 'Länge $a$' as gleichungen, 'Breite $b$' as gy7: modules this page does not load)
        'Länge $a$': 'Uzunluk $a$', 'Breite $b$': 'Genişlik $b$', 'Raumhöhe $h$': 'Oda yüksekliği $h$', 'Türen': 'Kapılar', 'Fenster': 'Pencereler',
        'Verschnitt beim Boden': 'Zeminde fire',
        'Grundriss eines Zimmers und seine vier Wände nebeneinander, mit Türen und Fenstern': 'Bir odanın üstten görünümü ve kapı ve pencereleriyle yan yana dört duvarı',
        'Bodenfläche': 'Zemin alanı', 'Wandfläche': 'Duvar alanı', 'Farbe (2 Anstriche)': 'Boya (2 kat)', 'Material zusammen': 'Toplam malzeme',
        'Luftraum des Zimmers': 'Odanın hava hacmi',
        // fahrrados8 (Kettenblatt = aynakol, Ritzel = arka dişli, Trittfrequenz = pedal frekansı, Übersetzung = vites oranı, Kurbelumdrehung = pedal turu,
        // Zoll = inç; u → Ç as the pages; 'Geschwindigkeit' as gy7)
        'Reifengröße': 'Lastik ölçüsü', 'Kettenblatt vorn (Zähne)': 'Öndeki aynakol (diş)', 'Ritzel hinten (Zähne)': 'Arkadaki dişli (diş)',
        'Trittfrequenz (pro Minute)': 'Pedal frekansı (dakikada)', 'Übersetzung': 'Vites oranı', 'Radumfang': 'Tekerleğin çevresi',
        'Weg pro Kurbelumdrehung': 'Pedal turu başına yol', 'Geschwindigkeit': 'Hız', 'Kurbelumdrehungen pro km': 'Kilometre başına pedal turu',
        'Vereinfacht ist hier der Raddurchmesser die Zollangabe mal $2{,}54\\,\\text{cm}$. Großes Kettenblatt und kleines Ritzel: schnell, aber schwer zu treten.':
            'Burada basitleştirmek için tekerleğin çapı, inç değeri çarpı $2{,}54\\,\\text{cm}$ alınmıştır. Büyük aynakol ve küçük arka dişli: hızlı, ama pedal çevirmek zor.',
        // reifenos8
        'Reifen': 'Lastik', 'Reifenbreite': 'Lastik genişliği', 'Raddurchmesser': 'Tekerleğin çapı', 'in Zoll': 'inç olarak', 'Umdrehungen pro km': 'Kilometre başına tur',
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
        // lgsgrafos8 (after the point rule of js/buch-tr.js the point is (0, n) already; the intersection is K, as tr-1)
        ['<b>Schritt 1:</b> Beide Gleichungen nach $y$ umstellen: $y = ', '<b>1. adım:</b> İki denklemde de $y$\'yi yalnız bırak: $y = '],
        ['$ und $y = ', '$ ve $y = '],
        ['<b>Schritt 2:</b> Beide Geraden zeichnen: Start bei $(0, n)$, dann mit dem Steigungsdreieck weiter.',
            '<b>2. adım:</b> İki doğruyu da çiz: $(0, n)$ noktasından başla, sonra eğim üçgeniyle devam et.'],
        ['<b>Schritt 3:</b> Schnittpunkt ablesen: $S(', '<b>3. adım:</b> Kesişim noktasını oku: $K('], ['$. Probe: $', '$. Sağlama: $'],
        ['<b>Schritt 3:</b> Beide Gleichungen beschreiben <b>dieselbe Gerade</b>. Jeder Punkt auf ihr erfüllt beide Gleichungen.',
            '<b>3. adım:</b> İki denklem de <b>aynı doğruyu</b> gösterir. Bu doğru üzerindeki her nokta iki denklemi de sağlar.'],
        ['<b>Schritt 3:</b> Gleiche Steigung, verschiedene y-Achsenabschnitte: Die Geraden sind <b>parallel</b> und schneiden sich nie.',
            '<b>3. adım:</b> Eğimler aynı, y eksenini kestikleri noktalar farklı: Doğrular <b>paraleldir</b> ve hiç kesişmez.'],
        // tarifos8
        ['Tarif A: $y = ', 'A tarifesi: $y = '], ['Tarif B: $y = ', 'B tarifesi: $y = '],
        ['($x$ in Minuten, $y$ in €)', '($x$ dakika, $y$ avro olarak)'], ['($x$ in kWh im Jahr, $y$ in €)', '($x$ yıllık kWh, $y$ avro olarak)'],
        ['($x$ in Kilometer, $y$ in €)', '($x$ kilometre, $y$ avro olarak)'],
        ['Beide Tarife kosten gleich viel pro Einheit, die Geraden sind parallel. ', 'İki tarife de birim başına aynı tutuyor, doğrular paraleldir. '],
        ['Die Tarife sind gleich teuer.', 'Tarifeler aynı fiyattadır.'],
        ['Gleichsetzen: $', 'Eşitle: $'], ['$ ergibt $x \\approx ', '$ denkleminden $x \\approx '],
        // kreisflaecheos8
        ['\\,\\%$ von $r$), ', '\\,\\%$), '],
        ['seine Länge ist der halbe Umfang $\\dfrac{u}{2} = \\pi \\cdot r$. Je mehr Stücke, desto genauer stimmt es:',
            'uzunluğu ise çevrenin yarısıdır: $\\dfrac{\\text{Ç}}{2} = \\pi \\cdot r$. Parça sayısı arttıkça bu daha doğru olur:'],
        // rosetteos8
        ['Jedes Blatt besteht aus zwei Kreisbögen mit dem Radius $r$ vom Mittelpunkt zu einem Punkt auf der Kreislinie. ',
            'Her yaprak, merkezden çember üzerindeki bir noktaya uzanan ve yarıçapı $r$ olan iki çember yayından oluşur. '],
        ['Weil jedes Blatt $60^\\circ$ breit ist, bleiben bei weniger als 6 Blättern Lücken.', 'Her yaprak $60^\\circ$ genişliğinde olduğu için 6\'dan az yaprakta boşluklar kalır.'],
        ['Weil jedes Blatt $60^\\circ$ breit ist, überlappen sich die Blätter bei mehr als 6.', 'Her yaprak $60^\\circ$ genişliğinde olduğu için 6\'dan fazla yaprakta yapraklar üst üste biner.'],
        // zylinderos8: the formulas of the table with the Turkish letters, the mass row
        ['$A_G = \\pi \\cdot (r^2 - r_i^2)$', '$G = \\pi \\cdot (r^2 - r_i^2)$'], ['$A_{M} = 2\\pi \\cdot r \\cdot h$', '$A_{y} = 2\\pi \\cdot r \\cdot h$'],
        ['$A_{Mi} = 2\\pi \\cdot r_i \\cdot h$', '$A_{yi} = 2\\pi \\cdot r_i \\cdot h$'], ['$O = 2 A_G + A_M + A_{Mi}$', '$A = 2 G + A_y + A_{yi}$'],
        ['$V = A_G \\cdot h$', '$V = G \\cdot h$'], ['$A_G = \\pi \\cdot r^2$', '$G = \\pi \\cdot r^2$'], ['$A_M = 2\\pi \\cdot r \\cdot h$', '$A_y = 2\\pi \\cdot r \\cdot h$'],
        ['$O = 2 A_G + A_M$', '$A = 2 G + A_y$'], ['$m = \\varrho \\cdot V$', '$m = d \\cdot V$'],
        ['Masse (Holz, $', 'Kütle (ahşap, $'], ['Masse (Aluminium, $', 'Kütle (alüminyum, $'], ['Masse (Stahl, $', 'Kütle (çelik, $'],
        // zaehlenos8
        ['Die Wahrscheinlichkeit, dass eine zufällige Sitzordnung genau die alphabetische ist: $', 'Rastgele bir oturma düzeninin tam olarak alfabetik olma olasılığı: $'],
        ['Vorspeise: ', 'Başlangıç: '], ['Hauptgericht: ', 'Ana yemek: '], ['Nachtisch: ', 'Tatlı: '], ['T-Shirt: ', 'Tişört: '], ['Hose: ', 'Pantolon: '], ['Schuhe: ', 'Ayakkabı: '],
        ['$ Kombinationen', '$ kombinasyon'], ['$ Menüs', '$ menü'], ['$ Outfits', '$ kıyafet kombini'],
        ['Für jede Wahl im ersten Schritt gibt es alle Möglichkeiten des zweiten, für jede dieser Kombinationen alle des dritten: Die Anzahlen werden multipliziert.',
            'Birinci adımdaki her seçim için ikinci adımın bütün seçenekleri, bu kombinasyonların her biri için de üçüncü adımın bütün seçenekleri vardır: Sayılar çarpılır.'],
        [' Wer die Kombination rät, trifft beim ersten Versuch mit der Wahrscheinlichkeit $', ' Kombinasyonu tahmin eden kişi, ilk denemede şu olasılıkla tutturur: $'],
        // stromos8 (the amounts are TeX money, 126{,}00 €)
        ['<b>Nachzahlung</b>: $', '<b>Ek ödeme</b>: $'], ['$. Die Abschläge waren zu niedrig.', '$. Avanslar çok düşüktü.'],
        ['<b>Guthaben</b>: $', '<b>Alacak</b>: $'], ['$ werden zurückgezahlt.', '$ geri ödenir.'],
        [' Ein passender neuer Abschlag wäre etwa $', ' Uygun yeni bir aylık avans yaklaşık $'], ['\\,\\text{€}$ im Monat.', '\\,\\text{€}$ olurdu.'],
        // stromos8: the label inside the svg tag (a phrase, the word above covers a bare label)
        ['Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge', 'Çubuklar: tüketim bedeli ve sabit ücretten oluşan yıllık masrafa karşı ödenen avanslar'],
        // fahrrados8: the circumference Ç
        ['$u = \\pi \\cdot ', '$\\text{Ç} = \\pi \\cdot '], ['$i \\cdot u \\approx ', '$i \\cdot \\text{Ç} \\approx '],
        // reifenos8
        ['Aufschrift auf dem Reifen: ', 'Lastiğin üzerindeki yazı: '], [' (Breite in mm, dann Felgendurchmesser in mm)', ' (önce mm olarak genişlik, sonra mm olarak jant çapı)'],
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
        // lgsgrafos8: "Genau eine Lösung: $L = \{(2 \mid 3)\}$" with Ç (gleichungen.js, which has that rule, is not loaded here)
        [/(class="b-res">)Genau eine Lösung: \$L = /g, '$1Tam bir çözüm: $\\text{Ç} = '],
        // tarifos8: the money after the formula and the verdicts ("Bis etwa 100 min …": the Turkish case ending after the unit)
        [/\$\. Dann kosten beide etwa \$([^$]*)\$\./g, (m, v) => '$ çıkar. O zaman ikisi de yaklaşık $' + v + '$ tutar.'],
        [/Die Geraden schneiden sich nicht bei positivem Verbrauch: Tarif ([AB]) ist immer günstiger\./g, 'Doğrular pozitif bir kullanımda kesişmez: $1 tarifesi her zaman daha ucuzdur.'],
        [/Tarif ([AB]) ist immer günstiger\./g, '$1 tarifesi her zaman daha ucuzdur.'],
        [/Bis etwa ([\d.,]+) (min|kWh|km) ist Tarif ([AB]) günstiger, darüber Tarif ([AB])\./g,
            (m, x, u, a, b) => 'Yaklaşık ' + x + ({ min: ' dakikaya', kWh: " kWh'e", km: " km'ye" })[u] + ' kadar ' + a + ' tarifesi daha ucuz, daha fazlasında ' + b + ' tarifesi.'],
        // kreisflaecheos8: the label of the picture and the sentence with the number of pieces (the percent goes in front in POST)
        [/Ein Kreis in (\d+) Stücke geschnitten und die Stücke abwechselnd nebeneinandergelegt/g, '$1 parçaya kesilmiş ve parçaları sırayla yan yana dizilmiş bir daire'],
        [/Die (\d+) Stücke bilden fast ein Rechteck\. Seine Höhe ist fast der Radius \$r\$ \(hier \$/g,
            (m, n) => n + " parça neredeyse bir dikdörtgen oluşturur. Yüksekliği neredeyse $r$ yarıçapı kadardır (burada $r$'ye oranı $"],
        // rosetteos8: the label of the picture and "Die Punkte teilen den Kreis in 5 gleiche Teile von je $72^\circ$. "
        [/Rosette mit (\d+) Blättern, mit dem Zirkel konstruiert/g, 'Pergelle çizilmiş $1 yapraklı rozet'],
        [/Die Punkte teilen den Kreis in (\d+) gleiche Teile von je \$([^$]+)\$\. /g, (m, n, a) => 'Noktalar çemberi her biri $' + a + '$ olan ' + n + ' eş parçaya böler. '],
        // zylinderos8: the picture's label
        [/(Hohlzylinder|Kreiszylinder) mit dem Radius ([\d,]+) cm und der Höhe ([\d,]+) cm/g,
            (m, k, r, h) => 'Yarıçapı ' + r + ' cm, yüksekliği ' + h + ' cm olan ' + (k === 'Hohlzylinder' ? 'içi boş silindir' : 'dik dairesel silindir')],
        // zaehlenos8: "3 Personen auf 3 Plätzen: …" and the rings of the lock in the summary line "1. Ring: 10 · 2. Ring: 10 · …"
        [/(\d+) Personen auf (\d+) Plätzen: Für den ersten Platz gibt es (\d+) Möglichkeiten, für den zweiten noch (\d+), und so weiter bis zum letzten Platz\./g,
            '$1 kişi, $2 yer: Birinci yer için $3 seçenek, ikinci yer için $4 seçenek kalır ve son yere kadar böyle devam eder.'],
        [/([123])\. Ring: /g, '$1. halka: '],
        // raumos8: the unrolled walls, the waste, the packs and tins (litres as L, the division as \div), the note with the prices
        [/Wände abgewickelt: ([\d,]+) m lang, ([\d,]+) m hoch/g, 'Açılmış duvarlar: $1 m uzunluğunda, $2 m yüksekliğinde'],
        [/mit (\d+)[  ]?% Verschnitt/g, '%$1 fire ile'],
        [/ → (\d+) Pakete zu \$/g, ' → $1 paket, her biri $'],
        [/\\text\{m\}\^2 : 7 \\approx /g, '\\text{m}^2 \\div 7 \\approx '],
        [/\\,\\ell\$ → (\d+) Eimer zu 5 ℓ/g, (m, n) => '\\,\\text{L}$ → ' + n + " kova (5 L'lik)"],
        [/Annahmen: Laminat im Paket zu ([\d,]+) m² für 21,90 €, Tür 1,8 m², Fenster 1,56 m², 1 ℓ Farbe reicht für 7 m², Eimer zu 5 ℓ für 24,95 €\. Pakete und Eimer gibt es nur ganz: Es wird aufgerundet\./g,
            (m, p) => 'Varsayımlar: paketi ' + p + " m² olan laminat parke 21,90 €, kapı 1,8 m², pencere 1,56 m², 1 L boya 7 m²'ye yeter, 5 L'lik kova 24,95 €. Paketler ve kovalar yalnızca tam satılır: Yukarı yuvarlanır."],
        // fahrrados8: the chain drive and the labels in its picture
        [/Kettenantrieb: Kettenblatt mit (\d+) Zähnen, Ritzel mit (\d+) Zähnen und das Hinterrad/g, 'Zincirli aktarma: $1 dişli aynakol, $2 dişli arka dişli ve arka tekerlek'],
        [/>Kettenblatt (\d+)</g, '>Aynakol $1<'], [/>Ritzel (\d+)</g, '>Arka dişli $1<'],
        // reifenos8: the wheel in the picture, the divisions as \div (the thousands with dots), the remark on the inch size (before the buttons below)
        [/Laufrad mit Felge (\d+) mm und Reifen (\d+) mm breit/g, '$1 mm jantlı ve $2 mm genişliğinde lastikli tekerlek'],
        [/\$(\d+) : 25\{,\}4 \\approx /g, '$$$1 \\div 25{,}4 \\approx '], [/\$1\\,000\\,000 : /g, '$1.000.000 \\div '],
        [/Die Zollangabe ist eher ein Name: Ein „(\d+)-Zoll-Rad“ hat hier \$([\d{},]+)\$ Zoll\. Genauer ist die Millimeterangabe\./g,
            (m, z, v) => 'İnç değeri bir ölçüden çok bir addır: Bir “' + z + ' inç tekerlek” burada $' + v + '$ inçtir. Milimetre değeri daha kesindir.'],
        // fahrrados8, reifenos8: "28 Zoll" on the buttons
        [/(\d+) Zoll\b/g, '$1 inç'],
    ]
});
