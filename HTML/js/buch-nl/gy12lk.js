/* js/buch-nl/gy12lk.js — Dutch for the widgets of js/buch-gy12lk.js.
 * Loaded by the Dutch editions right after js/buch-gy12lk.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('gy12lk', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy12lk/*)
        // the solids of rotation (BODIES of rotation) and the improper integrals (UFN of uneigentlich)
        'Kegel': 'Kegel', 'Kugel': 'Bol', 'Paraboloid': 'Paraboloïde', 'Fass': 'Ton', '1/√x bei 0': '1/√x bij 0',
        // book nl-5 mathe13lk-nl:
        // normalverteilung and moivre (lb4): Dichte = dichtheid, Verteilungsfunktion = verdelingsfunctie, Säule = kolom
        'Standardabweichung $\\sigma$': 'Standaardafwijking $\\sigma$', '$\\sigma$-Regeln': '$\\sigma$-regels', 'Dichte': 'Dichtheid', 'Verteilungsfunktion': 'Verdelingsfunctie', 'Ansicht': 'Weergave',
        'Dichtefunktion der Normalverteilung mit markierter Fläche': 'Dichtheidsfunctie van de normale verdeling met gemarkeerde oppervlakte', 'Histogramm': 'Histogram', 'nicht erfüllt': 'niet vervuld',
        'Histogramm der Binomialverteilung mit der Glockenkurve gleichen Erwartungswerts und gleicher Standardabweichung': 'Histogram van de binomiale verdeling met de klokkromme met dezelfde verwachtingswaarde en standaardafwijking',
        // hesse2d (wp1-1): Hessesche Normalform = normaalvorm van Hesse, Normaleneinheitsvektor = normaaleenheidsvector, Lot = loodlijn
        'Richtung des Normalenvektors': 'Richting van de normaalvector',
        'Gerade mit Normaleneinheitsvektor, ein Punkt P und sein Lot auf die Gerade': 'Lijn met normaaleenheidsvector, een punt P en zijn loodlijn op de lijn',
        'P liegt auf der Geraden.': 'P ligt op de lijn.', 'Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.': 'Positief: P ligt aan de kant waar $\\vec n_0$ naartoe wijst.',
        'Negativ: P liegt auf der anderen Seite.': 'Negatief: P ligt aan de andere kant.',
        // rotation (lb3-4): Rotationskörper = omwentelingslichaam, Kreisscheibe = schijf
        'Welcher Körper?': 'Welk lichaam?', 'Kreisscheiben $n$': 'Schijven $n$', 'aus': 'uit', 'Ziehen zum Drehen': 'Sleep om te draaien',
        'Rotationskörper im räumlichen Koordinatensystem, durch Ziehen drehbar': 'Omwentelingslichaam in een assenstelsel in de ruimte, te draaien door te slepen',
        'Schalte Kreisscheiben zu: Jede Scheibe hat das Volumen $\\pi \\, r^2 \\, \\Delta x$ mit $r = f(x)$.':
            'Zet schijven aan: elke schijf heeft de inhoud $\\pi \\, r^2 \\, \\Delta x$ met $r = f(x)$.',
        // abstand3d (lb7-2): Lotfußpunkt = voetpunt van de loodlijn; the presets of mode gg are words of vektoren.js
        'Das 3D-Modul fehlt.': 'De 3D-module ontbreekt.', 'Beispiel 3': 'Voorbeeld 3', 'Ursprungsgerade': 'Lijn door de oorsprong', 'P auf g': 'P op g',
        // integralfunktion (lb3-2): Integralfunktion = integraalfunctie, untere Grenze = ondergrens, Hauptsatz = hoofdstelling
        'Welche Funktion?': 'Welke functie?', 'untere Grenze $a$': 'ondergrens $a$', 'Graph von f mit der Fläche von a bis x': 'Grafiek van f met de oppervlakte van a tot x',
        'Graph der Integralfunktion mit Tangente': 'Grafiek van de integraalfunctie met raaklijn',
        // book nl-23 mathegy12lk-nl:
        // titelbildgy12lk (start page): Rotationskörper = omwentelingslichaam, windschief = kruisend
        'Titelbild: ein Rotationskörper mit Kreisscheiben, ein Binomialhistogramm unter der Glockenkurve, zwei windschiefe Geraden mit ihrem kürzesten Verbindungsstück':
            'Omslag: een omwentelingslichaam met schijven, een histogram van een binomiale verdeling onder de klokkromme, twee kruisende lijnen met hun kortste verbindingslijnstuk',
        // simpson (wb5): Simpsonregel = regel van Simpson, Abbruchregel = stopregel, Trapez = trapezium (as gy6, vektoren)
        'Anzahl der Streifen $n$ (gerade)': 'Aantal stroken $n$ (even)', 'Graph mit Parabelbögen über je zwei Streifen': 'Grafiek met paraboolbogen over steeds twee stroken',
        'Trapez': 'Trapezium',
        // moivre (lb6): the view button and the Laplace condition
        'standardisiert': 'Gestandaardiseerd', 'erfüllt': 'vervuld',
        // uneigentlich (lb9-2): unbegrenzte Fläche = onbegrensde oppervlakte, Grenze = grens
        'Grenze': 'Grens', 'obere Grenze $b$': 'bovengrens $b$', 'Fläche unter einer Kurve bis zu einer verschiebbaren Grenze': 'Oppervlakte onder een kromme tot een verschuifbare grens',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy12lk/*)
        // book nl-5 mathe13lk-nl:
        // normalverteilung and moivre (lb4)
        [' mit $\\mu = ', ' met $\\mu = '], ['$ und $\\sigma = ', '$ en $\\sigma = '],
        ['Standardisieren: $Z = \\dfrac{X - \\mu}{\\sigma}$ ist standardnormalverteilt.', 'Standaardiseren: $Z = \\dfrac{X - \\mu}{\\sigma}$ is standaardnormaal verdeeld.'],
        ['. Das ist die gelbe Fläche.', '. Dat is de gele oppervlakte.'], ['. Das ist der gelbe Anstieg der Verteilungsfunktion.', '. Dat is de gele stijging van de verdelingsfunctie.'],
        ['Standardisiert: Jede Säule wird um $\\mu$ verschoben, in der Breite durch $\\sigma$ geteilt und in der Höhe mit $\\sigma$ multipliziert. Für großes $n$ legen sich alle Histogramme auf dieselbe Kurve $\\varphi$.',
            'Gestandaardiseerd: elke kolom wordt over $\\mu$ verschoven, in de breedte door $\\sigma$ gedeeld en in de hoogte met $\\sigma$ vermenigvuldigd. Voor grote $n$ leggen alle histogrammen zich op dezelfde kromme $\\varphi$.'],
        ['Größte Abweichung zwischen $P(X = k)$ und der Glockenkurve an der Stelle $k$: $', 'Grootste afwijking tussen $P(X = k)$ en de klokkromme bij $k$: $'],
        // hesse2d
        ['Hessesche Normalform: $', 'Normaalvorm van Hesse: $'], ['mit $|\\vec n_0| = 1$.', 'met $|\\vec n_0| = 1$.'], ['Punkt einsetzen: $', 'Punt invullen: $'],
        ['Abstand $d(P, g) \\approx ', 'Afstand $d(P, g) \\approx '],
        ['$. P liegt auf der Geraden.', '$. P ligt op de lijn.'], ['$. Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.', '$. Positief: P ligt aan de kant waar $\\vec n_0$ naartoe wijst.'],
        ['$. Negativ: P liegt auf der anderen Seite.', '$. Negatief: P ligt aan de andere kant.'],
        // rotation
        ['$, Abweichung $', '$, afwijking $'],
        // abstand3d
        ['Lotfußpunkt: $', 'Voetpunt van de loodlijn: $'], ['$ gibt $t = ', '$ geeft $t = '], ['Kontrolle mit dem Vektorprodukt: $', 'Controle met het uitproduct: $'],
        ['. $P$ liegt auf $g$.', '. $P$ ligt op $g$.'],
        ['$: Die Geraden sind parallel. Dann ist ihr Abstand der Abstand des Punktes $Q$ von $g$: $d ', '$: de lijnen zijn evenwijdig. Dan is hun afstand de afstand van het punt $Q$ tot $g$: $d '],
        [', sie sind identisch.', ', ze vallen samen.'], ['$ steht auf beiden Geraden senkrecht, $', '$ staat loodrecht op beide lijnen, $'],
        ['. Abstand $0$: Die Geraden <b>schneiden</b> sich in $S(', '. Afstand $0$: de lijnen <b>snijden</b> elkaar in $S('],
        ['. <b>Windschief</b>; das kürzeste Verbindungsstück (pink) verbindet $F(', '. <b>Kruisend</b>; het kortste verbindingslijnstuk (roze) verbindt $F('], [')$ und $G(', ')$ en $G('],
        // integralfunktion
        [' (x links von a: das Integral zählt rückwärts)', ' (x links van a: de integraal telt terug)'], ['An der Stelle $x = ', 'Bij $x = '],
        ['Die pinke Tangente an $I$ hat die Steigung $', 'De roze raaklijn aan $I$ heeft helling $'], ['$, und das ist genau $f(', '$, en dat is precies $f('],
        [')$. Das ist der Hauptsatz: $I_a\'(x) = f(x)$.', ')$. Dat is de hoofdstelling: $I_a\'(x) = f(x)$.'],
        // book nl-23 mathegy12lk-nl:
        // simpson (wb5)
        ['Doppelt so viele Streifen: Trapezfehler etwa durch $', 'Twee keer zo veel stroken: de fout van de trapeziummethode wordt ongeveer door $'],
        ['$, Simpsonfehler etwa durch $', '$ gedeeld, die van Simpson ongeveer door $'],
        ['$ geteilt. Abbruchregel „zwei Simpson-Werte unterscheiden sich um weniger als $10^{-6}$“: ', '$. Stopregel „twee waarden van Simpson verschillen minder dan $10^{-6}$”: '],
        ['erfüllt ab $n = ', 'vervuld vanaf $n = '], ['erst sehr spät erfüllt.', 'pas heel laat vervuld.'],
        // moivre (lb6)
        ['$, Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$, standaardafwijking $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        ['Laplace-Bedingung $\\sigma > 3$: ', 'Laplace-voorwaarde $\\sigma > 3$: '],
        // uneigentlich (lb9-2)
        [' (die Grenze liegt weit rechts außerhalb des Bildes)', ' (de grens ligt ver rechts buiten het beeld)'], ['<p style="margin:0">Grenzwert: $', '<p style="margin:0">Limiet: $'],
        [': Die Fläche ist unbegrenzt, obwohl der Graph sich der Achse nähert.', ': de oppervlakte is onbegrensd, hoewel de grafiek de as nadert.'],
        [': Die unbegrenzte Fläche hat einen endlichen Inhalt.', ': de onbegrensde oppervlakte heeft een eindige grootte.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-5 mathe13lk-nl:
        // rotation: "$f(x) = …$ auf $[-2;\ 2]$ dreht sich um die $x$-Achse: " (the interval with ";\ ", which the engine rule does not read)
        [/\$ auf \$\[([^;\]$]*);\\ ([^\]$]*)\]\$ dreht sich um die \$x\$-Achse: /g,
            (m, a, b) => '$ op $[' + a + (/\{,\}/.test(a + b) ? '; ' : ', ') + b + ']$ wentelt om de $x$-as: '],
        // rotation: "Summe der 12 Kreisscheiben (Radius in der Mitte jedes Streifens): "
        [/Summe der (\d+) Kreisscheiben \(Radius in der Mitte jedes Streifens\): /g, 'Som van de $1 schijven (straal in het midden van elke strook): '],
        // book nl-23 mathegy12lk-nl:
    ]
});
