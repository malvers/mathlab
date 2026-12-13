/* js/buch-nl/os5.js — Dutch for the widgets of js/buch-os5.js.
 * Loaded by the Dutch editions right after js/buch-os5.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('os5', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os5/*)
        // the helpers askRow, buttons, stepper (the same Dutch as gy5 bruch5 and the other modules)
        'Zähler': 'Teller', 'Nenner': 'Noemer', 'Ganzes': 'Geheel', 'Zahl': 'Getal',
        // the written algorithms (onder elkaar rekenen): the error lines of the helpers buildAdd … buildDiv
        'Bitte höchstens drei Stellen nach dem Komma.': 'Hoogstens drie cijfers achter de komma.',
        'Bitte Zahlen mit höchstens neun Stellen vor dem Komma.': 'Getallen met hoogstens negen cijfers vóór de komma.',
        'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer. Gerechnet wird von rechts nach links.':
            'Schrijf de getallen netjes onder elkaar: eenheden onder eenheden. Je rekent van rechts naar links.',
        'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer, Komma unter Komma. Fehlende Stellen hinter dem Komma füllst du mit Nullen auf. Gerechnet wird von rechts nach links.':
            'Schrijf de getallen netjes onder elkaar: eenheden onder eenheden, komma onder komma. Lege plaatsen achter de komma vul je aan met nullen. Je rekent van rechts naar links.',
        'Die zweite Zahl ist größer als die erste. In den natürlichen Zahlen geht diese Subtraktion nicht.':
            'Het tweede getal is groter dan het eerste. Met natuurlijke getallen kan deze aftrekking niet.',
        'Schreibe die Zahlen stellengerecht untereinander. Gerechnet wird von rechts nach links, beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?':
            'Schrijf de getallen netjes onder elkaar. Je rekent van rechts naar links; bij het aanvullen vraag je: hoeveel moet er nog bij het onderste getal om het bovenste te krijgen?',
        'Schreibe die Zahlen stellengerecht untereinander, Komma unter Komma. Gerechnet wird von rechts nach links, beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?':
            'Schrijf de getallen netjes onder elkaar, komma onder komma. Je rekent van rechts naar links; bij het aanvullen vraag je: hoeveel moet er nog bij het onderste getal om het bovenste te krijgen?',
        'Schreibe die Zahlen stellengerecht untereinander. Gerechnet wird von rechts nach links, beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.':
            'Schrijf de getallen netjes onder elkaar. Je rekent van rechts naar links; bij het inwisselen ruil je 1 van de volgende plaats in voor 10.',
        'Schreibe die Zahlen stellengerecht untereinander, Komma unter Komma. Gerechnet wird von rechts nach links, beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.':
            'Schrijf de getallen netjes onder elkaar, komma onder komma. Je rekent van rechts naar links; bij het inwisselen ruil je 1 van de volgende plaats in voor 10.',
        'Der zweite Faktor muss hier eine natürliche Zahl sein. Tausche die Faktoren, wenn nötig.':
            'De tweede factor moet hier een natuurlijk getal zijn. Verwissel de factoren als dat nodig is.',
        'Bitte höchstens sieben Ziffern im ersten und drei im zweiten Faktor.': 'Hoogstens zeven cijfers in de eerste en drie in de tweede factor.',
        'Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal.':
            'Schrijf de som naast elkaar. Je vermenigvuldigt de eerste factor na elkaar met elk cijfer van de tweede factor.',
        'Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal, zuerst ohne auf das Komma zu achten.':
            'Schrijf de som naast elkaar. Je vermenigvuldigt de eerste factor na elkaar met elk cijfer van de tweede factor, eerst zonder op de komma te letten.',
        'Hier teilst du durch eine einstellige Zahl von 1 bis 9.': 'Hier deel je door een getal van één cijfer, van 1 tot en met 9.',
        'Bitte höchstens acht Ziffern.': 'Hoogstens acht cijfers.',
        // the steps of the order of operations (helper of vorrangos5)
        'die letzte Rechnung': 'de laatste bewerking', 'Ergebnis': 'Uitkomst', 'Durch 0 kann man nicht teilen.': 'Door 0 kun je niet delen.',
        // the multiplication sign alone (the operator between the two inputs of schriftlichos5)
        '·': '×',
        // book nl-14 mathe5-nl:
        // titelbildos5
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            'Omslag: een kubus in scheve projectie en zijn uitslag, een cirkel met twee gekleurde derde delen, een gespiegelde vlinder, Babylonische getallen in spijkerschrift en een getallenlijn',
        // zahlenstrahlos5: getallenlijn, voorganger / opvolger
        'Erkunden': 'Verkennen', 'Ablesen': 'Aflezen', 'Modus': 'Modus', 'Einteilung': 'Verdeling',
        'Welche Zahl ist markiert?': 'Welk getal is aangegeven?', 'Neue Aufgabe': 'Nieuwe opgave',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            'Tel de streepjes vanaf het linkergetal. Hoe groot is een stap van streepje naar streepje?',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            'Sleep het punt over de getallenlijn. Hoe verder naar rechts, hoe groter het getal.',
        // schriftlichos5: onder elkaar rekenen, onthouden; the two ways of subtracting: aanvullen ("van 6 tot 13 is 7")
        // and inwisselen (1 tiental → 10 eenheden, "lenen")
        'Addieren': 'Optellen', 'Subtrahieren': 'Aftrekken', 'Multiplizieren': 'Vermenigvuldigen', 'Dividieren': 'Delen',
        'Rechenart': 'Bewerking', 'Ergänzen': 'Aanvullen', 'Entbündeln': 'Inwisselen', 'Verfahren': 'Methode',
        'erste Zahl': 'eerste getal', 'zweite Zahl': 'tweede getal',
        'Nächster Schritt': 'Volgende stap', 'Alles zeigen': 'Alles tonen', 'Von vorn': 'Opnieuw',
        'Bitte zwei Zahlen eingeben, zum Beispiel 4738 und 1296.': 'Typ twee getallen, bijvoorbeeld 4738 en 1296.',
        // vorrangos5: uitdrukking, volgorde van de bewerkingen
        'Eigener Term': 'Eigen uitdrukking', 'Alle Schritte': 'Alle stappen',
        'Erlaubt sind natürliche Zahlen, + − · : und Klammern. Für · darfst du auch * tippen, für : auch /.':
            'Je mag natuurlijke getallen, + − × : en haakjes gebruiken. Voor × mag je ook * typen, voor : ook /.',
        'Das ist kein vollständiger Term. Prüfe Zahlen, Rechenzeichen und Klammern.':
            'Dat is geen volledige uitdrukking. Controleer de getallen, de bewerkingstekens en de haakjes.',
        'Unterstrichen ist, was als Nächstes gerechnet wird.': 'Onderstreept is wat je als volgende uitrekent.',
        // zehnerpotenzos5: machten van tien, exponent
        'Zehnerpotenzen': 'Machten van tien', 'Nullen abtrennen': 'Nullen afsplitsen', 'Ansicht': 'Weergave', 'Hochzahl': 'Exponent',
        'Die Zahl hat keine Endnull. Hier kann man keine Zehnerpotenz abtrennen.':
            'Het getal eindigt niet op een nul. Hier kun je geen macht van tien afsplitsen.',
        'Vor dem Malpunkt steht keine Endnull mehr: Das ist die kürzeste Schreibweise.':
            'Vóór het keerteken staat geen nul meer aan het eind: dit is de kortste schrijfwijze.',
        'So zeigt ein Taschenrechner mit 10 Stellen die Zahl:': 'Zo laat een rekenmachine met 10 cijfers het getal zien:',
        'Anzeige des Taschenrechners': 'Scherm van de rekenmachine', 'Die Zahl passt in die Anzeige.': 'Het getal past op het scherm.',
        // quadratos5: kwadraat, wortel
        'Quadrieren': 'Kwadrateren', 'Wurzel ziehen': 'Worteltrekken', 'Richtung': 'Richting', 'Seitenlänge n': 'Zijde n',
        'Anzahl Plättchen': 'Aantal tegeltjes', 'Bitte eine Zahl von 1 bis 440 eingeben.': 'Typ een getal van 1 tot en met 440.',
        // probierenos5: vergelijking, ongelijkheid, invullen
        'Aufgabe': 'Som', 'Einsetzen': 'Invullen', 'Alle Zahlen prüfen': 'Alle getallen controleren',
        'Zahlenstrahl mit den eingesetzten Zahlen': 'Getallenlijn met de ingevulde getallen',
        'stimmt!': 'klopt!', 'Nimm eine größere Zahl.': 'Neem een groter getal.', 'Nimm eine kleinere Zahl.': 'Neem een kleiner getal.',
        'erfüllt die Ungleichung.': 'voldoet aan de ongelijkheid.', 'erfüllt sie nicht.': 'voldoet er niet aan.',
        // teilbarkeitos5: deelbaarheidsregels, cijfersom
        'Zufallszahl': 'Toevalsgetal', 'Alle Teiler': 'Alle delers',
        'Die 1 hat nur einen Teiler. Sie ist keine Primzahl.': '1 heeft maar één deler. Het is geen priemgetal.',
        // bruchteilos5
        'Das Ganze lässt sich nur in gleich große Gruppen teilen, wenn es ein Vielfaches des Nenners ist. Darum springt es in Schritten.':
            'Het geheel kun je alleen in even grote groepjes verdelen als het een veelvoud van de noemer is. Daarom springt het met stappen.',
        'Alle Gruppen: Das ist das Ganze.': 'Alle groepjes: dat is het geheel.', 'Genau die Hälfte.': 'Precies de helft.',
        // halbesos5
        'Zwei Bruchstreifen untereinander, mit der Marke für ein Halbes': 'Twee breukstroken onder elkaar, met het streepje voor een half',
        'Die gefärbten Längen sind genau gleich: zwei Namen für dieselbe Zahl.': 'De gekleurde stukken zijn precies even lang: twee namen voor hetzelfde getal.',
        'Hier hilft das Bild: Der längere gefärbte Streifen gehört zum größeren Bruch. Genau nachrechnen kannst du das in Klasse 6, wenn du Brüche erweiterst.':
            'Hier helpt de afbeelding: de langere gekleurde strook hoort bij de grotere breuk. Precies narekenen kun je dat in klas 6, als je breuken gelijknamig maakt.',
        // rundenos5
        'auf Ganze': 'op gehelen', 'auf Zehntel': 'op tienden', 'auf Hundertstel': 'op honderdsten', 'Runden': 'Afronden', 'Neue Zahl': 'Nieuw getal',
        'Der Zahlenstrahl zeigt nur den Ausschnitt zwischen den beiden möglichen Ergebnissen, wie unter einer Lupe. Zieh den Punkt.':
            'De getallenlijn toont alleen het stuk tussen de twee mogelijke uitkomsten, als onder een vergrootglas. Sleep het punt.',
        // wuerfelnetzos5: uitslag van de kubus
        'Zufälliges Netz': 'Willekeurige uitslag', 'Alles löschen': 'Alles wissen',
        'Tippe Quadrate an, um sie hinzuzufügen oder wegzunehmen. Sechs zusammenhängende Quadrate werden sofort geprüft.':
            'Tik op vierkanten om ze toe te voegen of weg te halen. Zes aan elkaar vastzittende vierkanten worden meteen gecontroleerd.',
        'Ein Würfel hat 6 Flächen, also besteht jedes Würfelnetz aus 6 Quadraten.': 'Een kubus heeft 6 zijvlakken, dus elke uitslag van een kubus bestaat uit 6 vierkanten.',
        'Die Quadrate hängen nicht alle zusammen.': 'De vierkanten zitten niet allemaal aan elkaar vast.',
        'Jedes Quadrat muss mit einer ganzen Kante an ein anderes stoßen.': 'Elk vierkant moet met een hele zijde tegen een ander vierkant liggen.',
        'Kein Würfelnetz.': 'Geen uitslag van een kubus.',
        'Beim Falten würden die rot markierten Quadrate aufeinanderliegen, und eine Fläche des Würfels bliebe offen.':
            'Bij het vouwen zouden de rode vierkanten op elkaar komen te liggen en bleef er een zijvlak van de kubus open.',
        'Ein Würfelnetz!': 'Een uitslag van een kubus!',
        'Die Zahlen zeigen, wie ein Spielwürfel beschriftet wäre: Gegenüberliegende Flächen haben dieselbe Farbe und ergeben zusammen 7.':
            'De getallen laten zien hoe een dobbelsteen genummerd zou zijn: tegenover elkaar liggende vlakken hebben dezelfde kleur en zijn samen 7.',
        // bandos5: randpatroon, motief, congruente figuren
        'Fahne': 'Vlag', 'Schlüssel': 'Sleutel', 'Blume': 'Bloem', 'Motiv': 'Motief', 'Bewegung': 'Beweging',
        'Verschieben': 'Verschuiven', 'Spiegeln, senkrechte Achsen': 'Spiegelen, verticale assen', 'Spiegeln, waagerechte Achse': 'Spiegelen, horizontale as',
        'Verschiebungspfeil': 'Verschuivingspijl',
        'Alle Motive sind deckungsgleich: gleiche Form, gleiche Größe.': 'Alle motieven zijn congruent: dezelfde vorm, dezelfde grootte.',
        // zahlzeichenos5: kerfstok, turven, spijkerschrift
        'Kerbholz und Strichliste': 'Kerfstok en turflijst', 'Babylonische Keilschrift': 'Babylonisch spijkerschrift', 'Zahlzeichen': 'Getalteken',
        'Auf 0': 'Op 0', 'eins weniger': 'één minder', 'eins mehr': 'één meer',
        'Auf dem Kerbholz ist jede fünfte Kerbe länger. So muss man nicht jede einzelne Kerbe zählen, sondern nur die Bündel.':
            'Op de kerfstok is elke vijfde kerf langer. Zo hoef je niet elke kerf apart te tellen, maar alleen de bundeltjes.',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os5/*)
        // askRow: "✓ richtig" (the shared phrase of js/buch-nl.js), "✗ noch nicht"
        [' noch nicht', ' nog niet'],
        // the written algorithms: the steps (the places in bold and the sentences with numbers are rules below);
        // "Schreibe 2 und übertrage 1 in die nächste Spalte." → "Schrijf 2 op en onthoud 1 voor de volgende kolom."
        [' (Übertrag)', ' (onthouden)'], [' (gemerkt)', ' (onthouden)'], ['. Schreibe ', '. Schrijf '], [' und übertrage ', ' op en onthoud '],
        [' in die nächste Spalte.', ' voor de volgende kolom.'], [' Übertrag 1 in die nächste Spalte.', ' Onthoud 1 voor de volgende kolom.'],
        [' ist kleiner als ', ' is kleiner dan '], ['. Entbündle: ', '. Wissel in: '], [', dann ', ', dan '],
        [' Eine Null ganz vorn schreibt man nicht.', ' Een nul helemaal vooraan schrijf je niet op.'],
        [', merke ', ', onthoud '], ['. Das ist die letzte Ziffer: Schreibe ', '. Dat is het laatste cijfer: schrijf '], [' ganz hin.', ' helemaal op.'],
        ['Addiere die Teilprodukte stellengerecht, so wie sie stehen. Das ergibt ', 'Tel de deelproducten op, precies zoals ze onder elkaar staan. Dat geeft '],
        [' Hinten hängst du Nullen an, das ändert den Wert nicht.', ' Achteraan zet je er nullen bij, dat verandert de waarde niet.'],
        [', denn ', ', want '], ['Es bleibt nichts übrig.', 'Er blijft niets over.'], ['Es bleibt ', 'Er blijft over: '],
        [' Hier kommt das Komma: Setze es auch im Ergebnis.', ' Hier komt de komma: zet hem ook in de uitkomst.'],
        [' Rest ', ' rest '], ['Überschlag: ', 'Schatting: '], ['. Probe: ', '. Controle: '], ['Probe: ', 'Controle: '],
        ['Die Division geht nicht auf. ', 'De deling komt niet uit. '],
        // vorrangos5 (helper): the reason of every step
        ['Klammer zuerst', 'eerst haakjes'], [', darin ', ', daarbinnen '], ['Punkt vor Strich', 'keer en gedeeld door vóór plus en min'],
        ['von links nach rechts', 'van links naar rechts'],
        [' geht in den natürlichen Zahlen nicht.', ' kan niet met natuurlijke getallen.'],
        [' geht nicht ohne Rest auf. Wähle andere Zahlen.', ' komt niet uit zonder rest. Kies andere getallen.'],
        // book nl-14 mathe5-nl:
        // zahlenstrahlos5
        ['Ein Schritt von Strich zu Strich ist ', 'Een stap van streepje naar streepje is '],
        ['Vorgänger ', 'Voorganger '], [', Nachfolger ', ', opvolger '],
        // zehnerpotenzos5
        ['Alle Schreibweisen: ', 'Alle schrijfwijzen: '],
        ['Die Zahl ist zu lang. Der Rechner zeigt ', 'Het getal is te lang. De rekenmachine toont '],
        // quadratos5, probierenos5
        ['Umgekehrt: ', 'Omgekeerd: '], ['ist zu klein', 'is te klein'], ['ist zu groß', 'is te groot'],
        ['Einsetzen: ', 'Invullen: '], ['Lösung: ', 'Oplossing: '], ['. Mit der Umkehraufgabe geht es direkt: ', '. Met de omgekeerde bewerking gaat het meteen: '],
        ['Alle Lösungen: ', 'Alle oplossingen: '], [', … und jede größere Zahl.', ', … en elk groter getal.'],
        ['Bisher gefundene Lösungen: ', 'Tot nu toe gevonden oplossingen: '], ['Noch keine Lösung gefunden.', 'Nog geen oplossing gevonden.'],
        [' Eine Ungleichung hat oft viele Lösungen.', ' Een ongelijkheid heeft vaak veel oplossingen.'],
        // teilbarkeitos5 (the sentences with numbers are rules below)
        ['Quersumme ', 'Cijfersom '],
        ['Durch 2 und durch 3 teilbar.', 'Deelbaar door 2 en door 3.'], ['Durch 2, aber nicht durch 3 teilbar.', 'Deelbaar door 2, maar niet door 3.'],
        ['Durch 3, aber nicht durch 2 teilbar.', 'Deelbaar door 3, maar niet door 2.'], ['Weder durch 2 noch durch 3 teilbar.', 'Niet deelbaar door 2 en niet door 3.'],
        [' ist keine Primzahl.', ' is geen priemgetal.'],
        // bruchteilos5
        ['1. Teile das Ganze in ', '1. Verdeel het geheel in '], [' gleich große Gruppen: ', ' even grote groepjes: '],
        // halbesos5: the comparison with 1 and with one half
        ['<b>Vergleich mit 1:</b>', '<b>Vergelijken met 1:</b>'], ['<b>Vergleich mit einem Halben:</b>', '<b>Vergelijken met een half:</b>'],
        [' ist weniger als ein Ganzes', ' is minder dan een geheel'], [' ist mehr als ein Ganzes', ' is meer dan een geheel'], [' ist genau ein Ganzes', ' is precies een geheel'],
        [' ist weniger als ein Halbes', ' is minder dan een half'], [' ist mehr als ein Halbes', ' is meer dan een half'], [' ist genau ein Halbes', ' is precies een half'],
        // wuerfelnetzos5
        ['Wähle 6 Quadrate aus', 'Kies 6 vierkanten'],
        // bandos5 (phrases: a word that starts with <b> is never looked up in innerHTML)
        ['<b>Verschiebung:</b> Jedes Motiv entsteht aus dem vorigen durch dieselbe Verschiebung nach rechts, um eine Kästchenbreite. Alle Motive zeigen in dieselbe Richtung.',
            '<b>Verschuiving:</b> elk motief ontstaat uit het vorige door dezelfde verschuiving naar rechts, over de breedte van één hokje. Alle motieven wijzen dezelfde kant op.'],
        ['<b>Spiegelung an senkrechten Achsen:</b> Jedes Motiv ist das Spiegelbild seines Nachbarn. Die grünen Linien sind die Spiegelachsen. Jedes zweite Motiv ist umgeklappt.',
            '<b>Spiegeling in verticale assen:</b> elk motief is het spiegelbeeld van zijn buurman. De groene lijnen zijn de spiegelassen. Om het andere motief is omgeklapt.'],
        ['<b>Spiegelung an einer waagerechten Achse:</b> Die untere Reihe ist das Spiegelbild der oberen. Oben und unten ist vertauscht, links und rechts nicht.',
            '<b>Spiegeling in een horizontale as:</b> de onderste rij is het spiegelbeeld van de bovenste. Boven en onder zijn verwisseld, links en rechts niet.'],
        // zahlzeichenos5
        ['Ein senkrechter Keil zählt 1, ein Winkelhaken 10. Jede Stelle nach links ist 60-mal so viel wert.',
            'Een staande spijker telt 1, een winkelhaak 10. Elke plaats naar links is 60 keer zoveel waard.'],
        [' Eine leere Stelle hatte lange kein eigenes Zeichen: Man sah nur eine Lücke.', ' Een lege plaats had lang geen eigen teken: je zag alleen een gat.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // the steppers of the helper stepper(): "Zähler kleiner", "Nenner A größer"
        [/^(Zähler|Nenner|Ganzes)( [AB])? (kleiner|größer)$/, (m, w, ab, d) => ({ 'Zähler': 'Teller', 'Nenner': 'Noemer', 'Ganzes': 'Geheel' })[w] + (ab || '') +
            (d === 'kleiner' ? ' kleiner' : ' groter')],
        // the written algorithms: the place in bold before every step (Eenheden, Tientallen … as the plaatswaardetabel of gy5),
        // "1 Zehner → 10 Einer" when a place is broken up (1 tiental → 10 eenheden)
        ...(() => {
            const P = { 'Tausendstel': ['duizendste', 'duizendsten'], 'Hundertstel': ['honderdste', 'honderdsten'], 'Zehntel': ['tiende', 'tienden'],
                'Einer': ['eenheid', 'eenheden'], 'Zehner': ['tiental', 'tientallen'], 'Hunderter': ['honderdtal', 'honderdtallen'], 'Tausender': ['duizendtal', 'duizendtallen'],
                'Zehntausender': ['tienduizendtal', 'tienduizendtallen'], 'Hunderttausender': ['honderdduizendtal', 'honderdduizendtallen'],
                'Million': ['miljoen', 'miljoenen'], 'Millionen': ['miljoen', 'miljoenen'],
                'Zehnmillionen': ['tienmiljoental', 'tienmiljoentallen'], 'Hundertmillionen': ['honderdmiljoental', 'honderdmiljoentallen'],
                'Milliarden': ['miljard', 'miljarden'] };
            const ALT = Object.keys(P).sort((a, b) => b.length - a.length).join('|');
            const cap = s => s[0].toUpperCase() + s.slice(1);
            return [
                [new RegExp('<b>(' + ALT + '):</b>', 'g'), (m, k) => '<b>' + cap(P[k][1]) + ':</b>'],
                [new RegExp('1 (' + ALT + ') → 10 (' + ALT + ')', 'g'), (m, a, b) => '1 ' + P[a][0] + ' → 10 ' + P[b][1]],
            ];
        })(),
        [/Der letzte Übertrag (\d) kommt vorn ins Ergebnis\./, 'Het laatste onthouden cijfer, $1, komt vooraan in de uitkomst.'],
        // aanvullen: "van 6 tot 13 is 7"
        [/(<\/b> )?Von (\d+) bis (\d+) sind (\d+)\./g, (m, b, x, y, r) => (b ? b + 'van ' : 'Van ') + x + ' tot ' + y + ' is ' + r + '.'],
        [/\. Die letzte Ziffer steht genau unter der (\d) des zweiten Faktors\./, '. Het laatste cijfer staat precies onder de $1 van de tweede factor.'],
        [/Der erste Faktor hat (\d+) Stellen? nach dem Komma, also auch das Ergebnis: /, (m, n) => 'De eerste factor heeft ' + n + (n === '1' ? ' cijfer' : ' cijfers') +
            ' achter de komma, de uitkomst dus ook: '],
        [/Teile von links nach rechts\. Frage bei jeder Stelle: Wie oft passt die (\d) hinein\?/, 'Deel van links naar rechts. Vraag bij elke plaats: hoe vaak past de $1 erin?'],
        [/Hole die (\d) herunter: (\d+)\. /, 'Haal de $1 naar beneden: $2. '],
        [/In die (\d) passt die (\d) nicht, nimm die ersten (\d+) Ziffern: (\d+)\. /, 'In de $1 past de $2 niet, neem de eerste $3 cijfers: $4. '],
        [/Nach (\d+) Stellen hinter dem Komma wird abgebrochen\./, 'Na $1 cijfers achter de komma stop je.'],
        // the Dutch number words of the powers of ten (helper TEN of zehnerpotenzos5)
        [/Die Hochzahl (\d+) sagt: \d+ Faktor(?:en)? 10, also (?:eine Null|\d+ Nullen)\. Das ist <b>([^<]+)<\/b>\./, (m, n, w) => 'De exponent ' + n + ' zegt: ' +
            (n === '1' ? '1 factor 10, dus één nul' : n + ' factoren 10, dus ' + n + ' nullen') + '. Dat is <b>' + ({ 'eins': 'een', 'zehn': 'tien', 'hundert': 'honderd',
                'tausend': 'duizend', 'zehntausend': 'tienduizend', 'hunderttausend': 'honderdduizend', 'eine Million': 'een miljoen', 'zehn Millionen': 'tien miljoen',
                'hundert Millionen': 'honderd miljoen', 'eine Milliarde': 'een miljard', 'zehn Milliarden': 'tien miljard', 'hundert Milliarden': 'honderd miljard',
                'eine Billion': 'een biljoen' }[w] || w) + '</b>.'],
        // the names of the parts (helper NTH of halbesos5: helften, derden, vierden … twaalfden)
        ...(() => {
            const N = { 'Ganze': ['geheel', 'gehelen'], 'Halbe': ['helft', 'helften'], 'Drittel': ['derde', 'derden'], 'Viertel': ['vierde', 'vierden'],
                'Fünftel': ['vijfde', 'vijfden'], 'Sechstel': ['zesde', 'zesden'], 'Siebtel': ['zevende', 'zevenden'], 'Achtel': ['achtste', 'achtsten'],
                'Neuntel': ['negende', 'negenden'], 'Zehntel': ['tiende', 'tienden'], 'Elftel': ['elfde', 'elfden'], 'Zwölftel': ['twaalfde', 'twaalfden'] };
            const n = (k, w) => N[w] ? N[w][k === '1' ? 0 : 1] : w;
            return [
                [/<b>Gleicher Nenner:<\/b> Beide Male sind es (\S+), also gleich große Stücke\. Es kommt nur darauf an, wie viele: /, (m, w) =>
                    '<b>Gelijke noemer:</b> het zijn allebei ' + n('2', w) + ', dus even grote stukken. Het gaat er alleen om hoeveel: '],
                [/<b>Gleicher Zähler:<\/b> Beide Male sind es (\d+) (?:Stück|Stücke)\. (\S+) sind größer als (\S+): Je größer der Nenner, desto kleiner die Stücke\./, (m, k, a, b) =>
                    '<b>Gelijke teller:</b> het zijn allebei ' + k + (k === '1' ? ' stuk' : ' stukken') + '. ' + n('2', a)[0].toUpperCase() + n('2', a).slice(1) + ' zijn groter dan ' + n('2', b) +
                    ': hoe groter de noemer, hoe kleiner de stukken.'],
                [/<b>Was fehlt zum Ganzen\?<\/b> Bei A (?:fehlen|fehlt) (\d+) (\S+), bei B (\d+) (\S+)\. (\S+) sind kleiner, also fehlt bei (A|B) weniger\./, (m, a, wa, b, wb, w, x) =>
                    '<b>Wat ontbreekt er aan een geheel?</b> Bij A ontbreekt ' + a + ' ' + n(a, wa) + ', bij B ' + b + ' ' + n(b, wb) + '. ' + n('2', w)[0].toUpperCase() + n('2', w).slice(1) +
                    ' zijn kleiner, dus bij ' + x + ' ontbreekt minder.'],
            ];
        })(),
        [/, denn (\d+) ist (weniger|mehr|genau)(?: als)? die Hälfte von (\d+)\./, (m, a, w, b) => ', want ' + a + ' is ' +
            ({ weniger: 'minder dan', mehr: 'meer dan', genau: 'precies' })[w] + ' de helft van ' + b + '.'],
        // book nl-14 mathe5-nl:
        // probierenos5: × also before a variable in the plain-text task buttons ("7 · x = 84"; the number × number case is the gy5 nl0 rule)
        [/(\d) · (?=[a-z]\b)/g, '$1 × '],
        // zahlenstrahlos5
        [/>Schritt (\d[\d  ]*)</g, '>Stap $1<'],
        [/^Zahlenstrahl von (.+) bis (.+)$/, 'Getallenlijn van $1 tot $2'],
        [/(<p class="g-ok">)Richtig: /, '$1Goed: '],
        [/Von (\d[\d  ]*) bis (\d[\d  ]*) sind es 10 Schritte, einer ist (\d[\d  ]*) groß\./, 'Van $1 tot $2 zijn het 10 stappen, één stap is $3.'],
        [/Links steht (\d[\d  ]*), rechts (\d[\d  ]*)\. Dazwischen liegen 10 gleich große Schritte\./, 'Links staat $1, rechts $2. Daartussen liggen 10 even grote stappen.'],
        [/Der Punkt liegt (\d+) Schritte? rechts von (\d[\d  ]*)\./, (m, n, x) => 'Het punt ligt ' + n + (n === '1' ? ' stap' : ' stappen') + ' rechts van ' + x + '.'],
        [/Die Zahl liegt zwischen (\d[\d  ]*) und (\d[\d  ]*)\./, 'Het getal ligt tussen $1 en $2.'],
        // schriftlichos5: "Stap 3 van 9"
        [/(<p class="g5-dim">)Schritt (\d+) von (\d+)</, '$1Stap $2 van $3<'],
        // zehnerpotenzos5
        [/Bitte eine natürliche Zahl mit höchstens 15 Stellen eingeben, zum Beispiel (\d[\d  ]*)\./, 'Typ een natuurlijk getal met hoogstens 15 cijfers, bijvoorbeeld $1.'],
        [/Du kannst noch (\d+) (?:Nullen|Null) mehr abtrennen\./, (m, n) => 'Je kunt nog ' + n + (n === '1' ? ' nul' : ' nullen') + ' meer afsplitsen.'],
        [/\$: Rücke das Komma um (\d+) Stellen nach rechts, dann hast du die Zahl\./, '$$: schuif de komma $1 plaatsen naar rechts, dan heb je het getal.'],
        // quadratos5
        [/^(\d+) mal (\d+) Plättchen(?: und (\d+) weitere)?$/, (m, a, b, x) => a + ' bij ' + b + (a === '1' && b === '1' ? ' tegeltje' : ' tegeltjes') + (x ? ' en nog ' + x : '')],
        [/(\d+) Reihen? mit (?:je )?(\d+) Plättchen (?:ergeben|ergibt) ein Quadrat aus (\d+) Plättchen\./, (m, r, k, v) => r === '1'
            ? '1 rij met 1 tegeltje geeft een vierkant van 1 tegeltje.' : r + ' rijen met elk ' + k + ' tegeltjes geven een vierkant van ' + v + ' tegeltjes.'],
        [/(\d+) ist eine Quadratzahl: Die Plättchen bilden ein Quadrat mit der Seite (\d+)\./, '$1 is een kwadraat: de tegeltjes vormen een vierkant met zijde $2.'],
        [/(\d+) ist keine Quadratzahl\./, '$1 is geen kwadraat.'],
        [/Es bleiben (\d+) Plättchen übrig, zum nächsten Quadrat fehlen (\d+)\./, (m, a, b) => 'Er ' + (a === '1' ? 'blijft 1 tegeltje' : 'blijven ' + a + ' tegeltjes') +
            ' over, voor het volgende vierkant ' + (b === '1' ? 'ontbreekt er 1.' : 'ontbreken er ' + b + '.')],
        [/\$ liegt zwischen (\d+) und (\d+)\./, '$$ ligt tussen $1 en $2.'],
        // probierenos5
        [/ \((\d+) Zahlen\)\./, ' ($1 getallen).'],
        // teilbarkeitos5 (the rule for 4 before the general one): "Cijfersom 4 + 7 + 3 = 14, dat is deelbaar door 3."
        [/Die letzte Ziffer (\d) ist (gerade|ungerade)\./, (m, d, g) => 'Het laatste cijfer, ' + d + ', is ' + (g === 'gerade' ? 'even.' : 'oneven.')],
        [/Die letzten zwei Ziffern bilden (\d+), das ist (nicht )?durch 4 teilbar\./, (m, x, n) => 'De laatste twee cijfers vormen ' + x + (n ? ', dat is niet deelbaar door 4.' : ', dat is deelbaar door 4.')],
        [/ ist (nicht )?durch (\d+) teilbar\./g, (m, n, d) => (n ? ', dat is niet deelbaar door ' : ', dat is deelbaar door ') + d + '.'],
        [/Die letzte Ziffer ist (\d)(, nicht 0 oder 5|, nicht 0)?\./g, (m, d, x) => 'Het laatste cijfer is ' + d + (x ? (x.length > 9 ? ', niet 0 of 5' : ', niet 0') : '') + '.'],
        [/<b>durch (\d+)( nicht)?:<\/b>/g, (m, d, n) => '<b>' + (n ? 'niet deelbaar door ' : 'deelbaar door ') + d + ':</b>'],
        [/<b>Alle Teiler<\/b> \((\d+)\): /, '<b>Alle delers</b> ($1): '],
        [/(\d[\d  ]*) ist eine Primzahl: genau zwei Teiler\./, '$1 is een priemgetal: precies twee delers.'],
        [/Bitte eine natürliche Zahl von 1 bis (\d[\d  ]*) eingeben\./, 'Typ een natuurlijk getal van 1 tot en met $1.'],
        // bruchteilos5
        [/^(\d+) von (\d+) Gruppen zu je (\d+) (?:sind|ist) gefärbt$/, (m, z, n, k) => z + ' van de ' + n + ' groepjes van ' + k + (z === '1' ? ' is gekleurd' : ' zijn gekleurd')],
        [/\$ von (\d+) sind (\d+)\./, '$$ van $1 is $2.'],
        [/\$ von (\d+)<\/p>/g, '$$ van $1</p>'],
        [/2\. Nimm (\d+) (?:Gruppe|Gruppen): /, (m, z) => '2. Neem ' + z + (z === '1' ? ' groepje: ' : ' groepjes: ')],
        // rundenos5
        [/>Mitte (?=\d)/g, '>Midden '],
        [/^Zahlenstrahl zwischen (.+) und (.+)$/, 'Getallenlijn tussen $1 en $2'],
        [/Gerundet auf (Ganze|Zehntel|Hundertstel)\. Entscheidend ist die Ziffer der (Zehntel|Hundertstel|Tausendstel): /, (m, a, b) => 'Afgerond op ' +
            ({ 'Ganze': 'gehelen', 'Zehntel': 'tienden', 'Hundertstel': 'honderdsten' })[a] + '. Het cijfer van de ' +
            ({ 'Zehntel': 'tienden', 'Hundertstel': 'honderdsten', 'Tausendstel': 'duizendsten' })[b] + ' beslist: '],
        [/Die Null am Ende bleibt stehen: Sie zeigt, dass auf (Zehntel|Hundertstel) gerundet wurde\./, (m, a) => 'De nul aan het eind blijft staan: die laat zien dat er op ' +
            (a === 'Zehntel' ? 'tienden' : 'honderdsten') + ' is afgerond.'],
        // wuerfelnetzos5
        [/^Gitter mit (\d+) ausgewählten Quadraten$/, (m, n) => 'Rooster met ' + n + (n === '1' ? ' gekozen vierkant' : ' gekozen vierkanten')],
        [/, es fehlen noch (\d)\./, ', er ontbreken er nog $1.'],
        [/Das sind (\d+) Quadrate\. Ein Würfel hat nur 6 Flächen\./, 'Dat zijn $1 vierkanten. Een kubus heeft maar 6 zijvlakken.'],
        [/Gefunden: (\d+) von 11 verschiedenen Würfelnetzen\./, 'Gevonden: $1 van de 11 verschillende uitslagen van een kubus.'],
        // bandos5
        [/^Bandornament aus dem Motiv (\S+)$/, (m, k) => 'Randpatroon met het motief ' + ({ 'Fahne': 'vlag', 'Schlüssel': 'sleutel', 'Blume': 'bloem' }[k] || k)],
        // zahlzeichenos5
        [/^Kerbholz und Strichliste mit (\d+) Strichen$/, 'Kerfstok en turflijst met $1 streepjes'],
        [/(?:(\d+) Fünferbündel(?: und (\d+) einzelner? (?:Striche|Strich))?|(\d+) einzelner? (?:Striche|Strich))(: )?/, (m, b5, r1, r2, c) => {
            const t = r => r + (r === '1' ? ' los streepje' : ' losse streepjes');
            return (b5 ? b5 + (b5 === '1' ? ' bundeltje van vijf' : ' bundeltjes van vijf') + (r1 ? ' en ' + t(r1) : '') : t(r2)) + (c ? ': ' : '');
        }],
        [/^Die Zahl (\d+) in babylonischer Keilschrift$/, 'Het getal $1 in Babylonisch spijkerschrift'],
    ]
});
