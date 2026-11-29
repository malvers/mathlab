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
        // book nl-9 mathegy11-nl:
        'Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung': 'Omslagafbeelding: koorden die een raaklijn naderen, raaklijnen van de methode van Newton op weg naar een nulpunt, een vlak dat door een lijn wordt doorboord, en de staven van een binomiale verdeling',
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
        // book nl-9 mathegy11-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-4 mathe12lk-nl:
        // book nl-5 mathe13lk-nl:
        // book nl-9 mathegy11-nl:
    ]
});
