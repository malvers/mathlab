/* js/buch-tr/gy5.js — Turkish for the widgets of js/buch-gy5.js.
 * Loaded by the Turkish editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr3-prep (15.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 * tr0 (book tr-21, 15.12.2026, for GY 5, OS 5 and OS 6): the Turkish number words of wort() (TDK, "üç tam binde kırk yedi"),
 * the plain-text points (2, 1) and the division sign ÷ in the plain text of the widgets (ortaokul notation, sözlük mathegy6-tr);
 * the product dot · stays.
 */
window.BuchTR && BuchTR.add('gy5', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-21 mathegy5-tr:
        // titelbildgy5 (the cover of GY 5)
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            'Kapak resmi: birim küplerden bir dikdörtgenler prizması, sekizde üçü boyalı bir daire, açıölçerli bir açı, yansıtılmış bir deltoid, bir sayı doğrusu ve Maya rakamları',
        // stellenwert5: basamak tablosu with the bölük heads MLR. MİLYONLAR BİNLER BİRLER (the column letters Y O B are a rule below)
        'MRD.': 'MLR.', 'MILLIONEN': 'MİLYONLAR', 'TAUSENDER': 'BİNLER', 'EINER': 'BİRLER',
        'Zufallszahl': 'Rastgele sayı', 'Alles auf 0': 'Hepsini 0 yap', 'plus': 'artı', 'minus': 'eksi',
        'Tippe auf ▲ oder ▼, um eine Ziffer zu ändern. Jede Stelle ist zehnmal so viel wert wie die Stelle rechts daneben.':
            'Bir rakamı değiştirmek için ▲ ya da ▼ tuşuna dokun. Her basamağın değeri, sağındaki basamağın değerinin on katıdır.',
        'Eine natürliche Zahl, keine Stelle nach dem Komma.': 'Bir doğal sayı; virgülden sonra basamak yok.',
        // zahlenstrahl5: en yakın onluğa, yüzlüğe, binliğe … yuvarlama (yukarı / aşağı yuvarlama)
        'Zehner': 'Onluk', 'Hunderter': 'Yüzlük', 'Tausender': 'Binlik', 'Zehntausender': 'On binlik',
        'Hunderttausender': 'Yüz binlik', 'Millionen': 'Milyonluk', 'Runden auf': 'Yuvarlanacak basamak', 'Neue Zahl': 'Yeni sayı', 'Mitte': 'Orta',
        'Zieh den Punkt. Liegt er genau in der Mitte oder rechts davon, wird aufgerundet, sonst abgerundet.':
            'Noktayı sürükle. Nokta tam ortadaysa ya da ortanın sağındaysa yukarı, değilse aşağı yuvarlanır.',
        // quader5: dikdörtgenler prizması, eğik görünüm, açınım, birim küpler; volume V, surface area A (sözlük), the faces of the net
        'Schrägbild': 'Eğik görünüm', 'Netz': 'Açınım', 'Einheitswürfel': 'Birim küpler', 'Ansicht': 'Görünüm',
        'Länge a (cm)': 'Uzunluk a (cm)', 'Breite b (cm)': 'Genişlik b (cm)', 'Höhe c (cm)': 'Yükseklik c (cm)',
        'hinten': 'arka', 'oben': 'üst', 'vorn': 'ön', 'unten': 'alt', 'links': 'sol', 'rechts': 'sağ',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': 'Karşılıklı yüzler aynı renktedir: Alanları eşittir.',
        'Alle Kanten gleich lang: ein Würfel.': 'Bütün ayrıtlar eşit uzunlukta: bir küp.',
        // sieb5: Eratosthenes kalburu, üstünü çizmek, asal çarpanlarına ayırma
        'Nächster Schritt': 'Sonraki adım', 'Von vorn': 'Baştan',
        'Tippe auf eine Zahl: Du siehst alle ihre Teiler und ihre Zerlegung in Primfaktoren.': 'Bir sayıya dokun: Bütün bölenlerini ve asal çarpanlarına ayrılışını görürsün.',
        'Starte das Sieb mit „Nächster Schritt“.': 'Kalburu “Sonraki adım” ile başlat.',
        'Die 1 ist <b>keine Primzahl</b>: Sie hat nur einen einzigen Teiler.': '1 <b>asal sayı değildir</b>: Yalnızca tek bir böleni vardır.',
        'Die 2 ist die erste Primzahl. Alle ihre Vielfachen 4, 6, 8, … sind gestrichen.': '2 ilk asal sayıdır. Bütün katlarının (4, 6, 8, …) üstü çizildi.',
        'Die 3 ist die nächste Primzahl. Ihre Vielfachen 6, 9, 12, … sind gestrichen.': '3 sonraki asal sayıdır. Katlarının (6, 9, 12, …) üstü çizildi.',
        'Die 5 ist die nächste Primzahl. Gestrichen: 10, 15, 20, …': '5 sonraki asal sayıdır. Üstü çizilenler: 10, 15, 20, …',
        'Die 7 ist die nächste Primzahl. Neu gestrichen: 49, 77, 91 und die anderen Vielfachen.': '7 sonraki asal sayıdır. Yeni üstü çizilenler: 49, 77, 91 ve diğer katları.',
        'Fertig! Die nächste Zahl wäre 11, aber 11 · 11 = 121 liegt schon über 100. Alle übrigen Zahlen sind <b>Primzahlen</b>: Es sind 25 Stück.':
            'Bitti! Sıradaki sayı 11 olurdu ama 11 · 11 = 121 zaten 100\'den büyük. Geriye kalan bütün sayılar <b>asal sayıdır</b>: Tam 25 tane.',
        'Die 1 hat nur sich selbst als Teiler.': '1\'in tek böleni kendisidir.',
        'Zerlegung in Primfaktoren': 'Asal çarpanlarına ayırma',
        // bruch5: pay, payda, sadeleştirme, genişletme; basit / bileşik kesir, tam sayılı kesir (as mathegy6-tr)
        'Kreis': 'Daire', 'Rechteck': 'Dikdörtgen', 'Streifen': 'Şerit', 'Bild': 'Resim', 'Zähler': 'Pay', 'Nenner': 'Payda',
        'weniger': 'azalt', 'mehr': 'artır', 'Erweitern mit 2': '2 ile genişlet', 'mit 3': '3 ile', 'Kürzen': 'Sadeleştir',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            '3/4 gibi kesirler ya da 0,7 gibi ondalık gösterimler yaz; 1\'den büyük sayılar da olur, 3\'e kadar.',
        'Zahlenstrahl mit zwei Zahlen': 'İki sayının gösterildiği sayı doğrusu', 'Zahl A': 'A sayısı', 'Zahl B': 'B sayısı',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': 'Lütfen 0 ile 3 arasında iki sayı yaz, örneğin 3/4 ya da 0,7.',
        // komma5: the reset button
        'Neu': 'Baştan',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            '10 ile çarparken her rakam bir basamak sola, 10\'a bölerken bir basamak sağa kayar. Kısaca: Virgül kayar.',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': 'mümkün değil: Rakamlar tablonun dışına taşar.',
        // mittel5: aritmetik ortalama as fair sharing
        'Ausgleichen': 'Eşitle', 'Neue Werte': 'Yeni değerler', 'Säulen mit dem Mittelwert': 'Aritmetik ortalamayı gösteren sütunlar',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            'Sütunları yukarı ya da aşağı sürükle. “Eşitle” her şeyi adil paylaştırır: Her sütun eşit miktar alır.',
        // winkel5: ölçme ve tahmin, açının kolları, saatin ters yönü; the kinds of angle are a rule below
        'Messen': 'Ölç', 'Schätzen': 'Tahmin et', 'Modus': 'Mod', 'Deine Schätzung': 'Tahminin', 'Schätzung in Grad': 'Derece cinsinden tahmin',
        'Neuer Winkel': 'Yeni açı', 'Bitte eine Zahl eingeben.': 'Lütfen bir sayı yaz.', 'Ausgezeichnet': 'Mükemmel',
        'Zieh am Ende des zweiten Schenkels. Gemessen wird gegen den Uhrzeigersinn, vom liegenden Schenkel aus.':
            'İkinci kolun ucunu sürükle. Ölçüm, yatay koldan başlayarak saatin ters yönünde yapılır.',
        'Wie groß ist dieser Winkel? Schätze, ohne zu messen, und tippe auf „Prüfen“.': 'Bu açının ölçüsü kaç derece? Ölçmeden tahmin et ve “Kontrol et” tuşuna dokun.',
        // winkelpaare5: ters açılar, komşu bütünler açılar, yöndeş açılar, iç ters açılar (mathegy6-tr)
        'Scheitelwinkel': 'Ters açılar', 'Nebenwinkel': 'Komşu bütünler açılar', 'Stufenwinkel': 'Yöndeş açılar', 'Wechselwinkel': 'İç ters açılar',
        'Winkelpaar': 'Açı çifti', 'Anderes Paar': 'Başka çift', 'h kippen': 'h doğrusunu eğ',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            's doğrusunu döndürmek için üzerindeki noktayı sürükle. “h doğrusunu eğ” ile g ve h artık paralel olmaz.',
        'Zwei Geraden g und h, geschnitten von s': 's doğrusunun kestiği iki doğru: g ve h',
        // koord5: koordinat sistemi, ızgara noktaları, paralel ve dik
        'Geraden ein/aus': 'Doğruları göster/gizle', 'Finde den Punkt': 'Noktayı bul', 'Koordinatensystem mit vier Punkten': 'Dört noktalı koordinat sistemi',
        'Zieh die Punkte. Sie rasten auf den Gitterpunkten ein. Erst nach rechts (x), dann nach oben (y).':
            'Noktaları sürükle. Noktalar ızgara noktalarına oturur. Önce sağa (x), sonra yukarı (y).',
        'g ∥ h: Die Geraden sind <b>parallel</b>, sie schneiden sich nie.': 'g ∥ h: Doğrular <b>paraleldir</b>, hiç kesişmezler.',
        'g ⊥ h: Die Geraden stehen <b>senkrecht</b> aufeinander.': 'g ⊥ h: Doğrular birbirine <b>diktir</b>.',
        'g und h sind weder parallel noch senkrecht. Versuche, sie parallel oder senkrecht zu stellen.':
            'g ve h ne paralel ne de diktir. Onları paralel ya da dik olacak şekilde yerleştirmeye çalış.',
        // spiegel5: yansıma, öteleme, döndürme (around the centre O, German Z), simetri ekseni, bilmece
        'Spiegelung': 'Yansıma', 'Verschiebung': 'Öteleme', 'Drehung': 'Döndürme', 'Rätsel': 'Bilmece', 'Bewegung': 'Dönüşüm',
        'Achse senkrecht': 'Dikey eksen', 'waagerecht': 'yatay', 'schräg': 'eğik', 'Achse': 'Eksen', 'Drehwinkel': 'Dönme açısı',
        'Neues Rätsel': 'Yeni bilmece',
        'Zieh an der Spiegelachse. Jeder Bildpunkt liegt auf der Senkrechten zur Achse, gleich weit von ihr entfernt.':
            'Simetri eksenini sürükle. Her görüntü noktası, eksene dik doğru üzerinde ve eksene aynı uzaklıktadır.',
        'Zieh an der Pfeilspitze: Jeder Punkt wird um denselben Pfeil verschoben.': 'Okun ucunu sürükle: Her nokta aynı ok kadar ötelenir.',
        'Stell den Drehwinkel ein. Gedreht wird gegen den Uhrzeigersinn um den Punkt Z.': 'Dönme açısını ayarla. Şekil O noktası etrafında saatin ters yönünde döndürülür.',
        'Welche Bewegung bringt die gelbe Figur auf die grüne?': 'Hangi dönüşüm sarı şekli yeşil şeklin üzerine getirir?',
        'Figur und Bildfigur im Koordinatensystem': 'Koordinat sisteminde şekil ve görüntüsü',
        'Tippe auf deine Antwort.': 'Cevabına dokun.',
        'Die Bildfigur ist gleich groß, aber <b>umgeklappt</b>: Der Umlaufsinn A → B → C → D dreht sich um.':
            'Görüntü aynı büyüklüktedir ama <b>ters çevrilmiştir</b>: A → B → C → D dolaşım yönü tersine döner.',
        'Jeder Punkt bleibt gleich weit von Z entfernt. Die Figur wird nicht umgeklappt.': 'Her nokta O noktasına aynı uzaklıkta kalır. Şekil ters çevrilmez.',
        // symmetrie5: örüntü atölyesi ("Leeren" as in gy11lk-stoch)
        'Achse waagerecht': 'Yatay eksen', 'zwei Achsen': 'iki eksen', 'Punkt': 'Nokta', 'Symmetrie': 'Simetri', 'Leeren': 'Boşalt',
        'Muster-Werkstatt': 'Örüntü atölyesi',
        'Tippe auf Kästchen, um sie zu färben. Die gespiegelten Kästchen färben sich von selbst mit.':
            'Boyamak için karelere dokun. Yansıyan kareler kendiliğinden boyanır.',
        // rechteck5: alan A ve çevre Ç (the perimeter letter is a rule below), parçalama ya da tamamlama
        'Zusammengesetzte Figur': 'Bileşik şekil', 'Figur': 'Şekil', 'Zerlegen': 'Parçala', 'Ergänzen': 'Tamamla', 'Weg': 'Yol',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.': 'Köşeyi sürükle. Bir kare 1 cm uzunluğunda ve 1 cm genişliğindedir, yani alanı 1 cm²\'dir.',
        'Ein Quadrat: alle vier Seiten gleich lang.': 'Bir kare: Dört kenarın hepsi eşit uzunlukta.',
        'Zerlegen in zwei Rechtecke:': 'İki dikdörtgene parçala:',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': 'Büyük dikdörtgene tamamla ve eksik parçayı çıkar:',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            'Şaşırtıcı: Çevre, bütün dikdörtgenin çevresi kadardır, çünkü basamak eksik kenarlar kadar uzundur.',
        // einheiten5: birimler merdiveni (uzunluk, kütle, zaman, alan, hacim); the SI symbols stay (sözlük)
        'Länge': 'Uzunluk', 'Masse': 'Kütle', 'Zeit': 'Zaman', 'Fläche': 'Alan', 'Volumen': 'Hacim', 'Größe': 'Büyüklük',
        'Wert': 'Değer', 'von Einheit': 'başlangıç birimi', 'in Einheit': 'hedef birim', 'in': '→',
        'Bitte eine Zahl eingeben, zum Beispiel 3,5.': 'Lütfen bir sayı yaz, örneğin 3,5.',
        'Gleiche Einheit, nichts zu tun.': 'Aynı birim, yapılacak bir şey yok.',
        // zahlschrift5: Mısır, Roma, Maya rakamları, ikilik sistem
        'Ägypten': 'Mısır', 'Rom': 'Roma', 'Zweiersystem': 'İkilik sistem', 'Zahlschrift': 'Sayı yazısı', 'Zahl': 'Sayı',
        'eins weniger': 'bir eksik', 'eins mehr': 'bir fazla',
        // linien5: Adam Ries'in çizgili hesap tahtası ve hesap pulları; dizmek, eklemek, gruplamak
        'erste Zahl': 'birinci sayı', 'zweite Zahl': 'ikinci sayı',
        'Legen': 'Diz', 'Dazulegen': 'Ekle', 'Bündeln': 'Grupla', 'Alles bündeln': 'Hepsini grupla',
        'Fünf Pfennige auf einer Linie werden zu einem Pfennig im Feld darüber, zwei Pfennige in einem Feld zu einem auf der nächsten Linie. So rechnete man vor 500 Jahren.':
            'Bir çizgideki beş pul, üstündeki aralıkta bir pul olur; bir aralıktaki iki pul, bir sonraki çizgide bir pul olur. 500 yıl önce böyle hesap yapılırdı.',
        'Fertig gebündelt. Jetzt kann man das Ergebnis ablesen.': 'Gruplama bitti. Şimdi sonuç okunabilir.',
        'Rot markiert: Hier muss noch gebündelt werden.': 'Kırmızıyla işaretli yerde hâlâ gruplama yapılmalı.',
        'Linienbrett mit Rechenpfennigen': 'Hesap pullarıyla çizgili hesap tahtası',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-21 mathegy5-tr:
        // stellenwert5 (the number in words is the tr0 rule)
        ['Als Zehnerbruch: ', 'Ondalık kesir olarak: '],
        // zahlenstrahl5
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'Rakam 5, 6, 7, 8 ya da 9 ise <b>yukarı yuvarlanır</b>.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'Rakam 0, 1, 2, 3 ya da 4 ise <b>aşağı yuvarlanır</b>.'],
        // quader5
        ['Alle 12 Kanten zusammen: ', '12 ayrıtın toplam uzunluğu: '],
        // bruch5: basit / bileşik kesir, tam sayılı kesir, ondalık gösterim
        ['Null Teile: der Bruch hat den Wert 0.', 'Sıfır parça: Kesrin değeri 0.'],
        ['Ein <b>echter Bruch</b>: weniger als ein Ganzes.', 'Bir <b>basit kesir</b>: bir bütünden az.'],
        ['Genau <b>ein Ganzes</b>.', 'Tam <b>bir bütün</b>.'],
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', 'Bir <b>bileşik kesir</b>: bir bütünden fazla'],
        [', als gemischte Zahl $', ', tam sayılı kesir olarak $'],
        ['Der Bruch lässt sich nicht weiter kürzen.', 'Kesir daha fazla sadeleştirilemez.'],
        ['Als Dezimalzahl: ', 'Ondalık gösterimi: '], [' · in Prozent: ', ' · yüzde olarak: '],
        ['Als Dezimalzahl ungefähr ', 'Ondalık gösterimi yaklaşık '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '. Paydanın 2 ve 5\'ten başka bir asal çarpanı var, bu yüzden ondalık gösterim bitmez.'],
        // bruchstrahl5
        ['$ und $', '$ ve $'], ['Jetzt vergleicht man nur die Zähler: ', 'Şimdi yalnızca paylar karşılaştırılır: '],
        ['Als Dezimalzahlen: ', 'Ondalık gösterimler: '], ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '. Sayı doğrusunda daha sağdaki sayı daha büyüktür.'],
        // mittel5
        ['Mittelwert', 'Ortalama'], ['Summe: ', 'Toplam: '], ['Geteilt durch die Anzahl: ', 'Sayıların adedine bölünür: '],
        ['Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).', 'Çizginin üstünde kalan kısım (gri kesikli) boşlukları (sarı) tam olarak doldurur.'],
        // winkel5
        ['Deine Schätzung: ', 'Tahminin: '],
        // winkelpaare5: the rule under the picture
        ['Scheitelwinkel liegen sich am selben Schnittpunkt gegenüber. Sie sind <b>immer gleich groß</b>.',
            'Ters açılar aynı kesişim noktasında karşı karşıya bulunur. Ölçüleri <b>her zaman eşittir</b>.'],
        ['Nebenwinkel liegen am selben Schnittpunkt nebeneinander und bilden zusammen einen gestreckten Winkel: Sie ergänzen sich <b>immer zu 180°</b>.',
            'Komşu bütünler açılar aynı kesişim noktasında yan yana bulunur ve birlikte bir doğru açı oluşturur: Ölçülerinin toplamı <b>her zaman 180°</b>.'],
        ['Stufenwinkel liegen an verschiedenen Schnittpunkten auf derselben Seite von s und derselben Seite der Geraden. ',
            'Yöndeş açılar farklı kesişim noktalarında, s doğrusunun aynı tarafında ve doğruların aynı tarafında bulunur. '],
        ['Wechselwinkel liegen an verschiedenen Schnittpunkten auf verschiedenen Seiten von s und zwischen den Geraden. ',
            'İç ters açılar farklı kesişim noktalarında, s doğrusunun farklı taraflarında ve iki doğrunun arasında bulunur. '],
        ['An <b>parallelen</b> Geraden sind sie <b>gleich groß</b>.', 'Doğrular <b>paralel</b> ise ölçüleri <b>eşittir</b>.'],
        ['Weil g und h <b>nicht parallel</b> sind, sind sie verschieden groß.', 'g ve h <b>paralel olmadığı</b> için ölçüleri farklıdır.'],
        // spiegel5
        ['Spiegelachse ', 'Simetri ekseni '],
        ['Tipp: Ist die Figur umgeklappt, ist es eine Spiegelung. Zeigen alle Seiten in dieselbe Richtung wie vorher, ist es eine Verschiebung.',
            'İpucu: Şekil ters çevrilmişse bu bir yansımadır. Bütün kenarlar önceki yönlerini koruyorsa bu bir ötelemedir.'],
        // einheiten5
        ['Rechnung: ', 'İşlem: '],
        ['Treppe hinunter zur kleineren Einheit: Die Maßzahl wird größer, man <b>multipliziert</b>.', 'Merdivenden aşağı, daha küçük birime: Sayı büyür, <b>çarparız</b>.'],
        ['Treppe hinauf zur größeren Einheit: Die Maßzahl wird kleiner, man <b>dividiert</b>.', 'Merdivenden yukarı, daha büyük birime: Sayı küçülür, <b>böleriz</b>.'],
        ['Bei Flächen ist die Umrechnungszahl immer 100.', 'Alan ölçülerinde dönüştürme sayısı her zaman 100\'dür.'],
        ['Bei Volumen ist die Umrechnungszahl immer 1000.', 'Hacim ölçülerinde dönüştürme sayısı her zaman 1000\'dir.'],
        ['Achtung: Bei der Zeit gibt es keine Zehnerschritte.', 'Dikkat: Zaman ölçüleri 10\'ar katlı adımlarla ilerlemez.'],
        // zahlschrift5: the Egyptian signs çizgi, kemer, ip, nilüfer (as the chapter S)
        ['Jedes Zeichen wird so oft hingeschrieben, wie es gebraucht wird. Die Reihenfolge ist egal, eine Null braucht man nicht. Strich 1, Fessel 10, Seil 100, Lotus 1000.',
            'Her işaret gerektiği kadar yazılır. Sıra önemli değildir, sıfıra gerek yoktur. Çizgi 1, kemer 10, ip 100, nilüfer 1000.'],
        ['I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, XC = 90, CM = 900.',
            'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Küçük bir işaret büyük bir işaretin önündeyse çıkarılır: IV = 4, XC = 90, CM = 900.'],
        ['Die Maya zählten mit Zwanzigern. Punkt = 1, Strich = 5. Von unten nach oben ist jede Stufe zwanzigmal so viel wert. Für eine leere Stufe hatten sie ein Zeichen für die Null, die Muschel.',
            'Mayalar yirmişerli gruplarla sayardı. Nokta = 1, çizgi = 5. Aşağıdan yukarıya her basamağın değeri bir alttakinin yirmi katıdır. Boş bir basamak için sıfırı gösteren bir işaretleri vardı: deniz kabuğu.'],
        ['Im Zweiersystem gibt es nur die Ziffern 0 und 1. Jede Stelle ist doppelt so viel wert wie die rechts daneben. So rechnen Computer.',
            'İkilik sistemde yalnızca 0 ve 1 rakamları vardır. Her basamağın değeri sağındakinin iki katıdır. Bilgisayarlar böyle hesaplar.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // the numbers in words of the helper wort() (stellenwert5), as Turkish writes them (TDK: every number word apart, "bin"
        // without "bir", "bir milyon", "bir milyar": dört milyon yedi yüz otuz sekiz bin iki yüz on altı); a decimal number is read
        // the Turkish school way (MEB), "üç tam binde kırk yedi" for 3,047, not digit by digit; read from the number above the words
        ...(() => {
            const U = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
            const T = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
            const u1000 = n => [Math.floor(n / 100) ? (Math.floor(n / 100) > 1 ? U[Math.floor(n / 100)] + ' ' : '') + 'yüz' : '',
                T[Math.floor(n / 10) % 10], U[n % 10]].filter(Boolean).join(' ');
            const words = n => {
                if (!n) return 'sıfır';
                const g = [0, 1, 2, 3].map(k => Math.floor(n / Math.pow(1000, k)) % 1000), p = [];
                if (g[3]) p.push(u1000(g[3]) + ' milyar');
                if (g[2]) p.push(u1000(g[2]) + ' milyon');
                if (g[1]) p.push((g[1] === 1 ? '' : u1000(g[1]) + ' ') + 'bin');
                if (g[0]) p.push(u1000(g[0]));
                return p.join(' ');
            };
            const num = s => +s.replace(/[\s. ]/g, '');
            const G = '\\d[\\d\\u202f ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + words(num(n))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:,\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split(',');
                    return a + n + b + 'Okunuşu: ' + words(num(i)) + (f ? ' tam ' + ['onda', 'yüzde', 'binde'][f.length - 1] + ' ' + words(+f) : '');
                }],
            ];
        })(),
        // points in the plain text of the widgets (koord5, spiegel5): A(2 | 1) → A(2, 1), with a decimal comma A(1,5; 2), as Turkish
        // schools write them (the TeX points $P(2 \mid 3)$ are the rule of js/buch-tr.js)
        [/\(([-−]?\d+(?:,\d+)?) \| ([-−]?\d+(?:,\d+)?)\)/g, (m, x, y) => '(' + x + (/,/.test(x + y) ? '; ' : ', ') + y + ')'],
        // ortaokul notation (MEB): the division sign ÷ in the plain text of the widgets ("24,5 : 10 =", "30 : 5 = 6", "İşlem: 3500 : 1000");
        // a formula in $…$ is left alone (on pages that load gy6 its tr0 rule writes \div there, and its phrase keys expect it)
        [/\$[^$]*\$|(\d) : (?=\d)/g, (m, d) => d === undefined ? m : d + ' ÷ '],
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-21 mathegy5-tr:
        // stellenwert5: the column letters of the basamak tablosu, Y O B (yüzler, onlar, birler) in every bölük as Turkish tables
        // write them; the tables with a comma (stellenwert5 dezimal, komma5) get a row of bölük heads BİN. / BİNLER, BİRLER, ONDALIK
        // above Y O B and o y b (onda birler, yüzde birler, binde birler) - only inside these tables
        [/<table class="g5-sw">[\s\S]*?<\/table>/g, t => {
            const P = { Mrd: 'B', HM: 'Y', ZM: 'O', M: 'B', HT: 'Y', ZT: 'O', T: 'B', H: 'Y', Z: 'O', E: 'B' };
            return t.replace(/(<th[^>]*>)(Mrd|HM|ZM|M|HT|ZT|T|H|Z|E)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/<table class="g5-sw g5-sw-dez">([\s\S]*?)<\/table>/g, (m, body) => {
            const P = { ZT: 'O', T: 'B', H: 'Y', Z: 'O', E: 'B', z: 'o', h: 'y', t: 'b' };
            const n = [0, 0, 0];
            body = body.replace(/(<th[^>]*>)(ZT|T|H|Z|E|z|h|t)(<\/th>)/g, (x, a, k, b) => { n[/^(ZT|T)$/.test(k) ? 0 : /^[HZE]$/.test(k) ? 1 : 2]++; return a + P[k] + b; });
            const g = (c, w) => c ? '<th colspan="' + c + '">' + w + '</th>' : '';
            return '<table class="g5-sw g5-sw-dez"><tr class="g5-sw-g">' + g(n[0], n[0] > 1 ? 'BİNLER' : 'BİN.') + g(n[1], 'BİRLER') + g(n[2], 'ONDALIK') + '</tr>' + body + '</table>';
        }],
        [/Das sind (\d+) Stellen\./, 'Bu sayı $1 basamaklıdır.'], [/Das ist 1 Stelle\./, 'Bu sayı 1 basamaklıdır.'],
        // zahlenstrahl5: en yakın onluğa, yüzlüğe … yuvarlandı
        [/Gerundet auf (Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)\. Entscheidend ist die Ziffer rechts davon: /, (m, p) => 'En yakın ' +
            ({ 'Zehner': 'onluğa', 'Hunderter': 'yüzlüğe', 'Tausender': 'binliğe', 'Zehntausender': 'on binliğe',
                'Hunderttausender': 'yüz binliğe', 'Millionen': 'milyonluğa' })[p] + ' yuvarlandı. Sağındaki rakam karar verir: '],
        [/^Zahlenstrahl mit der Zahl (.+) zwischen (.+) und (.+)$/, '$2 ile $3 arasındaki $1 sayısını gösteren sayı doğrusu'],
        // quader5: the surface area A (German O), the aria label, the layers of unit cubes
        [/<p class="g5-big">O = /g, '<p class="g5-big">A = '], [/\$O = 2 \\cdot \(ab \+ ac \+ bc\)/g, '$$A = 2 \\cdot (ab + ac + bc)'],
        [/^Quader (\d+) mal (\d+) mal (\d+)$/, 'Ayrıtları $1, $2 ve $3 birim olan dikdörtgenler prizması'],
        [/(\d+) Schicht(?:en)? mit je (\d+) · (\d+) = (\d+) Würfeln\./g, 'Her birinde $2 · $3 = $4 küp olan $1 katman.'],
        // sieb5: the divisors of the tapped number, "N bir asal sayıdır"
        [/<b>Teiler von (\d+):<\/b> (.*?) \((\d+) Stück\)/, '<b>$1 sayısının bölenleri:</b> $2 ($3 tane)'],
        [/(\d+) ist eine Primzahl<\/span>: genau zwei Teiler, 1 und (\d+)\./, '$1 bir asal sayıdır</span>: Tam iki böleni var, 1 ve $2.'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => z + '/' + n + ' kesrinin ' +
            ({ 'Kreis': 'daire', 'Streifen': 'şerit', 'Rechteck': 'dikdörtgen' })[f] + ' modeli'],
        [/, genau (\d+) Ganze\./, ', tam olarak $1 bütün.'],
        [/Kürzen mit (\d+) ergibt (\$[^$]*\$)\./, '$1 ile sadeleştirince $2 elde edilir.'],
        // bruchstrahl5
        [/Auf denselben Nenner (\d+) gebracht: /, 'Paydalar $1 olacak şekilde eşitlendi: '],
        // komma5: ÷ on the division buttons (": 10"); the line "24,5 : 10 =" gets its ÷ from the tr0 rule
        [/(<button type="button" class="b-btn" data-o="d" data-k="\d+">): /g, '$1÷ '],
        // winkel5: the kinds of angle (dar, dik, geniş, doğru, tam açı; sıfır açı; refleks açı between 180° and 360°)
        ...(() => {
            const K = { 'Nullwinkel': 'sıfır açı', 'spitzer Winkel': 'dar açı', 'rechter Winkel': 'dik açı', 'stumpfer Winkel': 'geniş açı',
                'gestreckter Winkel': 'doğru açı', 'überstumpfer Winkel': 'refleks açı', 'Vollwinkel': 'tam açı' };
            const KS = Object.keys(K).join('|');
            return [
                [new RegExp('<p>Ein <b>(' + KS + ')</b>(: )?'), (m, k, c) => '<p>Bir <b>' + K[k] + '</b>' + (c ? ': ' : '')],
                [new RegExp('Es ist ein (' + KS + ')\\.'), (m, k) => 'Bu bir ' + K[k] + '.'],
            ];
        })(),
        [/Tipp zum Messen: Miss den Rest bis zum Vollwinkel, (\d+)°, und rechne 360° − (\d+)°\./,
            'Ölçme ipucu: Tam açıya kalan $1°\'yi ölç ve 360° − $2° işlemini yap.'],
        [/, nur (\d+)° daneben!/, ', yalnızca $1° fark var!'], [/Gut, (\d+)° daneben\./, 'İyi, $1° fark var.'],
        [/(\d+)° daneben\. Vergleiche mit 90° und 180°: Wo liegt der Winkel dazwischen\?/, '$1° fark var. 90° ve 180° ile karşılaştır: Açı bunlara göre nerede?'],
        [/^Winkel von (\d+) Grad$/, '$1 derecelik açı'],
        // winkel5: the vertex K (köşe, German S for Scheitel) - the label after the white vertex dot of this widget only
        [/(r="5" fill="#e8edf5"\/><text class="g-pt"[^>]*>)S(<\/text>)/g, '$1K$2'],
        // winkelpaare5: "g und h sind (nicht) parallel."
        [/g und h sind (nicht )?parallel\./g, (m, n) => 'g ve h ' + (n ? 'paralel değildir.' : 'paraleldir.')],
        // koord5: the sentences around a point (the tr0 rule has already written it as (3, 4))
        [/<\/span> geht durch A und B, (<span[^>]*>h<\/span>) durch C und D\./, '</span> doğrusu A ve B\'den, $1 doğrusu C ve D\'den geçer.'],
        [/Getroffen! A liegt auf (\([^)]*\))\./, 'Buldun! A, $1 noktasında.'],
        [/<b>Aufgabe:<\/b> Zieh A auf den Punkt (\([^)]*\))\./, '<b>Görev:</b> A noktasını $1 noktasına sürükle.'],
        // spiegel5: the steps of a translation, the oblique axis, the centre O (the label Z of this widget only: cyan, 13px), the quiz answer
        [/Jeder Punkt wandert (\d+) nach (links|rechts) und (\d+) nach (unten|oben)\./, (m, a, lr, b, du) => 'Her nokta ' + a + ' birim ' +
            (lr === 'links' ? 'sola' : 'sağa') + ' ve ' + b + ' birim ' + (du === 'oben' ? 'yukarı' : 'aşağı') + ' gider.'],
        [/schräg durch (\([^)]*\))/, '$1 noktasından geçen eğik doğru'],
        [/Drehung um Z(\([^)]*\)) um (\d+)°\./, 'O$1 noktası etrafında $2° döndürme.'],
        [/(<text class="g-pt"[^>]*style="fill:#7fd8ee;font-size:13px">)Z(<\/text>)/g, '$1O$2'],
        [/(Richtig, es ist|Nicht ganz\. Es ist) eine (Spiegelung|Verschiebung|Drehung)\./, (m, p, k) => (p[0] === 'R' ? 'Doğru, bu bir ' : 'Tam değil. Bu bir ') +
            ({ 'Spiegelung': 'yansımadır', 'Verschiebung': 'ötelemedir', 'Drehung': 'döndürmedir' })[k] + '.'],
        // symmetrie5: the colours
        [/^Farbe (\d)$/, 'Renk $1'],
        // rechteck5: the perimeter Ç (German u), the rows of unit squares, the total, the aria label
        [/<p class="g5-big">u = /g, '<p class="g5-big">Ç = '], [/\$u = 2 \\cdot a/g, '$$\\text{Ç} = 2 \\cdot a'],
        [/Das ist 1 Reihe mit (\d+) Kästchen\./, '1 sırada $1 kare var.'],
        [/Das sind (\d+) Reihen mit je (\d+) Kästchen\./, '$1 sıranın her birinde $2 kare var.'],
        [/<p>Zusammen (\d+) cm²/, '<p>Toplam $1 cm²'],
        [/^Rechteck aus (\d+) Einheitsquadraten$/, '$1 birim kareden oluşan dikdörtgen'],
        // einheiten5: ÷ on the steps (": 1000"), the aria label of the stairs
        [/(<text[^>]*>): (?=\d)/g, '$1÷ '],
        [/^Einheitentreppe (Länge|Masse|Zeit|Fläche|Volumen)$/, (m, k) =>
            ({ 'Länge': 'Uzunluk', 'Masse': 'Kütle', 'Zeit': 'Zaman', 'Fläche': 'Alan', 'Volumen': 'Hacim' })[k] + ' birimleri merdiveni'],
        // zahlschrift5: the aria label
        [/^Die Zahl (\d+) in (aegypten|rom|maya|binaer)$/, (m, v, k) =>
            ({ aegypten: 'Mısır rakamlarıyla', rom: 'Roma rakamlarıyla', maya: 'Maya rakamlarıyla', binaer: 'İkilik sistemde' })[k] + ' ' + v + ' sayısı'],
        // linien5
        [/Fünf Pfennige auf der Linie (\d[\d  ]*) werden zu einem im Feld (\d[\d  ]*)\./, '$1 çizgisindeki beş pul, $2 aralığında bir pul olur.'],
        [/Zwei Pfennige im Feld (\d[\d  ]*) werden zu einem auf der Linie (\d[\d  ]*)\./, '$1 aralığındaki iki pul, $2 çizgisinde bir pul olur.'],
        [/(\d[\d  ]*) ist gelegt\./, '$1 dizildi.'],
        [/(\d[\d  ]*) dazugelegt\. Jetzt muss gebündelt werden\./, '$1 eklendi. Şimdi gruplanmalı.'],
    ]
});
