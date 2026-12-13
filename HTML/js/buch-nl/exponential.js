/* js/buch-nl/exponential.js — Dutch for the widgets of js/buch-exponential.js.
 * Loaded by the Dutch editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('exponential', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // wachstumsmodell (abi-wachstum): the models, their examples and sliders; the bound keeps the widget's letter S
        // ("grens S"), the explicit formula is the "directe formule" of Dutch schools
        'beschränkt': 'begrensd', 'logistisch': 'logistisch',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': 'Spaarvarken: € 50 aan het begin, elke week komt er € 20 bij.',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': 'Bacteriecultuur: 200 bacteriën, elk uur 30% meer.',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
            'Een drankje uit de koelkast (6 °C) warmt op tot kamertemperatuur (22 °C). Per minuut wordt het verschil met de kamertemperatuur 15% kleiner.',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': 'Een gerucht op een school met 800 leerlingen: aan het begin kennen 10 leerlingen het.',
        'Betrag in €': 'Bedrag in €', 'Anzahl': 'Aantal', 'Temperatur in °C': 'Temperatuur in °C', 'kennen es': 'kennen het',
        'Zunahme $d$ pro Schritt': 'Toename $d$ per stap', 'Wachstumsfaktor $q$': 'Groeifactor $q$', 'Wachstumskonstante $k$': 'Groeiconstante $k$',
        'Anfangsbestand $B_0$': 'Beginwaarde $B_0$', 'Schranke $S$': 'Grens $S$', 'Anzahl der Schritte': 'Aantal stappen',
        'Anteil $k$ des Abstands pro Schritt': 'Deel $k$ van de afstand per stap',
        'Bestand Schritt für Schritt': 'De hoeveelheid stap voor stap',
        'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': 'Het <b>verschil</b> van opeenvolgende waarden is constant.',
        'Wochen': 'weken', 'Minuten': 'minuten', 'Tage': 'dagen',
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // wachstumsmodell (abi-wachstum)
        ['rekursiv: $B_0 = ', 'recursief: $B_0 = '], ['explizit: $', 'direct: $'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', 'Het <b>quotiënt</b> van opeenvolgende waarden is constant: '],
        [' % pro Schritt (Abnahme).', '% per stap (afname).'], [' % pro Schritt.', '% per stap.'], ['Der Bestand bleibt gleich.', 'De hoeveelheid blijft gelijk.'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', 'De <b>afstand tot de grens</b> krimpt met de factor $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$, de hoeveelheid komt steeds dichter bij $S$, zonder die te overschrijden.'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', 'Aan het begin groeit de hoeveelheid bijna exponentieel, in de buurt van $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
            '$ het snelst, daarna remt de grens haar af. Een eenvoudige directe formule is er voor deze stapsgewijze berekening niet: je rekent stap voor stap, het liefst met een spreadsheet.'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>Let op:</b> bij zo\'n grote $k$ springt de hoeveelheid over de grens heen en schommelt ze.'],
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-19 mathe10-nl:
        // book nl-20 mathegy10-nl:
        // book nl-22 mathegy11lk-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
