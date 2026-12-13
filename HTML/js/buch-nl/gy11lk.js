/* js/buch-nl/gy11lk.js — Dutch for the widgets of js/buch-gy11lk.js.
 * Loaded by the Dutch editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl1-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy11lk', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // the examples of epsdelta, stetigkeit, linapprox ("bei 1" = "bij 1"), the products of verflechtung
        // ("Classic" and "Mix" stay as product names)
        'x² bei 1': 'x² bij 1', '(x² − 4)/(x − 2) bei 2': '(x² − 4)/(x − 2) bij 2', 'sin x / x bei 0': 'sin x / x bij 0', '√x bei 4': '√x bij 4',
        'Sprung bei 0': 'Sprong bij 0', 'zwei Parabel- und Geradenstücke': 'parabool en lijn', 'Parameter $a$': 'Parameter $a$',
        'Gerade und Wurzel': 'lijn en wortel', 'Lücke füllen': 'perforatie opvullen', 'Funktionswert $b$ an der Stelle 1': 'Functiewaarde $b$ bij 1',
        'eˣ bei 0': 'eˣ bij 0', 'sin x bei 0': 'sin x bij 0', 'ln x bei 1': 'ln x bij 1',
        'Kakao': 'Cacao', 'Zucker': 'Suiker', 'Milch': 'Melk', 'Zartbitter': 'Puur', 'Vollmilch': 'Melkchocolade', 'Classic': 'Classic', 'Mix': 'Mix',
        // book nl-4 mathe12lk-nl:
        // stetigkeit (lb2-1): stetig = continu, Sprungstelle = sprong, hebbare Unstetigkeit = ophefbare discontinuïteit
        'Abschnittsweise definierte Funktion mit Übergangsstelle': 'Gesplitste functie met een overgangspunt',
        // linapprox (lb2-2): lineare Approximation = lineaire benadering, Ausschnitt = venster
        'Ausschnitt: halbe Breite $r$': 'Venster: halve breedte $r$',
        'Funktionsgraph und Tangente in einem Ausschnitt, der sich verkleinern lässt': 'Grafiek van de functie en raaklijn in een venster dat je kleiner kunt maken',
        // produktregel (lb2-4): Produktregel = productregel, Zuwachs = toename, Streifen = strook, Ecke = hoekje
        'Zuwachs $h$ von $x$': 'Toename $h$ van $x$',
        'Rechteck mit den Seiten u und v und seinem Zuwachs aus zwei Streifen und einer Ecke': 'Rechthoek met de zijden u en v en zijn toename uit twee stroken en een hoekje',
        // randextrema (lb2-5): lokal / global = lokaal / globaal, Rand = rand (randpunt van het interval)
        'Funktionsgraph mit einem Intervall, seinen lokalen und globalen Extrema': 'Grafiek van de functie met een interval en haar lokale en globale extremen',
        'linker Rand $a$': 'Linkerrand $a$', 'rechter Rand $b$': 'Rechterrand $b$', 'lokales Maximum': 'lokaal maximum',
        'lokales Minimum': 'lokaal minimum', 'Rand': 'rand', 'Art': 'Soort', 'Globales Maximum': 'Globaal maximum', 'globales Minimum': 'globaal minimum',
        // rettung (lb2-8): Rettungsschwimmerin = strandwacht, Lot = normaal (loodlijn), Brechungsgesetz = brekingswet van Snellius
        'Tempo im Sand $v_1$ (m/s)': 'Snelheid in het zand $v_1$ (m/s)', 'Tempo im Wasser $v_2$ (m/s)': 'Snelheid in het water $v_2$ (m/s)',
        'Strand und Wasser: der Weg der Rettungsschwimmerin von A über den Punkt P an der Wasserlinie zum Schwimmer B':
            'Strand en water: de weg van de strandwacht van A via het punt P aan de waterlijn naar de zwemmer B',
        'Die Zeit T in Abhängigkeit vom Punkt x, an dem sie ins Wasser geht': 'De tijd T als functie van het punt x waar ze het water in gaat',
        'Sand': 'Zand', 'Wasser': 'Water',
        // book nl-5 mathe13lk-nl:
        // verflechtung (wp2-2): Tafel = reep, Box = doos, ME = eh (eenheid), Gozinto-Graph = gozintograaf
        'Tafeln „Classic“ $e_1$': 'Repen „Classic” $e_1$', 'Boxen „Mix“ $e_2$': 'Dozen „Mix” $e_2$',
        // book nl-22 mathegy11lk-nl:
        'Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz': 'Omslagafbeelding: een kromme met raaklijn, de epsilon-deltastrook rond een punt en een dekpuntiteratie als spinnenwebdiagram',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // book nl-4 mathe12lk-nl:
        // stetigkeit
        ['<b>Stetig an der Stelle ', '<b>Continu in het punt '],
        [':</b> linksseitiger Grenzwert, rechtsseitiger Grenzwert und Funktionswert stimmen überein. Der Graph lässt sich ohne Absetzen zeichnen.',
            ':</b> linkerlimiet, rechterlimiet en functiewaarde zijn gelijk. Je kunt de grafiek tekenen zonder je pen op te tillen.'],
        ['<b>Sprungstelle:</b> Die einseitigen Grenzwerte sind verschieden, der Graph springt um ', '<b>Sprong:</b> de eenzijdige limieten zijn verschillend, de grafiek maakt een sprong van '],
        ['. Stetig wird $f$ nur für $', '. Continu wordt $f$ alleen voor $'], ['<b>Hebbare Unstetigkeit:</b> Der Grenzwert ', '<b>Ophefbare discontinuïteit:</b> de limiet '],
        [' existiert, aber der Funktionswert ist ', ' bestaat, maar de functiewaarde is '], ['. Mit $b = ', '. Met $b = '], ['$ wird die Lücke geschlossen.', '$ wordt de perforatie opgevuld.'],
        // linapprox
        ['$, Tangente in $x_0 = ', '$, raaklijn in $x_0 = '], ['$, also $f(x_0 + h)', '$, dus $f(x_0 + h)'],
        ['Am Rand des Ausschnitts ($h = \\pm', 'Aan de rand van het venster ($h = \\pm'], ['$) weicht die Tangente höchstens um ', '$) wijkt de raaklijn hoogstens '],
        [' pro Einheit von $h$. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            ' per eenheid van $h$. Maak $r$ kleiner: de fout krimpt sneller dan $h$, van heel dichtbij ziet de kromme eruit als haar raaklijn.'],
        ['. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            '. Maak $r$ kleiner: de fout krimpt sneller dan $h$, van heel dichtbij ziet de kromme eruit als haar raaklijn.'],
        // produktregel
        ['$ bei $x = 1{,}5$. Wächst $x$ um $h$, wächst die Fläche $u \\cdot v$ um zwei Streifen und eine Ecke:',
            '$ bij $x = 1{,}5$. Groeit $x$ met $h$, dan groeit de oppervlakte $u \\cdot v$ met twee stroken en een hoekje:'],
        ['Für $h \\to 0$ geht die Ecke $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ gegen $0 \\cdot v\'$, übrig bleibt $u\\,v\' + u\'\\,v = ',
            'Voor $h \\to 0$ gaat het hoekje $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ naar $0 \\cdot v\'$, over blijft $u\\,v\' + u\'\\,v = '],
        ['$: die <b>Produktregel</b>.', '$: de <b>productregel</b>.'],
        // randextrema
        ['$ auf $[', '$ op $['],
        [']$. Kandidaten: die Stellen mit $f\'(x) = 0$ und Vorzeichenwechsel im Inneren, dazu die beiden Ränder.',
            ']$. Kandidaten: de plaatsen binnen het interval met $f\'(x) = 0$ en tekenwisseling, en daarbij de twee randpunten.'],
        [' auf dem Intervall. ', ' op het interval. '],
        ['Ein globales Extremum liegt am <b>Rand</b>: Dort ist $f\'$ nicht null.', 'Een globaal extreem ligt op de <b>rand</b>: daar is $f\'$ niet nul.'],
        ['Hier liegen beide globalen Extrema im Inneren.', 'Hier liggen beide globale extremen binnen het interval.'],
        // rettung
        ['Bei $x = ', 'Bij $x = '], ['$ m braucht sie ', '$ m heeft ze '], [' s, am schnellsten ist sie bei <b>$x \\approx ', ' s nodig, het snelst is ze bij <b>$x \\approx '],
        ['$ m</b> mit ', '$ m</b> met '], [' s (grün).', ' s (groen).'],
        ['Winkel zum Lot: im Sand $\\alpha = ', 'Hoeken met de normaal: in het zand $\\alpha = '], ['$, im Wasser $\\beta = ', '$, in het water $\\beta = '],
        ['$. Im Optimum ist $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: ', '$. In het optimum is $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: '],
        ['$, das Brechungsgesetz.', '$, de brekingswet van Snellius.'],
        // book nl-5 mathe13lk-nl:
        // verflechtung
        ['Gozinto-Graph: drei Rohstoffe, zwei Zwischenprodukte, zwei Endprodukte, an den Pfeilen die benötigten Mengen', 'Gozintograaf: drie grondstoffen, twee tussenproducten, twee eindproducten, bij de pijlen de benodigde hoeveelheden'],
        ['In einem Schritt: $C = A \\cdot B = ', 'In één stap: $C = A \\cdot B = '],
        ['$ gibt den Rohstoffbedarf je Endprodukt an, und $C \\cdot \\vec{e} = ', '$ geeft de grondstofbehoefte per eindproduct aan, en $C \\cdot \\vec{e} = '],
        ['Für ', 'Voor '], [' Tafeln und ', ' repen en '], [' Boxen braucht man <b>', ' dozen heb je <b>'],
        [' ME Kakao, ', ' eh cacao, '], [' ME Zucker und ', ' eh suiker en '], [' ME Milch</b>.', ' eh melk</b> nodig.'], [' ME', ' eh'],
        // book nl-22 mathegy11lk-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-4 mathe12lk-nl:
        // linapprox: "… höchstens um 0,0123 ab, das sind 0,0246 pro Einheit von $h$" (the separable verb "weicht … ab")
        [/ ab, das sind ([^ <]+) pro Einheit von \$h\$/g, ' af, dat is $1 per eenheid van $h$'],
        // randextrema: the German interval with a thin space and a space after the semicolon → [0, 6], [0{,}5; 6]
        [/\[([-−]?\d+(?:\{,\}\d+)?);\\, ([-−]?\d+(?:\{,\}\d+)?)\](?=\$\. Kandidaten)/g, (m, x, y) => '[' + x + (/\{,\}/.test(x + y) ? '; ' : ', ') + y + ']'],
        // book nl-5 mathe13lk-nl:
        // book nl-22 mathegy11lk-nl:
    ]
});
