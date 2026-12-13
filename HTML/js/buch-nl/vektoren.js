/* js/buch-nl/vektoren.js — Dutch for the widgets of js/buch-vektoren.js.
 * Loaded by the Dutch editions right after js/buch-vektoren.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('vektoren', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // book nl-2 mathe12-nl:
        // the 3D stage and the coordinate inputs: Vektor = vector, Punkt = punt, points with commas as in Dutch schools, also the
        // bars between the inputs "( 2 | -1 | 1 )"
        'Räumliches Koordinatensystem': 'Assenstelsel in de ruimte', 'Ziehen zum Drehen': 'Sleep om te draaien', 'Beispiele:': 'Voorbeelden:', '|': ',',
        // raum-hero, raum3d (lb5-1): Ortsvektor = plaatsvector, Verbindungsvektor = verbindingsvector, Betrag = lengte,
        // Mittelpunkt = midden M, Nullvektor = nulvector, Vielfaches = veelvoud
        'Räumliches Koordinatensystem mit einem Punkt und seinem Ortsvektor': 'Assenstelsel in de ruimte met een punt en zijn plaatsvector',
        'Punkte und Verbindungsvektor': 'Punten en verbindingsvector', 'Summe und Differenz': 'Som en verschil', 'Vielfaches': 'Veelvoud',
        'Was wird gezeigt?': 'Wat wordt er getoond?', 'Mittelpunkt M zeigen': 'Midden M tonen', 'Summe oder Differenz': 'Som of verschil',
        'Faktor $r$': 'Factor $r$',
        // skalarprodukt, viereck3d (lb5-2): Skalarprodukt = inproduct (written a · b, rule below), orthogonal = loodrecht, spitz /
        // stumpf = scherp / stomp, Raute = ruit, Viereck = vierhoek
        'spitzer Winkel': 'scherpe hoek', 'orthogonal': 'loodrecht', 'stumpfer Winkel': 'stompe hoek', 'parallel': 'evenwijdig',
        'Parallelogramm': 'Parallellogram', 'Rechteck': 'Rechthoek', 'Raute': 'Ruit', 'Quadrat': 'Vierkant', 'Trapez': 'Trapezium',
        // book nl-3 mathe13-nl:
        // gerade3d, ebene3d, geradenlage (wp1-1, wp1-2): Gerade = lijn, Ebene = vlak, Parametergleichung = vectorvoorstelling, Stützvektor =
        // steunvector, Richtungsvektor = richtingsvector, Normalenvektor = normaalvector, Vektorprodukt = uitproduct, Koordinatenform =
        // vergelijking van het vlak, Spurpunkte = snijpunten met de coördinaatvlakken / met de assen; two lines: identisch = samenvallend,
        // schneidend = snijdend, windschief = kruisend, parallel = evenwijdig (nl-2)
        'Parameter $t$': 'Parameter $t$', 'Ebene und Normalenvektor': 'Vlak en normaalvector', 'Liegt der Punkt in E?': 'Ligt het punt in E?',
        'Gerade schneidet Ebene': 'Lijn snijdt vlak', 'identisch': 'samenvallend', 'schneidend': 'snijdend', 'windschief': 'kruisend',
        // pyramide (wp1-3): Grundfläche G = grondvlak G, Mantel M = manteloppervlakte M, Oberfläche O = totale oppervlakte O, Volumen V = inhoud V, Spitze = top
        'Pyramide': 'Piramide', 'Prisma (schief möglich)': 'Prisma (ook scheef)', 'Körper': 'Ruimtefiguur', 'Grundkante $a$': 'Ribbe van het grondvlak $a$',
        'Höhe $h$': 'Hoogte $h$', 'Verschiebung der Spitze in $x$': 'Verschuiving van de top in $x$',
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-7 mathefos12-nl:
        // gerade3d, geradenlage, ebene3d (lb1-2, lb1-3): Gerade = lijn, Ebene = vlak, Richtungsvektor = richtingsvector, Stützpunkt =
        // steunpunt, Normalenvektor = normaalvector, Spurpunkte = snijpunten met de coördinaatvlakken / met de assen; two lines:
        // identisch = samenvallend, (echt) parallel = evenwijdig, schneidend = snijdend, windschief = kruisend; the names g, h, E stay
        // as the widgets draw them
        // pyramide (lb1-4): Grundfläche G = grondvlak, Mantel = mantel, Oberfläche O = totale oppervlakte, Spitze = top, Volumen = inhoud
        // kreuzprodukt (lb1-3): Vektorprodukt = uitproduct, Flächeneinheiten = oppervlakte-eenheden
        'zwei Vektoren': 'twee vectoren', 'Dachfläche': 'Dakvlak', 'in der x-y-Ebene': 'in het x-y-vlak', 'Dreieck': 'Driehoek', 'Welche Fläche?': 'Welke oppervlakte?',
        // lot3d (lb1-4, fhr): Lotfußpunkt = voetpunt van de loodlijn, Lotgerade = loodlijn, Spiegelpunkt = spiegelpunt
        'Punkt über E': 'Punt boven E', 'Ursprung': 'Oorsprong', 'Punkt unter E': 'Punt onder E', 'Punkt in E': 'Punt in E',
        'Spiegelpunkt P′ zeigen': 'Spiegelpunt P′ tonen', 'Konstante $d$ in $\\vec{n} \\circ \\vec{x} = d$': 'Constante $d$ in $\\vec{n} \\cdot \\vec{x} = d$',
        'Der Normalenvektor darf nicht der Nullvektor sein.': 'De normaalvector mag niet de nulvector zijn.',
        '$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$.': '$t = 0$: het punt $P$ ligt zelf in het vlak, zijn afstand is $0$.',
        // zentralprojektion (wb3): Zentralprojektion = centrale projectie, Fluchtpunkt = verdwijnpunt (V), Bildebene = beeldvlak
        'Abstand des Auges $a$': 'Afstand van het oog $a$', 'Fluchtlinien zeigen': 'Vluchtlijnen tonen', 'Horizont': 'Horizon',
        'Zieh den Fluchtpunkt V. Er liegt auf dem Horizont in Augenhöhe.': 'Sleep het verdwijnpunt V. Het ligt op de horizon, op ooghoogte.',
        'Zentralprojektion eines Quaders und einer Pfostenreihe mit Fluchtpunkt': 'Centrale projectie van een balk en een rij palen met verdwijnpunt',
        // book nl-8 mathegy12-nl:
        // winkel3d (lb7-2): Schnittwinkel = snijhoek, Gerade = lijn, Ebene = vlak, Normalenvektor = normaalvector
        'Gerade – Gerade': 'Lijn – lijn', 'Gerade – Ebene': 'Lijn – vlak', 'Ebene – Ebene': 'Vlak – vlak', 'stumpfe Vektoren': 'stompe vectoren',
        'schräg': 'schuin', 'Dach und Boden': 'Dak en grond', 'Welcher Winkel?': 'Welke hoek?',
        // book nl-9 mathegy11-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // book nl-2 mathe12-nl:
        // raum3d
        ['Ortsvektoren $\\vec{OA} = ', 'Plaatsvectoren $\\vec{OA} = '], ['$ · Verbindungsvektor $\\vec{AB}', '$ · verbindingsvector $\\vec{AB}'],
        ['Länge: $|\\vec{AB}|', 'Lengte: $|\\vec{AB}|'],
        ['Mittelpunkt: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, also $', 'Midden: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, dus $'],
        ['Subtrahieren heißt: den Gegenvektor $-\\vec{b}$ anhängen.', 'Aftrekken betekent: de tegengestelde vector $-\\vec{b}$ erachter zetten.'],
        ['Addieren heißt: $\\vec{b}$ an die Spitze von $\\vec{a}$ hängen. Die Summe ist die Diagonale des Parallelogramms.',
            'Optellen betekent: $\\vec{b}$ aan de punt van $\\vec{a}$ zetten. De som is de diagonaal van het parallellogram.'],
        ['Ein negativer Faktor dreht die Richtung um.', 'Een negatieve factor keert de richting om.'], ['Mit $r = 0$ entsteht der Nullvektor.', 'Met $r = 0$ ontstaat de nulvector.'],
        [' Die Länge wird mit $|r| = ', ' De lengte wordt vermenigvuldigd met $|r| = '], ['$ multipliziert: $|r', '$: $|r'],
        // skalarprodukt, viereck3d
        ['$ und $', '$ en $'], [', also $', ', dus $'], [' (stumpf: das Skalarprodukt ist negativ)', ' (stomp: het inproduct is negatief)'],
        [' (spitz: das Skalarprodukt ist positiv)', ' (scherp: het inproduct is positief)'], [' (parallel, gleiche Richtung)', ' (evenwijdig, dezelfde richting)'],
        ['Mit dem Nullvektor gibt es keinen Winkel.', 'Met de nulvector is er geen hoek.'],
        ['kein ebenes Viereck: Die vier Punkte liegen nicht in einer Ebene.', 'geen vlakke vierhoek: de vier punten liggen niet in één vlak.'],
        ['ein <b>Quadrat</b>', 'een <b>vierkant</b>'], ['ein <b>Rechteck</b>', 'een <b>rechthoek</b>'], ['eine <b>Raute</b>', 'een <b>ruit</b>'],
        ['ein <b>Parallelogramm</b>', 'een <b>parallellogram</b>'], ['ein <b>Trapez</b> (ein Paar paralleler Seiten)', 'een <b>trapezium</b> (één paar evenwijdige zijden)'],
        ['ein allgemeines Viereck', 'een willekeurige vierhoek'], ['$: gegenüberliegende Seiten parallel und gleich lang', '$: overstaande zijden evenwijdig en even lang'],
        ['$: rechter Winkel bei $A$', '$: rechte hoek bij $A$'], ['$: benachbarte Seiten gleich lang', '$: aanliggende zijden even lang'],
        ['$: Diagonalen senkrecht zueinander', '$: diagonalen loodrecht op elkaar'], ['$ABCD$ ist ', '$ABCD$ is '],
        // book nl-3 mathe13-nl:
        // gerade3d (the point rules of js/buch-nl.js have already written the points with commas)
        ['Der Richtungsvektor darf nicht der Nullvektor sein.', 'De richtingsvector mag niet de nulvector zijn.'],
        ['Punktprobe für $Q(', 'Puntcontrole voor $Q('], ['Alle Zeilen liefern $t = ', 'Alle rijen geven $t = '], ['$, also <b>$Q \\in g$</b>.', '$, dus <b>$Q \\in g$</b>.'],
        ['Die Zeilen liefern verschiedene Werte für $t$, also <b>$Q \\notin g$</b>.', 'De rijen geven verschillende waarden voor $t$, dus <b>$Q \\notin g$</b>.'],
        ['Spurpunkte: keine', 'Snijpunten met de coördinaatvlakken: geen'], ['Spurpunkte: ', 'Snijpunten met de coördinaatvlakken: '],
        // ebene3d (u ∘ v is already u · v by the rule of nl-2); the plane keeps the German letter E (wp1-1 … wp1-3)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel, sie spannen keine Ebene auf.', '$\\vec{u}$ en $\\vec{v}$ zijn evenwijdig, ze spannen geen vlak op.'],
        ['Normalenvektor $\\vec{n}', 'Normaalvector $\\vec{n}'], ['$ · Koordinatenform: $', '$ · vergelijking van het vlak: $'],
        ['Spurpunkte mit den Achsen: ', 'Snijpunten met de assen: '], ['Punktprobe: $', 'Puntcontrole: $'],
        ['$: <b>$Q$ liegt in $E$</b>.', '$: <b>$Q$ ligt in $E$</b>.'], ['$: <b>$Q$ liegt nicht in $E$</b>. Abstand $\\approx ', '$: <b>$Q$ ligt niet in $E$</b>. Afstand $\\approx '],
        ['$: Die Gerade ist parallel zur Ebene ', '$: de lijn is evenwijdig aan het vlak '], ['und liegt in ihr.', 'en ligt erin.'], ['und schneidet sie nicht.', 'en snijdt het niet.'],
        ['Einsetzen von $g$ in $E$: $t = ', 'Invullen van $g$ in $E$: $t = '], ['$, Schnittpunkt $S(', '$, snijpunt $S('], ['$ · Schnittwinkel: $', '$ · hoek: $'],
        // geradenlage
        ['Richtungsvektoren dürfen nicht der Nullvektor sein.', 'Richtingsvectoren mogen niet de nulvector zijn.'],
        ['Die Richtungsvektoren sind parallel ($\\vec{v} = ', 'De richtingsvectoren zijn evenwijdig ($\\vec{v} = '],
        ['Der Stützpunkt $Q$ liegt auf $g$: <b>identisch</b>.', 'Het steunpunt $Q$ ligt op $g$: <b>samenvallend</b>.'],
        ['Der Stützpunkt $Q$ liegt nicht auf $g$: <b>echt parallel</b>.', 'Het steunpunt $Q$ ligt niet op $g$: <b>evenwijdig en niet samenvallend</b>.'],
        ['Nicht parallel. Gleichsetzen ergibt $t = ', 'Niet evenwijdig. Gelijkstellen geeft $t = '], ['$: <b>schneidend</b> im Punkt $S(', '$: <b>snijdend</b> in het punt $S('],
        ['Nicht parallel und das Gleichungssystem hat keine Lösung: <b>windschief</b>. Kürzester Abstand (rot gestrichelt) $\\approx ',
            'Niet evenwijdig en het stelsel heeft geen oplossing: <b>kruisend</b>. Kortste afstand (rood gestippeld) $\\approx '],
        // pyramide
        ['Grundfläche $G = ', 'Grondvlak $G = '], ['$, Spitze $S(', '$, top $S('], ['$, Höhe $h = ', '$, hoogte $h = '], ['$ (rot)', '$ (rood)'],
        ['Volumen $V = ', 'Inhoud $V = '],
        ['$ · Mantel (4 Dreiecke, je $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx ', '$ · manteloppervlakte (4 driehoeken, elk $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx '],
        [' · Mantel (4 Parallelogramme, je $|\\vec{a} \\times \\vec{w}|$) $\\approx ', ' · manteloppervlakte (4 parallellogrammen, elk $|\\vec{a} \\times \\vec{w}|$) $\\approx '],
        ['$ (Prinzip von Cavalieri: auch schief)', '$ (principe van Cavalieri: ook scheef)'],
        ['Oberfläche $O = ', 'Totale oppervlakte $O = '],
        ['$ · Verschiebst du die Spitze waagerecht, bleibt das Volumen gleich, der Mantel nicht.', '$ · Verschuif je de top horizontaal, dan blijft de inhoud gelijk, de manteloppervlakte niet.'],
        ['$, Verschiebung der Deckfläche $\\vec{w} = ', '$, verschuiving van het bovenvlak $\\vec{w} = '],
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-7 mathefos12-nl:
        // gerade3d (the point rules have already written the points with commas)
        // ebene3d
        // geradenlage
        ['Nicht parallel und das Gleichungssystem hat keine Lösung: <b>windschief</b>. Kürzester Abstand (rot gestrichelt) $\\approx ',
            'Niet evenwijdig en het stelsel heeft geen oplossing: <b>kruisend</b>. Kortste afstand (rood gestippeld) $\\approx '],
        // pyramide
        // kreuzprodukt
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel: Das Vektorprodukt ist der Nullvektor, sie spannen keine Fläche auf.',
            '$\\vec{u}$ en $\\vec{v}$ zijn evenwijdig: het uitproduct is de nulvector, ze spannen geen vlakdeel op.'],
        ['Probe: $(\\vec{u}', 'Controle: $(\\vec{u}'], ['$: Das Vektorprodukt steht senkrecht auf beiden Vektoren', '$: het uitproduct staat loodrecht op beide vectoren'],
        [' (im Bild verkürzt gezeichnet)', ' (in de figuur verkort getekend)'],
        ['Parallelogramm: $A = ', 'Parallellogram: $A = '], ['Dreieck: $A = ', 'Driehoek: $A = '], [' Flächeneinheiten', ' oppervlakte-eenheden'],
        // lot3d
        ['$ · Lotgerade $l\\colon \\vec{x} = ', '$ · loodlijn $l\\colon \\vec{x} = '], ['$ in $E$ einsetzen: $', '$ invullen in $E$: $'], ['$, also $t = ', '$, dus $t = '],
        ['$ · Lotfußpunkt $F(', '$ · voetpunt van de loodlijn $F('], ['Abstand: $', 'Afstand: $'], ['$ · ohne Lotfußpunkt: $\\dfrac{|', '$ · zonder voetpunt: $\\dfrac{|'],
        ['Spiegelpunkt: $t$ verdoppeln, $', 'Spiegelpunt: $t$ verdubbelen, $'], ['$, also $P\'(', '$, dus $P\'('],
        // zentralprojektion
        ['Fluchtpunkt $V(', 'Verdwijnpunt $V('], [')$ · Bildebene vor dem Quader, Auge im Abstand $a = ', ')$ · beeldvlak voor de balk, oog op afstand $a = '], ['$ davor', '$ ervoor'],
        ['Alle Kanten, die in die Tiefe laufen, treffen sich in $V$. Kanten parallel zur Bildebene bleiben parallel und behalten ihr Verhältnis.',
            'Alle ribben die de diepte in lopen, komen samen in $V$. Ribben evenwijdig aan het beeldvlak blijven evenwijdig en houden hun verhouding.'],
        ['Ein Pfosten in der Tiefe $z$ erscheint mit dem Faktor $\\dfrac{a}{a + z}$: bei $z = 8$ also $\\dfrac{',
            'Een paal op diepte $z$ verschijnt met de factor $\\dfrac{a}{a + z}$: bij $z = 8$ dus $\\dfrac{'],
        ['$ so hoch wie vorn.', '$ zo hoog als vooraan.'],
        // book nl-8 mathegy12-nl:
        // winkel3d
        ['Der Nullvektor hat keine Richtung, er liefert keinen Winkel.', 'De nulvector heeft geen richting; hij levert geen hoek.'],
        ['Die Richtungsvektoren sind parallel: Die Geraden sind parallel oder identisch, sie schneiden sich nicht unter einem Winkel.', 'De richtingsvectoren zijn evenwijdig: de lijnen zijn evenwijdig of vallen samen; ze snijden elkaar niet onder een hoek.'],
        ['Die Vektoren selbst schließen $', 'De vectoren zelf sluiten $'], ['$ ein, also einen stumpfen Winkel. Die Geraden bilden den spitzen Nebenwinkel $180^\\circ - ', '$ in, dus een stompe hoek. De lijnen vormen de scherpe nevenhoek $180^\\circ - '],
        ['$; dafür steht der Betrag im Zähler.', '$; daarvoor staat de absolute waarde in de teller.'],
        ['Das Skalarprodukt ist $0$: Die Geraden schneiden sich senkrecht.', 'Het inproduct is $0$: de lijnen snijden elkaar loodrecht.'],
        ['Das Skalarprodukt ist positiv, der Winkel zwischen den Vektoren ist schon spitz.', 'Het inproduct is positief; de hoek tussen de vectoren is al scherp.'],
        ['Winkel zwischen $\\vec{u}$ und dem Normalenvektor: $\\cos\\alpha = ', 'Hoek tussen $\\vec{u}$ en de normaalvector: $\\cos\\alpha = '],
        ['Der Winkel zur Ebene ergänzt ihn zu $90^\\circ$: $\\sin\\varphi', 'De hoek met het vlak vult hem aan tot $90^\\circ$: $\\sin\\varphi'],
        ['. Das Skalarprodukt ist $0$: $g$ ist parallel zu $E$ oder liegt in $E$.', '. Het inproduct is $0$: $g$ is evenwijdig aan $E$ of ligt in $E$.'],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$.', '. $\\vec{u}$ is een veelvoud van $\\vec{n}$: $g$ staat loodrecht op $E$.'],
        ['. Gelb gestrichelt: die Projektion von $g$ in die Ebene.', '. Geel gestippeld: de projectie van $g$ op het vlak.'],
        ['Die Normalenvektoren sind parallel: Die Ebenen sind parallel oder identisch.', 'De normaalvectoren zijn evenwijdig: de vlakken zijn evenwijdig of vallen samen.'],
        ['Weiß: die Schnittgerade $s$ mit dem Richtungsvektor $\\vec{n}_1 \\times \\vec{n}_2 = ', 'Wit: de snijlijn $s$ met de richtingsvector $\\vec{n}_1 \\times \\vec{n}_2 = '],
        ['$. Gemessen wird der Winkel senkrecht zu ihr, zwischen den beiden farbigen Linien in den Ebenen.', '$. De hoek wordt loodrecht daarop gemeten, tussen de twee gekleurde lijnen in de vlakken.'],
        // book nl-9 mathegy11-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-2 mathe12-nl:
        // the coordinate inputs: aria-label "Vektor a, x-Koordinate" / "Punkt A, y-Koordinate"
        [/^(Vektor|Punkt) (\S+), ([xyz])-Koordinate$/, (m, w, n, ax) => (w === 'Vektor' ? 'Vector ' : 'Punt ') + n + ', ' + ax + '-coördinaat'],
        // the inner product is a · b in Dutch schools, German a ∘ b: every " \circ " between two terms; degrees "^\circ" have no
        // space before and stay
        [/ \\circ /g, ' \\cdot '],
        // book nl-3 mathe13-nl:
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-7 mathefos12-nl:
        // book nl-8 mathegy12-nl:
        // book nl-9 mathegy11-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-23 mathegy12lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
