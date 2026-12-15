/* js/buch-tr/trigonometrie.js — Turkish for the widgets of js/buch-trigonometrie.js.
 * Loaded by the Turkish editions right after js/buch-trigonometrie.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('trigonometrie', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // Geo (the canvas of the triangle widgets)
        'Geometrische Figur': 'Geometrik şekil', 'Dreieck': 'Üçgen',
        // messkurve (MESS): the four measurements and their axes; Mittellage = orta doğru (sözlük 4, as the sinus widget writes it)
        'Ebbe und Flut': 'Gelgit', 'Riesenrad': 'Dönme dolap', 'EKG': 'EKG', 'Sonnenflecken': 'Güneş lekeleri',
        't in h': 't (sa)', 't in min': 'min cinsinden t', 't in s': 't (s)', 'Jahr': 'Yıl', 'Jahre': 'Yıl',
        'Wasserstand in m': 'Su seviyesi (m)', 'Höhe in m': 'Yükseklik (m)', 'Spannung in mV': 'Gerilim (mV)', 'Fleckenzahl': 'Leke sayısı',
        'Wasserstand an einem Pegel an der Nordsee, bezogen auf das mittlere Niveau (vereinfachte Werte).':
            "Kuzey Denizi'ndeki bir ölçüm noktasında ortalama seviyeye göre su seviyesi (basitleştirilmiş değerler).",
        'Höhe einer Gondel über dem Boden: Das Rad hat 50 m Durchmesser, die Achse liegt 27 m hoch, eine Umdrehung dauert 20 Minuten.':
            'Bir kabinin yerden yüksekliği: Dolabın çapı 50 m, mili 27 m yükseklikte, bir tam dönüş 20 dakika sürüyor.',
        'Ein Elektrokardiogramm zeichnet die elektrische Spannung am Herzen auf (vereinfachte Kurve). Periodisch, aber keine Sinuskurve.':
            'Elektrokardiyogram, kalpteki elektrik gerilimini kaydeder (basitleştirilmiş eğri). Periyodiktir ama sinüs eğrisi değildir.',
        'Monatsmittel der Sonnenflecken als geglättetes Modell mit dem Zyklus von etwa 11 Jahren (vereinfachte Werte, nicht die Messreihe).':
            'Güneş lekelerinin aylık ortalaması, yaklaşık 11 yıllık döngüyle düzleştirilmiş bir model olarak (basitleştirilmiş değerler, gerçek ölçüm dizisi değil).',
        // dreieckloeser (CASES): the Turkish congruence cases (sözlük mathegy6-tr: K kenar, A açı) and the sliders
        'SSS': 'KKK', 'SWS': 'KAK', 'WSW': 'AKA', 'SSW': 'KKA',
        'Seite $a$': 'Kenar $a$', 'Seite $b$': 'Kenar $b$', 'Seite $c$': 'Kenar $c$', 'Winkel $\\alpha$': 'Açı $\\alpha$', 'Winkel $\\beta$': 'Açı $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': 'Açı $\\alpha$ ($a$ kenarının karşısında)',
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // titelbildgy10
        'Titelbild: eine Sinuswelle, eine Exponentialkurve, ein allgemeines Dreieck mit Umkreis und eine Zahlenfolge, die sich ihrem Grenzwert nähert':
            'Kapak resmi: bir sinüs dalgası, bir üstel eğri, çevrel çemberiyle genel bir üçgen ve limitine yaklaşan bir sayı dizisi',
        // messkurve ('Messreihe' = 'Ölçüm dizisi' as in js/buch-tr/funktionen.js)
        'Messreihe': 'Ölçüm dizisi', 'Marker auf zwei Hochpunkte': 'İşaretçileri iki tepeye koy', 'Messkurve mit zwei verschiebbaren Markern': 'Sürüklenebilir iki işaretçili ölçüm eğrisi',
        'Mittellage': 'orta doğru',
        // sinussatz, kosinussatz: the circumradius stays r as the widget draws it (sözlük mathegy10-tr)
        'Höhe $h_c$': 'Yükseklik $h_c$', 'Umkreis': 'Çevrel çember', 'Hilfslinie': 'Yardımcı çizgi', 'Dreieck mit verschiebbaren Ecken': 'Köşeleri sürüklenebilen üçgen',
        'Dreieck mit Quadraten über den drei Seiten': 'Üç kenarı üzerine kareler çizilmiş üçgen',
        // dreieckloeser ('Gegeben' = 'Verilen' as in js/buch-tr/gy6.js); the step tags are the upper-case names
        'Gegeben': 'Verilen', 'Das berechnete Dreieck': 'Hesaplanan üçgen',
        'Kosinussatz': 'Kosinüs teoremi', 'Sinussatz': 'Sinüs teoremi', 'Winkelsumme': 'Açılar toplamı',
        'KOSINUSSATZ': 'KOSİNÜS TEOREMİ', 'SINUSSATZ': 'SİNÜS TEOREMİ', 'WINKELSUMME': 'AÇILAR TOPLAMI',
        'Kein Dreieck: Jede Seite muss kürzer sein als die beiden anderen zusammen (Dreiecksungleichung).':
            'Üçgen yok: Her kenar, diğer ikisinin toplamından kısa olmalıdır (üçgen eşitsizliği).',
        // dreiecksflaeche
        'eingeschlossener Winkel $\\gamma$': 'Aradaki açı $\\gamma$', 'Dreieck aus zwei Seiten und dem eingeschlossenen Winkel': 'İki kenarı ve aralarındaki açısı verilen üçgen',
        // tangensfunktion
        'Einheitskreis mit Tangente an der Stelle 1': '1 noktasındaki teğetiyle birim çember', 'Graph der Tangensfunktion mit Polstellen': 'Kutup noktalarıyla tanjant fonksiyonunun grafiği',
        // pyramidekegel: Seitenhöhe = yan yüz yüksekliği h_y, Seitenkante = yan ayrıt s, Mantellinie = ana doğru s, apex K, A_y, A (sözlük mathegy7-tr, mathegy9-tr)
        'Quadratische Pyramide': 'Kare piramit', 'Kegel': 'Koni', 'Körper': 'Cisim',
        'Höhe – Seitenhöhe': 'Yükseklik – yan yüz yüksekliği', 'Höhe – Seitenkante': 'Yükseklik – yan ayrıt', 'Höhe – Mantellinie': 'Yükseklik – ana doğru',
        'Rechtwinkliges Dreieck': 'Dik üçgen', 'Grundkante $a$': 'Taban ayrıtı $a$', 'Radius $r$': 'Yarıçap $r$', 'Höhe $h$': 'Yükseklik $h$',
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // dreieckloeser (CASES): what is given, after "Gegeben: "
        ['drei Seiten', 'üç kenar'], ['zwei Seiten und der eingeschlossene Winkel', 'iki kenar ve aralarındaki açı'],
        ['eine Seite und die beiden anliegenden Winkel', 'bir kenar ve ona komşu iki açı'],
        ['zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt', 'iki kenar ve bu kenarlardan birinin karşısındaki açı'],
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // messkurve
        ['Abstand der Marker: <b>$', 'İşaretçiler arası uzaklık: <b>$'],
        ['</b> · Liegen beide Marker auf benachbarten Hochpunkten, ist das die <b>Periode</b>.', '</b> · İki işaretçi komşu iki tepe noktasındaysa bu uzaklık <b>periyottur</b>.'],
        ['Größter Wert $', 'En büyük değer $'], ['$, kleinster Wert $', '$, en küçük değer $'], [' · Amplitude $', ' · genlik $'],
        // sinussatz
        ['Die Höhe aus zwei Richtungen: ', 'Yükseklik iki yoldan: '], ['$ und $h_c = ', '$ ve $h_c = '],
        ['$. Gleichsetzen und teilen ergibt $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.', '$. Eşitleyip bölünce $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$ elde edilir.'],
        ['Alle drei Quotienten sind so groß wie der <b>Durchmesser des Umkreises</b>: $2r = ', 'Üç bölüm de <b>çevrel çemberin çapına</b> eşittir: $2r = '],
        // kosinussatz
        ['$: Der Korrekturterm ist null, es bleibt der <b>Satz des Pythagoras</b> $c^2 = a^2 + b^2$.', '$: Düzeltme terimi sıfırdır, geriye <b>Pisagor teoremi</b> $c^2 = a^2 + b^2$ kalır.'],
        [', das Quadrat über $c$ ist <b>kleiner</b> als die beiden anderen zusammen.', ', $c$ üzerindeki kare diğer ikisinin toplamından <b>küçüktür</b>.'],
        [', das Quadrat über $c$ ist <b>größer</b> als die beiden anderen zusammen.', ', $c$ üzerindeki kare diğer ikisinin toplamından <b>büyüktür</b>.'],
        [' Zieh $C$, bis der Winkel genau $90^\\circ$ hat.', ' Açı tam $90^\\circ$ olana kadar $C$ köşesini sürükle.'],
        // dreieckloeser
        ['Gegeben: ', 'Verilen: '],
        ['. Die Bezeichnungen sind die üblichen: $a$ liegt $A$ gegenüber, $\\alpha$ liegt bei $A$.', '. Adlandırma alışılmış biçimdedir: $a$ kenarı $A$ köşesinin karşısında, $\\alpha$ açısı $A$ köşesindedir.'],
        ['Kein Dreieck: Die beiden Winkel sind zusammen schon $', 'Üçgen yok: İki açının toplamı zaten $'], ['^\\circ$, für $\\gamma$ bleibt nichts übrig.', '^\\circ$; $\\gamma$ için bir şey kalmıyor.'],
        ['\\text{ zu groß, }', '\\text{ çok büyük, }'],
        [' > 1$ ist unmöglich: Die Seite $a$ ist zu kurz, sie erreicht die andere Schenkellinie gar nicht. <b>Kein Dreieck.</b>', ' > 1$ olamaz: $a$ kenarı çok kısa, açının öbür koluna hiç ulaşmıyor. <b>Üçgen yok.</b>'],
        ['<b>Zwei Dreiecke</b> passen zu den Angaben: Die Seite $a$ schneidet die Schenkellinie zweimal. Das ist der mehrdeutige Fall von SSW (der gegebene Winkel liegt der <b>kürzeren</b> Seite gegenüber).',
            '<b>İki üçgen</b> verilenlere uyar: $a$ kenarı açının öbür kolunu iki kez keser. Bu, KKA durumunun iki çözümlü hâlidir (verilen açı <b>kısa</b> kenarın karşısındadır).'],
        ['Genau <b>ein</b> Dreieck: Der Winkel liegt der <b>längeren</b> (oder gleich langen) Seite gegenüber, dann ist SSW eindeutig.',
            'Tam <b>bir</b> üçgen: Açı <b>uzun</b> (ya da eşit uzunluktaki) kenarın karşısındadır; o zaman KKA tek çözümlüdür.'],
        ['Genau <b>ein</b> Dreieck: Hier berührt $a$ die Schenkellinie nur, das Dreieck ist rechtwinklig.', 'Tam <b>bir</b> üçgen: Burada $a$ açının öbür koluna yalnızca değer, üçgen dik üçgendir.'],
        // dreiecksflaeche
        ['Höhe $h = ', 'Yükseklik $h = '], ['$ Flächeneinheiten', '$ birim kare'],
        [' · Bei $90^\\circ$ ist die Fläche am größten.', " · Alan en büyük değerini $90^\\circ$'de alır."], [' · Derselbe Flächeninhalt bei $', ' · Aynı alan $'],
        ['^\\circ$, denn $', '^\\circ$ için de çıkar, çünkü $'],
        // tangensfunktion
        ['$: Hier ist $\\cos\\alpha = 0$. Der Radius läuft parallel zur Tangente, $\\tan\\alpha$ ist <b>nicht definiert</b>. Der Graph hat eine <b>Polstelle</b>.',
            '$: Burada $\\cos\\alpha = 0$. Yarıçap teğete paraleldir, $\\tan\\alpha$ <b>tanımsızdır</b>. Grafiğin bir <b>kutup noktası</b> vardır.'],
        ['$ · Am Kreis: die Länge des Abschnitts auf der Tangente bei $x = 1$', '$ · Çemberde: $x = 1$ noktasındaki teğetin üzerinde kalan parçanın uzunluğu'],
        [' (nach unten, also negativ)', ' (aşağı doğru, yani negatif)'],
        // pyramidekegel (the letters h_y, A_y, A of sözlük mathegy7-tr; the apex and the picture label by the rule below)
        ['Schrägbild einer quadratischen Pyramide', 'Kare piramidin eğik görünümü'], ['Schrägbild eines Kegels', 'Koninin eğik görünümü'],
        [' mit einem rechtwinkligen Dreieck', ', içinde bir dik üçgen'],
        ['Seitenhöhe $h_s = ', 'Yan yüz yüksekliği $h_y = '], ['Neigungswinkel der Seitenfläche:', 'Yan yüzün eğim açısı:'],
        ['Seitenkante $s = ', 'Yan ayrıt $s = '], ['$ mit der Diagonale $d = ', '$; burada köşegen $d = '],
        ['Neigungswinkel der Seitenkante:', 'Yan ayrıtın eğim açısı:'], ['Mantellinie $s = ', 'Ana doğru $s = '],
        ['Volumen $V = ', 'Hacim $V = '], ['$ · Oberfläche $O = ', '$ · yüzey alanı $A = '], ['$ · Mantel $M = ', '$ · yanal alan $A_y = '],
        ['a h_s = a^2 + 2a\\,h_s', 'a h_y = a^2 + 2a\\,h_y'],
        ['halber Öffnungswinkel:', 'Yarım tepe açısı:'], ['$ · Öffnungswinkel $2', '$ · tepe açısı $2'],
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // messkurve: the unit after the distance of the markers (MESS: h, min, s, Jahre) the Turkish way: sa, dk, s, yıl
        [/\$ (h|min|Jahre)<\/b>/g, (m, u) => '$ ' + ({ h: 'sa', min: 'dk', Jahre: 'yıl' })[u] + '</b>'],
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // pyramidekegel: in the picture the apex S → K (tepe köşesi) and the lateral face height hₐ → h with a subscript y
        [/<svg viewBox="0 0 520 330" role="img" aria-label="Schrägbild (?:einer quadratischen Pyramide|eines Kegels) mit einem rechtwinkligen Dreieck">[\s\S]*?<\/svg>/g,
            m => m.replace(/(<text class="tg-name"[^>]*>)S</g, '$1K<').replace(/>hₐ</g, '>h<tspan dy="4" font-size="75%">y</tspan><')],
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
