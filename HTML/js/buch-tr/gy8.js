/* js/buch-tr/gy8.js — Turkish for the widgets of js/buch-gy8.js.
 * Loaded by the Turkish editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy8', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book tr-12 mathegy8-tr:
        // titelbildgy8
        'Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm':
            'Kapak resmi: bir merkezden büyütülen bir üçgen, a², iki kez ab ve b² parçalarından bir kare, kesişim noktalarıyla iki doğru ve bir ağaç diyagramı',
        // termbaum8 (Term = cebirsel ifade, Teilterm = alt ifade, Knoten = düğüm; sözlük mathegy8-tr)
        'Term': 'İfade', 'Wert für $x$': '$x$ için değer',
        // binomformeln8 (binomische Formeln = özdeşlikler: 1. iki terimin toplamının karesi, 2. farkının karesi, 3. iki kare farkı)
        '1. Formel': '1. özdeşlik', '2. Formel': '2. özdeşlik', '3. Formel': '3. özdeşlik', 'Binomische Formel': 'Özdeşlik',
        'Binomische Formel als Flächenbild': 'Alan modeli olarak özdeşlik',
        // gluecksrad8 (Glücksrad = çarkıfelek, Feld = dilim, Laplace-Versuch = Laplace deneyi; the counts are rules below)
        'Felder': 'Dilimler', 'ein Feld weniger': 'bir dilim eksik', 'ein Feld mehr': 'bir dilim fazla', 'gleich groß': 'eşit büyüklükte',
        'verschieden groß': 'farklı büyüklükte', 'Größe der Felder': 'Dilimlerin büyüklüğü', 'Drehen': 'Çevir',
        // ziffern8 (coin: Wappen = tura T, Zahl = yazı Y; "Würfel" is the die here; the sentences with numbers are rules below)
        'als Münze': 'para olarak', 'als Würfel': 'zar olarak', 'Lesart': 'Okuma biçimi', 'Neue Tabelle': 'Yeni tablo',
        // wegzeit8 (Mia → Selin, as sözlük mathegy7-tr; the distance s and the time t stay; "m cinsinden s" as js/buch-tr/integral.js)
        'Zeit $t$ in min': 'Zaman $t$ (min)', 't in min': 'min cinsinden t', 's in m': 'm cinsinden s', 'Weg-Zeit-Diagramm des Schulwegs': 'Okul yolunun yol-zaman grafiği',
        'Zuhause': 'Ev', 'Haltestelle': 'Durak', 'Schule': 'Okul',
        'Der Schulweg als Strecke, der Punkt zeigt, wo Mia gerade ist': "Doğru parçası olarak okul yolu; nokta, Selin'in o an nerede olduğunu gösterir",
        // lgs8 (Einsetzungs-, Gleichsetzungs-, Additionsverfahren = yerine koyma, eşitleme, yok etme yöntemi, sözlük mathefos11-tr;
        // 'Alle Schritte', 'Verfahren' as js/buch-tr/gy7.js and gy12.js say them, not loaded on these pages)
        'Einsetzungsverfahren': 'Yerine koyma yöntemi', 'Gleichsetzungsverfahren': 'Eşitleme yöntemi', 'Additionsverfahren': 'Yok etme yöntemi',
        'Verfahren': 'Yöntem', 'Alle Schritte': 'Bütün adımlar', 'Neues Gleichungssystem': 'Yeni denklem sistemi',
        'Die beiden Geraden des Gleichungssystems und ihr Schnittpunkt': 'Denklem sisteminin iki doğrusu ve kesişim noktaları',
        // streckung8 (zentrische Streckung = homoteti, Streckzentrum = homoteti merkezi O, Streckfaktor = homoteti oranı k)
        'Streckfaktor $k$': 'Homoteti oranı $k$',
        // aehnlich8 (Ähnlichkeit = benzerlik, Hauptähnlichkeitssatz = AA benzerlik teoremi; the table and the verdicts are rules below)
        'Ein Beispiel zeigen': 'Bir örnek göster', 'gegeben': 'verilen', 'dein Dreieck': 'senin üçgenin',
        'Ein gegebenes Dreieck und ein zweites Dreieck zum Vergleichen': 'Verilen bir üçgen ve karşılaştırmak için ikinci bir üçgen',
        // gulliver8 ('Einheitswürfel' is a word of js/buch-tr/gy5.js in the plural: here rules tied to the widget)
        'Streckfaktor': 'Homoteti oranı',
        // schatten8 (Schattenmethode = gölge yöntemi, Försterdreieck = ormancı üçgeni; the shadows s, S and the height H stay)
        'Schattenmethode': 'Gölge yöntemi', 'Försterdreieck': 'Ormancı üçgeni', 'Methode': 'Yöntem', 'Sonnenhöhe': 'Güneşin yüksekliği',
        'Abstand $d$ zum Baum': 'Ağaca uzaklık $d$', 'Höhe ausrechnen': 'Yüksekliği hesapla', 'Neuer Baum': 'Yeni ağaç', 'Stab 2 m': 'Çubuk 2 m',
        'Baum und Stab mit ihren Schatten': 'Gölgeleriyle ağaç ve çubuk', 'Höhenmessung mit dem Försterdreieck': 'Ormancı üçgeniyle yükseklik ölçümü',
        // rueckwaerts8 ('Neues Rätsel' as js/buch-tr/gy5.js says it, not loaded here; 'Richtig!' as js/buch-tr/zahlen.js)
        'Rückwärts: ein Schritt': 'Geriye doğru: bir adım', 'Neues Rätsel': 'Yeni bilmece', 'Startzahl': 'Başlangıç sayısı',
        // mcpi8 (Viertelkreis = çeyrek daire; the counts are rules below)
        'Zufallspunkte in einem Quadrat, Treffer im Viertelkreis gelb': 'Bir karede rastgele noktalar, çeyrek dairenin içindekiler sarı',
        // sammel8 (Sammelalbum = çıkartma albümü, Bild = çıkartma, Tüte = paket; the sentences with numbers are rules below)
        'Größe des Albums': 'Albümün büyüklüğü', 'Eine Tüte öffnen': 'Bir paket aç', 'Bis das Album voll ist': 'Albüm dolana kadar', '1000 Alben': '1000 albüm',
        'Neues Album': 'Yeni albüm', 'Voll!': 'Doldu!', 'Anzahl der Tüten bis zum vollen Album': 'Albüm dolana kadar paket sayısı',
        'Histogramm: wie viele Tüten 1000 Alben gebraucht haben': 'Histogram: 1000 albüm için kaç paket gerekti',
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book tr-12 mathegy8-tr:
        // termbaum8 (the sentences with the term in them are rules below)
        ['Gerechnet wird von unten nach oben.', 'Hesap aşağıdan yukarıya doğru yapılır.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'Bir düğüme dokun: alt ifadesi parlar.'],
        // binomformeln8
        ['Das große Quadrat besteht aus vier Teilen: $a^2$, zweimal $ab$ und $b^2$. Wer nur $a^2 + b^2$ rechnet, vergisst die beiden blauen Rechtecke.',
            'Büyük kare dört parçadan oluşur: $a^2$, iki kez $ab$ ve $b^2$. Yalnızca $a^2 + b^2$ hesaplayan, iki mavi dikdörtgeni unutur.'],
        ['Vom Quadrat $a^2$ nimmst du die beiden roten Streifen $ab$ weg. Das grüne Eckquadrat $b^2$ steckt in beiden Streifen, du hast es also zweimal weggenommen. Einmal kommt es zurück: $+\\,b^2$.',
            '$a^2$ karesinden iki kırmızı $ab$ şeridini çıkarırsın. Yeşil köşe karesi $b^2$ iki şeridin içinde de var, yani onu iki kez çıkarmış olursun. Bir kez geri gelir: $+\\,b^2$.'],
        ['Aus dem Quadrat $a^2$ wird die Ecke $b^2$ herausgeschnitten. Das blaue Stück wird gedreht und rechts angelegt: Es entsteht ein Rechteck mit den Seiten $a + b$ und $a - b$.',
            '$a^2$ karesinden $b^2$ köşesi kesilip çıkarılır. Mavi parça döndürülüp sağa eklenir: Kenarları $a + b$ ve $a - b$ olan bir dikdörtgen oluşur.'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', 'Çarktaki dilimlere dokun: $E$ olayını oluştururlar (sarı). Sonra çarkı çevir.'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', 'Bütün dilimler eşit büyüklükte: bir <b>Laplace deneyi</b>.'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', 'Dilimler <b>farklı büyüklükte</b>: Bu bir Laplace deneyi <b>değildir</b>.'],
        ['$ wäre falsch.', '$ yanlış olurdu.'], ['Es zählt der Anteil am ganzen Rad: ', 'Önemli olan, bütün çark içindeki paydır: '],
        [' · Wahrscheinlichkeit $P(E)', ' · olasılık $P(E)'],
        // ziffern8
        ['Gerade Ziffer (0, 2, 4, 6, 8) = Wappen, ungerade = Zahl. Jede Ziffer ist ein Münzwurf.', 'Çift rakam (0, 2, 4, 6, 8) = tura, tek rakam = yazı. Her rakam bir para atışıdır.'],
        // wegzeit8
        ['Mia ist in der Schule angekommen.', 'Selin okula vardı.'], ['Der Graph steigt gleichmäßig.', 'Grafik düzgün biçimde yükselir.'],
        ['Der Graph verläuft waagerecht: Die Zeit läuft, der Weg bleibt gleich.', 'Grafik yataydır: Zaman ilerler, yol aynı kalır.'],
        ['Hier steigt der Graph am steilsten.', 'Burada grafik en dik biçimde yükselir.'], ['Der Graph steigt flacher als beim ersten Fußweg.', 'Grafik, ilk yürüyüşe göre daha az dik yükselir.'],
        // lgs8 (the steps with a variable or a number in them are rules below)
        ['<b>Probe</b> in beiden Gleichungen, dann die Lösungsmenge.', 'İki denklemde de <b>sağlama</b>, sonra çözüm kümesi.'],
        ['Klammer auflösen und zusammenfassen.', 'Parantezi aç ve benzer terimleri topla.'],
        ['Löse beide Gleichungen nach $y$ auf.', "İki denklemde de $y$'yi yalnız bırak."],
        ['Die rechten Seiten sind beide gleich $y$, also sind sie gleich: Gleichsetzen.', "Sağ tarafların ikisi de $y$'ye eşit, öyleyse birbirlerine eşittir: eşitle."],
        ['Alle $x$ nach links, alle Zahlen nach rechts, dann teilen.', "Bütün $x$'leri sola, bütün sayıları sağa topla, sonra böl."],
        ['Multipliziere so, dass die Zahlen vor $y$ entgegengesetzt gleich werden.', "$y$'nin katsayıları birbirinin zıt işaretlisi olacak şekilde çarp."],
        ['Addiere die beiden Gleichungen: $y$ fällt weg.', 'İki denklemi topla: $y$ yok olur.'],
        // streckung8 (the centre is O, see the tr0 rules; the sentences with k are rules below)
        ['Mit $k = 0$ fallen alle Bildpunkte auf $Z$: Das Bild ist nur noch ein Punkt.', '$k = 0$ ile bütün görüntü noktaları $O$ üzerine düşer: Görüntü artık yalnızca bir noktadır.'],
        ['Mit $k = 1$ bleibt jeder Punkt, wo er ist.', '$k = 1$ ile her nokta olduğu yerde kalır.'],
        ['Mit $k = -1$ ist die Streckung eine Punktspiegelung an $Z$.', '$k = -1$ ile homoteti, $O$ noktasına göre yansımadır.'],
        [' Alle Winkel bleiben gleich.', ' Bütün açılar aynı kalır.'],
        ['Zieh an $Z$, $A$, $B$ und $C$. Die gestrichelten Strahlen beginnen in $Z$ und gehen durch Punkt und Bildpunkt.',
            "$O$, $A$, $B$ ve $C$ noktalarını sürükle. Kesikli ışınlar $O$'dan başlar, noktadan ve onun görüntüsünden geçer."],
        // aehnlich8
        ['Die drei Punkte liegen auf einer Geraden: Das ist kein Dreieck.', 'Üç nokta bir doğru üzerinde: Bu bir üçgen değil.'],
        [' Mit $k = 1$ sind die Dreiecke sogar kongruent.', ' $k = 1$ olduğu için üçgenler eş bile.'],
        ['Noch nicht ähnlich: ', 'Henüz benzer değil: '], ['Nur ein Winkel stimmt.', 'Yalnızca bir açı tutuyor.'], ['Kein Winkel stimmt.', 'Hiçbir açı tutmuyor.'],
        [' Die Seitenverhältnisse sind verschieden.', ' Kenar oranları farklı.'],
        ['Zieh die gelben Ecken auf die Gitterpunkte. Schaffst du ein Dreieck, das ähnlich zum gegebenen ist, aber anders liegt?',
            'Sarı köşeleri ızgara noktalarına sürükle. Verilen üçgene benzer, ama farklı konumda bir üçgen yapabilir misin?'],
        // gulliver8
        ['Gulliver ist 12-mal so groß wie ein Liliputaner. Seine Haut hat also die $144$-fache Fläche, sein Körper das $1728$-fache Volumen. ',
            "Gulliver bir Liliputlunun 12 katı büyüklüğündedir. Bu yüzden derisinin alanı $144$ katı, vücudunun hacmi $1728$ katıdır. "],
        ['Bei Jonathan Swift rechnen die Mathematiker des Kaisers genau so und geben ihm jeden Tag Essen für 1724 Liliputaner, vier weniger als $12^3$.',
            "Jonathan Swift'in kitabında imparatorun matematikçileri tam böyle hesaplar ve ona her gün 1724 Liliputluya yetecek yemek verir; bu, $12^3$'ten dört eksiktir."],
        // schatten8
        ['Die Sonnenstrahlen fallen parallel ein. Das blaue und das gelbe Dreieck sind deshalb ähnlich: $\\dfrac{H}{2\\,\\text{m}} = \\dfrac{S}{s}$.',
            'Güneş ışınları paralel gelir. Bu yüzden mavi ve sarı üçgenler benzerdir: $\\dfrac{H}{2\\,\\text{m}} = \\dfrac{S}{s}$.'],
        ['Du hältst ein gleichschenklig-rechtwinkliges Dreieck vor das Auge (Augenhöhe $1{,}6$ m) und peilst an seiner langen Seite entlang. Diese Linie steigt unter $45^\\circ$: ',
            'Gözünün önünde ikizkenar dik bir üçgen tutuyorsun (göz yüksekliği $1{,}6$ m) ve uzun kenarı boyunca nişan alıyorsun. Bu çizgi $45^\\circ$ ile yükselir: '],
        ['Treffer!</b> Du siehst genau die Spitze.', 'Tam isabet!</b> Tepeyi tam olarak görüyorsun.'],
        ['Deine Peillinie geht über die Spitze hinweg: Geh näher heran.', 'Nişan çizgin tepenin üstünden geçiyor: Daha yakına gel.'],
        // rueckwaerts8
        ['Das passt nicht.', 'Bu tutmuyor.'], ['Richtig!', 'Doğru!'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            'İlk kutuya bir sayı yazıp dene ya da geriye doğru hesapla: Her işlem tersiyle değiştirilir; toplama yerine çıkarma, çarpma yerine bölme gelir.'],
        // mcpi8
        ['Der Viertelkreis bedeckt $\\tfrac{\\pi}{4}$ des Quadrats, also ist ', "Çeyrek daire karenin $\\tfrac{\\pi}{4}$'ünü kaplar; öyleyse "],
        ['(Abweichung $', '(sapma $'], ['Noch keine Punkte. Lass es regnen!', 'Henüz nokta yok. Yağmuru başlat!'],
        // sammel8 ('Mittelwert' as the phrase of js/buch-tr/gy5.js)
        ['Mittelwert', 'Ortalama'], ['Man kann es auch ausrechnen, mit Mitteln aus der Oberstufe: $', 'Bu, lise matematiğiyle hesaplanabilir de: $'],
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // ortaokul notation (MEB, as gy6.js and gy7.js): the division sign ÷ in what the gy8 widgets write. Tied to their markup, so a
        // ratio or a map scale (1 : 1000) of another widget on a page that loads gy8 keeps its colon.
        // termbaum8: the node ":" of the tree, the term buttons and the aria label of the tree ("(x + 6) : 2"), the TeX of its sentences
        [/(<text class="tb8-op"[^>]*>):(?=<)/g, '$1÷'],
        [/(<button type="button" data-v="[a-z]">[^<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/(Rechenbaum des Terms [^"<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/^[\s\S]*(?:Der Term \$|der Teilterm \$)[\s\S]*$/, s => s.replace(/\$[^$]*\$/g, t => t.replace(/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '))],
        // rueckwaerts8: the operation sign in the chain and in its inverse ("← : 2")
        [/(class="rw8-op[^"]*">(?:← )?):/g, '$1÷'],
        // the operation behind the bar of an equation (the waage and the ungleichung of js/buch-gleichungen.js on pages with gy8 widgets,
        // as gy7.js does on its pages): "\big|\\; :4" → "\big|\\; \div 4"
        [/\\big\|\\; :/g, m => m.slice(0, -1) + '\\div '],
        // sets of whole numbers written by the widgets (gluecksrad8 …): Turkish schools separate the elements with commas, {1, 2, 3};
        // a set with a decimal comma inside keeps its semicolon (sözlük, section 1)
        [/\\\{((?:\d+|\\ldots)(?:; (?:\d+|\\ldots))+)\\\}/g, (m, l) => '\\{' + l.replace(/; /g, ', ') + '\\}'],
        // streckung8 (homoteti): the centre is O (German Z) in the drawing, and the lengths of the table are written |OA|, |A'B'| as Turkish
        // ortaokul books write the length of a segment (sözlük mathegy6-tr: [AB] segment, |AB| length); tied to the picture and the table of the widget
        [/^<svg[^>]*aria-label="Zentrische Streckung des Dreiecks[\s\S]*$/, s => s.replace(/(<text class="g-pt"[^>]*>)Z(<\/text>)/g, '$1O$2')],
        [/^[\s\S]*<th>Original<\/th><th>Bild<\/th><th>(?:Verhältnis|\u0003\d+\u0004)<\/th>[\s\S]*$/, s => s.replace(/\\overline\{([A-Z]+)\}/g, (m, p) => '|' + p.replace(/^Z/, 'O') + '|')],
        // book tr-12 mathegy8-tr:
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$." and the selected node
        // (toplam, fark, çarpım, bölüm, üslü ifade; the parts toplanan, eksilen / çıkan, çarpan, bölünen / bölen, taban / üs)
        ...(() => {
            const K = { Summe: 'toplam', Differenz: 'fark', Produkt: 'çarpım', Quotient: 'bölüm', Potenz: 'üslü ifade' };
            const IS = { Summe: 'toplamdır', Differenz: 'farktır', Produkt: 'çarpımdır', Quotient: 'bölümdür', Potenz: 'üslü ifadedir' };
            const LAST = { Summe: 'toplama', Differenz: 'çıkarma', Produkt: 'çarpma', Quotient: 'bölme', Potenz: 'üs alma' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => '$' + t + '$ ifadesi bir <b>' + IS[k] + '</b>: en son ' + LAST[k] + ' yapılır. '],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => ({ 'Summanden': 'Toplananlar', 'Minuend und Subtrahend': 'Eksilen ve çıkan', 'Faktoren': 'Çarpanlar', 'Dividend und Divisor': 'Bölünen ve bölen' })[p] + ': $' + a + '$ ve $' + b + '$.'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'Taban $' + a + '$, üs $' + b + '$.'],
                [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => '$x = ' + v + '$ için değeri: '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => 'Seçilen: $' + t + '$ alt ifadesi, değeri $' + v + '$ olan bir ' + K[k] + '.'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'Seçilen: değeri $' + v + '$ olan $x$ değişkeni.'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'Seçilen: $' + v + '$ sayısı.'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => t + ' ifadesinin işlem ağacı'],
            ];
        })(),
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, '$1 dilimli çarkıfelek'],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'Son çevirme: <b>' + f + '</b> numaralı dilim, $E$ ' + (n ? 'gerçekleşmedi.' : 'gerçekleşti.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'Çevrilme: $' + a + '$ kez · $E$ gerçekleşti: $' + b + '$ kez · göreli sıklık '],
        // ziffern8: the coin count, the dice and the table of the dice reading (absolut / relativ as js/buch-tr/gy6.js, not loaded here)
        [/Wappen: \$(\d+)\$ · Zahl: \$(\d+)\$ · relative Häufigkeit von Wappen: \$/g, (m, a, b) => 'Tura: $' + a + '$ · yazı: $' + b + '$ · turanın göreli sıklığı: $'],
        [/Ziffern 1 bis 6 sind Augenzahlen, 0, 7, 8 und 9 werden übersprungen \(grau\)\. So entstehen (\d+) Würfe\./g,
            "1'den 6'ya kadar rakamlar zarın üst yüzündeki sayılardır; 0, 7, 8 ve 9 atlanır (gri). Böylece $1 atış elde edilir."],
        [/(<table class="b-table g-tab"><tr><th>)Augenzahl(?=<\/th>)/g, '$1Zardaki sayı'], [/<tr><td>absolut<\/td>/g, '<tr><td>mutlak</td>'], [/<tr><td>relativ<\/td>/g, '<tr><td>göreli</td>'],
        // wegzeit8: "Nach $t = 5$ min ist Mia <span …>$400$ m</span> von zu Hause entfernt." and "Sie fährt mit dem Bus: $300$ m pro Minute. "
        [/Nach \$t = ([^$]*)\$ min ist Mia (<span class="b-res">\$[^$]*\$ m<\/span>) von zu Hause entfernt\./g, (m, t, d) => '$t = ' + t + '$ min sonra Selin evden ' + d + ' uzaktadır.'],
        [/Sie (geht zu Fuß zur Haltestelle|wartet an der Haltestelle|fährt mit dem Bus|geht das letzte Stück zur Schule)(?:: \$(\d+)\$ m pro Minute\. |\. )/g,
            (m, d, v) => ({ 'geht zu Fuß zur Haltestelle': 'Durağa yürüyor', 'wartet an der Haltestelle': 'Durakta bekliyor', 'fährt mit dem Bus': 'Otobüsle gidiyor',
                'geht das letzte Stück zur Schule': 'Okula kalan son parçayı yürüyor' })[d] + (v ? ': dakikada $' + v + '$ m. ' : '. ')],
        // lgs8: the solution set Ç (as js/buch-tr/gleichungen.js, which chapter 3.3 does not load) and the steps with a variable or a number
        // ("$x$'i", "$y$'yi": the accusative suffix after the letter)
        [/(<p class="lg8-m">)\$L = /g, (m, p) => p + '$\\text{Ç} = '],
        ...(() => {
            const acc = v => v === 'x' ? "$x$'i" : "$y$'yi";
            return [
                [/Löse Gleichung I nach \$([xy])\$ auf\./g, (m, v) => 'I. denklemde ' + acc(v) + ' yalnız bırak.'],
                [/Setze das für \$([xy])\$ in Gleichung II ein\./g, (m, v) => 'Bunu II. denklemde $' + v + '$ yerine yaz.'],
                [/Nach \$([xy])\$ auflösen\./g, (m, v) => acc(v) + ' yalnız bırak.'],
                [/Setze \$([xy]) = (-?\d+)\$ in die umgestellte Gleichung ein\./g, (m, v, a) => '$' + v + ' = ' + a + '$ değerini düzenlenmiş denklemde yerine koy.'],
                [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I \(umgestellt\) ein\./g, (m, v, a) => '$' + v + ' = ' + a + '$ değerini düzenlenmiş I. denklemde yerine koy.'],
                [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I ein\./g, (m, v, a) => '$' + v + ' = ' + a + '$ değerini I. denklemde yerine koy.'],
                [/Schritt (\d+) von (\d+): erst selbst überlegen, dann aufdecken\./g, 'Adım $1 / $2: önce kendin düşün, sonra aç.'],
            ];
        })(),
        // streckung8: the aria label, the sentences with k and the head of the table
        [/Zentrische Streckung des Dreiecks ABC am Zentrum Z mit dem Faktor ([^"<]*)/g, (m, k) => 'Merkezi O, oranı ' + k + ' olan homotetide ABC üçgeni'],
        [/Bei negativem \$k\$ liegt jeder Bildpunkt auf der anderen Seite von \$Z\$\. Die Bildstrecken sind \$\|k\| = ([^$]*)\$-mal so lang\./g,
            (m, k) => "$k$ negatifse her görüntü noktası $O$'nun öbür tarafındadır. Görüntü doğru parçaları $|k| = " + k + '$ kat uzundur.'],
        [/(Eine <b>Vergrößerung<\/b>|<b>Eine Verkleinerung<\/b>): Jede Strecke wird \$([^$]*)\$-mal so lang, die Fläche \$k\^2 = ([^$]*)\$-mal so groß\./g,
            (m, w, a, b) => /Vergr/.test(w) ? '<b>Büyütme</b>: Her doğru parçası $' + a + '$ katına, alan $k^2 = ' + b + '$ katına çıkar.'
                : '<b>Küçültme</b>: Her doğru parçası $' + a + '$ katına, alan $k^2 = ' + b + '$ katına iner.'],
        // (on pages that load geometrie its word "Verhältnis" → "Oran" has parked the third head cell before the rules run)
        [/<th>Original<\/th><th>Bild<\/th><th>(?:Verhältnis|\u0003\d+\u0004)<\/th>/g, '<th>Asıl şekil</th><th>Görüntü</th><th>Oran</th>'],
        [/<td>Winkel bei \$A\$<\/td>/g, () => "<td>$A$'daki açı</td>"], [/<td>gleich<\/td>/g, '<td>aynı</td>'], [/<tr><td>Fläche<\/td>/g, '<tr><td>Alan</td>'],
        // aehnlich8: the table (klein, mittel, groß; the head "Seiten­verhältnis" has a soft hyphen) and the verdict with k
        [/<th>klein<\/th><th>mittel<\/th><th>groß<\/th>/g, '<th>küçük</th><th>orta</th><th>büyük</th>'],
        [/<tr><td>Winkel, gegeben<\/td>/g, '<tr><td>Verilen açılar</td>'], [/<tr><td>Winkel bei dir<\/td>/g, '<tr><td>Senin açıların</td>'],
        [/<tr><td>Seiten­verhältnis<\/td>/g, '<tr><td>Kenar oranı</td>'],
        [/Ähnlich!<\/b> Alle Winkel stimmen überein, und alle Seiten sind mit demselben Faktor \$k \\approx ([^$]*)\$ gestreckt\./g,
            (m, k) => 'Benzer!</b> Bütün açılar aynı ve bütün kenarlar aynı $k \\approx ' + k + '$ oranıyla çarpılmış.'],
        // gulliver8: the unit cube, the aria label, the table and the sentence for the other k
        [/(<text class="g8-lab"[^>]*>)Einheitswürfel(?=<)/g, '$1Birim küp'],
        [/Ein Einheitswürfel und ein Würfel aus (\d+) hoch drei Einheitswürfeln/g, 'Bir birim küp ve $1 × $1 × $1 birim küpten oluşan bir küp'],
        [/<th>Einheitswürfel<\/th><th>großer Würfel<\/th><th>Faktor<\/th>/g, '<th>Birim küp</th><th>Büyük küp</th><th>Kat</th>'],
        [/<tr><td>Kantenlänge<\/td>/g, '<tr><td>Ayrıt uzunluğu</td>'], [/<tr><td>Oberfläche<\/td>/g, '<tr><td>Yüzey alanı</td>'], [/<tr><td>Volumen<\/td>/g, '<tr><td>Hacim</td>'],
        [/Alle Längen werden \$1\$-mal so groß, jede Fläche \$1\^2 = 1\$-mal so groß, das Volumen \$1\^3 = 1\$-mal so groß\./g, '$k = 1$ ile uzunluklar, alanlar ve hacim değişmez.'],
        [/Alle Längen werden \$(\d+)\$-mal so groß, jede Fläche \$(\d+\^2 = \d+)\$-mal so groß, das Volumen \$(\d+\^3 = \d+)\$-mal so groß\./g,
            (m, a, b, c) => 'Bütün uzunluklar $' + a + '$ katına, her alan $' + b + '$ katına, hacim $' + c + '$ katına çıkar.'],
        // schatten8: the measured lengths and the forester's triangle
        [/Gemessen: Der Stab ist \$2\$ m hoch, sein Schatten ist \$s \\approx ([^$]*)\$ m lang\. Der Schatten des Baums ist \$S \\approx ([^$]*)\$ m lang\./g,
            (m, a, b) => 'Ölçülen: Çubuk $2$ m yüksekliğinde, gölgesi $s \\approx ' + a + '$ m uzunluğunda. Ağacın gölgesi $S \\approx ' + b + '$ m uzunluğunda.'],
        [/\. Tatsächlich ist der Baum \$([^$]*)\$ m hoch\./g, (m, h) => '. Ağaç gerçekte $' + h + '$ m yüksekliğinde.'],
        [/Auf \$d = ([^$]*)\$ m steigt sie um \$([^$]*)\$ m\./g, (m, a, b) => '$d = ' + a + '$ m boyunca $' + b + '$ m yükselir.'],
        [/Du siehst den Baum in \$([^$]*)\$ m Höhe, unter der Spitze: Geh weiter zurück\./g, (m, h) => 'Ağacı $' + h + '$ m yükseklikte, tepesinin altında görüyorsun: Daha geriye git.'],
        // rueckwaerts8: the puzzle in words ("5 ekledim, sonra 3 ile çarptım, sonra 2'ye böldüm …", the dative suffix after the divisor),
        // the try and the backward solution
        ...(() => {
            const dat = n => n + "'" + ({ 0: 'a', 1: 'e', 2: 'ye', 3: 'e', 4: 'e', 5: 'e', 6: 'ya', 7: 'ye', 8: 'e', 9: 'a' })[n % 10];
            const op = q => q.replace(/^plus (\d+)$/, '$1 ekledim').replace(/^minus (\d+)$/, '$1 çıkardım').replace(/^mal (\d+)$/, '$1 ile çarptım')
                .replace(/^geteilt durch (\d+)$/, (m, d) => dat(+d) + ' böldüm');
            return [
                [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g,
                    (m, ops, e) => 'Aklımdan bir sayı tuttum ve şunları yaptım: ' + ops.split(', dann ').map(op).join(', sonra ') + '. Sonuç $' + e + '$. Tuttuğum sayı kaçtı?'],
                [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => '$' + a + '$ ile sonuç $' + b + '$ olur. '],
                [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>/g, (m, e) => 'Sonuçtan ($' + e + '$) geriye doğru, ters işlemlerle: Başlangıç sayısı <b>'],
            ];
        })(),
        // mcpi8: the buttons "+100 Punkte" ("+1 000" with a narrow space) and the counts
        [/\+(\d[\d\s ]*?) Punkte</g, '+$1 nokta<'],
        [/Von \$([^$]*)\$ Punkten liegen \$([^$]*)\$ im Viertelkreis, das ist der Anteil \$/g, (m, a, b) => '$' + a + '$ noktanın $' + b + '$ tanesi çeyrek dairenin içinde, yani pay $'],
        // sammel8: the album in numbers (the sentence rules before the album sizes "10 Bilder")
        [/Jede Tüte enthält ein Bild\. Alle (\d+) Bilder sind gleich häufig\. Wie viele Tüten brauchst du, bis das Album voll ist\?/g,
            'Her pakette bir çıkartma var. $1 çıkartmanın hepsi eşit sıklıkta çıkar. Albüm dolana kadar kaç pakete ihtiyacın var?'],
        [/Geöffnet: \$(\d+)\$ Tüten · im Album: \$(\d+)\$ von \$(\d+)\$ Bildern · doppelt: \$/g,
            (m, p, g, n) => 'Açılan: $' + p + '$ paket · albümde: $' + n + '$ çıkartmadan $' + g + '$ tanesi · tekrar eden: $'],
        [/1000 Alben: Im Mittel brauchte man <span class="b-res">\$([^$]*)\$ Tüten<\/span> \(am wenigsten \$(\d+)\$, am meisten \$(\d+)\$\)\. /g,
            (m, a, b, c) => '1000 albüm: Ortalama <span class="b-res">$' + a + '$ paket</span> gerekti (en az $' + b + '$, en çok $' + c + '$). '],
        [/(\d+) Bilder\b/g, '$1 çıkartma'], [/title="Bild (\d+)"/g, 'title="Çıkartma $1"'],
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // termbaum8 on pages that load gy7.js before gy8.js (mathe7, mathe8, mathe9): the gy7 tr0 rule has already written
        // "(x + 6) \div 2" into the plain text of the term buttons and the picture label; there it is ÷, as the gy8 tr0 rules write it
        [/(<button type="button" data-v="[a-z]">[^<$]*\)) \\div (?=\d)/g, '$1 ÷ '],
        [/(aria-label="[^"<$]*\)) \\div (?=\d[^"<$]* ifadesinin işlem ağacı")/g, '$1 ÷ '],
        // book tr-17 mathe8-tr:
        // streckung8 on pages that load gy6 too (mathe8 lb4): gy6's word 'Bild' parks the header cell before the rules run, so the tr0 rule (|OA|)
        // and the tr-12 header rule above stop matching; the same two rules with the placeholder allowed in both cells
        [/^[\s\S]*<th>Original<\/th><th>(?:Bild|\u0003\d+\u0004)<\/th><th>(?:Verhältnis|\u0003\d+\u0004)<\/th>[\s\S]*$/, s => s.replace(/\\overline\{([A-Z]+)\}/g, (m, p) => '|' + p.replace(/^Z/, 'O') + '|')],
        [/<th>Original<\/th><th>(?:Bild|\u0003\d+\u0004)<\/th><th>(?:Verhältnis|\u0003\d+\u0004)<\/th>/g, '<th>Asıl şekil</th><th>Görüntü</th><th>Oran</th>'],
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    ]
});
