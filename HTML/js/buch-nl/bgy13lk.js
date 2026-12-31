/* js/buch-nl/bgy13lk.js — Dutch for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Dutch editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl2-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('bgy13lk', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // LEO (leontief): the three sectors; the short letters L, I, D of the table stay and are explained by a phrase of nl-5
        'Landwirtschaft': 'Landbouw', 'Industrie': 'Industrie', 'Dienstleistung': 'Dienstverlening',
        // UEB (uebergang): the stages of the beetle and the three suppliers (leverancier, as on the page)
        'Eier': 'Eieren', 'Larven': 'Larven', 'Käfer': 'Kevers', 'Anbieter A': 'Leverancier A', 'Anbieter B': 'Leverancier B', 'Anbieter C': 'Leverancier C',
        // book nl-5 mathe13lk-nl:
        // the cover of the start page (titelbildbgy13lk)
        'Titelbild: Trapeze unter einer Kurve, eine Glockenkurve mit rotem Ablehnungsbereich, ein Kreislauf Ei, Larve, Käfer':
            'Omslagafbeelding: trapezia onder een kromme, een klokkromme met een rood kritiek gebied, een kringloop ei, larve, kever',
        // uebergang (wp2-3): beetle cycle and customer flow, the graph and the long-run lines
        'Käferpopulation': 'Keverpopulatie', 'Kundenwanderung': 'Klantenstroom', 'Eier je Käfer $f$': 'Eieren per kever $f$',
        'Verlauf der drei Klassen über die Schritte n': 'Verloop van de drie klassen over de stappen n',
        'Übergangsgraph mit drei Zuständen und den Übergangsanteilen an den Pfeilen': 'Overgangsgraaf met drie toestanden en de overgangsaandelen bij de pijlen',
        // matrixinverse (wp2-1): Gauss-Jordan scheme (A | E), the steps in the imperative
        'nicht invertierbar': 'niet inverteerbaar', 'Beispielmatrix': 'Voorbeeldmatrix',
        // biquadratisch (lb7-1): biquadratische Gleichung = bikwadratische vergelijking, Substitution = substitutie
        'Koeffizient $p$': 'Coëfficiënt $p$', 'Koeffizient $q$': 'Coëfficiënt $q$', 'Keine Lösung': 'Geen oplossing', 'Eine Lösung': 'Eén oplossing',
        'Die Parabel h(z) = z² + p·z + q mit ihren Nullstellen': 'De parabool h(z) = z² + p·z + q met haar nulpunten',
        'Der Graph von f(x) = x⁴ + p·x² + q mit seinen Nullstellen': 'De grafiek van f(x) = x⁴ + p·x² + q met zijn nulpunten',
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // book nl-5 mathe13lk-nl:
        // uebergang (wp2-3): the buttons and the two result lines
        ['1 Schritt', '1 stap'], ['10 Schritte', '10 stappen'], ['Zurück auf Start', 'Terug naar het begin'],
        [' \\cdot E$: Nach jeweils drei Schritten ist jede Klasse ', ' \\cdot E$: na elke drie stappen is elke klasse '],
        ['<b>genau so groß wie vorher</b>, die Population schwankt zyklisch.', '<b>precies even groot als eerst</b>, de populatie schommelt cyclisch.'],
        ['um den Faktor ', 'met een factor '], [' <b>gewachsen</b>.', ' <b>gegroeid</b>.'],
        ['auf das ', 'tot '], ['-Fache <b>geschrumpft</b>, die Population stirbt langfristig aus.', ' keer de beginwaarde <b>gekrompen</b>, de populatie sterft op lange termijn uit.'],
        ['$. Mit wachsendem $n$ werden die Spalten von $P^n$ gleich: Sie nähern sich der <b>Grenzmatrix</b>, deren Spalten alle der <b>Fixvektor</b> sind.',
            '$. Voor grote $n$ worden de kolommen van $P^n$ gelijk: ze naderen de <b>limietmatrix</b>, waarvan alle kolommen de <b>evenwichtsvector</b> zijn.'],
        ['Fixvektor aus $P \\cdot \\vec{v} = \\vec{v}$ und $v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx ', 'Evenwichtsvector uit $P \\cdot \\vec{v} = \\vec{v}$ en $v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx '],
        ['$. Langfristig: ', '$. Op lange termijn: '], [' der Kundschaft, egal wie es anfing.', ' van de klanten, hoe het ook begon.'],
        // uebergang: the class names inside the lists "(Eier 800, Larven 200, Käfer 50)" and "Anbieter A 42,1 %" (megacheck 30.12.2026)
        ['(Eier ', '(eieren '], [', Larven ', ', larven '], [', Käfer ', ', kevers '], ['Anbieter A ', 'Leverancier A '], ['Anbieter B ', 'Leverancier B '], ['Anbieter C ', 'Leverancier C '],
        // leontief (wp2-2): Endnachfrage = eindvraag, Markt = consumptie as in the table of the page, ME = eh
        ['Endnachfrage ', 'Eindvraag '], ['<th>Markt</th>', '<th>Consumptie</th>'],
        ['Zeile: liefernder Sektor, Spalte: empfangender Sektor. ', 'Rij: leverende sector, kolom: ontvangende sector. '],
        ['. Summe = Produktion, alle Angaben gerundet in ME.', '. Totaal = productie, alle gegevens afgerond, in eh.'],
        ['Technologiematrix $A = ', 'De technologiematrix $A = '], ['$, Leontief-Inverse $(E - A)^{-1} \\approx ', '$, Leontief-inverse $(E - A)^{-1} \\approx '],
        ['$. Jede Zeile der Tabelle geht auf: Lieferungen an die drei Sektoren plus Endnachfrage ergeben die Produktion. ', '$. Elke rij van de tabel gaat op: leveringen aan de drie sectoren plus eindvraag geven de productie. '],
        ['Insgesamt werden ', 'In totaal worden er '], [' ME erzeugt, damit ', ' eh geproduceerd, zodat '], [' ME den Markt erreichen.', ' eh de markt bereiken.'], [' ME', ' eh'],
        // matrixinverse (wp2-1)
        ['Alle Schritte', 'Alle stappen'], ['Von vorn', 'Opnieuw'], ['Weiter mit „Nächster Schritt“.', 'Ga verder met „Volgende stap”.'], ['Nächster Schritt', 'Volgende stap'],
        ['Neben $A$ steht die Einheitsmatrix $E$. Ziel: links $E$ erzeugen, mit denselben Zeilenumformungen wie rechts.', 'Naast $A$ staat de eenheidsmatrix $E$. Doel: links $E$ maken, met dezelfde rijoperaties als rechts.'],
        ['Die dritte Zeile von $A$ ist die Summe der ersten beiden. Dann hat $A \\cdot \\vec{x} = \\vec{b}$ entweder keine oder unendlich viele Lösungen, nie genau eine.', 'De derde rij van $A$ is de som van de eerste twee. Dan heeft $A \\cdot \\vec{x} = \\vec{b}$ óf geen óf oneindig veel oplossingen, nooit precies één.'],
        ['Zeilen ', 'Verwissel rij '], [' und ', ' en '], [' tauschen, damit in Spalte ', ', zodat in kolom '], [' oben keine Null steht.', ' bovenaan geen nul staat.'],
        ['Zeile ', 'Rij '], [' durch $', ' delen door $'], ['$ teilen: Das Pivotelement wird 1.', '$: het pivotelement wordt 1.'],
        ['In Spalte ', 'Maak in kolom '], [' Nullen erzeugen: $', ' nullen: $'],
        ['Links lässt sich keine Einheitsmatrix mehr erzeugen: Eine Zeile wird links ganz null, oder in einer Spalte gibt es keine Zahl $\\neq 0$ mehr.', 'Links is geen eenheidsmatrix meer te maken: een rij wordt links helemaal nul, of in een kolom staat geen getal $\\neq 0$ meer.'],
        [' <b>$A$ ist nicht invertierbar.</b>', ' <b>$A$ is niet inverteerbaar.</b>'],
        ['Links steht $E$, rechts steht $A^{-1}$.', 'Links staat $E$, rechts staat $A^{-1}$.'],
        ['Schritt ', 'Stap '], [' von ', ' van '],
        ['$. Probe: $A \\cdot A^{-1} = E$, zum Beispiel erste Zeile mal erste Spalte: $', '$. Controle: $A \\cdot A^{-1} = E$, bijvoorbeeld eerste rij keer eerste kolom: $'],
        ['Das Gleichungssystem $A \\cdot \\vec{x} = ', 'Het stelsel $A \\cdot \\vec{x} = '], ['$ hat die Lösung $\\vec{x} = A^{-1} \\cdot \\vec{b} = ', '$ heeft de oplossing $\\vec{x} = A^{-1} \\cdot \\vec{b} = '],
        // biquadratisch (the widget computes p²/4 − q, which is D/4 of the abc-formule)
        [' = 0$ wird mit $z = x^2$ zu $z^2', ' = 0$ wordt met $z = x^2$ tot $z^2'], ['$, Diskriminante $\\tfrac{p^2}{4} - q = ', '$, $\\tfrac{D}{4} = \\tfrac{p^2}{4} - q = '],
        [' liefert $x = \\pm', ' geeft $x = \\pm'], [' liefert $x = 0$', ' geeft $x = 0$'], [' liefert nichts, denn $x^2$ ist nie negativ', ' geeft niets, want $x^2$ is nooit negatief'],
        ['keine Lösung $z$, die Diskriminante ist negativ', 'geen oplossing $z$, de discriminant is negatief'], [' Lösungen', ' oplossingen'],
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // leontief (abi-leontief, also mathe13lk-nl wp2-2): the sector names inside the slider labels and the legend of the
        // table, where the words of nl-5 (whole labels only) do not reach
        ['Endnachfrage Landwirtschaft ', 'Eindvraag landbouw '], ['Endnachfrage Industrie ', 'Eindvraag industrie '],
        ['Endnachfrage Dienstleistung ', 'Eindvraag dienstverlening '],
        ['L = Landwirtschaft, I = Industrie, D = Dienstleistung', 'L = landbouw, I = industrie, D = dienstverlening'],
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-5 mathe13lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
