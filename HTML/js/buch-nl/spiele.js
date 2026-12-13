/* js/buch-nl/spiele.js — Dutch for the widgets of js/buch-spiele.js.
 * Loaded by the Dutch editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('spiele', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // book nl-12 mathegy8-nl:
        // book nl-15 mathe6-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // fairesspiel (abi-erwartungswert): Pasch = dubbel, Einsatz = inzet, Auszahlung = uitbetaling, Gewinn = winst; the money
        // in the sliders and sentences goes "€ 2,00" through the euro rule of js/buch-nl/stochastik.js, which this page loads
        'Einsatz $e$': 'Inzet $e$', 'Auszahlung bei Pasch': 'Uitbetaling bij dubbel', 'Auszahlung bei Summe 7': 'Uitbetaling bij som 7',
        'Fairen Einsatz einstellen': 'Eerlijke inzet instellen', '1000 Spiele': '1000 spellen',
        'Ergebnis': 'Uitkomst', 'Pasch': 'Dubbel', 'Summe 7': 'Som 7', 'sonst': 'anders', 'Gewinn $x_i$ in €': 'Winst $x_i$ in €',
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // book nl-12 mathegy8-nl:
        // book nl-15 mathe6-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // fairesspiel (abi-erwartungswert)
        ['Beim Schulfest wirft man zwei Würfel. Ein <b>Pasch</b> (zwei gleiche Augenzahlen) bringt den ersten Preis, die <b>Augensumme 7</b> den zweiten, alles andere nichts. Der Einsatz ist in jedem Fall weg.',
            'Op het schoolfeest gooi je met twee dobbelstenen. <b>Dubbel</b> (twee keer hetzelfde aantal ogen) levert de eerste prijs op, <b>som van de ogen 7</b> de tweede, al het andere niets. De inzet ben je in elk geval kwijt.'],
        ['Das Spiel ist <b>fair</b>.', 'Het spel is <b>eerlijk</b>.'],
        ['Für die Spielerin oder den Spieler <b>ungünstig</b>: Die Klasse verdient im Mittel ', 'Voor de speler <b>ongunstig</b>: de klas verdient gemiddeld '],
        ['Für die Spielerin oder den Spieler <b>günstig</b>: Die Klasse verliert im Mittel ', 'Voor de speler <b>gunstig</b>: de klas verliest gemiddeld '],
        [' pro Spiel.', ' per spel.'], ['Gespielt: ', 'Gespeeld: '], [' Spiele, mittlerer Gewinn <b>', ' spellen, gemiddelde winst <b>'],
        [' pro Spiel (Erwartungswert ', ' per spel (verwachtingswaarde '],
        // the piece check.mjs sees; on the page the rule below has already turned the whole sentence
        [' Fair wäre der Einsatz $e = \\tfrac{', ' Een eerlijke inzet zou zijn: $e = \\tfrac{'],
        ['Lass das Spiel 1000-mal laufen und vergleiche den mittleren Gewinn mit dem Erwartungswert.', 'Laat het spel 1000 keer lopen en vergelijk de gemiddelde winst met de verwachtingswaarde.'],
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-12 mathegy8-nl:
        // book nl-15 mathe6-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // fairesspiel (abi-erwartungswert): after a formula the money is "euro" (woordenlijst), tied to the widget's two sentences
        [/(\$E\(X\) = [^$]*\\tfrac23 = [^$]*)\$ €/g, '$1$ euro'],
        [/ Fair wäre der Einsatz (\$e = [^$]*\$) €\./g, ' Een eerlijke inzet zou $1 euro zijn.'],
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
