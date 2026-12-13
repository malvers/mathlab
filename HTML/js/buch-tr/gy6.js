/* js/buch-tr/gy6.js — Turkish for the widgets of js/buch-gy6.js.
 * Loaded by the Turkish editions right after js/buch-gy6.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy6', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // titelbildgy6 (the cover of GY 6)
        'Titelbild: ein Kreis mit drei farbigen Achteln, die Primzahlen bis 30 als leuchtende Punkte, ein Dreieck mit seinen drei Winkeln und der Parallelen durch die Spitze, ein Dreiecksprisma im Schrägbild':
            'Kapak resmi: üç sekizi renkli bir daire, parlayan noktalar hâlinde 30\'a kadar asal sayılar, üç açısı ve tepesinden geçen paralel doğrusuyla bir üçgen, eğik görünümde bir üçgen prizma',
        // book tr-10 mathegy6-tr:
        // bruchbild6: pay, payda; "ondalık gösterim" for the German Dezimalzahl (MEB)
        'Zähler': 'Pay', 'Nenner': 'Payda', 'Kreis': 'Daire', 'Streifen': 'Şerit', 'Bild': 'Resim',
        'Der Bruch ist eine natürliche Zahl.': 'Kesir bir doğal sayıdır.',
        'Zähler kleiner': 'Pay küçülsün', 'Zähler größer': 'Pay büyüsün', 'Nenner kleiner': 'Payda küçülsün', 'Nenner größer': 'Payda büyüsün',
        // mengen6: ℕ (with 0, as in Turkish schools) and ℚ⁺ "kesirli sayılar"; the reasons of the twelve numbers
        'Mengendiagramm: die natürlichen Zahlen liegen innerhalb der gebrochenen Zahlen': 'Venn şeması: doğal sayılar kesirli sayıların içinde yer alır',
        'Richtig.': 'Doğru.', 'Noch nicht.': 'Henüz değil.', 'Noch einmal': 'Bir daha',
        'Rechne den Wert aus: Ist das eine ganze Zahl ohne Rest?': 'Değerini hesapla: Bu kalansız bir tam sayı mı?',
        'Liegt die Zahl vielleicht zwischen zwei natürlichen Zahlen?': 'Sayı acaba iki doğal sayının arasında mı?',
        'in $\\mathbb{N}$ (und damit auch in $\\mathbb{Q}^+$)': '$\\mathbb{N}$ kümesinde (dolayısıyla $\\mathbb{Q}^+$ kümesinde de)',
        'nur in $\\mathbb{Q}^+$': 'yalnızca $\\mathbb{Q}^+$ kümesinde',
        '5 ist eine natürliche Zahl, und jede natürliche Zahl ist auch eine gebrochene Zahl: $5 = \\tfrac51$.':
            '5 bir doğal sayıdır ve her doğal sayı aynı zamanda bir kesirli sayıdır: $5 = \\tfrac51$.',
        '$\\tfrac34$ liegt zwischen 0 und 1. Das ist keine natürliche Zahl.': '$\\tfrac34$, 0 ile 1 arasındadır. Bu bir doğal sayı değildir.',
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': '$0{,}5 = \\tfrac12$, 0 ile 1 arasındadır.',
        '$\\tfrac{12}{4} = 3$. Der Bruch sieht nur anders aus als die 3.': '$\\tfrac{12}{4} = 3$. Kesir yalnızca 3\'ten farklı görünür.',
        'In der Schule zählt die 0 zu den natürlichen Zahlen.': 'Okulda 0 doğal sayılara dahildir.',
        '$2{,}5$ liegt zwischen 2 und 3.': '$2{,}5$, 2 ile 3 arasındadır.',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': '$\\tfrac13 = 0{,}\\overline{3}$, 0 ile 1 arasındadır.',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4{,}0 = 4$. Virgülden sonraki sıfır hiçbir şeyi değiştirmez.',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': '$\\tfrac92 = 4{,}5$, 4 ile 5 arasındadır.',
        '$\\mathbb{N}$: die natürlichen Zahlen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: die gebrochenen Zahlen, also alle Zahlen, die man als Bruch $\\tfrac{p}{q}$ schreiben kann.<br>Jede natürliche Zahl ist auch eine gebrochene Zahl: $\\mathbb{N} \\subset \\mathbb{Q}^+$.':
            '$\\mathbb{N}$: doğal sayılar $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: kesirli sayılar, yani $\\tfrac{p}{q}$ kesri olarak yazılabilen bütün sayılar.<br>Her doğal sayı aynı zamanda bir kesirli sayıdır: $\\mathbb{N} \\subset \\mathbb{Q}^+$.',
        // bruchop6: the four operations
        'plus': 'artı', 'minus': 'eksi', 'mal': 'çarpı', 'durch': 'bölü', 'Rechenart': 'İşlem',
        'Zähler 1': 'Pay 1', 'Nenner 1': 'Payda 1', 'Zähler 2': 'Pay 2', 'Nenner 2': 'Payda 2',
        'erster Zähler kleiner': 'birinci pay küçülsün', 'erster Zähler größer': 'birinci pay büyüsün',
        'erster Nenner kleiner': 'birinci payda küçülsün', 'erster Nenner größer': 'birinci payda büyüsün',
        'zweiter Zähler kleiner': 'ikinci pay küçülsün', 'zweiter Zähler größer': 'ikinci pay büyüsün',
        'zweiter Nenner kleiner': 'ikinci payda küçülsün', 'zweiter Nenner größer': 'ikinci payda büyüsün',
        'Das Ergebnis wäre kleiner als null.': 'Sonuç sıfırdan küçük olurdu.',
        'Für das Bild sind die Zahlen zu groß.': 'Sayılar resim için fazla büyük.',
        'Das Bild zeigt nur Brüche bis 1.': 'Resim yalnızca 1\'e kadar olan kesirleri gösterir.',
        'Mal null ist null.': 'Sıfırla çarpım sıfırdır.', 'Durch null kann man nicht teilen.': 'Sıfıra bölme yapılamaz.',
        '1. Bruch': '1. kesir', '2. Bruch': '2. kesir', 'Ergebnis': 'Sonuç', 'Grün': 'Yeşil',
        'Streifenbild der Rechnung': 'İşlemin şerit modeli', 'Rechteckbild: ein Teil von einem Teil': 'Dikdörtgen modeli: bir parçanın bir parçası',
        'Wie oft passt der zweite Bruch in den ersten?': 'İkinci kesir birincinin içine kaç kez sığar?',
        'Zähler mal Zähler, Nenner mal Nenner. Vorher kürzen spart Arbeit.': 'Pay çarpı pay, payda çarpı payda. Önce sadeleştirmek iş kazandırır.',
        'Durch einen Bruch teilt man, indem man mit seinem Kehrwert malnimmt.': 'Bir kesre bölmek için onun çarpmaya göre tersiyle çarpılır.',
        // vorrang6: the five sums and the steps (a step after "Şimdi:" starts in lower case)
        'Punkt vor Strich': 'Çarpma ve bölme önce', 'Klammern zuerst': 'Önce parantezler', 'Mit Komma': 'Virgüllü',
        'Von links nach rechts': 'Soldan sağa', 'Rechenvorteil': 'Kolay yoldan', 'Aufgabe': 'İşlem',
        'Nächster Schritt': 'Sonraki adım', 'Von vorn': 'Baştan', 'Fertig.': 'Bitti.',
        'Fertig. Mit der Klammer kommt etwas anderes heraus als ohne.': 'Bitti. Parantezle, parantezsiz olduğundan farklı bir sonuç çıkar.',
        'Fertig. Wer von links rechnet, erhält falsch $6$.': 'Bitti. Düz soldan sağa hesaplayan yanlışlıkla $6$ bulur.',
        'Jetzt die Strichrechnung.': 'toplama işlemi.',
        'Distributivgesetz: $\\tfrac25$ ausklammern.': 'dağılma özelliği: $\\tfrac25$ ortak paranteze alınır.',
        // probieren6
        'Einsetzen': 'Yerine koy', 'Alle Werte prüfen': 'Bütün değerleri dene',
        'Zahlenstrahl: grün erfüllt, rot nicht': 'Sayı doğrusu: yeşil sağlar, kırmızı sağlamaz',
        'Passt.': 'Uyar.', 'Passt nicht.': 'Uymaz.',
        'Probe: Einsetzen ergibt eine wahre Aussage.': 'Sağlama: Yerine koymak doğru bir önerme verir.',
        'Die linke Seite ist zu klein.': 'Sol taraf fazla küçük.', 'Die linke Seite ist zu groß.': 'Sol taraf fazla büyük.',
        // pfeile6: Turkish names for the pupils (Lena → Elif, Tom → Can, Max → Mert), çok değerli / tek değerli / bire bir
        'Schüler → Vorname': 'Öğrenci → ad', 'Vorname → Schüler': 'Ad → öğrenci', 'Schüler → Sitzplatz': 'Öğrenci → oturduğu yer',
        'Zahl → Teiler': 'Sayı → bölenler', 'Zahl → Doppeltes': 'Sayı → iki katı', 'Zahl → Rest bei : 3': 'Sayı → 3\'e bölümden kalan',
        'Lena Berg': 'Elif Yıldız', 'Tom Klein': 'Can Demir', 'Lena Roth': 'Elif Kaya', 'Max Vogel': 'Mert Şahin', 'Lena': 'Elif', 'Max': 'Mert', 'Tom': 'Can',
        'Zuordnung': 'Eşleme', 'Platz 1': 'Yer 1', 'Platz 2': 'Yer 2', 'Platz 3': 'Yer 3', 'Platz 4': 'Yer 4',
        'Welche Art von Zuordnung ist das?': 'Bu hangi tür eşlemedir?',
        'mehrdeutig': 'çok değerli', 'eindeutig': 'tek değerli', 'eineindeutig': 'bire bir',
        'Richtig:': 'Doğru:', 'Nicht ganz.': 'Tam değil.',
        // zufall6 (the die and the coin side "Zahl" are rules below; tura T / yazı Y as in sözlük section 2)
        'Münze': 'Madeni para', 'Glücksrad': 'Çarkıfelek', 'Versuch': 'Deneme', 'Kopf': 'Tura', 'Rot': 'Kırmızı', 'Blau': 'Mavi',
        '1-mal': '1 kez', '10-mal': '10 kez', '100-mal': '100 kez', 'Löschen': 'Sil',
        'Säulendiagramm der relativen Häufigkeiten': 'Göreli sıklıkların sütun grafiği',
        'absolut': 'mutlak', 'relativ': 'göreli', 'in %': '% olarak',
        // darstellung6
        'Kerze': 'Mum', 'Temperatur': 'Sıcaklık', 'Fahrradverleih': 'Bisiklet kiralama', 'Zeile wählen': 'Satır seç',
        'Zeit in h': 'Zaman (saat)', 'Höhe in cm': 'Boy (cm)', 'Uhrzeit': 'Saat', 'Temperatur in °C': 'Sıcaklık (°C)',
        'Leihzeit in h': 'Kiralama süresi (saat)', 'Preis in €': 'Fiyat (€)',
        'Wortform:': 'Sözel:', 'Tabelle:': 'Tablo:', 'Gleichung:': 'Denklem:',
        'Keine. Die Temperatur kann man nur messen, nicht ausrechnen.': 'Yok. Sıcaklık yalnızca ölçülebilir, hesaplanamaz.',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // book tr-10 mathegy6-tr:
        // bruchbild6
        ['Bruch: $', 'Kesir: $'], ['Dezimalzahl: $', 'Ondalık gösterim: $'], ['Prozent: $', 'Yüzde: $'],
        ['Der gekürzte Nenner ', 'Sadeleşmiş payda '],
        [' hat nur die Primfaktoren 2 und 5. Erweitern mit $', ' yalnızca 2 ve 5 asal çarpanlarına sahiptir. Genişletme sayısı: $'],
        ['. Die Dezimalzahl <b>bricht ab</b>.', '. Ondalık gösterim <b>sonludur</b>.'],
        [' enthält den Primfaktor $', ', $'],
        ['$. Auf 10, 100, 1000 … kann man nicht erweitern: Die Dezimalzahl ist <b>periodisch</b>.', '$ asal çarpanını içerir. Payda 10, 100, 1000 … yapılamaz: Ondalık gösterim <b>devirlidir</b>.'],
        // mengen6: "$5 \\in \\mathbb{Q}^+$ und $5 \\in \\mathbb{N}$", "…, aber $x \\notin \\mathbb{N}$"
        ['$ und $', '$ ve $'], [', aber $', ', ama $'],
        // bruchop6
        ['$: Bei den gebrochenen Zahlen geht diese Subtraktion nicht. Negative Zahlen lernst du in Klasse 7 kennen.',
            '$: Kesirli sayılarda bu çıkarma yapılamaz. Negatif sayıları 7. sınıfta öğreneceksin.'],
        ['Hauptnenner: $', 'Ortak payda: $'], ['$ (das kleinste gemeinsame Vielfache von $', '$ ($'],
        ['$: Wie oft passt nichts in etwas? Diese Frage hat keine Antwort. Durch $0$ teilt man nie.',
            '$: Hiçlik bir şeyin içine kaç kez sığar? Bu sorunun cevabı yoktur. $0$\'a asla bölünmez.'],
        // vorrang6
        ['<b>Jetzt:</b> ', '<b>Şimdi:</b> '], ['Punktrechnung zuerst: $', 'önce çarpma: $'], ['Hauptnenner 4: $', 'ortak payda 4: $'],
        ['Die Klammer zuerst: $', 'önce parantez: $'], ['Punkt vor Strich: $', 'çarpma, çıkarmadan önce: $'],
        ['Zwei Punktrechnungen: die linke zuerst. $', 'iki bölme ya da çarpma işlemi: önce soldaki. $'],
        ['Fertig. Ohne Ausklammern: $', 'Bitti. Ortak paranteze almadan: $'], ['$, mehr Arbeit.', '$, daha çok iş.'],
        // probieren6: "$x = 2$: $… = …$, und $… < …$"
        [', und $', ' ve $'], ['Es passen: ', 'Uyanlar: '], ['Bisher passt keiner.', 'Şimdiye kadar hiçbiri uymuyor.'],
        // pfeile6: the labels inside the picture's aria label, the reasons
        ['Pfeildarstellung: ', 'Ok şeması: '],
        ['Schüler → Vorname', 'öğrenci → ad'], ['Vorname → Schüler', 'ad → öğrenci'], ['Schüler → Sitzplatz', 'öğrenci → oturduğu yer'],
        ['Zahl → Teiler', 'sayı → bölenler'], ['Zahl → Doppeltes', 'sayı → iki katı'], ['Zahl → Rest bei : 3', 'sayı → 3\'e bölümden kalan'],
        ['Von jedem Element links geht genau ein Pfeil aus, und rechts kommt bei jedem genau ein Pfeil an. Auch rückwärts ist die Zuordnung eindeutig.',
            'Soldaki her elemandan tam olarak bir ok çıkar ve sağdaki her elemana tam olarak bir ok gelir. Eşleme ters yönde de tek değerlidir.'],
        ['Von jedem Element links geht genau ein Pfeil aus. ', 'Soldaki her elemandan tam olarak bir ok çıkar. '],
        ['<b>mehrdeutig:</b> von einem Element gehen mehrere Pfeile aus. <b>eindeutig:</b> von jedem genau einer. <b>eineindeutig:</b> eindeutig, und auch rückwärts eindeutig.',
            '<b>çok değerli:</b> bir elemandan birden fazla ok çıkar. <b>tek değerli:</b> her elemandan tam olarak bir ok çıkar. <b>bire bir:</b> tek değerli ve ters yönde de tek değerli.'],
        // zufall6
        ['Relative Häufigkeit = absolute Häufigkeit : Anzahl der Versuche. Die gestrichelte Linie zeigt die Chance',
            'Göreli sıklık = mutlak sıklık ÷ deneme sayısı. Kesikli çizgi şansı gösterir'],
        [' (Rot ist das halbe Rad, Blau ein Drittel, Grün ein Sechstel)', ' (kırmızı çarkın yarısı, mavi üçte biri, yeşil altıda biri)'],
        ['. Je mehr Versuche, desto näher kommen die Säulen meistens heran.', '. Deneme sayısı arttıkça sütunlar çoğu zaman ona yaklaşır.'],
        // darstellung6
        ['Eine Kerze ist 20 cm hoch. Jede Stunde brennt sie 2,5 cm herunter.', 'Bir mum 20 cm boyundadır. Her saat 2,5 cm kısalır.'],
        ['An einem Herbsttag wird alle zwei Stunden die Temperatur gemessen.', 'Bir sonbahar gününde her iki saatte bir sıcaklık ölçülür.'],
        ['Ein Fahrrad kostet 3 € pro Stunde Leihzeit.', 'Bir bisikletin kiralama ücreti saat başına 3 €.'],
        ['Diagramm: ', 'Grafik: '], ['Gewählt: ', 'Seçilen: '],
        ['Die Kerze brennt gleichmäßig, auch zwischen den vollen Stunden. Darum darf man die Punkte mit einer Linie verbinden.',
            'Mum, tam saatlerin arasında da düzgün biçimde yanar. Bu yüzden noktalar bir çizgiyle birleştirilebilir.'],
        ['Die gestrichelte Linie verbindet nur die Messpunkte. Was dazwischen geschah, weiß man nicht genau.',
            'Kesikli çizgi yalnızca ölçüm noktalarını birleştirir. Arada ne olduğu tam olarak bilinmez.'],
        ['Abgerechnet wird nur nach ganzen Stunden, darum gibt es nur einzelne Punkte.', 'Ücret yalnızca tam saatlere göre hesaplanır, bu yüzden yalnızca tek tek noktalar vardır.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // ortaokul notation (MEB): the division sign ÷ in the formulas the widgets write ("3{,}6 : 0{,}4", "\tfrac34 : \tfrac12")
        [/(\d|\}) : (?=\d|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '],
        // book tr-10 mathegy6-tr:
        // bruchbild6: the picture's name and the sentence for zero parts
        [/Bild des Bruches (\d+) durch (\d+)/g, '$1/$2 kesrinin resmi'],
        [/Null Teile von (\d+) sind nichts: \$0\$\./g, '$1 parçanın sıfırı hiçbir şeydir: $$0$$.'],
        // mengen6: the question and the end
        [/Zahl (\d+) von (\d+): Wohin gehört <b>/g, 'Sayı $1 / $2: Nereye ait <b>'],
        [/Alle Zahlen sind einsortiert, (\d+) von (\d+) gleich beim ersten Versuch richtig\./g, 'Bütün sayılar yerleştirildi, $2 sayıdan $1 tanesi ilk denemede doğru.'],
        [/Alle Zahlen sind einsortiert\./g, 'Bütün sayılar yerleştirildi.'],
        // bruchop6: the steps of the sums, the picture of the product and the division in Turkish word order
        [/Erst gleichnamig machen, dann die Zähler (addieren|subtrahieren)\. Der Nenner bleibt\./g,
            (m, v) => 'Önce paydaları eşitle, sonra payları ' + (v === 'addieren' ? 'topla' : 'çıkar') + '. Payda aynı kalır.'],
        [/\$ und \$(\d+)\$\)<\/p>/g, '$ ve $$$1$ sayılarının en küçük ortak katı)</p>'],
        [/: \$(\d+)\$ von \$(\d+)\$ Kästchen\. Das ist \$([^$]*)\$ von \$([^$]*)\$\./g, ': $$$2$ kareden $$$1$ tanesi. Bu, $$$3 \\cdot $4$ demektir.'],
        [/\$([^$]*)\$ passt \$([^$]*)\$-mal in \$([^$]*)\$\./g, '$$$1$, $$$3$ içine $$$2$ kez sığar.'],
        // probieren6: the inequalities and the count of the values tried
        [/Gesucht sind alle Zahlen, für die die linke Seite (kleiner|größer) als (\$[^$]*\$) ist\./g, (m, r, x) =>
            'Sol tarafın ' + x + ' sayısından ' + (r === 'kleiner' ? 'küçük' : 'büyük') + ' olduğu bütün sayılar aranıyor.'],
        [/Geprüft: (\d+) von (\d+) Werten\. /g, '$2 değerden $1 tanesi denendi. '],
        // pfeile6: the type and the reasons, with the Turkish name of Lena
        [/Die Zuordnung ist (mehrdeutig|eindeutig, aber nicht eineindeutig|eineindeutig)\. /g, (m, k) => 'Eşleme ' +
            ({ 'mehrdeutig': 'çok değerlidir', 'eindeutig, aber nicht eineindeutig': 'tek değerlidir, ama bire bir değildir', 'eineindeutig': 'bire birdir' })[k] + '. '],
        [/Von „([^“]+)“ gehen (\d+) Pfeile aus\./g, (m, x, n) => '“' + ({ 'Lena': 'Elif' }[x] || x) + '” elemanından ' + n + ' ok çıkar.'],
        [/Bei „([^“]+)“ kommen aber (\d+) Pfeile an, rückwärts ist die Zuordnung also nicht eindeutig\./g, (m, x, n) =>
            'Ama “' + ({ 'Lena': 'Elif' }[x] || x) + '” elemanına ' + n + ' ok gelir, yani eşleme ters yönde tek değerli değildir.'],
        // zufall6: the die (a rule: "Würfel" is also the cube of other books), the coin side "Zahl" (yazı), the number of trials
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(<\/button><button type="button" data-v="rad">)/g, '$1Zar$2'],
        [/(<td>|<text class="d-num"[^>]*>)Zahl(<\/)/g, '$1Yazı$2'],
        [/>(\d+) Versuche</g, '>$1 deneme<'],
        // darstellung6: "Gewählt: Uhrzeit 12 → Temperatur 14."
        [/Gewählt: Uhrzeit /g, 'Gewählt: saat '], [/ → Temperatur /g, ' → sıcaklık '],
    ]
});
