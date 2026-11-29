/* js/buch-nl/gy12.js — Dutch for the widgets of js/buch-gy12.js.
 * Loaded by the Dutch editions right after js/buch-gy12.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('gy12', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book nl-5 mathe13lk-nl:
        // schaetzen (lb5-1): Stichprobenmittel = steekproefgemiddelde, Stichprobenvarianz = steekproefvariantie, Sollwert = streefwaarde
        'Stichprobenumfang $n$': 'Steekproefomvang $n$', 'Neue Stichprobe': 'Nieuwe steekproef', '+1000 Stichproben': '+1000 steekproeven', 'Anzahl': 'Aantal',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': 'Vulhoeveelheden van de steekproef als stippendiagram met hun gemiddelde en de streefwaarde',
        'Sollwert': 'Streefwaarde',
        // book nl-8 mathegy12-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book nl-5 mathe13lk-nl:
        // schaetzen
        [' Werte)', ' waarden)'], ['Stichprobe: ', 'Steekproef: '], ['Im Mittel über ', 'Gemiddeld over '], [' Stichproben: $\\bar{x} \\approx ', ' steekproeven: $\\bar{x} \\approx '],
        ['$ (wahr: ', '$ (echt: '], ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '$s^2$ met $\\tfrac{1}{n-1}$: $'], ['$, mit $\\tfrac1n$: $', '$, met $\\tfrac1n$: $'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', 'Delen door $n$ ligt gemiddeld een factor $\\tfrac{n-1}{n} = '],
        ['$ zu tief.', '$ te laag.'], ['Die Anlage füllt im Mittel $\\mu = ', 'De machine vult gemiddeld $\\mu = '],
        ['$ ml mit der Standardabweichung $\\sigma = ', '$ ml af met de standaardafwijking $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ ml. Maar dat weet de controleur niet: zij schat allebei uit de steekproef.'],
        // book nl-8 mathegy12-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-5 mathe13lk-nl:
        // book nl-8 mathegy12-nl:
    ]
});
