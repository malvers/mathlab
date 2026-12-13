/* js/buch-nl/os9.js — Dutch for the widgets of js/buch-os9.js.
 * Loaded by the Dutch editions right after js/buch-os9.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('os9', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book nl-18 mathe9-nl:
        // titelbildos9 (the cover)
        'Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel':
            'Omslag: een rechthoekige driehoek met vierkanten op de zijden, de parabool van een worp, een kegel en een bol',
        // abstandos9 (chapter 1.1): Hypotenuse = schuine zijde, Kathete = rechthoekszijde (woordenlijst mathegy9-nl)
        'Zwei verschiebbare Punkte und ihr Abstand als Hypotenuse': 'Twee verschuifbare punten en hun afstand als schuine zijde',
        'Die Strecke ist die Hypotenuse eines rechtwinkligen Dreiecks, die Katheten laufen parallel zu den Achsen.':
            'Het lijnstuk is de schuine zijde van een rechthoekige driehoek, de rechthoekszijden lopen evenwijdig aan de assen.',
        // umkehros9 (chapter 1.1): "Seite $a$" as in js/buch-nl/gy6.js and trigonometrie.js, which this page does not load
        'Seite $a$': 'Zijde $a$', 'Seite $b$': 'Zijde $b$', 'Seite $c$': 'Zijde $c$',
        'Kein Dreieck möglich': 'Geen driehoek mogelijk', 'Aus diesen Seiten entsteht kein Dreieck.': 'Met deze zijden ontstaat geen driehoek.',
        'Zwei Seiten zusammen müssen länger sein als die dritte.': 'Twee zijden samen moeten langer zijn dan de derde.',
        'Gleich: Nach der Umkehrung des Satzes von Pythagoras hat das Dreieck bei $C$ einen rechten Winkel.':
            'Gelijk: volgens de omkering van de stelling van Pythagoras heeft de driehoek bij $C$ een rechte hoek.',
        'Ganze Zahlen mit $a^2 + b^2 = c^2$ heißen pythagoreische Zahlentripel.': 'Gehele getallen met $a^2 + b^2 = c^2$ heten Pythagoreïsche drietallen.',
        // rwdreieckos9 (chapter 1.2): overstaande / aanliggende rechthoekszijde, schuine zijde (SOS CAS TOA); "Gegeben" and
        // "Winkel $\alpha$" as in js/buch-nl/gy6.js and trigonometrie.js
        '$c$ und $\\alpha$': '$c$ en $\\alpha$', '$b$ und $\\alpha$': '$b$ en $\\alpha$', '$a$ und $\\alpha$': '$a$ en $\\alpha$',
        '$a$ und $b$': '$a$ en $b$', '$a$ und $c$': '$a$ en $c$', 'Gegeben': 'Gegeven', 'Winkel $\\alpha$': 'Hoek $\\alpha$',
        'Die Kathete $a$ muss kürzer sein als die Hypotenuse $c$.': 'De rechthoekszijde $a$ moet korter zijn dan de schuine zijde $c$.',
        'Rechtwinkliges Dreieck mit dem rechten Winkel bei C': 'Rechthoekige driehoek met de rechte hoek bij C',
        'Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.':
            'De overstaande rechthoekszijde van $\\alpha$ is $a$, de aanliggende is $b$, de schuine zijde is $c$. De rekenmachine staat op DEG.',
        // steigungos9 (chapter 1.3): hellingspercentage, hellingshoek
        'Steigung in Prozent': 'Hellingspercentage', '100 m waagerecht': '100 m horizontaal',
        '100 % sind genau $45^\\circ$: Es geht so weit hoch wie nach vorn.': '100% is precies $45^\\circ$: je gaat even ver omhoog als naar voren.',
        'Mehr als 100 % ist steiler als $45^\\circ$, das gibt es nur bei Treppen und Bergbahnen.':
            'Meer dan 100% is steiler dan $45^\\circ$, dat kom je alleen tegen bij trappen en bergspoorbanen.',
        'Die Prozentzahl wächst nicht im gleichen Maß wie der Winkel: Doppelte Prozent sind nicht doppelter Winkel.':
            'Het percentage groeit niet in dezelfde mate als de hoek: een dubbel zo groot percentage is geen dubbel zo grote hoek.',
        // dachos9 (chapter 1.3): breedte b and lengte l of the house stay, the rafter s (dakspar); "Dachfläche" is a rule below
        // (vektoren.js has it as one roof face)
        'Hausbreite $b$': 'Breedte van het huis $b$', 'Dachneigung $\\alpha$': 'Dakhelling $\\alpha$', 'Hauslänge $l$': 'Lengte van het huis $l$',
        'Firsthöhe': 'Nokhoogte', 'Sparrenlänge': 'Lengte dakspar',
        'Die Höhe teilt den Giebel in zwei gleiche rechtwinklige Dreiecke. Dachüberstände sind hier nicht mitgerechnet.':
            'De hoogte verdeelt de gevel in twee gelijke rechthoekige driehoeken. Overstekken van het dak zijn hier niet meegerekend.',
        // kugelos9 (chapter 2.2): "Volumen", "Oberfläche" as in js/buch-nl/gy8.js (Inhoud, Oppervlakte), which OS 9 does not load;
        // O stays for the surface area ("G M O u bleiben")
        'Radius gegeben': 'Straal gegeven', 'Volumen gegeben': 'Inhoud gegeven', 'Volumen $V$': 'Inhoud $V$', 'Radius': 'Straal',
        'Volumen': 'Inhoud', 'Oberfläche': 'Oppervlakte', 'Zylinder darum': 'Cilinder eromheen',
        'Eine Kugel in einem Zylinder, der genau um sie passt': 'Een bol in een cilinder die er precies omheen past',
        'Die Kugel füllt immer genau $\\tfrac{2}{3}$ des Zylinders, der um sie passt. Das hat Archimedes entdeckt.':
            'De bol vult altijd precies $\\tfrac{2}{3}$ van de cilinder die er precies omheen past. Dat heeft Archimedes ontdekt.',
        // turmos9 (chapter 2.3): cylinder + cone (h_K, V_K: K = kegel) or + half sphere (V_H: H = halve bol), the slant height s
        // (beschrijvende lijn) and the base A_G (grondvlak) stay; "Zylinder" as in js/buch-nl/gleichungen.js, "Kegel" is Dutch already
        'Turm: Zylinder + Kegel': 'Toren: cilinder + kegel', 'Silo: Zylinder + Halbkugel': 'Silo: cilinder + halve bol',
        'Höhe des Zylinders $h$': 'Hoogte van de cilinder $h$', 'Höhe des Kegels $h_K$': 'Hoogte van de kegel $h_K$',
        'Turm aus einem Zylinder mit einem Kegeldach': 'Toren van een cilinder met een kegelvormig dak',
        'Silo aus einem Zylinder mit einer Halbkugel als Dach': 'Silo van een cilinder met een halve bol als dak',
        'Zylinder': 'Cilinder', 'Halbkugel': 'Halve bol', 'Mantellinie': 'Beschrijvende lijn',
        'Zur Oberfläche gehören nur die Außenflächen: Der Deckkreis des Zylinders liegt innen und zählt nicht mit.':
            'Bij de oppervlakte horen alleen de buitenvlakken: de bovencirkel van de cilinder ligt binnenin en telt niet mee.',
        // parabelos9 (chapters 3.1, 3.2): standaardparabool, top T; the vertex form the Dutch way, y = (x - p)^2 + q (the sliders
        // keep the widget's d = -p and e = q), the normal form y = x^2 + bx + c (the sliders p, q are a rule below);
        // "Streckfaktor $a$" as in js/buch-nl/funktionen.js, "Verschiebung $c$" as in analysis.js
        'Form': 'Vorm', 'Graph einer quadratischen Funktion mit Scheitelpunkt': 'Grafiek van een kwadratische functie met de top',
        'Streckfaktor $a$': 'Factor $a$', 'Verschiebung $c$': 'Verschuiving $c$',
        '$y = (x + d)^2 + e$': '$y = (x - p)^2 + q$', '$y = x^2 + p x + q$': '$y = x^2 + b x + c$',
        '$d$ (nach links, wenn positiv)': '$d = -p$ (naar links als positief)', '$e$ (nach oben, wenn positiv)': '$e = q$ (omhoog als positief)',
        // quadglos9 (chapter 3.2): the abc-formule with a = 1, b, c and D = b^2 - 4ac (rule below)
        'Drei Parabeln mit zwei, einer und keiner Nullstelle': 'Drie parabolen met twee nulpunten, één nulpunt en geen nulpunt',
        'Parabel y = x² + p x + q mit ihren Nullstellen': 'Parabool y = x² + bx + c met de nulpunten',
        // fibonaccios9 (chapter K): getallen van Fibonacci, quotiënten, het gulden getal
        'Anzahl der Fibonacci-Zahlen $n$': 'Aantal getallen van Fibonacci $n$', 'Wert': 'Waarde', 'Quotient': 'Quotiënt',
        'Quotienten benachbarter Fibonacci-Zahlen nähern sich der Zahl 1,618': 'Quotiënten van opeenvolgende getallen van Fibonacci naderen het getal 1,618',
        'Jede Zahl ist die Summe der beiden davor. Die Quotienten springen abwechselnd über und unter die grüne Linie $\\Phi \\approx 1{,}618$ und kommen ihr immer näher.':
            'Elk getal is de som van de twee getallen ervoor. De quotiënten springen afwisselend boven en onder de groene lijn $\\Phi \\approx 1{,}618$ en komen er steeds dichter bij.',
        // spannweiteos9 (chapter 4): spreidingsbreedte, gemiddelde, mediaan ("Spannweite", "Mittelwert", "Ausreißer weg", "Streuung von B"
        // in js/buch-nl/daten.js)
        'Ausreißer zu A (5,8 m)': 'Uitschieter erbij in A (5,8 m)', 'GRUPPE A': 'GROEP A', 'GRUPPE B': 'GROEP B',
        'Weitsprungweiten zweier Gruppen mit Mittelwert und Spannweite': 'Verspringen: de afstanden van twee groepen met gemiddelde en spreidingsbreedte',
        'kleinster Wert': 'kleinste waarde', 'größter Wert': 'grootste waarde', 'Zentralwert': 'Mediaan',
        'Weiße Linie: Mittelwert. Die Klammer unter den Punkten reicht vom kleinsten bis zum größten Wert, ihre Länge ist die Spannweite. Ausgedachte Werte.':
            'Witte lijn: gemiddelde. De haak onder de punten loopt van de kleinste tot de grootste waarde, de lengte ervan is de spreidingsbreedte. Verzonnen waarden.',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book nl-18 mathe9-nl:
        // umkehros9: "$a^2 + b^2 = 9 + 16 = 25$ und $c^2 = 25$."
        ['$ und $c^2 = ', '$ en $c^2 = '],
        // steigungos9: "$35\,\%$ Steigung: auf 100 m waagerecht 35 m höher, also $\tan \alpha = …$"
        ['\\,\\%$ Steigung: auf 100 m waagerecht ', '\\,\\%$ helling: op 100 m horizontaal '], [' m höher, also $\\tan \\alpha', ' m hoger, dus $\\tan \\alpha'],
        ['Steigungswinkel: $\\alpha = \\tan^{-1}(', 'Hellingshoek: $\\alpha = \\tan^{-1}('],
        // kugelos9, turmos9: the volume of the cylinder V_C (C = cilinder; K = kegel and H = halve bol stay)
        ['$V_Z = ', '$V_C = '],
        // parabelos9: the top T (the point rule of js/buch-nl.js writes the comma first)
        ['Quadratische Ergänzung: $y = x^2', 'Kwadraatafsplitsen: $y = x^2'],
        ['$: Für $a = 0$ ist der Graph keine Parabel mehr, sondern eine waagerechte Gerade.', '$: voor $a = 0$ is de grafiek geen parabool meer, maar een horizontale lijn.'],
        ['$ · Scheitelpunkt $S(', '$ · top $T('], ['$ (weiß)', '$ (wit)'], ['Wertebereich: $y ', 'Bereik: $y '],
        ['Nullstellen (türkis): ', 'Nulpunten (turquoise): '], ['genau eine, $x_0 = ', 'precies één, $x_0 = '],
        ['keine, die Parabel trifft die x-Achse nicht', 'geen, de parabool snijdt de x-as niet'],
        // fibonaccios9
        ['Fibonacci-Zahlen: ', 'Getallen van Fibonacci: '],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-18 mathe9-nl:
        // umkehros9: the triangle's aria-label and the angle at C when a² + b² ≠ c²
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, 'Driehoek met de zijden $1, $2 en $3'],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$/g,
            (m, k) => 'Niet gelijk: de hoek bij $C$ is ' + (k === 'kleiner' ? 'kleiner' : 'groter') + ' dan $90^\\circ$, namelijk ongeveer $'],
        // steigungos9: the aria-label of the slope triangle
        [/^Steigungsdreieck einer Straße mit (\d+) Prozent Steigung$/, 'Hellingsdriehoek van een weg met een helling van $1 procent'],
        // dachos9: the aria-label and the whole roof area (vektoren.js has "Dachfläche" as one roof face: Dakvlak); the geometrie
        // rule has written \times already
        [/^Querschnitt eines Satteldachs mit Neigung (\d+) Grad$/, 'Doorsnede van een zadeldak met een dakhelling van $1 graden'],
        [/<td>Dachfläche<\/td>(?=<td>\$2 \\times s)/g, '<td>Dakoppervlak</td>'],
        // parabelos9, quadglos9: the sliders p, q of the form x² + px + q are b, c (tied to their range rows)
        [/(<label for="b-r\d+">)\$([pq])\$(?=<\/label><input class="b-slider" id="b-r\d+" type="range" min="-(?:6|10|12)" max="(?:6|10|12)" step="(?:0\.5|1)")/g,
            (m, l, k) => l + (k === 'p' ? '$b$' : '$c$')],
        // parabelos9: dalparabool / bergparabool, the width compared with the standaardparabool, the top as minimum or maximum, the monotony
        [/Die Parabel ist nach (oben|unten) geöffnet und (so weit wie die Normalparabel|enger als die Normalparabel \(gestreckt\)|weiter als die Normalparabel \(gestaucht\))\. Der Scheitelpunkt ist ein <b>(Minimum|Maximum)<\/b>\./g,
            (m, o, f, x) => 'Het is een ' + (o === 'oben' ? 'dalparabool' : 'bergparabool') + ', ' + ({
                'so weit wie die Normalparabel': 'even breed als de standaardparabool',
                'enger als die Normalparabel (gestreckt)': 'smaller dan de standaardparabool (uitgerekt)',
                'weiter als die Normalparabel (gestaucht)': 'breder dan de standaardparabool (ingedrukt)' })[f] +
                '. De top is een <b>' + (x === 'Minimum' ? 'minimum' : 'maximum') + '</b>.'],
        [/(Fallend|Steigend) für \$x &lt; ([^$]*)\$, (steigend|fallend) für \$x &gt; /g,
            (m, a, x, b) => (a === 'Fallend' ? 'Dalend' : 'Stijgend') + ' voor $x &lt; ' + x + '$, ' + (b === 'steigend' ? 'stijgend' : 'dalend') + ' voor $x &gt; '],
        // quadglos9: the Dutch abc-formule with a = 1, b = p, c = q and the discriminant D = b² - 4ac (= 4 × the German D), instead of the
        // German p-q formula; the solutions x₁, x₂ stay as the widget computes them
        [/ &nbsp; mit \$p = (-?\d+)\$, \$q = (-?\d+)\$<\/p><p style="margin:6px 0 0">\$x_\{1,2\} = [^$]*\$<\/p><p style="margin:6px 0 0"><b>(Zwei Lösungen|Genau eine Lösung|Keine Lösung)<\/b>, weil (?:die Diskriminante )?\$D = [^$]*\$ ist: ([\s\S]*)$/,
            (m, p, q, k, rest) => {
                const b = +p, c = +q, D = b * b - 4 * c, par = v => v < 0 ? '(' + v + ')' : String(v);
                const head = ' &nbsp; met $a = 1$, $b = ' + b + '$, $c = ' + c + '$</p><p style="margin:6px 0 0">$D = b^2 - 4ac = ' + par(b) + '^2 - 4 \\times 1 \\times ' + par(c) +
                    ' = ' + D + '$</p><p style="margin:6px 0 0">$x = \\dfrac{-b \\pm \\sqrt{D}}{2a} = \\dfrac{' + (-b) + ' \\pm \\sqrt{' + D + '}}{2}$</p><p style="margin:6px 0 0">';
                if (k === 'Zwei Lösungen') return head + '<b>Twee oplossingen</b>, want de discriminant is $D = ' + D + ' &gt; 0$: ' + rest;
                if (k === 'Genau eine Lösung') return head + '<b>Precies één oplossing</b>, want $D = 0$: ' +
                    rest.replace('. Der Scheitelpunkt liegt auf der x-Achse.', '. De top ligt op de x-as.');
                return head + '<b>Geen oplossing</b>, want $D = ' + D + ' &lt; 0$: ' +
                    rest.replace('Aus einer negativen Zahl zieht man keine Wurzel. Die Parabel liegt ganz über der x-Achse.',
                        'uit een negatief getal kun je geen wortel trekken. De parabool ligt helemaal boven de x-as.');
            }],
    ]
});
