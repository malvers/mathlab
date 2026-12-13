/* js/buch-nl/folgen.js — Dutch for the widgets of js/buch-folgen.js.
 * Loaded by the Dutch editions right after js/buch-folgen.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl4-prep (13.12.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('folgen', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ, LIM: the names of the sequences (rekenkundig / meetkundig as in Dutch schools)
        'arithmetisch': 'rekenkundig', 'geometrisch': 'meetkundig', 'alternierend': 'alternerend',
        // book nl-20 mathegy10-nl:
        // folge, epsilonschlauch: Folge = rij, Glied = term, Grenzwert = limiet, the strip around the limit = strook
        'Folge': 'Rij', 'Anzahl der Glieder': 'Aantal termen', 'Glieder einer Zahlenfolge als Punkte': 'Termen van een rij als punten',
        'Breite $\\varepsilon$ des Schlauchs': 'Breedte $\\varepsilon$ van de strook', 'Folgenglieder und ein Streifen um den Grenzwert': 'Termen van de rij en een strook rond de limiet',
        // kreisparameter ('Kurve', 'Kreis', 'Abspielen', 'Anhalten' as in js/buch-nl/funktionen.js, 'Radius $r$' as in js/buch-nl/trigonometrie.js)
        'Kreis': 'Cirkel', 'Ellipse (Ausblick)': 'Ellips (vooruitblik)', 'Kurve': 'Kromme', 'Abspielen': 'Afspelen', 'Anhalten': 'Stoppen',
        'Parameter $t$ (Winkel)': 'Parameter $t$ (hoek)', 'Radius $r$': 'Straal $r$', 'Halbachse $a$': 'Halve as $a$', 'Halbachse $b$': 'Halve as $b$',
        'Ein Punkt läuft auf einem Kreis, gesteuert vom Parameter t': 'Een punt loopt over een cirkel, gestuurd door de parameter t',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ: what the widget folge says about each sequence (stijgen en dalen, grenzen, limiet)
        ['streng monoton <b>steigend</b>: $a_{n+1} - a_n = 3 > 0$', 'strikt <b>stijgend</b>: $a_{n+1} - a_n = 3 > 0$'],
        ['nach unten beschränkt ($a_n \\geq 2$), nach oben <b>nicht</b> beschränkt', 'naar beneden begrensd ($a_n \\geq 2$), naar boven <b>niet</b> begrensd'],
        ['kein Grenzwert: Die Glieder wachsen über jede Grenze.', 'geen limiet: de termen groeien boven elke grens uit.'],
        ['streng monoton <b>fallend</b>: $\\tfrac{a_{n+1}}{a_n} = 0{,}5 < 1$', 'strikt <b>dalend</b>: $\\tfrac{a_{n+1}}{a_n} = 0{,}5 < 1$'],
        ['streng monoton <b>fallend</b>: $\\tfrac1n$ wird immer kleiner', 'strikt <b>dalend</b>: $\\tfrac1n$ wordt steeds kleiner'],
        ['<b>nicht</b> monoton: Das Vorzeichen wechselt bei jedem Glied', '<b>niet</b> monotoon: het teken wisselt bij elke term'],
        ['Grenzwert $0$, von beiden Seiten abwechselnd', 'limiet $0$, afwisselend van beide kanten'],
        ['ab dem zweiten Glied streng monoton <b>steigend</b>', 'vanaf de tweede term strikt <b>stijgend</b>'], ['nach oben <b>nicht</b> beschränkt', 'naar boven <b>niet</b> begrensd'],
        ['kein Grenzwert. Aber die Quotienten $\\tfrac{a_{n+1}}{a_n}$ nähern sich dem goldenen Schnitt $1{,}618\\ldots$', 'geen limiet. Maar de quotiënten $\\tfrac{a_{n+1}}{a_n}$ naderen de gulden snede $1{,}618\\ldots$'],
        ['ab dem zweiten Glied streng monoton <b>fallend</b>', 'vanaf de tweede term strikt <b>dalend</b>'],
        ['Grenzwert $\\sqrt2 \\approx 1{,}414214$, schon $a_5$ stimmt auf elf Nachkommastellen', 'limiet $\\sqrt2 \\approx 1{,}414214$, $a_5$ klopt al op elf decimalen'],
        ['beschränkt: $', 'begrensd: $'], ['Grenzwert $', 'limiet $'],
        // book nl-20 mathegy10-nl:
        // folge: the formulas (direct / recursief as in Dutch schools) and the three headings
        ['explizit: keine einfache Formel, die Folge ist <b>rekursiv</b> festgelegt.', 'direct: geen eenvoudige formule, de rij is <b>recursief</b> vastgelegd.'],
        ['explizit: $', 'direct: $'], ['rekursiv: $', 'recursief: $'],
        ['<b>Monotonie:</b> ', '<b>Stijgen en dalen:</b> '], ['<b>Schranken:</b> ', '<b>Grenzen:</b> '], ['<b>Grenzwert:</b> ', '<b>Limiet:</b> '],
        // epsilonschlauch (the last sentence is a rule below)
        ['$ hat den Grenzwert $g = ', '$ heeft de limiet $g = '], ['$. Schlauch: $', '$. Strook: $'],
        // kreisparameter
        ['$ im Bogenmaß · ', '$ in radialen · '],
        ['Probe: $x^2 + y^2 = r^2(\\cos^2 t + \\sin^2 t) = r^2 = ', 'Controle: $x^2 + y^2 = r^2(\\cos^2 t + \\sin^2 t) = r^2 = '],
        ['$. Jeder Wert von $t$ liefert einen Punkt, der genau $r$ vom Mittelpunkt entfernt ist.', '$. Elke waarde van $t$ levert een punt op dat precies $r$ van het middelpunt af ligt.'],
        ['Mit zwei verschiedenen Halbachsen wird der Kreis in einer Richtung gestreckt: eine <b>Ellipse</b>, $\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1$. So laufen Planeten um die Sonne.',
            'Met twee verschillende halve assen wordt de cirkel in één richting uitgerekt: een <b>ellips</b>, $\\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1$. Zo bewegen planeten om de zon.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // LIM: logarithms the Dutch way (lg → log, as js/buch-nl/funktionen.js nl-1)
        [/\\lg(?![a-z])/g, '\\log'],
        // book nl-20 mathegy10-nl:
        // epsilonschlauch: "Ab $n_0 = 7$ liegen alle weiteren Glieder im Schlauch, davor liegen 6 außerhalb. …"
        [/Ab \$n_0 = (\d+)\$ liegen <b>alle<\/b> weiteren Glieder im Schlauch, davor (?:liegen (\d+) außerhalb|keines außerhalb)\. Mach \$\\varepsilon\$ kleiner: \$n_0\$ wird größer, aber es gibt <b>immer<\/b> eins\. Genau das bedeutet „Grenzwert“\./g,
            (m, n0, k) => 'Vanaf $n_0 = ' + n0 + '$ liggen <b>alle</b> volgende termen in de strook, daarvoor ' + (k ? 'liggen er ' + k + ' buiten' : 'ligt er geen enkele buiten') +
                '. Maak $\\varepsilon$ kleiner: $n_0$ wordt groter, maar er is <b>altijd</b> zo\'n $n_0$. Precies dat betekent „limiet”.'],
    ]
});
