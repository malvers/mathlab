/* js/buch-nl/gy8.js — Dutch for the widgets of js/buch-gy8.js.
 * Loaded by the Dutch editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('gy8', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book nl-12 mathegy8-nl:
        // titelbildgy8
        'Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm':
            'Omslag: een driehoek die vanuit een centrum wordt vergroot, een vierkant uit a², twee keer ab en b², twee lijnen met hun snijpunt en een kansboom',
        // termbaum8 (Term = uitdrukking, Teilterm = deeluitdrukking, Summand = term: tools/buch-nl/woordenlijst.md, mathegy8-nl)
        'Term': 'Uitdrukking', 'Wert für $x$': 'Waarde van $x$',
        'Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.': 'Tik op een knoop: dan licht zijn deeluitdrukking op.',
        // binomformeln8 (the binomial formulas are the bijzondere producten)
        '1. Formel': '1e formule', '2. Formel': '2e formule', '3. Formel': '3e formule', 'Binomische Formel': 'Bijzonder product',
        'Binomische Formel als Flächenbild': 'Bijzonder product als oppervlaktefiguur',
        'Das große Quadrat besteht aus vier Teilen: $a^2$, zweimal $ab$ und $b^2$. Wer nur $a^2 + b^2$ rechnet, vergisst die beiden blauen Rechtecke.':
            'Het grote vierkant bestaat uit vier delen: $a^2$, twee keer $ab$ en $b^2$. Wie alleen $a^2 + b^2$ uitrekent, vergeet de twee blauwe rechthoeken.',
        'Vom Quadrat $a^2$ nimmst du die beiden roten Streifen $ab$ weg. Das grüne Eckquadrat $b^2$ steckt in beiden Streifen, du hast es also zweimal weggenommen. Einmal kommt es zurück: $+\\,b^2$.':
            'Van het vierkant $a^2$ haal je de twee rode stroken $ab$ weg. Het groene hoekvierkant $b^2$ zit in allebei de stroken, dus je hebt het twee keer weggehaald. Eén keer komt het terug: $+\\,b^2$.',
        'Aus dem Quadrat $a^2$ wird die Ecke $b^2$ herausgeschnitten. Das blaue Stück wird gedreht und rechts angelegt: Es entsteht ein Rechteck mit den Seiten $a + b$ und $a - b$.':
            'Uit het vierkant $a^2$ wordt de hoek $b^2$ geknipt. Het blauwe stuk wordt gedraaid en rechts ertegen gelegd: zo ontstaat een rechthoek met de zijden $a + b$ en $a - b$.',
        // gluecksrad8 (Feld = vak van het rad)
        'Felder': 'Vakken', 'ein Feld weniger': 'één vak minder', 'ein Feld mehr': 'één vak meer',
        'gleich groß': 'even groot', 'verschieden groß': 'verschillend groot', 'Größe der Felder': 'Grootte van de vakken', 'Drehen': 'Draaien',
        'Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.': 'Tik vakken van het rad aan: samen vormen ze de gebeurtenis $E$ (geel). Draai daarna aan het rad.',
        // ziffern8 (coin K/M kop/munt; "Würfel" is the die here)
        'als Münze': 'als munt', 'als Würfel': 'als dobbelsteen', 'Lesart': 'Lezen als', 'Neue Tabelle': 'Nieuwe tabel',
        'Gerade Ziffer (0, 2, 4, 6, 8) = Wappen, ungerade = Zahl. Jede Ziffer ist ein Münzwurf.': 'Even cijfer (0, 2, 4, 6, 8) = kop, oneven = munt. Elk cijfer is een worp met een munt.',
        // wegzeit8 (the distance stays s, as in Dutch physics: s = afstand; Mia is a Dutch name too)
        'Zeit $t$ in min': 'Tijd $t$ in min', 't in min': 't in min', 'Weg-Zeit-Diagramm des Schulwegs': 'Afstand-tijdgrafiek van de weg naar school',
        'Zuhause': 'Thuis', 'Haltestelle': 'Halte', 'Schule': 'School',
        'Der Schulweg als Strecke, der Punkt zeigt, wo Mia gerade ist': 'De weg naar school als lijnstuk, de stip laat zien waar Mia nu is',
        'Mia ist in der Schule angekommen.': 'Mia is op school aangekomen.',
        // lgs8 (methods as in woordenlijst.md, mathefos11-nl; 'Nächster Schritt' and 'Alle Schritte' are in other modules, not on this page)
        'Einsetzungsverfahren': 'Substitutiemethode', 'Gleichsetzungsverfahren': 'Gelijkstellen', 'Additionsverfahren': 'Eliminatiemethode',
        'Alle Schritte': 'Alle stappen', 'Neues Gleichungssystem': 'Nieuw stelsel',
        'Die beiden Geraden des Gleichungssystems und ihr Schnittpunkt': 'De twee lijnen van het stelsel en hun snijpunt',
        'Klammer auflösen und zusammenfassen.': 'Haakjes wegwerken en herleiden.',
        'Löse beide Gleichungen nach $y$ auf.': 'Maak in beide vergelijkingen $y$ vrij.',
        'Die rechten Seiten sind beide gleich $y$, also sind sie gleich: Gleichsetzen.': 'De rechterleden zijn allebei gelijk aan $y$, dus zijn ze aan elkaar gelijk: gelijkstellen.',
        'Alle $x$ nach links, alle Zahlen nach rechts, dann teilen.': 'Alle $x$ naar links, alle getallen naar rechts, dan delen.',
        'Multipliziere so, dass die Zahlen vor $y$ entgegengesetzt gleich werden.': 'Vermenigvuldig zo dat de getallen voor $y$ elkaars tegengestelde worden.',
        'Addiere die beiden Gleichungen: $y$ fällt weg.': 'Tel de twee vergelijkingen op: $y$ valt weg.',
        'Nach $x$ auflösen.': 'Maak $x$ vrij.', 'Nach $y$ auflösen.': 'Maak $y$ vrij.',
        // streckung8 (vermenigvuldiging met centrum O en factor k: the centre Z is O, rules below)
        'Streckfaktor $k$': 'Factor $k$', 'Original': 'Origineel', 'Verhältnis': 'Verhouding', 'Winkel bei $A$': 'Hoek bij $A$', 'gleich': 'gelijk', 'Fläche': 'Oppervlakte',
        'Zieh an $Z$, $A$, $B$ und $C$. Die gestrichelten Strahlen beginnen in $Z$ und gehen durch Punkt und Bildpunkt.':
            'Sleep aan $O$, $A$, $B$ en $C$. De gestippelde halve lijnen beginnen in $O$ en gaan door elk punt en zijn beeldpunt.',
        // aehnlich8 (the verdicts with k: rules below; the table head "Seiten­verhältnis" has a soft hyphen)
        'Ein Beispiel zeigen': 'Laat een voorbeeld zien', 'gegeben': 'gegeven', 'dein Dreieck': 'jouw driehoek',
        'Ein gegebenes Dreieck und ein zweites Dreieck zum Vergleichen': 'Een gegeven driehoek en een tweede driehoek om te vergelijken',
        'klein': 'klein', 'mittel': 'middel', 'groß': 'groot', 'Winkel, gegeben': 'Hoeken, gegeven', 'Winkel bei dir': 'Jouw hoeken', 'Seiten­verhältnis': 'Zijden­verhouding',
        'Die drei Punkte liegen auf einer Geraden: Das ist kein Dreieck.': 'De drie punten liggen op één lijn: dit is geen driehoek.',
        'Zieh die gelben Ecken auf die Gitterpunkte. Schaffst du ein Dreieck, das ähnlich zum gegebenen ist, aber anders liegt?':
            'Sleep de gele hoekpunten naar de roosterpunten. Lukt het je een driehoek te maken die gelijkvormig is met de gegeven driehoek, maar anders ligt?',
        // gulliver8 (the sentence for the other k: a rule below)
        'Streckfaktor': 'Factor', 'großer Würfel': 'grote kubus', 'Faktor': 'Factor',
        'Kantenlänge': 'Ribbe', 'Oberfläche': 'Oppervlakte', 'Volumen': 'Inhoud',
        'Gulliver ist 12-mal so groß wie ein Liliputaner. Seine Haut hat also die $144$-fache Fläche, sein Körper das $1728$-fache Volumen. Bei Jonathan Swift rechnen die Mathematiker des Kaisers genau so und geben ihm jeden Tag Essen für 1724 Liliputaner, vier weniger als $12^3$.':
            'Gulliver is 12 keer zo groot als een Lilliputter. Zijn huid heeft dus een $144$ keer zo grote oppervlakte, zijn lichaam een $1728$ keer zo grote inhoud. Bij Jonathan Swift rekenen de wiskundigen van de keizer precies zo en geven ze hem elke dag eten voor 1724 Lilliputters, vier minder dan $12^3$.',
        // schatten8 (the shadows s, S stay: schaduw)
        'Schattenmethode': 'Schaduwmethode', 'Försterdreieck': 'Boswachtersdriehoek', 'Methode': 'Methode', 'Sonnenhöhe': 'Zonnehoogte',
        'Abstand $d$ zum Baum': 'Afstand $d$ tot de boom', 'Höhe ausrechnen': 'Hoogte berekenen', 'Neuer Baum': 'Nieuwe boom', 'Stab 2 m': 'Stok 2 m',
        'Baum und Stab mit ihren Schatten': 'Boom en stok met hun schaduwen', 'Höhenmessung mit dem Försterdreieck': 'Hoogte meten met de boswachtersdriehoek',
        'Die Sonnenstrahlen fallen parallel ein. Das blaue und das gelbe Dreieck sind deshalb ähnlich: $\\dfrac{H}{2\\,\\text{m}} = \\dfrac{S}{s}$.':
            'De zonnestralen vallen evenwijdig in. De blauwe en de gele driehoek zijn daarom gelijkvormig: $\\dfrac{H}{2\\,\\text{m}} = \\dfrac{S}{s}$.',
        'Deine Peillinie geht über die Spitze hinweg: Geh näher heran.': 'Je kijklijn gaat over de top heen: ga dichterbij staan.',
        // rueckwaerts8 ('Richtig!' as in js/buch-nl/zahlen.js)
        'Rückwärts: ein Schritt': 'Terugrekenen: één stap', 'Neues Rätsel': 'Nieuw raadsel', 'Startzahl': 'Startgetal', 'Richtig!': 'Goed!',
        'Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.':
            'Probeer een getal in het eerste vakje, of reken terug: elke bewerking wordt vervangen door de omgekeerde bewerking, plus door min, keer door gedeeld door.',
        // mcpi8 (the counts: a rule below)
        'Zufallspunkte in einem Quadrat, Treffer im Viertelkreis gelb': 'Toevalspunten in een vierkant, treffers in de kwartcirkel geel',
        'Noch keine Punkte. Lass es regnen!': 'Nog geen punten. Laat het regenen!',
        // sammel8 (Bilder = plaatjes, Tüten = zakjes, Album = album; the sentences with numbers: rules below)
        'Größe des Albums': 'Grootte van het album', 'Eine Tüte öffnen': 'Eén zakje openen', 'Bis das Album voll ist': 'Tot het album vol is',
        '1000 Alben': '1000 albums', 'Neues Album': 'Nieuw album', 'Mittelwert': 'Gemiddelde', 'Voll!': 'Vol!',
        'Anzahl der Tüten bis zum vollen Album': 'Aantal zakjes tot het album vol is',
        'Histogramm: wie viele Tüten 1000 Alben gebraucht haben': 'Histogram: hoeveel zakjes 1000 albums nodig hadden',
        // lgs8: the aria label of the method buttons (js/buch-nl/gy12.js and numerik.js say the same, not loaded here)
        'Verfahren': 'Methode',
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book nl-12 mathegy8-nl:
        // termbaum8 (the sentences with the term in them are rules below; these pieces let check.mjs see them translated)
        ['Rechenbaum des Terms ', 'Rekenboom van de uitdrukking '], ['. Gerechnet wird von unten nach oben.', '. Je rekent van onder naar boven.'],
        ['Summanden', 'Termen'], ['Minuend und Subtrahend', 'Aftrektal en aftrekker'], ['Faktoren', 'Factoren'], ['Dividend und Divisor', 'Deeltal en deler'],
        // streckung8 (the sentences with k: rules below)
        ['Zentrische Streckung des Dreiecks ABC am Zentrum Z mit dem Faktor ', 'Vermenigvuldiging van driehoek ABC vanuit centrum O met factor '],
        ['Mit $k = 0$ fallen alle Bildpunkte auf $Z$: Das Bild ist nur noch ein Punkt.', 'Met $k = 0$ vallen alle beeldpunten op $O$: het beeld is nog maar één punt.'],
        ['Mit $k = 1$ bleibt jeder Punkt, wo er ist.', 'Met $k = 1$ blijft elk punt waar het is.'],
        ['Mit $k = -1$ ist die Streckung eine Punktspiegelung an $Z$.', 'Met $k = -1$ is de vermenigvuldiging een puntspiegeling in $O$.'],
        [' Alle Winkel bleiben gleich.', ' Alle hoeken blijven gelijk.'],
        // schatten8
        ['Du hältst ein gleichschenklig-rechtwinkliges Dreieck vor das Auge (Augenhöhe $1{,}6$ m) und peilst an seiner langen Seite entlang. Diese Linie steigt unter $45^\\circ$: ',
            'Je houdt een gelijkbenige rechthoekige driehoek voor je oog (ooghoogte $1{,}6$ m) en kijkt langs de lange zijde. Die lijn stijgt onder $45^\\circ$: '],
        ['Treffer!</b> Du siehst genau die Spitze. ', 'Raak!</b> Je ziet precies de top. '],
        // mcpi8
        ['Der Viertelkreis bedeckt $\\tfrac{\\pi}{4}$ des Quadrats, also ist ', 'De kwartcirkel bedekt $\\tfrac{\\pi}{4}$ van het vierkant, dus is '], ['(Abweichung $', '(afwijking $'],
        // sammel8
        ['Man kann es auch ausrechnen, mit Mitteln aus der Oberstufe: $', 'Je kunt het ook uitrekenen, met wiskunde uit de bovenbouw: $'],
        // lgs8 (a sentence that starts with <b> is no whole label for the engine)
        ['<b>Probe</b> in beiden Gleichungen, dann die Lösungsmenge.', '<b>Controle</b> in beide vergelijkingen, dan de oplossingsverzameling.'],
        // wegzeit8 (where Mia is: a rule below)
        ['Der Graph steigt gleichmäßig.', 'De grafiek stijgt gelijkmatig.'],
        ['Der Graph verläuft waagerecht: Die Zeit läuft, der Weg bleibt gleich.', 'De grafiek loopt horizontaal: de tijd loopt door, de afstand blijft gelijk.'],
        ['Hier steigt der Graph am steilsten.', 'Hier stijgt de grafiek het steilst.'], ['Der Graph steigt flacher als beim ersten Fußweg.', 'De grafiek stijgt minder steil dan bij het eerste stuk lopen.'],
        [' von zu Hause entfernt.', ' van huis.'], ['geht zu Fuß zur Haltestelle', 'loopt naar de halte'], ['wartet an der Haltestelle', 'wacht bij de halte'],
        ['fährt mit dem Bus', 'gaat met de bus'], ['geht das letzte Stück zur Schule', 'loopt het laatste stuk naar school'],
        // gluecksrad8 (the counts and the last spin are rules below)
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>. ', 'Alle vakken zijn even groot: een <b>experiment van Laplace</b>. '],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch. ', 'De vakken zijn <b>verschillend groot</b>: dit is <b>geen</b> experiment van Laplace. '],
        ['}$ wäre falsch. ', '}$ zou fout zijn. '], ['Es zählt der Anteil am ganzen Rad: ', 'Wat telt, is het deel van het hele rad: '],
        [', $E$ ist eingetreten.', ', $E$ is opgetreden.'], [', $E$ ist nicht eingetreten.', ', $E$ is niet opgetreden.'],
        [' · Wahrscheinlichkeit $P(E) \\approx ', ' · kans $P(E) \\approx '],
        // lage (js/buch-funktionen.js, chapter 3.3): the geometrie nl0 rule has turned \cdot into \times before the phrases,
        // so the product of the slopes needs its key with \times here
        ['$m_1 \\times m_2 = ', '$a_1 \\times a_2 = '],
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-12 mathegy8-nl:
        // termbaum8: the product node is drawn as a dot; Dutch pupils write × (the same text style as + − :)
        [/<circle cx="([\d.]+)" cy="([\d.]+)" r="4\.2" style="fill:rgb\(245,194,66\)"\/>/g,
            (m, x, y) => '<text class="tb8-op" x="' + x + '" y="' + (Math.round((+y + 1) * 10) / 10) + '" text-anchor="middle" dominant-baseline="middle">×</text>'],
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$." and the selected node
        [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
            (m, t, k) => 'De uitdrukking $' + t + '$ is een <b>' + ({ Summe: 'som', Differenz: 'verschil', Produkt: 'product', Quotient: 'quotiënt', Potenz: 'macht' })[k] +
                '</b>: als laatste ' + ({ Summe: 'tel je op', Differenz: 'trek je af', Produkt: 'vermenigvuldig je', Quotient: 'deel je', Potenz: 'neem je een macht' })[k] + '. '],
        [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
            (m, p, a, b) => ({ 'Summanden': 'Termen', 'Minuend und Subtrahend': 'Aftrektal en aftrekker', 'Faktoren': 'Factoren', 'Dividend und Divisor': 'Deeltal en deler' })[p] + ': $' + a + '$ en $' + b + '$.'],
        [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'Grondtal $' + a + '$, exponent $' + b + '$.'],
        [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => 'Voor $x = ' + v + '$ is de waarde '],
        [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
            (m, t, k, v) => 'Gekozen: de deeluitdrukking $' + t + '$, een ' + ({ Summe: 'som', Differenz: 'verschil', Produkt: 'product', Quotient: 'quotiënt', Potenz: 'macht' })[k] + ' met de waarde $' + v + '$.'],
        [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'Gekozen: de variabele $x$ met de waarde $' + v + '$.'],
        [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'Gekozen: het getal $' + v + '$.'],
        // sets of whole numbers written by the widgets (gluecksrad8 …): Dutch schools separate the elements with commas
        [/\\\{((?:\d+|\\ldots)(?:; (?:\d+|\\ldots))+)\\\}/g, (m, l) => '\\{' + l.replace(/; /g, ', ') + '\\}'],
        // ziffern8: the coin count and the dice
        [/Wappen: \$(\d+)\$ · Zahl: \$(\d+)\$ · relative Häufigkeit von Wappen: \$/g, (m, a, b) => 'Kop: $' + a + '$ · munt: $' + b + '$ · relatieve frequentie van kop: $'],
        [/Ziffern 1 bis 6 sind Augenzahlen, 0, 7, 8 und 9 werden übersprungen \(grau\)\. So entstehen (\d+) Würfe\./g,
            'De cijfers 1 tot en met 6 zijn aantallen ogen, 0, 7, 8 en 9 worden overgeslagen (grijs). Zo ontstaan $1 worpen.'],
        // lgs8: the solution set V (as the rule of js/buch-nl/gleichungen.js, which chapter 3.3 does not load)
        [/\$L = (?=\\mathbb\{R\}|\\\{)/g, '$V = '],
        // lgs8: the steps with a variable or a number in them
        [/Löse Gleichung I nach \$([xy])\$ auf\./g, (m, v) => 'Maak in vergelijking I $' + v + '$ vrij.'],
        [/Setze das für \$([xy])\$ in Gleichung II ein\./g, (m, v) => 'Vul dat voor $' + v + '$ in vergelijking II in.'],
        [/Setze \$([xy]) = (-?\d+)\$ in die umgestellte Gleichung ein\./g, (m, v, a) => 'Vul $' + v + ' = ' + a + '$ in de omgewerkte vergelijking in.'],
        [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I \(umgestellt\) ein\./g, (m, v, a) => 'Vul $' + v + ' = ' + a + '$ in vergelijking I (omgewerkt) in.'],
        [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I ein\./g, (m, v, a) => 'Vul $' + v + ' = ' + a + '$ in vergelijking I in.'],
        [/Schritt (\d+) von (\d+): erst selbst überlegen, dann aufdecken\./g, 'Stap $1 van $2: eerst zelf nadenken, dan openklappen.'],
        // streckung8: the centre O (letter of the drawing and of the lengths \overline{OA}), "Bild" in the table head, the sentences with k
        [/(<text class="g-pt" [^>]*>)Z(<\/text>)/g, '$1O$2'], [/\\overline\{Z([ABC])\}/g, '\\overline{O$1}'], [/<th>Bild<\/th>/g, '<th>Beeld</th>'],
        [/Bei negativem \$k\$ liegt jeder Bildpunkt auf der anderen Seite von \$Z\$\. Die Bildstrecken sind \$\|k\| = ([^$]*)\$-mal so lang\./g,
            (m, k) => 'Bij een negatieve $k$ ligt elk beeldpunt aan de andere kant van $O$. De beeldlijnstukken zijn $|k| = ' + k + '$ keer zo lang.'],
        [/(Eine <b>Vergrößerung<\/b>|<b>Eine Verkleinerung<\/b>): Jede Strecke wird \$([^$]*)\$-mal so lang, die Fläche \$k\^2 = ([^$]*)\$-mal so groß\./g,
            (m, w, a, b) => (/Vergr/.test(w) ? 'Een <b>vergroting</b>' : '<b>Een verkleining</b>') + ': elk lijnstuk wordt $' + a + '$ keer zo lang, de oppervlakte $k^2 = ' + b + '$ keer zo groot.'],
        // aehnlich8: the verdicts
        [/Ähnlich!<\/b> Alle Winkel stimmen überein, und alle Seiten sind mit demselben Faktor \$k \\approx ([^$]*)\$ gestreckt\./g,
            (m, k) => 'Gelijkvormig!</b> Alle hoeken zijn gelijk en alle zijden zijn met dezelfde factor $k \\approx ' + k + '$ vermenigvuldigd.'],
        [/ Mit \$k = 1\$ sind die Dreiecke sogar kongruent\./g, ' Met $k = 1$ zijn de driehoeken zelfs congruent.'],
        [/Noch nicht ähnlich: (Nur ein Winkel stimmt|Kein Winkel stimmt)\. Die Seitenverhältnisse sind verschieden\./g,
            (m, w) => 'Nog niet gelijkvormig: ' + (w[0] === 'N' ? 'maar één hoek klopt' : 'geen enkele hoek klopt') + '. De verhoudingen van de zijden zijn verschillend.'],
        // gulliver8: k = 1 changes nothing, the other k, and the aria label
        [/Alle Längen werden \$1\$-mal so groß, jede Fläche \$1\^2 = 1\$-mal so groß, das Volumen \$1\^3 = 1\$-mal so groß\./g, 'Met $k = 1$ veranderen de lengtes, de oppervlakte en de inhoud niet.'],
        [/Alle Längen werden \$(\d+)\$-mal so groß, jede Fläche \$(\d+\^2 = \d+)\$-mal so groß, das Volumen \$(\d+\^3 = \d+)\$-mal so groß\./g,
            (m, a, b, c) => 'Alle lengtes worden $' + a + '$ keer zo groot, elke oppervlakte $' + b + '$ keer zo groot, de inhoud $' + c + '$ keer zo groot.'],
        [/>Einheitswürfel</g, '>Eenheidskubus<'],
        [/Ein Einheitswürfel und ein Würfel aus (\d+) hoch drei Einheitswürfeln/g, 'Een eenheidskubus en een kubus van $1 × $1 × $1 eenheidskubussen'],
        // schatten8: the measured lengths, the forester's triangle (the shadows s, S stay: schaduw)
        [/Gemessen: Der Stab ist \$2\$ m hoch, sein Schatten ist \$s \\approx ([^$]*)\$ m lang\. Der Schatten des Baums ist \$S \\approx ([^$]*)\$ m lang\./g,
            (m, a, b) => 'Gemeten: de stok is $2$ m hoog, zijn schaduw is $s \\approx ' + a + '$ m lang. De schaduw van de boom is $S \\approx ' + b + '$ m lang.'],
        [/\. Tatsächlich ist der Baum \$([^$]*)\$ m hoch\./g, (m, h) => '. In werkelijkheid is de boom $' + h + '$ m hoog.'],
        [/Auf \$d = ([^$]*)\$ m steigt sie um \$([^$]*)\$ m\./g, (m, a, b) => 'over $d = ' + a + '$ m stijgt ze $' + b + '$ m.'],
        [/Du siehst den Baum in \$([^$]*)\$ m Höhe, unter der Spitze: Geh weiter zurück\./g, (m, h) => 'Je ziet de boom op $' + h + '$ m hoogte, onder de top: ga verder naar achteren.'],
        // rueckwaerts8: × in the chain of operations, the puzzle in words, the try and the backward solution
        [/(class="rw8-op[^"]*">(?:← )?)·/g, '$1×'],
        [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g,
            (m, ops, e) => 'Ik neem een getal in gedachten en reken: ' + ops.replace(/geteilt durch/g, 'gedeeld door').replace(/\bmal\b/g, 'keer').replace(/\bminus\b/g, 'min').replace(/, dann /g, ', dan ') +
                '. Er komt $' + e + '$ uit. Welk getal was het?'],
        [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => 'Met $' + a + '$ komt er $' + b + '$ uit. '],
        [/Das passt nicht\./g, 'Dat klopt niet.'],
        [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>/g, (m, e) => 'Terugrekenen vanaf $' + e + '$ met de omgekeerde bewerkingen: het startgetal is <b>'],
        // mcpi8: the buttons "+100 Punkte" ("+1 000" with a thin space) and the sentence "Von $1000$ Punkten liegen $791$ im Viertelkreis, das ist der Anteil $…"
        [/\+(\d[\d\s]*?) Punkte</g, '+$1 punten<'],
        [/Von \$([^$]*)\$ Punkten liegen \$([^$]*)\$ im Viertelkreis, das ist der Anteil \$/g, (m, a, b) => 'Van de $' + a + '$ punten liggen er $' + b + '$ in de kwartcirkel, dat is het deel $'],
        // sammel8: the album in numbers (the sentence rules before the album sizes "10 Bilder")
        [/Jede Tüte enthält ein Bild\. Alle (\d+) Bilder sind gleich häufig\. Wie viele Tüten brauchst du, bis das Album voll ist\?/g,
            'Elk zakje bevat één plaatje. Alle $1 plaatjes komen even vaak voor. Hoeveel zakjes heb je nodig tot het album vol is?'],
        [/Geöffnet: \$(\d+)\$ Tüten · im Album: \$(\d+)\$ von \$(\d+)\$ Bildern · doppelt: \$/g,
            (m, p, g, n) => 'Geopend: $' + p + '$ ' + (p === '1' ? 'zakje' : 'zakjes') + ' · in het album: $' + g + '$ van $' + n + '$ plaatjes · dubbel: $'],
        [/1000 Alben: Im Mittel brauchte man <span class="b-res">\$([^$]*)\$ Tüten<\/span> \(am wenigsten \$(\d+)\$, am meisten \$(\d+)\$\)\. /g,
            (m, a, b, c) => '1000 albums: gemiddeld waren er <span class="b-res">$' + a + '$ zakjes</span> nodig (minstens $' + b + '$, hoogstens $' + c + '$). '],
        [/(\d+) Bilder\b/g, '$1 plaatjes'], [/title="Bild (\d+)"/g, 'title="Plaatje $1"'],
        // wegzeit8: "Nach $t = 5$ min ist Mia <span …>$400$ m</span> von zu Hause entfernt." and "Sie fährt mit dem Bus: $300$ m pro Minute. "
        [/Nach \$t = ([^$]*)\$ min ist Mia (<span class="b-res">\$[^$]*\$ m<\/span>) von zu Hause entfernt\./g, (m, t, d) => 'Na $t = ' + t + '$ min is Mia ' + d + ' van huis.'],
        [/Sie (geht zu Fuß zur Haltestelle|wartet an der Haltestelle|fährt mit dem Bus|geht das letzte Stück zur Schule)(?:: \$(\d+)\$ m pro Minute\. |\. )/g,
            (m, d, v) => ({ 'geht zu Fuß zur Haltestelle': 'Ze loopt naar de halte', 'wartet an der Haltestelle': 'Ze wacht bij de halte', 'fährt mit dem Bus': 'Ze gaat met de bus',
                'geht das letzte Stück zur Schule': 'Ze loopt het laatste stuk naar school' })[d] + (v ? ': $' + v + '$ m per minuut. ' : '. ')],
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, 'Rad van fortuin met $1 vakken'],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'Laatste draai: vak <b>' + f + '</b>, $E$ is ' + (n ? 'niet opgetreden.' : 'opgetreden.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'Gedraaid: $' + a + '$ keer · $E$ opgetreden: $' + b + '$ keer · relatieve frequentie '],
        // waage (js/buch-gleichungen.js, chapter 1.2): its parser takes × as well, so the example shows the Dutch lower-secondary sign
        [/<code>·2<\/code>/g, '<code>×2</code>'],
        // ziffern8: the table of the dice reading (the words absolut/relativ of js/buch-nl/gy6.js are not loaded on these pages)
        [/<th>Augenzahl<\/th>/g, '<th>Aantal ogen</th>'], [/<td>absolut<\/td>/g, '<td>absoluut</td>'], [/<td>relativ<\/td>/g, '<td>relatief</td>'],
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
    ]
});
