/* js/buch-tr/gy12lk.js — Turkish for the widgets of js/buch-gy12lk.js.
 * Loaded by the Turkish editions right after js/buch-gy12lk.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy12lk', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy12lk/*)
        // the solids of rotation (BODIES of rotation) and the improper integrals (UFN of uneigentlich)
        'Kegel': 'Koni', 'Kugel': 'Küre', 'Paraboloid': 'Paraboloit', 'Fass': 'Fıçı', '1/√x bei 0': "0'da 1/√x",
        // book tr-5 mathe13lk-tr:
        // normalverteilung and moivre (lb4): Dichte = yoğunluk, Verteilungsfunktion = dağılım fonksiyonu, Säule = sütun
        'Standardabweichung $\\sigma$': 'Standart sapma $\\sigma$', '$\\sigma$-Regeln': '$\\sigma$ kuralları', 'Dichte': 'Yoğunluk', 'Verteilungsfunktion': 'Dağılım fonksiyonu', 'Ansicht': 'Görünüm',
        'Dichtefunktion der Normalverteilung mit markierter Fläche': 'Normal dağılımın yoğunluk fonksiyonu, işaretli alanıyla', 'Histogramm': 'Histogram', 'standardisiert': 'Standartlaştırılmış',
        'erfüllt': 'sağlanıyor', 'nicht erfüllt': 'sağlanmıyor',
        'Histogramm der Binomialverteilung mit der Glockenkurve gleichen Erwartungswerts und gleicher Standardabweichung': 'Binom dağılımının histogramı ve aynı beklenen değerli, aynı standart sapmalı çan eğrisi',
        // hesse2d (wp1-1): Hessesche Normalform = Hesse normal biçimi, Lot = dikme
        'Richtung des Normalenvektors': 'Normal vektörün doğrultusu',
        'Gerade mit Normaleneinheitsvektor, ein Punkt P und sein Lot auf die Gerade': 'Birim normal vektörlü doğru, bir P noktası ve P noktasından doğruya dikme',
        'P liegt auf der Geraden.': 'P doğrunun üzerindedir.', 'Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.': 'Pozitif: P, $\\vec n_0$ vektörünün gösterdiği taraftadır.',
        'Negativ: P liegt auf der anderen Seite.': 'Negatif: P öbür taraftadır.',
        // rotation (lb3-4): Rotationskörper = dönel cisim, Kreisscheibe = disk
        'Ziehen zum Drehen': 'Döndürmek için sürükle', 'Welcher Körper?': 'Hangi cisim?', 'Kreisscheiben $n$': 'Disk sayısı $n$', 'aus': 'kapalı',
        'Rotationskörper im räumlichen Koordinatensystem, durch Ziehen drehbar': 'Uzay koordinat sisteminde dönel cisim, sürükleyerek döndürülebilir',
        'Schalte Kreisscheiben zu: Jede Scheibe hat das Volumen $\\pi \\, r^2 \\, \\Delta x$ mit $r = f(x)$.': 'Diskleri aç: Her diskin hacmi $r = f(x)$ olmak üzere $\\pi \\, r^2 \\, \\Delta x$ olur.',
        // abstand3d (lb7-2): Lotfußpunkt = dikme ayağı; the presets of mode gg are words of vektoren.js
        'Das 3D-Modul fehlt.': '3B modülü eksik.', 'Beispiel 3': 'Örnek 3', 'Ursprungsgerade': 'Orijinden geçen doğru', 'P auf g': "P, g üzerinde",
        // integralfunktion (lb3-2): Integralfunktion = integral fonksiyonu, untere Grenze = alt sınır
        'Welche Funktion?': 'Hangi fonksiyon?', 'untere Grenze $a$': 'alt sınır $a$', 'Graph von f mit der Fläche von a bis x': "f'nin grafiği ve a'dan x'e kadar alan",
        'Graph der Integralfunktion mit Tangente': 'İntegral fonksiyonunun grafiği ve teğeti',
        // book tr-23 mathegy12lk-tr:
        'Titelbild: ein Rotationskörper mit Kreisscheiben, ein Binomialhistogramm unter der Glockenkurve, zwei windschiefe Geraden mit ihrem kürzesten Verbindungsstück':
            'Kapak resmi: disklerle bir dönel cisim, çan eğrisinin altında bir binom histogramı, en kısa birleştirme parçasıyla iki aykırı doğru',
        // simpson (wb5): Keplersche Fassregel = Kepler'in fıçı kuralı, Simpsonregel = Simpson kuralı, Abbruchregel = durdurma kuralı
        'Anzahl der Streifen $n$ (gerade)': 'Şerit sayısı $n$ (çift)', 'Graph mit Parabelbögen über je zwei Streifen': 'Her iki şeridin üzerinde parabol yaylarıyla grafik',
        'Trapez': 'Yamuk',
        // uneigentlich (lb9-2): unbegrenzte Fläche = sınırsız alan, Grenze = sınır, Grenzwert = limit
        'Grenze': 'Sınır', 'obere Grenze $b$': 'üst sınır $b$',
        'Fläche unter einer Kurve bis zu einer verschiebbaren Grenze': 'Kaydırılabilir bir sınıra kadar bir eğrinin altındaki alan',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy12lk/*)
        // book tr-5 mathe13lk-tr:
        // normalverteilung and moivre (lb4)
        [' mit $\\mu = ', '; burada $\\mu = '], ['$ und $\\sigma = ', '$ ve $\\sigma = '],
        ['Standardisieren: $Z = \\dfrac{X - \\mu}{\\sigma}$ ist standardnormalverteilt.', 'Standartlaştırma: $Z = \\dfrac{X - \\mu}{\\sigma}$ standart normal dağılımlıdır.'],
        ['. Das ist die gelbe Fläche.', '. Bu, sarı alandır.'], ['. Das ist der gelbe Anstieg der Verteilungsfunktion.', '. Bu, dağılım fonksiyonunun sarı artışıdır.'],
        ['Standardisiert: Jede Säule wird um $\\mu$ verschoben, in der Breite durch $\\sigma$ geteilt und in der Höhe mit $\\sigma$ multipliziert. Für großes $n$ legen sich alle Histogramme auf dieselbe Kurve $\\varphi$.',
        'Standartlaştırılmış: Her sütun $\\mu$ kadar ötelenir, genişliği $\\sigma$ ile bölünür ve yüksekliği $\\sigma$ ile çarpılır. Büyük $n$ için tüm histogramlar aynı $\\varphi$ eğrisinin üzerine oturur.'],
        ['Größte Abweichung zwischen $P(X = k)$ und der Glockenkurve an der Stelle $k$: $', '$P(X = k)$ ile çan eğrisinin $k$ noktasındaki değeri arasındaki en büyük fark: $'],
        ['$, Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$, standart sapma $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        ['Laplace-Bedingung $\\sigma > 3$: ', 'Laplace koşulu $\\sigma > 3$: '],
        // hesse2d
        ['Hessesche Normalform: $', 'Hesse normal biçimi: $'], ['mit $|\\vec n_0| = 1$.', '($|\\vec n_0| = 1$).'], ['Punkt einsetzen: $', 'Noktayı yerine koy: $'],
        ['Abstand $d(P, g) \\approx ', 'Uzaklık $d(P, g) \\approx '],
        ['$. P liegt auf der Geraden.', '$. P doğrunun üzerindedir.'], ['$. Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.', '$. Pozitif: P, $\\vec n_0$ vektörünün gösterdiği taraftadır.'],
        ['$. Negativ: P liegt auf der anderen Seite.', '$. Negatif: P öbür taraftadır.'],
        // rotation
        ['$, Abweichung $', '$, fark $'],
        // abstand3d
        ['Lotfußpunkt: $', 'Dikme ayağı: $'], ['$ gibt $t = ', '$ eşitliğinden $t = '], ['Kontrolle mit dem Vektorprodukt: $', 'Vektörel çarpımla kontrol: $'],
        ['. $P$ liegt auf $g$.', '. $P$, $g$ doğrusunun üzerindedir.'],
        ['$: Die Geraden sind parallel. Dann ist ihr Abstand der Abstand des Punktes $Q$ von $g$: $d ', '$: Doğrular paraleldir. O zaman aralarındaki uzaklık $Q$ noktasının $g$ doğrusuna uzaklığıdır: $d '],
        [', sie sind identisch.', ', doğrular çakışıktır.'], ['$ steht auf beiden Geraden senkrecht, $', '$ iki doğruya da diktir, $'],
        // integralfunktion
        [' (x links von a: das Integral zählt rückwärts)', ' (x, a noktasının solunda: integral geriye doğru sayar)'],
        ['Die pinke Tangente an $I$ hat die Steigung $', '$I$ grafiğine çizilen pembe teğetin eğimi $'], ['$, und das ist genau $f(', '$ ve bu tam olarak $f('],
        [')$. Das ist der Hauptsatz: $I_a\'(x) = f(x)$.', ')$ değeridir. Bu, temel teoremdir: $I_a\'(x) = f(x)$.'],
        // book tr-23 mathegy12lk-tr:
        // simpson (wb5)
        ['Abbruchregel „zwei Simpson-Werte unterscheiden sich um weniger als $10^{-6}$“: ', "Durdurma kuralı “iki Simpson değeri birbirinden $10^{-6}$'dan az farklıdır”: "],
        ['erst sehr spät erfüllt.', 'ancak çok geç sağlanır.'],
        // uneigentlich (lb9-2)
        [' (die Grenze liegt weit rechts außerhalb des Bildes)', ' (sınır resmin çok sağında, dışarıda kalıyor)'], ['Grenzwert: $', 'Limit: $'],
        [': Die Fläche ist unbegrenzt, obwohl der Graph sich der Achse nähert.', ': Grafik eksene yaklaştığı hâlde alan sınırsızdır.'],
        [': Die unbegrenzte Fläche hat einen endlichen Inhalt.', ': Sınırsız alanın büyüklüğü sonludur.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-5 mathe13lk-tr:
        // normalverteilung: N(μ; σ²) with symbols only takes a comma
        [/N\(\\mu;\\ \\sigma\^2\)/g, 'N(\\mu, \\sigma^2)'],
        // rotation: "$f(x) = …$ auf $[-2;\ 2]$ dreht sich um die $x$-Achse: " (Turkish interval, ";" only with a decimal comma)
        [/\$ auf \$\[([^;\]$]*);\\ ([^\]$]*)\]\$ dreht sich um die \$x\$-Achse: /g,
        (m, a, b) => '$, $[' + a + (/\{,\}/.test(a + b) ? ';\\ ' : ', ') + b + ']$ aralığında $x$ ekseni etrafında dönüyor: '],
        // rotation: "Summe der 12 Kreisscheiben (Radius in der Mitte jedes Streifens): "
        [/Summe der (\d+) Kreisscheiben \(Radius in der Mitte jedes Streifens\): /g, '$1 diskin toplamı (yarıçap her şeridin ortasında): '],
        // abstand3d: intersection point S → K, skew lines with the feet F and G, in Turkish word order
        [/\. Abstand \$0\$: Die Geraden <b>schneiden<\/b> sich in \$S\(([^)]*)\)\$\./g, '. Uzaklık $$0$$: Doğrular $$K($1)$$ noktasında <b>kesişir</b>.'],
        [/\. <b>Windschief<\/b>; das kürzeste Verbindungsstück \(pink\) verbindet \$F\(([^)]*)\)\$ und \$G\(([^)]*)\)\$\./g, '. <b>Aykırı</b>; en kısa birleştirme parçası (pembe) $$F($1)$$ ve $$G($2)$$ noktalarını birleştirir.'],
        // integralfunktion: "An der Stelle $x = 2$: " in Turkish word order
        [/An der Stelle \$x = ([^$]*)\$: /g, '$$x = $1$$ noktasında: '],
        // book tr-23 mathegy12lk-tr:
        // simpson (wb5): "Simpson mit $n = 4$: ", the error ratios and the stopping rule in Turkish word order
        [/\. Simpson mit \$n = (\d+)\$: /g, '. $$n = $1$$ ile Simpson: '],
        [/Doppelt so viele Streifen: Trapezfehler etwa durch \$([^$]*)\$, Simpsonfehler etwa durch \$([^$]*)\$ geteilt\. /g,
        'İki kat şerit: Yamuk hatası yaklaşık $$$1$$ kat, Simpson hatası yaklaşık $$$2$$ kat küçülür. '],
        [/erfüllt ab \$n = (\d+)\$\./g, '$$n = $1$$ için sağlanır.'],
    ]
});
