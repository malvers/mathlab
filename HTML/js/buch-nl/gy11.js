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
        'Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung': 'Omslagafbeelding: koorden die een raaklijn naderen, raaklijnen van de methode van Newton op weg naar een nulpunt, een vlak dat door een lijn wordt doorboord, en de staven van een binomiale verdeling',
        // matrixprodukt (lb2): Typ (2,3) = formaat (2,3), verkettet = passend, Kommutativgesetz = commutatieve eigenschap
        'Typen der Matrizen': 'Formaten van de matrices', 'Reihenfolge': 'Volgorde', 'Neue Zahlen': 'Nieuwe getallen', 'nicht definiert': 'bestaat niet',
        'hier zufällig dasselbe': 'hier toevallig hetzelfde', 'andere Zahlen': 'andere getallen',
        // drehmatrix (lb2): Drehmatrix = rotatiematrix
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': 'Een figuur wordt met een rotatiematrix om de oorsprong gedraaid',
        'Drehwinkel $\\varphi$': 'Draaihoek $\\varphi$',
        // newton (wb2): Newton-Verfahren = methode van Newton, Startwert = startwaarde
        'Newton-Verfahren: Tangenten führen zur Nullstelle': 'Methode van Newton: raaklijnen leiden naar het nulpunt',
        'Nächster Schritt': 'Volgende stap',
        'Die Folge läuft weg: anderer Startwert.': 'De rij loopt weg: kies een andere startwaarde.',
        // book nl-22 mathegy11lk-nl:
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
        // matrixprodukt
        ['$ ist nicht definiert.', '$ bestaat niet.'], ['$ ergibt hier zufällig dasselbe.', '$ geeft hier toevallig hetzelfde.'], ['$ ergibt andere Zahlen.', '$ geeft andere getallen.'],
        ['Andersherum: ', 'Andersom: '], [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', ' De commutatieve eigenschap geldt voor matrices in het algemeen niet.'],
        // drehmatrix
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · Er wordt gedraaid om de oorsprong, tegen de wijzers van de klok in.'],
        // newton
        ['Bei $x_{', 'Bij $x_{'],
        ["}$ ist $f'(x) = 0$: Die Tangente ist waagerecht, das Verfahren bricht ab.", "}$ is $f'(x) = 0$: de raaklijn is horizontaal, de methode stopt."],
        ['$. Iteration: $x_{n+1}', '$. Iteratie: $x_{n+1}'],
        ['$. Den Startwert verschiebst du mit dem weißen Punkt auf der $x$-Achse.', '$. De startwaarde verschuif je met het witte punt op de $x$-as.'],
        // book nl-22 mathegy11lk-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-9 mathegy11-nl:
        // matrixprodukt: whole sentences of this widget only (Typ = formaat, the type stays "(2,3)"; never a bare digit pattern)
        [/\$([AB])\$ hat den Typ \$\((\d),(\d)\)\$, \$([AB])\$ den Typ \$\((\d),(\d)\)\$\. ([AB]) hat (\d) Spalten, ([AB]) aber (\d) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\./g,
        (m, p, a, b, q, c, d, p2, s, q2, z) => '$' + p + '$ heeft het formaat $(' + a + ',' + b + ')$ en $' + q + '$ het formaat $(' + c + ',' + d + ')$. ' + p2 + ' heeft ' + s + (s === '1' ? ' kolom' : ' kolommen') + ', maar ' + q2 + ' heeft ' + z + (z === '1' ? ' rij' : ' rijen') + ': in deze volgorde passen de matrices niet bij elkaar, het product bestaat niet.'],
        [/Typen: \$\((\d),(\d)\) \\cdot \((\d),(\d)\) = \((\d),(\d)\)\$ · Klick auf ein Feld des Ergebnisses\./g, 'Formaten: $($1,$2) \\cdot ($3,$4) = ($5,$6)$ · Klik op een vakje van de uitkomst.'],
        [/Zeile (\d) von \$([AB])\$ mal Spalte (\d) von \$([AB])\$: /g, 'Rij $1 van $$$2$$ maal kolom $3 van $$$4$$: '],
        [/\$([AB]) \\cdot ([AB])\$ hat den Typ \$\((\d),(\d)\)\$, ist also etwas ganz anderes\./g, '$$$1 \\cdot $2$$ heeft het formaat $($3,$4)$, is dus iets heel anders.'],
        // book nl-22 mathegy11lk-nl:
    ]
});
