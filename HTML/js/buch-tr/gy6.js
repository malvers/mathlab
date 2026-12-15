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
        // proportional6: doğru orantılı / ters orantılı
        'direkt proportional': 'doğru orantılı', 'indirekt proportional': 'ters orantılı', 'keins von beiden': 'hiçbiri',
        'Äpfel': 'Elma', 'Kuchen': 'Kek', 'Taxi': 'Taksi', 'Beispiel': 'Örnek',
        'Masse in kg': 'Kütle (kg)', 'Personen': 'Kişi', 'Stück pro Person': 'Kişi başı dilim', 'Strecke in km': 'Yol (km)',
        // dreisatz6 (the amounts with their unit, "4 Pumpen", and the arrows "↓ : 3" are rules below)
        'Pumpen': 'Pompa', 'Hefte': 'Defter', 'Futter': 'Yem', 'Antwort:': 'Cevap:',
        '3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?': '3 kg elma 7,50 €. 5 kg kaç avro?',
        '4 Pumpen leeren ein Becken in 6 Stunden. Wie lange brauchen 3 Pumpen?': '4 pompa bir havuzu 6 saatte boşaltıyor. 3 pompa ne kadar sürede boşaltır?',
        '5 Hefte kosten 4 €. Wie viel kosten 8 Hefte?': '5 defter 4 €. 8 defter kaç avro?',
        'Ein Futtervorrat reicht für 12 Kaninchen 10 Tage. Wie lange reicht er für 8 Kaninchen?': 'Bir yem stoku 12 tavşana 10 gün yetiyor. 8 tavşana ne kadar yeter?',
        '5 kg Äpfel kosten 12,50 €.': '5 kg elma 12,50 €.', '3 Pumpen brauchen 8 Stunden.': '3 pompa 8 saatte boşaltır.',
        '8 Hefte kosten 6,40 €.': '8 defter 6,40 €.', 'Für 8 Kaninchen reicht das Futter 15 Tage.': 'Yem 8 tavşana 15 gün yeter.',
        'Schritt 1: Schreib auf, was du weißt.': '1. adım: Bildiklerini yaz.', 'Schritt 3: Rechne auf die gesuchte Menge hoch.': '3. adım: Aranan miktara çık.',
        // winkelsumme6
        'Dreieck': 'Üçgen', 'Beweisfigur': 'İspat şekli', 'Ansicht': 'Görünüm',
        'Dreieck mit seinen Innenwinkeln': 'İç açılarıyla bir üçgen',
        'Dreieck mit seinen Innenwinkeln und der Parallelen durch C': 'İç açıları ve C\'den geçen paraleliyle bir üçgen',
        'Zieh an den Ecken. Die Winkel ändern sich, ihre Summe bleibt. Die Werte sind auf ganze Grad gerundet.':
            'Köşelerden çek. Açılar değişir, toplamları aynı kalır. Değerler tam dereceye yuvarlanmıştır.',
        // konstruktion6: the Turkish congruence cases KKK, KAK, AKA (K kenar, A açı); KKA = two sides and the angle opposite the larger one (German SsW)
        'sss': 'KKK', 'sws': 'KAK', 'wsw': 'AKA', 'SsW': 'KKA', 'www': 'AAA', 'Gegeben': 'Verilen',
        'Seite $a$': 'Kenar $a$', 'Seite $b$': 'Kenar $b$', 'Seite $c$': 'Kenar $c$',
        'Winkel $\\alpha$': 'Açı $\\alpha$', 'Winkel $\\beta$': 'Açı $\\beta$', 'Seite $a$ gegenüber $\\alpha$': '$\\alpha$ karşısındaki kenar $a$',
        'Genau ein Dreieck.': 'Tam olarak bir üçgen.', 'Kein Dreieck.': 'Üçgen yok.', 'Zwei Dreiecke.': 'İki üçgen.',
        'Unendlich viele Dreiecke.': 'Sonsuz sayıda üçgen.',
        'Die Kreise um $A$ mit $r = b$ und um $B$ mit $r = a$ schneiden sich oberhalb von $c$ in genau einem Punkt.':
            '$A$ merkezli $r = b$ ve $B$ merkezli $r = a$ yarıçaplı çemberler $c$\'nin üstünde tam olarak bir noktada kesişir.',
        'Auf dem Schenkel von $\\alpha$ trägt man $b$ ab. Der Endpunkt ist $C$.': '$\\alpha$\'nın kolu üzerinde $b$ uzunluğu ölçülür. Bitiş noktası $C$\'dir.',
        'Der Kreis um $B$ schneidet den Schenkel zweimal. Die Angaben legen das Dreieck nicht fest.':
            '$B$ merkezli çember kolu iki kez keser. Bilgiler üçgeni tek türlü belirlemez.',
        'Die gegenüberliegende Seite $a$ ist die größere: $a \\geq c$.': 'Karşıdaki kenar $a$ daha büyüktür: $a \\geq c$.',
        'Der Kreis berührt den Schenkel nur.': 'Çember kola yalnızca teğettir.',
        'Der Kreis um $B$ erreicht den Schenkel nicht.': '$B$ merkezli çember kola ulaşmaz.',
        'Alle haben dieselbe Form, aber verschiedene Größen. Drei Winkel legen kein Dreieck fest.':
            'Hepsinin biçimi aynı, ama büyüklükleri farklı. Üç açı bir üçgeni belirlemez.',
        'Den dritten Winkel kennt man ohnehin: $\\gamma = 180^\\circ - \\alpha - \\beta$. Es fehlt eine Länge.':
            'Üçüncü açı zaten bilinir: $\\gamma = 180^\\circ - \\alpha - \\beta$. Bir uzunluk eksiktir.',
        // seitenwinkel6
        'Dreieck aus drei Stäben': 'Üç çubuktan bir üçgen', 'Die Stäbe ergeben kein Dreieck': 'Çubuklar bir üçgen oluşturmuyor',
        // linien6 (Turkish letters: O for the centre of the circumscribed circle, G for the centroid; rules below)
        'Mittelsenkrechten': 'Kenar orta dikmeler', 'Winkelhalbierende': 'Açıortaylar', 'Höhen': 'Yükseklikler', 'Seitenhalbierende': 'Kenarortaylar', 'Linien': 'Doğrular',
        // flaeche6: deltoid for the German Drachenviereck; g (taban) and h (yükseklik) stay, as the picture draws them
        'Parallelogramm': 'Paralelkenar', 'Trapez': 'Yamuk', 'Drachenviereck': 'Deltoid', 'Figur': 'Şekil',
        'Grundseite $g$': 'Taban $g$', 'Höhe $h$': 'Yükseklik $h$', 'Diagonale $e$': 'Köşegen $e$', 'Diagonale $f$': 'Köşegen $f$',
        'Zerlegen und verschieben': 'Parçala ve kaydır',
        // vierecke6 ("gleichschenkliges" / "Trapez" in two lines: "ikizkenar yamuk" keeps the order; the sentence is a rule below)
        'Quadrat': 'Kare', 'Rechteck': 'Dikdörtgen', 'Raute': 'Eşkenar dörtgen', 'Viereck': 'Dörtgen', 'gleichschenkliges': 'ikizkenar',
        'gleichschenkliges Trapez': 'İkizkenar yamuk', 'Haus der Vierecke': 'Dörtgenler evi',
        'parallele Seiten': 'paralel kenarlar', 'gleich lange Seiten': 'eşit kenarlar', 'rechte Winkel': 'dik açılar', 'Symmetrieachsen': 'simetri eksenleri',
        'Diagonalen halbieren sich': 'köşegenler birbirini ortalar', 'Diagonalen senkrecht': 'köşegenler dik', 'Diagonalen gleich lang': 'köşegenler eşit',
        '2 Paare': '2 çift', '1 Paar': '1 çift', 'alle vier': 'dördü de', 'je zwei gegenüber': 'karşılıklı ikişer', 'keine nötig': 'gerekmez',
        'keins nötig': 'gerekmez', 'die beiden Schenkel': 'iki yan kenar', 'je zwei benachbarte': 'komşu ikişer',
        'nur eine die andere': 'yalnızca biri diğerini', 'mindestens 1': 'en az 1', 'ja': 'evet', 'nein': 'hayır',
        'Das <b>Viereck</b> steht ganz unten: Es braucht nur vier Ecken und vier Seiten, sonst nichts.':
            '<b>Dörtgen</b> en alttadır: Yalnızca dört köşeye ve dört kenara ihtiyacı vardır, başka hiçbir şeye.',
        'Tipp auf ein Viereck im Haus. Was weiter unten steht, ist allgemeiner, was weiter oben steht, hat mehr Eigenschaften.':
            'Evdeki bir dörtgene dokun. Aşağıda olan daha geneldir, yukarıda olanın daha çok özelliği vardır.',
        // prisma6 (eğik görünüm = Schrägbild, açınım = Netz; G taban alanı stays, M → A_y, O → A, u → Ç as in sözlük tr-1)
        'Dreiecksprisma': 'Üçgen prizma', 'Quader': 'Dikdörtgenler prizması', 'Trapezprisma': 'Yamuk prizma', 'Sechseckprisma': 'Altıgen prizma',
        'Schrägbild': 'Eğik görünüm', 'Netz': 'Açınım', 'Prisma': 'Prizma',
        'Grundkante $a$': 'Taban ayrıtı $a$', 'Höhe $h$ des Prismas': 'Prizmanın yüksekliği $h$',
        // kreisdiagramm6: the survey "okula nasıl geliyorsun?"
        'zu Fuß': 'yürüyerek', 'Fahrrad': 'bisiklet', 'Bus oder Bahn': 'otobüs ya da tren', 'Auto': 'araba', 'Anteil': 'Pay', 'Winkel': 'Açı', 'zusammen': 'toplam',
        // sieb6 and primfaktor6 (ggT = EBOB, kgV = EKOK as in Turkish schools)
        'Nächste Primzahl': 'Sonraki asal sayı', 'Alle Schritte': 'Bütün adımlar',
        '1 ist keine Primzahl: Sie hat nur einen Teiler. Tipp auf „Nächste Primzahl“.': '1 asal sayı değildir: Yalnızca bir böleni vardır. “Sonraki asal sayı”ya dokun.',
        'Sieb des Eratosthenes: die Zahlen von 1 bis 100': 'Eratosthenes kalburu: 1\'den 100\'e kadar sayılar',
        'Vielfache von 2': '2\'nin katları', 'von 3': '3\'ün', 'von 5': '5\'in', 'von 7': '7\'nin',
        'ggT': 'EBOB', 'kgV': 'EKOK',
        'Gib für $a$ eine natürliche Zahl von 2 bis 9999 ein.': '$a$ için 2 ile 9999 arasında bir doğal sayı gir.',
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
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
        // proportional6
        ['Graph der Zuordnung ', 'Eşlemenin grafiği: '],
        ['Äpfel: 1 kg kostet 2,50 €', 'Elma: 1 kg 2,50 €'], ['24 Stück Kuchen werden gerecht verteilt', '24 dilim kek adil bir şekilde paylaştırılıyor'],
        ['Taxi: 3 € Grundgebühr und 2 € pro km', 'Taksi: 3 € açılış ücreti ve km başına 2 €'], ['. Zieh den gelben Punkt.', '. Sarı noktayı sürükle.'],
        ['Der Quotient $y : x$ ist immer $2{,}5$: <b>direkt proportional</b>. Der Graph ist eine Gerade durch den Ursprung.',
            '$y \\div x$ bölümü hep $2{,}5$: <b>doğru orantılı</b>. Grafik orijinden geçen bir doğrudur.'],
        ['Das Produkt $x \\cdot y$ ist immer $24$: <b>indirekt proportional</b>. Doppelt so viele Personen, halb so viel Kuchen.',
            '$x \\cdot y$ çarpımı hep $24$: <b>ters orantılı</b>. İki kat kişi, yarı kadar kek.'],
        ['Je mehr Kilometer, desto teurer. Aber der Quotient ändert sich: <b>nicht proportional</b>. Die Gerade geht nicht durch den Ursprung.',
            'Ne kadar çok kilometre, o kadar pahalı. Ama bölüm değişiyor: <b>orantılı değil</b>. Doğru orijinden geçmiyor.'],
        // dreisatz6
        ['Schritt 2: Rechne auf eins zurück. ', '2. adım: Bire indir. '],
        ['direkt proportional: Beide Seiten werden mit derselben Zahl gerechnet.', 'doğru orantılı: İki tarafta da aynı sayıyla aynı işlem yapılır.'],
        ['indirekt proportional: Rechts wird umgekehrt gerechnet. Aus „: 4“ links wird „· 4“ rechts.',
            'ters orantılı: Sağda ters işlem yapılır. Soldaki “÷ 4” sağda “· 4” olur.'],
        // winkelsumme6
        ['Die gestrichelte Linie ist parallel zu $\\overline{AB}$. $\\alpha\'$ und $\\alpha$ sind Wechselwinkel an Parallelen, also gleich groß. Ebenso $\\beta\'$ und $\\beta$. ',
            'Kesikli çizgi $[AB]$\'ye paraleldir. $\\alpha\'$ ve $\\alpha$ paralellerde iç ters açılardır, yani eşittir. Aynı şekilde $\\beta\'$ ve $\\beta$. '],
        ['Zusammen mit $\\gamma$ bilden $\\alpha\'$ und $\\beta\'$ einen gestreckten Winkel: $180^\\circ$.', '$\\alpha\'$ ve $\\beta\'$, $\\gamma$ ile birlikte bir doğru açı oluşturur: $180^\\circ$.'],
        // konstruktion6: the criteria, the sentences with a computed number
        ['<b>Kongruenzsatz sss:</b> Wenn zwei Dreiecke in allen drei Seiten übereinstimmen, dann sind sie kongruent.',
            '<b>KKK eşlik kuralı:</b> Eğer iki üçgen üç kenarda da eşitse bu üçgenler eştir.'],
        ['<b>Kongruenzsatz sws:</b> Wenn zwei Dreiecke in zwei Seiten und dem eingeschlossenen Winkel übereinstimmen, dann sind sie kongruent.',
            '<b>KAK eşlik kuralı:</b> Eğer iki üçgen iki kenarda ve bunların arasındaki açıda eşitse bu üçgenler eştir.'],
        ['<b>Kongruenzsatz wsw:</b> Wenn zwei Dreiecke in einer Seite und den beiden anliegenden Winkeln übereinstimmen, dann sind sie kongruent.',
            '<b>AKA eşlik kuralı:</b> Eğer iki üçgen bir kenarda ve bu kenara komşu iki açıda eşitse bu üçgenler eştir.'],
        ['<b>Kongruenzsatz SsW:</b> Wenn zwei Dreiecke in zwei Seiten und dem Winkel übereinstimmen, der der <b>größeren</b> Seite gegenüberliegt, dann sind sie kongruent.',
            '<b>KKA eşlik kuralı:</b> Eğer iki üçgen iki kenarda ve bunlardan <b>büyük</b> olanın karşısındaki açıda eşitse bu üçgenler eştir.'],
        ['Die freien Schenkel der Winkel schneiden sich in $C$. ', 'Açıların boştaki kolları $C$\'de kesişir. '],
        ['. Für $\\gamma$ bleibt nichts übrig, die Schenkel laufen auseinander.', '. $\\gamma$ için bir şey kalmaz, kollar birbirinden uzaklaşır.'],
        ['$\\alpha + \\beta$ ist schon $', '$\\alpha + \\beta$ zaten $'],
        ['Die Kreise berühren sich nur auf der längsten Seite.', 'Çemberler yalnızca en uzun kenarın üzerinde birbirine değer.'],
        ['Die Kreise treffen sich nicht.', 'Çemberler kesişmez.'],
        // seitenwinkel6
        ['Alle Seiten gleich lang: alle Winkel $60^\\circ$. ', 'Bütün kenarlar eşit: bütün açılar $60^\\circ$. '],
        ['Zwei Seiten sind gleich lang: Das Dreieck ist gleichschenklig, und die Basiswinkel sind gleich groß.',
            'İki kenar eşit uzunlukta: Üçgen ikizkenardır ve taban açıları eşittir.'],
        ['Die beiden kürzeren Stäbe sind zusammen genau so lang wie der längste: Sie liegen flach auf ihm. Das ist kein Dreieck.',
            'İki kısa çubuğun toplamı tam olarak en uzun çubuk kadardır: Onun üzerine düz yatarlar. Bu bir üçgen değildir.'],
        ['Die beiden kürzeren Stäbe reichen nicht bis zueinander, egal wie man sie dreht.', 'İki kısa çubuk, nasıl döndürülürse döndürülsün birbirine ulaşmaz.'],
        [' <b>Dreiecksungleichung:</b> Zwei Seiten zusammen müssen immer länger sein als die dritte.', ' <b>Üçgen eşitsizliği:</b> İki kenarın toplamı her zaman üçüncüden uzun olmalıdır.'],
        // linien6: the aria label and the explanations (O and G as in Turkish schools)
        ['Dreieck mit seinen Mittelsenkrechten', 'Kenar orta dikmeleriyle bir üçgen'], ['Dreieck mit seinen Winkelhalbierende', 'Açıortaylarıyla bir üçgen'],
        ['Dreieck mit seinen Höhen', 'Yükseklikleriyle bir üçgen'], ['Dreieck mit seinen Seitenhalbierende', 'Kenarortaylarıyla bir üçgen'],
        ['Jeder Punkt der Mittelsenkrechten ist von den beiden Ecken gleich weit entfernt. Ihr Schnittpunkt $U$ ist von <b>allen drei Ecken</b> gleich weit entfernt: der Mittelpunkt des Umkreises.',
            'Kenar orta dikmenin her noktası iki köşeye eşit uzaklıktadır. Kesişim noktaları $O$, <b>üç köşeye de</b> eşit uzaklıktadır: çevrel çemberin merkezi.'],
        [' Bei einem stumpfwinkligen Dreieck liegt $U$ außerhalb.', ' Geniş açılı bir üçgende $O$ dışarıdadır.'],
        [' Beim rechtwinkligen Dreieck liegt $U$ genau auf der längsten Seite.', ' Dik üçgende $O$ tam en uzun kenarın üzerindedir.'],
        [' Bei einem spitzwinkligen Dreieck liegt $U$ innen.', ' Dar açılı bir üçgende $O$ içeridedir.'],
        ['Jeder Punkt einer Winkelhalbierenden ist von den beiden Schenkeln gleich weit entfernt. Ihr Schnittpunkt $I$ ist von <b>allen drei Seiten</b> gleich weit entfernt: der Mittelpunkt des Inkreises. Er liegt immer innen.',
            'Bir açıortayın her noktası açının iki koluna eşit uzaklıktadır. Kesişim noktaları $I$, <b>üç kenara da</b> eşit uzaklıktadır: iç teğet çemberin merkezi. Her zaman içeridedir.'],
        ['Eine Höhe ist das Lot von einer Ecke auf die gegenüberliegende Seite. Die drei Höhen schneiden sich in einem Punkt $H$.',
            'Yükseklik, bir köşeden karşı kenara indirilen dikmedir. Üç yükseklik bir $H$ noktasında kesişir.'],
        [' Beim stumpfwinkligen Dreieck liegt $H$ außerhalb: Man muss die Seiten verlängern (gestrichelt).', ' Geniş açılı üçgende $H$ dışarıdadır: Kenarları uzatmak gerekir (kesikli).'],
        [' Beim rechtwinkligen Dreieck ist $H$ die Ecke mit dem rechten Winkel.', ' Dik üçgende $H$, dik açının bulunduğu köşedir.'],
        ['Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der gegenüberliegenden Seite. Ihr Schnittpunkt $S$ ist der Schwerpunkt: Ein Dreieck aus Pappe kann man dort auf einer Nadelspitze balancieren.',
            'Kenarortay bir köşeyi karşı kenarın orta noktasıyla birleştirir. Kesişim noktaları $G$ ağırlık merkezidir: Kartondan bir üçgen orada bir iğne ucunda dengede durur.'],
        // flaeche6: the picture's name and the four explanations
        [': zerlegen und verschieben', ': parçala ve kaydır'],
        ['Parallelogramm: zerlegen und verschieben', 'Paralelkenar: parçala ve kaydır'], ['Dreieck: zerlegen und verschieben', 'Üçgen: parçala ve kaydır'],
        ['Trapez: zerlegen und verschieben', 'Yamuk: parçala ve kaydır'], ['Drachenviereck: zerlegen und verschieben', 'Deltoid: parçala ve kaydır'],
        ['Das abgeschnittene Dreieck rückt nach rechts. Aus dem Parallelogramm wird ein Rechteck mit derselben Grundseite und derselben Höhe.', 'Kesilen üçgen sağa kayar. Paralelkenar, tabanı ve yüksekliği aynı olan bir dikdörtgene dönüşür.'],
        ['Eine Kopie des Dreiecks dreht sich um die Mitte einer Seite. Zusammen ergeben beide ein Parallelogramm. Das Dreieck ist die Hälfte davon.', 'Üçgenin bir kopyası bir kenarın orta noktası etrafında döner. İkisi birlikte bir paralelkenar oluşturur. Üçgen bunun yarısıdır.'],
        ['Eine Kopie des Trapezes dreht sich um die Mitte eines Schenkels. Zusammen ergeben beide ein Parallelogramm mit der Grundseite $a + c$.', 'Yamuğun bir kopyası bir yan kenarın orta noktası etrafında döner. İkisi birlikte tabanı $a + c$ olan bir paralelkenar oluşturur.'],
        ['Die vier Dreiecke im Drachen klappen nach außen. Sie füllen das Rechteck aus den beiden Diagonalen genau zur Hälfte.', 'Deltoiddeki dört üçgen dışarı doğru açılır. İki köşegenden oluşan dikdörtgenin tam yarısını doldururlar.'],
        // prisma6: the three result lines with the Turkish letters, the explanations
        ['Grundfläche $G ', 'Taban alanı $G '], ['\\,\\text{cm}^2$, Umfang der Grundfläche $u ', '\\,\\text{cm}^2$, tabanın çevresi $\\text{Ç} '],
        ['Mantel $M = u \\cdot h ', 'Yanal alan $A_y = \\text{Ç} \\cdot h '], ['Oberfläche $O = 2 \\cdot G + M ', 'Yüzey alanı $A = 2 \\cdot G + A_y '], ['Volumen $V = ', 'Hacim $V = '],
        ['Kavalierperspektive: Die Grundfläche liegt vorn in wahrer Größe. Die Kanten nach hinten laufen unter $45^\\circ$ und sind halb so lang. Verdeckte Kanten sind gestrichelt.',
            'Kavalye perspektifi: Taban önde gerçek büyüklüğündedir. Arkaya giden ayrıtlar $45^\\circ$ eğimlidir ve yarı uzunluktadır. Görünmeyen ayrıtlar kesiklidir.'],
        ['Das Netz besteht aus den beiden Grundflächen und dem Mantel. Der Mantel ist ein Rechteck: so breit wie der Umfang $u$, so hoch wie $h$.',
            'Açınım iki tabandan ve yanal yüzeyden oluşur. Yanal yüzey bir dikdörtgendir: genişliği $\\text{Ç}$ çevresi, yüksekliği $h$ kadardır.'],
        // kreisdiagramm6: picture, table head, survey and the angle sentence
        ['Kreisdiagramm: Wie kommst du zur Schule?', 'Daire grafiği: Okula nasıl geliyorsun?'],
        ['Umfrage in einer Klasse: Wie kommst du zur Schule?', 'Bir sınıfta anket: Okula nasıl geliyorsun?'],
        ['Winkel = Anteil · 360°. ', 'Açı = pay · 360°. '],
        ['Eine Person entspricht hier $', 'Burada bir kişinin payı: $'],
        // kreisdiagramm6: the aria labels of the steppers ("zu Fuß kleiner")
        ['zu Fuß größer', 'yürüyerek daha çok'], ['zu Fuß kleiner', 'yürüyerek daha az'], ['Fahrrad größer', 'bisiklet daha çok'], ['Fahrrad kleiner', 'bisiklet daha az'],
        ['Bus oder Bahn größer', 'otobüs ya da tren daha çok'], ['Bus oder Bahn kleiner', 'otobüs ya da tren daha az'], ['Auto größer', 'araba daha çok'], ['Auto kleiner', 'araba daha az'],
        // sieb6
        ['Gefunden: ', 'Bulunan: '], [' Primzahlen. Gestrichen: ', ' asal sayı. Üstü çizilen: '],
        // primfaktor6
        ['Zahl $a$ ', 'Sayı $a$ '], ['Zahl $b$ ', 'Sayı $b$ '],
        ['$ ist eine <b>Primzahl</b>.', '$ bir <b>asal sayıdır</b>.'],
        ['Der ggT besteht aus den Primfaktoren, die in <b>beiden</b> Zerlegungen vorkommen. Das kgV enthält jeden Primfaktor so oft, wie er <b>höchstens</b> vorkommt. ',
            'EBOB, <b>iki</b> ayrışımda da bulunan asal çarpanlardan oluşur. EKOK her asal çarpanı <b>en çok</b> bulunduğu kadar içerir. '],
        ['Damit kürzt man: $', 'Bununla sadeleştirilir: $'],
        ['Die beiden Zahlen haben keinen gemeinsamen Teiler außer 1.', 'İki sayının 1\'den başka ortak böleni yoktur.'],
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // ortaokul notation (MEB): the division sign ÷ in the formulas the widgets write ("3{,}6 : 0{,}4", "\tfrac34 : \tfrac12")
        [/(\d|\}) : (?=\d|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '],
        // the percent sign before a repeating decimal too (bruchbild6: 42,857142 with a bar and the percent sign after it); the engine's POST rule only sees plain digits
        [/(\d+(?:\{,\}\d*)?\\overline\{\d+\})\\,\\%/g, '\\%$1'],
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
        // dreisatz6: "4 Pumpen" → "4 pompa" (no plural after a number in Turkish); the arrows "↓ : 3" → "↓ ÷ 3"
        [/>([\d.,]+) (Pumpen|Hefte|Kaninchen|Tage)</g, (m, n, u) => '>' + n + ' ' + ({ 'Pumpen': 'pompa', 'Hefte': 'defter', 'Kaninchen': 'tavşan', 'Tage': 'gün' })[u] + '<'],
        [/(↓ ): (?=\d)/g, '$1÷ '],
        // proportional6: the head of the quotient column
        [/<th>\$y : x\$<\/th>/g, '<th>$$y \\div x$$</th>'],
        // konstruktion6: the sentence with the two lengths, the picture's aria label
        [/Die beiden kürzeren Seiten sind zusammen ([\d,]+) cm lang, die längste ([\d,]+) cm\. /g, 'Kısa iki kenarın toplamı $1 cm, en uzun kenar $2 cm. '],
        [/^Konstruktion aus (sss|sws|wsw|SsW|www)$/, (m, k) => ({ sss: 'KKK', sws: 'KAK', wsw: 'AKA', SsW: 'KKA', www: 'AAA' })[k] + ' ile çizim'],
        // linien6: the Turkish letters of the points (O centre of the circumscribed circle, G centroid), the line under the buttons
        [/(r="5.5" fill="#F5C242"\/><text class="g-pt"[^>]*>)([US])(<\/text>)/g, (m, a, p, b) => a + (p === 'U' ? 'O' : 'G') + b],
        [/ · Schnittpunkt \$([UIHS])\$: (Umkreismittelpunkt|Inkreismittelpunkt|Höhenschnittpunkt|Schwerpunkt)/g, (m, p, w) => ' · kesişim noktası $' +
            ({ U: 'O', I: 'I', H: 'H', S: 'G' })[p] + '$: ' + ({ 'Umkreismittelpunkt': 'çevrel çemberin merkezi', 'Inkreismittelpunkt': 'iç teğet çemberin merkezi',
                'Höhenschnittpunkt': 'diklik merkezi', 'Schwerpunkt': 'ağırlık merkezi' })[w]],
        // seitenwinkel6: the largest angle lies opposite the longest side
        [/Der <span class="g-lam">längsten Seite \$([abc])\$<\/span> liegt der <span class="g-lam">größte Winkel \$(\\[a-z]+)\$<\/span> gegenüber, der <span class="g-cy">kürzesten \$([abc])\$<\/span> der kleinste\. /g,
            (m, s1, w, s2) => '<span class="g-lam">En uzun kenar $' + s1 + '$</span> karşısında <span class="g-lam">en büyük açı $' + w + '$</span>, <span class="g-cy">en kısa kenar $' + s2 + '$</span> karşısında en küçük açı bulunur. '],
        // vierecke6: "Jedes <b>Quadrat</b> ist auch ein Rechteck, eine Raute, …" → "Her <b>kare</b> aynı zamanda bir dikdörtgen, … ve bir dörtgendir."
        [/Jede[s]? <b>([^<]+)<\/b> ist auch ([^<]+)\.<\/p>/g, (m, s, list) => {
            const N = { 'Quadrat': 'kare', 'Rechteck': 'dikdörtgen', 'Raute': 'eşkenar dörtgen', 'Parallelogramm': 'paralelkenar',
                'gleichschenkliges Trapez': 'ikizkenar yamuk', 'gleichschenklige Trapez': 'ikizkenar yamuk', 'Drachenviereck': 'deltoid', 'Trapez': 'yamuk', 'Viereck': 'dörtgen' };
            // the copula -dir/-dır/-dur/-dür (-tir … after a voiceless consonant) on the last noun
            const cop = w => w + (/[çfhkpsşt]$/.test(w) ? 't' : 'd') + ({ a: 'ı', ı: 'ı', e: 'i', i: 'i', o: 'u', u: 'u', ö: 'ü', ü: 'ü' })[(w.match(/[aeıioöuü](?=[^aeıioöuü]*$)/) || ['e'])[0]] + 'r';
            const L = list.split(', ').map(x => { const k = x.replace(/^eine?s? /, ''); return 'bir ' + (N[k] || k); });
            L[L.length - 1] = cop(L[L.length - 1]);
            return 'Her <b>' + (N[s] || s) + '</b> aynı zamanda ' + (L.length > 1 ? L.slice(0, -1).join(', ') + ' ve ' + L[L.length - 1] : L[0]) + '.</p>';
        }],
        // prisma6: the names in the two pictures' labels ("Netz des Quaders" - the genitive s is part of the source), the lateral area A_y in the net
        [/(Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma) im Schrägbild: Grundfläche vorn in wahrer Größe, Tiefe unter 45 Grad und halb so lang/g, (m, k) =>
            ({ 'Dreiecksprisma': 'Üçgen prizma', 'Quader': 'Dikdörtgenler prizması', 'Trapezprisma': 'Yamuk prizma', 'Sechseckprisma': 'Altıgen prizma' })[k] +
            ' eğik görünümde: taban önde gerçek büyüklükte, derinlik 45 derece eğimle ve yarı uzunlukta'],
        [/Netz des (Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma)s: zwei Grundflächen und der Mantel aus Rechtecken/g, (m, k) =>
            ({ 'Dreiecksprisma': 'Üçgen prizmanın', 'Quader': 'Dikdörtgenler prizmasının', 'Trapezprisma': 'Yamuk prizmanın', 'Sechseckprisma': 'Altıgen prizmanın' })[k] +
            ' açınımı: iki taban ve dikdörtgenlerden oluşan yanal yüzey'],
        [/(<text class="g-area"[^>]*>)M(<\/text>)/g, '$1A<tspan font-size="70%" dy="4">y</tspan>$2'],
        // kreisdiagramm6: the two table heads that are not plain words
        [/<th>Anzahl<\/th>/g, '<th>Adet</th>'], [/<th>Prozent<\/th>/g, '<th>Yüzde</th>'],
        // sieb6: the message after a step (digits and the list vary) and the end
        [/Die \$(\d+)\$ ist nicht gestrichen, also eine Primzahl\. Gestrichen werden ihre Vielfachen ab \$(\d+) \\cdot (\d+) = (\d+)\$: (\d+) Zahlen \(([^)]*)\)\.( Kleinere Vielfache wie \$(\d+)\$ waren schon weg\.)?/g,
            (m, p, a, b, c, n, list, more, w) => '$' + p + '$ sayısının üstü çizilmemiş, yani o bir asal sayıdır. Katlarının üstü $' + a + ' \\cdot ' + b + ' = ' + c + '$ sayısından başlayarak çiziliyor: ' +
                n + ' sayı (' + list + ').' + (more ? ' $' + w + '$ gibi daha küçük katların üstü zaten çizilmişti.' : '')],
        [/Schon \$([^$]*)\$ ist größer als 100\. Alles, was noch übrig ist, ist eine Primzahl\. <b>Fertig: 25 Primzahlen bis 100\.<\/b>/g,
            '$$$1$ bile 100\'den büyüktür. Geriye kalan her şey bir asal sayıdır. <b>Bitti: 100\'e kadar 25 asal sayı.</b>'],
        // primfaktor6: "Faktorbaum von 360" → "360 sayısının çarpan ağacı"
        [/Faktorbaum von (\d+)/g, '$1 sayısının çarpan ağacı'],
        // book tr-15 mathe6-tr:
        // zufall6 on pages that also load gy5: its word 'Zahl' → 'Sayı' parks the coin side "Zahl" before the tr-10 rule above runs,
        // so the coin side yazı is tied to the place of the placeholder: the last of the two rows of the coin table, the second bar
        // label of the coin chart (x 235; the dice labels are digits, the wheel has three bars at other places)
        [/(<table class="b-table g-tab g6-tab"><tr>(?:<th>[^<]*<\/th>){4}<\/tr><tr><td>[^<]*<\/td>(?:<td>[^<]*<\/td>){3}<\/tr><tr><td>)(?:Zahl|\u0003\d+\u0004)(<\/td>(?:<td>[^<]*<\/td>){3}<\/tr><\/table>)/g, '$1Yazı$2'],
        [/(<text class="d-num" x="235" y="210" text-anchor="middle">)(?:Zahl|\u0003\d+\u0004)(<\/text>)/g, '$1Yazı$2'],
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
    ]
});
