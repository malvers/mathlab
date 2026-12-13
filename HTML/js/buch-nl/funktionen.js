/* js/buch-nl/funktionen.js — Dutch for the widgets of js/buch-funktionen.js.
 * Loaded by the Dutch editions right after js/buch-funktionen.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3 (08.11.2026): what every book needs goes below the nl0 line, what one book needs below its own comment
 * line, every entry ending with a comma. Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('funktionen', {
    word: {
        // nl0: the cover of the start page (BGY 11 mathe11) and the helpers of the module (outside every widget; check.mjs funktionen/*)
        'Titelbild: Parabel, Sinuskurve, Exponentialfunktion und Gerade': 'Omslag: parabool, sinusoïde, exponentiële functie en lijn',
        'Parabel': 'Parabool', 'Liegende Spitze': 'Liggende punt', 'Liegende Parabel': 'Liggende parabool', 'Wurzel': 'Wortel',
        'Hyperbel': 'Hyperbool', 'Betrag': 'Absolute waarde',
        'Rechts von $x = -1$ trifft jede senkrechte Gerade die Kurve zweimal: Zu $x = 1$ gehören $y = 2$ und $y = -2$.':
            'Rechts van $x = -1$ snijdt elke verticale lijn de kromme twee keer: bij $x = 1$ horen $y = 2$ en $y = -2$.',
        'Zu $x = 2$ gehören $y = 2$ und $y = -2$. Eine Funktion ordnet jedem $x$ aber genau ein $y$ zu.':
            'Bij $x = 2$ horen $y = 2$ en $y = -2$. Een functie kent aan elke $x$ echter precies één $y$ toe.',
        'zwei Nullstellen $x = 1 \\pm \\sqrt{1 - a}$': 'twee nulpunten $x = 1 \\pm \\sqrt{1 - a}$',
        'eine (doppelte) Nullstelle $x = 1$': 'één (dubbel) nulpunt $x = 1$',
        'keine Nullstelle': 'geen nulpunt',
        'Diskriminante: $x^2 - 2x + a = 0$ hat $D = 1 - a$.': 'Discriminant: $x^2 - 2x + a = 0$ heeft $D = 4 - 4a$.',
        'zwei Nullstellen $x = 0$ und $x = -a$': 'twee nulpunten $x = 0$ en $x = -a$',
        'eine doppelte Nullstelle $x = 0$': 'één dubbel nulpunt $x = 0$',
        'Ausklammern: $x^2 + ax = x(x + a) = 0$. Die Scheitel $S\\left(-\\tfrac{a}{2} \\mid -\\tfrac{a^2}{4}\\right)$ liegen alle auf der Parabel $y = -x^2$ (gestrichelt).':
            'Buiten haakjes brengen: $x^2 + ax = x(x + a) = 0$. De toppen $T\\left(-\\tfrac{a}{2}, -\\tfrac{a^2}{4}\\right)$ liggen allemaal op de parabool $y = -x^2$ (gestippeld).',
        'zwei Nullstellen $x = \\pm \\tfrac{2}{\\sqrt{k}}$': 'twee nulpunten $x = \\pm \\tfrac{2}{\\sqrt{k}}$',
        'keine Parabel, sondern die Gerade $y = -4$: keine Nullstelle': 'geen parabool, maar de lijn $y = -4$: geen nulpunt',
        'nach unten geöffnet mit dem Scheitel $(0 \\mid -4)$: keine Nullstelle': 'bergparabool met top $(0, -4)$: geen nulpunt',
        '$kx^2 = 4$ hat nur für $k > 0$ Lösungen. Der Fall $k = 0$ muss extra betrachtet werden, weil dann das $x^2$ verschwindet.':
            '$kx^2 = 4$ heeft alleen voor $k > 0$ oplossingen. Het geval $k = 0$ moet apart bekeken worden, omdat dan de $x^2$ verdwijnt.',
        'Zaun an der Mauer': 'Hek langs de muur',
        'Rechteck mit Umfang 24 cm': 'Rechthoek met omtrek 24 cm',
        // book nl-1 mathe11-nl:
        // detektiv ("keine" stands for no zeros, no symmetry, no asymptotes: "geen" fits all three)
        'Graph der gewählten Funktion': 'Grafiek van de gekozen functie', 'Alle aufdecken': 'Alles laten zien', 'aufdecken': 'laten zien',
        'Definitionsbereich': 'Domein', 'Wertebereich': 'Bereik', 'Nullstellen': 'Nulpunten', 'Monotonie': 'Stijgen en dalen',
        'Symmetrie': 'Symmetrie', 'Periodisch?': 'Periodiek?', 'Asymptoten': 'Asymptoten', 'nein': 'nee', 'keine': 'geen',
        // wachstum: Dutch letters, beginwaarde b, toename a (linear), groeifactor g
        'Sparen': 'Sparen', 'Kernzerfall': 'Radioactief verval', 'Eigene Werte': 'Eigen waarden',
        'Lineares und exponentielles Wachstum': 'Lineaire en exponentiële groei', 'Startwert $a$': 'Beginwaarde $b$',
        'linear: Änderung $m$ pro Schritt': 'lineair: toename $a$ per stap', 'exponentiell: Faktor $q$': 'exponentieel: groeifactor $g$',
        'Zeitraum': 'Periode',
        // gerade, parabel (vertex form a(x - p)^2 + q with the top T(p, q)), wurf
        'Gerade durch zwei verschiebbare Punkte': 'Lijn door twee versleepbare punten',
        'Streckfaktor $a$': 'Factor $a$', 'Verschiebung nach rechts $d$': 'Verschuiving naar rechts $p$',
        'Verschiebung nach oben $e$': 'Verschuiving omhoog $q$', 'Parabel mit verschiebbarem Scheitelpunkt': 'Parabool met versleepbare top',
        'Abwurfhöhe $h_0$': 'Beginhoogte $h_0$', 'Abwurfgeschwindigkeit $v_0$': 'Beginsnelheid $v_0$',
        'Höhe beim senkrechten Wurf': 'Hoogte bij een verticale worp', 't in s': 't in s', 'h in m': 'h in m',
        // einheitskreis, sinus (the Dutch form a + b sin(c(x - d))), tageslaenge
        'Abspielen': 'Afspelen', 'Anhalten': 'Stoppen', 'Winkel $\\alpha$': 'Hoek $\\alpha$', 'Einheitskreis und Sinuskurve': 'Eenheidscirkel en sinusoïde',
        'Amplitude $a$': 'Amplitude $b$', 'Faktor $b$ (Periode $\\tfrac{2\\pi}{b}$)': 'Factor $c$ (periode $\\tfrac{2\\pi}{c}$)',
        'Verschiebung $c$ nach rechts': 'Verschuiving $d$ naar rechts', 'Verschiebung $d$ nach oben': 'Evenwichtsstand $a$',
        'Sinusfunktion mit Parametern': 'Sinusfunctie met parameters',
        'Tag des Jahres': 'Dag van het jaar', 't in Tagen': 't in dagen', 'Stunden': 'uren', 'Tageslänge in Dresden': 'Daglengte in Dresden',
        // regression, anscombe
        'Kerze': 'Kaars', 'Bremsweg': 'Remweg', 'Abkühlen': 'Afkoelen', 'Weltbevölkerung': 'Wereldbevolking',
        'Brenndauer in h': 'Brandduur in h', 'Länge in cm': 'Lengte in cm', 'Tempo in km/h': 'Snelheid in km/h',
        'Bremsweg in m': 'Remweg in m', 'Zeit in min': 'Tijd in min', 'ΔT in °C': 'ΔT in °C', 'Jahr': 'Jaar', 'Mrd. Menschen': 'Mld. mensen',
        'Messreihe': 'Meetreeks',
        'Messpunkte und Regressionskurve': 'Meetpunten en regressiekromme', 'Messpunkte lassen sich verschieben': 'Meetpunten zijn versleepbaar',
        'Für ein exponentielles Modell müssen die Werte positiv sein.': 'Voor een exponentieel model moeten de waarden positief zijn.',
        'Datensatz': 'Dataset', 'Anscombe-Quartett': 'Kwartet van Anscombe',
        // umkehr, expgleichung (g^x = a, as the chapter writes it), parameter, graphquiz
        // "Basis $a$" is also the slider of analysis (e) and gy11lk (ablnachdef), whose formulas keep a: the word says
        // "Grondtal $a$", expgleichung gets its g through a rule tied to its label (see the rules of this block)
        'Funktion und Umkehrfunktion, gespiegelt an y = x': 'Functie en inverse functie, gespiegeld in y = x',
        'Basis $a$': 'Grondtal $a$', 'rechte Seite $b$': 'rechterkant $a$', 'Lösen': 'Oplossen',
        'Die Basis muss positiv und von 1 verschieden sein.': 'Het grondtal moet positief en ongelijk aan 1 zijn.',
        'Grundfunktion': 'Basisfunctie', 'Grundfunktion und veränderte Funktion': 'Basisfunctie en veranderde functie',
        'Das ist die Grundfunktion selbst.': 'Dat is de basisfunctie zelf.',
        'Graph, zu dem der Term gesucht ist': 'Grafiek waarbij de formule wordt gezocht', 'Nächster Graph': 'Volgende grafiek',
        // book nl-2 mathe12-nl:
        // book nl-3 mathe13-nl:
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-6 mathefos11-nl:
        // funktion
        'Kurve': 'Kromme',
        'Zieh den türkisen Punkt unten: Die senkrechte Gerade wandert mit. Wie oft trifft sie die Kurve?': 'Sleep het turquoise punt onderaan: de verticale lijn beweegt mee. Hoe vaak snijdt ze de kromme?',
        'Kurve mit verschiebbarer senkrechter Gerade': 'Kromme met een verschuifbare verticale lijn',
        'Ist die Kurve der Graph einer Funktion?': 'Is de kromme de grafiek van een functie?',
        'keine Funktion': 'geen functie',
        'Richtig.': 'Goed.',
        'Nicht ganz.': 'Niet helemaal.',
        'Entscheide mit den Knöpfen. Danach siehst du Definitions- und Wertebereich.': 'Beslis met de knoppen. Daarna zie je het domein en het bereik.',
        // lage: the Dutch line y = ax + b (richtingscoëfficiënt a, startgetal b)
        '$g$: Anstieg $m_1$': '$g$: richtingscoëfficiënt $a_1$',
        '$g$: Achsenabschnitt $n_1$': '$g$: startgetal $b_1$',
        '$h$: Anstieg $m_2$': '$h$: richtingscoëfficiënt $a_2$',
        '$h$: Achsenabschnitt $n_2$': '$h$: startgetal $b_2$',
        'Zwei Geraden und ihre Lage zueinander': 'Twee lijnen en hun onderlinge ligging',
        // parabelschar
        'Parameter': 'Parameter',
        'Schar von Parabeln mit einem hervorgehobenen Mitglied': 'Familie van parabolen met één gemarkeerd lid',
        // ganzrational
        'Faktor $a$': 'Factor $a$',
        'Vielfachheit größer': 'multipliciteit groter', 'Vielfachheit kleiner': 'multipliciteit kleiner',
        'Zieh die Nullstellen auf der $x$-Achse. Vielfachheit 0 nimmt den Linearfaktor heraus.': 'Sleep de nulpunten over de $x$-as. Multipliciteit 0 haalt de lineaire factor weg.',
        'Ganzrationale Funktion mit verschiebbaren Nullstellen': 'Veeltermfunctie met verschuifbare nulpunten',
        'fünffach': 'vijfvoudig', 'sechsfach': 'zesvoudig', 'siebenfach': 'zevenvoudig', 'achtfach': 'achtvoudig', 'neunfach': 'negenvoudig',
        // lage: the example buttons (seg labels, not seen by check.mjs)
        'schneidend': 'snijdend', 'orthogonal': 'loodrecht', 'parallel': 'evenwijdig', 'identisch': 'samenvallend',
        'Funktionenschar': 'Familie van functies',
        'Vielfachheit': 'Multipliciteit', 'einfach': 'enkelvoudig', 'doppelt': 'dubbel', 'dreifach': 'drievoudig', 'vierfach': 'viervoudig',
        // book nl-7 mathefos12-nl:
        // ganzrational (lb2-3): Vielfachheit = multipliciteit, Linearfaktor = lineaire factor
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // potenzfunktion (lb1-2): Polstelle = pool, Vorzeichenwechsel = tekenwisseling (woordenlijst mathegy9-nl)
        'Verwandte zeigen': 'Familie tonen', 'Graph einer Potenzfunktion': 'Grafiek van een machtsfunctie',
        'Nullstelle': 'Nulpunt', 'Polstelle': 'Pool', 'Gemeinsame Punkte': 'Gemeenschappelijke punten',
        'keine, $f$ ist nur für $x \\geq 0$ definiert': 'geen, $f$ is alleen voor $x \\geq 0$ gedefinieerd',
        'achsensymmetrisch zur $y$-Achse, denn $f(-x) = f(x)$': 'symmetrisch in de $y$-as, want $f(-x) = f(x)$',
        'punktsymmetrisch zum Ursprung, denn $f(-x) = -f(x)$': 'puntsymmetrisch in de oorsprong, want $f(-x) = -f(x)$',
        'steigt für $x \\geq 0$': 'stijgend voor $x \\geq 0$', 'steigt überall': 'overal stijgend',
        'fällt für $x < 0$, steigt für $x > 0$': 'dalend voor $x < 0$, stijgend voor $x > 0$',
        'steigt für $x < 0$, fällt für $x > 0$': 'stijgend voor $x < 0$, dalend voor $x > 0$',
        'fällt für $x < 0$ und fällt für $x > 0$': 'dalend voor $x < 0$ en dalend voor $x > 0$',
        'senkrecht $x = 0$, waagerecht $y = 0$': 'verticaal $x = 0$, horizontaal $y = 0$',
        // extremwert (lb1-4): Zielgröße = doelgrootheid, Nebenbedingung = nevenvoorwaarde, Gehege = ren; 'Aufgabe' as in gy6.js
        'Aufgabe': 'Som', 'Seite $x$': 'Zijde $x$', 'MAUER': 'MUUR', 'Flächeninhalt in Abhängigkeit von x': 'Oppervlakte als functie van x',
        'Rechteckiges Gehege an einer Mauer mit 40 m Zaun': 'Rechthoekige ren langs een muur met 40 m hek',
        'Rechteck mit festem Umfang 24 cm': 'Rechthoek met een vaste omtrek van 24 cm',
        'Zielgröße $A = x \\cdot (40 - 2x)$, Nebenbedingung: Zaunlänge $x + (40 - 2x) + x = 40$.':
            'Doelgrootheid $A = x \\cdot (40 - 2x)$, nevenvoorwaarde: lengte van het hek $x + (40 - 2x) + x = 40$.',
        'Scheitelpunktform: $A(x) = -2x^2 + 40x = -2(x - 10)^2 + 200$': 'Topvorm: $A(x) = -2x^2 + 40x = -2(x - 10)^2 + 200$',
        'Maximum: $x = 10\\,\\text{m}$, Breite $20\\,\\text{m}$, $A = 200\\,\\text{m}^2$.': 'Maximum: $x = 10\\,\\text{m}$, breedte $20\\,\\text{m}$, $A = 200\\,\\text{m}^2$.',
        'Such die größte Fläche. Sie liegt am Scheitel der Parabel.': 'Zoek de grootste oppervlakte. Die ligt bij de top van de parabool.',
        'Zielgröße $A = x \\cdot y$, Nebenbedingung $2x + 2y = 24$, also $y = 12 - x$.': 'Doelgrootheid $A = x \\cdot y$, nevenvoorwaarde $2x + 2y = 24$, dus $y = 12 - x$.',
        'Scheitelpunktform: $A(x) = -x^2 + 12x = -(x - 6)^2 + 36$': 'Topvorm: $A(x) = -x^2 + 12x = -(x - 6)^2 + 36$',
        'Maximum: das Quadrat mit $6\\,\\text{cm}$ Seitenlänge, $A = 36\\,\\text{cm}^2$.': 'Maximum: het vierkant met zijde $6\\,\\text{cm}$, $A = 36\\,\\text{cm}^2$.',
        'Welches Rechteck mit Umfang $24\\,\\text{cm}$ hat die größte Fläche?': 'Welke rechthoek met omtrek $24\\,\\text{cm}$ heeft de grootste oppervlakte?',
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // cover (chapter 4.4)
        'Graphen der Grundfunktionen': 'Grafieken van de basisfuncties',
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // potenzfunktion (blf-funktionen, va-funktionen, va-teila2): the table of properties
        'Verwandte zeigen': 'Verwante tonen', 'Graph einer Potenzfunktion': 'Grafiek van een machtsfunctie', 'Exponent': 'Exponent',
        'Nullstelle': 'Nulpunt', 'Polstelle': 'Pool', 'Gemeinsame Punkte': 'Gemeenschappelijke punten',
        'keine, $f$ ist nur für $x \\geq 0$ definiert': 'geen, $f$ is alleen voor $x \\geq 0$ gedefinieerd',
        'achsensymmetrisch zur $y$-Achse, denn $f(-x) = f(x)$': 'symmetrisch in de $y$-as, want $f(-x) = f(x)$',
        'punktsymmetrisch zum Ursprung, denn $f(-x) = -f(x)$': 'puntsymmetrisch in de oorsprong, want $f(-x) = -f(x)$',
        'steigt für $x \\geq 0$': 'stijgend voor $x \\geq 0$', 'steigt überall': 'overal stijgend',
        'fällt für $x < 0$, steigt für $x > 0$': 'dalend voor $x < 0$, stijgend voor $x > 0$',
        'steigt für $x < 0$, fällt für $x > 0$': 'stijgend voor $x < 0$, dalend voor $x > 0$',
        'fällt für $x < 0$ und fällt für $x > 0$': 'dalend voor $x < 0$ en dalend voor $x > 0$',
        '$x = 0$, ohne Vorzeichenwechsel': '$x = 0$, zonder tekenwisseling', '$x = 0$, mit Vorzeichenwechsel': '$x = 0$, met tekenwisseling',
        'senkrecht $x = 0$, waagerecht $y = 0$': 'verticaal $x = 0$, horizontaal $y = 0$',
    },
    phrase: [
        // nl0: the cover of the start page (BGY 11 mathe11) and the helpers of the module (outside every widget; check.mjs funktionen/*)
        // book nl-1 mathe11-nl:
        // parameter: c = 0 in f(c·x)
        ['mit $c = 0$ ist $g(x) = f(0)$ konstant', 'met $c = 0$ is $g(x) = f(0)$ constant'],
        // detektiv
        [' (doppelt)', ' (dubbel)'], ['fallend für ', 'dalend voor '], ['steigend für ', 'stijgend voor '],
        ['achsensymmetrisch zur $y$-Achse', 'symmetrisch in de $y$-as'], ['punktsymmetrisch zum Ursprung', 'puntsymmetrisch in de oorsprong'],
        ['überall steigend', 'overal stijgend'], ['fallend auf ', 'dalend op '], [' und fallend auf ', ' en dalend op '],
        [' (senkrecht) und ', ' (verticaal) en '], ['(waagerecht)', '(horizontaal)'], ['$ und $', '$ en $'],
        ['abwechselnd steigend und fallend', 'afwisselend stijgend en dalend'], ['ja, Periode ', 'ja, periode '],
        ['$ für $x', '$ voor $x'], ['$ mit $k', '$ met $k'],
        // wachstum (the numbers of years, days and steps: rules below)
        ['einfache Zinsen (30 € pro Jahr)', 'enkelvoudige interest (€ 30 per jaar)'], ['Zinseszins (3 % pro Jahr)', 'samengestelde interest (3% per jaar)'],
        ['linear: jeden Tag 6,25 Prozentpunkte weniger', 'lineair: elke dag 6,25 procentpunt minder'],
        ['Jod-131: Halbwertszeit 8 Tage', 'jodium-131: halveringstijd 8 dagen'],
        [' — in jedem Schritt wird mit <b>demselben Faktor</b> multipliziert', ' — bij elke stap wordt met <b>dezelfde factor</b> vermenigvuldigd'],
        [' — in jedem Schritt ', ' — bij elke stap '], ['geht <b>gleich viel</b> weg', 'gaat er <b>evenveel</b> af'],
        ['kommt <b>gleich viel</b> hinzu.', 'komt er <b>evenveel</b> bij.'],
        [', das sind ', ', dat is '], [' % pro Schritt. ', ' % per stap. '],
        ['linear', 'lineair'], ['exponentiell', 'exponentieel'], ['Verdopplungszeit', 'Verdubbelingstijd'], ['Halbwertszeit', 'Halveringstijd'],
        // gerade: y = ax + b
        ['Beide Punkte liegen senkrecht übereinander. Die Gerade $x = ', 'Beide punten liggen verticaal boven elkaar. De lijn $x = '],
        ['$ ist <b>kein</b> Funktionsgraph.', '$ is <b>geen</b> grafiek van een functie.'],
        ['Steigung $m = ', 'Richtingscoëfficiënt $a = '], ['Achsenabschnitt $n = ', 'startgetal $b = '], ['$ (weißer Punkt)', '$ (wit punt)'],
        [' · Nullstelle $x_0 = ', ' · nulpunt $x_0 = '], [' · waagerechte Gerade', ' · horizontale lijn'],
        // parabel
        ['Für $a = 0$ ist der Graph keine Parabel, sondern eine Gerade.', 'Voor $a = 0$ is de grafiek geen parabool, maar een lijn.'],
        ['eine (doppelte) Nullstelle: $x = ', 'één (dubbel) nulpunt: $x = '], ['Nullstellen: $x_1 = ', 'nulpunten: $x_1 = '],
        ['Scheitelpunktform: $f(x) = ', 'Topvorm: $f(x) = '], [' · Scheitel $S(', ' · top $T('], ['Normalform: $f(x) = ', 'Standaardvorm: $f(x) = '],
        // wurf
        ['Höchster Punkt nach $t_S = ', 'Hoogste punt na $t_T = '], ['Aufprall nach $', 'Landing na $'],
        // einheitskreis, sinus, tageslaenge
        ['$ im Bogenmaß · ', '$ in radialen · '], ['Amplitude $|a| = ', 'Amplitude $|b| = '], [' · Periode $p = ', ' · periode $p = '],
        [' · Mittellinie $y = ', ' · evenwichtsstand $y = '], [' · Wertebereich $', ' · bereik $'], ['$ · am ', '$ · op '],
        [' min</b> Tageslicht', ' min</b> daglicht'],
        // regression, anscombe
        ['Wann ist die Kerze abgebrannt?', 'Wanneer is de kaars opgebrand?'], ['Bremsweg bei 150 km/h?', 'Remweg bij 150 km/h?'],
        ['Temperaturunterschied nach 45 min?', 'Temperatuurverschil na 45 min?'], ['Prognose für 2050?', 'Voorspelling voor 2050?'],
        ['Regressionsfunktion: $', 'Regressiefunctie: $'], [' &nbsp;mit $x$ = Jahre seit 1950', ' &nbsp;met $x$ = jaren sinds 1950'],
        ['Bestimmtheitsmaß $R^2 = ', 'Determinatiecoëfficiënt $R^2 = '], ['(passt sehr gut)', '(past heel goed)'], ['(passt gut)', '(past goed)'],
        ['(passt mäßig)', '(past matig)'], [' Das Modell sagt: $f(', ' Het model voorspelt: $f('], ['Regressionsgerade: $', 'Regressielijn: $'],
        ['Datensatz', 'Dataset'],
        // umkehr, expgleichung (the points have their Dutch comma already: js/buch-nl.js)
        ['$ · Der Punkt $P(', '$ · Het punt $P('], ['$ auf $f$ wird zum Punkt $P', '$ op $f$ wordt het punt $P'], ['$ auf $f^{-1}$.', '$ op $f^{-1}$.'],
        ['Keine Lösung: $', 'Geen oplossing: $'], ['Probe: $', 'Controle: $'],
        // parameter ("Der Graph ist …": "De grafiek is …")
        ['gespiegelt an der $x$-Achse', 'gespiegeld in de $x$-as'], ['gespiegelt an der $y$-Achse', 'gespiegeld in de $y$-as'],
        [', in $x$-Richtung mit Faktor ', ', in de $x$-richting met factor '], ['Der Graph ist ', 'De grafiek is '],
        // parameter: the slider labels "$c \cdot f(x)$: strecken in $y$-Richtung"
        [': strecken in $y$-Richtung', ': vermenigvuldigen in de $y$-richting'], [': verschieben in $y$-Richtung', ': verschuiven in de $y$-richting'],
        [': stauchen in $x$-Richtung', ': vermenigvuldigen in de $x$-richting'], [': verschieben in $x$-Richtung', ': verschuiven in de $x$-richting'],
        // book nl-2 mathe12-nl:
        // book nl-3 mathe13-nl:
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-6 mathefos11-nl:
        // funktion: the Dutch domain D_f and range B_f
        ['$ · Bei $x = ', '$ · Bij $x = '],
        ['$ trifft die Senkrechte die Kurve <b>', '$ snijdt de verticale lijn de kromme <b>'],
        ['gar nicht', 'helemaal niet'],
        ['genau einmal', 'precies één keer'],
        ['Jede senkrechte Gerade trifft die Kurve höchstens einmal: eine Funktion. ', 'Elke verticale lijn snijdt de kromme hoogstens één keer: een functie. '],
        ['<span class="b-res">$D = ', '<span class="b-res">$D_f = '],
        ["$, $W = ", "$, $B_f = "],
        // lage: m → a, n → b
        ['Gleicher Anstieg und gleicher Achsenabschnitt: <b>identisch</b>. Jeder Punkt ist gemeinsam.', 'Gelijke richtingscoëfficiënt en gelijk startgetal: <b>samenvallend</b>. Elk punt is gemeenschappelijk.'],
        ['Gleicher Anstieg $m_1 = m_2$, verschiedene Achsenabschnitte: <b>parallel</b>. Es gibt keinen Schnittpunkt.', 'Gelijke richtingscoëfficiënt $a_1 = a_2$, verschillende startgetallen: <b>evenwijdig</b>. Er is geen snijpunt.'],
        ['$m_1 \\cdot m_2 = ', '$a_1 \\cdot a_2 = '],
        ['$: Die Geraden sind <b>orthogonal</b> (senkrecht zueinander).', '$: de lijnen staan <b>loodrecht</b> op elkaar.'],
        ['Verschiedene Anstiege: Die Geraden <b>schneiden</b> sich.', 'Verschillende richtingscoëfficiënten: de lijnen <b>snijden</b> elkaar.'],
        ['$ ergibt $x = \\dfrac{n_2 - n_1}{m_1 - m_2} = ', '$ geeft $x = \\dfrac{b_2 - b_1}{a_1 - a_2} = '],
        ['Gleichsetzen: $', 'Gelijkstellen: $'],
        ['$, also ', '$, dus '],
        [' · Schnittwinkel $', ' · snijhoek $'],
        ['parallel zur $x$-Achse', 'evenwijdig aan de $x$-as'],
        // parabelschar: the top T(p, q)
        ['Nullstellen: $', 'Nulpunten: $'],
        [' · Scheitel $(', ' · top $T('],
        ['$ · keine Nullstelle', '$ · geen nulpunt'],
        // ganzrational
        ['Vorzeichenwechsel, der Graph <b>schneidet</b> die $x$-Achse', 'tekenwisseling, de grafiek <b>snijdt</b> de $x$-as'],
        ['Vorzeichenwechsel, der Graph schneidet die $x$-Achse <b>flach</b> (Sattelpunkt)', 'tekenwisseling, de grafiek snijdt de $x$-as <b>vlak</b> (zadelpunt)'],
        ['kein Vorzeichenwechsel, der Graph <b>berührt</b> die $x$-Achse', 'geen tekenwisseling, de grafiek <b>raakt</b> de $x$-as'],
        ['$ · Grad $', '$ · graad $'],
        ['Für $x \\to +\\infty$ geht $f(x) \\to ', 'Voor $x \\to +\\infty$ gaat $f(x) \\to '],
        ['$, für $x \\to -\\infty$ geht $f(x) \\to ', '$, voor $x \\to -\\infty$ gaat $f(x) \\to '],
        ['Es entscheidet nur der Summand mit der höchsten Potenz: $', 'Alleen de term met de hoogste macht beslist: $'],
        // ganzrational: the multiplicity in the list (KIND)
        ['$: einfach → ', '$: enkelvoudig → '], ['$: doppelt → ', '$: dubbel → '], ['$: dreifach → ', '$: drievoudig → '], ['$: vierfach → ', '$: viervoudig → '], ['$: fünffach → ', '$: vijfvoudig → '], ['$: sechsfach → ', '$: zesvoudig → '],
        // book nl-7 mathefos12-nl:
        // ganzrational
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // potenzfunktion: the pole row "$x = 0$, mit Vorzeichenwechsel"
        [', mit Vorzeichenwechsel', ', met tekenwisseling'], [', ohne Vorzeichenwechsel', ', zonder tekenwisseling'],
        // parabelschar: "$f_a(x) = …$ für $a = 1$" (the same Dutch as analysis.js)
        ['$ für $', '$ voor $'],
        // extremwert: "Jetzt: $A(6) = …$"
        ['Jetzt: $A(', 'Nu: $A('],
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        [/-\\tfrac\{n\}\{m\}/g, '-\\tfrac{b}{a}'],
        // book nl-1 mathe11-nl:
        // tageslaenge: "21. Jun" → "21 jun" with the Dutch short months
        [/(\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)(?![a-zä])/g, (m, d, mo) => d + ' ' + { Jan: 'jan', Feb: 'feb', 'Mär': 'mrt', Apr: 'apr', Mai: 'mei', Jun: 'jun', Jul: 'jul', Aug: 'aug', Sep: 'sep', Okt: 'okt', Nov: 'nov', Dez: 'dec' }[mo]],
        // wachstum: "40 Jahre" → "40 jaar"
        [/^(\d+) (Jahre|Tage|Schritte)$/, (m, n, u) => n + ' ' + ({ Jahre: 'jaar', Tage: 'dagen', Schritte: 'stappen' }[u])],
        [/\. Nach \$([^$]*)\$ (Jahren|Tagen|Schritten) wäre alles verbraucht\./g,
            (m, x, u) => '. Na $' + x + '$ ' + { Jahren: 'jaar', Tagen: 'dagen', Schritten: 'stappen' }[u] + ' zou alles op zijn.'],
        [/(Verdopplungszeit|Halbwertszeit): \$([^$]*)\$ (Jahre|Tage|Schritte)\./g,
            (m, w, x, u) => (w === 'Verdopplungszeit' ? 'Verdubbelingstijd' : 'Halveringstijd') + ': $' + x + '$ ' + { Jahre: 'jaar', Tage: 'dagen', Schritte: 'stappen' }[u] + '.'],
        // parabel
        [/keine Nullstellen: Der Scheitel liegt (über|unter) der \$x\$-Achse und die Parabel ist nach (oben|unten) geöffnet\./g,
            (m, a, b) => 'geen nulpunten: de top ligt ' + (a === 'über' ? 'boven' : 'onder') + ' de $x$-as en het is een ' + (b === 'oben' ? 'dalparabool' : 'bergparabool') + '.'],
        // sinus: the Dutch order a + b sin(c(x - d)), "$f(x) = 2\sin(x) + 3$" → "$f(x) = 3 + 2\sin(x)$"
        [/\$f\(x\) = (-?)((?:\d+(?:\{,\}\d+)?)?\\sin\((?:[^()$]|\([^()$]*\))*\)) ([+-]) (\d+(?:\{,\}\d+)?)\$/g,
            (m, neg, part, s, d) => '$f(x) = ' + (s === '-' ? '-' : '') + d + (neg ? ' - ' : ' + ') + part + '$'],
        // wurf: "… in $8,84\,\text{m}$ Höhe."
        [/\$ in \$([^$]*)\$ Höhe\. /g, (m, h) => '$ op een hoogte van $' + h + '$. '],
        // expgleichung: "2^x ist immer positiv, kann also nie -3 werden."
        [/\^x\$ ist immer positiv, kann also nie \$([^$]*)\$ werden\./g, (m, b) => '^x$ is altijd positief, dus nooit $' + b + '$.'],
        // expgleichung: its base is g (g^x = a), not the a of the word "Basis $a$"; the words are parked as \u0003n\u0004
        // when the rules run (js/buch-nl.js html()), so the rule takes the German or the parked word
        [/(<label class="b-ctrl" for="eg-a">)(?:Basis \$a\$|\u0003\d+\u0004)(?=<\/label>)/g, (m, l) => l + 'Grondtal $g$'],
        // expgleichung, umkehr: logarithms the Dutch way, lg → log, log_a b → ^a log b
        [/\\lg(?![a-z])/g, '\\log'],
        [/\\log_\{([^{}]*)\}\s*/g, '{}^{$1}\\!\\log '], [/\\log_([0-9a-zA-Z])\s*/g, '{}^{$1}\\!\\log '],
        // parameter
        [/in \$([xy])\$-Richtung mit Faktor \$([^$]+)\$ (gestreckt|gestaucht)/g,
            (m, ax, f, w) => 'vermenigvuldigd in de $' + ax + '$-richting met factor $' + f + '$'],
        [/ und mit \$([^$]+)\$ gestreckt/g, (m, f) => ' en vermenigvuldigd met $' + f + '$'],
        [/ und mit \$([^$]+)\$ gestaucht/g, (m, f) => ' en vermenigvuldigd met $' + f + '$'],
        [/um \$([^$]+)\$ nach (links|rechts|oben|unten) verschoben/g,
            (m, c, d) => '$' + c + '$ ' + { links: 'naar links', rechts: 'naar rechts', oben: 'omhoog', unten: 'omlaag' }[d] + ' verschoven'],
        // graphquiz score: "3 richtig" → "3 goed"
        [/^(\d+) richtig$/, (m, n) => n + ' goed'],
        // book nl-2 mathe12-nl:
        // book nl-3 mathe13-nl:
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-6 mathefos11-nl:
        // funktion: "die Kurve <b>2-mal</b>"
        [/<b>(\d+)-mal<\/b>/g, '<b>$1 keer</b>'],
        // book nl-7 mathefos12-nl:
        // ganzrational: the multiplicity in the list "$x = 1$: doppelt → …"
        [/\$: (einfach|doppelt|dreifach|vierfach|fünffach|sechsfach|siebenfach|achtfach|neunfach) → /g, (m, k) => '$: ' + ({ einfach: 'enkelvoudig', doppelt: 'dubbel',
            dreifach: 'drievoudig', vierfach: 'viervoudig', 'fünffach': 'vijfvoudig', sechsfach: 'zesvoudig', siebenfach: 'zevenvoudig', achtfach: 'achtvoudig', neunfach: 'negenvoudig' })[k] + ' → '],
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
