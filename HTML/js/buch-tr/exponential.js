/* js/buch-tr/exponential.js — Turkish for the widgets of js/buch-exponential.js.
 * Loaded by the Turkish editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('exponential', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // book tr-9 mathegy11-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // wachstumsmodell: the four models, their examples, sliders and axis labels; the letters B, d, q, k, S stay ("sınır S")
        'beschränkt': 'sınırlı', 'logistisch': 'lojistik',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': 'Kumbara: başta 50 €, her hafta 20 € ekleniyor.',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': 'Bakteri kültürü: 200 bakteri, her saat %30 daha fazla.',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
            'Buzdolabından çıkan bir içecek (6 °C) oda sıcaklığına (22 °C) kadar ısınır. Oda sıcaklığına olan fark her dakika %15 küçülür.',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': '800 öğrencili bir okulda bir söylenti: Başta 10 kişi biliyor.',
        'Betrag in €': 'Miktar (€)', 'Anzahl': 'Adet', 'Temperatur in °C': 'Sıcaklık (°C)', 'kennen es': 'bilen kişi',
        'Anfangsbestand $B_0$': 'Başlangıç miktarı $B_0$', 'Zunahme $d$ pro Schritt': 'Adım başına artış $d$', 'Wachstumsfaktor $q$': 'Büyüme çarpanı $q$',
        'Anteil $k$ des Abstands pro Schritt': 'Uzaklığın adım başına küçülme oranı $k$', 'Wachstumskonstante $k$': 'Büyüme sabiti $k$',
        'Schranke $S$': 'Sınır $S$', 'Anzahl der Schritte': 'Adım sayısı', 'Bestand Schritt für Schritt': 'Adım adım miktar',
        'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': 'Ardışık değerlerin <b>farkı</b> sabittir.',
        // logfunktion: the base a and the shifts d, e stay as the widget writes them ('Basis $a$' = 'Taban $a$' is a word of funktionen.js)
        'Verschiebung $d$ nach rechts': 'Sağa öteleme $d$', 'Verschiebung $e$ nach oben': 'Yukarı öteleme $e$',
        'Logarithmusfunktion mit Asymptote': 'Asimptotuyla logaritma fonksiyonu', 'senkrechte Asymptote': 'düşey asimptot',
        'Die Basis $a = 1$ ist nicht erlaubt: $1^y$ ist immer $1$, man kann also nicht nach $y$ auflösen.':
            "$a = 1$ tabanına izin verilmez: $1^y$ her zaman $1$'dir, yani $y$'ye göre çözülemez.",
        // rechenschieber: Rechenschieber = hesap cetveli ('Faktor $a$' = 'Çarpan $a$' is a word of funktionen.js)
        'Faktor $b$': 'Çarpan $b$', 'Rechenschieber: verschiebbare Zunge über einer festen Skala': 'Hesap cetveli: sabit bir ölçeğin üzerinde kayan bir dil',
        // verkettung: Verknüpfung = işlem, Ergebnis = sonuç (as js/buch-tr/stochastik.js and zahlen.js, which these pages do not load)
        'Verknüpfung:': 'İşlem:', 'Verknüpfung': 'İşlem', 'Ergebnis': 'Sonuç', 'Funktion f': 'Fonksiyon f', 'Funktion g': 'Fonksiyon g',
        'Zwei Funktionen und ihre Verknüpfung': 'İki fonksiyon ve işlemin sonucu',
        'Beim Quotienten fallen außerdem alle Stellen weg, an denen $g(x) = 0$ ist.': 'Bölümde ayrıca $g(x) = 0$ olan bütün yerler tanım kümesinden çıkar.',
        'Der Definitionsbereich ist der Bereich, in dem <b>beide</b> Funktionen definiert sind.': 'Tanım kümesi, <b>iki</b> fonksiyonun da tanımlı olduğu kümedir.',
        'Im Allgemeinen ist $f(g(x)) \\neq g(f(x))$: Probier die andere Reihenfolge.': 'Genel olarak $f(g(x)) \\neq g(f(x))$: Öbür sırayı dene.',
        // expanwendung (APPS): the situations, their units and sentences; the question is a rule below
        'Medikament': 'İlaç', 'Bakterien': 'Bakteri', 'Sachverhalt': 'Durum', 'Zielwert $Z$': 'Hedef değer $Z$',
        'Wachstums- oder Zerfallskurve mit Zielwert': 'Hedef değerli büyüme ya da azalma eğrisi',
        '2000 € werden mit 3 % pro Jahr verzinst.': '2000 € yıllık %3 faizle değerlendiriliyor.',
        'Kohlenstoff-14 zerfällt mit einer Halbwertszeit von 5730 Jahren.': 'Karbon-14, 5730 yıllık yarı ömürle bozunur.',
        '400 mg eines Wirkstoffs, der Körper baut pro Stunde 20 % ab.': "Bir etken maddeden 400 mg; vücut her saat %20'sini parçalar.",
        '500 Bakterien, die Anzahl verdoppelt sich alle 3 Stunden.': '500 bakteri; sayıları her 3 saatte iki katına çıkar.',
        't in Jahre': 't (yıl)', 't in Stunden': 't (saat)', 'in €': '€ olarak', 'in %': '% olarak', 'in mg': 'mg olarak',
        // funktionsklassen (CLASSES): the classes, the rows of the profile (kimlik kartı), the canvas labels (log as in Turkish schools)
        'ganzrational': 'polinom', 'gebrochenrational': 'rasyonel', 'logarithmisch': 'logaritmik', 'trigonometrisch': 'trigonometrik',
        'Term': 'İfade', 'Verlauf': 'Gidiş', 'Besonderheit': 'Özellik', 'Asymptote': 'Asimptot', 'Nullstelle und Asymptote': 'Kök ve asimptot', 'Beispiel': 'Örnek',
        'lg x': 'log x', 'Funktionsklasse': 'Fonksiyon türü', 'Typische Graphen der gewählten Funktionsklasse': 'Seçilen fonksiyon türünün tipik grafikleri',
        '$a_n x^n + \\ldots + a_1 x + a_0$, zum Beispiel $x^2$ oder $x^3 - 3x$': '$a_n x^n + \\ldots + a_1 x + a_0$, örneğin $x^2$ ya da $x^3 - 3x$',
        'alle reellen Zahlen': 'bütün gerçek sayılar', 'höchstens $n$ Stück (Grad $n$)': 'en fazla $n$ tane (derece $n$)',
        'für große $|x|$ bestimmt der Summand mit dem höchsten Exponenten den Verlauf, keine Asymptoten':
            'büyük $|x|$ değerlerinde gidişi en yüksek üslü terim belirler, asimptot yok',
        'nur gerade Exponenten: achsensymmetrisch zur $y$-Achse, nur ungerade: punktsymmetrisch zum Ursprung':
            'yalnızca çift üsler: $y$ eksenine göre simetrik; yalnızca tek üsler: orijine göre simetrik',
        'ein Bruch mit $x$ im Nenner, zum Beispiel $\\tfrac{1}{x}$ oder $\\tfrac{2}{x - 1} + 1$': 'paydasında $x$ bulunan bir kesir, örneğin $\\tfrac{1}{x}$ ya da $\\tfrac{2}{x - 1} + 1$',
        'alle reellen Zahlen außer den Nullstellen des Nenners': 'paydanın kökleri dışındaki bütün gerçek sayılar',
        'Fahrzeit $t = \\tfrac{s}{v}$ bei fester Strecke': 'sabit bir yolda yolculuk süresi $t = \\tfrac{s}{v}$',
        '$\\sqrt{x}$, verschoben oder gestreckt': '$\\sqrt{x}$, ötelenmiş ya da uzatılmış',
        '$x \\geq 0$ (beim Grundtyp)': '$x \\geq 0$ (temel fonksiyonda)', '$y \\geq 0$ (beim Grundtyp)': '$y \\geq 0$ (temel fonksiyonda)',
        'Umkehrfunktion von $y = x^2$ für $x \\geq 0$, keine Asymptote': "$x \\geq 0$ için $y = x^2$'nin ters fonksiyonu, asimptot yok",
        '$a \\cdot b^x$ mit $b > 0$, $b \\neq 1$': '$b > 0$, $b \\neq 1$ olmak üzere $a \\cdot b^x$',
        '$y > 0$ (für $a > 0$), also keine Nullstelle': '$y > 0$ ($a > 0$ için), yani kök yok',
        'die $x$-Achse, alle Graphen $b^x$ gehen durch $(0 \\mid 1)$': '$x$ ekseni; bütün $b^x$ grafikleri $(0, 1)$ noktasından geçer',
        'Wachstum und Zerfall, Zinseszins': 'büyüme ve azalma, bileşik faiz',
        '$\\log_a x$ mit $a > 0$, $a \\neq 1$': '$a > 0$, $a \\neq 1$ olmak üzere $\\log_a x$',
        'Nullstelle $x = 1$, senkrechte Asymptote: die $y$-Achse': 'kök $x = 1$, düşey asimptot: $y$ ekseni',
        'Richterskala, Dezibel, pH-Wert': 'Richter ölçeği, desibel, pH değeri',
        '$\\sin x$, $\\cos x$, $\\tan x$, auch $a \\cdot \\sin(b(x - c)) + d$': '$\\sin x$, $\\cos x$, $\\tan x$, ayrıca $a \\cdot \\sin(b(x - c)) + d$',
        'Sinus und Kosinus: alle reellen Zahlen; Tangens: ohne $\\tfrac{\\pi}{2} + k\\pi$': 'sinüs ve kosinüs: bütün gerçek sayılar; tanjant: $\\tfrac{\\pi}{2} + k\\pi$ hariç',
        'Sinus und Kosinus: $-1 \\leq y \\leq 1$; Tangens: alle reellen Zahlen': 'sinüs ve kosinüs: $-1 \\leq y \\leq 1$; tanjant: bütün gerçek sayılar',
        'Schwingungen, Gezeiten, Tageslänge': 'salınımlar, gelgit, gün uzunluğu',
        // skizze (SK): the steps in Turkish school notation (tepe noktası T(1, 4), orta doğru, maksimum / minimum noktası)
        'Grundfunktion $2^x$, um 4 nach <b>unten</b> verschoben: waagerechte Asymptote $y = -4$.': 'Temel fonksiyon $2^x$, 4 birim <b>aşağı</b> ötelenmiş: yatay asimptot $y = -4$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = 1 - 4 = -3$.': '$y$ eksenini kestiği nokta: $f(0) = 1 - 4 = -3$.',
        'Nullstelle: $2^x = 4 \\Rightarrow x = 2$.': 'Kök: $2^x = 4 \\Rightarrow x = 2$.',
        'Ein Punkt mehr: $f(3) = 8 - 4 = 4$. Streng monoton steigend.': 'Bir nokta daha: $f(3) = 8 - 4 = 4$. Kesin artan.',
        'Scheitelpunktform: Scheitel $S(1 \\mid 4)$, nach <b>unten</b> geöffnet, so breit wie die Normalparabel.': 'Tepe noktası biçimi: tepe noktası $T(1, 4)$, kolları <b>aşağı</b> doğru, temel parabol kadar geniş.',
        'Nullstellen: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, also $x = -1$ und $x = 3$.': 'Kökler: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, yani $x = -1$ ve $x = 3$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = -1 + 4 = 3$, gespiegelt an $x = 1$ auch $(2 \\mid 3)$.': '$y$ eksenini kestiği nokta: $f(0) = -1 + 4 = 3$; $x = 1$ doğrusuna göre yansıması $(2, 3)$ de grafiğin üzerindedir.',
        'Grundfunktion $\\tfrac1x$, um 2 nach rechts verschoben: <b>Polstelle</b> $x = 2$ mit senkrechter Asymptote.': 'Temel fonksiyon $\\tfrac1x$, 2 birim sağa ötelenmiş: düşey asimptotlu <b>kutup noktası</b> $x = 2$.',
        'Um 1 nach oben verschoben: waagerechte Asymptote $y = 1$.': '1 birim yukarı ötelenmiş: yatay asimptot $y = 1$.',
        'Nullstelle: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.': 'Kök: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.',
        '$y$-Achse: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; rechts der Polstelle zum Beispiel $f(3) = 2$.': '$y$ ekseni: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; kutup noktasının sağında örneğin $f(3) = 2$.',
        'Grundfunktion $\\log_2 x$, um 1 nach <b>links</b> verschoben: Definitionsbereich $x > -1$, senkrechte Asymptote $x = -1$.': 'Temel fonksiyon $\\log_2 x$, 1 birim <b>sola</b> ötelenmiş: tanım kümesi $x > -1$, düşey asimptot $x = -1$.',
        'Nullstelle: $x + 1 = 1 \\Rightarrow x = 0$. Sie ist zugleich der Schnittpunkt mit der $y$-Achse.': 'Kök: $x + 1 = 1 \\Rightarrow x = 0$. Bu aynı zamanda $y$ eksenini kestiği noktadır.',
        'Weitere Punkte an Zweierpotenzen: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.': "2'nin kuvvetlerinde başka noktalar: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.",
        'Mittellinie $y = 1$, Amplitude 2: Die Werte liegen zwischen $-1$ und $3$.': 'Orta doğru $y = 1$, genlik 2: Değerler $-1$ ile $3$ arasındadır.',
        'Periode $2\\pi$ wie beim Sinus. Hochpunkt bei $\\tfrac{\\pi}{2}$, Tiefpunkt bei $\\tfrac{3\\pi}{2}$.': "Periyot sinüsteki gibi $2\\pi$. Maksimum noktası $\\tfrac{\\pi}{2}$'de, minimum noktası $\\tfrac{3\\pi}{2}$'de.",
        'Auf der Mittellinie bei $0$, $\\pi$ und $2\\pi$.': "$0$, $\\pi$ ve $2\\pi$'de orta doğrunun üzerinde.",
        'Ausklammern: $x(x^2 - 4) = x(x - 2)(x + 2)$, Nullstellen $-2$, $0$ und $2$.': 'Ortak paranteze alma: $x(x^2 - 4) = x(x - 2)(x + 2)$, kökler $-2$, $0$ ve $2$.',
        'Nur ungerade Exponenten: <b>punktsymmetrisch</b> zum Ursprung. Für große $x$ entscheidet $x^3$: rechts nach oben, links nach unten.':
            'Yalnızca tek üsler: orijine göre <b>simetrik</b>. Büyük $x$ değerlerinde $x^3$ belirler: sağda yukarı, solda aşağı.',
        'Zwei Punkte: $f(1) = -3$ und, symmetrisch, $f(-1) = 3$.': 'İki nokta: $f(1) = -3$ ve simetrik olarak $f(-1) = 3$.',
        'Nächster Schritt': 'Sonraki adım', 'Graph zeigen': 'Grafiği göster', 'Andere Funktion': 'Başka fonksiyon',
        'Skizze: charakteristische Punkte und Asymptoten': 'Taslak: karakteristik noktalar ve asimptotlar',
        'Überleg zuerst selbst: Welche Grundfunktion steckt darin? Wie ist sie verschoben oder gestreckt? Dann Schritt für Schritt aufdecken.':
            'Önce kendin düşün: İçinde hangi temel fonksiyon var? Nasıl ötelenmiş ya da uzatılmış? Sonra adım adım aç.',
        // wachstumsmodell, expanwendung: the time units of MODELS and APPS (as js/buch-tr/funktionen.js 'Stunden': 'saat' and finanz.js 'Jahre': 'Yıl')
        'Wochen': 'hafta', 'Minuten': 'dakika', 'Tage': 'gün', 'Jahre': 'Yıl',
        // book tr-22 mathegy11lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // book tr-9 mathegy11-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // wachstumsmodell
        ['rekursiv: $B_0 = ', 'yinelemeli: $B_0 = '], ['explizit: $', 'açık: $'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', 'Ardışık değerlerin <b>bölümü</b> sabittir: '], ['Der Bestand bleibt gleich.', 'Miktar değişmez.'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', '<b>Sınıra olan uzaklık</b> $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$ çarpanıyla küçülür; miktar $S$ değerine gittikçe yaklaşır ama onu hiç aşmaz.'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', 'Miktar başta neredeyse üstel olarak büyür, en hızlı $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
            '$ civarında büyür, sonra sınır onu yavaşlatır. Bu adım adım hesap için basit bir açık formül yoktur; adım adım, en iyisi bir elektronik tabloyla hesaplanır.'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>Dikkat:</b> $k$ bu kadar büyük olunca miktar sınırın üstüne sıçrar ve salınım yapar.'],
        [' % pro Schritt (Abnahme).', ' % (adım başına, azalma).'], [' % pro Schritt.', ' % (adım başına).'],
        // logfunktion (after the rules: \lg is \log there)
        ['streng monoton <b>steigend</b> ($a > 1$)', 'kesin <b>artan</b> ($a > 1$)'], ['streng monoton <b>fallend</b> ($0 < a < 1$)', 'kesin <b>azalan</b> ($0 < a < 1$)'],
        ['Definitionsbereich $x > ', 'Tanım kümesi $x > '], ['$ · Wertebereich: alle reellen Zahlen · ', '$ · görüntü kümesi: bütün gerçek sayılar · '],
        ['Nullstelle: $', 'Kök: $'], [' · weiße Punkte: $(', ' · beyaz noktalar: $('],
        // rechenschieber (the \lg of the widget is \log after the rule of js/buch-tr/funktionen.js)
        ['Der Anfang der oberen Skala steht über $a = ', 'Üst ölçeğin başlangıcı $a = '], ['$, der Läufer über $b = ', '$ üzerinde, imleç üst ölçekteki $b = '],
        ['$ auf der oberen Skala. Unten liest man ab: <b>$', '$ üzerinde duruyor. Alttan okunan: <b>$'],
        [' · Weil $a \\cdot b > 10$ ist, steht hier der <b>rechte</b> Index über $a$, man liest $\\tfrac{a \\cdot b}{10}$ ab: $a \\cdot b = ',
            ' · $a \\cdot b > 10$ olduğu için burada <b>sağdaki</b> işaret $a$ üzerinde durur ve $\\tfrac{a \\cdot b}{10}$ okunur: $a \\cdot b = '],
        ['Längen auf der Skala sind Logarithmen: $\\log ', 'Ölçekteki uzunluklar logaritmadır: $\\log '], ['Längen auf der Skala sind Logarithmen: $\\lg ', 'Ölçekteki uzunluklar logaritmadır: $\\log '],
        ['$. Aus dem Addieren der Längen wird ein Multiplizieren der Zahlen.', '$. Uzunlukları toplamak, sayıları çarpmaya dönüşür.'],
        // verkettung (FN.dom and the notes)
        ['Unter der Wurzel darf keine negative Zahl stehen.', 'Kök içinde negatif bir sayı olamaz.'], ['Ein Nenner darf nicht null werden.', 'Bir payda sıfır olamaz.'],
        ['Innere Funktion: $', 'İç fonksiyon: $'], ['$, äußere Funktion: $', '$, dış fonksiyon: $'],
        ['$. Man setzt die innere in die äußere ein.', '$. İç fonksiyon dış fonksiyonda yerine yazılır.'],
        [' Darum muss man prüfen, für welche $x$ die innere Funktion einen erlaubten Wert liefert.', ' Bu yüzden iç fonksiyonun hangi $x$ değerleri için izin verilen bir değer verdiği kontrol edilmelidir.'],
        // funktionsklassen: two cells that start with <b>
        ['<b>Polstellen</b> mit senkrechten Asymptoten, oft eine waagerechte Asymptote', '<b>kutup noktaları</b> ve düşey asimptotlar, çoğu zaman bir yatay asimptot'],
        ['<b>periodisch</b>: Periode $2\\pi$ bei Sinus und Kosinus, $\\pi$ beim Tangens', '<b>periyodik</b>: sinüs ve kosinüste periyot $2\\pi$, tanjantta $\\pi$'],
        // skizze
        ['Skizziere ohne Taschenrechner:', 'Hesap makinesi kullanmadan taslağını çiz:'],
        ['Jetzt die Punkte glatt verbinden und die Asymptoten beachten. So sieht der Graph aus.', 'Şimdi noktaları düzgünce birleştir ve asimptotlara dikkat et. Grafik böyle görünür.'],
        [')$ und $(', ')$ ve $('],
        // book tr-22 mathegy11lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-9 mathegy11-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // wachstumsmodell: "+30 % pro Schritt." → "her adımda +%30." (the percent sign moves in POST)
        [/konstant: ([+−])(\d+(?:,\d+)?) % pro Schritt( \(Abnahme\))?\./g, (m, s, n, a) => 'konstant: her adımda ' + s + n + ' %' + (a ? ' (azalma)' : '') + '.'],
        // logfunktion: "· Gespiegelt an $y = x$ wird daraus die Exponentialfunktion $y = 2^x$."
        [/ · Gespiegelt an \$y = x\$ wird daraus die Exponentialfunktion \$y = ([^$]*)\^x\$\./g, ' · $y = x$ doğrusuna göre yansıtılınca $y = $1^x$ üstel fonksiyonu elde edilir.'],
        // expanwendung: the question above the solution and the unit after the result
        [/>Wann ist das Kapital auf ([\d.,]+) €\?</g, '>Sermaye ne zaman $1 € olur?<'],
        [/>Wann ist der Anteil auf ([\d.,]+) %\?</g, '>Oran ne zaman %$1 olur?<'],
        [/>Wann sind nur noch ([\d.,]+) mg übrig\?</g, '>Ne zaman yalnızca $1 mg kalır?<'],
        [/>Wann sind es ([\d.,]+)\?</g, '>Sayı ne zaman $1 olur?<'],
        [/\$ (Jahre|Stunden)<\/p>/g, (m, u) => '$ ' + (u === 'Jahre' ? 'yıl' : 'saat') + '</p>'],
        // skizze: "(Funktion 1 von 6)"
        [/\(Funktion (\d+) von (\d+)\)/g, '(fonksiyon $1 / $2)'],
        // book tr-22 mathegy11lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
