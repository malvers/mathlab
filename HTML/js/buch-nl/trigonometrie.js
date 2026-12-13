/* js/buch-nl/trigonometrie.js — Dutch for the widgets of js/buch-trigonometrie.js.
 * Loaded by the Dutch editions right after js/buch-trigonometrie.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('trigonometrie', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // Geo (the canvas of the triangle widgets)
        'Geometrische Figur': 'Meetkundige figuur', 'Dreieck': 'Driehoek',
        // messkurve (MESS): the four measurements; 'Jahr' = 'Jaar' as in js/buch-nl/funktionen.js, the unit "Jahre" is a rule below
        'Ebbe und Flut': 'Eb en vloed', 'Riesenrad': 'Reuzenrad', 'EKG': 'ECG', 'Sonnenflecken': 'Zonnevlekken',
        'Wasserstand in m': 'Waterstand in m', 'Höhe in m': 'Hoogte in m', 'Spannung in mV': 'Spanning in mV', 'Jahr': 'Jaar', 'Fleckenzahl': 'Aantal vlekken',
        'Wasserstand an einem Pegel an der Nordsee, bezogen auf das mittlere Niveau (vereinfachte Werte).':
            'Waterstand bij een peilschaal aan de Noordzee, ten opzichte van het gemiddelde niveau (vereenvoudigde waarden).',
        'Höhe einer Gondel über dem Boden: Das Rad hat 50 m Durchmesser, die Achse liegt 27 m hoch, eine Umdrehung dauert 20 Minuten.':
            'Hoogte van een gondel boven de grond: het rad heeft een middellijn van 50 m, de as ligt op 27 m hoogte, één omwenteling duurt 20 minuten.',
        'Ein Elektrokardiogramm zeichnet die elektrische Spannung am Herzen auf (vereinfachte Kurve). Periodisch, aber keine Sinuskurve.':
            'Een elektrocardiogram registreert de elektrische spanning van het hart (vereenvoudigde kromme). Periodiek, maar geen sinusoïde.',
        'Monatsmittel der Sonnenflecken als geglättetes Modell mit dem Zyklus von etwa 11 Jahren (vereinfachte Werte, nicht die Messreihe).':
            'Maandgemiddelde van de zonnevlekken als gladgestreken model met de cyclus van ongeveer 11 jaar (vereenvoudigde waarden, niet de meetreeks).',
        // dreieckloeser (CASES): the four cases with the Dutch congruence letters (Z zijde, H hoek: ZZZ, ZHZ, HZH, ZZH), the sliders
        'SSS': 'ZZZ', 'SWS': 'ZHZ', 'WSW': 'HZH', 'SSW': 'ZZH',
        'Seite $a$': 'Zijde $a$', 'Seite $b$': 'Zijde $b$', 'Seite $c$': 'Zijde $c$', 'Winkel $\\alpha$': 'Hoek $\\alpha$', 'Winkel $\\beta$': 'Hoek $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': 'Hoek $\\alpha$ (tegenover $a$)',
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // titelbildgy10
        'Titelbild: eine Sinuswelle, eine Exponentialkurve, ein allgemeines Dreieck mit Umkreis und eine Zahlenfolge, die sich ihrem Grenzwert nähert':
            'Omslag: een sinusgolf, een exponentiële kromme, een willekeurige driehoek met omgeschreven cirkel en een rij die haar limiet nadert',
        // messkurve ('Messreihe' = 'Meetreeks' as in js/buch-nl/funktionen.js)
        'Messreihe': 'Meetreeks', 'Marker auf zwei Hochpunkte': 'Markeringen op twee toppen', 'Messkurve mit zwei verschiebbaren Markern': 'Meetkromme met twee versleepbare markeringen',
        'Mittellage': 'evenwichtsstand',
        // sinussatz, kosinussatz ('Umkreis' = 'Omgeschreven cirkel' as in js/buch-nl/gy7.js)
        'Höhe $h_c$': 'Hoogte $h_c$', 'Umkreis': 'Omgeschreven cirkel', 'Hilfslinie': 'Hulplijn', 'Dreieck mit verschiebbaren Ecken': 'Driehoek met versleepbare hoekpunten',
        'Dreieck mit Quadraten über den drei Seiten': 'Driehoek met vierkanten op de drie zijden',
        // dreieckloeser ('Gegeben' = 'Gegeven' as in js/buch-nl/gy6.js); the step tags are the upper-case names
        'Gegeben': 'Gegeven', 'Das berechnete Dreieck': 'De berekende driehoek',
        'Kosinussatz': 'Cosinusregel', 'Sinussatz': 'Sinusregel', 'Winkelsumme': 'Hoekensom',
        'KOSINUSSATZ': 'COSINUSREGEL', 'SINUSSATZ': 'SINUSREGEL', 'WINKELSUMME': 'HOEKENSOM',
        'Kein Dreieck: Jede Seite muss kürzer sein als die beiden anderen zusammen (Dreiecksungleichung).':
            'Geen driehoek: elke zijde moet korter zijn dan de andere twee samen (driehoeksongelijkheid).',
        // dreiecksflaeche
        'eingeschlossener Winkel $\\gamma$': 'Ingesloten hoek $\\gamma$', 'Dreieck aus zwei Seiten und dem eingeschlossenen Winkel': 'Driehoek uit twee zijden en de ingesloten hoek',
        // tangensfunktion
        'Einheitskreis mit Tangente an der Stelle 1': 'Eenheidscirkel met de raaklijn bij x = 1', 'Graph der Tangensfunktion mit Polstellen': 'Grafiek van de tangensfunctie met verticale asymptoten',
        // pyramidekegel: the letters stay as in the German book (h_s, s, O, M, V: mathegy7-nl "G M O u bleiben"); Seitenhöhe = apothema, Seitenkante
        // = opstaande ribbe, Mantellinie = apothema (as js/buch-nl/gleichungen.js); the words of js/buch-nl/gy7.js and gleichungen.js these pages need
        'Quadratische Pyramide': 'Vierkante piramide', 'Kegel': 'Kegel', 'Körper': 'Ruimtefiguur',
        'Höhe – Seitenhöhe': 'Hoogte – apothema', 'Höhe – Seitenkante': 'Hoogte – opstaande ribbe', 'Höhe – Mantellinie': 'Hoogte – apothema',
        'Rechtwinkliges Dreieck': 'Rechthoekige driehoek', 'Grundkante $a$': 'Ribbe van het grondvlak $a$', 'Radius $r$': 'Straal $r$', 'Höhe $h$': 'Hoogte $h$',
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // dreieck-hero (blf-teila2, blf-trigonometrie, va-geometrie)
        'Geometrische Figur': 'Meetkundige figuur', 'Dreieck': 'Driehoek',
        // dreieckloeser (blf-trigonometrie, va-geometrie): the Dutch cases ZZZ, ZHZ, HZH, ZZH (as gy6 nl-10)
        'SSS': 'ZZZ', 'SWS': 'ZHZ', 'WSW': 'HZH', 'SSW': 'ZZH', 'Gegeben': 'Gegeven', 'Das berechnete Dreieck': 'De berekende driehoek',
        'Kosinussatz': 'Cosinusregel', 'Sinussatz': 'Sinusregel', 'Winkelsumme': 'Hoekensom',
        'KOSINUSSATZ': 'COSINUSREGEL', 'SINUSSATZ': 'SINUSREGEL', 'WINKELSUMME': 'HOEKENSOM',
        'Seite $a$': 'Zijde $a$', 'Seite $b$': 'Zijde $b$', 'Seite $c$': 'Zijde $c$', 'Winkel $\\alpha$': 'Hoek $\\alpha$', 'Winkel $\\beta$': 'Hoek $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': 'Hoek $\\alpha$ (tegenover $a$)',
        // pyramidekegel (blf-koerper, va-geometrie): the words of geometrie's spitzkoerper, the same Dutch
        'Quadratische Pyramide': 'Vierkante piramide', 'Kegel': 'Kegel', 'Körper': 'Ruimtefiguur', 'Grundkante $a$': 'Ribbe van het grondvlak $a$',
        'Höhe $h$': 'Hoogte $h$', 'Radius $r$': 'Straal $r$', 'Rechtwinkliges Dreieck': 'Rechthoekige driehoek',
        'Höhe – Seitenhöhe': 'Hoogte – hoogte zijvlak', 'Höhe – Seitenkante': 'Hoogte – opstaande ribbe', 'Höhe – Mantellinie': 'Hoogte – apothema',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // dreieckloeser (CASES): what is given, after "Gegeben: "
        ['drei Seiten', 'drie zijden'], ['zwei Seiten und der eingeschlossene Winkel', 'twee zijden en de ingesloten hoek'],
        ['eine Seite und die beiden anliegenden Winkel', 'een zijde en de twee aanliggende hoeken'],
        ['zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt', 'twee zijden en een hoek die tegenover een van die zijden ligt'],
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // messkurve
        ['Abstand der Marker: <b>$', 'Afstand tussen de markeringen: <b>$'],
        ['</b> · Liegen beide Marker auf benachbarten Hochpunkten, ist das die <b>Periode</b>.', '</b> · Liggen beide markeringen op naburige toppen, dan is dat de <b>periode</b>.'],
        ['Größter Wert $', 'Grootste waarde $'], ['$, kleinster Wert $', '$, kleinste waarde $'], [' · Amplitude $', ' · amplitude $'],
        // sinussatz
        ['Die Höhe aus zwei Richtungen: ', 'De hoogte op twee manieren: '], ['$ und $h_c = ', '$ en $h_c = '],
        ['$. Gleichsetzen und teilen ergibt $', '$. Gelijkstellen en delen geeft $'],
        ['Alle drei Quotienten sind so groß wie der <b>Durchmesser des Umkreises</b>: $2r = ', 'Alle drie de quotiënten zijn gelijk aan de <b>middellijn van de omgeschreven cirkel</b>: $2r = '],
        // kosinussatz
        ['$: Der Korrekturterm ist null, es bleibt der <b>Satz des Pythagoras</b> $c^2 = a^2 + b^2$.', '$: de correctieterm is nul, wat overblijft is de <b>stelling van Pythagoras</b> $c^2 = a^2 + b^2$.'],
        [', das Quadrat über $c$ ist <b>kleiner</b> als die beiden anderen zusammen.', ', het vierkant op $c$ is <b>kleiner</b> dan de andere twee samen.'],
        [', das Quadrat über $c$ ist <b>größer</b> als die beiden anderen zusammen.', ', het vierkant op $c$ is <b>groter</b> dan de andere twee samen.'],
        [' Zieh $C$, bis der Winkel genau $90^\\circ$ hat.', ' Versleep $C$ tot de hoek precies $90^\\circ$ is.'],
        // dreieckloeser
        ['Gegeben: ', 'Gegeven: '],
        ['. Die Bezeichnungen sind die üblichen: $a$ liegt $A$ gegenüber, $\\alpha$ liegt bei $A$.', '. De namen zijn de gebruikelijke: $a$ ligt tegenover $A$, $\\alpha$ ligt bij $A$.'],
        ['Kein Dreieck: Die beiden Winkel sind zusammen schon $', 'Geen driehoek: de twee hoeken zijn samen al $'], ['^\\circ$, für $\\gamma$ bleibt nichts übrig.', '^\\circ$, voor $\\gamma$ blijft er niets over.'],
        ['\\text{ zu groß, }', '\\text{ te groot, }'],
        [' > 1$ ist unmöglich: Die Seite $a$ ist zu kurz, sie erreicht die andere Schenkellinie gar nicht. <b>Kein Dreieck.</b>', ' > 1$ is onmogelijk: de zijde $a$ is te kort en bereikt het andere been van de hoek niet eens. <b>Geen driehoek.</b>'],
        ['<b>Zwei Dreiecke</b> passen zu den Angaben: Die Seite $a$ schneidet die Schenkellinie zweimal. Das ist der mehrdeutige Fall von SSW (der gegebene Winkel liegt der <b>kürzeren</b> Seite gegenüber).',
            '<b>Twee driehoeken</b> passen bij de gegevens: de zijde $a$ snijdt het andere been van de hoek twee keer. Dat is het dubbelzinnige geval van ZZH (de gegeven hoek ligt tegenover de <b>kortere</b> zijde).'],
        ['Genau <b>ein</b> Dreieck: Der Winkel liegt der <b>längeren</b> (oder gleich langen) Seite gegenüber, dann ist SSW eindeutig.',
            'Precies <b>één</b> driehoek: de hoek ligt tegenover de <b>langere</b> (of even lange) zijde, dan is ZZH eenduidig.'],
        ['Genau <b>ein</b> Dreieck: Hier berührt $a$ die Schenkellinie nur, das Dreieck ist rechtwinklig.', 'Precies <b>één</b> driehoek: hier raakt $a$ het andere been alleen, de driehoek is rechthoekig.'],
        // dreiecksflaeche
        ['Höhe $h = ', 'Hoogte $h = '], ['$ Flächeneinheiten', '$ oppervlakte-eenheden'],
        [' · Bei $90^\\circ$ ist die Fläche am größten.', ' · Bij $90^\\circ$ is de oppervlakte het grootst.'], [' · Derselbe Flächeninhalt bei $', ' · Dezelfde oppervlakte bij $'],
        ['^\\circ$, denn $', '^\\circ$, want $'],
        // tangensfunktion
        ['$: Hier ist $\\cos\\alpha = 0$. Der Radius läuft parallel zur Tangente, $\\tan\\alpha$ ist <b>nicht definiert</b>. Der Graph hat eine <b>Polstelle</b>.',
            '$: hier is $\\cos\\alpha = 0$. De straal loopt evenwijdig aan de raaklijn, $\\tan\\alpha$ is <b>niet gedefinieerd</b>. De grafiek heeft een <b>verticale asymptoot</b>.'],
        ['$ · Am Kreis: die Länge des Abschnitts auf der Tangente bei $x = 1$', '$ · Bij de cirkel: de lengte van het stuk op de raaklijn bij $x = 1$'],
        [' (nach unten, also negativ)', ' (naar beneden, dus negatief)'],
        // pyramidekegel (the pieces of js/buch-nl/gy6.js and gleichungen.js these pages need, with the same Dutch)
        ['Schrägbild einer quadratischen Pyramide', 'Scheve projectie van een vierkante piramide'], ['Schrägbild eines Kegels', 'Scheve projectie van een kegel'],
        [' mit einem rechtwinkligen Dreieck', ' met een rechthoekige driehoek'],
        ['Seitenhöhe $h_s = ', 'Apothema $h_s = '], ['Neigungswinkel der Seitenfläche:', 'Hellingshoek van het zijvlak:'],
        ['Seitenkante $s = ', 'Opstaande ribbe $s = '], ['$ mit der Diagonale $d = ', '$ met de diagonaal $d = '],
        ['Neigungswinkel der Seitenkante:', 'Hellingshoek van de opstaande ribbe:'], ['Mantellinie $s = ', 'Apothema $s = '],
        ['Volumen $V = ', 'Inhoud $V = '], ['Oberfläche $O = ', 'Totale oppervlakte $O = '], ['Mantel $M = ', 'Manteloppervlakte $M = '],
        ['halber Öffnungswinkel:', 'Halve tophoek:'], ['$ · Öffnungswinkel $2', '$ · tophoek $2'],
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // dreieckloeser
        ['Gegeben: ', 'Gegeven: '], ['drei Seiten', 'drie zijden'], ['zwei Seiten und der eingeschlossene Winkel', 'twee zijden en de ingesloten hoek'],
        ['eine Seite und die beiden anliegenden Winkel', 'één zijde en de twee aanliggende hoeken'], ['zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt', 'twee zijden en een hoek tegenover een van die zijden'],
        ['. Die Bezeichnungen sind die üblichen: $a$ liegt $A$ gegenüber, $\\alpha$ liegt bei $A$.', '. De namen zijn de gebruikelijke: $a$ ligt tegenover $A$, $\\alpha$ ligt bij $A$.'],
        ['Kein Dreieck: Jede Seite muss kürzer sein als die beiden anderen zusammen (Dreiecksungleichung).', 'Geen driehoek: elke zijde moet korter zijn dan de twee andere samen (driehoeksongelijkheid).'],
        ['Kein Dreieck: Die beiden Winkel sind zusammen schon $', 'Geen driehoek: de twee hoeken zijn samen al $'], ['^\\circ$, für $\\gamma$ bleibt nichts übrig.', '^\\circ$, voor $\\gamma$ blijft niets over.'],
        ['\\text{ zu groß, }', '\\text{ te groot, }'],
        [' > 1$ ist unmöglich: Die Seite $a$ ist zu kurz, sie erreicht die andere Schenkellinie gar nicht. <b>Kein Dreieck.</b>', ' > 1$ is onmogelijk: zijde $a$ is te kort, ze bereikt het andere been helemaal niet. <b>Geen driehoek.</b>'],
        ['<b>Zwei Dreiecke</b> passen zu den Angaben: Die Seite $a$ schneidet die Schenkellinie zweimal. Das ist der mehrdeutige Fall von SSW (der gegebene Winkel liegt der <b>kürzeren</b> Seite gegenüber).',
            '<b>Twee driehoeken</b> passen bij de gegevens: zijde $a$ snijdt het andere been twee keer. Dat is het dubbelzinnige geval van ZZH (de gegeven hoek ligt tegenover de <b>kortere</b> zijde).'],
        ['Genau <b>ein</b> Dreieck: Der Winkel liegt der <b>längeren</b> (oder gleich langen) Seite gegenüber, dann ist SSW eindeutig.',
            'Precies <b>één</b> driehoek: de hoek ligt tegenover de <b>langere</b> (of even lange) zijde, dan is ZZH eenduidig.'],
        ['Genau <b>ein</b> Dreieck: Hier berührt $a$ die Schenkellinie nur, das Dreieck ist rechtwinklig.', 'Precies <b>één</b> driehoek: hier raakt $a$ het andere been alleen, de driehoek is rechthoekig.'],
        // pyramidekegel (Mantellinie = apothema, Volumen, Oberfläche, Mantel as gleichungen, gy6 and vektoren write them)
        ['Schrägbild einer quadratischen Pyramide', 'Scheve projectie van een vierkante piramide'], ['Schrägbild eines Kegels', 'Scheve projectie van een kegel'],
        [' mit einem rechtwinkligen Dreieck', ' met een rechthoekige driehoek'],
        ['Seitenhöhe $h_s = ', 'Hoogte van een zijvlak $h_s = '], ['Neigungswinkel der Seitenfläche:', 'Hellingshoek van een zijvlak:'],
        ['Neigungswinkel der Seitenkante:', 'Hellingshoek van een opstaande ribbe:'], ['Seitenkante $s = ', 'Opstaande ribbe $s = '],
        ['$ mit der Diagonale $d = ', '$ met de diagonaal $d = '], ['Mantellinie $s = ', 'Apothema $s = '],
        ['Volumen $V = ', 'Inhoud $V = '], ['Oberfläche $O = ', 'Totale oppervlakte $O = '], ['Mantel $M = ', 'Manteloppervlakte $M = '],
        ['halber Öffnungswinkel:', 'Halve tophoek:'], ['$ · Öffnungswinkel $2', '$ · tophoek $2'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // messkurve: the unit after the distance of the markers ("$11,0$ Jahre</b>"), Dutch "jaar" after a number
        [/\$ Jahre<\/b>/g, '$ jaar</b>'],
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
