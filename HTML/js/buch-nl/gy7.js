/* js/buch-nl/gy7.js — Dutch for the widgets of js/buch-gy7.js.
 * Loaded by the Dutch editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl4-prep (13.12.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Rules run before the phrases: geometrie.js turns \cdot into \times, so a phrase key is written with \times (a word key
 * keeps the German form). ℕ (with 0) and ℚ⁺ stay as in the German book (woordenlijst.md, mathegy6-nl).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy7', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // the solids and the 3D stage ("Würfel" is a die in other books: the cube is a rule below)
        'Quader': 'Balk', 'Dreiecksprisma': 'Driehoekig prisma', 'Sechseckprisma': 'Zeshoekig prisma', 'Quadratische Pyramide': 'Vierkante piramide',
        'Quadr. Pyramide': 'Vierk. piramide', 'Dreieckspyramide': 'Driehoekige piramide', 'Pyramidenstumpf': 'Afgeknotte piramide', 'Tetraeder': 'Tetraëder',
        'Oktaeder': 'Octaëder', 'Dodekaeder': 'Dodecaëder', 'Ikosaeder': 'Icosaëder', 'Körper in 3D': 'Ruimtefiguur in 3D', 'Ziehen zum Drehen': 'Sleep om te draaien',
        // book nl-11 mathegy7-nl:
        // titelbildgy7
        'Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl':
            'Omslagafbeelding: een cirkel met een rechthoekige driehoek op de middellijn, een piramide in scheve projectie, een icosaëder, een cirkeldiagram en een getallenlijn met een getal en zijn tegengestelde',
        // kreisgerade7 (Passante = lijn buiten de cirkel, Sekante = snijlijn, Tangente = raaklijn, Sehne = koorde; the label of the line
        // follows an arrow, so its capital fits)
        'Passante': 'Lijn buiten de cirkel', 'Sekante': 'Snijlijn', 'Tangente': 'Raaklijn',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            'Sleep de twee punten van de lijn. Komt de afstand $d$ dicht bij de straal $r$, dan klikt de lijn vast als raaklijn.',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': 'Een cirkel met een lijn buiten de cirkel, een snijlijn en een raaklijn',
        'Kreis mit einer verschiebbaren Geraden': 'Cirkel met een lijn die je kunt verschuiven',
        // dreieckkreise7 (the circumcentre is M in Dutch, German U, as in mathegy6-nl: the label and the sentences are rules below;
        // "Kreis" is the aria label of the switch, as in gy6.js)
        'Umkreis': 'Omgeschreven cirkel', 'Inkreis': 'Ingeschreven cirkel', 'Dreieck mit Umkreis': 'Driehoek met omgeschreven cirkel',
        'Dreieck mit Inkreis': 'Driehoek met ingeschreven cirkel', 'Kreis': 'Cirkel',
        'Zieh an den Ecken. In der Nähe von $90^\\circ$ rastet der Winkel an der gezogenen Ecke als rechter Winkel ein.':
            'Sleep de hoekpunten. In de buurt van $90^\\circ$ klikt de hoek bij het hoekpunt dat je sleept vast als rechte hoek.',
        'Die drei': 'De drie', 'Winkelhalbierenden': 'bissectrices',
        'schneiden sich in einem Punkt $U$. Er ist von allen drei Ecken gleich weit entfernt:': 'snijden elkaar in één punt $M$. Dat ligt even ver van alle drie de hoekpunten:',
        'schneiden sich in einem Punkt $I$. Er hat von allen drei <b>Seiten</b> denselben Abstand:': 'snijden elkaar in één punt $I$. Dat heeft tot alle drie de <b>zijden</b> dezelfde afstand:',
        'Das Dreieck ist <b>rechtwinklig</b>: $U$ liegt genau in der Mitte der längsten Seite. Das ist der Satz des Thales von der anderen Seite gesehen.':
            'De driehoek is <b>rechthoekig</b>: $M$ ligt precies in het midden van de langste zijde. Dat is de stelling van Thales, van de andere kant bekeken.',
        'Das Dreieck ist <b>stumpfwinklig</b>: $U$ liegt <b>außerhalb</b> des Dreiecks.': 'De driehoek is <b>stomphoekig</b>: $M$ ligt <b>buiten</b> de driehoek.',
        'Das Dreieck ist <b>spitzwinklig</b>: $U$ liegt <b>innerhalb</b> des Dreiecks.': 'De driehoek is <b>scherphoekig</b>: $M$ ligt <b>binnen</b> de driehoek.',
        'Der Inkreis berührt jede Seite. $I$ liegt immer innerhalb des Dreiecks.': 'De ingeschreven cirkel raakt elke zijde. $I$ ligt altijd binnen de driehoek.',
        'Die drei Ecken liegen fast auf einer Geraden. Zieh eine Ecke weiter weg.': 'De drie hoekpunten liggen bijna op één lijn. Sleep een hoekpunt verder weg.',
        // kreiswinkel7 (Peripheriewinkel = omtrekshoek, Zentriwinkel = middelpuntshoek, Sehnenviereck = koordenvierhoek)
        'Peripheriewinkel': 'Omtrekshoek', 'Sehnenviereck': 'Koordenvierhoek', 'Satz': 'Stelling', 'Zentriwinkel': 'Middelpuntshoek',
        'Beweisidee zeigen': 'Idee van het bewijs',
        'Satz des Thales: Dreieck über dem Durchmesser': 'Stelling van Thales: driehoek op de middellijn',
        'Peripheriewinkel und Zentriwinkel über einem Kreisbogen': 'Omtrekshoek en middelpuntshoek op een cirkelboog',
        'Sehnenviereck mit seinen vier Winkeln': 'Koordenvierhoek met zijn vier hoeken',
        'Die Strecke $\\overline{MC}$ teilt das Dreieck in zwei <b>gleichschenklige</b> Dreiecke, denn $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. Ihre Basiswinkel sind gleich:':
            'Het lijnstuk $\\overline{MC}$ verdeelt de driehoek in twee <b>gelijkbenige</b> driehoeken, want $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. Hun basishoeken zijn gelijk:',
        '$\\alpha$ bei $A$ und bei $C$': '$\\alpha$ bij $A$ en bij $C$', '$\\beta$ bei $B$ und bei $C$': '$\\beta$ bij $B$ en bij $C$',
        '. Winkelsumme: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, also $\\gamma = \\alpha + \\beta = 90^\\circ$.':
            '. Hoekensom: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, dus $\\gamma = \\alpha + \\beta = 90^\\circ$.',
        // konstruktion7 (the circle k is c in Dutch, k1 and k2 are c1 and c2, the auxiliary circle h stays; the steps are whole list items)
        'Tangenten von P': 'Raaklijnen vanuit P', 'Dreieck aus c, α, β': 'Driehoek uit c, α, β', 'Tangenten an zwei Kreise': 'Raaklijnen aan twee cirkels',
        'Konstruktion': 'Constructie', '◀ Zurück': '◀ Terug', 'Weiter ▶': 'Verder ▶',
        'Winkel $\\alpha$': 'Hoek $\\alpha$', 'Winkel $\\beta$': 'Hoek $\\beta$',
        'Konstruktion der Tangenten von einem Punkt an einen Kreis': 'Constructie van de raaklijnen vanuit een punt aan een cirkel',
        'Konstruktion eines Dreiecks aus einer Seite und zwei Winkeln': 'Constructie van een driehoek uit een zijde en twee hoeken',
        'Konstruktion der gemeinsamen Tangenten an zwei Kreise': 'Constructie van de gemeenschappelijke raaklijnen aan twee cirkels',
        'Gegeben sind ein Kreis $k$ um $M$ mit $r = 2$ cm und ein Punkt $P$ außerhalb von $k$.':
            'Gegeven zijn een cirkel $c$ met middelpunt $M$ en $r = 2$ cm en een punt $P$ buiten $c$.',
        'Verbinde $M$ und $P$.': 'Verbind $M$ en $P$.',
        'Konstruiere die Mittelsenkrechte von $\\overline{MP}$: zwei Kreisbögen um $M$ und $P$ mit demselben Radius. Sie schneidet $\\overline{MP}$ im Mittelpunkt $H$.':
            'Construeer de middelloodlijn van $\\overline{MP}$: twee cirkelbogen om $M$ en $P$ met dezelfde straal. Die snijdt $\\overline{MP}$ in het midden $H$.',
        'Zeichne den Kreis um $H$ durch $M$ und $P$, den Thaleskreis über $\\overline{MP}$.': 'Teken de cirkel met middelpunt $H$ door $M$ en $P$: de Thalescirkel op $\\overline{MP}$.',
        'Er schneidet $k$ in $B_1$ und $B_2$. Nach dem Satz des Thales sind die Winkel $\\angle MB_1P$ und $\\angle MB_2P$ rechte Winkel.':
            'Die snijdt $c$ in $B_1$ en $B_2$. Volgens de stelling van Thales zijn de hoeken $\\angle MB_1P$ en $\\angle MB_2P$ recht.',
        'Die Geraden $PB_1$ und $PB_2$ stehen in $B_1$ und $B_2$ senkrecht auf dem Radius: Das sind die beiden Tangenten von $P$ an $k$.':
            'De lijnen $PB_1$ en $PB_2$ staan in $B_1$ en $B_2$ loodrecht op de straal: dat zijn de twee raaklijnen vanuit $P$ aan $c$.',
        'Fertige eine Planfigur an und markiere, was gegeben ist: $c = 6$ cm, $\\alpha$ und $\\beta$. Das ist der Fall WSW.':
            'Maak een schets en markeer wat gegeven is: $c = 6$ cm, $\\alpha$ en $\\beta$. Dat is het geval HZH.',
        'Zeichne die Strecke $\\overline{AB}$ mit $c = 6$ cm.': 'Teken het lijnstuk $\\overline{AB}$ met $c = 6$ cm.',
        'Trage in $A$ den Winkel $\\alpha$ an.': 'Zet in $A$ de hoek $\\alpha$ uit.', 'Trage in $B$ den Winkel $\\beta$ an.': 'Zet in $B$ de hoek $\\beta$ uit.',
        'Die freien Schenkel schneiden sich im Punkt $C$.': 'De vrije benen snijden elkaar in het punt $C$.',
        'Zeichne das Dreieck $ABC$. Probe: Miss $\\gamma$ und vergleiche mit $180^\\circ - \\alpha - \\beta$.':
            'Teken driehoek $ABC$. Controle: meet $\\gamma$ en vergelijk met $180^\\circ - \\alpha - \\beta$.',
        'Gegeben sind $k_1$ um $M_1$ mit $r_1 = 2$ cm und $k_2$ um $M_2$ mit $r_2 = 1$ cm. Gesucht sind die beiden gemeinsamen äußeren Tangenten.':
            'Gegeven zijn $c_1$ met middelpunt $M_1$ en $r_1 = 2$ cm en $c_2$ met middelpunt $M_2$ en $r_2 = 1$ cm. Gevraagd zijn de twee gemeenschappelijke uitwendige raaklijnen.',
        'Zeichne den Hilfskreis $h$ um $M_1$ mit dem Radius $r_1 - r_2 = 1$ cm.': 'Teken de hulpcirkel $h$ met middelpunt $M_1$ en straal $r_1 - r_2 = 1$ cm.',
        'Konstruiere die Tangenten von $M_2$ an $h$ wie bei „Tangenten von P“: Der Thaleskreis über $\\overline{M_1M_2}$ schneidet $h$ in $T_1$ und $T_2$.':
            'Construeer de raaklijnen vanuit $M_2$ aan $h$ zoals bij „Raaklijnen vanuit P”: de Thalescirkel op $\\overline{M_1M_2}$ snijdt $h$ in $T_1$ en $T_2$.',
        'Verlängere $M_1T_1$ und $M_1T_2$ bis zum Kreis $k_1$: die Berührungspunkte $B_1$ und $B_2$.':
            'Verleng $M_1T_1$ en $M_1T_2$ tot aan de cirkel $c_1$: dat geeft de raakpunten $B_1$ en $B_2$.',
        'Verschiebe die Hilfstangenten um $r_2$ nach außen: Die Parallelen durch $B_1$ und $B_2$ sind die gemeinsamen Tangenten. Sie berühren $k_2$ dort, wo der Radius senkrecht auf ihnen steht.':
            'Verschuif de hulpraaklijnen $r_2$ naar buiten: de evenwijdige lijnen door $B_1$ en $B_2$ zijn de gemeenschappelijke raaklijnen. Ze raken $c_2$ daar waar de straal er loodrecht op staat.',
        'Du kannst $P$ verschieben, in jedem Schritt.': 'Je kunt $P$ bij elke stap verschuiven.', 'Du kannst $M_2$ verschieben, in jedem Schritt.': 'Je kunt $M_2$ bij elke stap verschuiven.',
        // the step buttons of konstruktion7, umstellen7 and vorzeichen7 (the same Dutch as in gy6.js, lgs.js; "Alle Schritte" is a rule below)
        'Nächster Schritt': 'Volgende stap', 'Von vorn': 'Opnieuw',
        // zahlengerade7 (Betrag = absolute waarde, Gegenzahl = tegengestelde; "Start" stays)
        'Gegenzahlen': 'Tegengestelde getallen', 'Addieren': 'Optellen', 'Subtrahieren': 'Aftrekken', 'Rechenart': 'Bewerking',
        'erste Zahl $a$': 'eerste getal $a$', 'zweite Zahl $b$': 'tweede getal $b$',
        'Zieh die Punkte $a$ und $b$ auf der Zahlengeraden. Sie rasten in halben Schritten ein.': 'Sleep de punten $a$ en $b$ over de getallenlijn. Ze springen in stappen van een half.',
        'Zahlengerade mit rationalen Zahlen': 'Getallenlijn met rationale getallen', 'Rechnen als Bewegung auf der Zahlengeraden': 'Rekenen als beweging op de getallenlijn',
        'Betrag:': 'Absolute waarde:', ', der Abstand von der Null · Gegenzahl:': ', de afstand tot nul · tegengestelde:', ', gespiegelt an der Null': ', gespiegeld in nul',
        'Eine positive Zahl addieren: nach rechts. Eine negative Zahl addieren: nach links.': 'Een positief getal optellen: naar rechts. Een negatief getal optellen: naar links.',
        // zahlbereiche7 (ℕ with 0 and ℚ⁺ = gebroken getallen, as in mathegy6-nl)
        'Wohin gehört die Zahl?': 'Waar hoort het getal?', 'Nächste Zahl': 'Volgend getal', 'DIE ZAHL': 'HET GETAL',
        '$\\mathbb{Z}$, aber nicht $\\mathbb{N}$': '$\\mathbb{Z}$, maar niet $\\mathbb{N}$', '$\\mathbb{Q}^+$, aber nicht $\\mathbb{N}$': '$\\mathbb{Q}^+$, maar niet $\\mathbb{N}$',
        'nur $\\mathbb{Q}$': 'alleen $\\mathbb{Q}$', 'Nur das Bild': 'Alleen het plaatje', 'Teilmengen': 'Deelverzamelingen', 'Schnittmenge': 'Doorsnede', 'Vereinigung': 'Vereniging', 'Mengen': 'Verzamelingen',
        'rationale Zahlen': 'rationale getallen', 'ganze Zahlen': 'gehele getallen', 'gebrochene Zahlen': 'gebroken getallen', 'natürliche': 'natuurlijke',
        'Mengendiagramm: natürliche, ganze, gebrochene und rationale Zahlen': 'Venndiagram: natuurlijke, gehele, gebroken en rationale getallen',
        'In welchen Teil des Bildes gehört sie? Tippe auf einen Knopf oder ins Bild.': 'In welk deel van het plaatje hoort het? Tik op een knop of in het plaatje.',
        'Die <b>ganzen</b> Zahlen $\\mathbb{Z}$ und die <b>gebrochenen</b> Zahlen $\\mathbb{Q}^+$ überlappen sich. Im Überlapp liegen die <b>natürlichen</b> Zahlen $\\mathbb{N}$. Alles zusammen liegt in den <b>rationalen</b> Zahlen $\\mathbb{Q}$.':
            'De <b>gehele</b> getallen $\\mathbb{Z}$ en de <b>gebroken</b> getallen $\\mathbb{Q}^+$ overlappen elkaar. In de overlap liggen de <b>natuurlijke</b> getallen $\\mathbb{N}$. Alles samen ligt in de <b>rationale</b> getallen $\\mathbb{Q}$.',
        // vorzeichen7 ("Von Zeile zu Zeile …" is a rule below)
        'Multiplizieren': 'Vermenigvuldigen', 'Potenzen': 'Machten', 'Muster': 'Patroon', 'erster Faktor': 'eerste factor', 'Nächste Zeile': 'Volgende regel',
        'positiv': 'positief', 'negativ': 'negatief', 'Die Ergebnisse auf der Zahlengeraden': 'De uitkomsten op de getallenlijn',
        'Wie geht das Muster weiter? Überlege, bevor du die nächste Zeile aufdeckst.': 'Hoe gaat het patroon verder? Denk na voordat je de volgende regel openklapt.',
        'Plus mal minus ergibt minus.': 'Plus keer min geeft min.', 'Minus mal minus ergibt plus. Minus mal plus ergibt minus.': 'Min keer min geeft plus. Min keer plus geeft min.',
        'Gerader Exponent: positiv. Ungerader Exponent: negativ. Denn je zwei Minuszeichen heben sich auf.': 'Even exponent: positief. Oneven exponent: negatief. Want steeds twee mintekens heffen elkaar op.',
        'Vorsicht: $-2^2 = -(2 \\cdot 2) = -4$, aber $(-2)^2 = 4$. Die Klammer entscheidet.': 'Let op: $-2^2 = -(2 \\times 2) = -4$, maar $(-2)^2 = 4$. De haakjes beslissen.',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'Een weegschaal in evenwicht: links drie dozen x en twee gewichten, rechts één doos x en zes gewichten',
        // umstellen7 (the letters u, v = s/t, ϱ = m/V and G stay as in the German book; "Dichte" = dichtheid, as in gy12lk.js)
        'Rechteck': 'Rechthoek', 'Umfang': 'Omtrek', 'Geschwindigkeit': 'Snelheid', 'Formel': 'Formule', '⇄ Seiten tauschen': '⇄ Kanten wisselen',
        'umstellen nach': 'vrijmaken', 'Pyramide': 'Piramide', 'Dichte': 'Dichtheid',
        // prozent7 (geheel G, deel W, percentage p: the letters stay as in the German book, the page names them once; the sentences with
        // numbers are rules below)
        'Grundwert $G$': 'Geheel $G$', 'Prozentsatz $p\\,\\%$': 'Percentage $p\\,\\%$', 'Änderung um': 'Verandering met',
        'Danach um denselben Prozentsatz zurück': 'Daarna hetzelfde percentage terug', 'Balken vor und nach der Änderung': 'Balken voor en na de verandering',
        'Die drei Grundaufgaben:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$':
            'De drie basisopgaven:<br>$W = p\\% \\times G$ · $p\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\%}$',
        'Neuer Wert:': 'Nieuwe waarde:', 'Nicht': 'Niet',
        // diagramm7 (one data set as bar, line or pie chart; the class election gets Dutch names with the same initials; the survey words
        // as in gy6.js)
        'Wie kommst du zur Schule? Umfrage in einer Klasse': 'Hoe kom je naar school? Enquête in een klas', 'Antworten': 'Antwoorden', 'zu Fuß': 'lopend',
        'Fahrrad': 'fiets', 'Bus, Bahn': 'bus, trein', 'Auto': 'auto', 'Klassensprecherwahl: Stimmen': 'Verkiezing klassenvertegenwoordiger: stemmen', 'Stimmen': 'Stemmen',
        'Anna': 'Anouk', 'Ben': 'Bram', 'Dana': 'Daan',
        'Höhe einer Sonnenblume, jede Woche gemessen': 'Hoogte van een zonnebloem, elke week gemeten',
        'Säulendiagramm': 'Staafdiagram', 'Liniendiagramm': 'Lijndiagram', 'Kreisdiagramm': 'Cirkeldiagram', 'Diagramm': 'Diagram',
        'Woche': 'Week', 'Winkel': 'Hoek', 'Anteil': 'Deel', 'weniger': 'minder', 'mehr': 'meer',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'Een lijndiagram past hier niet: de categorieën hebben geen volgorde, en ertussen zijn geen tussenliggende waarden.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'Een cirkeldiagram past hier niet: het laat delen van een geheel zien. De hoogtes van de afzonderlijke weken vormen samen geen zinvol geheel.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'Het lijndiagram past: het laat zien hoe een waarde in de loop van de tijd verandert.',
        // schraegbild7 (Zweitafelbild = aanzichten, Aufriss / Grundriss = vooraanzicht / bovenaanzicht, Rissachse = grondlijn x12,
        // Ordnungslinie = verbindingslijn, wahre Länge = ware lengte; the points keep P′ and P″)
        'Körper': 'Ruimtefiguur', 'Schrägbild': 'Scheve projectie', 'Zweitafelbild': 'Aanzichten', 'Wahre Länge': 'Ware lengte', 'Darstellung': 'Weergave',
        'Kante $b$': 'Ribbe $b$', 'Deckkante $b$': 'Ribbe van het bovenvlak $b$', 'Breite $b$': 'Breedte $b$', 'Grundkante $a$': 'Ribbe van het grondvlak $a$', 'Höhe $h$': 'Hoogte $h$',
        'AUFRISS': 'VOORAANZICHT', 'GRUNDRISS': 'BOVENAANZICHT',
        // faltnetz7
        'Falten': 'Vouwen', '▶ Zusammenfalten': '▶ Dichtvouwen', '◀ Auffalten': '◀ Openvouwen', 'Ein Netz faltet sich zu einem Körper': 'Een uitslag vouwt zich tot een ruimtefiguur',
        // schraegbild7 with data-calc: the materials (G, M, O, u stay German: Doc, 29.11.2026)
        'Stoff': 'Materiaal', 'Fichtenholz': 'Vurenhout', 'Stahl': 'Staal',
        // drittel7
        'Zusammenschieben': 'In elkaar schuiven', '▶ Zusammenschieben': '▶ In elkaar schuiven', '◀ Auseinander': '◀ Uit elkaar',
        'Drei gleiche Pyramiden ergeben einen Würfel': 'Drie gelijke piramides vormen samen een kubus',
        'Der Würfel hat die Kantenlänge $a$. Alle drei Pyramiden haben ihre Spitze in derselben Würfelecke. Jede hat ein Quadrat mit $G = a^2$ als Grundfläche und die Höhe $h = a$.':
            'De kubus heeft ribbe $a$. Alle drie de piramides hebben hun top in hetzelfde hoekpunt van de kubus. Elke piramide heeft een vierkant met $G = a^2$ als grondvlak en de hoogte $h = a$.',
        'Drei gleiche Pyramiden füllen den Würfel: $3 \\cdot V_{\\text{Pyramide}} = a^3$, also':
            'Drie gelijke piramides vullen de kubus: $3 \\times V_{\\text{piramide}} = a^3$, dus',
        '$V_{\\text{Pyramide}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$': '$V_{\\text{piramide}} = \\tfrac13 \\times a^2 \\times a = \\tfrac13 \\times G \\times h$',
        // eckenwinkel7 (regular polygons around one vertex)
        'Dreiecke': 'Driehoeken', 'Quadrate': 'Vierkanten', 'Fünfecke': 'Vijfhoeken', 'Sechsecke': 'Zeshoeken', 'Vieleck': 'Veelhoek', 'Anzahl an der Ecke': 'Aantal in het hoekpunt', 'flach': 'plat',
        'Genau $360^\\circ$: Die Vielecke liegen flach in der Ebene, ein Parkett. Eine Ecke eines Körpers entsteht nicht.':
            'Precies $360^\\circ$: de veelhoeken liggen plat in het vlak, een betegeling. Er ontstaat geen hoekpunt van een ruimtefiguur.',
        'Mehr als $360^\\circ$: Die Vielecke überlappen sich. Daraus lässt sich keine Ecke falten.': 'Meer dan $360^\\circ$: de veelhoeken overlappen elkaar. Daarvan kun je geen hoekpunt vouwen.',
        'Spalten: wie viele Vielecke an einer Ecke. Genau fünf Felder haben ein Häkchen: Es gibt genau fünf platonische Körper.':
            'Kolommen: hoeveel veelhoeken in één hoekpunt. Precies vijf vakjes hebben een vinkje: er zijn precies vijf Platonische lichamen.',
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book nl-11 mathegy7-nl:
        // kreisgerade7 (the label of the line follows an arrow; "$ lang." after the chord is cut by a rule below)
        ['$r = 3\\,\\text{cm}$ · Abstand der Geraden vom Mittelpunkt: $d \\approx ', '$r = 3\\,\\text{cm}$ · afstand van de lijn tot het middelpunt: $d \\approx '],
        ['$d > r$: Die Gerade hat <b>keinen</b> Punkt mit dem Kreis gemeinsam. Sie ist eine ', '$d > r$: de lijn heeft <b>geen</b> punt met de cirkel gemeen → '],
        ['$d = r$: Die Gerade hat <b>genau einen</b> Punkt $B$ mit dem Kreis gemeinsam, den Berührungspunkt. Sie ist eine ',
            '$d = r$: de lijn heeft <b>precies één</b> punt $B$ met de cirkel gemeen, het raakpunt → '],
        ['. Der Radius $\\overline{MB}$ steht senkrecht auf ihr.', '. De straal $\\overline{MB}$ staat loodrecht op de raaklijn.'],
        ['$d < r$: Die Gerade schneidet den Kreis in <b>zwei</b> Punkten $S_1$ und $S_2$. Sie ist eine ', '$d < r$: de lijn snijdt de cirkel in <b>twee</b> punten $S_1$ en $S_2$ → '],
        ['. Die Strecke $\\overline{S_1S_2}$ ist eine <b>Sehne</b>, hier etwa $', '. Het lijnstuk $\\overline{S_1S_2}$ is een <b>koorde</b>, hier ongeveer $'],
        [' Die Sekante geht durch $M$: Die Sehne ist ein Durchmesser.', ' De snijlijn gaat door $M$: de koorde is een middellijn.'],
        // kreiswinkel7: the proof ideas, one piece per line of the widget source
        ['Beweisidee: Der Durchmesser durch $P$ zerlegt die Figur in gleichschenklige Dreiecke mit der Spitze $M$. ',
            'Idee van het bewijs: de middellijn door $P$ verdeelt de figuur in gelijkbenige driehoeken met de top $M$. '],
        ['An jedem ist der Außenwinkel bei $M$ doppelt so groß wie ein Basiswinkel. Liegt $M$ nicht zwischen den Schenkeln, braucht der Beweis eine Fallunterscheidung.',
            'Bij elke driehoek is de buitenhoek bij $M$ twee keer zo groot als een basishoek. Ligt $M$ niet tussen de benen, dan moet het bewijs gevallen onderscheiden.'],
        ['Beweisidee: Die vier Radien zerlegen das Viereck in vier gleichschenklige Dreiecke. Jeder Winkel des Vierecks besteht aus zwei Basiswinkeln. ',
            'Idee van het bewijs: de vier stralen verdelen de vierhoek in vier gelijkbenige driehoeken. Elke hoek van de vierhoek bestaat uit twee basishoeken. '],
        ['$\\alpha + \\gamma$ enthält jeden der vier verschiedenen Basiswinkel genau einmal, ebenso $\\beta + \\delta$. Beide Summen sind also gleich, zusammen $360^\\circ$, jede $180^\\circ$. ',
            '$\\alpha + \\gamma$ bevat elk van de vier verschillende basishoeken precies één keer, net als $\\beta + \\delta$. De twee sommen zijn dus gelijk, samen $360^\\circ$, elk $180^\\circ$. '],
        ['(So einfach geht es, wenn $M$ im Viereck liegt.)', '(Zo eenvoudig gaat het als $M$ binnen de vierhoek ligt.)'],
        // kreiswinkel7: the theorems start with their name in bold (a word key cannot start with <b>)
        ['<b>Satz des Thales:</b> Liegt $C$ auf dem Kreis über dem Durchmesser $\\overline{AB}$, so ist der Winkel bei $C$ ein rechter Winkel.',
            '<b>Stelling van Thales:</b> ligt $C$ op de cirkel met middellijn $\\overline{AB}$, dan is de hoek bij $C$ een rechte hoek.'],
        ['<b>Zentri-Peripheriewinkelsatz:</b> Der Zentriwinkel ist doppelt so groß wie jeder Peripheriewinkel über demselben Bogen. ',
            '<b>Stelling van de middelpuntshoek:</b> de middelpuntshoek is twee keer zo groot als elke omtrekshoek op dezelfde boog. '],
        ['<b>Peripheriewinkelsatz:</b> Alle Peripheriewinkel über demselben Bogen sind gleich groß. Zieh $P$ auf seinem Bogen hin und her.',
            '<b>Stelling van de omtrekshoek:</b> alle omtrekshoeken op dezelfde boog zijn even groot. Sleep $P$ over zijn boog heen en weer.'],
        ['<b>Satz über die Gegenwinkel im Sehnenviereck:</b> In einem Viereck, dessen Ecken auf einem Kreis liegen, ergänzen sich gegenüberliegende Winkel zu $180^\\circ$.',
            '<b>Stelling van de koordenvierhoek:</b> in een vierhoek waarvan de hoekpunten op een cirkel liggen, zijn de overstaande hoeken samen $180^\\circ$.'],
        // konstruktion7: the warning after "$\alpha + \beta = 190^\circ$"
        [': Die freien Schenkel schneiden sich nicht. Ein solches Dreieck gibt es nicht, denn die Winkelsumme im Dreieck beträgt $180^\\circ$.',
            ': de vrije benen snijden elkaar niet. Zo\'n driehoek bestaat niet, want de hoekensom van een driehoek is $180^\\circ$.'],
        // zahlengerade7: order, distance, and adding as a move
        ['b$, denn $', 'b$, want $'], [' liegt weiter <b>links</b>.', ' ligt verder naar <b>links</b>.'], ['Abstand von $a$ und $b$: $', 'Afstand tussen $a$ en $b$: $'],
        ['Start bei $', 'Start bij $'], ['$, dann $', '$, dan $'], ['nach <b>rechts</b>', 'naar <b>rechts</b>'], ['nach <b>links</b>', 'naar <b>links</b>'],
        ['$ gar nicht.', '$: je blijft staan.'],
        ['Eine Zahl subtrahieren heißt ihre <b>Gegenzahl addieren</b>. ', 'Een getal aftrekken betekent het <b>tegengestelde optellen</b>. '],
        ['Minus mal minus: Wer $', 'Min keer min: wie $'], ['$ abzieht, geht nach rechts.', '$ aftrekt, gaat naar rechts.'],
        // zahlbereiche7: why a number belongs to its set, the hint and the set operations
        ['<b>Richtig!</b> $', '<b>Goed!</b> $'], ['eine natürliche Zahl', 'een natuurlijk getal'], [', also natürlich', ', dus natuurlijk'],
        ['der Betrag von $-4$ ist $4$', 'de absolute waarde van $-4$ is $4$'], ['ganz und negativ', 'geheel en negatief'], ['ein Bruch ohne Minuszeichen', 'een breuk zonder minteken'],
        ['zwischen 2 und 3, nicht ganz', 'tussen 2 en 3, niet geheel'], ['negativ und nicht ganz', 'negatief en niet geheel'],
        ['Noch nicht. Tipp: ', 'Nog niet. Tip: '], ['Hat die Zahl ein Minuszeichen, wenn du sie ausrechnest?', 'Heeft het getal een minteken als je het uitrekent?'],
        ['Rechne die Zahl zuerst aus. Ist sie ganz?', 'Reken het getal eerst uit. Is het geheel?'],
        ['<b>Teilmenge:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ und $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Jede natürliche Zahl ist auch eine ganze Zahl, aber nicht umgekehrt: $-3 \\in \\mathbb{Z}$, aber $-3 \\notin \\mathbb{N}$.',
            '<b>Deelverzameling:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ en $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Elk natuurlijk getal is ook een geheel getal, maar niet omgekeerd: $-3 \\in \\mathbb{Z}$, maar $-3 \\notin \\mathbb{N}$.'],
        ['<b>Schnittmenge:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Das sind die Zahlen, die in beiden Mengen liegen: ganz <b>und</b> ohne Minuszeichen.',
            '<b>Doorsnede:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Dat zijn de getallen die in beide verzamelingen liggen: geheel <b>en</b> zonder minteken.'],
        ['<b>Vereinigungsmenge:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ enthält alle Zahlen, die in mindestens einer der beiden Mengen liegen. Das ist noch nicht ganz $\\mathbb{Q}$: $-\\tfrac12$ liegt in keiner von beiden.',
            '<b>Vereniging:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ bevat alle getallen die in minstens één van de twee verzamelingen liggen. Dat is nog niet heel $\\mathbb{Q}$: $-\\tfrac12$ ligt in geen van beide.'],
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', 'Klaar. Met getallen: '], ['. Probe: ', '. Controle: '], ['Stahl, $\\varrho', 'Staal, $\\varrho'], ['Wasser, $\\varrho', 'Water, $\\varrho'],
        // prozent7: the bars, the check, the way back
        ['vorher ', 'vooraf '], ['nachher ', 'achteraf '], ['zurück ', 'terug '], ['Probe: $', 'Controle: $'],
        ['Zurückrechnen auf den Grundwert: $', 'Terugrekenen naar het geheel: $'],
        [' der alte Wert! Die zweiten $', ' de oude waarde! De tweede $'], ['\\,\\%$ beziehen sich auf einen anderen Grundwert.', '\\,\\%$ gaan uit van een ander geheel.'],
        // diagramm7: the chart title in bold above the table (a part that starts with <b> is no word)
        ['Wie kommst du zur Schule? Umfrage in einer Klasse', 'Hoe kom je naar school? Enquête in een klas'],
        ['Klassensprecherwahl: Stimmen', 'Verkiezing klassenvertegenwoordiger: stemmen'], ['Höhe einer Sonnenblume, jede Woche gemessen', 'Hoogte van een zonnebloem, elke week gemeten'],
        // schraegbild7: the counts under the name of the solid, the three representations
        [' · Ecken $', ' · hoekpunten $'], ['$ · Kanten $', '$ · ribben $'], ['$ · Flächen $', '$ · zijvlakken $'],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>Scheve projectie:</b> ribben die naar achteren lopen, teken je onder $45^\\circ$ en <b>half</b> zo lang. Alle andere ribben hebben hun ware lengte. Onzichtbare ribben zijn gestippeld.'],
        ['<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. ',
            '<b>Vooraanzicht</b> (boven): de ruimtefiguur van voren. <b>Bovenaanzicht</b> (onder): van boven. Punten die bij elkaar horen, liggen op een <b>verbindingslijn</b> loodrecht op de grondlijn $x_{12}$. '],
        ['Bezeichnung: $A\'$ im Grundriss, $A\'\'$ im Aufriss.', 'Notatie: $A\'$ in het bovenaanzicht, $A\'\'$ in het vooraanzicht.'],
        ['Die Seitenkante ', 'De opstaande ribbe '],
        [' liegt schräg im Raum. In beiden Rissen erscheint sie <b>verkürzt</b>. Drehe sie im Grundriss um $S\'$, bis sie parallel zur Rissachse liegt: $B_0\'$. ',
            ' staat scheef in de ruimte. In beide aanzichten is ze <b>verkort</b>. Draai haar in het bovenaanzicht om $S\'$ tot ze evenwijdig aan de grondlijn ligt: $B_0\'$. '],
        ['Die Ordnungslinie führt zu $B_0\'\'$. Die Strecke ', 'De verbindingslijn leidt naar $B_0\'\'$. Het lijnstuk '], [' zeigt die <b>wahre Länge</b>.', ' laat de <b>ware lengte</b> zien.'],
        ['Gemessen: $\\overline{SB} \\approx ', 'Gemeten: $\\overline{SB} \\approx '],
        // faltnetz7: Euler with the Dutch letters H, R, Z (hoekpunten, ribben, zijvlakken)
        ['Ecken $e = ', 'Hoekpunten $H = '], ['$ · Kanten $k = ', '$ · ribben $R = '], ['$ · Flächen $f = ', '$ · zijvlakken $Z = '],
        // schraegbild7 with data-calc (h_s stays: the height of a lateral face)
        ['$h_s$ ist die Höhe einer Seitenfläche, hier gemessen: $h_s \\approx ', '$h_s$ is de hoogte van een zijvlak, hier gemeten: $h_s \\approx '],
        ['$: Ergänze den Stumpf zur ganzen Pyramide (Höhe $', '$: maak de afgeknotte piramide weer heel (hoogte $'], ['$ cm) und ziehe die kleine Spitze ab.', '$ cm) en trek de kleine top eraf.'],
        ['Die vier Seitenflächen sind Trapeze mit der Höhe $h_s \\approx ', 'De vier zijvlakken zijn trapezia met de hoogte $h_s \\approx '],
        // eckenwinkel7 ("So ist das <b>Ikosaeder</b> gebaut." is a rule)
        ['Jeder Innenwinkel: $', 'Elke binnenhoek: $'], ['^\\circ$ · an der Ecke: $', '^\\circ$ · in het hoekpunt: $'],
        ['Weniger als $360^\\circ$: Klappt man die Lücke zu, entsteht eine räumliche Ecke. ', 'Minder dan $360^\\circ$: klap je de opening dicht, dan ontstaat een hoekpunt in de ruimte. '],
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // money the Dutch way (prozent7): the euro sign in front, "80 €" → "€ 80" in the labels, "80\,\text{€}" → "\text{€}\,80" in TeX
        // (both need the euro sign, so SVG coordinates are never touched); the amount rule is the one of js/buch-nl/finanz.js:
        // always the whole amount, with or without a thousands point, with a minus ("2892,00 €" once became "2€ 892,00")
        [/(?<![\d.,])([-−]?(?:\d{1,3}(?:[.\u202f\u00a0 ]\d{3})+|\d+)(?:,\d+)?)[ \u00a0]€/g, '€\u00a0$1'],
        [/(\d+(?:\{,\}\d+)?)\\,\\text\{€\}/g, '\\text{€}\\,$1'],
        // "Würfel" is a die in other books (js/buch-nl/stochastik.js): here it is always the cube, as a whole label and between two tags
        [/^Würfel$/, 'Kubus'], [/>Würfel</g, '>Kubus<'],
        // book nl-11 mathegy7-nl:
        // dreieckkreise7: "Die drei <span>Mittelsenkrechten</span> schneiden sich …" - lower case inside the sentence (gy6.js has the
        // button label "Middelloodlijnen"); the circumcentre is M (German U), in the picture and in the formula of the radius
        [/(<span class="g-cy">)Mittelsenkrechten(?=<\/span>)/g, '$1middelloodlijnen'],
        [/(<text class="g-pt"[^>]*>)U(<\/text>)/g, '$1M$2'],
        [/\\overline\{UA\} = \\overline\{UB\} = \\overline\{UC\}/g, '\\overline{MA} = \\overline{MB} = \\overline{MC}'],
        // konstruktion7: "SCHRITT 2 VON 5"; the circle k is c in the picture
        [/SCHRITT (\d+) VON (\d+)/g, 'STAP $1 VAN $2'],
        [/(<text class="g-side"[^>]*>)k(<\/text>)/g, '$1c$2'],
        // the step buttons "Alle Schritte": the row of four buttons of konstruktion7 does not wrap at 390 px, there a short "Alles"
        // (a word would be replaced before the rules run)
        [/(<button type="button" class="b-btn" data-k="all">)Alle Schritte(<\/button><button type="button" class="b-btn" data-k="0">)/g, '$1Alles$2'],
        [/(<button type="button" class="b-btn" data-k="all">)Alle Schritte(?=<\/button>)/g, '$1Alle stappen'],
        // zahlbereiche7: "Richtig: 3 von 5"
        [/Richtig: (\d+) von (\d+)/g, 'Goed: $1 van $2'],
        // vorzeichen7: "Von Zeile zu Zeile wird das Ergebnis um 3 kleiner. Damit das Muster weitergeht, muss $3 \times (-1) = -3$ sein."
        [/Von Zeile zu Zeile wird das Ergebnis um 3 (kleiner|größer)\. Damit das Muster weitergeht, muss \$([^$]+)\$ sein\./g,
            (m, w, f) => 'Van regel tot regel wordt de uitkomst 3 ' + (w === 'kleiner' ? 'kleiner' : 'groter') + '. Wil het patroon doorgaan, dan moet $' + f + '$ zijn.'],
        // umstellen7: the instruction and the buttons "nach $b$" after the label "vrijmaken"
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g,
            'Maak in de formule $$$1$$ de letter $$$2$$ vrij: doe aan <b>beide</b> kanten hetzelfde, tot $$$3$$ alleen staat.'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(<\/button>)/g, '$1$2$3'],
        // prozent7: the hundred square, the values, increase "um" / "auf", the way back
        [/(\d+) von 100 Feldern/g, '$1 van de 100 hokjes'],
        [/^Hunderterfeld mit (\d+) gefärbten Feldern( und Prozentstreifen)?$/, (m, n, s) => 'Honderdveld met ' + n + ' gekleurde hokjes' + (s ? ' en procentstrook' : '')],
        [/Grundwert \$G = ([^$]+)\$ · Prozentsatz \$p\\,\\% = ([^$]+)\$/g, 'Geheel $$G = $1$$ · percentage $$p\\,\\% = $2$$'],
        [/Prozentwert (<span class="g-lam">)\$W = (\d+)\\,\\% \\text\{ von \} /g, 'Deel $1$$W = $2\\,\\% \\text{ van } '],
        [/(Steigerung|Senkung) um \$(\d+)\\,\\%\$ heißt (?:Steigerung|Senkung) <b>auf<\/b> \$(\d+)\\,\\%\$\. Der Faktor ist \$/g,
            (m, k, a, b) => (k === 'Steigerung' ? 'Een toename met' : 'Een afname met') + ' $' + a + '\\,\\%$ betekent ' + (k === 'Steigerung' ? 'een toename' : 'een afname') + ' <b>tot</b> $' + b + '\\,\\%$. De groeifactor is $'],
        [/Danach um \$(\d+)\\,\\%\$ (senken|erhöhen): /g, (m, p, v) => 'Daarna met $' + p + '\\,\\%$ ' + (v === 'senken' ? 'verlagen' : 'verhogen') + ': '],
        // diagramm7: the aria "<title> als Säulendiagramm" and the line under the table
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, c) => ({ Säulendiagramm: 'Staafdiagram', Liniendiagramm: 'Lijndiagram',
            Kreisdiagramm: 'Cirkeldiagram' }[c]) + ': ' + ({ 'Wie kommst du zur Schule? Umfrage in einer Klasse': 'hoe kom je naar school? Enquête in een klas',
            'Klassensprecherwahl: Stimmen': 'verkiezing klassenvertegenwoordiger, stemmen', 'Höhe einer Sonnenblume, jede Woche gemessen': 'hoogte van een zonnebloem, elke week gemeten' }[t] || t)],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 % = 360°\. Im Kreisdiagramm gehören zu 1 % genau 3,6°\./g,
            (m, n, u) => 'Samen: ' + n + (u === 'Antworten' ? ' antwoorden' : ' stemmen') + ' = 100 % = 360°. In het cirkeldiagram hoort bij 1 % precies 3,6°.'],
        // schraegbild7: aria "Quader im Schrägbild"
        [/^(.+) im (Schrägbild|Zweitafelbild)$/, (m, b, v) => ({ 'Würfel': 'Kubus', 'Kubus': 'Kubus', 'Quader': 'Balk', 'Dreiecksprisma': 'Driehoekig prisma', 'Sechseckprisma': 'Zeshoekig prisma',
            'Quadratische Pyramide': 'Vierkante piramide', 'Dreieckspyramide': 'Driehoekige piramide', 'Pyramidenstumpf': 'Afgeknotte piramide' }[b] || b) +
            (v === 'Schrägbild' ? ' in scheve projectie' : ' in vooraanzicht en bovenaanzicht')],
        // faltnetz7: "6 Vierecke", "1 Viereck, 4 Dreiecke" after the name, Euler's H − R + Z, the sentence about the regular solids
        [/(\d+) (Dreiecke?|Vierecke?|Fünfecke?|Sechsecke?)(?=, |<\/p>)/g, (m, n, w) => n + ' ' + ({ 'Dreieck': 'driehoek', 'Dreiecke': 'driehoeken', 'Viereck': 'vierhoek',
            'Vierecke': 'vierhoeken', 'Fünfeck': 'vijfhoek', 'Fünfecke': 'vijfhoeken', 'Sechseck': 'zeshoek', 'Sechsecke': 'zeshoeken' }[w])],
        [/\$e - k \+ f = /g, '$H - R + Z = '],
        [/Alle Flächen sind gleiche regelmäßige (Dreiecke|Vierecke|Fünfecke|Sechsecke), an jeder Ecke stoßen (\d+) zusammen\./g, (m, w, n) => 'Alle zijvlakken zijn gelijke ' +
            { 'Dreiecke': 'gelijkzijdige driehoeken', 'Vierecke': 'vierkanten', 'Fünfecke': 'regelmatige vijfhoeken', 'Sechsecke': 'regelmatige zeshoeken' }[w] + '; in elk hoekpunt komen er ' + n + ' samen.'],
        // schraegbild7 with data-calc (the output ends with "Masse aus …"): V_groß, V_klein, then the material of the mass
        [/\\text\{groß\}/g, '\\text{groot}'],
        [/Masse aus (Fichtenholz|Glas|Stahl) \(/g, (m, s) => 'Massa in ' + { 'Fichtenholz': 'vurenhout', 'Glas': 'glas', 'Stahl': 'staal' }[s] + ' ('],
        // eckenwinkel7: "So ist das <b>Ikosaeder</b> gebaut." (the cube may already be "Kubus" from the rule above), the gap, the aria
        [/So ist (?:der|das) <b>([^<]+)<\/b> gebaut\./g, (m, s) => 'Zo is de <b>' + ({ 'Tetraeder': 'tetraëder', 'Würfel': 'kubus',
            'Kubus': 'kubus', 'Oktaeder': 'octaëder', 'Dodekaeder': 'dodecaëder', 'Ikosaeder': 'icosaëder' }[s] || s) + '</b> opgebouwd.'],
        [/>Lücke (\d+)°</g, '>Opening $1°<'],
        [/^(\d+) regelmäßige (\d+)-Ecke an einer Ecke$/, (m, n, k) => n + ' regelmatige ' + k + '-hoeken in één hoekpunt'],
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
    ]
});
