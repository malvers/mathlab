/* js/buch-nl/exponential.js — Dutch for the widgets of js/buch-exponential.js.
 * Loaded by the Dutch editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('exponential', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // expanwendung (APPS): the situations, their units and sentences; the question is a rule below (nl-20)
        'Medikament': 'Medicijn', 'Bakterien': 'Bacteriën',
        '2000 € werden mit 3 % pro Jahr verzinst.': 'Op € 2000 krijg je 3% rente per jaar.',
        'Kohlenstoff-14 zerfällt mit einer Halbwertszeit von 5730 Jahren.': 'Koolstof-14 vervalt met een halveringstijd van 5730 jaar.',
        '400 mg eines Wirkstoffs, der Körper baut pro Stunde 20 % ab.': '400 mg van een werkzame stof, het lichaam breekt per uur 20% af.',
        '500 Bakterien, die Anzahl verdoppelt sich alle 3 Stunden.': '500 bacteriën, het aantal verdubbelt elke 3 uur.',
        't in Jahre': 't in jaren', 't in Stunden': 't in uren',
        // funktionsklassen (CLASSES): the classes, the rows of the profile, the canvas labels (log as in Dutch schools)
        'ganzrational': 'veelterm', 'gebrochenrational': 'gebroken', 'exponentiell': 'exponentieel', 'logarithmisch': 'logaritmisch',
        'trigonometrisch': 'goniometrisch', 'Verlauf': 'Verloop', 'Besonderheit': 'Bijzonderheid', 'Asymptote': 'Asymptoot',
        'Nullstelle und Asymptote': 'Nulpunt en asymptoot', 'log₂ x': '²log x', 'lg x': 'log x',
        '$a_n x^n + \\ldots + a_1 x + a_0$, zum Beispiel $x^2$ oder $x^3 - 3x$': '$a_n x^n + \\ldots + a_1 x + a_0$, bijvoorbeeld $x^2$ of $x^3 - 3x$',
        'alle reellen Zahlen': 'alle reële getallen', 'höchstens $n$ Stück (Grad $n$)': 'hoogstens $n$ (graad $n$)',
        'für große $|x|$ bestimmt der Summand mit dem höchsten Exponenten den Verlauf, keine Asymptoten':
            'voor grote $|x|$ bepaalt de term met de hoogste exponent het verloop, geen asymptoten',
        'nur gerade Exponenten: achsensymmetrisch zur $y$-Achse, nur ungerade: punktsymmetrisch zum Ursprung':
            'alleen even exponenten: symmetrisch in de $y$-as, alleen oneven: puntsymmetrisch in de oorsprong',
        'ein Bruch mit $x$ im Nenner, zum Beispiel $\\tfrac{1}{x}$ oder $\\tfrac{2}{x - 1} + 1$': 'een breuk met $x$ in de noemer, bijvoorbeeld $\\tfrac{1}{x}$ of $\\tfrac{2}{x - 1} + 1$',
        'alle reellen Zahlen außer den Nullstellen des Nenners': 'alle reële getallen behalve de nulpunten van de noemer',
        'Fahrzeit $t = \\tfrac{s}{v}$ bei fester Strecke': 'reistijd $t = \\tfrac{s}{v}$ bij een vaste afstand',
        '$\\sqrt{x}$, verschoben oder gestreckt': '$\\sqrt{x}$, verschoven of vermenigvuldigd',
        '$x \\geq 0$ (beim Grundtyp)': '$x \\geq 0$ (bij de basisfunctie)', '$y \\geq 0$ (beim Grundtyp)': '$y \\geq 0$ (bij de basisfunctie)',
        'Umkehrfunktion von $y = x^2$ für $x \\geq 0$, keine Asymptote': 'inverse functie van $y = x^2$ voor $x \\geq 0$, geen asymptoot',
        '$a \\cdot b^x$ mit $b > 0$, $b \\neq 1$': '$b \\cdot g^x$ met $g > 0$, $g \\neq 1$',
        '$y > 0$ (für $a > 0$), also keine Nullstelle': '$y > 0$ (voor $b > 0$), dus geen nulpunt',
        'die $x$-Achse, alle Graphen $b^x$ gehen durch $(0 \\mid 1)$': 'de $x$-as, alle grafieken $g^x$ gaan door $(0, 1)$',
        'Wachstum und Zerfall, Zinseszins': 'groei en verval, samengestelde interest',
        '$\\log_a x$ mit $a > 0$, $a \\neq 1$': '${}^{g}\\!\\log x$ met $g > 0$, $g \\neq 1$', '$x > 0$': '$x > 0$',
        'Nullstelle $x = 1$, senkrechte Asymptote: die $y$-Achse': 'nulpunt $x = 1$, verticale asymptoot: de $y$-as',
        'Richterskala, Dezibel, pH-Wert': 'schaal van Richter, decibel, pH-waarde',
        '$\\sin x$, $\\cos x$, $\\tan x$, auch $a \\cdot \\sin(b(x - c)) + d$': '$\\sin x$, $\\cos x$, $\\tan x$, ook $a + b \\sin(c(x - d))$',
        'Sinus und Kosinus: alle reellen Zahlen; Tangens: ohne $\\tfrac{\\pi}{2} + k\\pi$': 'sinus en cosinus: alle reële getallen; tangens: zonder $\\tfrac{\\pi}{2} + k\\pi$',
        'Sinus und Kosinus: $-1 \\leq y \\leq 1$; Tangens: alle reellen Zahlen': 'sinus en cosinus: $-1 \\leq y \\leq 1$; tangens: alle reële getallen',
        'Schwingungen, Gezeiten, Tageslänge': 'trillingen, getijden, daglengte',
        // skizze (SK): the steps, Dutch notation (top T, dalparabool / bergparabool, evenwichtsstand)
        'Grundfunktion $2^x$, um 4 nach <b>unten</b> verschoben: waagerechte Asymptote $y = -4$.': 'Basisfunctie $2^x$, 4 <b>omlaag</b> verschoven: horizontale asymptoot $y = -4$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = 1 - 4 = -3$.': 'Snijpunt met de $y$-as: $f(0) = 1 - 4 = -3$.',
        'Nullstelle: $2^x = 4 \\Rightarrow x = 2$.': 'Nulpunt: $2^x = 4 \\Rightarrow x = 2$.',
        'Ein Punkt mehr: $f(3) = 8 - 4 = 4$. Streng monoton steigend.': 'Nog een punt: $f(3) = 8 - 4 = 4$. Strikt stijgend.',
        'Scheitelpunktform: Scheitel $S(1 \\mid 4)$, nach <b>unten</b> geöffnet, so breit wie die Normalparabel.': 'Topvorm: top $T(1, 4)$, een <b>bergparabool</b>, even breed als de standaardparabool.',
        'Nullstellen: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, also $x = -1$ und $x = 3$.': 'Nulpunten: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, dus $x = -1$ en $x = 3$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = -1 + 4 = 3$, gespiegelt an $x = 1$ auch $(2 \\mid 3)$.': 'Snijpunt met de $y$-as: $f(0) = -1 + 4 = 3$, gespiegeld in $x = 1$ ook $(2, 3)$.',
        'Grundfunktion $\\tfrac1x$, um 2 nach rechts verschoben: <b>Polstelle</b> $x = 2$ mit senkrechter Asymptote.': 'Basisfunctie $\\tfrac1x$, 2 naar rechts verschoven: <b>pool</b> $x = 2$ met verticale asymptoot.',
        'Um 1 nach oben verschoben: waagerechte Asymptote $y = 1$.': '1 omhoog verschoven: horizontale asymptoot $y = 1$.',
        'Nullstelle: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.': 'Nulpunt: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.',
        '$y$-Achse: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; rechts der Polstelle zum Beispiel $f(3) = 2$.': '$y$-as: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; rechts van de pool bijvoorbeeld $f(3) = 2$.',
        'Grundfunktion $\\log_2 x$, um 1 nach <b>links</b> verschoben: Definitionsbereich $x > -1$, senkrechte Asymptote $x = -1$.': 'Basisfunctie ${}^{2}\\!\\log x$, 1 naar <b>links</b> verschoven: domein $x > -1$, verticale asymptoot $x = -1$.',
        'Nullstelle: $x + 1 = 1 \\Rightarrow x = 0$. Sie ist zugleich der Schnittpunkt mit der $y$-Achse.': 'Nulpunt: $x + 1 = 1 \\Rightarrow x = 0$. Dat is ook het snijpunt met de $y$-as.',
        'Weitere Punkte an Zweierpotenzen: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.': 'Meer punten bij machten van 2: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.',
        'Mittellinie $y = 1$, Amplitude 2: Die Werte liegen zwischen $-1$ und $3$.': 'Evenwichtsstand $y = 1$, amplitude 2: de waarden liggen tussen $-1$ en $3$.',
        'Periode $2\\pi$ wie beim Sinus. Hochpunkt bei $\\tfrac{\\pi}{2}$, Tiefpunkt bei $\\tfrac{3\\pi}{2}$.': 'Periode $2\\pi$, net als bij de sinus. Maximum bij $\\tfrac{\\pi}{2}$, minimum bij $\\tfrac{3\\pi}{2}$.',
        'Auf der Mittellinie bei $0$, $\\pi$ und $2\\pi$.': 'Op de evenwichtslijn bij $0$, $\\pi$ en $2\\pi$.',
        'Ausklammern: $x(x^2 - 4) = x(x - 2)(x + 2)$, Nullstellen $-2$, $0$ und $2$.': 'Buiten haakjes halen: $x(x^2 - 4) = x(x - 2)(x + 2)$, nulpunten $-2$, $0$ en $2$.',
        'Nur ungerade Exponenten: <b>punktsymmetrisch</b> zum Ursprung. Für große $x$ entscheidet $x^3$: rechts nach oben, links nach unten.': 'Alleen oneven exponenten: <b>puntsymmetrisch</b> in de oorsprong. Voor grote $x$ beslist $x^3$: rechts omhoog, links omlaag.',
        'Zwei Punkte: $f(1) = -3$ und, symmetrisch, $f(-1) = 3$.': 'Twee punten: $f(1) = -3$ en, symmetrisch, $f(-1) = 3$.',
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // logfunktion: base g as in Dutch schools ('Basis $a$' = 'Grondtal $g$' is a word of js/buch-nl/funktionen.js)
        'Verschiebung $d$ nach rechts': 'Verschuiving $d$ naar rechts', 'Verschiebung $e$ nach oben': 'Verschuiving $e$ omhoog',
        'Logarithmusfunktion mit Asymptote': 'Logaritmische functie met asymptoot', 'senkrechte Asymptote': 'verticale asymptoot', 'aˣ': 'gˣ',
        'Die Basis $a = 1$ ist nicht erlaubt: $1^y$ ist immer $1$, man kann also nicht nach $y$ auflösen.':
            'Het grondtal $g = 1$ is niet toegestaan: $1^y$ is altijd $1$, je kunt de vergelijking dus niet naar $y$ oplossen.',
        // rechenschieber
        'Faktor $b$': 'Factor $b$', 'Rechenschieber: verschiebbare Zunge über einer festen Skala': 'Rekenliniaal: een verschuifbare tong boven een vaste schaal',
        // verkettung ('Ergebnis' = 'Uitkomst' and 'Verknüpfung' = 'Bewerking' as in js/buch-nl/stochastik.js, which these pages do not load)
        'Verknüpfung:': 'Bewerking:', 'Verknüpfung': 'Bewerking', 'Ergebnis': 'Uitkomst', 'Funktion f': 'Functie f', 'Funktion g': 'Functie g', 'Zwei Funktionen und ihre Verknüpfung': 'Twee functies en het resultaat van de bewerking',
        'Beim Quotienten fallen außerdem alle Stellen weg, an denen $g(x) = 0$ ist.': 'Bij het quotiënt vallen bovendien alle $x$ weg waarvoor $g(x) = 0$.',
        'Der Definitionsbereich ist der Bereich, in dem <b>beide</b> Funktionen definiert sind.': 'Het domein bestaat uit alle $x$ waarvoor <b>beide</b> functies gedefinieerd zijn.',
        'Im Allgemeinen ist $f(g(x)) \\neq g(f(x))$: Probier die andere Reihenfolge.': 'In het algemeen is $f(g(x)) \\neq g(f(x))$: probeer de andere volgorde.',
        // expanwendung
        'Anzahl': 'Aantal', 'Sachverhalt': 'Situatie', 'Wachstums- oder Zerfallskurve mit Zielwert': 'Groei- of vervalkromme met doelwaarde', 'Zielwert $Z$': 'Doelwaarde $Z$',
        // funktionsklassen
        'Funktionsklasse': 'Soort functie', 'Typische Graphen der gewählten Funktionsklasse': 'Typische grafieken van de gekozen soort functie',
        // skizze
        'Nächster Schritt': 'Volgende stap', 'Graph zeigen': 'Grafiek tonen', 'Andere Funktion': 'Andere functie', 'Skizze: charakteristische Punkte und Asymptoten': 'Schets: kenmerkende punten en asymptoten',
        'Überleg zuerst selbst: Welche Grundfunktion steckt darin? Wie ist sie verschoben oder gestreckt? Dann Schritt für Schritt aufdecken.':
            'Denk eerst zelf na: welke basisfunctie zit erin? Hoe is die verschoven of vermenigvuldigd? Laat dan stap voor stap zien.',
        // book nl-22 mathegy11lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // wachstumsmodell (abi-wachstum): the models, their examples and sliders; the bound keeps the widget's letter S
        // ("grens S"), the explicit formula is the "directe formule" of Dutch schools
        'beschränkt': 'begrensd', 'logistisch': 'logistisch',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': 'Spaarvarken: € 50 aan het begin, elke week komt er € 20 bij.',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': 'Bacteriecultuur: 200 bacteriën, elk uur 30% meer.',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
            'Een drankje uit de koelkast (6 °C) warmt op tot kamertemperatuur (22 °C). Per minuut wordt het verschil met de kamertemperatuur 15% kleiner.',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': 'Een gerucht op een school met 800 leerlingen: aan het begin kennen 10 leerlingen het.',
        'Betrag in €': 'Bedrag in €', 'Temperatur in °C': 'Temperatuur in °C', 'kennen es': 'kennen het',
        'Zunahme $d$ pro Schritt': 'Toename $d$ per stap', 'Wachstumsfaktor $q$': 'Groeifactor $q$', 'Wachstumskonstante $k$': 'Groeiconstante $k$',
        'Anfangsbestand $B_0$': 'Beginwaarde $B_0$', 'Schranke $S$': 'Grens $S$', 'Anzahl der Schritte': 'Aantal stappen',
        'Anteil $k$ des Abstands pro Schritt': 'Deel $k$ van de afstand per stap',
        'Bestand Schritt für Schritt': 'De hoeveelheid stap voor stap',
        'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': 'Het <b>verschil</b> van opeenvolgende waarden is constant.',
        'Wochen': 'weken', 'Minuten': 'minuten', 'Tage': 'dagen',
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // verkettung (FN): where a function is not defined
        ['Unter der Wurzel darf keine negative Zahl stehen.', 'Onder het wortelteken mag geen negatief getal staan.'],
        ['Ein Nenner darf nicht null werden.', 'Een noemer mag niet nul worden.'],
        // funktionsklassen: two cells that start with <b> (pieces, so the bold part may stay a tag of its own)
        ['<b>Polstellen</b> mit senkrechten Asymptoten, oft eine waagerechte Asymptote', '<b>polen</b> met verticale asymptoten, vaak een horizontale asymptoot'],
        ['<b>periodisch</b>: Periode $2\\pi$ bei Sinus und Kosinus, $\\pi$ beim Tangens', '<b>periodiek</b>: periode $2\\pi$ bij sinus en cosinus, $\\pi$ bij de tangens'],
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // logfunktion (after the log rules: \log_{2} is {}^{2}\!\log there)
        ['streng monoton <b>steigend</b> ($a > 1$)', 'strikt <b>stijgend</b> ($g > 1$)'], ['streng monoton <b>fallend</b> ($0 < a < 1$)', 'strikt <b>dalend</b> ($0 < g < 1$)'],
        ['Definitionsbereich $x > ', 'Domein $x > '], ['$ · Wertebereich: alle reellen Zahlen · ', '$ · bereik: alle reële getallen · '],
        ['Nullstelle: $', 'Nulpunt: $'], [' · weiße Punkte: $(', ' · witte punten: $('],
        [' · Gespiegelt an $y = x$ wird daraus die Exponentialfunktion $y = ', ' · Gespiegeld in $y = x$ wordt dat de exponentiële functie $y = '],
        // rechenschieber
        ['Der Anfang der oberen Skala steht über $a = ', 'Het begin van de bovenste schaal staat boven $a = '], ['$, der Läufer über $b = ', '$, de loper boven $b = '],
        ['$ auf der oberen Skala. Unten liest man ab: <b>$', '$ op de bovenste schaal. Onderaan lees je af: <b>$'],
        [' · Weil $a \\cdot b > 10$ ist, steht hier der <b>rechte</b> Index über $a$, man liest $\\tfrac{a \\cdot b}{10}$ ab: $a \\cdot b = ',
            ' · Omdat $a \\cdot b > 10$, staat hier de <b>rechter</b> index boven $a$ en lees je $\\tfrac{a \\cdot b}{10}$ af: $a \\cdot b = '],
        ['Längen auf der Skala sind Logarithmen: $\\log ', 'Lengtes op de schaal zijn logaritmen: $\\log '],
        ['$. Aus dem Addieren der Längen wird ein Multiplizieren der Zahlen.', '$. Het optellen van de lengtes wordt zo het vermenigvuldigen van de getallen.'],
        // verkettung
        ['Innere Funktion: $', 'Binnenste functie: $'], ['$, äußere Funktion: $', '$, buitenste functie: $'],
        ['$. Man setzt die innere in die äußere ein.', '$. Je vult de binnenste functie in de buitenste in.'],
        [' Darum muss man prüfen, für welche $x$ die innere Funktion einen erlaubten Wert liefert.', ' Daarom moet je nagaan voor welke $x$ de binnenste functie een toegestane waarde oplevert.'],
        // skizze
        ['Skizziere ohne Taschenrechner:', 'Schets zonder rekenmachine:'],
        ['Jetzt die Punkte glatt verbinden und die Asymptoten beachten. So sieht der Graph aus.', 'Verbind nu de punten met een vloeiende lijn en let op de asymptoten. Zo ziet de grafiek eruit.'],
        // book nl-22 mathegy11lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // wachstumsmodell (abi-wachstum)
        ['rekursiv: $B_0 = ', 'recursief: $B_0 = '], ['explizit: $', 'direct: $'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', 'Het <b>quotiënt</b> van opeenvolgende waarden is constant: '],
        [' % pro Schritt (Abnahme).', '% per stap (afname).'], [' % pro Schritt.', '% per stap.'], ['Der Bestand bleibt gleich.', 'De hoeveelheid blijft gelijk.'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', 'De <b>afstand tot de grens</b> krimpt met de factor $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$, de hoeveelheid komt steeds dichter bij $S$, zonder die te overschrijden.'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', 'Aan het begin groeit de hoeveelheid bijna exponentieel, in de buurt van $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
            '$ het snelst, daarna remt de grens haar af. Een eenvoudige directe formule is er voor deze stapsgewijze berekening niet: je rekent stap voor stap, het liefst met een spreadsheet.'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>Let op:</b> bij zo\'n grote $k$ springt de hoeveelheid over de grens heen en schommelt ze.'],
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // money in the Dutch way for a value that is nothing but an amount (slider values, cells: "30 €" → "€ 30", no-break
        // space), the amount as in js/buch-nl/finanz.js; only the whole string, so sentences keep their own rules and the
        // pieces of js/buch-nl/stochastik.js ("€ 1" with a plain space) on the pages that load both still match
        [/^([-−]?(?:\d{1,3}(?:[.\u202f\u00a0 ]\d{3})+|\d+)(?:,\d+)?)[ \u00a0]€$/, '€\u00a0$1'],
        // logarithms the Dutch way (as js/buch-nl/funktionen.js nl-1, for pages without it): lg → log, log_a b → ^a log b, also with a
        // decimal comma in the base (\log_{1{,}03} from the widgets' texNum)
        [/\\lg(?![a-z])/g, '\\log'],
        [/\\log_\{((?:[^{}]|\{[^{}]*\})*)\}\s*/g, '{}^{$1}\\!\\log '], [/\\log_([0-9a-zA-Z])\s*/g, '{}^{$1}\\!\\log '],
        // skizze: the sine the Dutch way round, a + b sin x
        [/f\(x\) = 2\\sin x \+ 1/g, 'f(x) = 1 + 2\\sin x'],
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // expanwendung: the question above the solution ("Wann ist das Kapital auf 3000 €?") and the unit after the result
        [/>Wann ist das Kapital auf ([\d.,]+) €\?</g, '>Wanneer is het kapitaal gegroeid tot € $1?<'],
        [/>Wann ist der Anteil auf ([\d.,]+) %\?</g, '>Wanneer is het aandeel gedaald tot $1%?<'],
        [/>Wann sind nur noch ([\d.,]+) mg übrig\?</g, '>Wanneer is er nog maar $1 mg over?<'],
        [/>Wann sind es ([\d.,]+)\?</g, '>Wanneer zijn het er $1?<'],
        [/\$ (Jahre|Stunden)<\/p>/g, (m, u) => '$ ' + (u === 'Jahre' ? 'jaar' : 'uur') + '</p>'],
        // skizze: "(Funktion 1 von 6)"
        [/\(Funktion (\d+) von (\d+)\)/g, '(functie $1 van $2)'],
        // book nl-22 mathegy11lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
