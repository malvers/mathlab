/* js/buch-nl/daten.js — Dutch for the widgets of js/buch-daten.js.
 * Loaded by the Dutch editions right after js/buch-daten.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('daten', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book nl-11 mathegy7-nl:
        // achsentrick (also on the GY 9 pages)
        'Abgeschnittene Achse': 'Afgesneden as', 'Bild statt Balken': 'Plaatje in plaats van staven', 'Achse beginnt bei': 'As begint bij', 'Trick': 'Truc',
        'Säulendiagramm Mitglieder eines Sportvereins': 'Staafdiagram: leden van een sportclub',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
            'De as begint niet bij nul. Bij staven is dat altijd misleidend, want het oog vergelijkt hun hoogtes. In lijndiagrammen laat men de as vaak later beginnen, maar dan met een duidelijk breukteken.',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': 'As vanaf nul: de hoogtes kun je eerlijk vergelijken.',
        '2020: 100 Mio. €': '2020: € 100 mln.', '2025: 200 Mio. €': '2025: € 200 mln.',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': 'Twee geldsymbolen, het tweede twee keer zo hoog en twee keer zo breed',
        'Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.':
            'De omzet is <b>verdubbeld</b>. Het rechter plaatje is twee keer zo hoog, maar ook twee keer zo breed.',
        'Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.':
            'Het oog vergelijkt oppervlaktes: $2 \\times 2 = 4$, het plaatje lijkt <b>vier keer</b> zo groot. Als ruimtefiguur getekend zelfs $2^3 = 8$ keer.',
        // book nl-13 mathegy9-nl:
        // book nl-16 mathe7-nl:
        // book nl-18 mathe9-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // mittelwerte (blf-stochastik): modus, mediaan, gemiddelde, uitschieter
        'Ausreißer dazu (75 min)': 'Uitschieter erbij (75 min)', 'Ausreißer weg': 'Uitschieter weg', 'Fahrzeit in min': 'Reistijd in min',
        'Median': 'Mediaan', 'Mittelwert': 'Gemiddelde', 'Modalwert': 'Modus',
        'Punktdiagramm der Fahrzeiten mit Median und Mittelwert': 'Stippendiagram van de reistijden met mediaan en gemiddelde',
        'Zieh die Punkte. Ein einzelner weiter Weg verschiebt den Mittelwert deutlich, den Median kaum.':
            'Sleep de punten. Eén enkele lange reistijd verschuift het gemiddelde duidelijk, de mediaan nauwelijks.',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book nl-11 mathegy7-nl:
        // achsentrick
        ['Tatsächlich: $', 'In werkelijkheid: $'], ['$, also ein Plus von ', '$, dus een toename van '],
        // book nl-13 mathegy9-nl:
        // book nl-16 mathe7-nl:
        // book nl-18 mathe9-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // mittelwerte: "Geordnet ($n = 9$): …", "keiner …"
        ['Geordnet ($n = ', 'Geordend ($n = '], ['keiner (jeder Wert kommt nur einmal vor)', 'geen (elke waarde komt maar één keer voor)'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-11 mathegy7-nl:
        // achsentrick: "Mitglieder eines Sportvereins. Die letzte Säule <b>wirkt</b> 3,7-mal so hoch wie die erste."
        [/Mitglieder eines Sportvereins\. Die letzte Säule <b>wirkt<\/b> ([\d,]+)-mal so hoch wie die erste\./g,
            'Leden van een sportclub. De laatste staaf <b>lijkt</b> $1 keer zo hoog als de eerste.'],
        // book nl-13 mathegy9-nl:
        // book nl-16 mathe7-nl:
        // book nl-18 mathe9-nl:
        // book nl-24 pruefung-nl (Abitur: start page, abi-*):
        // book nl-24b pruefung-nl (BLF, Vergleichsarbeit: blf-*, va-*):
        // mittelwerte: several modes "15 und 18 min", "8 und 15 und 30 min" (only numbers followed by min)
        [/(\d) und (?=\d+(?: und \d+)* min\b)/g, '$1 en '],
    ]
});
