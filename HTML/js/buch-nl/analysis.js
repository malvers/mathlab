/* js/buch-nl/analysis.js — Dutch for the widgets of js/buch-analysis.js.
 * Loaded by the Dutch editions right after js/buch-analysis.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package nl2-prep (08.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('analysis', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book nl-2 mathe12-nl:
        // the cover of the start page (BGY 12)
        'Titelbild: Kurve mit Wendetangente und Ableitung, Binomialverteilung und ein Vektor im Raum':
            'Omslag: kromme met buigraaklijn en afgeleide, binomiale verdeling en een vector in de ruimte',
        // the pictures of the optimisation problems (optimieren): box, tin, pen at a wall
        'Karton mit ausgeschnittenen Ecken': 'Karton met uitgeknipte hoeken', 'Zylindrische Dose': 'Cilindervormig blik',
        'Gehege an einer Mauer': 'Ren langs een muur', 'Mauer': 'Muur',
        // grenzwert (lb2-1): Grenzwert = limiet, waagerechte / senkrechte Asymptote = horizontale / verticale asymptoot, Loch = gat (perforatie)
        'Annäherung, Schritt $k$': 'Nadering, stap $k$', 'Graph mit Annäherung an einen Grenzwert': 'Grafiek die een limiet nadert',
        'Annäherung:': 'Nadering:', 'Richtung': 'Richting',
        // sekante, ableitungsgraph (lb2-2): Sekante = koorde, Tangente = raaklijn, Steigung = helling, f′ = "f-accent"
        'Abstand $h$ von $P$ zu $Q$': 'Afstand $h$ van $P$ tot $Q$', 'Tangente zeigen': 'Raaklijn tonen', 'Tangente ausblenden': 'Raaklijn verbergen',
        'Sekante durch P und Q nähert sich der Tangente': 'Koorde door P en Q nadert de raaklijn',
        'Ganzen Graphen von f′ zeigen': 'Hele grafiek van f′ tonen', 'Spur löschen': 'Spoor wissen',
        'Oben: f mit Tangente. Ziehe den Punkt P. Unten: Jede Tangentensteigung wird zu einem Punkt des Graphen von f′.':
            'Boven: f met raaklijn. Sleep het punt P. Onder: elke helling van de raaklijn wordt een punt van de grafiek van f′.',
        'Graph von f mit Tangente': 'Grafiek van f met raaklijn', 'Graph der Ableitung f Strich': 'Grafiek van de afgeleide f-accent',
        // ableiten (lb2-3): ableiten = differentiëren, Potenzen = machten, Wurzeln = wortels, Produkte = producten
        'Potenzen': 'Machten', 'Summen': 'Sommen', 'Wurzeln und Brüche': 'Wortels en breuken', 'eˣ und sin x': 'eˣ en sin x', 'Produkte': 'Producten',
        'Gemischt': 'Gemengd', 'Aufgabenart': 'Soort opgave', 'z. B. 6x^2 - 2 oder cos x': 'bijv. 6x^2 - 2 of cos x', 'Lösung': 'Oplossing',
        'Neue Aufgabe': 'Nieuwe opgave',
        // kurve (lb2-4): Hochpunkt / Tiefpunkt / Wendepunkt / Sattelpunkt = maximum H (hoogste punt) / minimum L (laagste punt) /
        // buigpunt B / zadelpunt; the letters on the canvas by the rule below
        '$a$ (vor $x^3$)': '$a$ (bij $x^3$)', '$b$ (vor $x^2$)': '$b$ (bij $x^2$)', '$c$ (vor $x$)': '$c$ (bij $x$)', 'Zeige auch:': 'Toon ook:',
        'nur f': 'alleen f', 'f′ und f″': 'f′ en f″', 'Ableitungen zeigen': 'Afgeleiden tonen',
        'Graph einer Funktion dritten Grades mit Extrem- und Wendepunkten': 'Grafiek van een derdegraadsfunctie met toppen en buigpunt',
        'Intervall': 'Interval', 'konstant': 'constant', 'steigt ↗': 'stijgt ↗', 'fällt ↘': 'daalt ↘',
        // tangente (lb2-5): Normale = normaal, Berührpunkt = raakpunt
        'Tangente und Normale an einen Graphen': 'Raaklijn en normaal aan een grafiek',
        // steckbrief, optimieren (lb2-6): Steckbrief = functie uit voorwaarden, Ansatz = aanzet, Zielfunktion = doelfunctie,
        // Nebenbedingung = nevenvoorwaarde; the surface of the tin is O (oppervlakte) as in German
        'Parabel durch 3 Punkte': 'Parabool door 3 punten', 'Kubisch: Extrempunkt + 2 Punkte': 'Derdegraads: top + 2 punten',
        'Kubisch: Wendepunkt mit Tangente + Punkt': 'Derdegraads: buigpunt met raaklijn + punt', 'Bedingungen': 'Voorwaarden',
        'Steigung im Wendepunkt $m$': 'Helling in het buigpunt $m$', 'Funktion aus Bedingungen': 'Functie uit voorwaarden',
        'Schachtel': 'Doos', 'Dose': 'Blik', 'Problem': 'Probleem', 'Zielfunktion': 'Doelfunctie',
        'Lösung mit der Ableitung': 'Oplossing met de afgeleide',
        // book nl-3 mathe13-nl:
        // schar, gewinn (lb6): Funktionenschar = familie van functies, Ortskurve = toppenkromme, Erlös = opbrengst, Gewinn = winst,
        // Gewinnschwelle = winstdrempel, Gewinngrenze = winstgrens; the letters K, E, G stay (canvas labels, named on the page)
        'Funktionenschar': 'Familie van functies', 'Funktionenschar mit Ortskurve': 'Familie van functies met de toppenkromme',
        'Parameter $a$': 'Parameter $a$', 'Verkaufspreis $p$ (€ pro Stück)': 'Verkoopprijs $p$ (euro per stuk)', 'x in Stück': 'x in stuks',
        'Kosten, Erlös und Gewinn': 'Kosten, opbrengst en winst',
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // integrieren (lb3-1): the trainer for primitives; the word 'Lineare Verkettung' is the kind 'linear'
        // book nl-6 mathefos11-nl:
        // book nl-7 mathefos12-nl:
        // titelbildfos12 (start page)
        'Titelbild: Exponentialkurve mit Hochpunkt, Wendetangente und Rechtecken darunter, eine Hyperbel mit Asymptoten und ein Parallelogramm im Raum mit seinem Vektorprodukt': 'Omslag: exponentiële kromme met maximum, buigraaklijn en rechthoeken eronder, een hyperbool met asymptoten en een parallellogram in de ruimte met zijn uitproduct',
        // efunktion (lb2-1, lb4-2): the three views, the slider of the interest (also the word in the sentence below it, by a rule)
        'Welche Basis?': 'Welk grondtal?', 'Zinseszins': 'Samengestelde interest', 'Was wird gezeigt?': 'Wat wordt er getoond?', 'a = e setzen': 'a = e kiezen',
        'Exponentialfunktionen und die Eulersche Zahl e': 'Exponentiële functies en het getal e van Euler',
        'im Exponenten $b$': 'In de exponent $b$', 'Verschiebung $c$': 'Verschuiving $c$', 'Verzinsung': 'Rente bijschrijven',
        'jährlich': 'jaarlijks', 'halbjährlich': 'halfjaarlijks', 'vierteljährlich': 'per kwartaal', 'monatlich': 'maandelijks',
        'wöchentlich': 'wekelijks', 'täglich': 'dagelijks', 'stündlich': 'elk uur', 'minütlich': 'elke minuut',
        'Faktor $a$': 'Factor $a$',
        // schar (lb2-4): Funktionenschar = familie van functies, Ortskurve der Extrempunkte = kromme van de toppen
        'Ortskurve der Extrempunkte zeigen': 'Kromme van de toppen tonen',
        // bruchfunktion (lb4-1): Polstelle = pool, (hebbare) Lücke = perforatie (gat), Zählergrad = graad van de teller, Leitkoeffizient =
        // kopcoëfficiënt, Polynomdivision = staartdeling, schiefe Asymptote = scheve asymptoot
        'Polstelle': 'Pool', 'Lücke': 'Perforatie', 'ohne Vorzeichenwechsel': 'Zonder tekenwisseling', 'schiefe Asymptote': 'Scheve asymptoot',
        'Graph einer gebrochenrationalen Funktion mit Polstellen, Lücken und Asymptoten': 'Grafiek van een gebroken functie met polen, perforaties en asymptoten',
        'Beispiele:': 'Voorbeelden:', 'Zähler:': 'Teller:', 'Nenner:': 'Noemer:', 'Grad des Zählers': 'Graad van de teller', 'Grad des Nenners': 'Graad van de noemer',
        'Grad 0': 'Graad 0', 'Grad 1': 'Graad 1', 'Grad 2': 'Graad 2', 'Faktor $k$': 'Factor $k$',
        // gewinn (wb3): Kosten K, Erlös E, Gewinn G stay as the letters the widget draws (the page names them once); Gewinnschwelle =
        // break-evenpunt, Gewinngrenze = winstgrens, Gewinnmaximum = maximale winst, Stück = stuks
        'Bei diesem Preis wird nie Gewinn gemacht.': 'Bij deze prijs wordt nooit winst gemaakt.', 'Kein positives Gewinnmaximum.': 'Geen positieve maximale winst.',
        // book nl-8 mathegy12-nl:
        // the cover of the start page (GY 12)
        'Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor':
            'Omslag: een oppervlakte onder een kromme met trapezia, een histogram met rood kritiek gebied, een lijn door een vlak met de snijhoek en de normaalvector',
        // integrieren (lb5-1): the kinds and the input
        'Lineare Verkettung': 'Lineaire samenstelling', 'z. B. x^3/3 - 2x oder -cos(2x)/2': 'bijv. x^3/3 - 2x of -cos(2x)/2',
        // abstandmin (lb8-1): Abstandsfunktion = afstandsfunctie, Lotfußpunkt = voetpunt van de loodlijn
        'Gerade': 'Lijn', 'Wurzelkurve': 'Wortelkromme', 'Kurve:': 'Kromme:', '$x$-Koordinate von $Q$': '$x$-coördinaat van $Q$',
        'Zieh den Punkt P. Der Schieber bewegt Q auf der Kurve, unten wächst und schrumpft der Abstand d(x).': 'Sleep het punt P. De schuifregelaar beweegt Q over de kromme; onder groeit en krimpt de afstand d(x).',
        'Kurve, Punkt P und der Punkt Q auf der Kurve mit ihrem Abstand': 'Kromme, punt P en het punt Q op de kromme met hun afstand',
        'Abstandsfunktion d(x) mit ihrem Minimum': 'Afstandsfunctie d(x) met haar minimum',
        // geradenschar (lb8-2): Geradenschar = familie van lijnen, Büschel = lijnenwaaier
        'Büschel': 'Waaier', 'Parallelen': 'Evenwijdige lijnen', 'Gerade und Parabel': 'Lijn en parabool', 'Geradenschar': 'Familie van lijnen',
        'Geradenschar mit der hervorgehobenen Geraden für den gewählten Parameter': 'Familie van lijnen met de gemarkeerde lijn voor de gekozen parameter',
        // book nl-9 mathegy11-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book nl-2 mathe12-nl:
        // the derivative tasks (TASKS of ableiten): ableiten = differentiëren, die Ableitung = de afgeleide, Potenz-/Summen-/Faktor-/
        // Produktregel = machtsregel / somregel / regel van de constante factor / productregel, Kettenregel = kettingregel
        ['$ und $', '$ en $'], ['$, und $', '$, en $'], [', also $', ', dus $'],
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', 'Machtsregel $(x^n)\' = n\\,x^{n-1}$ en regel van de constante factor: de factor blijft staan.'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', 'Somregel: elke term wordt apart gedifferentieerd. Een constante term valt weg.'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', 'De machtsregel geldt ook voor rationale exponenten: '],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', 'Somregel; $\\mathrm{e}^x$ blijft bij het differentiëren $\\mathrm{e}^x$.'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit ', 'Productregel $(u \\cdot v)\' = u\'v + uv\'$ met '], ['Produktregel mit $u = ', 'Productregel met $u = '],
        // the antiderivative tasks (TASKS of integrieren, class 13): Stammfunktion = primitieve, integrieren = primitiveren
        ['Potenzregel rückwärts: Exponent um 1 erhöhen, durch den neuen Exponenten teilen, ', 'Machtsregel omgekeerd: exponent met 1 verhogen, delen door de nieuwe exponent, '],
        ['Summen- und Faktorregel: Jeder Summand wird einzeln integriert, ein Faktor bleibt stehen. Eine Konstante $a$ hat die Stammfunktion $ax$.',
            'Somregel en regel van de constante factor: elke term wordt apart geprimitiveerd, een factor blijft staan. Een constante $a$ heeft de primitieve $ax$.'],
        ['$: Exponent $\\tfrac12 + 1 = \\tfrac32$, durch $\\tfrac32$ teilen heißt mit $\\tfrac23$ malnehmen.', '$: exponent $\\tfrac12 + 1 = \\tfrac32$, delen door $\\tfrac32$ betekent vermenigvuldigen met $\\tfrac23$.'],
        ['$: Exponent $-1$, durch $-1$ teilen, also $', '$: exponent $-1$, delen door $-1$, dus $'],
        ['$: Exponent $\\tfrac12$, durch $\\tfrac12$ teilen heißt verdoppeln.', '$: exponent $\\tfrac12$, delen door $\\tfrac12$ betekent verdubbelen.'],
        ['Die Potenzregel gilt für jeden Exponenten $r \\neq -1$: ', 'De machtsregel geldt voor elke exponent $r \\neq -1$: '],
        ['$ ist seine eigene Ableitung, also auch seine eigene Stammfunktion.', '$ is zijn eigen afgeleide, dus ook zijn eigen primitieve.'],
        ['Die Lücke der Potenzregel: ', 'Het gat in de machtsregel: '], ['. Für $x > 0$ reicht $\\ln x$.', '. Voor $x > 0$ is $\\ln x$ genoeg.'],
        ['Lineare Verkettung: ', 'Lineaire samenstelling: '], ['. Probe: Die Kettenregel liefert den Faktor $a$, $\\tfrac1a$ hebt ihn auf.', '. Controle: de kettingregel levert de factor $a$, $\\tfrac1a$ heft die op.'],
        ['$: erst die Stammfunktion von $\\sin$, dann durch die innere Ableitung $a$ teilen.', '$: eerst de primitieve van $\\sin$, dan delen door de afgeleide $a$ van de binnenste functie.'],
        ['$: Potenzregel für die Klammer, dann durch die innere Ableitung teilen.', '$: machtsregel voor de haakjes, dan delen door de afgeleide van de binnenste functie.'],
        // grenzwert (the pole sentences follow "$f(x)$ ")
        ['links gegen $-\\infty$, rechts gegen $+\\infty$: kein Grenzwert, senkrechte Asymptote $x = 1$',
            'gaat links naar $-\\infty$ en rechts naar $+\\infty$: geen limiet, verticale asymptoot $x = 1$'],
        ['wächst über alle Grenzen: $f(x) \\to \\infty$, kein Grenzwert', 'groeit onbeperkt: $f(x) \\to \\infty$, geen limiet'],
        ['An der Stelle $x = 1$ ist $f$ nicht definiert, der Graph hat dort ein Loch. Der Grenzwert existiert trotzdem: Kürzen gibt $',
            'Bij $x = 1$ is $f$ niet gedefinieerd, de grafiek heeft daar een gat. De limiet bestaat toch: vereenvoudigen geeft $'],
        ['Bei $x = 0$ ist $f$ nicht definiert. Die Werte kommen trotzdem beliebig nah an 1 heran.', 'Bij $x = 0$ is $f$ niet gedefinieerd. De waarden komen toch willekeurig dicht bij 1.'],
        ['Der Graph pendelt um die $x$-Achse, die Ausschläge werden immer kleiner.', 'De grafiek slingert om de $x$-as, de uitslagen worden steeds kleiner.'],
        ['$ für $', '$ voor $'], ['Waagerechte Asymptote: $y = ', 'Horizontale asymptoot: $y = '],
        // sekante, ableitungsgraph
        ['$ mit $h = ', '$ met $h = '], ['Sekantensteigung (Differenzenquotient): $', 'Helling van de koorde (differentiequotiënt): $'],
        ['Tangentensteigung: $f', 'Helling van de raaklijn: $f'], ['· Für $h \\to 0$ wird aus der Sekante die Tangente.', '· Voor $h \\to 0$ wordt de koorde de raaklijn.'],
        ['· Mach $h$ kleiner.', '· Maak $h$ kleiner.'], ['$ · Steigung in $P', '$ · helling in $P'],
        // ableiten
        ['Leite ab: $f(x) = ', 'Differentieer: $f(x) = '], ['Das kann ich nicht lesen. Schreibe zum Beispiel ', 'Dat kan ik niet lezen. Schrijf bijvoorbeeld '],
        ['<b>Richtig!</b>', '<b>Goed!</b>'], ['Noch nicht. Tipp: ', 'Nog niet. Tip: '],
        // kurve
        ['Hochpunkt $H', 'Maximum $H'], ['Tiefpunkt $T', 'Minimum $L'], ['keine Extrempunkte', 'geen toppen'],
        [' · Sattelpunkt bei $x = ', ' · zadelpunt bij $x = '], ['Wendepunkt $W', 'Buigpunt $B'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$: daar is $f\'\'(x) = 0$ en is de helling het kleinst.'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$: daar is $f\'\'(x) = 0$ en is de helling het grootst.'],
        ['Für $a = 0$ ist $f$ eine Parabel (oder Gerade) ohne Wendepunkt.', 'Voor $a = 0$ is $f$ een parabool (of een rechte lijn) zonder buigpunt.'],
        // tangente
        ['$ · Berührpunkt $P', '$ · raakpunt $P'], ['Tangente: $', 'Raaklijn: $'],
        ['Normale (senkrecht zur Tangente, $m_n = -\\tfrac{1}{m_t}$): $', 'Normaal (loodrecht op de raaklijn, $m_n = -\\tfrac{1}{m_t}$): $'],
        // steckbrief
        ['Lösung: $f(x) = ', 'Oplossing: $f(x) = '], ['Ansatz: $f(x) = ', 'Aanzet: $f(x) = '], ['Probe: $', 'Controle: $'],
        ['Achtung: Bei $E$ ist $f\'\'(x) = 0$, das ist ein Sattelpunkt, kein Extrempunkt.', 'Let op: in $E$ is $f\'\'(x) = 0$, dat is een zadelpunt, geen top.'],
        ['< 0$, also ein Hochpunkt.', '< 0$, dus een maximum.'], ['> 0$, also ein Tiefpunkt.', '> 0$, dus een minimum.'],
        ['Mit diesen Bedingungen hat das Gleichungssystem keine eindeutige Lösung. Zwei Punkte mit gleichem $x$?',
            'Met deze voorwaarden heeft het stelsel vergelijkingen geen eenduidige oplossing. Twee punten met dezelfde $x$?'],
        // optimieren
        ['Aus einem Karton von 30 cm × 20 cm werden an den Ecken Quadrate mit der Seite $x$ ausgeschnitten und die Ränder hochgeklappt. Für welches $x$ wird das Volumen der offenen Schachtel am größten?',
            'Uit een stuk karton van 30 cm × 20 cm worden in de hoeken vierkanten met zijde $x$ geknipt en de randen worden omhooggevouwen. Voor welke $x$ is de inhoud van de open doos het grootst?'],
        ['Eine zylindrische Dose soll 1 Liter fassen ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Für welchen Radius $r$ braucht man am wenigsten Blech?',
            'Een cilindervormig blik moet 1 liter bevatten ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Bij welke straal $r$ heb je het minste blik nodig?'],
        ['Mit 60 m Zaun soll an einer Mauer ein rechteckiges Gehege abgesteckt werden. Die Mauer bildet eine Seite. Wie groß wird die Fläche höchstens?',
            'Met 60 m hek wordt langs een muur een rechthoekige ren afgezet. De muur vormt één zijde. Hoe groot kan de oppervlakte hoogstens worden?'],
        ['Bei $', 'Bij $'], ['$ ergibt $', '$ geeft $'], ['$ mit $', '$ met $'], ['(Maximum)', '(maximum)'], ['(Minimum)', '(minimum)'],
        [' Die zweite Lösung $x \\approx ', ' De tweede oplossing $x \\approx '], ['$ liegt außerhalb von $0 < x < 10$.', '$ ligt buiten $0 < x < 10$.'],
        [' Dann ist $h = ', ' Dan is $h = '], ['\\,\\text{cm} = 2r$: Die beste Dose ist so hoch wie breit.', '\\,\\text{cm} = 2r$: het beste blik is even hoog als breed.'],
        [' Die Seite parallel zur Mauer ist dann $60 - 2 \\cdot 15 = 30\\,\\text{m}$ lang.', ' De zijde evenwijdig aan de muur is dan $60 - 2 \\cdot 15 = 30\\,\\text{m}$ lang.'],
        // book nl-3 mathe13-nl:
        // schar (the point rules have already written the extremes as (x, y))
        [' Ortskurve der Extrempunkte zeigen', ' Toppenkromme tonen'],
        ['Hochpunkt $(', 'maximum $('], ['Tiefpunkt $(', 'minimum $('],
        ['Ortskurve aller Extrempunkte (violett): $', 'Toppenkromme van alle toppen (violet): $'],
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            'Voor $a \\le 0$ zijn er geen toppen: $f_a\'(x) = 3x^2 - a$ heeft dan geen nulpunt met tekenwisseling.'],
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.', 'Elke parabool van de familie gaat door de oorsprong, want $f_a(0) = 0$ voor alle $a$.'],
        // gewinn
        ['Gewinnschwelle bei $x \\approx ', 'Winstdrempel bij $x \\approx '], ['$, Gewinngrenze bei $x \\approx ', '$, winstgrens bij $x \\approx '],
        ['$ Stück, $G \\approx ', '$ stuks, $G \\approx '], ['$ Stück.', '$ stuks.'], ['Gewinn ab $x \\approx ', 'Winst vanaf $x \\approx '],
        ['Bei diesem Preis wird nie Gewinn gemacht.', 'Bij deze prijs wordt nooit winst gemaakt.'],
        ['Gewinnmaximum: $G\'(x) = 0$ bei $x \\approx ', 'Maximale winst: $G\'(x) = 0$ bij $x \\approx '], ['Kein positives Gewinnmaximum.', 'Geen positieve maximale winst.'],
        ['$ €.', '$ euro.'],
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // integrieren (lb3-1)
        [' von ', ' van '], [' gelöst', ' opgelost'],
        // book nl-6 mathefos11-nl:
        // book nl-7 mathefos12-nl:
        // efunktion (the engine has already turned the point (0 \mid 1) into (0, 1))
        [' · Steigung in $(0, 1)$: $', ' · helling in $(0, 1)$: $'],
        ['<b>Treffer:</b> Bei $a = \\mathrm{e} \\approx 2{,}71828$ ist die Steigung genau $1$ und $f\'(x) = f(x)$: Die Graphen von $f$ und $f\'$ liegen aufeinander.',
            '<b>Raak!</b> Bij $a = \\mathrm{e} \\approx 2{,}71828$ is de helling precies $1$ en $f\'(x) = f(x)$: de grafieken van $f$ en $f\'$ vallen samen.'],
        ['Die Ableitung ist $f\'(x) = ', 'De afgeleide is $f\'(x) = '],
        [' \\cdot f(x)$, ein Vielfaches von $f$. Für welche Basis ist der Faktor genau $1$?', ' \\cdot f(x)$, een veelvoud van $f$. Voor welk grondtal is de factor precies $1$?'],
        [' · Mit $a = 0$ oder $b = 0$ ist $f$ konstant.', ' · Met $a = 0$ of $b = 0$ is $f$ constant.'],
        ['Schnittpunkt mit der $y$-Achse: $', 'Snijpunt met de $y$-as: $'], [' · Nullstelle: ', ' · nulpunt: '],
        ['$: waagerechte Asymptote $y = ', '$: horizontale asymptoot $y = '],
        ['Je öfter verzinst wird, desto näher kommt das Guthaben an $\\mathrm{e} = 2{,}718281\\ldots$ heran, aber nie darüber: $',
            'Hoe vaker de rente wordt bijgeschreven, hoe dichter het tegoed bij $\\mathrm{e} = 2{,}718281\\ldots$ komt, maar nooit erboven: $'],
        // schar
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            'Voor $a \\le 0$ zijn er geen toppen: $f_a\'(x) = 3x^2 - a$ heeft dan geen nulpunt met tekenwisseling.'],
        // bruchfunktion
        ['Nullstelle des Zählers $', 'Nulpunt van de teller $'], ['Nullstelle des Nenners $', 'Nulpunt van de noemer $'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: ', 'Na het vereenvoudigen staat er geen $x$ meer in de noemer: '],
        ['eine waagerechte Gerade', 'een horizontale lijn'], ['eine Gerade', 'een lijn'],
        ['Zählergrad kleiner als Nennergrad: waagerechte Asymptote $y = 0$, die $x$-Achse.', 'Graad van de teller kleiner dan die van de noemer: horizontale asymptoot $y = 0$, de $x$-as.'],
        ['Zählergrad gleich Nennergrad: waagerechte Asymptote $y = ', 'Graden van teller en noemer gelijk: horizontale asymptoot $y = '],
        ['$ (Quotient der Leitkoeffizienten).', '$ (quotiënt van de kopcoëfficiënten).'],
        ['Zählergrad um 1 größer: Polynomdivision ergibt $f(x) = ', 'Graad van de teller 1 groter: een staartdeling geeft $f(x) = '],
        ['$, schiefe Asymptote $y = ', '$, scheve asymptoot $y = '], ['Kürzen: $f(x) = ', 'Vereenvoudigen: $f(x) = '], ['$ für $x \\neq ', '$ voor $x \\neq '],
        ['$ · hebbare Lücken', '$ · perforaties'], ['$ · hebbare Lücke', '$ · perforatie'], ['Nullstellen: $x = ', 'Nulpunten: $x = '], [' · Polstellen: ', ' · polen: '],
        ['$ mit Vorzeichenwechsel', '$ met tekenwisseling'], ['$ ohne Vorzeichenwechsel', '$ zonder tekenwisseling'], [' (senkrechte Asymptote)', ' (verticale asymptoot)'],
        // gewinn
        // gewinn: money after a formula is "euro" ($G \\approx 440$ €.)
        // book nl-8 mathegy12-nl:
        // integrieren (lb5-1): Stammfunktion = primitieve
        ['Bestimme eine Stammfunktion: $f(x) = ', 'Bepaal een primitieve: $f(x) = '],
        ['Noch nicht. Leite deine Lösung zur Probe ab. Tipp: ', 'Nog niet. Differentieer je oplossing ter controle. Tip: '],
        // abstandmin
        ['Jetzt: $x = ', 'Nu: $x = '], ['$ · am kleinsten bei $x \\approx ', '$ · het kleinst bij $x \\approx '],
        ['$P$ liegt auf der Kurve, der Abstand ist $0$.', '$P$ ligt op de kromme; de afstand is $0$.'],
        ['Die kürzeste Strecke (grün) steht senkrecht auf der Tangente: Winkel $\\approx ', 'Het kortste lijnstuk (groen) staat loodrecht op de raaklijn: hoek $\\approx '],
        ['^\\circ$. Deshalb heißt der Punkt auch Lotfußpunkt.', '^\\circ$. Daarom heet het punt ook het voetpunt van de loodlijn.'],
        ['Das Minimum liegt am Rand des Bereichs, dort muss die Strecke nicht senkrecht auf der Tangente stehen.', 'Het minimum ligt aan de rand van het gebied; daar hoeft het lijnstuk niet loodrecht op de raaklijn te staan.'],
        // geradenschar
        ['Alle Geraden gehen durch $(2, 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'Alle lijnen gaan door $(2, 1)$: voor $x = 2$ valt $a$ weg. De parameter is de richtingscoëfficiënt, maar er ontbreekt een lijn: de verticale $x = 2$.'],
        ['Die Steigung ist immer $0{,}5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.', 'De richtingscoëfficiënt is altijd $0{,}5$: de lijnen zijn evenwijdig en hebben geen gemeenschappelijk punt. De parameter verschuift ze.'],
        ['Schnitt mit $y = x^2 + 2$: $x^2 - ', 'Snijden met $y = x^2 + 2$: $x^2 - '], ['x + 1 = 0$, Diskriminante $a^2 - 4 = ', 'x + 1 = 0$, discriminant $a^2 - 4 = '],
        ['zwei Schnittpunkte.', 'twee snijpunten.'], ['kein gemeinsamer Punkt.', 'geen gemeenschappelijk punt.'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', 'precies één punt, de lijn <b>raakt</b> de parabool in $x = '], ['$. Das passiert für $a = \\pm 2$.', '$. Dat gebeurt voor $a = \\pm 2$.'],
        // book nl-9 mathegy11-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // money in the Dutch way for a value that is nothing but an amount (slider values, cells: "30 €" → "€ 30", no-break
        // space), the amount as in js/buch-nl/finanz.js; only the whole string, so sentences keep their own rules and the
        // pieces of js/buch-nl/stochastik.js ("€ 1" with a plain space) on the pages that load both still match
        [/^([-−]?(?:\d{1,3}(?:[.\u202f\u00a0 ]\d{3})+|\d+)(?:,\d+)?)[ \u00a0]€$/, '€\u00a0$1'],
        // book nl-2 mathe12-nl:
        // ableiten: "· 3 von 5 gelöst" → "· 3 van 5 opgelost"
        [/ · (\d+) von (\d+) gelöst/g, ' · $1 van $2 opgelost'],
        // kurve, steckbrief: the letters drawn alone on the canvas, T/W (Tiefpunkt, Wendepunkt) → L/B (laagste punt, buigpunt); H
        // (hoogste punt) and E (extreem) stay; only a string that is nothing but the letter (no widget sentence is)
        [/^T$/, 'L'], [/^W$/, 'B'],
        // book nl-3 mathe13-nl:
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-6 mathefos11-nl:
        // book nl-7 mathefos12-nl:
        // efunktion, ganzrational, bruchfunktion: "Für $x \to -\infty$ geht $f(x) \to …" (a bare piece "Für $" would reach other widgets)
        [/(^|\. |>)Für \$(x \\to [+-]\\infty)\$ geht \$f\(x\) \\to /g, (m, a, b) => a + 'Voor $' + b + '$ gaat $f(x) \\to '],
        // efunktion: "keine, denn e^{bx} > 0 kann nicht $q$ sein" and "f ist überall streng monoton steigend, weil f'(x) immer positiv ist."
        [/keine, denn \$\\mathrm\{e\}\^\{bx\} > 0\$ kann nicht \$([^$]+)\$ sein/g, (m, q) => 'geen, want $\\mathrm{e}^{bx} > 0$ kan niet $' + q + '$ zijn'],
        [/\$f\$ ist überall streng monoton (steigend|fallend), weil \$f'\(x\)\$ immer (positiv|negativ) ist\./g,
            (m, a, b) => '$f$ is overal strikt ' + (a === 'steigend' ? 'stijgend' : 'dalend') + ', omdat $f\'(x)$ altijd ' + (b === 'positiv' ? 'positief' : 'negatief') + ' is.'],
        // efunktion (zins): "Ein Euro, 100 % Zinsen im Jahr, monatlich verzinst: 12-mal 100 %/12, also (…) ≈ 2,613035 €" - the money after a formula is "euro"
        [/Ein Euro, 100(?:\s|&nbsp;)?% Zinsen im Jahr, (\S+) verzinst: ([\d.]+)-mal \$\\tfrac\{100(?:\\,)?\\%\}\{(\d+)\}\$, also \$(.*?)\$\s?€/g,
            (m, t, n, d, e) => 'Eén euro, 100% rente per jaar, ' + ({ 'jährlich': 'jaarlijks', 'halbjährlich': 'halfjaarlijks', 'vierteljährlich': 'per kwartaal',
                'monatlich': 'maandelijks', 'wöchentlich': 'wekelijks', 'täglich': 'dagelijks', 'stündlich': 'elk uur', 'minütlich': 'elke minuut' }[t] || t) +
                ' bijgeschreven: ' + n + ' keer $\\tfrac{100\\%}{' + d + '}$, dus $' + e + '$ euro'],
        // bruchfunktion: "… mit einem Loch.", "Nullstellen: keine", "Polstellen: keine"; the domain "D = R \ {1; -2}" → "D_f = R \ {1, -2}"
        // (a semicolon stays as soon as a number has a decimal comma, like the points)
        [/ mit (Löchern|einem Loch)\./g, (m, w) => w === 'Löchern' ? ' met gaten.' : ' met een gat.'],
        [/Nullstellen: keine(?![a-zäöüß])/g, 'Nulpunten: geen'], [/Polstellen: keine(?![a-zäöüß])/g, 'polen: geen'],
        [/\$D = (\\mathbb\{R\} \\setminus \\\{)([^}]*)(\\\})/g, (m, a, b, c) => '$D_f = ' + a + (/\{,\}|\d,\d/.test(b) ? b : b.replace(/; /g, ', ')) + c],
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
