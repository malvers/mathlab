/* js/buch-nl/geometrie.js — Dutch for the widgets of js/buch-geometrie.js.
 * Loaded by the Dutch editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl2-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('geometrie', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book nl-10 mathegy6-nl:
        // book nl-11 mathegy7-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-21 mathegy5-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // trigo (BLF deel A): overstaande zijde, aanliggende zijde, schuine zijde (SOS CAS TOA)
        'Sinus': 'Sinus', 'Kosinus': 'Cosinus', 'Tangens': 'Tangens', 'Verhältnis': 'Verhouding', 'Hypotenuse $c$': 'Schuine zijde $c$',
        'Gegenkathete a': 'overstaande zijde a', 'Ankathete b': 'aanliggende zijde b', 'Hypotenuse c': 'schuine zijde c',
        'Rechtwinkliges Dreieck mit Winkel alpha': 'Rechthoekige driehoek met hoek alfa',
        'Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.':
            'Verander $c$: de driehoek wordt groter of kleiner, de drie verhoudingen blijven gelijk. Ze hangen alleen van de hoek af.',
        // spitzkoerper (blf-koerper): G, M, O stay (Doc, 29.11.2026), h_s = hoogte van een zijvlak
        'Quadratische Pyramide': 'Vierkante piramide', 'Kreiskegel': 'Kegel', 'Körper': 'Ruimtefiguur', 'Seitenhöhe': 'Hoogte zijvlak',
        'Seitenkante': 'Opstaande ribbe', 'Hilfsdreieck': 'Hulpdriehoek', 'Grundkante $a$': 'Ribbe van het grondvlak $a$', 'Höhe $h$': 'Hoogte $h$', 'Radius $r$': 'Straal $r$',
        'Quadratische Pyramide im Schrägbild mit Hilfsdreieck': 'Vierkante piramide in scheve projectie met hulpdriehoek',
        'Kreiskegel im Schrägbild mit Hilfsdreieck': 'Kegel in scheve projectie met hulpdriehoek',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book nl-10 mathegy6-nl:
        // book nl-11 mathegy7-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-21 mathegy5-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // trigo: the words in the fractions
        ['\\text{Gegenkathete}', '\\text{overstaande zijde}'], ['\\text{Ankathete}', '\\text{aanliggende zijde}'], ['\\text{Hypotenuse}', '\\text{schuine zijde}'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // Dutch lower-secondary notation in the formulas the widgets write (Doc: always the local conventions), on every page
        // that loads this module (the Gymnasium 5-9 and Oberschule editions): × for the product, as in Dutch primary school
        // and the brugklas; a phrase key that contains a product must therefore be written with \times
        [/\\cdot(?![a-zA-Z])/g, '\\times'],
        // book nl-10 mathegy6-nl:
        // book nl-11 mathegy7-nl:
        // book nl-12 mathegy8-nl:
        // book nl-13 mathegy9-nl:
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-18 mathe9-nl:
        // book nl-19 mathe10-nl:
        // book nl-21 mathegy5-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
