/* js/buch-nl/bgy12lk.js — Dutch for the widgets of js/buch-bgy12lk.js.
 * Loaded by the Dutch editions right after js/buch-bgy12lk.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl1-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('bgy12lk', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book nl-4 mathe12lk-nl:
        // titelbildbgy12lk: the cover of the start page (BGY 12 Leistungskurs)
        'Titelbild: eine Verteilungsfunktion als Treppe über ihren Stäben, eine Kurve mit der Tangente, die sie im Berührpunkt ersetzt, und eine dreiseitige Pyramide mit ihrem Schwerpunkt':
            'Omslagafbeelding: een cumulatieve verdelingsfunctie als trap boven haar staven, een kromme met de raaklijn die haar in het raakpunt vervangt, en een driezijdige piramide met haar zwaartepunt',
        // verteilungsfunktion (lb1-2): Verteilungsfunktion = cumulatieve verdelingsfunctie, Wahrscheinlichkeitsfunktion = kansfunctie
        'Gesuchte Wahrscheinlichkeit': 'Gevraagde kans', 'Wahrscheinlichkeitsfunktion als Stabdiagramm': 'Kansfunctie als staafdiagram',
        'Verteilungsfunktion als Treppenfunktion': 'Cumulatieve verdelingsfunctie als trapfunctie',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs bgy12lk/*)
        // book nl-4 mathe12lk-nl:
        // verteilungsfunktion (the money rule of stochastik has already put the euro sign in front): "$X$ = Anzahl Wappen bei drei Münzwürfen. Oben die …, unten die …"
        ['Anzahl Wappen bei drei Münzwürfen', 'aantal keer kop bij drie worpen met een munt'], ['Augenzahl eines Würfels', 'aantal ogen van een dobbelsteen'],
        ['Gewinn in € (Auszahlung minus € 2 Einsatz)', 'winst in euro (uitbetaling min € 2 inzet)'],
        ['. Oben die Wahrscheinlichkeitsfunktion', '. Boven de kansfunctie'], [', unten die Verteilungsfunktion', ', onder de cumulatieve verdelingsfunctie'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-4 mathe12lk-nl:
    ]
});
