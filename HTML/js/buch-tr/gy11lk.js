/* js/buch-tr/gy11lk.js — Turkish for the widgets of js/buch-gy11lk.js.
 * Loaded by the Turkish editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy11lk', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // the examples of epsdelta, stetigkeit, linapprox ("x² bei 1" = "x², 1'de"), the products of verflechtung
        // ("Classic" and "Mix" stay as product names)
        'x² bei 1': "x², 1'de", '(x² − 4)/(x − 2) bei 2': "(x² − 4)/(x − 2), 2'de", 'sin x / x bei 0': "sin x / x, 0'da", '√x bei 4': "√x, 4'te",
        'Sprung bei 0': "0'da sıçrama", 'zwei Parabel- und Geradenstücke': 'parabol ve doğru parçası', 'Parameter $a$': 'Parametre $a$',
        'Gerade und Wurzel': 'doğru ve karekök', 'Lücke füllen': 'deliği doldur', 'Funktionswert $b$ an der Stelle 1': '1 noktasındaki fonksiyon değeri $b$',
        'eˣ bei 0': "eˣ, 0'da", 'sin x bei 0': "sin x, 0'da", 'ln x bei 1': "ln x, 1'de",
        'Kakao': 'Kakao', 'Zucker': 'Şeker', 'Milch': 'Süt', 'Zartbitter': 'Bitter', 'Vollmilch': 'Sütlü', 'Classic': 'Classic', 'Mix': 'Mix',
        // book tr-4 mathe12lk-tr:
        // stetigkeit (lb2-1): stetig = sürekli, Sprungstelle = sıçrama noktası, hebbare Unstetigkeit = kaldırılabilir süreksizlik
        'Abschnittsweise definierte Funktion mit Übergangsstelle': 'Birleşme noktası olan parçalı fonksiyon',
        // linapprox (lb2-2): lineare Approximation = doğrusal yaklaşım, Ausschnitt = pencere
        'Ausschnitt: halbe Breite $r$': 'Pencere: yarı genişlik $r$',
        'Funktionsgraph und Tangente in einem Ausschnitt, der sich verkleinern lässt': 'Küçültülebilen bir pencerede fonksiyon grafiği ve teğet',
        // produktregel (lb2-4): Produktregel = çarpım kuralı, Zuwachs = artış, Streifen = şerit, Ecke = köşe
        'Zuwachs $h$ von $x$': "$x$'in artışı $h$",
        'Rechteck mit den Seiten u und v und seinem Zuwachs aus zwei Streifen und einer Ecke': 'Kenarları u ve v olan dikdörtgen ve iki şerit ile bir köşeden oluşan artışı',
        // randextrema (lb2-5): lokal / global = yerel / mutlak, Rand = uç (aralığın uç noktası)
        'Funktionsgraph mit einem Intervall, seinen lokalen und globalen Extrema': 'Bir aralık, yerel ve mutlak ekstremumlarıyla fonksiyon grafiği',
        'linker Rand $a$': 'Sol uç $a$', 'rechter Rand $b$': 'Sağ uç $b$', 'lokales Maximum': 'yerel maksimum',
        'lokales Minimum': 'yerel minimum', 'Rand': 'uç', 'Art': 'Tür', 'Globales Maximum': 'Mutlak maksimum', 'globales Minimum': 'mutlak minimum',
        // rettung (lb2-8): Rettungsschwimmerin = cankurtaran, Lot = normal, Brechungsgesetz = kırılma yasası (Snell)
        'Tempo im Sand $v_1$ (m/s)': 'Kumda hız $v_1$ (m/s)', 'Tempo im Wasser $v_2$ (m/s)': 'Suda hız $v_2$ (m/s)',
        'Strand und Wasser: der Weg der Rettungsschwimmerin von A über den Punkt P an der Wasserlinie zum Schwimmer B':
            "Plaj ve su: cankurtaranın A'dan su kenarındaki P noktası üzerinden yüzücü B'ye giden yolu",
        'Die Zeit T in Abhängigkeit vom Punkt x, an dem sie ins Wasser geht': 'Suya girdiği x noktasına bağlı olarak T süresi',
        'Sand': 'Kum', 'Wasser': 'Su', 'T in s': 'T (s)',
        // book tr-5 mathe13lk-tr:
        // verflechtung (wp2-2): the chocolate factory of the widget (product names of tr-4 stay)
        'Tafeln „Classic“ $e_1$': '“Classic” tabletler $e_1$', 'Boxen „Mix“ $e_2$': '“Mix” kutular $e_2$',
        'Gozinto-Graph: drei Rohstoffe, zwei Zwischenprodukte, zwei Endprodukte, an den Pfeilen die benötigten Mengen': 'Gozinto grafı: üç hammadde, iki ara ürün, iki son ürün, okların üzerinde gereken miktarlar',
        // book tr-22 mathegy11lk-tr:
        'Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz': 'Kapak resmi: teğetiyle bir eğri, bir noktanın etrafındaki epsilon-delta şeridi ve örümcek ağı biçiminde bir sabit nokta yinelemesi',
        // epsdelta (lb1-1): Streifen = şerit, Behauptung = iddia
        'Streifenbreite $\\varepsilon$': 'Şerit genişliği $\\varepsilon$',
        'Graph mit einem waagerechten Streifen der Breite Epsilon um den Grenzwert und einem senkrechten Streifen der Breite Delta um die Stelle': 'Limitin etrafında epsilon genişliğinde yatay bir şerit ve noktanın etrafında delta genişliğinde dikey bir şerit olan grafik',
        // ablnachdef (lb1-2): Schrittweite = adım genişliği (tr-8), Sekante = kesen, Tangente = teğet (the canvas label)
        'Schrittweite $h = 10^{-k}$': 'Adım genişliği $h = 10^{-k}$', '$a = e$ setzen': '$a = e$ al', 'Tangente': 'Teğet',
        'Graph von a hoch x mit Sekante durch (0|1) und Tangente': "a üssü x grafiği, (0, 1)'den geçen kesen ve teğet",
        // drehraum (lb2): Drehachse = dönme ekseni, Drehmatrix = dönme matrisi (tr-5)
        'Dieses Bild braucht js/buch-vektoren.js.': 'Bu resim için js/buch-vektoren.js gerekir.', 'Drehachse:': 'Dönme ekseni:', 'Drehachse': 'Dönme ekseni',
        'x-Achse': 'x ekseni', 'y-Achse': 'y ekseni', 'z-Achse': 'z ekseni',
        'Ein Haus wird im Raum um eine Koordinatenachse gedreht': 'Uzayda bir ev bir koordinat ekseni etrafında döndürülüyor',
        // fixpunkt (wb2): Fixpunkt = sabit nokta, anziehend / abstoßend = çekici / itici, Spinnennetz = örümcek ağı
        'Funktion φ': 'Fonksiyon φ', 'Fixpunktiteration: Spinnennetz zwischen dem Graphen von φ und der Geraden y = x': 'Sabit nokta yinelemesi: φ grafiği ile y = x doğrusu arasında örümcek ağı',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // book tr-4 mathe12lk-tr:
        // stetigkeit ("<b>Stetig an der Stelle 1:</b>" has its rule below)
        [':</b> linksseitiger Grenzwert, rechtsseitiger Grenzwert und Funktionswert stimmen überein. Der Graph lässt sich ohne Absetzen zeichnen.',
            ':</b> soldan limit, sağdan limit ve fonksiyon değeri birbirine eşit. Grafik kalemi kaldırmadan çizilebilir.'],
        ['<b>Sprungstelle:</b> Die einseitigen Grenzwerte sind verschieden, der Graph springt um ', '<b>Sıçrama noktası:</b> Tek yönlü limitler farklı, grafiğin sıçraması '],
        ['. Stetig wird $f$ nur für $', '. $f$ yalnızca şu değerle sürekli olur: $'], ['<b>Hebbare Unstetigkeit:</b> Der Grenzwert ', '<b>Kaldırılabilir süreksizlik:</b> Limit '],
        [' existiert, aber der Funktionswert ist ', ' var, ama fonksiyon değeri '], ['. Mit $b = ', '. $b = '], ['$ wird die Lücke geschlossen.', '$ ile delik kapanır.'],
        // linapprox ("Tangente in $x_0 = …$:" and "weicht … ab, das sind … pro Einheit von $h$" have their rules below)
        ['$, also $f(x_0 + h)', '$, yani $f(x_0 + h)'], ['Am Rand des Ausschnitts ($h = \\pm', 'Pencerenin kenarında ($h = \\pm'],
        [' pro Einheit von $h$. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            ". $r$'yi küçült: Hata, $h$'nin küçülmesinden daha hızlı küçülür; eğri yakından bakınca teğeti gibi görünür."],
        ['. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            ". $r$'yi küçült: Hata, $h$'nin küçülmesinden daha hızlı küçülür; eğri yakından bakınca teğeti gibi görünür."],
        // produktregel
        ['$ bei $x = 1{,}5$. Wächst $x$ um $h$, wächst die Fläche $u \\cdot v$ um zwei Streifen und eine Ecke:',
            '$, $x = 1{,}5$ noktasında. $x$, $h$ kadar artarsa $u \\cdot v$ alanı iki şerit ve bir köşe kadar artar:'],
        ['Für $h \\to 0$ geht die Ecke $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ gegen $0 \\cdot v\'$, übrig bleibt $u\\,v\' + u\'\\,v = ',
            '$h \\to 0$ için köşe $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$, $0 \\cdot v\'$ değerine gider; geriye $u\\,v\' + u\'\\,v = '],
        ['$: die <b>Produktregel</b>.', '$ kalır: <b>çarpım kuralı</b>.'],
        // randextrema
        ['$ auf $[', '$, $['],
        [']$. Kandidaten: die Stellen mit $f\'(x) = 0$ und Vorzeichenwechsel im Inneren, dazu die beiden Ränder.',
            "]$ aralığında. Adaylar: içeride $f'(x) = 0$ olan ve işaret değiştiren noktalar, ayrıca iki uç."],
        [' auf dem Intervall. ', ' (aralık üzerinde). '],
        ['Ein globales Extremum liegt am <b>Rand</b>: Dort ist $f\'$ nicht null.', "Bir mutlak ekstremum <b>uçta</b> bulunuyor: Orada $f'$ sıfır değil."],
        ['Hier liegen beide globalen Extrema im Inneren.', 'Burada iki mutlak ekstremum da aralığın içinde.'],
        // rettung
        ['Bei $x = ', '$x = '], ['$ m braucht sie ', '$ m için '], [' s, am schnellsten ist sie bei <b>$x \\approx ', ' s gerekiyor, en hızlısı <b>$x \\approx '],
        ['$ m</b> mit ', '$ m</b> ile '], [' s (grün).', ' s (yeşil).'],
        ['Winkel zum Lot: im Sand $\\alpha = ', 'Normalle yapılan açılar: kumda $\\alpha = '], ['$, im Wasser $\\beta = ', '$, suda $\\beta = '],
        ['$. Im Optimum ist $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: ', '$. En iyi noktada $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: '],
        ['$, das Brechungsgesetz.', '$: kırılma yasası (Snell yasası).'],
        // book tr-5 mathe13lk-tr:
        // verflechtung (wp2-2)
        ['In einem Schritt: $C = A \\cdot B = ', 'Tek adımda: $C = A \\cdot B = '], ['$ gibt den Rohstoffbedarf je Endprodukt an, und $C \\cdot \\vec{e} = ', '$ son ürün başına hammadde ihtiyacını verir ve $C \\cdot \\vec{e} = '],
        ['Zwischenprodukte: $\\vec{z} = B \\cdot \\vec{e} = ', 'Ara ürünler: $\\vec{a} = B \\cdot \\vec{e} = '], ['Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', 'Hammaddeler: $\\vec{h} = A \\cdot \\vec{a} = '],
        // book tr-22 mathegy11lk-tr:
        // epsdelta ("Orange: alle $y$ mit …" and "Blau: Für alle $x \neq …$ mit …" have their rules below)
        ['$, Behauptung: $', '$, iddia: $'], [' (exakt: $', ' (tam değer: $'],
        ['\\text{ rechts, } ', '\\text{ sağda, } '], ['\\text{ links, also } ', '\\text{ solda, yani } '],
        ['. Mach $\\varepsilon$ kleiner: Es gibt immer noch ein $\\delta > 0$. Genau das heißt „Grenzwert“.', ". $\\varepsilon$'u küçült: Yine de bir $\\delta > 0$ vardır. “Limit” tam olarak bu demektir."],
        ['Kein $\\delta$ passt:', 'Hiçbir $\\delta$ uymaz:'],
        ['So nah man der 0 von links auch kommt, dort ist $f(x) = -1$, also mindestens 2 vom behaupteten Grenzwert entfernt. Für $\\varepsilon < 2$ scheitert jede Wahl. Die Funktion hat bei 0 keinen Grenzwert, nur einseitige.',
    "0'a soldan ne kadar yaklaşılırsa yaklaşılsın orada $f(x) = -1$, yani iddia edilen limitten en az 2 uzakta. $\\varepsilon < 2$ için her seçim başarısız olur. Fonksiyonun 0'da limiti yok, yalnızca tek yönlü limitleri var."],
        // ablnachdef ("Für $a = 2$ geht der Quotient gegen …" has its rule below)
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0, 1)$.', ": $h \\to 0$ için $\\dfrac{a^h - 1}{h}$ ifadesinin limitini, yani $(0, 1)$'deki eğimi bilmek yeterlidir."],
        ['$, also $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. ', '$, yani $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. '],
        ['Für $a = e$ ist der Grenzwert genau 1: $\\left(e^x\\right)\' = e^x$.', '$a = e$ için limit tam olarak 1: $\\left(e^x\\right)\' = e^x$.'],
        ['Bei welcher Basis ist der Grenzwert genau 1?', 'Limit hangi tabanda tam olarak 1 olur?'],
        // drehraum ("Drehung um die z-Achse um 90°:" has its rule below)
        ['$. Die Koordinate längs der Drehachse bleibt gleich, ', '$. Dönme ekseni boyunca koordinat aynı kalır, '], ['die beiden anderen werden wie in der Ebene gedreht.', 'diğer ikisi düzlemdeki gibi döndürülür.'],
        // verflechtung (lb2): the quantities under the boxes of the Gozinto graph ("12 ME"), ME = birim as in bgy13lk.js
        [' ME', ' birim'],
        // fixpunkt
        ['10 Schritte', '10 adım'],
        ['Hier ist $\\varphi\'(x^*) = 0$: Die Folge konvergiert extrem schnell, die Zahl der richtigen Stellen verdoppelt sich etwa bei jedem Schritt (das ist das Newton-Verfahren für $x^2 - 2 = 0$).',
    "Burada $\\varphi'(x^*) = 0$: Dizi son derece hızlı yakınsar, doğru basamak sayısı her adımda yaklaşık iki katına çıkar (bu, $x^2 - 2 = 0$ için Newton yöntemidir)."],
        ['Wegen $|\\varphi\'(x^*)| < 1$ ist der Fixpunkt <b>anziehend</b>: Nahe bei $x^*$ schrumpft der Fehler bei jedem Schritt etwa um diesen Faktor.',
    "$|\\varphi'(x^*)| < 1$ olduğundan sabit nokta <b>çekicidir</b>: $x^*$'ın yakınında hata her adımda yaklaşık bu çarpan kadar küçülür."],
        [' Weil $\\varphi\' < 0$ ist, springt die Folge um den Fixpunkt herum (Spirale).', " $\\varphi' < 0$ olduğundan dizi sabit noktanın etrafında bir o yana bir bu yana sıçrar (sarmal)."],
        [' Weil $\\varphi\' > 0$ ist, nähert sie sich von einer Seite (Treppe).', " $\\varphi' > 0$ olduğundan dizi tek taraftan yaklaşır (merdiven)."],
        ['Hier ist $|\\varphi\'(x^*)| = 1$: Der Satz sagt nichts. Bei $\\varphi(x) = \\tfrac2x$ springt die Folge ewig zwischen zwei Werten hin und her, ein Zyklus.',
    "Burada $|\\varphi'(x^*)| = 1$: Teorem hiçbir şey söylemez. $\\varphi(x) = \\tfrac2x$ için dizi sonsuza dek iki değer arasında gidip gelir: bir döngü."],
        ['Wegen $|\\varphi\'(x^*)| > 1$ ist der Fixpunkt <b>abstoßend</b>: Selbst ganz nahe bei $x^*$ wächst der Fehler, die Folge läuft weg.',
    "$|\\varphi'(x^*)| > 1$ olduğundan sabit nokta <b>iticidir</b>: $x^*$'a çok yakında bile hata büyür, dizi uzaklaşır."],
        ['$ mit $\\varphi(x) = ', '$, $\\varphi(x) = '], ['$, Fixpunkt $x^* \\approx ', '$; sabit nokta $x^* \\approx '], ['$ (grün), $|\\varphi\'(x^*)| \\approx ', '$ (yeşil), $|\\varphi\'(x^*)| \\approx '],
        ['\\text{sehr groß}', '\\text{çok büyük}'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-4 mathe12lk-tr:
        // stetigkeit: "<b>Stetig an der Stelle 1:</b>" → "<b>1 noktasında sürekli:</b>"
        [/<b>Stetig an der Stelle ([^:<]+):/g, '<b>$1 noktasında sürekli:'],
        // linapprox: "$f(x) = x^2$, Tangente in $x_0 = 1$: $t(x) = …$" → "…, $x_0 = 1$ noktasındaki teğet: $t(x) = …$"
        [/, Tangente in \$x_0 = ([^$]+)\$: \$/g, ', $x_0 = $1$ noktasındaki teğet: $'],
        // linapprox: "… höchstens um 0,0123 ab, das sind 0,0246 pro Einheit von $h$" (the separable verb "weicht … ab")
        [/\) weicht die Tangente höchstens um ([^ <]+) ab, das sind ([^ <]+) pro Einheit von \$h\$/g, (m, e, q) => ') teğet en fazla ' + e + " sapar, yani $h$'nin birimi başına " + q],
        // randextrema: the German interval with a thin space and a space after the semicolon → [0, 6], [0{,}5; 6]
        [/\[([-−]?\d+(?:\{,\}\d+)?);\\, ([-−]?\d+(?:\{,\}\d+)?)\](?=\$\. Kandidaten)/g, (m, x, y) => '[' + x + (/\{,\}/.test(x + y) ? '; ' : ', ') + y + ']'],
        // book tr-5 mathe13lk-tr:
        // verflechtung (wp2-2): the order sentence in Turkish word order
        [/Für ([\d.,]+) Tafeln und ([\d.,]+) Boxen braucht man <b>([\d.,]+) ME Kakao, ([\d.,]+) ME Zucker und ([\d.,]+) ME Milch<\/b>\./g, '$1 tablet ve $2 kutu için <b>$3 birim kakao, $4 birim şeker ve $5 birim süt</b> gerekir.'],
        // verflechtung: the node names R1, Z1, E1 → H1 (hammadde), A1 (ara ürün), S1 (son ürün), as on the page of tr-5 (sozluk tr-1: R1–R3 → H1–H3)
        [/(<text class="lk-gz-name"[^>]*>)([RZE])(\d)<\/text>/g, (m, t, l, d) => t + ({ R: 'H', Z: 'A', E: 'S' })[l] + d + '</text>'],
        // book tr-22 mathegy11lk-tr:
        // epsdelta: "Orange: alle $y$ mit $|y - 1| < \varepsilon = 0{,}5$." → "Turuncu: $|y - 1| < … $ olan tüm $y$ değerleri."
        [/\. Orange: alle \$y\$ mit (\$\|y - [^$]*\$)\./g, (m, c) => '. Turuncu: ' + c + ' olan tüm $y$ değerleri.'],
        // epsdelta: "Blau: Für alle $x \neq 1$ mit $|x - 1| < \delta$ liegt $f(x)$ im orangen Streifen. Das größte passende $\delta$ ist hier etwa"
        [/Blau: Für alle (\$x \\neq [^$]*\$) mit (\$\|x - [^$]*\| < \\delta\$) liegt \$f\(x\)\$ im orangen Streifen\. Das größte passende \$\\delta\$ ist hier etwa /g,
    (m, a, b) => 'Mavi: ' + b + ' olan tüm ' + a + ' için $f(x)$ turuncu şeridin içinde. Uygun en büyük $\\delta$ burada yaklaşık '],
        // ablnachdef: "Für $a = 2$ geht der Quotient gegen $\ln a \approx 0{,}69315$" → "$a = 2$ için bölüm $\ln a \approx …$ değerine gider"
        [/Für (\$a = [^$]*\$) geht der Quotient gegen (\$\\ln a \\approx [^$]*)\$/g, (m, a, l) => a + ' için bölüm ' + l + '$ değerine gider'],
        // drehraum: "Drehung um die z-Achse um 90°:" → "z ekseni etrafında 90° dönme:"
        [/Drehung um die ([xyz])-Achse um (\d+)°:/g, '$1 ekseni etrafında $2° dönme:'],
    ]
});
