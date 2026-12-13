/* js/buch-nl/geometrie.js — Dutch for the widgets of js/buch-geometrie.js.
 * Loaded by the Dutch editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('geometrie', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book nl-10 mathegy6-nl:
        // book nl-11 mathegy7-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // titelbildgy9
        'Titelbild: rechtwinkliges Dreieck mit den Quadraten über seinen Seiten, ein goldenes Rechteck mit Spirale, ein Kreis zwischen zwei Sechsecken und eine Parabel':
            'Omslag: rechthoekige driehoek met de vierkanten op zijn zijden, een gulden rechthoek met spiraal, een cirkel tussen twee zeshoeken en een parabool',
        // kreisteil (lb2): Kreisbogen = cirkelboog, Kreisausschnitt = cirkelsector, Mittelpunktswinkel = middelpuntshoek
        'Radius $r$': 'Straal $r$', 'Mittelpunktswinkel $\\alpha$': 'Middelpuntshoek $\\alpha$',
        'Kreis mit Kreisausschnitt und Kreisbogen': 'Cirkel met cirkelsector en cirkelboog', 'Kreisbogen': 'Cirkelboog', 'Kreisausschnitt': 'Cirkelsector',
        // pythagoras (lb3-1): Kathete = rechthoekszijde, Hypotenuse = schuine zijde, Kathetensatz = rechthoekszijdestelling, Höhensatz = hoogtestelling
        'Kathetensatz': 'Rechthoekszijdestelling', 'Höhensatz': 'Hoogtestelling', 'Satz': 'Stelling', 'gleichschenklig': 'gelijkbenig',
        'Zieh am Punkt $C$. Er bleibt auf dem Thaleskreis über $\\overline{AB}$, deshalb ist der Winkel bei $C$ immer ein rechter.':
            'Trek aan het punt $C$. Het blijft op de Thalescirkel op $\\overline{AB}$, daarom is de hoek bij $C$ altijd recht.',
        'Rechtwinkliges Dreieck mit Quadraten über den Seiten': 'Rechthoekige driehoek met vierkanten op de zijden',
        'Die beiden Kathetenquadrate haben zusammen genau den Flächeninhalt des Hypotenusenquadrats.':
            'De twee vierkanten op de rechthoekszijden hebben samen precies de oppervlakte van het vierkant op de schuine zijde.',
        'Jedes Kathetenquadrat ist so groß wie das Rechteck darunter.': 'Elk vierkant op een rechthoekszijde is even groot als de rechthoek eronder.',
        'Das Höhenquadrat ist so groß wie das Rechteck aus den beiden Hypotenusenabschnitten.':
            'Het vierkant op de hoogtelijn is even groot als de rechthoek uit de twee stukken van de schuine zijde.',
        // trigo (lb3-2): Gegenkathete = overstaande zijde, Ankathete = aanliggende zijde, Hypotenuse = schuine zijde (SOS CAS TOA)
        'Kosinus': 'Cosinus', 'Verhältnis': 'Verhouding', 'Winkel $\\alpha$': 'Hoek $\\alpha$', 'Hypotenuse $c$': 'Schuine zijde $c$',
        'Gegenkathete a': 'overstaand a', 'Ankathete b': 'aanliggend b', 'Hypotenuse c': 'schuin c',
        'Rechtwinkliges Dreieck mit Winkel alpha': 'Rechthoekige driehoek met hoek alfa',
        'Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.':
            'Verander $c$: de driehoek wordt groter of kleiner, de drie verhoudingen blijven gelijk. Ze hangen alleen van de hoek af.',
        // vieleck (lb3-2): Archimedes' polygons inside and outside the circle
        'Ecken verdoppeln': 'Hoekpunten verdubbelen', 'Zurück auf 6': 'Terug naar 6', 'Anzahl der Ecken $n$': 'Aantal hoekpunten $n$',
        'Kreis mit einbeschriebenem und umbeschriebenem Vieleck': 'Cirkel met ingeschreven en omgeschreven veelhoek',
        'innen': 'binnen', 'außen': 'buiten',
        'Kreis mit $r = 1$, also $u = 2\\pi$. Umfang durch $2$:': 'Cirkel met $r = 1$, dus $u = 2\\pi$. Omtrek gedeeld door $2$:',
        // spitzkoerper (lb3-3): Seitenhöhe = apothema h_s, Seitenkante = opstaande ribbe s (gy7), Mantellinie = apothema s (gleichungen nl-6)
        'Quadratische Pyramide': 'Vierkante piramide', 'Kreiskegel': 'Kegel', 'Körper': 'Ruimtefiguur', 'Seitenhöhe': 'Apothema',
        'Seitenkante': 'Opstaande ribbe', 'Hilfsdreieck': 'Hulpdriehoek', 'Grundkante $a$': 'Ribbe van het grondvlak $a$', 'Höhe $h$': 'Hoogte $h$',
        'Quadratische Pyramide im Schrägbild mit Hilfsdreieck': 'Vierkante piramide in scheve projectie met hulpdriehoek',
        'Kreiskegel im Schrägbild mit Hilfsdreieck': 'Kegel in scheve projectie met hulpdriehoek',
        // goldenerschnitt (wb): goldener Schnitt = gulden snede, goldenes Rechteck / Dreieck = gulden rechthoek / driehoek, goldene Spirale = gulden spiraal
        'Strecke teilen': 'Lijnstuk verdelen', 'Goldenes Rechteck': 'Gulden rechthoek', 'Pentagramm': 'Pentagram', 'Ansicht': 'Weergave',
        'Golden teilen': 'Gulden verdelen', 'Quadrate abschneiden': 'Vierkanten afknippen',
        'Ganzes : größerer Teil': 'geheel : groter deel', 'größerer : kleinerer Teil': 'groter : kleiner deel',
        'Strecke AB mit Teilungspunkt T': 'Lijnstuk AB met deelpunt T',
        'Beide Verhältnisse sind gleich: goldener Schnitt, $\\Phi = \\tfrac{1 + \\sqrt{5}}{2} \\approx 1{,}618$.':
            'Beide verhoudingen zijn gelijk: gulden snede, $\\Phi = \\tfrac{1 + \\sqrt{5}}{2} \\approx 1{,}618$.',
        'Zieh den Punkt $T$, bis beide Verhältnisse gleich sind.': 'Sleep het punt $T$ tot beide verhoudingen gelijk zijn.',
        'Goldenes Rechteck, in Quadrate zerlegt, mit Spirale': 'Gulden rechthoek, opgedeeld in vierkanten, met spiraal',
        'Regelmäßiges Fünfeck mit Pentagramm': 'Regelmatige vijfhoek met pentagram',
        'Seite': 'Zijde', 'größerer Teil': 'groter deel', 'kleinerer Teil': 'kleiner deel',
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-21 mathegy5-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // trigo (BLF deel A): overstaande zijde, aanliggende zijde, schuine zijde (SOS CAS TOA)
        'Sinus': 'Sinus', 'Kosinus': 'Cosinus', 'Tangens': 'Tangens', 'Verhältnis': 'Verhouding', 'Hypotenuse $c$': 'Schuine zijde $c$',
        'Gegenkathete a': 'overstaande zijde a', 'Ankathete b': 'aanliggende zijde b', 'Hypotenuse c': 'schuine zijde c',
        'Rechtwinkliges Dreieck mit Winkel alpha': 'Rechthoekige driehoek met hoek alfa',
        'Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.':
            'Verander $c$: de driehoek wordt groter of kleiner, de drie verhoudingen blijven gelijk. Ze hangen alleen van de hoek af.',
        // spitzkoerper (blf-koerper): G, M, O stay (Doc, 29.11.2026), h_s = hoogte van een zijvlak
        'Quadratische Pyramide': 'Vierkante piramide', 'Kreiskegel': 'Kegel', 'Körper': 'Ruimtefiguur', 'Seitenhöhe': 'Hoogte zijvlak',
        'Seitenkante': 'Opstaande ribbe', 'Hilfsdreieck': 'Hulpdriehoek', 'Grundkante $a$': 'Ribbe van het grondvlak $a$', 'Höhe $h$': 'Hoogte $h$', 'Radius $r$': 'Straal $r$',
        'Quadratische Pyramide im Schrägbild mit Hilfsdreieck': 'Vierkante piramide in scheve projectie met hulpdriehoek',
        'Kreiskegel im Schrägbild mit Hilfsdreieck': 'Kegel in scheve projectie met hulpdriehoek',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book nl-10 mathegy6-nl:
        // book nl-11 mathegy7-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // kreisteil
        ['Anteil am Vollkreis: $', 'Deel van de volle cirkel: $'],
        ['Zieh am Ende des Bogens. Zum Vergleich der ganze Kreis: $u \\approx ', 'Trek aan het eind van de boog. Ter vergelijking de hele cirkel: $u \\approx '],
        // pythagoras: "$a^2 \approx 9$ und $c \times p …$" (the same Dutch as funktionen.js)
        ['$ und $', '$ en $'],
        // trigo: the ratios inside the formulas, as the page writes them (overstaand, aanliggend, schuin)
        ['\\text{Gegenkathete}', '\\text{overstaand}'], ['\\text{Ankathete}', '\\text{aanliggend}'], ['\\text{Hypotenuse}', '\\text{schuin}'],
        // vieleck: "Also $3,14103 < \pi < 3,14271$, Abstand $0,00168$."
        ['Also $', 'Dus $'], ['$, Abstand $', '$, verschil $'],
        // goldenerschnitt
        [' · größerer Teil $', ' · groter deel $'], ['$ · kleinerer Teil $', '$ · kleiner deel $'],
        ['\\text{Ganzes}', '\\text{geheel}'], ['\\text{größerer Teil}', '\\text{groter deel}'], ['\\text{kleinerer Teil}', '\\text{kleiner deel}'],
        ['Seiten $', 'Zijden $'],
        [' : 1$. Schneidet man das Quadrat über der kurzen Seite ab, bleibt wieder ein goldenes Rechteck übrig, um den Faktor $\\Phi$ verkleinert.',
            ' : 1$. Knip je het vierkant op de korte zijde af, dan blijft er weer een gulden rechthoek over, verkleind met de factor $\\Phi$.'],
        [' $s$ und Diagonale $d$ des regelmäßigen Fünfecks: $', ' $s$ en diagonaal $d$ van de regelmatige vijfhoek: $'],
        ['Jede Diagonale wird von einer anderen im goldenen Schnitt geteilt: ', 'Elke diagonaal wordt door een andere volgens de gulden snede verdeeld: '],
        [', und der größere Teil ist genau so lang wie die Seite.', ', en het grotere deel is precies even lang als de zijde.'],
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-21 mathegy5-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // trigo: the words in the fractions
        ['\\text{Gegenkathete}', '\\text{overstaande zijde}'], ['\\text{Ankathete}', '\\text{aanliggende zijde}'], ['\\text{Hypotenuse}', '\\text{schuine zijde}'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // Dutch lower-secondary notation in the formulas the widgets write (Doc: always the local conventions), on every page
        // that loads this module (the Gymnasium 5-9 and Oberschule editions): × for the product, as in Dutch primary school
        // and the brugklas; a phrase key that contains a product must therefore be written with \times
        [/\\cdot(?![a-zA-Z])/g, '\\times'],
        // book nl-10 mathegy6-nl:
        // book nl-11 mathegy7-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // goldenerschnitt: "Nach 5 Schnitten ist die lange Seite nur noch $\tfrac{1}{\Phi^{5}} \approx 9,0 %$ so lang. …"
        [/Nach (\d+) Schnitt(?:en)? ist die lange Seite nur noch \$\\tfrac\{1\}\{\\Phi\^\{(\d+)\}\} \\approx ([^$]*)\$ so lang\. Die Viertelkreise bilden die <b>goldene Spirale<\/b>\./g,
            'Na $1 keer knippen is de lange zijde nog maar $\\tfrac{1}{\\Phi^{$2}} \\approx $3$ zo lang. De kwartcirkels vormen de <b>gulden spiraal</b>.'],
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-21 mathegy5-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
