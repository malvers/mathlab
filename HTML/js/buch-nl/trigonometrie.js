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
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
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
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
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
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
