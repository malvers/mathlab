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
        // lgsgrafos8 ('Nächster Schritt', 'Alle Schritte', 'Von vorn' as in gy6, gy7, gy8: modules this page does not load)
        'Gleichungssystem': 'Stelsel', 'Nächster Schritt': 'Volgende stap', 'Alle Schritte': 'Alle stappen', 'Von vorn': 'Opnieuw',
        'Zwei Geraden eines Gleichungssystems im Koordinatensystem': 'Twee lijnen van een stelsel in een assenstelsel',
        'Unendlich viele Lösungen.': 'Oneindig veel oplossingen.',
        'Keine Lösung: $L = \\{\\,\\}$': 'Geen oplossing: $V = \\{\\,\\}$',
        // tarifos8 (Handy = mobiel, the phone tariff; Grundgebühr = vast bedrag)
        'Handy': 'Mobiel', 'Strom': 'Stroom', 'Carsharing': 'Autodelen', 'Minuten': 'minuten', 'kWh im Jahr': 'kWh per jaar', 'Kilometer': 'kilometer',
        '€ pro Minute': '€ per minuut', '€ pro kWh': '€ per kWh', '€ pro km': '€ per km',
        'Tarif A: Grundgebühr': 'Tarief A: vast bedrag', 'Tarif B: Grundgebühr': 'Tarief B: vast bedrag',
        'Tarif A: € pro Minute': 'Tarief A: € per minuut', 'Tarif B: € pro Minute': 'Tarief B: € per minuut',
        'Tarif A: € pro kWh': 'Tarief A: € per kWh', 'Tarif B: € pro kWh': 'Tarief B: € per kWh',
        'Tarif A: € pro km': 'Tarief A: € per km', 'Tarif B: € pro km': 'Tarief B: € per km',
        'Kosten der Tarife A und B in Abhängigkeit vom Verbrauch': 'Kosten van de tarieven A en B als functie van het verbruik',
        // kreisflaecheos8 (u stays for the circumference, as in the pages)
        'Anzahl der Stücke $n$': 'Aantal stukken $n$',
        // rosetteos8
        'Hilfslinien ein/aus': 'Hulplijnen aan/uit', 'Zweiter Ring ein/aus': 'Tweede ring aan/uit', 'Anzahl der Blätter $n$': 'Aantal bladen $n$',
        'Bei 6 Blättern passt alles genau: Der Radius lässt sich sechsmal auf der Kreislinie abtragen. Jeder Bogen um einen der Punkte geht durch den Mittelpunkt und die beiden Nachbarpunkte. Die Blätter berühren sich gerade.':
            'Bij 6 bladen past alles precies: de straal kun je zes keer afzetten op de cirkel. Elke boog om een van de punten gaat door het middelpunt en de twee buurpunten. De bladen raken elkaar net.',
        // zylinderos8 (the letters A_G, A_M, O and u stay, said once on lb3-2; 'Schrägbild', 'Netz' as gy6/gy7, 'Oberfläche' as gy8,
        // 'Volumen' as gy5/gy8, 'Größe' as gy5, 'Holz' as os7, 'Stahl' as gy7: modules this page does not load)
        'Kreiszylinder': 'Cilinder', 'Hohlzylinder': 'Holle cilinder', 'Schrägbild': 'Scheve projectie', 'Netz': 'Uitslag',
        'Material': 'Materiaal', 'Holz': 'Hout', 'Aluminium': 'Aluminium', 'Stahl': 'Staal', 'Innenradius $r_i$': 'Binnenstraal $r_i$',
        'Mantel': 'Mantel', 'Größe': 'Grootheid', 'Formel und Wert': 'Formule en waarde',
        'Grundfläche (Kreisring)': 'Grondvlak (cirkelring)', 'Außenmantel': 'Buitenmantel', 'Innenmantel': 'Binnenmantel',
        'Oberfläche': 'Oppervlakte', 'Volumen': 'Inhoud', 'Grundfläche': 'Grondvlak',
        'Der Mantel ist ein Rechteck: so breit wie der Umfang des Grundkreises, so hoch wie der Zylinder.':
            'De mantel is een rechthoek: zo breed als de omtrek van de grondcirkel, zo hoog als de cilinder.',
        'Im Schrägbild wird der Grundkreis zur flachen Ellipse. Verdeckte Linien sind gestrichelt.':
            'In de scheve projectie wordt de grondcirkel een platte ellips. Onzichtbare lijnen zijn gestippeld.',
        // zaehlenos8 (Zählprinzip = vermenigvuldigingsregel as gy8; the persons are the letters A, B, C …)
        'Anordnungen': 'Volgordes', 'Zählprinzip': 'Vermenigvuldigingsregel', 'Art': 'Soort', 'Anzahl der Personen $n$': 'Aantal personen $n$',
        'Zahlenschloss': 'Cijferslot', 'Menü': 'Menu', 'Outfit': 'Outfit', 'Kombinationen': 'combinaties', 'Menüs': 'menu’s', 'Outfits': 'outfits',
        '1. Ring': '1e ring', '2. Ring': '2e ring', '3. Ring': '3e ring',
        'Vorspeise': 'Voorgerecht', 'Hauptgericht': 'Hoofdgerecht', 'Nachtisch': 'Nagerecht', 'T-Shirt': 'T-shirt', 'Hose': 'Broek', 'Schuhe': 'Schoenen',
        '1. Ring: Möglichkeiten': '1e ring: mogelijkheden', '2. Ring: Möglichkeiten': '2e ring: mogelijkheden', '3. Ring: Möglichkeiten': '3e ring: mogelijkheden',
        'Vorspeise: Möglichkeiten': 'Voorgerecht: mogelijkheden', 'Hauptgericht: Möglichkeiten': 'Hoofdgerecht: mogelijkheden', 'Nachtisch: Möglichkeiten': 'Nagerecht: mogelijkheden',
        'T-Shirt: Möglichkeiten': 'T-shirt: mogelijkheden', 'Hose: Möglichkeiten': 'Broek: mogelijkheden', 'Schuhe: Möglichkeiten': 'Schoenen: mogelijkheden',
        'Das sind zu viele, um sie alle aufzuschreiben. Bei 4 Personen sind es noch 24.': 'Dat zijn er te veel om ze allemaal op te schrijven. Bij 4 personen zijn het er nog 24.',
        // stromos8 (Abschlag = voorschot, Nachzahlung = bijbetalen, Guthaben = tegoed, Grundpreis = vastrecht, Arbeitspreis = leveringstarief)
        'Verbrauch im Jahr': 'Verbruik per jaar', 'Arbeitspreis in ct/kWh': 'Leveringstarief in ct/kWh', 'Grundpreis im Monat': 'Vastrecht per maand',
        'Abschlag im Monat': 'Voorschot per maand', 'Kosten': 'Kosten', 'gezahlt': 'betaald',
        'Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge': 'Staven: jaarkosten uit leveringstarief en vastrecht tegenover de betaalde voorschotten',
        'Arbeitspreis': 'Leveringstarief', 'Grundpreis': 'Vastrecht', 'Jahreskosten': 'Jaarkosten', 'Abschläge': 'Voorschotten',
        'Kosten und Abschläge sind genau gleich.': 'Kosten en voorschotten zijn precies gelijk.',
        // raumos8 ('Länge $a$' as gleichungen, 'Breite $b$' as gy7: modules this page does not load)
        'Länge $a$': 'Lengte $a$', 'Breite $b$': 'Breedte $b$', 'Raumhöhe $h$': 'Hoogte van de kamer $h$', 'Türen': 'Deuren', 'Fenster': 'Ramen',
        'Verschnitt beim Boden': 'Snijverlies bij de vloer',
        'Grundriss eines Zimmers und seine vier Wände nebeneinander, mit Türen und Fenstern': 'Plattegrond van een kamer en de vier muren naast elkaar, met deuren en ramen',
        'Bodenfläche': 'Vloeroppervlakte', 'Wandfläche': 'Muuroppervlakte', 'Farbe (2 Anstriche)': 'Verf (2 lagen)', 'Material zusammen': 'Materiaal samen',
        'Luftraum des Zimmers': 'Inhoud van de kamer',
        // fahrrados8 (Kettenblatt = kettingblad, Ritzel = tandwiel, Trittfrequenz = trapfrequentie, Übersetzung = overbrenging; u stays for the
        // circumference, as in the pages; 'Geschwindigkeit' as gy7)
        'Reifengröße': 'Bandenmaat', 'Kettenblatt vorn (Zähne)': 'Kettingblad voor (tanden)', 'Ritzel hinten (Zähne)': 'Tandwiel achter (tanden)',
        'Trittfrequenz (pro Minute)': 'Trapfrequentie (per minuut)', 'Übersetzung': 'Overbrenging', 'Radumfang': 'Omtrek van het wiel',
        'Weg pro Kurbelumdrehung': 'Afstand per trapomwenteling', 'Geschwindigkeit': 'Snelheid', 'Kurbelumdrehungen pro km': 'Trapomwentelingen per km',
        'Vereinfacht ist hier der Raddurchmesser die Zollangabe mal $2{,}54\\,\\text{cm}$. Großes Kettenblatt und kleines Ritzel: schnell, aber schwer zu treten.':
            'Vereenvoudigd is de middellijn van het wiel hier de maat in inch keer $2{,}54\\,\\text{cm}$. Groot kettingblad en klein tandwiel: snel, maar zwaar trappen.',
        // reifenos8
        'Reifen': 'Band', 'Reifenbreite': 'Bandbreedte', 'Raddurchmesser': 'Middellijn van het wiel', 'in Zoll': 'in inch', 'Umdrehungen pro km': 'Omwentelingen per km',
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
        // lgsgrafos8 (after the point rule of js/buch-nl.js the point is (0, n) already; the startgetal is b)
        ['<b>Schritt 1:</b> Beide Gleichungen nach $y$ umstellen: $y = ', '<b>Stap 1:</b> maak in beide vergelijkingen $y$ vrij: $y = '],
        ['$ und $y = ', '$ en $y = '],
        ['<b>Schritt 2:</b> Beide Geraden zeichnen: Start bei $(0, n)$, dann mit dem Steigungsdreieck weiter.',
            '<b>Stap 2:</b> teken beide lijnen: begin bij $(0, b)$ en ga verder met de hellingsdriehoek.'],
        ['<b>Schritt 3:</b> Schnittpunkt ablesen: $S(', '<b>Stap 3:</b> lees het snijpunt af: $S('],
        ['$. Probe: $', '$. Controle: $'], ['Genau eine Lösung: $', 'Precies één oplossing: $'],
        ['<b>Schritt 3:</b> Beide Gleichungen beschreiben <b>dieselbe Gerade</b>. Jeder Punkt auf ihr erfüllt beide Gleichungen.',
            '<b>Stap 3:</b> beide vergelijkingen beschrijven <b>dezelfde lijn</b>. Elk punt op die lijn voldoet aan beide vergelijkingen.'],
        ['<b>Schritt 3:</b> Gleiche Steigung, verschiedene y-Achsenabschnitte: Die Geraden sind <b>parallel</b> und schneiden sich nie.',
            '<b>Stap 3:</b> gelijke richtingscoëfficiënt, verschillende startgetallen: de lijnen zijn <b>evenwijdig</b> en snijden elkaar nooit.'],
        // tarifos8
        ['Tarif A: $y = ', 'Tarief A: $y = '], ['Tarif B: $y = ', 'Tarief B: $y = '],
        ['($x$ in Minuten, $y$ in €)', '($x$ in minuten, $y$ in €)'], ['($x$ in kWh im Jahr, $y$ in €)', '($x$ in kWh per jaar, $y$ in €)'],
        ['($x$ in Kilometer, $y$ in €)', '($x$ in kilometer, $y$ in €)'],
        ['Beide Tarife kosten gleich viel pro Einheit, die Geraden sind parallel. ', 'Beide tarieven kosten evenveel per eenheid, de lijnen zijn evenwijdig. '],
        ['Die Tarife sind gleich teuer.', 'De tarieven zijn even duur.'],
        ['Gleichsetzen: $', 'Gelijkstellen: $'], ['$ ergibt $x \\approx ', '$ geeft $x \\approx '],
        // kreisflaecheos8 (the products are \times already)
        ['\\,\\%$ von $r$), ', '\\,\\%$ van $r$), '],
        ['seine Länge ist der halbe Umfang $\\dfrac{u}{2} = \\pi \\times r$. Je mehr Stücke, desto genauer stimmt es:',
            'zijn lengte is de halve omtrek $\\dfrac{u}{2} = \\pi \\times r$. Hoe meer stukken, hoe beter het klopt:'],
        // rosetteos8
        ['Jedes Blatt besteht aus zwei Kreisbögen mit dem Radius $r$ vom Mittelpunkt zu einem Punkt auf der Kreislinie. Die Punkte teilen den Kreis in ',
            'Elk blad bestaat uit twee cirkelbogen met straal $r$ van het middelpunt naar een punt op de cirkel. De punten verdelen de cirkel in '],
        ['Weil jedes Blatt $60^\\circ$ breit ist, bleiben bei weniger als 6 Blättern Lücken.', 'Omdat elk blad $60^\\circ$ breed is, blijven er bij minder dan 6 bladen gaten over.'],
        ['Weil jedes Blatt $60^\\circ$ breit ist, überlappen sich die Blätter bei mehr als 6.', 'Omdat elk blad $60^\\circ$ breed is, overlappen de bladen elkaar bij meer dan 6.'],
        // zylinderos8: the mass row
        ['Masse (Holz, $', 'Massa (hout, $'], ['Masse (Aluminium, $', 'Massa (aluminium, $'], ['Masse (Stahl, $', 'Massa (staal, $'],
        // zaehlenos8
        ['Die Wahrscheinlichkeit, dass eine zufällige Sitzordnung genau die alphabetische ist: $', 'De kans dat een toevallige zitvolgorde precies de alfabetische is: $'],
        ['Vorspeise: ', 'Voorgerecht: '], ['Hauptgericht: ', 'Hoofdgerecht: '], ['Nachtisch: ', 'Nagerecht: '], ['T-Shirt: ', 'T-shirt: '], ['Hose: ', 'Broek: '], ['Schuhe: ', 'Schoenen: '],
        ['$ Kombinationen', '$ combinaties'], ['$ Menüs', '$ menu’s'], ['$ Outfits', '$ outfits'],
        ['Für jede Wahl im ersten Schritt gibt es alle Möglichkeiten des zweiten, für jede dieser Kombinationen alle des dritten: Die Anzahlen werden multipliziert.',
            'Bij elke keuze in de eerste stap horen alle mogelijkheden van de tweede, bij elk van die combinaties alle mogelijkheden van de derde: de aantallen worden vermenigvuldigd.'],
        [' Wer die Kombination rät, trifft beim ersten Versuch mit der Wahrscheinlichkeit $', ' Wie de combinatie raadt, heeft bij de eerste poging een kans van $'],
        // stromos8 (the amounts are "\text{€}\,126" already: the money rule below runs before the pieces)
        ['<b>Nachzahlung</b>: $', '<b>Bijbetalen</b>: $'], ['$. Die Abschläge waren zu niedrig.', '$. De voorschotten waren te laag.'],
        ['<b>Guthaben</b>: $', '<b>Tegoed</b>: $'], ['$ werden zurückgezahlt.', '$ krijg je terug.'],
        [' Ein passender neuer Abschlag wäre etwa $', ' Een passend nieuw voorschot is ongeveer $'], ['$ im Monat.', '$ per maand.'],
        // reifenos8
        ['Aufschrift auf dem Reifen: ', 'Opschrift op de band: '], [' (Breite in mm, dann Felgendurchmesser in mm)', ' (breedte in mm, dan middellijn van de velg in mm)'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // money in the Dutch way for a value that is nothing but an amount (slider values, cells: "30 €" → "€ 30", no-break
        // space), the amount as in js/buch-nl/finanz.js; only the whole string, so sentences keep their own rules and the
        // pieces of js/buch-nl/stochastik.js ("€ 1" with a plain space) on the pages that load both still match
        [/^([-−]?(?:\d{1,3}(?:[.\u202f\u00a0 ]\d{3})+|\d+)(?:,\d+)?)[ \u00a0]€$/, '€\u00a0$1'],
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
        // lgsgrafos8, tarifos8: the example buttons "Beispiel 1"
        [/(^|>)Beispiel (\d+)(?=<|$)/g, '$1Voorbeeld $2'],
        // tarifos8: the money after the formula ("$12{,}50\,\text{€}$" → "$\text{€}\,12{,}50$") and the verdicts
        [/\$\. Dann kosten beide etwa \$([^$]*)\\,\\text\{€\}\$\./g, '$. Dan kosten ze allebei ongeveer $\\text{€}\\,$1$.'],
        [/Die Geraden schneiden sich nicht bei positivem Verbrauch: Tarif ([AB]) ist immer günstiger\./g, 'De lijnen snijden elkaar niet bij een positief verbruik: tarief $1 is altijd voordeliger.'],
        [/Tarif ([AB]) ist immer günstiger\./g, 'Tarief $1 is altijd voordeliger.'],
        [/Bis etwa ([\d.,]+) (min|kWh|km) ist Tarif ([AB]) günstiger, darüber Tarif ([AB])\./g, 'Tot ongeveer $1 $2 is tarief $3 voordeliger, daarboven tarief $4.'],
        // kreisflaecheos8: the picture's label "u : 2 = π · r" and the sentences with the number of pieces
        [/>u : 2 = π · r</g, '>u : 2 = π × r<'],
        [/Ein Kreis in (\d+) Stücke geschnitten und die Stücke abwechselnd nebeneinandergelegt/g, 'Een cirkel in $1 stukken gesneden en de stukken om en om naast elkaar gelegd'],
        [/Die (\d+) Stücke bilden fast ein Rechteck\. Seine Höhe ist fast der Radius \$r\$ \(hier \$/g, 'De $1 stukken vormen bijna een rechthoek. Zijn hoogte is bijna de straal $r$ (hier $'],
        // rosetteos8
        [/Rosette mit (\d+) Blättern, mit dem Zirkel konstruiert/g, 'Rozet met $1 bladen, met de passer geconstrueerd'],
        [/ gleiche Teile von je \$([\d{},]+)\^\\circ\$\. /g, (m, d) => ' gelijke delen van elk $' + d + '^\\circ$. '],
        // zylinderos8: the picture's label
        [/(Hohlzylinder|Kreiszylinder) mit dem Radius ([\d,]+) cm und der Höhe ([\d,]+) cm/g,
            (m, k, r, h) => (k === 'Hohlzylinder' ? 'Holle cilinder' : 'Cilinder') + ' met straal ' + r + ' cm en hoogte ' + h + ' cm'],
        // zaehlenos8: "3 Personen auf 3 Plätzen: …" and the rings of the lock in the summary line "1. Ring: 10 · 2. Ring: 10 · …"
        [/(\d+) Personen auf (\d+) Plätzen: Für den ersten Platz gibt es (\d+) Möglichkeiten, für den zweiten noch (\d+), und so weiter bis zum letzten Platz\./g,
            '$1 personen op $2 plaatsen: voor de eerste plaats zijn er $3 mogelijkheden, voor de tweede nog $4, enzovoort tot de laatste plaats.'],
        [/([123])\. Ring: /g, '$1e ring: '],
        // stromos8, raumos8: money in the formulas the Dutch way, the sign in front ("126{,}00\,\text{€}" → "\text{€}\,126{,}00")
        [/(\d+(?:(?:\.|\\,)\d{3})*(?:\{,\}\d+)?)\\,\\text\{€\}/g, '\\text{€}\\,$1'],
        // raumos8: the unrolled walls, the waste, the packs and tins, the note with the prices (the finanz rule wrote "€ 21,90" already)
        [/Wände abgewickelt: ([\d,]+) m lang, ([\d,]+) m hoch/g, 'Muren uitgeklapt: $1 m lang, $2 m hoog'],
        [/mit (\d+)[ \u00a0]?% Verschnitt/g, 'met $1 % snijverlies'],
        [/ → (\d+) Pakete zu \$/g, (m, n) => ' → ' + n + (n === '1' ? ' pak' : ' pakken') + ' van $'],
        [/\\,\\ell\$ → (\d+) Eimer zu 5 ℓ/g, (m, n) => '\\,\\ell$ → ' + n + (n === '1' ? ' emmer' : ' emmers') + ' van 5 ℓ'],
        [/Annahmen: Laminat im Paket zu ([\d,]+) m² für (?:€ )?21,90(?: €)?, Tür 1,8 m², Fenster 1,56 m², 1 ℓ Farbe reicht für 7 m², Eimer zu 5 ℓ für (?:€ )?24,95(?: €)?\. Pakete und Eimer gibt es nur ganz: Es wird aufgerundet\./g,
            'Aannames: laminaat in pakken van $1 m² voor € 21,90, deur 1,8 m², raam 1,56 m², 1 ℓ verf is genoeg voor 7 m², emmer van 5 ℓ voor € 24,95. Pakken en emmers zijn er alleen heel: er wordt naar boven afgerond.'],
        // fahrrados8: the chain drive and the labels in its picture
        [/Kettenantrieb: Kettenblatt mit (\d+) Zähnen, Ritzel mit (\d+) Zähnen und das Hinterrad/g, 'Kettingaandrijving: kettingblad met $1 tanden, tandwiel met $2 tanden en het achterwiel'],
        [/>Kettenblatt (\d+)</g, '>Kettingblad $1<'], [/>Ritzel (\d+)</g, '>Tandwiel $1<'],
        // reifenos8: the wheel in the picture and the remark on the inch size (before the inch buttons below)
        [/Laufrad mit Felge (\d+) mm und Reifen (\d+) mm breit/g, 'Wiel met een velg van $1 mm en een band van $2 mm breed'],
        [/Die Zollangabe ist eher ein Name: Ein „(\d+)-Zoll-Rad“ hat hier \$([\d{},]+)\$ Zoll\. Genauer ist die Millimeterangabe\./g,
            'De maat in inch is eerder een naam: een „$1-inchwiel” heeft hier $$$2$ inch. De maat in millimeter is nauwkeuriger.'],
        // fahrrados8, reifenos8: "28 Zoll" on the buttons
        [/(\d+) Zoll\b/g, '$1 inch'],
    ]
});
