/* js/buch-tr/gy7.js — Turkish for the widgets of js/buch-gy7.js.
 * Loaded by the Turkish editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy7', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // the solids of BODY and the 3D stage; "Würfel" (the cube) is a rule below, tied to the markup of the widgets: in other
        // books "Würfel" is the die (js/buch-tr/stochastik.js, gy6.js zufall6)
        'Quader': 'Dikdörtgenler prizması', 'Dreiecksprisma': 'Üçgen prizma', 'Sechseckprisma': 'Altıgen prizma', 'Quadratische Pyramide': 'Kare piramit',
        'Quadr. Pyramide': 'Kare piramit', 'Dreieckspyramide': 'Üçgen piramit', 'Pyramidenstumpf': 'Kesik piramit', 'Tetraeder': 'Tetrahedron',
        'Oktaeder': 'Oktahedron', 'Dodekaeder': 'Dodekahedron', 'Ikosaeder': 'İkosahedron', 'Körper in 3D': '3B cisim', 'Ziehen zum Drehen': 'Döndürmek için sürükle',
        // book tr-11 mathegy7-tr:
        // titelbildgy7
        'Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl':
            'Kapak resmi: çapı üzerinde dik üçgen bulunan bir çember, eğik görünümde bir piramit, bir ikosahedron, bir daire grafiği ve bir sayıyla onun toplamaya göre tersini gösteren bir sayı doğrusu',
        // kreisgerade7 (Passante = dışta kalan doğru, Sekante = kesen, Tangente = teğet, Sehne = kiriş; the sentences are rules)
        'Passante': 'Dışta kalan doğru', 'Sekante': 'Kesen', 'Tangente': 'Teğet',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            'Doğrunun iki noktasını sürükle. $d$ uzaklığı $r$ yarıçapına yaklaşınca doğru teğet olarak yerine oturur.',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': 'Dışta kalan bir doğru, bir kesen ve bir teğet ile bir çember',
        'Kreis mit einer verschiebbaren Geraden': 'Kaydırılabilen bir doğru ile çember',
        // dreieckkreise7 (Umkreis = çevrel çember with the centre O and the radius R, Inkreis = iç teğet çember with the radius r; the
        // label U, the sentences with U and the aria label "Kreis" of the switch are rules: gy6.js has the word "Kreis" = Daire)
        'Umkreis': 'Çevrel çember', 'Inkreis': 'İç teğet çember', 'Dreieck mit Umkreis': 'Çevrel çemberiyle bir üçgen', 'Dreieck mit Inkreis': 'İç teğet çemberiyle bir üçgen',
        'Zieh an den Ecken. In der Nähe von $90^\\circ$ rastet der Winkel an der gezogenen Ecke als rechter Winkel ein.':
            'Köşeleri sürükle. $90^\\circ$ yakınında sürüklediğin köşedeki açı dik açı olarak yerine oturur.',
        'Das Dreieck ist <b>rechtwinklig</b>: $U$ liegt genau in der Mitte der längsten Seite. Das ist der Satz des Thales von der anderen Seite gesehen.':
            'Üçgen <b>dik üçgendir</b>: $O$ tam olarak en uzun kenarın orta noktasındadır. Bu, öbür taraftan bakılan Thales teoremidir.',
        'Das Dreieck ist <b>stumpfwinklig</b>: $U$ liegt <b>außerhalb</b> des Dreiecks.': 'Üçgen <b>geniş açılıdır</b>: $O$ üçgenin <b>dışındadır</b>.',
        'Das Dreieck ist <b>spitzwinklig</b>: $U$ liegt <b>innerhalb</b> des Dreiecks.': 'Üçgen <b>dar açılıdır</b>: $O$ üçgenin <b>içindedir</b>.',
        'Der Inkreis berührt jede Seite. $I$ liegt immer innerhalb des Dreiecks.': 'İç teğet çember her kenara teğettir. $I$ her zaman üçgenin içindedir.',
        'Die drei Ecken liegen fast auf einer Geraden. Zieh eine Ecke weiter weg.': 'Üç köşe neredeyse aynı doğru üzerinde. Bir köşeyi daha uzağa sürükle.',
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book tr-11 mathegy7-tr:
        // kreisgerade7: the first line of the output
        ['$r = 3\\,\\text{cm}$ · Abstand der Geraden vom Mittelpunkt: $d \\approx ', '$r = 3\\,\\text{cm}$ · doğrunun merkeze uzaklığı: $d \\approx '],
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // ortaokul notation (MEB, as gy6.js): the division sign ÷ in the formulas the widgets write ("3{,}6 : 0{,}4", "(-12) : 4")
        [/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '],
        // the cube of BODY: the button of faltnetz7 (followed by the next solid, never by the wheel of gy6.js zufall6, where it is the die),
        // the name in bold before the counts ("<b>Würfel</b> · Ecken", "<b>Würfel</b>: 6 Vierecke") - a parked word of another module too
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(?=<\/button><button type="button" data-v="(?:quader|oktaeder)">)/g, '$1Küp'],
        [/<b>Würfel<\/b>(?= · Ecken|: )/g, '<b>Küp</b>'],
        // book tr-11 mathegy7-tr:
        // kreisgerade7: the three cases in Turkish word order (the name of the line is the predicate at the end), the intersection
        // points K₁, K₂ (kesişim noktası, as tr-1), the chord [K₁K₂]
        [/\$d > r\$: Die Gerade hat <b>keinen<\/b> Punkt mit dem Kreis gemeinsam\. Sie ist eine (<b [^>]*>)Passante<\/b>\./g,
            '$$d > r$$: Doğrunun çemberle <b>hiçbir</b> ortak noktası yoktur. Bu, $1dışta kalan bir doğrudur</b>.'],
        [/\$d = r\$: Die Gerade hat <b>genau einen<\/b> Punkt \$B\$ mit dem Kreis gemeinsam, den Berührungspunkt\. Sie ist eine (<b [^>]*>)Tangente<\/b>\. Der Radius \$\\overline\{MB\}\$ steht senkrecht auf ihr\./g,
            '$$d = r$$: Doğrunun çemberle <b>tam bir</b> ortak noktası vardır, $$B$$ değme noktası. Bu doğru bir $1teğettir</b>. $$[MB]$$ yarıçapı ona diktir.'],
        [/\$d < r\$: Die Gerade schneidet den Kreis in <b>zwei<\/b> Punkten \$S_1\$ und \$S_2\$\. Sie ist eine (<b [^>]*>)Sekante<\/b>\. Die Strecke \$\\overline\{S_1S_2\}\$ ist eine <b>Sehne<\/b>, hier etwa \$([^$]*)\$ lang\./g,
            '$$d < r$$: Doğru çemberi <b>iki</b> noktada keser: $$K_1$$ ve $$K_2$$. Bu doğru bir $1kesendir</b>. $$[K_1K_2]$$ doğru parçası bir <b>kiriştir</b>, burada yaklaşık $$$2$$ uzunluğundadır.'],
        [/ Die Sekante geht durch \$M\$: Die Sehne ist ein Durchmesser\./g, ' Kesen $$M$$\'den geçer: Kiriş bir çaptır.'],
        [/^<svg[^>]*aria-label="Kreis mit einer verschiebbaren Geraden"[\s\S]*$/, s => s.replace(/>S([₁₂])<\/text>/g, '>K$1</text>')],
        // dreieckkreise7: the aria label of the switch, the centre O with |OA| = |OB| = |OC| = R, the incircle radius r (German ρ)
        [/^Kreis$/, 'Çember'],
        [/(aria-label="Dreieck mit Umkreis"[\s\S]*?<text class="g-pt"[^>]*>)U(<\/text>)/, '$1O$2'],
        [/\\overline\{UA\} = \\overline\{UB\} = \\overline\{UC\} = r \\approx/g, '|OA| = |OB| = |OC| = R \\approx'],
        [/(denselben Abstand:<\/p><p style="margin:0">\$)\\rho(?= \\approx)/g, '$1r'],
        [/Die drei (<span class="g-cy">)(?:Mittelsenkrechten|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$U\$\. Er ist von allen drei Ecken gleich weit entfernt:/g,
            'Üç $1kenar orta dikme$2 bir $$O$$ noktasında kesişir. Bu nokta üç köşeye de eşit uzaklıktadır:'],
        [/Die drei (<span class="g-cy">)(?:Winkelhalbierenden|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$I\$\. Er hat von allen drei <b>Seiten<\/b> denselben Abstand:/g,
            'Üç $1açıortay$2 bir $$I$$ noktasında kesişir. Bu noktanın üç <b>kenara</b> uzaklığı aynıdır:'],
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ]
});
