/* js/buch-nl/os10.js — Dutch for the widgets of js/buch-os10.js.
 * Loaded by the Dutch editions right after js/buch-os10.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('os10', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os10/*)
        // the materials of stumpfos10 and the four social insurances of lohnos10 (the German payslip, said on lb4-1)
        'Holz': 'Hout', 'Beton': 'Beton', 'Stahl': 'Staal',
        'Rentenversicherung': 'Pensioenverzekering', 'Krankenversicherung': 'Ziektekostenverzekering', 'Pflegeversicherung': 'Verzekering langdurige zorg',
        'Arbeitslosen\u00adversicherung': 'Werkloosheids\u00adverzekering',
        // book nl-19 mathe10-nl:
        // stumpfos10 (lb4-2): afgeknotte kegel / piramide, the bottom and top face; 'Körper' and 'Höhe $h$' are in geometrie
        'Kegelstumpf': 'Afgeknotte kegel', 'Pyramidenstumpf': 'Afgeknotte piramide', 'Material': 'Materiaal',
        'Radius unten $R$': 'Straal grondvlak $R$', 'Radius oben $r$': 'Straal bovenvlak $r$', 'Kante unten $a_1$': 'Ribbe grondvlak $a_1$', 'Kante oben $a_2$': 'Ribbe bovenvlak $a_2$',
        'Kegelstumpf im Achsenschnitt und als Körper': 'Afgeknotte kegel: doorsnede door de as en de ruimtefiguur',
        'Pyramidenstumpf im Achsenschnitt und als Körper': 'Afgeknotte piramide: doorsnede door de as en de ruimtefiguur',
        // lohnos10 (lb4-1): the German payslip, Lohnsteuer = loonbelasting, Sozialabgaben = sociale premies
        'Bruttolohn im Monat': 'Brutoloon per maand', 'Lohnsteuer (angenommen)': 'Loonbelasting (aangenomen)',
        'Bruttolohn aufgeteilt in Netto, Lohnsteuer und Sozialabgaben, rechts der gestrichelten Linie der Anteil des Arbeitgebers':
            'Brutoloon verdeeld in netto, loonbelasting en sociale premies, rechts van de gestippelde lijn het werkgeversdeel',
        'Posten': 'Post', 'Prozentsatz': 'Percentage', 'Betrag im Monat': 'Bedrag per maand', 'Lohnsteuer': 'Loonbelasting', 'Nettolohn': 'Nettoloon',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os10/*)
        // book nl-19 mathe10-nl:
        // titelbildos10 (the die of chapter 3: dobbelsteen)
        ['Titelbild: ein Dreieck mit den Winkeln α, β und γ, eine Sinuskurve, eine Exponentialkurve, ein Kegelstumpf und ein Würfel',
            'Omslag: een driehoek met de hoeken α, β en γ, een sinusgrafiek, een exponentiële grafiek, een afgeknotte kegel en een dobbelsteen'],
        // stumpfos10: the volume as a difference, the cone's slant height (apothema, as gleichungen.js), the material and its mass
        ['Als Differenz: ', 'Als verschil: '], ['ganzer Kegel', 'hele kegel'], ['ganze Pyramide', 'hele piramide'], [' (Höhe $', ' (hoogte $'],
        [' minus abgeschnittene Spitze ', ' min de afgesneden top '], ['Mantellinie $s = ', 'Apothema $s = '], ['$ cm, Mantel $M = ', '$ cm, mantel $M = '],
        ['Oben und unten gleich groß: das ist ein Zylinder', 'Boven en onder even groot: dat is een cilinder'],
        ['Oben und unten gleich groß: das ist ein Quader mit quadratischer Grundfläche', 'Boven en onder even groot: dat is een balk met een vierkant grondvlak'],
        ['Holz (', 'Hout ('], ['Stahl (', 'Staal ('], ['): Masse ', '): massa '],
        // lohnos10: the legend and the summary (", das sind " is in funktionen.js; the money and percent rules below run first)
        ['Lohnsteuer', 'Loonbelasting'], ['Sozialabgaben', 'Sociale premies'], ['Arbeitgeberanteil', 'Werkgeversdeel'],
        ['gestrichelt: Ende des Bruttolohns ', 'gestippeld: einde van het brutoloon '],
        ['Alle Sätze sind angenommen und vereinfacht. Abzüge zusammen ', 'Alle percentages zijn aangenomen en vereenvoudigd. De inhoudingen zijn samen '],
        ['% des Bruttolohns. ', '% van het brutoloon. '],
        ['Der Betrieb zahlt die Sozialabgaben noch einmal als Arbeitgeberanteil: Die Stelle kostet ihn ', 'Het bedrijf betaalt de sociale premies nog een keer als werkgeversdeel: de baan kost het bedrijf '],
        [' im Monat.', ' per maand.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-19 mathe10-nl:
        // lohnos10 writes four-digit amounts without a dot ("2892,00 €"): the finanz money rule leaves "2€ 892,00", put the sign in front again
        [/(\d{1,3})€\u00a0(\d{3}(?:,\d+)?)/g, '€\u00a0$1$2'],
        // lohnos10 table and legend: amount and percent with a no-break space ("1670\u00a0€", "9,3\u00a0%")
        [/(\d(?:[\d\u202f]*\d)?(?:,\d+)?)\u00a0€/g, '€\u00a0$1'], [/(\d)\u00a0%/g, '$1%'],
    ]
});
