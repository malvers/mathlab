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
        // summen (lb3-2): Untersumme / Obersumme = ondersom / bovensom (the letters U_n, O_n stay as the widget draws them)
        'Rechtecke links': 'Rechthoeken links', 'Rechtecke rechts': 'Rechthoeken rechts', 'Rechtecke Mitte': 'Rechthoeken midden', 'Trapeze': 'Trapezia', 'Verfahren': 'Methode',
        'Anzahl der Streifen $n$': 'Aantal stroken $n$', 'Streifen unter einem Funktionsgraphen': 'Stroken onder een grafiek', 'Näherung': 'Benadering', 'Fehler': 'Fout',
        'Hier ist das Verfahren schon exakt.': 'Hier is de methode al exact.',
        // book nl-8 mathegy12-nl:
        // summen (lb5-2, wb5): Streifen = strook, Untersumme/Obersumme = ondersom/bovensom, Rechteck-/Trapezverfahren = rechthoek-/trapeziummethode
        'Rechtecke links': 'Rechthoeken links', 'Rechtecke rechts': 'Rechthoeken rechts', 'Rechtecke Mitte': 'Rechthoeken midden', 'Trapeze': 'Trapezia',
        'Verfahren': 'Methode', 'Anzahl der Streifen $n$': 'Aantal stroken $n$', 'Streifen unter einem Funktionsgraphen': 'Stroken onder een grafiek',
        'Näherung': 'Benadering', 'Fehler': 'Fout',
        // schaetzen (lb6): Stichprobe = steekproef, Sollwert = streefwaarde, Anlage = machine
        'Neue Stichprobe': 'Nieuwe steekproef', '+1000 Stichproben': '+1000 steekproeven', 'Anzahl': 'Aantal', 'Sollwert': 'Streefwaarde',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': 'Vulhoeveelheden van de steekproef als stippendiagram met het gemiddelde en de streefwaarde',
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
        // summen
        ['Untersumme (grün) $U_{', 'Ondersom (groen) $U_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · bovensom (rood, erboven) $O_{'],
        ['$ · Unterschied $', '$ · verschil $'], ['Dazwischen liegt immer $', 'Daartussen ligt altijd $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.',
            '$. Hoe meer stroken, hoe dichter $U_n$ en $O_n$ bij elkaar komen; hun gemeenschappelijke limiet is de integraal.'],
        ['Rechtecke links mit $n = ', 'Rechthoeken links met $n = '], ['Rechtecke rechts mit $n = ', 'Rechthoeken rechts met $n = '],
        ['Rechtecke Mitte mit $n = ', 'Rechthoeken midden met $n = '], ['Trapeze mit $n = ', 'Trapezia met $n = '],
        ['$ · genauer Wert $', '$ · precieze waarde $'], [' (ohne Stammfunktion, nur numerisch)', ' (zonder primitieve, alleen numeriek)'],
        // book nl-8 mathegy12-nl:
        // summen
        ['$ · Unterschied $', '$ · verschil $'], ['Dazwischen liegt immer $', 'Daartussen ligt altijd $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.', '$. Hoe meer stroken, hoe dichter $U_n$ en $O_n$ bij elkaar komen; hun gemeenschappelijke limiet is de integraal.'],
        [' mit $n = ', ' met $n = '], ['$ · genauer Wert $', '$ · precieze waarde $'], [' (ohne Stammfunktion, nur numerisch)', ' (zonder primitieve, alleen numeriek)'],
        ['Hier ist das Verfahren schon exakt.', 'Hier is de methode al exact.'], ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', 'Twee keer zo veel stroken: de fout wordt ongeveer een factor $'],
        ['$ kleiner.', '$ kleiner.'],
        // schaetzen
        [' Werte)', ' waarden)'], ['Stichprobe: ', 'Steekproef: '], ['Im Mittel über ', 'Gemiddeld over '], [' Stichproben: $', ' steekproeven: $'], ['(wahr: ', '(echt: '],
        ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '$s^2$ met $\\tfrac{1}{n-1}$: $'], ['$, mit $\\tfrac1n$: $', '$, met $\\tfrac1n$: $'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', 'Delen door $n$ ligt gemiddeld een factor $\\tfrac{n-1}{n} = '], ['$ zu tief.', '$ te laag.'],
        ['Die Anlage füllt im Mittel $\\mu = ', 'De machine vult gemiddeld $\\mu = '], ['$ ml mit der Standardabweichung $\\sigma = ', '$ ml met de standaardafwijking $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ ml af. Dat weet de controleur echter niet: ze schat beide uit de steekproef.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-5 mathe13lk-nl:
        // summen: "Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $2{,}0$ kleiner."
        [/Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor \$([^$]*)\$ kleiner\./g, 'Twee keer zoveel stroken: de fout wordt ongeveer een factor $$$1$$ kleiner.'],
        // book nl-8 mathegy12-nl:
    ]
});
