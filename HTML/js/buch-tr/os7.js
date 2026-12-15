/* js/buch-tr/os7.js — Turkish for the widgets of js/buch-os7.js.
 * Loaded by the Turkish editions right after js/buch-os7.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os7', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os7/*)
        // the materials of dichteos7 (STOFF) and the tilings of parkettos7 (PARK; Parkett = süsleme, sözlük mathe7-tr); Fichtenholz
        // and the four plain names repeat the words of gy7.js letter for letter, so a page with os7 but without gy7 has them too
        'Holz': 'Ahşap', 'Fichtenholz': 'Ladin ağacı', 'Eis': 'Buz', 'Aluminium': 'Alüminyum', 'Eisen': 'Demir', 'Gold': 'Altın',
        'Dreiecke': 'Üçgenler', 'Quadrate': 'Kareler', 'Sechsecke': 'Altıgenler', 'Fünfecke': 'Beşgenler',
        'Achtecke und Quadrate': 'Sekizgenler ve kareler', 'Sechsecke und Dreiecke': 'Altıgenler ve üçgenler',
        // book tr-16 mathe7-tr:
        // titelbildos7
        'Titelbild: ein Hunderterfeld mit 25 hellen Feldern, ein Parkett aus Sechsecken, ein Zahlenstrahl von minus 3 bis 3, ein Prisma und ein Kreisdiagramm':
            "Kapak resmi: 25 karesi aydınlık yüzlük tablo, altıgenlerden bir süsleme, eksi 3'ten 3'e bir sayı doğrusu, bir prizma ve bir daire grafiği",
        // tageszinsos7: the letters K (anapara), Z (faiz) and the rate %p as on the pages (sözlük mathe7-tr)
        'Kapital $K$': 'Anapara $K$', 'Zinssatz $p\\,\\%$': 'Faiz oranı $\\%p$', 'Tage $t$': 'Gün sayısı $t$', 'Jahr': 'Yıl',
        // dichteos7 ('Stoff', 'Länge $a$', 'Breite $b$' are words of gy7.js and gleichungen.js)
        'Höhe $c$': 'Yükseklik $c$',
        // quadrantos7 (Quadrant = bölge, as Turkish schools say: I. bölge)
        'nur P': 'yalnız P', 'an der x-Achse': 'x eksenine göre', 'an der y-Achse': 'y eksenine göre', 'am Ursprung': 'orijine göre', 'Spiegeln': 'Yansıt',
        // parkettos7
        'Parkett': 'Süsleme',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os7/*)
        // parkettos7: the angles at one vertex (PARK)
        ['6 Dreiecke: $6 \\cdot 60^\\circ = 360^\\circ$', '6 üçgen: $6 \\cdot 60^\\circ = 360^\\circ$'],
        ['4 Quadrate: $4 \\cdot 90^\\circ = 360^\\circ$', '4 kare: $4 \\cdot 90^\\circ = 360^\\circ$'],
        ['3 Sechsecke: $3 \\cdot 120^\\circ = 360^\\circ$', '3 altıgen: $3 \\cdot 120^\\circ = 360^\\circ$'],
        ['3 Fünfecke: $3 \\cdot 108^\\circ = 324^\\circ$ – es bleibt eine Lücke von $36^\\circ$. 4 Fünfecke: $432^\\circ$, das ist zu viel.',
            "3 beşgen: $3 \\cdot 108^\\circ = 324^\\circ$ – $36^\\circ$'lik bir boşluk kalır. 4 beşgen: $432^\\circ$, bu çok fazla."],
        ['2 Achtecke und 1 Quadrat: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$', '2 sekizgen ve 1 kare: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$'],
        ['2 Sechsecke und 2 Dreiecke: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$', '2 altıgen ve 2 üçgen: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$'],
        // book tr-16 mathe7-tr:
        // tageszinsos7 (the order "$90$ gün için: $Z" is a rule below)
        ['Zinsjahr mit 360 Tagen, davon ', '360 günlük faiz yılı, bunun '], [' Tage; Jahreszinsen und Tageszinsen als Säulen', ' günü; yıllık faiz ve günlük faiz sütun olarak'],
        ['Jahreszinsen: $Z', 'Yıllık faiz: $Z'],
        ['Bei Banken hat ein Zinsjahr meist 360 Tage und jeder Monat 30 Tage. Gerundet wird erst am Ende auf ganze Cent.',
            'Bankalarda bir faiz yılı çoğunlukla 360 gün, her ay 30 gün sayılır. Tam sente ancak en sonda yuvarlanır.'],
        // dichteos7: the density is d (özkütle, sözlük mathegy7-tr); the pieces carry the \varrho of the widget
        ['Quader aus Holz, ', 'Ahşaptan dikdörtgenler prizması, '], ['Quader aus Eis, ', 'Buzdan dikdörtgenler prizması, '],
        ['Quader aus Aluminium, ', 'Alüminyumdan dikdörtgenler prizması, '], ['Quader aus Eisen, ', 'Demirden dikdörtgenler prizması, '],
        ['Quader aus Gold, ', 'Altından dikdörtgenler prizması, '], [' cm mal ', ' cm × '],
        ['Volumen: $V', 'Hacim: $V'], ['Masse: $m = \\varrho \\cdot V', 'Kütle: $m = d \\cdot V'],
        ['Dichte von Fichtenholz: $\\varrho', 'Ladin ağacının özkütlesi: $d'], ['Dichte von Eis: $\\varrho', 'Buzun özkütlesi: $d'],
        ['Dichte von Aluminium: $\\varrho', 'Alüminyumun özkütlesi: $d'], ['Dichte von Eisen: $\\varrho', 'Demirin özkütlesi: $d'],
        ['Dichte von Gold: $\\varrho', 'Altının özkütlesi: $d'],
        ['Die Dichte ist kleiner als die von Wasser ($1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$): Der Körper schwimmt.',
            'Özkütle, suyun özkütlesinden ($1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$) küçüktür: Cisim yüzer.'],
        ['Die Dichte ist größer als die von Wasser ($1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$): Der Körper geht unter.',
            'Özkütle, suyun özkütlesinden ($1\\,\\tfrac{\\text{g}}{\\text{cm}^3}$) büyüktür: Cisim batar.'],
        // quadrantos7 (the point in the label of the picture is a rule below; $P(3 \mid 2)$ → $P(3, 2)$ by js/buch-tr.js)
        ['Koordinatensystem mit vier Quadranten, ', 'Dört bölgeli koordinat sistemi, '], [')$ liegt ', ')$ noktası '], ['Spiegelpunkt: $P', 'Görüntü noktası $P'],
        ['auf einer Achse', 'bir eksen üzerindedir'], ['im I. Quadranten', 'I. bölgededir'], ['im II. Quadranten', 'II. bölgededir'],
        ['im III. Quadranten', 'III. bölgededir'], ['im IV. Quadranten', 'IV. bölgededir'],
        ['An der x-Achse ändert die y-Koordinate ihr Vorzeichen.', 'x eksenine göre yansımada y koordinatının işareti değişir.'],
        ['An der y-Achse ändert die x-Koordinate ihr Vorzeichen.', 'y eksenine göre yansımada x koordinatının işareti değişir.'],
        ['Am Ursprung ändern beide Koordinaten ihr Vorzeichen.', 'Orijine göre yansımada iki koordinatın da işareti değişir.'],
        ['Ziehe P. Zuerst kommt die x-Koordinate (nach rechts oder links), dann die y-Koordinate (nach oben oder unten).',
            "P'yi sürükle. Önce x koordinatı gelir (sağa ya da sola), sonra y koordinatı (yukarı ya da aşağı)."],
        // parkettos7
        ['Parkett: Dreiecke', 'Süsleme: üçgenler'], ['Parkett: Quadrate', 'Süsleme: kareler'], ['Parkett: Sechsecke', 'Süsleme: altıgenler'],
        ['Parkett: Fünfecke', 'Süsleme: beşgenler'], ['Parkett: Achtecke und Quadrate', 'Süsleme: sekizgenler ve kareler'],
        ['Parkett: Sechsecke und Dreiecke', 'Süsleme: altıgenler ve üçgenler'], ['An einer Ecke: ', 'Bir köşede: '],
        ['Ein Parkett bedeckt die Ebene ohne Lücken und ohne Überlappung. Das geht nur, wenn die Winkel an jeder Ecke zusammen genau $360^\\circ$ ergeben. ',
            'Bir süsleme, düzlemi boşluk bırakmadan ve üst üste binmeden kaplar. Bu ancak her köşedeki açıların toplamı tam $360^\\circ$ olduğunda mümkündür. '],
        ['Mit nur einer Sorte regelmäßiger Vielecke klappt das bei Dreiecken, Quadraten und Sechsecken.',
            'Tek tür düzgün çokgenle bu yalnızca üçgenlerde, karelerde ve altıgenlerde olur.'],
        // escheros7
        ['Parkett aus einer verformten Quadratkachel', 'Biçimi değiştirilmiş bir kare karodan süsleme'],
        ['Ziehe den <b>roten</b> Punkt: Die linke Kante biegt sich, die rechte Kante macht genau dieselbe Form. Ziehe den <b>lila</b> Punkt: Unten und oben ändern sich gemeinsam.',
            '<b>Kırmızı</b> noktayı sürükle: Sol kenar bükülür, sağ kenar tam olarak aynı biçimi alır. <b>Mor</b> noktayı sürükle: Alt ve üst kenar birlikte değişir.'],
        ['Was auf einer Seite weggenommen wird, kommt auf der gegenüberliegenden Seite dazu. Darum hat die Kachel immer denselben Flächeninhalt wie das Quadrat – und sie füllt die Ebene lückenlos.',
            'Bir kenardan kesilip alınan parça karşı kenara eklenir. Bu yüzden karonun alanı her zaman karenin alanına eşittir ve karo düzlemi boşluksuz kaplar.'],
        ['So arbeitete M. C. Escher: Er veränderte Kanten eines Vielecks, verschob oder drehte die Änderung auf eine andere Kante und malte in die Kachel ein Tier.',
            'M. C. Escher böyle çalışırdı: Bir çokgenin kenarlarını değiştirir, bu değişikliği başka bir kenara öteler ya da döndürür ve karonun içine bir hayvan çizerdi.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-16 mathe7-tr:
        // tageszinsos7: the day labels of the strip and the slider, and the order "$90$ gün için: $Z"
        [/>(\d+) Tage</g, '>$1 gün<'], [/>1 Tag</g, '>1 gün<'], [/^(\d+) Tage$/, '$1 gün'], [/^1 Tag$/, '1 gün'],
        [/für \$(\d+)\$ Tage?: \$Z/g, '$$$1$$ gün için: $$Z'],
        // quadrantos7: the point in the label of the picture, P(3 | 2) → P(3, 2) noktası
        [/Punkt P\((-?\d+) \| (-?\d+)\)/g, 'P($1, $2) noktası'],
    ]
});
