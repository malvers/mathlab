/* js/buch-nl/os8.js — Dutch for the widgets of js/buch-os8.js.
 * Loaded by the Dutch editions right after js/buch-os8.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('os8', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os8/*)
        // book nl-17 mathe8-nl:
        // titelbildos8
        'Titelbild: zwei sich schneidende Geraden, ein Kreiszylinder im Schrägbild, eine zentrische Streckung, ein Baumdiagramm und ein Kettenblatt':
            'Omslag: twee snijdende lijnen, een cilinder in scheve projectie, een vermenigvuldiging vanuit een punt, een kansboom en een kettingblad',
        // termwertos8 (Term = uitdrukking, Termwert = waarde; the sentences with "Für $x = …$" are rules below)
        'Termpaar': 'Paar uitdrukkingen', 'Einsetzen: $x$': 'Invullen: $x$',
        // flaecheos8 ('Term' as gy8, 'Darstellung' as gy7, 'Faktor $a$' as funktionen, 'Länge $b$' as gleichungen: modules this page does not load)
        'Term': 'Uitdrukking', 'Darstellung': 'Weergave', 'mit Zahlen': 'met getallen', 'mit x': 'met x',
        'Faktor $a$': 'Factor $a$', 'Länge $b$': 'Lengte $b$', 'Länge $c$': 'Lengte $c$',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b plus c)': 'Rechthoek met hoogte a, verdeeld in twee delen: a keer (b plus c)',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b minus c)': 'Rechthoek met hoogte a, verdeeld in twee delen: a keer (b min c)',
        // linearos8: richtingscoëfficiënt a and startgetal b (German m and n), as the Dutch books write y = ax + b
        'Steigung $m$': 'Richtingscoëfficiënt $a$', 'y-Achsenabschnitt $n$': 'Startgetal $b$',
        'Graph einer proportionalen Funktion mit Steigungsdreieck': 'Grafiek van een recht evenredige functie met hellingsdriehoek',
        'Graph einer linearen Funktion mit Steigungsdreieck': 'Grafiek van een lineaire functie met hellingsdriehoek',
        'Der Graph ist eine Gerade durch den Ursprung $(0 \\mid 0)$.': 'De grafiek is een rechte lijn door de oorsprong $(0, 0)$.',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os8/*)
        // book nl-17 mathe8-nl:
        // termwertos8
        ['In allen Zeilen derselbe Wert. Die Tabelle beweist es nicht, aber eine Umformung zeigt: Die Terme sind <b>gleichwertig</b>.',
            'In alle rijen dezelfde waarde. De tabel bewijst het niet, maar herleiden laat zien: de uitdrukkingen zijn <b>gelijkwaardig</b>.'],
        // flaecheos8 (the products are \times already: the rule of js/buch-nl/geometrie.js runs before the pieces)
        ['Ausmultiplizieren: ', 'Haakjes wegwerken: '], ['Ausklammern, von rechts nach links gelesen: $', 'Buiten haakjes halen, van rechts naar links gelezen: $'],
        ['Vom ganzen Rechteck $a \\times b$ wird der schraffierte Streifen $a \\times c$ abgezogen.', 'Van de hele rechthoek $a \\times b$ gaat de gearceerde strook $a \\times c$ af.'],
        ['Das ganze Rechteck ist so groß wie seine beiden Teile zusammen.', 'De hele rechthoek is even groot als zijn twee delen samen.'],
        [' Jeder Summand in der Klammer wird mit dem Faktor $a$ multipliziert.', ' Elke term tussen de haakjes wordt met de factor $a$ vermenigvuldigd.'],
        // linearos8
        ['Der Graph verläuft <b>waagerecht</b>.', 'De grafiek loopt <b>horizontaal</b>.'],
        ['Jede Stelle ist eine Nullstelle.', 'Elke $x$ is een nulpunt.'], ['Es gibt keine Nullstelle.', 'Er is geen nulpunt.'],
        ['Nullstelle (türkis): $0 = ', 'Nulpunt (turquoise): $0 = '], ['$, also $x_0 = ', '$, dus $x_0 = '],
        ['Schnittpunkt mit der y-Achse (weiß): $', 'Snijpunt met de y-as (wit): $'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-17 mathe8-nl:
        // termwertos8: "Für $x = -2$ ist $3(x + 2) = …$" / "und $…$." on the second line, the verdict and "Dass sie in 3 Zeilen übereinstimmen, reicht nicht."
        [/Für \$x = ([^$]+)\$ ist \$/g, 'Voor $x = $1$ is $'],
        [/(<p style="margin:4px 0 0">)und \$/g, '$1en $'],
        [/Für \$x = ([^$]+)\$ sind die Werte verschieden: Die Terme sind <b>nicht gleichwertig<\/b>\./g, 'Voor $x = $1$ zijn de waarden verschillend: de uitdrukkingen zijn <b>niet gelijkwaardig</b>.'],
        [/ Dass sie in (\d+) Zeilen? übereinstimmen, reicht nicht\./g, (m, n) => ' Dat ze in ' + n + (n === '1' ? ' rij' : ' rijen') + ' gelijk zijn, is niet genoeg.'],
        // flaecheos8: "Probe mit $x = 5$: $3 \times (5 + 2) = 21$ und $3 \times 5 + 6 = 21$."
        [/Probe mit \$x = ([^$]+)\$: (\$[^$]+\$) und (\$[^$]+\$)\./g, 'Controle met $x = $1$: $2 en $3.'],
        // flaecheos8: the products in its own picture ("3 · 5 = 15") with ×, as the page text (only this SVG)
        [/<svg[^>]*aria-label="Rechteck mit der Höhe a, aufgeteilt in zwei Teile[\s\S]*?<\/svg>/g, m => m.replace(/ · /g, ' × ')],
        // linearos8: the trend sentence and the label of the slope triangle "m = 2" (in its picture)
        [/Der Graph <b>steigt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach oben\./g, 'De grafiek <b>stijgt</b>: ga je 1 naar rechts, dan ga je $1 omhoog.'],
        [/Der Graph <b>fällt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach unten\./g, 'De grafiek <b>daalt</b>: ga je 1 naar rechts, dan ga je $1 omlaag.'],
        [/(^|>)m = ([-−]?\d+(?:,\d+)?)(?=<|$)/g, '$1a = $2'],
    ]
});
