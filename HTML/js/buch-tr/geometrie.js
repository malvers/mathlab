/* js/buch-tr/geometrie.js — Turkish for the widgets of js/buch-geometrie.js.
 * Loaded by the Turkish editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('geometrie', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book tr-10 mathegy6-tr:
        // book tr-11 mathegy7-tr:
        // book tr-12 mathegy8-tr:
        // book tr-13 mathegy9-tr:
        // kreisteil (lb2): Kreisbogen = çember yayı (b), Kreisausschnitt = daire dilimi, Mittelpunktswinkel = merkez açı
        'Radius $r$': 'Yarıçap $r$', 'Mittelpunktswinkel $\\alpha$': 'Merkez açı $\\alpha$', 'Kreisbogen': 'Çember yayı', 'Kreisausschnitt': 'Daire dilimi',
        // pythagoras (lb3-1): Kathetensatz / Höhensatz = dik kenar / yükseklik bağıntısı (Öklid bağıntıları); p, q, h stay
        'Pythagoras': 'Pisagor', 'Kathetensatz': 'Dik kenar bağıntısı', 'Höhensatz': 'Yükseklik bağıntısı', 'Satz': 'Teorem', 'gleichschenklig': 'İkizkenar',
        'Zieh am Punkt $C$. Er bleibt auf dem Thaleskreis über $\\overline{AB}$, deshalb ist der Winkel bei $C$ immer ein rechter.':
            '$C$ noktasını sürükle. Nokta $[AB]$ üzerindeki Thales çemberinde kalır; bu yüzden $C$\'deki açı her zaman diktir.',
        // trigo (lb3-2): Gegenkathete / Ankathete = karşı / komşu dik kenar (short labels in the picture)
        'Sinus': 'Sinüs', 'Kosinus': 'Kosinüs', 'Tangens': 'Tanjant', 'Verhältnis': 'Oran', 'Winkel $\\alpha$': 'Açı $\\alpha$', 'Hypotenuse $c$': 'Hipotenüs $c$',
        'Gegenkathete a': 'Karşı a', 'Ankathete b': 'Komşu b', 'Hypotenuse c': 'Hipotenüs c',
        // vieleck (lb3-2)
        'Ecken verdoppeln': 'Köşeleri iki katına çıkar', 'Zurück auf 6': '6\'ya dön', 'Anzahl der Ecken $n$': 'Köşe sayısı $n$', 'innen': 'içte', 'außen': 'dışta',
        // spitzkoerper (lb3-3): Seitenhöhe h_s = yan yüz yüksekliği h_y, Seitenkante = yan ayrıt s, Mantellinie = ana doğru s (as koerper)
        'Quadratische Pyramide': 'Kare piramit', 'Kreiskegel': 'Dik dairesel koni', 'Körper': 'Cisim', 'Seitenhöhe': 'Yan yüz yüksekliği',
        'Seitenkante': 'Yan ayrıt', 'Hilfsdreieck': 'Yardımcı üçgen', 'Grundkante $a$': 'Taban ayrıtı $a$', 'Höhe $h$': 'Yükseklik $h$',
        // goldenerschnitt (wb): goldener Schnitt = altın oran, goldenes Rechteck = altın dikdörtgen, goldene Spirale = altın sarmal
        'Strecke teilen': 'Doğru parçasını böl', 'Goldenes Rechteck': 'Altın dikdörtgen', 'Pentagramm': 'Pentagram', 'Ansicht': 'Görünüm',
        'Golden teilen': 'Altın oranda böl', 'Quadrate abschneiden': 'Kesilen kareler', 'Ganzes : größerer Teil': 'Bütün : büyük parça',
        'größerer : kleinerer Teil': 'büyük : küçük parça', 'Seite': 'Kenar', 'größerer Teil': 'büyük parça', 'kleinerer Teil': 'küçük parça',
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
        // book tr-21 mathegy5-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book tr-10 mathegy6-tr:
        // book tr-11 mathegy7-tr:
        // book tr-12 mathegy8-tr:
        // book tr-13 mathegy9-tr:
        // titelbildgy9 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: rechtwinkliges Dreieck mit den Quadraten über seinen Seiten, ein goldenes Rechteck mit Spirale, ein Kreis zwischen zwei Sechsecken und eine Parabel',
            'Kapak resmi: kenarları üzerindeki karelerle bir dik üçgen, sarmalıyla bir altın dikdörtgen, iki altıgen arasında bir çember ve bir parabol'],
        // kreisteil (lb2): the circumference u is Ç (çemberin uzunluğu) as in the chapter text
        ['Kreis mit Kreisausschnitt und Kreisbogen', 'Daire dilimi ve çember yayı ile daire'], ['Anteil am Vollkreis: $', 'Tam dairedeki pay: $'],
        ['Zieh am Ende des Bogens. Zum Vergleich der ganze Kreis: $u \\approx ', 'Yayın ucunu sürükle. Karşılaştırma için bütün daire: $\\text{Ç} \\approx '],
        // pythagoras (lb3-1)
        ['Rechtwinkliges Dreieck mit Quadraten über den Seiten', 'Kenarları üzerinde karelerle dik üçgen'], ['$ und $', '$ ve $'],
        ['Die beiden Kathetenquadrate haben zusammen genau den Flächeninhalt des Hypotenusenquadrats.',
            'İki dik kenar üzerindeki karelerin alanları toplamı, hipotenüs üzerindeki karenin alanına tam olarak eşittir.'],
        ['Jedes Kathetenquadrat ist so groß wie das Rechteck darunter.', 'Her dik kenar üzerindeki kare, altındaki dikdörtgen kadar büyüktür.'],
        ['Das Höhenquadrat ist so groß wie das Rechteck aus den beiden Hypotenusenabschnitten.', 'Yüksekliğin karesi, hipotenüsün iki parçasından oluşan dikdörtgen kadar büyüktür.'],
        // trigo (lb3-2)
        ['Rechtwinkliges Dreieck mit Winkel alpha', 'Alfa açılı dik üçgen'], ['\\text{Gegenkathete}', '\\text{karşı dik kenar}'],
        ['\\text{Ankathete}', '\\text{komşu dik kenar}'], ['\\text{Hypotenuse}', '\\text{hipotenüs}'],
        ['Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.',
            '$c$\'yi değiştir: Üçgen büyür ya da küçülür, üç oran aynı kalır. Yalnızca açıya bağlıdırlar.'],
        // vieleck (lb3-2): the circumference u is Ç
        ['Kreis mit einbeschriebenem und umbeschriebenem Vieleck', 'İçine ve dışına çokgen çizilmiş çember'],
        ['Kreis mit $r = 1$, also $u = 2\\pi$. Umfang durch $2$:', '$r = 1$ olan çember, yani $\\text{Ç} = 2\\pi$. Çevrenin yarısı:'],
        // spitzkoerper (lb3-3): the aria of the picture
        ['Quadratische Pyramide im Schrägbild mit Hilfsdreieck', 'Yardımcı üçgeniyle eğik görünümde kare piramit'],
        ['Kreiskegel im Schrägbild mit Hilfsdreieck', 'Yardımcı üçgeniyle eğik görünümde dik dairesel koni'],
        // goldenerschnitt (wb): the arias, |AB| for the length, the ratios
        ['Strecke AB mit Teilungspunkt T', 'T bölme noktasıyla [AB] doğru parçası'], ['Goldenes Rechteck, in Quadrate zerlegt, mit Spirale', 'Karelere ayrılmış, sarmallı altın dikdörtgen'],
        ['Regelmäßiges Fünfeck mit Pentagramm', 'Pentagramlı düzgün beşgen'],
        ['$\\overline{AB} = 10$ · größerer Teil $', '$|AB| = 10$ · büyük parça $'], ['$ · kleinerer Teil $', '$ · küçük parça $'],
        ['\\text{Ganzes}', '\\text{bütün}'], ['\\text{größerer Teil}', '\\text{büyük parça}'], ['\\text{kleinerer Teil}', '\\text{küçük parça}'],
        ['Beide Verhältnisse sind gleich: goldener Schnitt, $', 'İki oran eşit: altın oran, $'],
        ['Zieh den Punkt $T$, bis beide Verhältnisse gleich sind.', 'İki oran eşit olana kadar $T$ noktasını sürükle.'],
        [' $s$ und Diagonale $d$ des regelmäßigen Fünfecks: $', ' $s$ ve köşegen $d$ (düzgün beşgen): $'],
        ['Jede Diagonale wird von einer anderen im goldenen Schnitt geteilt: ', 'Her köşegen bir başkası tarafından altın oranda bölünür: '],
        [', und der größere Teil ist genau so lang wie die Seite.', ', ve büyük parça tam olarak kenar kadar uzundur.'],
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
        // book tr-21 mathegy5-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-10 mathegy6-tr:
        // book tr-11 mathegy7-tr:
        // book tr-12 mathegy8-tr:
        // book tr-13 mathegy9-tr:
        // spitzkoerper (lb3-3): lateral area A_y, surface area A, height of a lateral face h_y (sözlük mathegy7-tr), also in the picture (h with a subscript y)
        [/<p style="margin:0;line-height:2">\$(?:h_s|s) = [\s\S]*?<\/p>/g, m => m.replace(/h_s/g, 'h_y').replace(/\$M = /g, () => '$A_y = ')
            .replace(/ \+ M \\approx/g, ' + A_y \\approx').replace(/\$O = /g, () => '$A = ')],
        [/<svg viewBox="0 0 360 290" role="img" aria-label="(?:Quadratische Pyramide|Kreiskegel) im Schrägbild mit Hilfsdreieck">[\s\S]*?<\/svg>/g,
            m => m.replace(/>hₛ</g, '>h<tspan dy="4" font-size="75%">y</tspan><')],
        // vieleck (lb3-2): "Also $3{,}1… < \\pi < 3{,}2…$, Abstand $…$" (a rule with context instead of the bare pieces 'Also $', '$, Abstand $')
        [/Also \$([^$<]*) < \\pi < ([^$<]*)\$, Abstand \$/g, (m, lo, hi) => 'Yani $' + lo + ' < \\pi < ' + hi + '$, fark $'],
        // goldenerschnitt (wb): the golden rectangle ("Seiten $1{,}618 : 1$. …" and "Nach 5 Schnitten ist die lange Seite nur noch $…\,\%$ so lang. …")
        [/Seiten \$([^$]*) : 1\$\. Schneidet man das Quadrat über der kurzen Seite ab, bleibt wieder ein goldenes Rechteck übrig, um den Faktor \$\\Phi\$ verkleinert\./g,
            (m, r) => 'Kenarlar $' + r + ' : 1$. Kısa kenar üzerindeki kare kesilip çıkarılınca yine $\\Phi$ çarpanıyla küçülmüş bir altın dikdörtgen kalır.'],
        [/Nach (\d+) Schnitt(?:en)? ist die lange Seite nur noch \$([^$]*)\$ so lang\. Die Viertelkreise bilden die <b>goldene Spirale<\/b>\./g,
            (m, n, f) => n + ' kesişten sonra uzun kenar, ilk uzunluğun yalnızca $' + f + '$ kadarıdır. Çeyrek daireler <b>altın sarmalı</b> oluşturur.'],
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
        // book tr-21 mathegy5-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
