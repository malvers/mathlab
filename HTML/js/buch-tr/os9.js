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
        // rwdreieckos9
        ['Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.',
            "$\\alpha$'nın karşı dik kenarı $a$, komşu dik kenarı $b$, hipotenüs $c$'dir. Hesap makinesi DEG modundadır."],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-18 mathe9-tr:
        // umkehros9: the triangle's label and the angle at C, in Turkish word order
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, 'Kenarları $1, $2 ve $3 olan üçgen'],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$([^$]*)\$\./,
            (m, k, w) => "Eşit değil: $C$'deki açı $90^\\circ$'den " + (k === 'kleiner' ? 'küçüktür' : 'büyüktür') + ', yaklaşık $' + w + '$.'],
    ]
});
