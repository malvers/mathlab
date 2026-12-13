/* js/buch-nl/finanz.js — Dutch for the widgets of js/buch-finanz.js.
 * Loaded by the Dutch editions right after js/buch-finanz.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('finanz', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs finanz/*)
        // book nl-6 mathefos11-nl:
        // zins (letters K and p as on the German pages)
        'Startkapital $K_0$ in €': 'Beginkapitaal $K_0$ in €',
        'Zinssatz $p$': 'Rentepercentage $p$',
        'Laufzeit $n$': 'Looptijd $n$',
        'Jahre': 'jaren',
        'Kapital in €': 'Kapitaal in €',
        'Kapital Jahr für Jahr: Zinseszins und einfache Verzinsung': 'Kapitaal jaar na jaar: samengestelde en enkelvoudige interest',
        'mit Zinseszins &nbsp;': 'met samengestelde interest &nbsp;',
        'einfache Verzinsung (die Zinsen werden nicht mitverzinst)': 'enkelvoudige interest (over de rente wordt geen rente berekend)',
        'doppeltes Startkapital': 'dubbel beginkapitaal',
        // tilgung
        'Annuitätendarlehen': 'Annuïteitenlening',
        'Ratentilgung': 'Lineaire aflossing',
        'Sparplan': 'Spaarplan',
        'Modell': 'Model',
        'Kredit $S_0$ in €': 'Lening $S_0$ in €',
        'Sparrate je Jahr $R$ in €': 'Inleg per jaar $R$ in €',
        'Zahlungen Jahr für Jahr als gestapelte Säulen': 'Betalingen jaar na jaar als gestapelde staven',
        'Kapital am Anfang': 'Kapitaal aan het begin',
        'Zinsen': 'Rente',
        'Einzahlung': 'Inleg',
        'Kapital am Ende': 'Kapitaal aan het eind',
        'Restschuld am Anfang': 'Restschuld aan het begin',
        'Tilgung': 'Aflossing',
        'Rate': 'Termijnbedrag',
        'Restschuld am Ende': 'Restschuld aan het eind',
        'eingezahlt &nbsp;': 'ingelegd &nbsp;',
        'Zinsen (Kapital am Jahresende)': 'rente (kapitaal aan het eind van het jaar)',
        'Zinsen &nbsp;': 'rente &nbsp;',
        'Tilgung (zusammen: die Rate)': 'aflossing (samen: het termijnbedrag)',
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs finanz/*)
        // book nl-6 mathefos11-nl:
        // zins (the money rules of nl0 run first: "$ €" is "$ euro" here)
        ['Zinseszins: $', 'Samengestelde interest: $'],
        ['Einfache Verzinsung: $', 'Enkelvoudige interest: $'],
        [' · Zinseszins bringt <b>', ' · samengestelde interest levert <b>'],
        ['</b> mehr', '</b> meer op'],
        ['Verdopplung nach $n = ', 'Verdubbeling na $n = '],
        ['$ Jahren (Faustregel $', '$ jaar (vuistregel $'],
        // tilgung
        ['Endkapital: $', 'Eindkapitaal: $'],
        ['Eingezahlt: ', 'Ingelegd: '],
        [' · Zinsen: <b>', ' · rente: <b>'],
        ['</b> (Einzahlung jeweils am Jahresende)', '</b> (inleg telkens aan het eind van het jaar)'],
        ['Annuität (jedes Jahr gleich): $', 'Annuïteit (elk jaar gelijk): $'],
        ['Die Zinsen werden jedes Jahr kleiner, die Tilgung wächst. Zinsen insgesamt: <b>', 'De rente wordt elk jaar kleiner, de aflossing groeit. Rente in totaal: <b>'],
        ['Tilgung (jedes Jahr gleich): $', 'Aflossing (elk jaar gelijk): $'],
        [' · erste Rate ', ' · eerste termijn '],
        [', letzte Rate ', ', laatste termijn '],
        ['Die Rate sinkt, weil die Restschuld und damit die Zinsen sinken. Zinsen insgesamt: <b>', 'Het termijnbedrag daalt, omdat de restschuld en daarmee de rente daalt. Rente in totaal: <b>'],
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // money in the Dutch way: the sign in front of an amount, the digits as they are, no-break space ("1.234,56 €" →
        // "€ 1.234,56", "2892,00 €" → "€ 2892,00", "-1500 €" → "€ -1500", "1 234 €" → "€ 1 234"); always the whole amount:
        // never a digit, point or comma right before it ("2892,00 €" once became "2€ 892,00");
        // "euro" after a formula ("$…$ €" → "$…$ euro"); both need the euro sign, so SVG coordinates are never touched
        [/(?<![\d.,])([-−]?(?:\d{1,3}(?:[.\u202f\u00a0 ]\d{3})+|\d+)(?:,\d+)?)[ \u00a0]€/g, '€\u00a0$1'],
        [/\$ €/g, '$ euro'],
        // percent without a space, as in the Dutch pages (slider values "3 %" → "3%")
        [/(\d) %/g, '$1%'],
        // book nl-6 mathefos11-nl:
        // slider values: "20 J." → "20 jaar"
        [/^(\d+) J\.$/, '$1 jaar'],
        // book nl-16 mathe7-nl:
        // book nl-17 mathe8-nl:
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
    ]
});
