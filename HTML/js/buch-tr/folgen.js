/* js/buch-tr/folgen.js — Turkish for the widgets of js/buch-folgen.js.
 * Loaded by the Turkish editions right after js/buch-folgen.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('folgen', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ, LIM: the names of the sequences (aritmetik / geometrik dizi as in Turkish schools)
        'arithmetisch': 'aritmetik', 'geometrisch': 'geometrik', 'alternierend': 'alterne',
        // book tr-20 mathegy10-tr:
        // folge, epsilonschlauch: Folge = dizi, Glied = terim, Grenzwert = limit, the strip around the limit = şerit
        'Folge': 'Dizi', 'Anzahl der Glieder': 'Terim sayısı', 'Glieder einer Zahlenfolge als Punkte': 'Noktalar olarak bir sayı dizisinin terimleri',
        'Breite $\\varepsilon$ des Schlauchs': 'Şeridin genişliği $\\varepsilon$', 'Folgenglieder und ein Streifen um den Grenzwert': 'Dizinin terimleri ve limitin çevresinde bir şerit',
        // kreisparameter ('Kurve', 'Abspielen', 'Anhalten' are words of js/buch-tr/funktionen.js; 'Kreis' = 'Daire' in gy5/gy6, here a rule: Çember)
        'Ellipse (Ausblick)': 'Elips (ileri bakış)', 'Parameter $t$ (Winkel)': '$t$ parametresi (açı)', 'Radius $r$': 'Yarıçap $r$',
        'Halbachse $a$': 'Yarı eksen $a$', 'Halbachse $b$': 'Yarı eksen $b$',
        'Ein Punkt läuft auf einem Kreis, gesteuert vom Parameter t': 'Bir nokta, t parametresinin yönettiği bir çember üzerinde dolaşıyor',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ: what the widget folge says about each sequence (monotonluk, sınırlar, limit; sözlük mathegy10-tr)
        ['streng monoton <b>steigend</b>: $a_{n+1} - a_n = 3 > 0$', 'kesin <b>artan</b>: $a_{n+1} - a_n = 3 > 0$'],
        ['nach unten beschränkt ($a_n \\geq 2$), nach oben <b>nicht</b> beschränkt', 'alttan sınırlı ($a_n \\geq 2$), üstten sınırlı <b>değil</b>'],
        ['kein Grenzwert: Die Glieder wachsen über jede Grenze.', 'limit yok: Terimler her sınırı aşar.'],
        ['streng monoton <b>fallend</b>: $\\tfrac{a_{n+1}}{a_n} = 0{,}5 < 1$', 'kesin <b>azalan</b>: $\\tfrac{a_{n+1}}{a_n} = 0{,}5 < 1$'],
        ['streng monoton <b>fallend</b>: $\\tfrac1n$ wird immer kleiner', 'kesin <b>azalan</b>: $\\tfrac1n$ gittikçe küçülür'],
        ['<b>nicht</b> monoton: Das Vorzeichen wechselt bei jedem Glied', 'monoton <b>değil</b>: İşaret her terimde değişir'],
        ['Grenzwert $0$, von beiden Seiten abwechselnd', 'limit $0$, iki yandan sırayla'],
        ['ab dem zweiten Glied streng monoton <b>steigend</b>', 'ikinci terimden itibaren kesin <b>artan</b>'], ['nach oben <b>nicht</b> beschränkt', 'üstten sınırlı <b>değil</b>'],
        ['kein Grenzwert. Aber die Quotienten $\\tfrac{a_{n+1}}{a_n}$ nähern sich dem goldenen Schnitt $1{,}618\\ldots$', 'limit yok. Ama $\\tfrac{a_{n+1}}{a_n}$ bölümleri altın oran $1{,}618\\ldots$ değerine yaklaşır'],
        ['ab dem zweiten Glied streng monoton <b>fallend</b>', 'ikinci terimden itibaren kesin <b>azalan</b>'],
        ['Grenzwert $\\sqrt2 \\approx 1{,}414214$, schon $a_5$ stimmt auf elf Nachkommastellen', 'limit $\\sqrt2 \\approx 1{,}414214$; $a_5$ bile virgülden sonra on bir basamağa kadar tutar'],
        ['beschränkt: $', 'sınırlı: $'], ['Grenzwert $', 'limit $'],
        // book tr-20 mathegy10-tr:
        // folge: the formulas (açık / yinelemeli) and the three headings
        ['explizit: keine einfache Formel, die Folge ist <b>rekursiv</b> festgelegt.', 'açık: basit bir formül yok, dizi <b>yinelemeli</b> olarak tanımlanmıştır.'],
        ['explizit: $', 'açık: $'], ['rekursiv: $', 'yinelemeli: $'],
        ['<b>Monotonie:</b> ', '<b>Monotonluk:</b> '], ['<b>Schranken:</b> ', '<b>Sınırlar:</b> '], ['<b>Grenzwert:</b> ', '<b>Limit:</b> '],
        // epsilonschlauch (the last sentence is a rule below)
        ['$ hat den Grenzwert $g = ', '$ dizisinin limiti $g = '], ['$. Schlauch: $', '$. Şerit: $'],
        // kreisparameter
        ['$ im Bogenmaß · ', '$ (radyan) · '],
        ['Probe: $x^2 + y^2 = r^2(\\cos^2 t + \\sin^2 t) = r^2 = ', 'Sağlama: $x^2 + y^2 = r^2(\\cos^2 t + \\sin^2 t) = r^2 = '],
        ['$. Jeder Wert von $t$ liefert einen Punkt, der genau $r$ vom Mittelpunkt entfernt ist.', "$. $t$'nin her değeri, merkezden tam $r$ uzaklıkta olan bir nokta verir."],
        ['Mit zwei verschiedenen Halbachsen wird der Kreis in einer Richtung gestreckt: eine <b>Ellipse</b>, $\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1$. So laufen Planeten um die Sonne.',
            "İki farklı yarı eksenle çember bir yönde uzatılır: bir <b>elips</b>, $\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1$. Gezegenler Güneş'in çevresinde böyle dolanır."],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // LIM: the common logarithm is log in Turkish schools (as js/buch-tr/funktionen.js), not lg
        [/\\lg(?![a-z])/g, '\\log'],
        // book tr-20 mathegy10-tr:
        // epsilonschlauch: "Ab $n_0 = 7$ liegen alle weiteren Glieder im Schlauch, davor liegen 6 außerhalb. …"
        [/Ab \$n_0 = (\d+)\$ liegen <b>alle<\/b> weiteren Glieder im Schlauch, davor (?:liegen (\d+) außerhalb|keines außerhalb)\. Mach \$\\varepsilon\$ kleiner: \$n_0\$ wird größer, aber es gibt <b>immer<\/b> eins\. Genau das bedeutet „Grenzwert“\./g,
            (m, n0, k) => '$n_0 = ' + n0 + '$ değerinden itibaren sonraki <b>bütün</b> terimler şeridin içindedir; öncesinde ' + (k ? k + ' terim dışarıdadır' : 'dışarıda terim yoktur') +
                ". $\\varepsilon$'u küçült: $n_0$ büyür, ama <b>her zaman</b> böyle bir $n_0$ vardır. “Limit” tam olarak bu demektir."],
        // kreisparameter: the circle button (Kreis = Çember here; gy5/gy6 say Daire for the disc)
        [/(<button type="button" data-v="kreis">)Kreis</g, '$1Çember<'],
    ]
});
