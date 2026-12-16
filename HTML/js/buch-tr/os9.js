/* js/buch-tr/os9.js — Turkish for the widgets of js/buch-os9.js.
 * Loaded by the Turkish editions right after js/buch-os9.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os9', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book tr-18 mathe9-tr:
        // abstandos9 (the distance |PQ| as the Turkish write a length; the points get their comma from the engine)
        'Zwei verschiebbare Punkte und ihr Abstand als Hypotenuse': 'Sürüklenebilen iki nokta ve hipotenüs olarak aralarındaki uzaklık',
        // umkehros9 (Umkehrung = karşıt teorem, pythagoreische Zahlentripel = Pisagor üçlüleri)
        'Seite $a$': 'Kenar $a$', 'Seite $b$': 'Kenar $b$', 'Seite $c$': 'Kenar $c$',
        'Kein Dreieck möglich': 'Üçgen oluşmaz', 'Aus diesen Seiten entsteht kein Dreieck.': 'Bu kenarlarla üçgen oluşmaz.',
        'Zwei Seiten zusammen müssen länger sein als die dritte.': 'Herhangi iki kenarın toplamı üçüncü kenardan uzun olmalıdır.',
        // rwdreieckos9 (Gegenkathete / Ankathete = karşı / komşu dik kenar; 'Gegeben' as gy6 and trigonometrie, 'Winkel $\\alpha$' is in geometrie)
        'Gegeben': 'Verilen', 'Rechtwinkliges Dreieck mit dem rechten Winkel bei C': "Dik açısı C'de olan dik üçgen",
        'Die Kathete $a$ muss kürzer sein als die Hypotenuse $c$.': '$a$ dik kenarı $c$ hipotenüsünden kısa olmalıdır.',
        // steigungos9 (Steigung in Prozent = yüzde eğim, Steigungswinkel = eğim açısı; the percent sign moves in front by the engine)
        'Steigung in Prozent': 'Yüzde eğim', '100 m waagerecht': '100 m yatay',
        '100 % sind genau $45^\\circ$: Es geht so weit hoch wie nach vorn.': "%100 tam olarak $45^\\circ$'dir: Öne doğru ne kadar gidilirse yukarı da o kadar çıkılır.",
        'Mehr als 100 % ist steiler als $45^\\circ$, das gibt es nur bei Treppen und Bergbahnen.': "%100'ün üzerindeki bir eğim $45^\\circ$'yi aşar; bu yalnızca merdivenlerde ve dağ trenlerinde olur.",
        'Die Prozentzahl wächst nicht im gleichen Maß wie der Winkel: Doppelte Prozent sind nicht doppelter Winkel.':
            'Yüzde, açıyla aynı ölçüde büyümez: Yüzdeyi iki katına çıkarmak açıyı iki katına çıkarmaz.',
        // kugelos9 (Kugel = küre; 'Gegeben', 'Radius $r$' as above and in geometrie; the cylinder volume V_Z → V_S as mathegy9-tr)
        'Radius gegeben': 'Yarıçap verilmiş', 'Volumen gegeben': 'Hacim verilmiş', 'Volumen $V$': 'Hacim $V$',
        'Radius': 'Yarıçap', 'Oberfläche': 'Yüzey alanı', 'Volumen': 'Hacim', 'Zylinder darum': 'Çevresindeki silindir',
        'Eine Kugel in einem Zylinder, der genau um sie passt': 'Çevresine tam oturan bir silindirin içinde bir küre',
        // turmos9 (Halbkugel = yarım küre; 'Zylinder', 'Kegel', 'Körper' as in gleichungen.js and trigonometrie.js, which this page does not load)
        'Turm: Zylinder + Kegel': 'Kule: silindir + koni', 'Silo: Zylinder + Halbkugel': 'Silo: silindir + yarım küre', 'Körper': 'Cisim',
        'Höhe des Zylinders $h$': 'Silindirin yüksekliği $h$', 'Höhe des Kegels $h_K$': 'Koninin yüksekliği $h_K$',
        'Zylinder': 'Silindir', 'Kegel': 'Koni', 'Halbkugel': 'Yarım küre', 'Mantellinie': 'Ana doğru',
        'Turm aus einem Zylinder mit einem Kegeldach': 'Silindir ve koni biçimli bir çatıdan oluşan kule',
        'Silo aus einem Zylinder mit einer Halbkugel als Dach': 'Silindir ve çatı olarak bir yarım küreden oluşan silo',
        'Zur Oberfläche gehören nur die Außenflächen: Der Deckkreis des Zylinders liegt innen und zählt nicht mit.':
            'Yüzey alanına yalnızca dış yüzeyler girer: Silindirin üst tabanı içeride kalır ve hesaba katılmaz.',
        // parabelos9 (Normalparabel = temel parabol, Scheitelpunkt S = tepe noktası T; the vertex form y = (x - r)^2 + k with T(r, k):
        // the slider keeps its value d = -r; the normal form y = x^2 + px + q is the genel biçim x^2 + bx + c, '$p$' / '$q$' as komplex.js;
        // 'Streckfaktor $a$' as funktionen.js; 'Verschiebung $c$' is a rule below, analysis.js has a lower-case word for it)
        'Form': 'Biçim', '$y = (x + d)^2 + e$': '$y = (x - r)^2 + k$', '$y = x^2 + p x + q$': '$y = x^2 + b x + c$',
        'Streckfaktor $a$': 'Uzatma çarpanı $a$', '$d$ (nach links, wenn positiv)': '$d = -r$ (pozitifse sola)',
        '$e$ (nach oben, wenn positiv)': '$k$ (pozitifse yukarı)', '$p$': '$b$', '$q$': '$c$',
        'Graph einer quadratischen Funktion mit Scheitelpunkt': 'Tepe noktasıyla ikinci dereceden bir fonksiyonun grafiği',
        // quadglos9 (the p-q formula becomes the kök formülü with a = 1, b, c and Δ = b² - 4ac: rule below)
        'Drei Parabeln mit zwei, einer und keiner Nullstelle': 'İki kökü, bir kökü ve hiç kökü olmayan üç parabol',
        'Parabel y = x² + p x + q mit ihren Nullstellen': 'Kökleriyle birlikte y = x² + bx + c parabolü',
        // fibonaccios9 (Quotient = bölüm, 'Wert' as gy5.js)
        'Anzahl der Fibonacci-Zahlen $n$': 'Fibonacci sayılarının sayısı $n$', 'Quotient': 'Bölüm', 'Wert': 'Değer',
        'Quotienten benachbarter Fibonacci-Zahlen nähern sich der Zahl 1,618': 'Ardışık Fibonacci sayılarının bölümleri 1,618 sayısına yaklaşır',
        'Jede Zahl ist die Summe der beiden davor. Die Quotienten springen abwechselnd über und unter die grüne Linie $\\Phi \\approx 1{,}618$ und kommen ihr immer näher.':
            "Her sayı kendinden önceki iki sayının toplamıdır. Bölümler sırayla yeşil $\\Phi \\approx 1{,}618$ çizgisinin üstüne ve altına atlar ve ona gittikçe yaklaşır.",
        // spannweiteos9 (Spannweite = açıklık, Zentralwert = ortanca, Ausreißer = aykırı değer; 'Spannweite', 'Mittelwert', 'Ausreißer weg',
        // 'Streuung von B' are words of daten.js, which this page loads)
        'Ausreißer zu A (5,8 m)': "A'ya aykırı değer ekle (5,8 m)", 'GRUPPE A': 'GRUP A', 'GRUPPE B': 'GRUP B',
        'Weitsprungweiten zweier Gruppen mit Mittelwert und Spannweite': 'İki grubun uzun atlama uzaklıkları, ortalama ve açıklıkla birlikte',
        'kleinster Wert': 'En küçük değer', 'größter Wert': 'En büyük değer', 'Zentralwert': 'Ortanca',
        'Weiße Linie: Mittelwert. Die Klammer unter den Punkten reicht vom kleinsten bis zum größten Wert, ihre Länge ist die Spannweite. Ausgedachte Werte.':
            'Beyaz çizgi: ortalama. Noktaların altındaki ayraç en küçük değerden en büyük değere kadar uzanır; uzunluğu açıklıktır. Uydurma değerler.',
        // dachos9 (Satteldach = beşik çatı, First = mahya, Sparren = mertek, Giebel = ev alnı; 'Dachfläche' as vektoren.js)
        'Hausbreite $b$': 'Ev genişliği $b$', 'Dachneigung $\\alpha$': 'Çatı eğimi $\\alpha$', 'Hauslänge $l$': 'Ev uzunluğu $l$',
        'Firsthöhe': 'Mahya yüksekliği', 'Sparrenlänge': 'Mertek uzunluğu', 'Dachfläche': 'Çatı yüzeyi',
        'Die Höhe teilt den Giebel in zwei gleiche rechtwinklige Dreiecke. Dachüberstände sind hier nicht mitgerechnet.':
            'Yükseklik ev alnını iki eş dik üçgene ayırır. Saçak taşmaları burada hesaba katılmamıştır.',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book tr-18 mathe9-tr:
        // titelbildos9 (a phrase: the label sits inside the svg tag)
        ['Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel',
            'Kapak resmi: kenarlarının üzerinde kareler olan bir dik üçgen, bir atış parabolü, bir koni ve bir küre'],
        // abstandos9
        ['\\overline{PQ} = \\sqrt{\\Delta x^2', '|PQ| = \\sqrt{\\Delta x^2'],
        ['Die Strecke ist die Hypotenuse eines rechtwinkligen Dreiecks, die Katheten laufen parallel zu den Achsen.',
            'Doğru parçası bir dik üçgenin hipotenüsüdür, dik kenarlar eksenlere paraleldir.'],
        // umkehros9
        ['Gleich: Nach der Umkehrung des Satzes von Pythagoras hat das Dreieck bei $C$ einen rechten Winkel.',
            "Eşit: Pisagor teoreminin karşıtına göre üçgenin $C$ köşesindeki açı dik açıdır."],
        ['Ganze Zahlen mit $a^2 + b^2 = c^2$ heißen pythagoreische Zahlentripel.', '$a^2 + b^2 = c^2$ eşitliğini sağlayan doğal sayılara Pisagor üçlüleri denir.'],
        // steigungos9
        ['Steigungswinkel: $', 'Eğim açısı: $'],
        // kugelos9 (surface A, cylinder V_S)
        ['$O = 4\\pi r^2', '$A = 4\\pi r^2'], ['$V_Z = \\pi r^2', '$V_S = \\pi r^2'],
        ['Die Kugel füllt immer genau $\\tfrac{2}{3}$ des Zylinders, der um sie passt. Das hat Archimedes entdeckt.',
            "Küre, çevresine oturan silindirin her zaman tam $\\tfrac{2}{3}$'sini doldurur. Bunu Arşimet keşfetti."],
        // turmos9 (cylinder V_S, hemisphere V_Y, the base area G as in the Turkish pages)
        ['V_Z = \\pi r^2 h', 'V_S = \\pi r^2 h'], ['V_H = \\tfrac{2}{3}', 'V_Y = \\tfrac{2}{3}'], ['A_G + 2\\pi r h', 'G + 2\\pi r h'],
        // parabelos9
        ['$: Für $a = 0$ ist der Graph keine Parabel mehr, sondern eine waagerechte Gerade.', '$: $a = 0$ için grafik artık bir parabol değil, yatay bir doğrudur.'],
        ['$ · Scheitelpunkt $S(', '$ · Tepe noktası $T('], [')$ (weiß)', ')$ (beyaz)'], ['Quadratische Ergänzung: $', 'Tam kareye tamamlama: $'],
        ['Nullstellen (türkis): ', 'Kökler (turkuaz): '], ['genau eine, $x_0 = ', 'tam bir tane, $x_0 = '],
        ['keine, die Parabel trifft die x-Achse nicht', 'yok, parabol x eksenini kesmiyor'],
        // fibonaccios9
        ['Fibonacci-Zahlen: ', 'Fibonacci sayıları: '],
        // rwdreieckos9
        ['Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.',
            "$\\alpha$'nın karşı dik kenarı $a$, komşu dik kenarı $b$, hipotenüs $c$'dir. Hesap makinesi DEG modundadır."],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-18 mathe9-tr:
        // umkehros9: the triangle's label and the angle at C, in Turkish word order
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, 'Kenarları $1, $2 ve $3 olan üçgen'],
        // steigungos9: the sentence under the picture and the label of the triangle (the engine then writes %12)
        [/\$(\d+)\\,\\%\$ Steigung: auf 100 m waagerecht (\d+) m höher, also /, (m, p, h) => '$' + p + '\\,\\%$ eğim: 100 m yatayda ' + h + ' m yükselme, yani '],
        [/^Steigungsdreieck einer Straße mit (\d+) Prozent Steigung$/, (m, p) => '%' + p + ' eğimli bir yolun eğim üçgeni'],
        // turmos9: the bold sums of the table (a word cannot start with <b>)
        [/<td><b>(Volumen|Oberfläche)<\/b><\/td>/g, (m, w) => '<td><b>' + (w === 'Volumen' ? 'Hacim' : 'Yüzey alanı') + '</b></td>'],
        // parabelos9: the slider of c (analysis.js has 'Verschiebung $c$' as a lower-case word), opening and form, range and monotony
        [/>Verschiebung \$c\$<\/label>/, () => '>Öteleme $c$</label>'],
        [/Die Parabel ist nach (oben|unten) geöffnet und (so weit wie die Normalparabel|enger als die Normalparabel \(gestreckt\)|weiter als die Normalparabel \(gestaucht\))\. Der Scheitelpunkt ist ein <b>(Minimum|Maximum)<\/b>\./,
            (m, o, f, x) => 'Parabolün kolları ' + (o === 'oben' ? 'yukarı' : 'aşağı') + ' doğrudur; parabol ' +
                (f[0] === 's' ? 'temel parabol kadar geniştir' : f[0] === 'e' ? 'temel parabolden daha dardır (uzatılmış)' : 'temel parabolden daha geniştir (daraltılmış)') +
                '. Tepe noktası bir <b>' + (x === 'Minimum' ? 'minimum' : 'maksimum') + '</b> noktasıdır.'],
        [/Wertebereich: \$y (\\geq|\\leq) ([^$]*)\$\. (Fallend|Steigend) für \$x &lt; ([^$]*)\$, (?:steigend|fallend) für \$x &gt; ([^$]*)\$\./,
            (m, rel, v, d, x1, x2) => 'Görüntü kümesi: $y ' + rel + ' ' + v + '$. $x &lt; ' + x1 + '$ için ' + (d === 'Fallend' ? 'azalan' : 'artan') +
                ', $x &gt; ' + x2 + '$ için ' + (d === 'Fallend' ? 'artan' : 'azalan') + '.'],
        // quadglos9: the Turkish kök formülü with a = 1, b = p, c = q and the discriminant Δ = b² - 4ac (= 4 × the German D) instead of
        // the German p-q formula; the solutions x₁, x₂ stay as the widget computes them
        [/ &nbsp; mit \$p = (-?\d+)\$, \$q = (-?\d+)\$<\/p><p style="margin:6px 0 0">\$x_\{1,2\} = [^$]*\$<\/p><p style="margin:6px 0 0"><b>(Zwei Lösungen|Genau eine Lösung|Keine Lösung)<\/b>, weil (?:die Diskriminante )?\$D = [^$]*\$ ist: ([\s\S]*)$/,
            (m, p, q, k, rest) => {
                const b = +p, c = +q, D = b * b - 4 * c, par = v => v < 0 ? '(' + v + ')' : String(v);
                const head = ' &nbsp; ($a = 1$, $b = ' + b + '$, $c = ' + c + '$)</p><p style="margin:6px 0 0">$\\Delta = b^2 - 4ac = ' + par(b) + '^2 - 4 \\cdot 1 \\cdot ' + par(c) +
                    ' = ' + D + '$</p><p style="margin:6px 0 0">$x_{1,2} = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a} = \\dfrac{' + (-b) + ' \\pm \\sqrt{' + D + '}}{2}$</p><p style="margin:6px 0 0">';
                if (k === 'Zwei Lösungen') return head + '<b>İki çözüm</b>, çünkü diskriminant $\\Delta = ' + D + ' &gt; 0$: ' + rest;
                if (k === 'Genau eine Lösung') return head + '<b>Tam bir çözüm</b>, çünkü $\\Delta = 0$: ' +
                    rest.replace('. Der Scheitelpunkt liegt auf der x-Achse.', '. Tepe noktası x ekseni üzerindedir.');
                return head + '<b>Çözüm yok</b>, çünkü $\\Delta = ' + D + ' &lt; 0$: ' +
                    rest.replace('Aus einer negativen Zahl zieht man keine Wurzel. Die Parabel liegt ganz über der x-Achse.',
                        'Negatif bir sayının karekökü alınamaz. Parabol tamamen x ekseninin üstündedir.');
            }],
        // dachos9
        [/^Querschnitt eines Satteldachs mit Neigung (\d+) Grad$/, 'Eğimi $1 derece olan bir beşik çatının kesiti'],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$([^$]*)\$\./,
            (m, k, w) => "Eşit değil: $C$'deki açı $90^\\circ$'den " + (k === 'kleiner' ? 'küçüktür' : 'büyüktür') + ', yaklaşık $' + w + '$.'],
    ]
});
