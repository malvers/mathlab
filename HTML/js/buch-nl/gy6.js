/* js/buch-nl/gy6.js — Dutch for the widgets of js/buch-gy6.js.
 * Loaded by the Dutch editions right after js/buch-gy6.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('gy6', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // titelbildgy6 (the cover of GY 6)
        'Titelbild: ein Kreis mit drei farbigen Achteln, die Primzahlen bis 30 als leuchtende Punkte, ein Dreieck mit seinen drei Winkeln und der Parallelen durch die Spitze, ein Dreiecksprisma im Schrägbild':
            'Omslag: een cirkel met drie gekleurde achtsten, de priemgetallen tot 30 als lichtende stippen, een driehoek met zijn drie hoeken en de evenwijdige lijn door de top, een driehoekig prisma in schuin aanzicht',
        // book nl-10 mathegy6-nl:
        // bruchbild6: teller, noemer; "kommagetal" for the German Dezimalzahl
        'Zähler': 'Teller', 'Nenner': 'Noemer', 'Kreis': 'Cirkel', 'Streifen': 'Strook', 'Bild': 'Afbeelding',
        'Der Bruch ist eine natürliche Zahl.': 'De breuk is een natuurlijk getal.',
        'Zähler kleiner': 'Teller kleiner', 'Zähler größer': 'Teller groter', 'Nenner kleiner': 'Noemer kleiner', 'Nenner größer': 'Noemer groter',
        // mengen6: ℕ (with 0, as in Dutch schools) and ℚ⁺ "de gebroken getallen"; the reasons of the twelve numbers
        'Mengendiagramm: die natürlichen Zahlen liegen innerhalb der gebrochenen Zahlen': 'Venndiagram: de natuurlijke getallen liggen binnen de gebroken getallen',
        'Richtig.': 'Goed.', 'Noch nicht.': 'Nog niet.', 'Noch einmal': 'Nog een keer',
        'Rechne den Wert aus: Ist das eine ganze Zahl ohne Rest?': 'Reken de waarde uit: is dat een geheel getal zonder rest?',
        'Liegt die Zahl vielleicht zwischen zwei natürlichen Zahlen?': 'Ligt het getal misschien tussen twee natuurlijke getallen?',
        'in $\\mathbb{N}$ (und damit auch in $\\mathbb{Q}^+$)': 'in $\\mathbb{N}$ (en dus ook in $\\mathbb{Q}^+$)',
        'nur in $\\mathbb{Q}^+$': 'alleen in $\\mathbb{Q}^+$',
        '5 ist eine natürliche Zahl, und jede natürliche Zahl ist auch eine gebrochene Zahl: $5 = \\tfrac51$.':
            '5 is een natuurlijk getal, en elk natuurlijk getal is ook een gebroken getal: $5 = \\tfrac51$.',
        '$\\tfrac34$ liegt zwischen 0 und 1. Das ist keine natürliche Zahl.': '$\\tfrac34$ ligt tussen 0 en 1. Dat is geen natuurlijk getal.',
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': '$0{,}5 = \\tfrac12$ ligt tussen 0 en 1.',
        '$\\tfrac{12}{4} = 3$. Der Bruch sieht nur anders aus als die 3.': '$\\tfrac{12}{4} = 3$. De breuk ziet er alleen anders uit dan de 3.',
        'In der Schule zählt die 0 zu den natürlichen Zahlen.': 'Op school hoort de 0 bij de natuurlijke getallen.',
        '$2{,}5$ liegt zwischen 2 und 3.': '$2{,}5$ ligt tussen 2 en 3.',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': '$\\tfrac13 = 0{,}\\overline{3}$ ligt tussen 0 en 1.',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4{,}0 = 4$. De nul achter de komma verandert niets.',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': '$\\tfrac92 = 4{,}5$ ligt tussen 4 en 5.',
        '$\\mathbb{N}$: die natürlichen Zahlen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: die gebrochenen Zahlen, also alle Zahlen, die man als Bruch $\\tfrac{p}{q}$ schreiben kann.<br>Jede natürliche Zahl ist auch eine gebrochene Zahl: $\\mathbb{N} \\subset \\mathbb{Q}^+$.':
            '$\\mathbb{N}$: de natuurlijke getallen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: de gebroken getallen, dus alle getallen die je als breuk $\\tfrac{p}{q}$ kunt schrijven.<br>Elk natuurlijk getal is ook een gebroken getal: $\\mathbb{N} \\subset \\mathbb{Q}^+$.',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy6/*)
        // book nl-10 mathegy6-nl:
        // bruchbild6 (after the rules: × for the product)
        ['Bruch: $', 'Breuk: $'], ['Dezimalzahl: $', 'Kommagetal: $'], ['Prozent: $', 'Procent: $'],
        ['Der gekürzte Nenner ', 'De vereenvoudigde noemer '],
        [' hat nur die Primfaktoren 2 und 5. Erweitern mit $', ' heeft alleen de priemfactoren 2 en 5. Teller en noemer keer $'],
        ['. Die Dezimalzahl <b>bricht ab</b>.', '. Het kommagetal <b>houdt op</b>.'],
        [' enthält den Primfaktor $', ' bevat de priemfactor $'],
        ['$. Auf 10, 100, 1000 … kann man nicht erweitern: Die Dezimalzahl ist <b>periodisch</b>.', '$. De noemer 10, 100, 1000 … maken lukt niet: het kommagetal is <b>repeterend</b>.'],
        // mengen6: "$5 \\in \\mathbb{Q}^+$ und $5 \\in \\mathbb{N}$", "…, aber $x \\notin \\mathbb{N}$"
        ['$ und $', '$ en $'], [', aber $', ', maar $'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-10 mathegy6-nl:
        // bruchbild6: the picture's name and the sentence for zero parts
        [/Bild des Bruches (\d+) durch (\d+)/g, 'Afbeelding van de breuk $1/$2'],
        [/Null Teile von (\d+) sind nichts: \$0\$\./g, 'Nul stukken van $1 is niets: $$0$$.'],
        // mengen6: the question and the end
        [/Zahl (\d+) von (\d+): Wohin gehört <b>/g, 'Getal $1 van $2: waar hoort <b>'],
        [/Alle Zahlen sind einsortiert, (\d+) von (\d+) gleich beim ersten Versuch richtig\./g, 'Alle getallen zijn ingedeeld, $1 van de $2 meteen bij de eerste poging goed.'],
        [/Alle Zahlen sind einsortiert\./g, 'Alle getallen zijn ingedeeld.'],
    ]
});
