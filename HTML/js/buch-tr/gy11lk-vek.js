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
        // linabh3d (lb3-2): linear (un)abhängig = doğrusal bağımsız / bağımlı, komplanar = düzlemsel, kollinear = doğrusal
        'unabhängig': 'bağımsız', 'komplanar': 'düzlemsel', 'zwei parallel': 'ikisi paralel',
        'Drei Vektoren vom Ursprung aus und die Ebene, die zwei von ihnen aufspannen': 'Orijinden çıkan üç vektör ve ikisinin gerdiği düzlem',
        // varignon3d (lb3-2): Mittenviereck = orta noktalar dörtgeni, räumliches Viereck = uzaysal dörtgen
        'eben': 'düzlemsel', 'räumlich': 'uzaysal', 'nicht konvex': 'dışbükey değil',
        'Ein Viereck im Raum mit dem Parallelogramm seiner Seitenmitten': 'Uzayda bir dörtgen ve kenar orta noktalarının oluşturduğu paralelkenar',
        // ebenelim (lb3-3): Koordinatenform = koordinat denklemi, Durchstoßpunkt = kesişim noktası K (tr-3)
        'Koordinatenform': 'Koordinat denklemi', 'Gerade und Ebene': 'Doğru ve düzlem', 'Eine Ebene im Raum mit ihrem Spurdreieck': 'Uzayda bir düzlem ve iz üçgeni',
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
        // linabh3d (the zero vector written as in the pages, $\vec{0}$)
        ['$r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{o}$ als Gleichungssystem: $', '$r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{0}$ denklem sistemi olarak: $'],
        ['Das Gauß-Verfahren führt auf die Einheitsmatrix: Nur $r = s = t = 0$ löst das System. Die Vektoren sind <b>linear unabhängig</b>, sie liegen nicht in einer Ebene.',
    'Gauss yöntemi birim matrise götürür: Sistemi yalnızca $r = s = t = 0$ çözer. Vektörler <b>doğrusal bağımsızdır</b>, bir düzlemde bulunmazlar.'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind, denn $', 'Sistemin, sayıların hepsi sıfır olmayan çözümleri de vardır, çünkü $'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind', 'Sistemin, sayıların hepsi sıfır olmayan çözümleri de vardır'],
        ['. Die Vektoren sind <b>linear abhängig</b>: ', '. Vektörler <b>doğrusal bağımlıdır</b>: '],
        ['$\\vec{c}$ liegt in der Ebene von $\\vec{a}$ und $\\vec{b}$ (komplanar).', "$\\vec{c}$, $\\vec{a}$ ile $\\vec{b}$'nin düzleminde bulunur (düzlemsel)."],
        ['$\\vec{a}$ und $\\vec{b}$ sind parallel (kollinear).', '$\\vec{a}$ ve $\\vec{b}$ paraleldir (doğrusal).'],
        // varignon3d
        ['Gleiche Vektoren: Zwei Gegenseiten des Mittenvierecks sind parallel und gleich lang, beide halb so lang wie die Diagonale $AC$. Ebenso $',
    'Eşit vektörler: Orta noktalar dörtgeninin iki karşı kenarı paralel ve eşit uzunluktadır, ikisi de $AC$ köşegeninin yarısı uzunluğundadır. Aynı şekilde $'],
        ['Die Ecken $A$, $B$, $C$, $D$ liegen in einer Ebene.', '$A$, $B$, $C$, $D$ köşeleri bir düzlemdedir.'],
        ['Die Ecken liegen <b>nicht</b> in einer Ebene: ein räumliches Viereck.', 'Köşeler bir düzlemde <b>değildir</b>: uzaysal bir dörtgen.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>Parallelogramm</b>.', ' Orta noktalar dörtgeni yine de her zaman düzlemsel bir <b>paralelkenardır</b>.'],
        // ebenelim (the sentences with numbers have their rules below)
        ['$\\vec{u}$ und $\\vec{v}$ sind linear abhängig. Sie spannen keine Ebene auf.', '$\\vec{u}$ ve $\\vec{v}$ doğrusal bağımlıdır. Bir düzlem germezler.'],
        ['Koordinatenweise: $', 'Koordinat koordinat: $'], ['$s$-Glieder $', '$s$ terimleri $'], ['Koordinatenform: <b>$', 'Koordinat denklemi: <b>$'], ['Koordinatenform $', 'Koordinat denklemi $'],
        ['$: <b>$Q$ liegt nicht in $E$</b>.', '$: <b>$Q$, $E$ içinde değildir</b>.'],
        ['Der Richtungsvektor $\\vec{w}$ darf nicht der Nullvektor sein.', '$\\vec{w}$ doğrultu vektörü sıfır vektörü olamaz.'],
        ['Immer wahr: <b>$g$ liegt in $E$</b>.', 'Her zaman doğru: <b>$g$, $E$ içindedir</b>.'],
        ['Ein Widerspruch: <b>$g$ ist parallel zu $E$</b> und hat keinen Punkt mit ihr gemeinsam.', "Bir çelişki: <b>$g$, $E$'ye paraleldir</b> ve onunla hiç ortak noktası yoktur."],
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
        // ebenelim: the sentences with numbers in Turkish word order
        [/Die Zeilen mit (.+?) und (\S+) multiplizieren und addieren\. Dann fallen die Parameter weg: \$r\$-Glieder \$/g, 'Satırları $1 ve $2 ile çarp ve topla. O zaman parametreler düşer: $$r$$ terimleri $$'],
        [/\$\. Einsetzen von (\$Q\([^$]*\)\$): /g, '$$. $1 yerine konursa: '],
        [/In der Parameterform gehört \$Q\$ zu (\$r = [^$]*\$) und (\$s = [^$]*\$)\./g, "Parametrik biçimde $$Q$$'ya $1 ve $2 karşılık gelir."],
        [/(\$g\\colon \\vec\{x\} = [^$]*\$) in (\$[^$]*\$) einsetzen: \$/g, '$1 doğrusunu $2 düzleminde yerine koy: $$'],
        [/Genau eine Lösung (\$t = [^$]*\$): <b>Durchstoßpunkt \$S\(/g, 'Tam olarak bir çözüm, $1: <b>kesişim noktası $$K('],
    ]
});
