/* js/buch-tr/gy7.js — Turkish for the widgets of js/buch-gy7.js.
 * Loaded by the Turkish editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy7', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // the solids of BODY and the 3D stage; "Würfel" (the cube) is a rule below, tied to the markup of the widgets: in other
        // books "Würfel" is the die (js/buch-tr/stochastik.js, gy6.js zufall6)
        'Quader': 'Dikdörtgenler prizması', 'Dreiecksprisma': 'Üçgen prizma', 'Sechseckprisma': 'Altıgen prizma', 'Quadratische Pyramide': 'Kare piramit',
        'Quadr. Pyramide': 'Kare piramit', 'Dreieckspyramide': 'Üçgen piramit', 'Pyramidenstumpf': 'Kesik piramit', 'Tetraeder': 'Tetrahedron',
        'Oktaeder': 'Oktahedron', 'Dodekaeder': 'Dodekahedron', 'Ikosaeder': 'İkosahedron', 'Körper in 3D': '3B cisim', 'Ziehen zum Drehen': 'Döndürmek için sürükle',
        // book tr-11 mathegy7-tr:
        // titelbildgy7
        'Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl':
            'Kapak resmi: çapı üzerinde dik üçgen bulunan bir çember, eğik görünümde bir piramit, bir ikosahedron, bir daire grafiği ve bir sayıyla onun toplamaya göre tersini gösteren bir sayı doğrusu',
        // kreisgerade7 (Passante = dışta kalan doğru, Sekante = kesen, Tangente = teğet, Sehne = kiriş; the sentences are rules)
        'Passante': 'Dışta kalan doğru', 'Sekante': 'Kesen', 'Tangente': 'Teğet',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            'Doğrunun iki noktasını sürükle. $d$ uzaklığı $r$ yarıçapına yaklaşınca doğru teğet olarak yerine oturur.',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': 'Dışta kalan bir doğru, bir kesen ve bir teğet ile bir çember',
        'Kreis mit einer verschiebbaren Geraden': 'Kaydırılabilen bir doğru ile çember',
        // dreieckkreise7 (Umkreis = çevrel çember with the centre O and the radius R, Inkreis = iç teğet çember with the radius r; the
        // label U, the sentences with U and the aria label "Kreis" of the switch are rules: gy6.js has the word "Kreis" = Daire)
        'Umkreis': 'Çevrel çember', 'Inkreis': 'İç teğet çember', 'Dreieck mit Umkreis': 'Çevrel çemberiyle bir üçgen', 'Dreieck mit Inkreis': 'İç teğet çemberiyle bir üçgen',
        'Zieh an den Ecken. In der Nähe von $90^\\circ$ rastet der Winkel an der gezogenen Ecke als rechter Winkel ein.':
            'Köşeleri sürükle. $90^\\circ$ yakınında sürüklediğin köşedeki açı dik açı olarak yerine oturur.',
        'Das Dreieck ist <b>rechtwinklig</b>: $U$ liegt genau in der Mitte der längsten Seite. Das ist der Satz des Thales von der anderen Seite gesehen.':
            'Üçgen <b>dik üçgendir</b>: $O$ tam olarak en uzun kenarın orta noktasındadır. Bu, öbür taraftan bakılan Thales teoremidir.',
        'Das Dreieck ist <b>stumpfwinklig</b>: $U$ liegt <b>außerhalb</b> des Dreiecks.': 'Üçgen <b>geniş açılıdır</b>: $O$ üçgenin <b>dışındadır</b>.',
        'Das Dreieck ist <b>spitzwinklig</b>: $U$ liegt <b>innerhalb</b> des Dreiecks.': 'Üçgen <b>dar açılıdır</b>: $O$ üçgenin <b>içindedir</b>.',
        'Der Inkreis berührt jede Seite. $I$ liegt immer innerhalb des Dreiecks.': 'İç teğet çember her kenara teğettir. $I$ her zaman üçgenin içindedir.',
        'Die drei Ecken liegen fast auf einer Geraden. Zieh eine Ecke weiter weg.': 'Üç köşe neredeyse aynı doğru üzerinde. Bir köşeyi daha uzağa sürükle.',
        // kreiswinkel7 (Peripheriewinkel = çevre açı, Zentriwinkel = merkez açı, Sehnenviereck = kirişler dörtgeni; the theorems are phrases)
        'Thales': 'Thales', 'Peripheriewinkel': 'Çevre açı', 'Sehnenviereck': 'Kirişler dörtgeni', 'Satz': 'Teorem', 'Zentriwinkel': 'Merkez açı',
        'Beweisidee zeigen': 'İspat fikrini göster',
        'Satz des Thales: Dreieck über dem Durchmesser': 'Thales teoremi: çap üzerindeki üçgen',
        'Peripheriewinkel und Zentriwinkel über einem Kreisbogen': 'Bir çember yayını gören çevre açı ve merkez açı',
        'Sehnenviereck mit seinen vier Winkeln': 'Dört açısıyla bir kirişler dörtgeni',
        '$\\alpha$ bei $A$ und bei $C$': '$A$ ve $C$\'de $\\alpha$', '$\\beta$ bei $B$ und bei $C$': '$B$ ve $C$\'de $\\beta$',
        // konstruktion7 (the circle k stays k; the steps are whole list items; the step buttons as gy6.js, lgs.js)
        'Tangenten von P': 'P\'den teğetler', 'Dreieck aus c, α, β': 'c, α, β ile üçgen', 'Tangenten an zwei Kreise': 'İki çembere teğetler',
        'Konstruktion': 'Çizim', '◀ Zurück': '◀ Geri', 'Weiter ▶': 'İleri ▶', 'Alle Schritte': 'Bütün adımlar', 'Von vorn': 'Baştan', 'Nächster Schritt': 'Sonraki adım',
        'Winkel $\\alpha$': 'Açı $\\alpha$', 'Winkel $\\beta$': 'Açı $\\beta$',
        'Konstruktion der Tangenten von einem Punkt an einen Kreis': 'Bir noktadan bir çembere teğetlerin çizimi',
        'Konstruktion eines Dreiecks aus einer Seite und zwei Winkeln': 'Bir kenar ve iki açıdan üçgen çizimi',
        'Konstruktion der gemeinsamen Tangenten an zwei Kreise': 'İki çemberin ortak teğetlerinin çizimi',
        'Gegeben sind ein Kreis $k$ um $M$ mit $r = 2$ cm und ein Punkt $P$ außerhalb von $k$.':
            'Verilenler: $M$ merkezli, $r = 2$ cm yarıçaplı bir $k$ çemberi ve $k$\'nin dışında bir $P$ noktası.',
        'Verbinde $M$ und $P$.': '$M$ ile $P$\'yi birleştir.',
        'Konstruiere die Mittelsenkrechte von $\\overline{MP}$: zwei Kreisbögen um $M$ und $P$ mit demselben Radius. Sie schneidet $\\overline{MP}$ im Mittelpunkt $H$.':
            '$[MP]$\'nin kenar orta dikmesini çiz: $M$ ve $P$ merkezli, aynı yarıçaplı iki çember yayı. Kenar orta dikme $[MP]$\'yi $H$ orta noktasında keser.',
        'Zeichne den Kreis um $H$ durch $M$ und $P$, den Thaleskreis über $\\overline{MP}$.': '$H$ merkezli, $M$ ve $P$\'den geçen çemberi, yani $[MP]$ üzerindeki Thales çemberini çiz.',
        'Er schneidet $k$ in $B_1$ und $B_2$. Nach dem Satz des Thales sind die Winkel $\\angle MB_1P$ und $\\angle MB_2P$ rechte Winkel.':
            'Bu çember $k$\'yi $B_1$ ve $B_2$\'de keser. Thales teoremine göre $\\widehat{MB_1P}$ ve $\\widehat{MB_2P}$ açıları dik açılardır.',
        'Die Geraden $PB_1$ und $PB_2$ stehen in $B_1$ und $B_2$ senkrecht auf dem Radius: Das sind die beiden Tangenten von $P$ an $k$.':
            '$PB_1$ ve $PB_2$ doğruları $B_1$ ve $B_2$\'de yarıçapa diktir: Bunlar $P$\'den $k$\'ye çizilen iki teğettir.',
        'Fertige eine Planfigur an und markiere, was gegeben ist: $c = 6$ cm, $\\alpha$ und $\\beta$. Das ist der Fall WSW.':
            'Bir taslak şekil çiz ve verilenleri işaretle: $c = 6$ cm, $\\alpha$ ve $\\beta$. Bu AKA durumudur.',
        'Zeichne die Strecke $\\overline{AB}$ mit $c = 6$ cm.': '$c = 6$ cm uzunluğundaki $[AB]$ doğru parçasını çiz.',
        'Trage in $A$ den Winkel $\\alpha$ an.': '$A$\'da $\\alpha$ açısını çiz.', 'Trage in $B$ den Winkel $\\beta$ an.': '$B$\'de $\\beta$ açısını çiz.',
        'Die freien Schenkel schneiden sich im Punkt $C$.': 'Serbest kollar $C$ noktasında kesişir.',
        'Zeichne das Dreieck $ABC$. Probe: Miss $\\gamma$ und vergleiche mit $180^\\circ - \\alpha - \\beta$.':
            '$ABC$ üçgenini çiz. Sağlama: $\\gamma$\'yı ölç ve $180^\\circ - \\alpha - \\beta$ ile karşılaştır.',
        'Gegeben sind $k_1$ um $M_1$ mit $r_1 = 2$ cm und $k_2$ um $M_2$ mit $r_2 = 1$ cm. Gesucht sind die beiden gemeinsamen äußeren Tangenten.':
            'Verilenler: $M_1$ merkezli, $r_1 = 2$ cm yarıçaplı $k_1$ ve $M_2$ merkezli, $r_2 = 1$ cm yarıçaplı $k_2$. İstenen: iki ortak dış teğet.',
        'Zeichne den Hilfskreis $h$ um $M_1$ mit dem Radius $r_1 - r_2 = 1$ cm.': '$M_1$ merkezli, $r_1 - r_2 = 1$ cm yarıçaplı $h$ yardımcı çemberini çiz.',
        'Konstruiere die Tangenten von $M_2$ an $h$ wie bei „Tangenten von P“: Der Thaleskreis über $\\overline{M_1M_2}$ schneidet $h$ in $T_1$ und $T_2$.':
            '$M_2$\'den $h$\'ye teğetleri “P\'den teğetler”deki gibi çiz: $[M_1M_2]$ üzerindeki Thales çemberi $h$\'yi $T_1$ ve $T_2$\'de keser.',
        'Verlängere $M_1T_1$ und $M_1T_2$ bis zum Kreis $k_1$: die Berührungspunkte $B_1$ und $B_2$.':
            '$M_1T_1$ ve $M_1T_2$\'yi $k_1$ çemberine kadar uzat: $B_1$ ve $B_2$ değme noktaları.',
        'Verschiebe die Hilfstangenten um $r_2$ nach außen: Die Parallelen durch $B_1$ und $B_2$ sind die gemeinsamen Tangenten. Sie berühren $k_2$ dort, wo der Radius senkrecht auf ihnen steht.':
            'Yardımcı teğetleri $r_2$ kadar dışarı ötele: $B_1$ ve $B_2$\'den geçen paraleller ortak teğetlerdir. Bunlar $k_2$\'ye, yarıçapın kendilerine dik olduğu noktada teğettir.',
        'Du kannst $P$ verschieben, in jedem Schritt.': 'Her adımda $P$\'yi kaydırabilirsin.', 'Du kannst $M_2$ verschieben, in jedem Schritt.': 'Her adımda $M_2$\'yi kaydırabilirsin.',
        // zahlengerade7 (Betrag = mutlak değer, Gegenzahl = toplama işlemine göre ters; "Start" is a phrase)
        'Gegenzahlen': 'Ters sayılar', 'Addieren': 'Toplama', 'Subtrahieren': 'Çıkarma', 'Rechenart': 'İşlem',
        'erste Zahl $a$': 'birinci sayı $a$', 'zweite Zahl $b$': 'ikinci sayı $b$',
        'Zieh die Punkte $a$ und $b$ auf der Zahlengeraden. Sie rasten in halben Schritten ein.': '$a$ ve $b$ noktalarını sayı doğrusunda sürükle. Yarımlık adımlarla yerlerine otururlar.',
        'Zahlengerade mit rationalen Zahlen': 'Rasyonel sayılarla sayı doğrusu', 'Rechnen als Bewegung auf der Zahlengeraden': 'Sayı doğrusunda hareket olarak işlem',
        'Betrag:': 'Mutlak değer:', ', der Abstand von der Null · Gegenzahl:': ', sıfıra uzaklık · Toplamaya göre tersi:', ', gespiegelt an der Null': ', sıfıra göre simetriği',
        'Eine positive Zahl addieren: nach rechts. Eine negative Zahl addieren: nach links.': 'Pozitif bir sayı eklemek: sağa. Negatif bir sayı eklemek: sola.',
        // zahlbereiche7 (ℕ with 0, ℚ⁺ = kesirli sayılar, as mathegy6-tr; the same words as zahlen.js zahlenbereiche)
        'Wohin gehört die Zahl?': 'Sayı nereye ait?', 'Nächste Zahl': 'Sonraki sayı', 'DIE ZAHL': 'SAYI',
        '$\\mathbb{Z}$, aber nicht $\\mathbb{N}$': '$\\mathbb{Z}$, ama $\\mathbb{N}$ değil', '$\\mathbb{Q}^+$, aber nicht $\\mathbb{N}$': '$\\mathbb{Q}^+$, ama $\\mathbb{N}$ değil',
        'nur $\\mathbb{Q}$': 'yalnızca $\\mathbb{Q}$', 'Nur das Bild': 'Yalnızca resim', 'Teilmengen': 'Alt kümeler', 'Schnittmenge': 'Kesişim', 'Vereinigung': 'Birleşim', 'Mengen': 'Kümeler',
        'rationale Zahlen': 'rasyonel sayılar', 'ganze Zahlen': 'tam sayılar', 'gebrochene Zahlen': 'kesirli sayılar', 'natürliche': 'doğal sayılar',
        'Mengendiagramm: natürliche, ganze, gebrochene und rationale Zahlen': 'Venn şeması: doğal, tam, kesirli ve rasyonel sayılar',
        'In welchen Teil des Bildes gehört sie? Tippe auf einen Knopf oder ins Bild.': 'Resmin hangi bölümüne ait? Bir düğmeye ya da resme dokun.',
        'Die <b>ganzen</b> Zahlen $\\mathbb{Z}$ und die <b>gebrochenen</b> Zahlen $\\mathbb{Q}^+$ überlappen sich. Im Überlapp liegen die <b>natürlichen</b> Zahlen $\\mathbb{N}$. Alles zusammen liegt in den <b>rationalen</b> Zahlen $\\mathbb{Q}$.':
            '<b>Tam</b> sayılar $\\mathbb{Z}$ ile <b>kesirli</b> sayılar $\\mathbb{Q}^+$ kesişir. Ortak bölgede <b>doğal</b> sayılar $\\mathbb{N}$ bulunur. Hepsi birlikte <b>rasyonel</b> sayılar $\\mathbb{Q}$ içindedir.',
        // vorzeichen7 (Potenz = üslü ifade, MEB; the switch "Potenzen" is a rule: analysis.js has the word "Potenzen" = Kuvvetler)
        'Multiplizieren': 'Çarpma', 'Muster': 'Örüntü', 'erster Faktor': 'birinci çarpan', 'Nächste Zeile': 'Sonraki satır',
        'positiv': 'pozitif', 'negativ': 'negatif', 'Die Ergebnisse auf der Zahlengeraden': 'Sayı doğrusunda sonuçlar',
        'Wie geht das Muster weiter? Überlege, bevor du die nächste Zeile aufdeckst.': 'Örüntü nasıl devam ediyor? Sonraki satırı açmadan önce düşün.',
        'Plus mal minus ergibt minus.': 'Artı çarpı eksi, eksi eder.', 'Minus mal minus ergibt plus. Minus mal plus ergibt minus.': 'Eksi çarpı eksi, artı eder. Eksi çarpı artı, eksi eder.',
        'Gerader Exponent: positiv. Ungerader Exponent: negativ. Denn je zwei Minuszeichen heben sich auf.': 'Üs çift: pozitif. Üs tek: negatif. Çünkü her iki eksi işareti birbirini götürür.',
        'Vorsicht: $-2^2 = -(2 \\cdot 2) = -4$, aber $(-2)^2 = 4$. Die Klammer entscheidet.': 'Dikkat: $-2^2 = -(2 \\cdot 2) = -4$, ama $(-2)^2 = 4$. Parantez belirler.',
        'Start': 'Başlangıç',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'Dengede bir terazi: solda üç x kutusu ve iki ağırlık, sağda bir x kutusu ve altı ağırlık',
        // umstellen7 (perimeter Ç, density d = özkütle: tr0 rules; the switch "Dichte" is a rule, gy12lk.js has "Dichte" = Yoğunluk;
        // the buttons "nach $b$" show only the letter, the label says what it is)
        'Rechteck': 'Dikdörtgen', 'Umfang': 'Çevre', 'Geschwindigkeit': 'Hız', 'Pyramide': 'Piramit', 'Formel': 'Formül',
        '⇄ Seiten tauschen': '⇄ Tarafları değiştir', 'umstellen nach': 'yalnız kalacak harf',
        // prozent7 (Grundwert = ana değer A, Prozentwert = yüzde değeri Y, Prozentsatz = yüzde oranı %p, sözlük section mathegy7-tr;
        // the sentences with numbers are rules below)
        'Grundwert $G$': 'Ana değer $A$', 'Prozentsatz $p\\,\\%$': 'Yüzde oranı $\\%p$', 'Änderung um': 'Değişim',
        'Danach um denselben Prozentsatz zurück': 'Sonra aynı yüzdeyle geri', 'Balken vor und nach der Änderung': 'Değişimden önce ve sonra çubuklar',
        'Die drei Grundaufgaben:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$':
            'Üç temel problem:<br>$Y = \\%p \\cdot A$ · $\\%p = \\dfrac{Y}{A}$ · $A = \\dfrac{Y}{\\%p}$',
        'Neuer Wert:': 'Yeni değer:',
        // diagramm7 (Säulen- / Linien- / Kreisdiagramm = sütun / çizgi / daire grafiği; the class election keeps the initials: Ayşe, Burak,
        // Cem, Defne as gy6.js; the survey words as gy6.js; "Anteil" = Pay and "Winkel" = Açı as gy6.js)
        'Wie kommst du zur Schule? Umfrage in einer Klasse': 'Okula nasıl geliyorsun? Bir sınıfta anket', 'Antworten': 'Cevap', 'zu Fuß': 'yürüyerek',
        'Fahrrad': 'bisiklet', 'Bus, Bahn': 'otobüs, tren', 'Auto': 'araba', 'Klassensprecherwahl: Stimmen': 'Sınıf başkanı seçimi: oylar', 'Stimmen': 'Oy',
        'Anna': 'Ayşe', 'Ben': 'Burak', 'Dana': 'Defne',
        'Höhe einer Sonnenblume, jede Woche gemessen': 'Her hafta ölçülen bir ayçiçeğinin boyu',
        'Säulendiagramm': 'Sütun grafiği', 'Liniendiagramm': 'Çizgi grafiği', 'Kreisdiagramm': 'Daire grafiği', 'Diagramm': 'Grafik',
        'Woche': 'Hafta', 'Winkel': 'Açı', 'Anteil': 'Pay', 'weniger': 'azalt', 'mehr': 'artır',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'Çizgi grafiği burada uygun değil: Kategorilerin bir sırası yoktur ve aralarında ara değer bulunmaz.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'Daire grafiği burada uygun değil: Bir bütünün parçalarını gösterir. Tek tek haftaların boyları toplanınca anlamlı bir bütün oluşturmaz.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'Çizgi grafiği uygun: Bir değerin zaman içinde nasıl değiştiğini gösterir.',
        // schraegbild7 (Schrägbild = eğik görünüm, Zweitafelbild = iki görünüm: Aufriss / Grundriss = önden / üstten görünüm, Rissachse =
        // izdüşüm ekseni x12, Ordnungslinie = bağlantı çizgisi, wahre Länge = gerçek uzunluk; the apex K, G, A_y, A, Ç, h_y: tr0 rules)
        'Schrägbild': 'Eğik görünüm', 'Zweitafelbild': 'İki görünüm', 'Wahre Länge': 'Gerçek uzunluk', 'Darstellung': 'Gösterim', 'Körper': 'Cisim',
        'Kante $b$': 'Ayrıt $b$', 'Deckkante $b$': 'Tavan ayrıtı $b$', 'Breite $b$': 'Genişlik $b$', 'Grundkante $a$': 'Taban ayrıtı $a$', 'Höhe $h$': 'Yükseklik $h$',
        'AUFRISS': 'ÖNDEN GÖRÜNÜM', 'GRUNDRISS': 'ÜSTTEN GÖRÜNÜM', 'Stoff': 'Malzeme', 'Fichtenholz': 'Ladin ağacı', 'Glas': 'Cam', 'Stahl': 'Çelik',
        // faltnetz7
        'Falten': 'Katla', '▶ Zusammenfalten': '▶ Katla', '◀ Auffalten': '◀ Aç', 'Ein Netz faltet sich zu einem Körper': 'Bir açınım katlanarak cisme dönüşür',
        // drittel7
        'Zusammenschieben': 'Birleştir', '▶ Zusammenschieben': '▶ Birleştir', '◀ Auseinander': '◀ Ayır',
        'Drei gleiche Pyramiden ergeben einen Würfel': 'Üç eş piramit bir küp oluşturur',
        'Der Würfel hat die Kantenlänge $a$. Alle drei Pyramiden haben ihre Spitze in derselben Würfelecke. Jede hat ein Quadrat mit $G = a^2$ als Grundfläche und die Höhe $h = a$.':
            'Küpün ayrıt uzunluğu $a$\'dır. Üç piramidin de tepe köşesi küpün aynı köşesindedir. Her birinin tabanı $G = a^2$ olan bir karedir ve yüksekliği $h = a$\'dır.',
        '$V_{\\text{Pyramide}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$': '$V_{\\text{piramit}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$',
        // eckenwinkel7 (regular polygons around one vertex)
        'Dreiecke': 'Üçgenler', 'Quadrate': 'Kareler', 'Fünfecke': 'Beşgenler', 'Sechsecke': 'Altıgenler', 'Vieleck': 'Çokgen', 'Anzahl an der Ecke': 'Bir köşedeki sayı', 'flach': 'düz',
        'Genau $360^\\circ$: Die Vielecke liegen flach in der Ebene, ein Parkett. Eine Ecke eines Körpers entsteht nicht.':
            'Tam $360^\\circ$: Çokgenler düzlemde düz yatar, bir döşeme oluşur. Cismin bir köşesi oluşmaz.',
        'Mehr als $360^\\circ$: Die Vielecke überlappen sich. Daraus lässt sich keine Ecke falten.': '$360^\\circ$\'den fazla: Çokgenler üst üste biner. Bundan bir köşe katlanamaz.',
        'Spalten: wie viele Vielecke an einer Ecke. Genau fünf Felder haben ein Häkchen: Es gibt genau fünf platonische Körper.':
            'Sütunlar: bir köşede kaç çokgen olduğu. Tam beş hücrede onay işareti var: Tam beş Platon cismi vardır.',
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book tr-11 mathegy7-tr:
        // kreisgerade7: the first line of the output
        ['$r = 3\\,\\text{cm}$ · Abstand der Geraden vom Mittelpunkt: $d \\approx ', '$r = 3\\,\\text{cm}$ · doğrunun merkeze uzaklığı: $d \\approx '],
        // kreiswinkel7: the theorems in bold and the proof ideas, one piece per line of the widget source; segments [MC], lengths |MA|
        ['<b>Satz des Thales:</b> Liegt $C$ auf dem Kreis über dem Durchmesser $\\overline{AB}$, so ist der Winkel bei $C$ ein rechter Winkel.',
            '<b>Thales teoremi:</b> $C$, çapı $[AB]$ olan çemberin üzerindeyse $C$\'deki açı bir dik açıdır.'],
        ['Die Strecke $\\overline{MC}$ teilt das Dreieck in zwei <b>gleichschenklige</b> Dreiecke, denn $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. ',
            '$[MC]$ doğru parçası üçgeni iki <b>ikizkenar</b> üçgene ayırır, çünkü $|MA| = |MB| = |MC| = r$. '],
        ['Ihre Basiswinkel sind gleich: ', 'Taban açıları eşittir: '],
        ['Winkelsumme: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, also $\\gamma = \\alpha + \\beta = 90^\\circ$.',
            'İç açılar toplamı: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, öyleyse $\\gamma = \\alpha + \\beta = 90^\\circ$.'],
        ['<b>Zentri-Peripheriewinkelsatz:</b> Der Zentriwinkel ist doppelt so groß wie jeder Peripheriewinkel über demselben Bogen. ',
            '<b>Merkez açı ve çevre açı teoremi:</b> Merkez açı, aynı yayı gören her çevre açının iki katıdır. '],
        ['<b>Peripheriewinkelsatz:</b> Alle Peripheriewinkel über demselben Bogen sind gleich groß. Zieh $P$ auf seinem Bogen hin und her.',
            '<b>Çevre açı teoremi:</b> Aynı yayı gören bütün çevre açılar eşittir. $P$\'yi yayı üzerinde ileri geri sürükle.'],
        ['Beweisidee: Der Durchmesser durch $P$ zerlegt die Figur in gleichschenklige Dreiecke mit der Spitze $M$. ',
            'İspat fikri: $P$\'den geçen çap, şekli tepesi $M$ olan ikizkenar üçgenlere ayırır. '],
        ['An jedem ist der Außenwinkel bei $M$ doppelt so groß wie ein Basiswinkel. Liegt $M$ nicht zwischen den Schenkeln, braucht der Beweis eine Fallunterscheidung.',
            'Her birinde $M$\'deki dış açı bir taban açısının iki katıdır. $M$ kolların arasında değilse ispatta durumları ayırmak gerekir.'],
        ['<b>Satz über die Gegenwinkel im Sehnenviereck:</b> In einem Viereck, dessen Ecken auf einem Kreis liegen, ergänzen sich gegenüberliegende Winkel zu $180^\\circ$.',
            '<b>Kirişler dörtgeninde karşılıklı açılar teoremi:</b> Köşeleri bir çemberin üzerinde olan bir dörtgende karşılıklı açıların toplamı $180^\\circ$\'dir.'],
        ['Beweisidee: Die vier Radien zerlegen das Viereck in vier gleichschenklige Dreiecke. Jeder Winkel des Vierecks besteht aus zwei Basiswinkeln. ',
            'İspat fikri: Dört yarıçap dörtgeni dört ikizkenar üçgene ayırır. Dörtgenin her açısı iki taban açısından oluşur. '],
        ['$\\alpha + \\gamma$ enthält jeden der vier verschiedenen Basiswinkel genau einmal, ebenso $\\beta + \\delta$. Beide Summen sind also gleich, zusammen $360^\\circ$, jede $180^\\circ$. ',
            '$\\alpha + \\gamma$, dört farklı taban açısının her birini tam bir kez içerir, $\\beta + \\delta$ da öyle. Öyleyse iki toplam eşittir, birlikte $360^\\circ$, her biri $180^\\circ$. '],
        ['(So einfach geht es, wenn $M$ im Viereck liegt.)', '($M$ dörtgenin içindeyse bu kadar kolaydır.)'],
        // konstruktion7: the warning after "$\alpha + \beta = 190^\circ$"
        [': Die freien Schenkel schneiden sich nicht. Ein solches Dreieck gibt es nicht, denn die Winkelsumme im Dreieck beträgt $180^\\circ$.',
            ': Serbest kollar kesişmez. Böyle bir üçgen yoktur, çünkü üçgende iç açıların toplamı $180^\\circ$\'dir.'],
        // zahlengerade7: order, distance, and adding as a move (no case suffix after a number: "Başlangıç: $-2$")
        ['b$, denn $', 'b$, çünkü $'], [' liegt weiter <b>links</b>.', ' daha <b>soldadır</b>.'], ['Abstand von $a$ und $b$: $', '$a$ ile $b$ arasındaki uzaklık: $'],
        ['Start bei $', 'Başlangıç: $'], ['$, dann $', '$, sonra $'], ['nach <b>rechts</b>', 'birim <b>sağa</b>'], ['nach <b>links</b>', 'birim <b>sola</b>'],
        ['$ gar nicht.', '$: yer değişmez.'],
        ['Eine Zahl subtrahieren heißt ihre <b>Gegenzahl addieren</b>. ', 'Bir sayıyı çıkarmak, onun <b>toplamaya göre tersini eklemek</b> demektir. '],
        ['Minus mal minus: Wer $', 'Eksi ile eksi: $'], ['$ abzieht, geht nach rechts.', '$ çıkaran sağa gider.'],
        // zahlbereiche7: why a number belongs to its set, the hint and the set operations
        ['<b>Richtig!</b> $', '<b>Doğru!</b> $'], ['eine natürliche Zahl', 'bir doğal sayı'], [', also natürlich', ', yani doğal sayı'],
        ['der Betrag von $-4$ ist $4$', '$-4$\'ün mutlak değeri $4$\'tür'], ['ganz und negativ', 'tam sayı ve negatif'], ['ein Bruch ohne Minuszeichen', 'eksi işareti olmayan bir kesir'],
        ['zwischen 2 und 3, nicht ganz', '2 ile 3 arasında, tam sayı değil'], ['negativ und nicht ganz', 'negatif ve tam sayı değil'],
        ['Noch nicht. Tipp: ', 'Henüz değil. İpucu: '], ['Hat die Zahl ein Minuszeichen, wenn du sie ausrechnest?', 'Sayıyı hesapladığında eksi işareti var mı?'],
        ['Rechne die Zahl zuerst aus. Ist sie ganz?', 'Önce sayıyı hesapla. Tam sayı mı?'],
        ['<b>Teilmenge:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ und $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Jede natürliche Zahl ist auch eine ganze Zahl, aber nicht umgekehrt: $-3 \\in \\mathbb{Z}$, aber $-3 \\notin \\mathbb{N}$.',
            '<b>Alt küme:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ ve $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Her doğal sayı aynı zamanda bir tam sayıdır, ama tersi doğru değildir: $-3 \\in \\mathbb{Z}$, ama $-3 \\notin \\mathbb{N}$.'],
        ['<b>Schnittmenge:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Das sind die Zahlen, die in beiden Mengen liegen: ganz <b>und</b> ohne Minuszeichen.',
            '<b>Kesişim kümesi:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Bunlar iki kümede de bulunan sayılardır: tam sayı <b>ve</b> eksi işaretsiz.'],
        ['<b>Vereinigungsmenge:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ enthält alle Zahlen, die in mindestens einer der beiden Mengen liegen. Das ist noch nicht ganz $\\mathbb{Q}$: $-\\tfrac12$ liegt in keiner von beiden.',
            '<b>Birleşim kümesi:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$, iki kümeden en az birinde bulunan bütün sayıları içerir. Bu henüz $\\mathbb{Q}$\'nun tamamı değildir: $-\\tfrac12$ ikisinde de yoktur.'],
        // umstellen7: the end of the steps and the check with numbers (the density is d after the tr0 rule)
        ['Fertig. Mit Zahlen: ', 'Bitti. Sayılarla: '], ['. Probe: ', '. Sağlama: '], ['Stahl, $', 'Çelik, $'], ['Wasser, $', 'Su, $'],
        // prozent7: the bars, the check, the way back (the percent sign moves in front of the number by the POST rule of js/buch-tr.js)
        ['vorher ', 'önce '], ['nachher ', 'sonra '], ['zurück ', 'geri '], ['Probe: $', 'Sağlama: $'],
        ['Zurückrechnen auf den Grundwert: $', 'Ana değere geri hesaplama: $'],
        // diagramm7: the chart title in bold above the table
        ['Wie kommst du zur Schule? Umfrage in einer Klasse', 'Okula nasıl geliyorsun? Bir sınıfta anket'],
        ['Klassensprecherwahl: Stimmen', 'Sınıf başkanı seçimi: oylar'], ['Höhe einer Sonnenblume, jede Woche gemessen', 'Her hafta ölçülen bir ayçiçeğinin boyu'],
        // schraegbild7: the counts under the name of the solid, the three representations
        [' · Ecken $', ' · köşe $'], ['$ · Kanten $', '$ · ayrıt $'], ['$ · Flächen $', '$ · yüz $'],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>Eğik görünüm:</b> Arkaya doğru giden ayrıtları $45^\\circ$ eğimle ve <b>yarı</b> uzunlukta çizersin. Bütün öbür ayrıtlar gerçek uzunluktadır. Görünmeyen ayrıtlar kesikli çizilir.'],
        ['<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. ',
            '<b>Önden görünüm</b> (üstte): cisim önden. <b>Üstten görünüm</b> (altta): yukarıdan. Birbirine karşılık gelen noktalar, $x_{12}$ izdüşüm eksenine dik bir <b>bağlantı çizgisi</b> üzerindedir. '],
        ['Bezeichnung: $A\'$ im Grundriss, $A\'\'$ im Aufriss.', 'Gösterim: üstten görünümde $A\'$, önden görünümde $A\'\'$.'],
        ['Gemessen: $\\overline{SB} \\approx ', 'Ölçülen: $|KB| \\approx '],
        // schraegbild7 with data-calc (after the tr0 rule: h_y, A_y, A, Ç)
        ['$h_y$ ist die Höhe einer Seitenfläche, hier gemessen: $h_y \\approx ', '$h_y$ bir yan yüzün yüksekliğidir, burada ölçülen: $h_y \\approx '],
        ['$: Ergänze den Stumpf zur ganzen Pyramide (Höhe $', '$: Kesik piramidi tam bir piramide tamamla (yükseklik $'], ['$ cm) und ziehe die kleine Spitze ab.', '$ cm) ve küçük tepeyi çıkar.'],
        // faltnetz7: Euler with the Turkish letters K, A, Y (köşe, ayrıt, yüz)
        ['Ecken $e = ', 'Köşe $K = '], ['$ · Kanten $k = ', '$ · ayrıt $A = '], ['$ · Flächen $f = ', '$ · yüz $Y = '],
        // drittel7
        ['Drei gleiche Pyramiden füllen den Würfel: $3 \\cdot V_{\\text{Pyramide}} = a^3$, also', 'Üç eş piramit küpü doldurur: $3 \\cdot V_{\\text{piramit}} = a^3$, öyleyse'],
        // eckenwinkel7
        ['Jeder Innenwinkel: $', 'Her iç açı: $'], ['^\\circ$ · an der Ecke: $', '^\\circ$ · köşede: $'],
        ['Weniger als $360^\\circ$: Klappt man die Lücke zu, entsteht eine räumliche Ecke. ', '$360^\\circ$\'den az: Boşluk kapatılınca uzayda bir köşe oluşur. '],
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // ortaokul notation (MEB, as gy6.js): the division sign ÷ in the formulas the widgets write ("3{,}6 : 0{,}4", "(-12) : 4")
        [/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '],
        // the cube of BODY: the button of faltnetz7 (followed by the next solid, never by the wheel of gy6.js zufall6, where it is the die),
        // the name in bold before the counts ("<b>Würfel</b> · Ecken", "<b>Würfel</b>: 6 Vierecke") - a parked word of another module too
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(?=<\/button><button type="button" data-v="(?:quader|oktaeder)">)/g, '$1Küp'],
        [/<b>Würfel<\/b>(?= · Ecken|: )/g, '<b>Küp</b>'],
        // an angle named by three points: $\angle APB$ → $\widehat{APB}$ (as mathegy6-tr); phrase keys with such an angle are written with \widehat
        [/\\angle ((?:[A-Z](?:_\d|_\{\d+\})?){3})(?![A-Za-z])/g, '\\widehat{$1}'],
        // the operation behind the bar of an equation (umstellen7, and the waage of js/buch-gleichungen.js on the same pages): "\big|\; :4" → "\big|\; \div 4"
        [/\\big\|\\; :/g, '\\big|\\; \\div '],
        // umstellen7 (and the mass of schraegbild7): the density is d (özkütle, as Turkish schools write it), the perimeter of the
        // rectangle Ç (çevre, sözlük section 6); tied to the markup of these outputs
        [/^[\s\S]*(?:class="um7-row|Masse aus )[\s\S]*$/, s => s.replace(/\\varrho(?![a-z])/g, 'd')
            .replace(/(?<![\\A-Za-z])u(?= = 2a \+ 2b| - 2a| = 20\\,\\text\{cm\})/g, '\\text{Ç}')],
        // the apex of a pyramid is K (tepe köşesi, sözlük tr-3): the labels S, S′, S″ in the pictures of schraegbild7
        [/^<svg[^>]*aria-label="[^"]* im (?:Schrägbild|Zweitafelbild)"[\s\S]*$/, s => s.replace(/>S([′″]?)<\/text>/g, '>K$1</text>')],
        // prisms and pyramids with data-calc (schraegbild7; the output ends with "Masse aus …"): lateral area A_y, surface area A, perimeter of
        // the base Ç, height of a lateral face h_y (yan yüz), V_büyük / V_küçük (as mathegy6-tr prisma6)
        [/^[\s\S]*Masse aus [\s\S]*$/, s => s.replace(/\$M = /g, '$A_y = ').replace(/\$M \\approx/g, '$A_y \\approx').replace(/\$O = /g, '$A = ')
            .replace(/\$O \\approx/g, '$A \\approx').replace(/ \+ M\$/g, ' + A_y$').replace(/\$A_y = u \\cdot h/g, '$A_y = \\text{Ç} \\cdot h').replace(/h_s/g, 'h_y')
            .replace(/\\text\{groß\}/g, '\\text{büyük}').replace(/\\text\{klein\}/g, '\\text{küçük}')],
        // book tr-11 mathegy7-tr:
        // kreisgerade7: the three cases in Turkish word order (the name of the line is the predicate at the end), the intersection
        // points K₁, K₂ (kesişim noktası, as tr-1), the chord [K₁K₂]
        [/\$d > r\$: Die Gerade hat <b>keinen<\/b> Punkt mit dem Kreis gemeinsam\. Sie ist eine (<b [^>]*>)Passante<\/b>\./g,
            '$$d > r$$: Doğrunun çemberle <b>hiçbir</b> ortak noktası yoktur. Bu, $1dışta kalan bir doğrudur</b>.'],
        [/\$d = r\$: Die Gerade hat <b>genau einen<\/b> Punkt \$B\$ mit dem Kreis gemeinsam, den Berührungspunkt\. Sie ist eine (<b [^>]*>)Tangente<\/b>\. Der Radius \$\\overline\{MB\}\$ steht senkrecht auf ihr\./g,
            '$$d = r$$: Doğrunun çemberle <b>tam bir</b> ortak noktası vardır, $$B$$ değme noktası. Bu doğru bir $1teğettir</b>. $$[MB]$$ yarıçapı ona diktir.'],
        [/\$d < r\$: Die Gerade schneidet den Kreis in <b>zwei<\/b> Punkten \$S_1\$ und \$S_2\$\. Sie ist eine (<b [^>]*>)Sekante<\/b>\. Die Strecke \$\\overline\{S_1S_2\}\$ ist eine <b>Sehne<\/b>, hier etwa \$([^$]*)\$ lang\./g,
            '$$d < r$$: Doğru çemberi <b>iki</b> noktada keser: $$K_1$$ ve $$K_2$$. Bu doğru bir $1kesendir</b>. $$[K_1K_2]$$ doğru parçası bir <b>kiriştir</b>, burada yaklaşık $$$2$$ uzunluğundadır.'],
        [/ Die Sekante geht durch \$M\$: Die Sehne ist ein Durchmesser\./g, ' Kesen $$M$$\'den geçer: Kiriş bir çaptır.'],
        [/^<svg[^>]*aria-label="Kreis mit einer verschiebbaren Geraden"[\s\S]*$/, s => s.replace(/>S([₁₂])<\/text>/g, '>K$1</text>')],
        // dreieckkreise7: the aria label of the switch, the centre O with |OA| = |OB| = |OC| = R, the incircle radius r (German ρ)
        [/^Kreis$/, 'Çember'],
        [/(aria-label="Dreieck mit Umkreis"[\s\S]*?<text class="g-pt"[^>]*>)U(<\/text>)/, '$1O$2'],
        [/\\overline\{UA\} = \\overline\{UB\} = \\overline\{UC\} = r \\approx/g, '|OA| = |OB| = |OC| = R \\approx'],
        [/(denselben Abstand:<\/p><p style="margin:0">\$)\\rho(?= \\approx)/g, '$1r'],
        [/Die drei (<span class="g-cy">)(?:Mittelsenkrechten|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$U\$\. Er ist von allen drei Ecken gleich weit entfernt:/g,
            'Üç $1kenar orta dikme$2 bir $$O$$ noktasında kesişir. Bu nokta üç köşeye de eşit uzaklıktadır:'],
        [/Die drei (<span class="g-cy">)(?:Winkelhalbierenden|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$I\$\. Er hat von allen drei <b>Seiten<\/b> denselben Abstand:/g,
            'Üç $1açıortay$2 bir $$I$$ noktasında kesişir. Bu noktanın üç <b>kenara</b> uzaklığı aynıdır:'],
        // konstruktion7: "SCHRITT 2 VON 5"
        [/SCHRITT (\d+) VON (\d+)/g, 'ADIM $1 / $2'],
        // zahlbereiche7: "Richtig: 3 von 5" (as zahlen.js)
        [/Richtig: (\d+) von (\d+)/g, 'Doğru: $2 denemeden $1'],
        // vorzeichen7: the switch "Potenzen" (üslü ifadeler, MEB), the pattern sentence
        [/(data-v="potenz">)(?:Potenzen|\u0003\d+\u0004)(?=<\/button>)/g, '$1Üslü ifadeler'],
        [/Von Zeile zu Zeile wird das Ergebnis um 3 (kleiner|größer)\. Damit das Muster weitergeht, muss \$([^$]+)\$ sein\./g,
            (m, w, f) => 'Satırdan satıra sonuç 3 ' + (w === 'kleiner' ? 'azalıyor' : 'artıyor') + '. Örüntünün devam etmesi için $' + f + '$ olmalıdır.'],
        // umstellen7: the instruction (no case suffix after the letter), the buttons "nach $b$" → "$b$", the switch "Dichte" (özkütle)
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g,
            '$$$1$$ formülünü $$$2$$ yalnız kalacak şekilde düzenle: $$$3$$ tek başına kalana kadar <b>iki</b> tarafa da aynı işlemi uygula.'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(<\/button>)/g, '$1$2$3'],
        [/(data-v="4">)(?:Dichte|\u0003\d+\u0004)(?=<\/button><button type="button" data-v="5">)/g, '$1Özkütle'],
        // prozent7: the hundred square, the values (A, Y, %p), increase "um" / "auf" with the Turkish possessive and dative suffix after the
        // percent ("%120'sine", "%80'ine", "%90'ına"), the way back
        [/(\d+) von 100 Feldern/g, '100 kareden $1 tane'],
        [/^Hunderterfeld mit (\d+) gefärbten Feldern( und Prozentstreifen)?$/, (m, n, s) => n + ' karesi boyalı yüzlük tablo' + (s ? ' ve yüzde şeridi' : '')],
        [/Grundwert \$G = ([^$]+)\$ · Prozentsatz \$p\\,\\% = ([^$]+)\$/g, 'Ana değer $$A = $1$$ · Yüzde oranı $$\\%p = $2$$'],
        [/Prozentwert (<span class="g-lam">)\$W = (\d+)\\,\\% \\text\{ von \} /g, 'Yüzde değeri $1$$Y = $2\\,\\% \\cdot '],
        [/(Steigerung|Senkung) um \$(\d+)\\,\\%\$ heißt (?:Steigerung|Senkung) <b>auf<\/b> \$(\d+)\\,\\%\$\. Der Faktor ist \$/g, (m, k, a, b) => {
            const n = +b, u = n % 10, t = Math.floor(n / 10) % 10;
            const poss = u ? ['', 'i', 'si', 'ü', 'ü', 'i', 'sı', 'si', 'i', 'u'][u] : t ? ['', 'u', 'si', 'u', 'ı', 'si', 'ı', 'i', 'i', 'ı'][t] : n ? 'ü' : 'ı';
            const dat = poss + (/[ıu]$/.test(poss) ? 'na' : 'ne');
            return '$' + a + '\\,\\%$ ' + (k === 'Steigerung' ? 'artış' : 'azalış') + ', <b>$' + b + '\\,\\%$\'' + dat + ' ' + (k === 'Steigerung' ? 'çıkmak' : 'inmek') + '</b> demektir. Çarpan: $';
        }],
        [/Danach um \$(\d+)\\,\\%\$ (senken|erhöhen): /g, (m, p, v) => 'Sonra $' + p + '\\,\\%$ ' + (v === 'senken' ? 'azalt' : 'artır') + ': '],
        [/<b class="g-warn">Nicht<\/b> der alte Wert! Die zweiten \$(\d+)\\,\\%\$ beziehen sich auf einen anderen Grundwert\./g,
            'Eski değer <b class="g-warn">değil</b>! İkinci $$$1\\,\\%$$ başka bir ana değere göre hesaplanır.'],
        // diagramm7: the aria "<title> als Säulendiagramm" and the line under the table
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, c) => ({ 'Wie kommst du zur Schule? Umfrage in einer Klasse': 'Okula nasıl geliyorsun? Bir sınıfta anket',
            'Klassensprecherwahl: Stimmen': 'Sınıf başkanı seçimi, oylar', 'Höhe einer Sonnenblume, jede Woche gemessen': 'Her hafta ölçülen bir ayçiçeğinin boyu' }[t] || t) +
            ': ' + ({ Säulendiagramm: 'sütun grafiği', Liniendiagramm: 'çizgi grafiği', Kreisdiagramm: 'daire grafiği' }[c])],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 % = 360°\. Im Kreisdiagramm gehören zu 1 % genau 3,6°\./g,
            (m, n, u) => 'Toplam: ' + n + (u === 'Antworten' ? ' cevap' : ' oy') + ' = %100 = 360°. Daire grafiğinde %1\'e tam 3,6° karşılık gelir.'],
        // schraegbild7: the true length in Turkish word order ([KB], |KB|), the trapezia of the frustum, the material of the mass, the aria
        [/Die Seitenkante (<span class="g-cy">)\$\\overline\{SB\}\$(<\/span>) liegt schräg im Raum\. In beiden Rissen erscheint sie <b>verkürzt<\/b>\. Drehe sie im Grundriss um \$S'\$, bis sie parallel zur Rissachse liegt: \$B_0'\$\. /g,
            'Yanal ayrıt $1$$[KB]$$$2 uzayda eğik durur. İki görünümde de <b>kısalmış</b> görünür. Onu üstten görünümde, izdüşüm eksenine paralel olana kadar $$K\'$$ etrafında döndür: $$B_0\'$$. '],
        [/Die Ordnungslinie führt zu \$B_0''\$\. Die Strecke (<span class="g-lam">)\$\\overline\{S''B_0''\}\$(<\/span>) zeigt die <b>wahre Länge<\/b>\./g,
            'Bağlantı çizgisi $$B_0\'\'$$ noktasına götürür. $1$$[K\'\'B_0\'\']$$$2 doğru parçası <b>gerçek uzunluğu</b> gösterir.'],
        [/Die vier Seitenflächen sind Trapeze mit der Höhe \$h_y \\approx ([^$]+)\$\./g, 'Dört yan yüz, yüksekliği $$h_y \\approx $1$$ olan yamuklardır.'],
        [/Masse aus (Fichtenholz|Glas|Stahl) \(/g, (m, s) => ({ Fichtenholz: 'Ladin ağacından', Glas: 'Camdan', Stahl: 'Çelikten' }[s]) + ' yapılırsa kütle ('],
        [/^(.+) im (Schrägbild|Zweitafelbild)$/, (m, b, v) => (v === 'Schrägbild' ? 'Eğik görünümde ' : 'İki görünümde ') + ({ 'Würfel': 'küp', 'Quader': 'dikdörtgenler prizması',
            'Dreiecksprisma': 'üçgen prizma', 'Sechseckprisma': 'altıgen prizma', 'Quadratische Pyramide': 'kare piramit', 'Dreieckspyramide': 'üçgen piramit',
            'Pyramidenstumpf': 'kesik piramit' }[b] || b)],
        // faltnetz7: "6 Vierecke", "1 Viereck, 4 Dreiecke" after the name (a Turkish noun stays singular after a number), Euler K − A + Y,
        // the sentence about the regular solids
        [/(\d+) (Dreiecke?|Vierecke?|Fünfecke?|Sechsecke?)(?=, |<\/p>)/g, (m, n, w) => n + ' ' + ({ Dreieck: 'üçgen', Viereck: 'dörtgen', Fünfeck: 'beşgen',
            Sechseck: 'altıgen' }[w.replace(/e$/, '')])],
        [/\$e - k \+ f = /g, '$$K - A + Y = '],
        [/Alle Flächen sind gleiche regelmäßige (Dreiecke|Vierecke|Fünfecke|Sechsecke), an jeder Ecke stoßen (\d+) zusammen\./g, (m, w, n) => 'Bütün yüzler eş ' +
            { Dreiecke: 'eşkenar üçgenlerdir', Vierecke: 'karelerdir', Fünfecke: 'düzgün beşgenlerdir', Sechsecke: 'düzgün altıgenlerdir' }[w] + '; her köşede ' + n + ' tanesi birleşir.'],
        // eckenwinkel7: "So ist das <b>Ikosaeder</b> gebaut.", the gap, the aria
        [/So ist (?:der|das) <b>([^<]+)<\/b> gebaut\./g, (m, s) => '<b>' + ({ 'Tetraeder': 'Tetrahedron', 'Würfel': 'Küp', 'Oktaeder': 'Oktahedron',
            'Dodekaeder': 'Dodekahedron', 'Ikosaeder': 'İkosahedron' }[s] || s) + '</b> böyle oluşur.'],
        [/>Lücke (\d+)°</g, '>Boşluk $1°<'],
        [/^(\d+) regelmäßige (\d+)-Ecke an einer Ecke$/, (m, n, k) => 'Bir köşede ' + n + ' ' + ({ 3: 'düzgün üçgen', 4: 'kare', 5: 'düzgün beşgen', 6: 'düzgün altıgen' }[k] || 'düzgün ' + k + '-gen')],
        // book tr-16 mathe7-tr:
        // eckenwinkel7: its buttons have data-v 3 4 5 6, so the umstellen7 rule of tr-11 above (data-v="4" before data-v="5" → Özkütle)
        // also renamed "Quadrate"; only eckenwinkel7 has a button data-v="6" after them, umstellen7 ends at 5
        [/(data-v="4">)Özkütle(?=<\/button><button type="button" data-v="5">[^<]*<\/button><button type="button" data-v="6">)/g, '$1Kareler'],
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ]
});
