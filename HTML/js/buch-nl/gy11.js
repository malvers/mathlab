/* js/buch-nl/gy11.js — Dutch for the widgets of js/buch-gy11.js.
 * Loaded by the Dutch editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('gy11', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book nl-4 mathe12lk-nl:
        // kettenregel (lb2-4): Kettenregel = kettingregel, äußere / innere Funktion = buitenste / binnenste functie
        'Äußere Funktion u(z)': 'Buitenste functie u(z)', 'Innere Funktion v(x)': 'Binnenste functie v(x)',
        'Verkettete Funktion mit Tangente an einem verschiebbaren Punkt': 'Samengestelde functie met de raaklijn in een verschuifbaar punt',
        // book nl-5 mathe13lk-nl:
        // drehmatrix (lb7-2): Drehmatrix = rotatiematrix
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': 'Een figuur wordt met een rotatiematrix om de oorsprong gedraaid',
        'Drehwinkel $\\varphi$': 'Draaihoek $\\varphi$',
        // matrixprodukt (wp2-1): afmeting (m, n) for the German "Typ" of a matrix, vermenigvuldigbaar for "verkettet"
        'Typen der Matrizen': 'Afmetingen van de matrices', 'Reihenfolge': 'Volgorde', 'Enter': 'Enter',
        'Neue Zahlen': 'Nieuwe getallen', 'nicht definiert': 'niet gedefinieerd', 'hier zufällig dasselbe': 'hier toevallig hetzelfde', 'andere Zahlen': 'andere getallen',
        // book nl-9 mathegy11-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book nl-4 mathe12lk-nl:
        // kettenregel
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$ &nbsp;·&nbsp; buiten $u(z) = '], ['$, innen $v(x) = ', '$, binnen $v(x) = '],
        ['An der Stelle $x_0 = ', 'In het punt $x_0 = '], ['$ ist $v(x_0) = ', '$ is $v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$: daar is $f$ niet gedefinieerd of niet differentieerbaar. Versleep het punt verder.'],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0{,}0001$): $', '$. Controle met het differentiequotiënt ($h = 0{,}0001$): $'],
        // book nl-5 mathe13lk-nl:
        // drehmatrix
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · Er wordt om de oorsprong gedraaid, tegen de wijzers van de klok in.'],
        // matrixprodukt
        ['$ hat den Typ $', '$ heeft de afmeting $'], ['$ den Typ $', '$ de afmeting $'], [' hat ', ' heeft '], [' Spalten, ', ' kolommen, '], [' aber ', ' maar '],
        [' Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht.', ' rijen: de matrices zijn in deze volgorde niet vermenigvuldigbaar, het product bestaat niet.'],
        ['Typen: $', 'Afmetingen: $'], ['$ · Klick auf ein Feld des Ergebnisses.', '$ · Klik op een vakje van het resultaat.'],
        ['Zeile ', 'Rij '], [' von $', ' van $'], ['$ mal Spalte ', '$ keer kolom '],
        ['$ ist nicht definiert.', '$ is niet gedefinieerd.'], ['$, ist also etwas ganz anderes.', '$, is dus iets heel anders.'], ['$ ergibt ', '$ geeft '],
        ['Andersherum: ', 'Andersom: '], [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', ' De commutatieve eigenschap geldt voor matrices in het algemeen niet.'],
        // book nl-9 mathegy11-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-9 mathegy11-nl:
    ]
});
