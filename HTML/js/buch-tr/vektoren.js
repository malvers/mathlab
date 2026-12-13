/* js/buch-tr/vektoren.js — Turkish for the widgets of js/buch-vektoren.js.
 * Loaded by the Turkish editions right after js/buch-vektoren.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('vektoren', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // the 3D stage and the coordinate inputs: Vektor = vektör, Punkt = nokta; points with commas as in Turkish schools, also the
        // bars between the inputs "( 2 | -1 | 1 )"
        'Räumliches Koordinatensystem': 'Uzay koordinat sistemi', 'Ziehen zum Drehen': 'Döndürmek için sürükle', 'Beispiele:': 'Örnekler:', '|': ',',
        // book tr-2 mathe12-tr:
        // raum-hero, raum3d (lb5-1): Ortsvektor = konum vektörü, Verbindungsvektor = birleştiren vektör, Betrag = uzunluk,
        // Mittelpunkt = orta nokta M, Nullvektor = sıfır vektörü, Vielfaches = kat
        'Räumliches Koordinatensystem mit einem Punkt und seinem Ortsvektor': 'Bir nokta ve konum vektörüyle uzay koordinat sistemi',
        'Punkte und Verbindungsvektor': 'Noktalar ve birleştiren vektör', 'Summe und Differenz': 'Toplam ve fark', 'Vielfaches': 'Kat',
        'Was wird gezeigt?': 'Ne gösteriliyor?', 'Mittelpunkt M zeigen': 'Orta nokta M\'yi göster', 'Summe oder Differenz': 'Toplam ya da fark',
        'Faktor $r$': 'Çarpan $r$',
        // skalarprodukt, viereck3d (lb5-2): Skalarprodukt = iç çarpım (written a · b, rule below), orthogonal = dik, spitz /
        // stumpf = dar / geniş, Raute = eşkenar dörtgen, Viereck = dörtgen
        'spitzer Winkel': 'dar açı', 'orthogonal': 'dik', 'stumpfer Winkel': 'geniş açı', 'parallel': 'paralel',
        'Parallelogramm': 'Paralelkenar', 'Rechteck': 'Dikdörtgen', 'Raute': 'Eşkenar dörtgen', 'Quadrat': 'Kare', 'Trapez': 'Yamuk',
        // book tr-3 mathe13-tr:
        // gerade3d, ebene3d (wp1-1, wp1-2): Stütz-/Richtungs-/Spannvektor = dayanak / doğrultu / germe vektörü, Punktprobe = nokta testi,
        // Spurpunkt = iz noktası K (intersection point, K as in tr-1), Koordinatenform = koordinat denklemi
        'Parameter $t$': 'Parametre $t$', 'keine': 'yok', 'Ebene und Normalenvektor': 'Düzlem ve normal vektör', 'Liegt der Punkt in E?': 'Nokta E içinde mi?',
        'Gerade schneidet Ebene': 'Doğru düzlemi kesiyor',
        // geradenlage (wp1-2): identisch = çakışık, schneidend = kesişen, windschief = aykırı
        'identisch': 'çakışık', 'schneidend': 'kesişen', 'windschief': 'aykırı',
        // pyramide (wp1-3): Grundfläche = taban alanı G, Mantel = yanal alan A_y, Oberfläche = yüzey alanı A (tr-1), Spitze = tepe köşesi K
        'Pyramide': 'Piramit', 'Prisma (schief möglich)': 'Prizma (eğik olabilir)', 'Körper': 'Cisim', 'Grundkante $a$': 'Taban ayrıtı $a$',
        'Höhe $h$': 'Yükseklik $h$', 'Verschiebung der Spitze in $x$': 'Tepenin $x$ yönünde kayması',
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // lot3d (wp1-3): Lotgerade = dikme doğrusu, Lotfußpunkt = dikme ayağı, Spiegelpunkt = yansıma noktası
        'Spiegelpunkt P′ zeigen': "Yansıma noktası P′'yü göster",
        'Der Normalenvektor darf nicht der Nullvektor sein.': 'Normal vektör sıfır vektörü olamaz.',
        // book tr-7 mathefos12-tr:
        // kreuzprodukt (FOS 12, 1.3): presets and the area switch
        'zwei Vektoren': 'iki vektör', 'Dachfläche': 'çatı yüzeyi', 'in der x-y-Ebene': 'x-y düzleminde', 'Dreieck': 'Üçgen',
        'Welche Fläche?': 'Hangi şekil?', 'Flächeneinheiten': 'birim kare',
        // lot3d (FOS 12, 1.4): presets
        'Konstante $d$ in $\\vec{n} \\circ \\vec{x} = d$': '$\\vec{n} \\cdot \\vec{x} = d$ içindeki $d$ sabiti',
        // zentralprojektion (FOS 12, W): slider, help line, picture
        'Abstand des Auges $a$': 'Gözün uzaklığı $a$', 'Horizont': 'Ufuk',
        'Zieh den Fluchtpunkt V. Er liegt auf dem Horizont in Augenhöhe.': 'V kaçış noktasını sürükle. Göz hizasında, ufkun üzerindedir.',
        'Zentralprojektion eines Quaders und einer Pfostenreihe mit Fluchtpunkt': 'Bir dikdörtgenler prizmasının ve bir direk sırasının kaçış noktalı merkezi izdüşümü',
        'Punkt über E': "E'nin üstünde bir nokta", 'Ursprung': 'Orijin', 'Punkt unter E': "E'nin altında bir nokta", 'Punkt in E': "E'de bir nokta",
        // book tr-8 mathegy12-tr:
        // kreuzprodukt (lb7-1): Vektorprodukt = vektörel çarpım
        'zwei Vektoren': 'iki vektör', 'Dachfläche': 'Çatı yüzeyi', 'in der x-y-Ebene': 'x-y düzleminde', 'Dreieck': 'Üçgen', 'Welche Fläche?': 'Hangi alan?',
        // winkel3d (lb7-2): Schnittwinkel = kesişme açısı
        'Gerade – Gerade': 'Doğru – doğru', 'stumpfe Vektoren': 'geniş açılı vektörler', 'Gerade – Ebene': 'Doğru – düzlem', 'schräg': 'eğik', 'Ebene – Ebene': 'Düzlem – düzlem',
        'Dach und Boden': 'Çatı ve zemin', 'Welcher Winkel?': 'Hangi açı?',
        'spitz': 'dar', 'senkrecht': 'dik',
        // lot3d (lb7-3): Lotgerade = dikme doğrusu, Lotfußpunkt F = dikme ayağı F, Spiegelpunkt = yansıma noktası
        'Punkt über E': 'E’nin üstünde nokta', 'Ursprung': 'Orijin', 'Punkt unter E': 'E’nin altında nokta', 'Punkt in E': 'E’de nokta',
        'Konstante $d$ in $\\vec{n} \\circ \\vec{x} = d$': '$\\vec{n} \\cdot \\vec{x} = d$ denklemindeki $d$ sabiti',
        // book tr-9 mathegy11-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // book tr-2 mathe12-tr:
        // raum3d
        ['Ortsvektoren $\\vec{OA} = ', 'Konum vektörleri $\\vec{OA} = '], ['$ · Verbindungsvektor $\\vec{AB}', '$ · birleştiren vektör $\\vec{AB}'],
        ['Länge: $|\\vec{AB}|', 'Uzunluk: $|\\vec{AB}|'],
        ['Mittelpunkt: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, also $', 'Orta nokta: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, yani $'],
        ['Subtrahieren heißt: den Gegenvektor $-\\vec{b}$ anhängen.', 'Çıkarmak, ters vektör $-\\vec{b}$\'yi uca eklemek demektir.'],
        ['Addieren heißt: $\\vec{b}$ an die Spitze von $\\vec{a}$ hängen. Die Summe ist die Diagonale des Parallelogramms.',
            'Toplamak, $\\vec{b}$\'yi $\\vec{a}$\'nın ucuna eklemek demektir. Toplam, paralelkenarın köşegenidir.'],
        ['Ein negativer Faktor dreht die Richtung um.', 'Negatif bir çarpan yönü tersine çevirir.'], ['Mit $r = 0$ entsteht der Nullvektor.', '$r = 0$ ile sıfır vektörü oluşur.'],
        [' Die Länge wird mit $|r| = ', ' Uzunluk $|r| = '], ['$ multipliziert: $|r', '$ ile çarpılır: $|r'],
        // skalarprodukt, viereck3d
        ['$ und $', '$ ve $'], [', also $', ', yani $'], [' (stumpf: das Skalarprodukt ist negativ)', ' (geniş: iç çarpım negatif)'],
        [' (spitz: das Skalarprodukt ist positiv)', ' (dar: iç çarpım pozitif)'], [' (parallel, gleiche Richtung)', ' (paralel, aynı yön)'],
        ['Mit dem Nullvektor gibt es keinen Winkel.', 'Sıfır vektörüyle açı yoktur.'],
        ['kein ebenes Viereck: Die vier Punkte liegen nicht in einer Ebene.', 'düzlemsel bir dörtgen değil: Dört nokta aynı düzlemde değil.'],
        ['ein <b>Quadrat</b>', 'bir <b>kare</b>'], ['ein <b>Rechteck</b>', 'bir <b>dikdörtgen</b>'], ['eine <b>Raute</b>', 'bir <b>eşkenar dörtgen</b>'],
        ['ein <b>Parallelogramm</b>', 'bir <b>paralelkenar</b>'], ['ein <b>Trapez</b> (ein Paar paralleler Seiten)', 'bir <b>yamuk</b> (bir çift paralel kenar)'],
        ['ein allgemeines Viereck', 'genel bir dörtgen'], ['$: gegenüberliegende Seiten parallel und gleich lang', '$: karşılıklı kenarlar paralel ve eşit uzunlukta'],
        ['$: rechter Winkel bei $A$', '$: $A$\'da dik açı'], ['$: benachbarte Seiten gleich lang', '$: komşu kenarlar eşit uzunlukta'],
        ['$: Diagonalen senkrecht zueinander', '$: köşegenler birbirine dik'], ['$ABCD$ ist ', '$ABCD$: '],
        // book tr-3 mathe13-tr:
        // gerade3d (wp1-1)
        ['Der Richtungsvektor darf nicht der Nullvektor sein.', 'Doğrultu vektörü sıfır vektörü olamaz.'],
        ['Alle Zeilen liefern $t = ', 'Bütün satırlar $t = '], ['$, also <b>$Q \\in g$</b>.', '$ veriyor, yani <b>$Q \\in g$</b>.'],
        ['Die Zeilen liefern verschiedene Werte für $t$, also <b>$Q \\notin g$</b>.', 'Satırlar $t$ için farklı değerler veriyor, yani <b>$Q \\notin g$</b>.'],
        ['Spurpunkte: ', 'İz noktaları: '],
        // ebene3d (wp1-1, wp1-2)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel, sie spannen keine Ebene auf.', '$\\vec{u}$ ve $\\vec{v}$ paraleldir, bir düzlem germezler.'],
        ['Normalenvektor $\\vec{n} = ', 'Normal vektör $\\vec{n} = '], ['$ · Koordinatenform: $', '$ · koordinat denklemi: $'],
        ['Spurpunkte mit den Achsen: ', 'Eksenlerle iz noktaları: '], ['Punktprobe: $', 'Nokta testi: $'], ['$: <b>$Q$ liegt in $E$</b>.', '$: <b>$Q$, $E$ içindedir</b>.'],
        ['$: <b>$Q$ liegt nicht in $E$</b>. Abstand $\\approx ', '$: <b>$Q$, $E$ içinde değildir</b>. Uzaklık $\\approx '],
        [': Die Gerade ist parallel zur Ebene ', ': Doğru düzleme paraleldir '], ['und liegt in ihr.', 've düzlemin içindedir.'], ['und schneidet sie nicht.', 've düzlemi kesmez.'],
        ['Einsetzen von $g$ in $E$: $t = ', '$g$, $E$\'de yerine konursa: $t = '], ['$, Schnittpunkt $S(', '$, kesişim noktası $K('], [' · Schnittwinkel: $', ' · kesişme açısı: $'],
        // geradenlage (wp1-2)
        ['Richtungsvektoren dürfen nicht der Nullvektor sein.', 'Doğrultu vektörleri sıfır vektörü olamaz.'],
        ['Die Richtungsvektoren sind parallel ($\\vec{v} = ', 'Doğrultu vektörleri paraleldir ($\\vec{v} = '],
        ['Der Stützpunkt $Q$ liegt auf $g$: <b>identisch</b>.', 'Dayanak noktası $Q$, $g$ üzerindedir: <b>çakışık</b>.'],
        ['Der Stützpunkt $Q$ liegt nicht auf $g$: <b>echt parallel</b>.', 'Dayanak noktası $Q$, $g$ üzerinde değildir: <b>paralel</b> (çakışık değil).'],
        ['Nicht parallel. Gleichsetzen ergibt $t = ', 'Paralel değil. Eşitleme $t = '],
        ['Nicht parallel und das Gleichungssystem hat keine Lösung: <b>windschief</b>. Kürzester Abstand (rot gestrichelt) $\\approx ',
            'Paralel değil ve denklem sisteminin çözümü yok: <b>aykırı</b>. En kısa uzaklık (kırmızı kesikli) $\\approx '],
        // pyramide (wp1-3)
        ['Grundfläche $G = ', 'Taban alanı $G = '], ['$, Spitze $S(', '$, tepe köşesi $K('], ['$, Höhe $h = ', '$, yükseklik $h = '], ['$ (rot)', '$ (kırmızı)'],
        ['Volumen $V = ', 'Hacim $V = '], ['$ · Mantel (4 Dreiecke, je $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx ', '$ · yanal alan $A_y$ (4 üçgen, her biri $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx '],
        ['Oberfläche $O = G + M \\approx ', 'Yüzey alanı $A = G + A_y \\approx '],
        ['$ · Verschiebst du die Spitze waagerecht, bleibt das Volumen gleich, der Mantel nicht.', '$ · Tepeyi yatay kaydırırsan hacim aynı kalır, yanal alan değişir.'],
        ['$, Verschiebung der Deckfläche $\\vec{w} = ', '$, üst tabanın kayması $\\vec{w} = '],
        ['$ (Prinzip von Cavalieri: auch schief) · Mantel (4 Parallelogramme, je $|\\vec{a} \\times \\vec{w}|$) $\\approx ', '$ (Cavalieri ilkesi: eğikken de) · yanal alan $A_y$ (4 paralelkenar, her biri $|\\vec{a} \\times \\vec{w}|$) $\\approx '],
        ['Oberfläche $O = 2G + M \\approx ', 'Yüzey alanı $A = 2G + A_y \\approx '],
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // lot3d (wp1-3)
        ['$l$ in $E$ einsetzen: $', '$l$ doğrusunu $E$ düzleminde yerine koy: $'],
        ['Spiegelpunkt: $t$ verdoppeln, $', 'Yansıma noktası: $t$ değerini iki katına çıkar, $'], ['Abstand: $|\\vec{PF}| = ', 'Uzaklık: $|\\vec{PF}| = '],
        // book tr-7 mathefos12-tr:
        // kreuzprodukt (FOS 12, 1.3): the result lines under the picture
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel: Das Vektorprodukt ist der Nullvektor, sie spannen keine Fläche auf.',
            '$\\vec{u}$ ve $\\vec{v}$ paraleldir: Vektörel çarpım sıfır vektörüdür, bir alan germezler.'],
        ['$: Das Vektorprodukt steht senkrecht auf beiden Vektoren', '$: Vektörel çarpım iki vektöre de diktir'],
        [' (im Bild verkürzt gezeichnet)', ' (resimde kısaltılarak çizildi)'],
        ['Dreieck: $A = ', 'Üçgen: $A = '], ['Parallelogramm: $A = ', 'Paralelkenar: $A = '],
        // lot3d (FOS 12, 1.4): the switch, the slider and the result lines
        [' Spiegelpunkt P′ zeigen', ' P′ yansıma noktasını göster'],
        ['Der Normalenvektor darf nicht der Nullvektor sein.', 'Normal vektör sıfır vektörü olamaz.'],
        ['$ · Lotgerade $l\\colon \\vec{x} = ', '$ · dikme doğrusu $l\\colon \\vec{x} = '], ['$l$ in $E$ einsetzen: $', "$l$'yi $E$'ye yerleştir: $"],
        ['$ · Lotfußpunkt $F(', '$ · dikme ayağı $F('], ['$ · ohne Lotfußpunkt: $\\dfrac{|', '$ · dikme ayağı olmadan: $\\dfrac{|'],
        ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$.', "$t = 0$: $P$ noktası düzlemin içindedir, uzaklığı $0$'dır."],
        ['Abstand: $|\\vec{PF}| = ', 'Uzaklık: $|\\vec{PF}| = '],
        // zentralprojektion (FOS 12, W): the switch and the result lines
        [' Fluchtlinien zeigen', ' Kaçış çizgilerini göster'], ['Fluchtpunkt $V(', 'Kaçış noktası $V('],
        [')$ · Bildebene vor dem Quader, Auge im Abstand $a = ', ')$ · resim düzlemi prizmanın önünde, göz ondan $a = '], ['$ davor', '$ uzaklıkta'],
        ['Alle Kanten, die in die Tiefe laufen, treffen sich in $V$. Kanten parallel zur Bildebene bleiben parallel und behalten ihr Verhältnis.',
            "Derinliğe giden bütün kenarlar $V$'de buluşur. Resim düzlemine paralel kenarlar paralel kalır ve oranlarını korur."],
        ['Ein Pfosten in der Tiefe $z$ erscheint mit dem Faktor $\\dfrac{a}{a + z}$: bei $z = 8$ also $\\dfrac{',
            '$z$ derinliğindeki bir direk $\\dfrac{a}{a + z}$ çarpanıyla görünür: $z = 8$ için öndekinin $\\dfrac{'],
        ['$ so hoch wie vorn.', '$ katı yüksekliğinde.'], ['Spiegelpunkt: $t$ verdoppeln, $', "Yansıma noktası: $t$'yi iki katına çıkar, $"],
        // book tr-8 mathegy12-tr:
        // kreuzprodukt
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel: Das Vektorprodukt ist der Nullvektor, sie spannen keine Fläche auf.', '$\\vec{u}$ ve $\\vec{v}$ paraleldir: Vektörel çarpım sıfır vektörüdür, bir alan germezler.'],
        ['Probe: $(\\vec{u} \\times \\vec{v})', 'Sağlama: $(\\vec{u} \\times \\vec{v})'], ['$: Das Vektorprodukt steht senkrecht auf beiden Vektoren', '$: Vektörel çarpım iki vektöre de diktir'],
        [' (im Bild verkürzt gezeichnet)', ' (resimde kısaltılarak çizildi)'], ['Dreieck: $A = ', 'Üçgen: $A = '], ['Parallelogramm: $A = ', 'Paralelkenar: $A = '], [' Flächeneinheiten', ' birim kare'],
        // winkel3d
        ['Der Nullvektor hat keine Richtung, er liefert keinen Winkel.', 'Sıfır vektörünün doğrultusu yoktur, bir açı vermez.'],
        ['Die Richtungsvektoren sind parallel: Die Geraden sind parallel oder identisch, sie schneiden sich nicht unter einem Winkel.', 'Doğrultu vektörleri paraleldir: Doğrular paralel ya da çakışıktır, bir açıyla kesişmezler.'],
        ['Die Vektoren selbst schließen $', 'Vektörlerin kendisi $'], ['$ ein, also einen stumpfen Winkel. Die Geraden bilden den spitzen Nebenwinkel $180^\\circ - ', '$ açı yapar, yani geniş bir açı. Doğrular dar komşu açıyı oluşturur: $180^\\circ - '],
        ['$; dafür steht der Betrag im Zähler.', '$; paydaki mutlak değer bunun içindir.'],
        ['Das Skalarprodukt ist $0$: Die Geraden schneiden sich senkrecht.', 'İç çarpım $0$: Doğrular dik kesişir.'],
        ['Das Skalarprodukt ist positiv, der Winkel zwischen den Vektoren ist schon spitz.', 'İç çarpım pozitiftir, vektörler arasındaki açı zaten dardır.'],
        ['Winkel zwischen $\\vec{u}$ und dem Normalenvektor: $\\cos\\alpha = ', '$\\vec{u}$ ile normal vektör arasındaki açı: $\\cos\\alpha = '],
        ['Der Winkel zur Ebene ergänzt ihn zu $90^\\circ$: $\\sin\\varphi = ', 'Düzlemle yapılan açı onu $90^\\circ$\'ye tamamlar: $\\sin\\varphi = '],
        ['. Das Skalarprodukt ist $0$: $g$ ist parallel zu $E$ oder liegt in $E$.', '. İç çarpım $0$: $g$, $E$\'ye paraleldir ya da $E$\'nin içindedir.'],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$.', '. $\\vec{u}$, $\\vec{n}$\'nin bir katıdır: $g$, $E$\'ye diktir.'],
        ['. Gelb gestrichelt: die Projektion von $g$ in die Ebene.', '. Sarı kesikli: $g$\'nin düzlem üzerine izdüşümü.'],
        ['Die Normalenvektoren sind parallel: Die Ebenen sind parallel oder identisch.', 'Normal vektörler paraleldir: Düzlemler paralel ya da çakışıktır.'],
        ['Weiß: die Schnittgerade $s$ mit dem Richtungsvektor $\\vec{n}_1 \\times \\vec{n}_2 = ', 'Beyaz: doğrultu vektörü $\\vec{n}_1 \\times \\vec{n}_2 = '],
        ['$. Gemessen wird der Winkel senkrecht zu ihr, zwischen den beiden farbigen Linien in den Ebenen.', '$ olan $s$ kesişim doğrusu. Açı ona dik olarak, düzlemlerdeki iki renkli çizgi arasında ölçülür.'],
        // lot3d
        ['Spiegelpunkt P′ zeigen', 'P′ yansıma noktasını göster'], ['Der Normalenvektor darf nicht der Nullvektor sein.', 'Normal vektör sıfır vektörü olamaz.'],
        ['$ · Lotfußpunkt $F(', '$ · dikme ayağı $F('], ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$.', '$t = 0$: $P$ noktasının kendisi düzlemdedir, uzaklığı $0$\'dır.'],
        ['$ · ohne Lotfußpunkt: $\\dfrac{|', '$ · dikme ayağı olmadan: $\\dfrac{|'],
        ['Spiegelpunkt: $t$ verdoppeln, $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$, also $P\'(', 'Yansıma noktası: $t$\'yi iki katına çıkar, $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$, yani $P\'('],
        ['$ · Lotgerade $l\\colon \\vec{x} = ', '$ · dikme doğrusu $l\\colon \\vec{x} = '], ['$ in $E$ einsetzen: $', '$ doğrusunu $E$\'de yerine koy: $'], ['Abstand: $|\\vec{PF}|', 'Uzaklık: $|\\vec{PF}|'],
        // book tr-9 mathegy11-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-2 mathe12-tr:
        // the coordinate inputs: aria-label "Vektor a, x-Koordinate" / "Punkt A, y-Koordinate"
        [/^(Vektor|Punkt) (\S+), ([xyz])-Koordinate$/, (m, w, n, ax) => (w === 'Vektor' ? 'Vektör ' : 'Nokta ') + n + ', ' + ax + ' koordinatı'],
        // the scalar product is a · b in Turkish schools (iç çarpım), German a ∘ b: every " \circ " between two terms; degrees "^\circ"
        // have no space before and stay
        [/ \\circ /g, ' \\cdot '],
        // book tr-3 mathe13-tr:
        // intersection points are K (kesişim noktası, as in tr-1): the trace points of gerade3d "$S_{xy}(" and of ebene3d "$S_x(" in the
        // text, and the labels drawn alone on the 3D canvas ("Sxy", and "S" for the point where two lines or a line and a plane meet, and for
        // the apex of the pyramid, "tepe köşesi K")
        [/\$S_(\{(?:xy|xz|yz)\}|[xyz])\(/g, '$$K_$1('], [/^S(xy|xz|yz)?$/, 'K$1'],
        // gerade3d: "Punktprobe für $Q(1, 2, 3)$: …" → "$Q(1, 2, 3)$ için nokta testi: …"
        [/Punktprobe für (\$Q\([^$]*\)\$): /g, '$1 için nokta testi: '],
        // geradenlage: "… $s = 1$: <b>schneidend</b> im Punkt $S(3, 2, 1)$." → "… $s = 1$ verir: $K(3, 2, 1)$ noktasında <b>kesişen</b>."
        [/\$: <b>schneidend<\/b> im Punkt \$S\(([^$]*)\)\$\./g, '$ verir: $$K($1)$$ noktasında <b>kesişen</b>.'],
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
        // book tr-9 mathegy11-tr:
    ]
});
