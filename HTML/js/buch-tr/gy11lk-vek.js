/* js/buch-tr/gy11lk-vek.js — Turkish for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Turkish editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy11lk-vek', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // eqRow: the aria labels of the four number fields "E₁, Koeffizient von x" (phrases below)
        'Koeffizient von x': 'x katsayısı', 'Koeffizient von y': 'y katsayısı', 'Koeffizient von z': 'z katsayısı', 'rechte Seite': 'sağ taraf',
        // book tr-5 mathe13lk-tr:
        // ebenenlage (wp1-2): Schnittgerade = arakesit doğrusu, Spurgerade = iz doğrusu, Dach = çatı (the saddle roof of the page)
        'Dach': 'Çatı', 'Spurgerade': 'İz doğrusu', 'Zwei Ebenen im Raum und ihre Schnittgerade': 'Uzayda iki düzlem ve arakesit doğruları',
        'Mindestens ein Koeffizient von $x$, $y$, $z$ muss ungleich null sein, sonst ist es keine Ebene.': '$x$, $y$, $z$ katsayılarından en az biri sıfırdan farklı olmalı, yoksa bu bir düzlem değildir.',
        // book tr-22 mathegy11lk-tr:
        // koordsys3d (lb3-1): Zylinder- / Kugelkoordinaten = silindirik / küresel koordinatlar, Länge / Breite = boylam / enlem
        'Welches Koordinatensystem?': 'Hangi koordinat sistemi?', 'Ein Punkt im Raum mit seinen Zylinder- oder Kugelkoordinaten': 'Uzayda bir nokta ve onun silindirik ya da küresel koordinatları',
        'Abstand $r$ zur $z$-Achse': '$z$ eksenine uzaklık $r$', 'Winkel $\\varphi$': 'Açı $\\varphi$', 'Höhe $z$': 'Yükseklik $z$',
        'Abstand $r$ zum Ursprung': 'Orijine uzaklık $r$', 'Länge $\\varphi$': 'Boylam $\\varphi$', 'Breite $\\vartheta$': 'Enlem $\\vartheta$',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // eqRow: the aria labels of the four number fields "E₁, Koeffizient von x"
        [', Koeffizient von x', ', x katsayısı'], [', Koeffizient von y', ', y katsayısı'], [', Koeffizient von z', ', z katsayısı'], [', rechte Seite', ', sağ taraf'],
        // book tr-5 mathe13lk-tr:
        // ebenenlage (wp1-2)
        ['Beide Gleichungen sind gleichwertig: <b>identisch</b>.', 'İki denklem denktir: <b>çakışık</b>.'],
        ['Das System hat keine Lösung: <b>parallel</b> und verschieden.', 'Sistemin çözümü yok: <b>paralel</b> ve farklı.'],
        ['Die linken Seiten sind keine Vielfachen: Die Ebenen <b>schneiden</b> sich in einer Geraden. ', 'Sol taraflar birbirinin katı değil: Düzlemler bir doğruda <b>kesişir</b>. '],
        ['Gelöst: $', 'Çözüm: $'], ['Schnittgerade: ', 'Arakesit doğrusu: '], ['. Ganzzahliger Richtungsvektor: $', '. Tam sayılı doğrultu vektörü: $'],
        // book tr-22 mathegy11lk-tr:
        // koordsys3d (the tuple of the coordinates has its rule below)
        ['Zylinderkoordinaten', 'Silindirik koordinatlar'], ['Kugelkoordinaten', 'Küresel koordinatlar'], ['Kartesisch: $', 'Kartezyen: $'],
        ['$ mit der Länge $\\varphi$ und der Breite $\\vartheta$', '$; boylam $\\varphi$, enlem $\\vartheta$'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einem Zylindermantel um die $z$-Achse.', "$. $r$'si aynı olan tüm noktalar $z$ ekseni etrafındaki bir silindir yüzeyinin üzerindedir."],
        ['$. Alle Punkte mit demselben $r$ liegen auf einer Kugel um den Ursprung; auf der Erde sind $\\varphi$ und $\\vartheta$ die geografische Länge und Breite.',
    "$. $r$'si aynı olan tüm noktalar merkezi orijin olan bir kürenin üzerindedir; Dünya'da $\\varphi$ ve $\\vartheta$ coğrafi boylam ve enlemdir."],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-5 mathe13lk-tr:
        // ebenenlage (wp1-2): the two sentences with numbers and variables in Turkish word order
        [/Die linke Seite von \$E_2\$ ist das ([^ ]+)-Fache der linken Seite von \$E_1\$\. Rechts: /g, "$$E_2$$'nin sol tarafı, $$E_1$$'in sol tarafının $1 katıdır. Sağ taraf: "],
        [/Freie Variable \$([xyz]) = t\$, übrig bleibt für \$([xyz])\$ und \$([xyz])\$: /g, 'Serbest değişken $$$1 = t$$; $$$2$$ ve $$$3$$ için kalan: '],
        // book tr-22 mathegy11lk-tr:
        // koordsys3d: the coordinate tuples with commas, (r, φ, z) = (3, 50°, 2) and with a decimal comma (3;\ 50°;\ 2{,}5), as on the pages
        [/\((r;\\,\\varphi;\\,(?:z|\\vartheta))\) = \(([^;()]+);\\,([^;()]+);\\,([^()]+)\)/g, (m, h, a, b, c) => {
    const sep = /\{,\}/.test(a + b + c) ? ';\\ ' : ', ';
    return '(' + h.replace(/;\\,/g, ', ') + ') = (' + a + sep + b + sep + c + ')';
        }],
    ]
});
