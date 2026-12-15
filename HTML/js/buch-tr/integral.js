/* js/buch-tr/integral.js — Turkish for the widgets of js/buch-integral.js.
 * Loaded by the Turkish editions right after js/buch-integral.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package tr2-prep (08.11.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('integral', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book tr-3 mathe13-tr:
        // the cover of the start page (BGY 13)
        'Titelbild: Glockenkurve über dem Histogramm eines Tests mit Ablehnungsbereich, eine Ebene im Raum mit Normalenvektor und Gerade':
            'Kapak resmi: ret bölgeli bir testin histogramı üzerinde çan eğrisi, uzayda normal vektörüyle bir düzlem ve bir doğru',
        // stammfunktion (lb3-1): Stammfunktion = ilkel fonksiyon, Schar = aile, Steigung = eğim
        'Konstante $C$': 'Sabit $C$', 'Schar von Stammfunktionen': 'İlkel fonksiyonlar ailesi', 'Die Funktion f': 'f fonksiyonu',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
            'Üstte: F + C ilkel fonksiyonları (seçilen parlak). Noktayı sürükle. Altta: f. F\'nin noktadaki eğimi tam olarak f(x₀) fonksiyon değeridir.',
        // bestand (lb3-2): Bestand = miktar, Änderungsrate = değişim hızı, Zuflussrate = giriş hızı
        'Wassertank': 'Su deposu', 'Zuflussrate in l/min': 'l/min cinsinden giriş hızı', 'Wasser in l': 'l cinsinden su', 'Autofahrt': 'Araba yolculuğu',
        'Bis $t = 6$ fließt Wasser zu, danach läuft es ab (negative Änderungsrate). Der Bestand ist bei $t = 6$ am größten.':
            '$t = 6$\'ya kadar su girer, sonra çıkar (negatif değişim hızı). Miktar $t = 6$\'da en büyüktür.',
        'Die Fläche unter dem Geschwindigkeitsgraphen ist der zurückgelegte Weg.': 'Hız grafiğinin altındaki alan, alınan yoldur.',
        'Änderungsrate mit Fläche': 'Alanıyla birlikte değişim hızı', 'Rekonstruierter Bestand': 'Değişim hızından elde edilen miktar', 'Zeit $t$': '$t$ zamanı',
        // integral (lb3-2, lb3-3)
        'Bestimmtes Integral zwischen zwei Grenzen': 'İki sınır arasında belirli integral',
        // zwischenflaeche (lb3-3): Schnittstelle = kesişim yeri (the x of an intersection point)
        'Parabel und Gerade': 'Parabol ve doğru', 'Kubik und Parabel': 'Kübik ve parabol', 'Sinus und Kosinus': 'Sinüs ve kosinüs',
        'Funktionen': 'Fonksiyonlar', 'Fläche zwischen zwei Graphen': 'İki grafik arasındaki alan', 'Zu wenige Schnittstellen im Bild.': 'Görüntüde yeterince kesişim yeri yok.',
        'v in m/s': 'm/s cinsinden v', 's in m': 'm cinsinden s',
        // book tr-5 mathe13lk-tr:
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
        // book tr-22 mathegy11lk-tr:
        // book tr-23 mathegy12lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book tr-3 mathe13-tr:
        // stammfunktion (lb3-1)
        ['$ · Stammfunktionen $F(x) = ', '$ · ilkel fonksiyonlar $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$, çünkü $F\'(x) = f(x)$.'],
        ['Bei $x_0 = ', '$x_0 = '], ['$: Steigung von $F$ $= f(', '$ noktasında: $F$\'nin eğimi $= f('], ['$, egal welches $C$.', '$, $C$ ne olursa olsun.'],
        // bestand (lb3-2)
        ['$ · Anfangsbestand $', '$ · başlangıç miktarı $'],
        // integral (lb3-2, lb3-3): Teilstück = parça, Nullstelle = kök
        ['Teilstücke zwischen den Nullstellen: ', 'Kökler arasındaki parçalar: '], ['Flächeninhalt zwischen Graph und $x$-Achse: $A \\approx ', 'Grafik ile $x$ ekseni arasındaki alan: $A \\approx '],
        [' · Das Integral ist kleiner, weil Flächen unter der Achse (rot) negativ zählen.', ' · İntegral daha küçüktür, çünkü eksenin altındaki alanlar (kırmızı) negatif sayılır.'],
        [' · Achtung: $a > b$ dreht das Vorzeichen.', ' · Dikkat: $a > b$ işareti değiştirir.'],
        // zwischenflaeche (lb3-3)
        ['$ · Schnittstellen: ', '$ · kesişim yerleri: '], ['Zu wenige Schnittstellen im Bild.', 'Görüntüde yeterince kesişim yeri yok.'],
        // book tr-5 mathe13lk-tr:
        // stammfunktion on pages that also load analysis.js: its rule ">Bei $…$: " runs first, so the phrase "$: Steigung von …" no longer matches
        ['Steigung von $F$ $= f(', "$F$'nin eğimi $= f("],
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
        // book tr-22 mathegy11lk-tr:
        // book tr-23 mathegy12lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-3 mathe13-tr:
        // bestand: "Bestand nach $t = 4$: $…$" → "$t = 4$ anındaki miktar: $…$"
        [/Bestand nach (\$t = [^$]*\$): /g, '$1 anındaki miktar: '],
        // book tr-5 mathe13lk-tr:
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
        // book tr-22 mathegy11lk-tr:
        // book tr-23 mathegy12lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
