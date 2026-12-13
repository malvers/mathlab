/* js/buch-nl/zahlen.js — Dutch for the widgets of js/buch-zahlen.js.
 * Loaded by the Dutch editions right after js/buch-zahlen.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('zahlen', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        // schaltung (the circuits are helpers of the module: CIRCUITS)
        'Reihe (UND)': 'Serie (EN)',
        'Parallel (ODER)': 'Parallel (OF)',
        'Wechselschaltung': 'Hotelschakeling',
        'Die Lampe leuchtet nur, wenn <b>beide</b> Schalter geschlossen sind.': 'De lamp brandt alleen als <b>beide</b> schakelaars gesloten zijn.',
        'Die Lampe leuchtet, wenn <b>mindestens einer</b> der Schalter geschlossen ist.': 'De lamp brandt als <b>minstens één</b> van de schakelaars gesloten is.',
        'Treppenhaus: Jeder der beiden Schalter kann die Lampe ein- und ausschalten. Sie leuchtet, wenn beide Schalter <b>gleich</b> stehen.': 'Trappenhuis: elk van de twee schakelaars kan de lamp aan- en uitzetten. Hij brandt als beide schakelaars <b>gelijk</b> staan.',
        // book nl-6 mathefos11-nl:
        // zahlenbereiche
        'Kleinster Bereich:': 'Kleinste verzameling:',
        'Nächste Zahl': 'Volgend getal',
        'DIE ZAHL': 'HET GETAL',
        'Richtig!': 'Goed!',
        'In welchen <b>kleinsten</b> Zahlenbereich gehört sie? Tippe auf einen Knopf oder ins Bild.': 'Bij welke <b>kleinste</b> getalverzameling hoort het? Tik op een knop of in de figuur.',
        'Zahlenbereiche als ineinander liegende Mengen: N in Z in Q in R': 'Getalverzamelingen als verzamelingen in elkaar: N in Z in Q in R',
        // komplex
        'Rechenart': 'Bewerking',
        'Gaußsche Zahlenebene mit zwei komplexen Zahlen als Pfeile': 'Complexe vlak met twee complexe getallen als pijlen',
        'Ergebnis': 'Uitkomst',
        // schaltung
        'Schaltung': 'Schakeling',
        'Schalter $a$ umlegen': 'Schakelaar $a$ omzetten',
        'Schalter $b$ umlegen': 'Schakelaar $b$ omzetten',
        'Schalter a': 'Schakelaar a',
        'Schalter b': 'Schakelaar b',
        'Quelle': 'Bron',
        'Stromkreis mit zwei Schaltern und einer Lampe': 'Stroomkring met twee schakelaars en een lamp',
        // book nl-13 mathegy9-nl:
        // book nl-20 mathegy10-nl:
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        ['Titelbild: zwei Geraden mit Schnittpunkt, eine Parabel, eine Funktion dritten Grades mit drei Nullstellen und ein Säulendiagramm',
            'Omslag: twee lijnen met hun snijpunt, een parabool, een functie van de derde graad met drie nulpunten en een staafdiagram'],
        // zahlenbereiche: why a number belongs to its set (helpers NUMS, SET_NAME) - "het getal" is neuter
        ['eine natürliche Zahl', 'een natuurlijk getal'],
        ['eine negative ganze Zahl', 'een negatief geheel getal'],
        ['ein Bruch, der keine ganze Zahl ist', 'een breuk die geen geheel getal is'],
        ['periodisch: ', 'repeterend: '],
        ['$ ist irrational: nicht abbrechend und nicht periodisch', '$ is irrationaal: niet eindig en niet repeterend'],
        ['$ ist irrational', '$ is irrationaal'],
        [' ist irrational', ' is irrationaal'],
        ['nicht abbrechend und nicht periodisch, also irrational', 'niet eindig en niet repeterend, dus irrationaal'],
        ['$5$ ist keine Quadratzahl, also ist $\\sqrt{5}$ irrational', '$5$ is geen kwadraat, dus $\\sqrt{5}$ is irrationaal'],
        ['der Betrag: ', 'de absolute waarde: '],
        ['natürliche Zahlen', 'natuurlijke getallen'],
        ['ganze Zahlen', 'gehele getallen'],
        ['rationale Zahlen', 'rationale getallen'],
        ['reelle Zahlen', 'reële getallen'],
        // book nl-6 mathefos11-nl:
        // zahlenbereiche: the answers
        ['$ liegt in $', '$ ligt in $'],
        ['. Damit liegt sie auch in jedem größeren Bereich.', '. Daarmee ligt het ook in elke grotere verzameling.'],
        ['Sie liegt zwar in $', 'Het ligt wel in $'],
        ['$, aber es gibt einen <b>kleineren</b> Bereich.', '$, maar er is een <b>kleinere</b> verzameling.'],
        ['Nein, $', 'Nee, $'],
        ['$ gehört nicht zu den ', '$ hoort niet bij de '],
        ['. Tipp: ', '. Tip: '],
        [' · Richtig: ', ' · goed: '],
        ['Richtig: ', 'Goed: '],
        ['Lässt sie sich als Bruch schreiben?', 'Kun je het als breuk schrijven?'],
        ['Rechne sie zuerst aus.', 'Reken het eerst uit.'],
        // komplex
        ['\\text{(an der reellen Achse gespiegelt)}', '\\text{(gespiegeld in de reële as)}'],
        [' · Betrag $', ' · modulus $'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird aus dem letzten Summanden eine reelle Zahl. Die Beträge multiplizieren sich, die Winkel addieren sich.', 'Omdat $\\mathrm{i}^2 = -1$, wordt de laatste term een reëel getal. De moduli worden vermenigvuldigd, de hoeken opgeteld.'],
        // schaltung: L is the lamp (lamp)
        ['Term: $L = ', 'Formule: $L = '],
        ['$ · jetzt: $a = ', '$ · nu: $a = '],
        ['$ → Lampe <b>', '$ → lamp <b>'],
        // book nl-13 mathegy9-nl:
        // book nl-20 mathegy10-nl:
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-6 mathefos11-nl:
        // zahlenbereiche: "Richtig: 3 von 5"
        [/Richtig: (\d+) von (\d+)/g, 'Goed: $1 van $2'],
        // schaltung: "Lampe <b>an</b>" / "<b>aus</b>" (the rules run before the pieces)
        [/Lampe <b>an<\/b>/g, 'Lampe <b>aan</b>'], [/Lampe <b>aus<\/b>/g, 'Lampe <b>uit</b>'],
        // book nl-13 mathegy9-nl:
        // book nl-20 mathegy10-nl:
    ]
});
