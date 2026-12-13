/* js/buch-nl/os6.js — Dutch for the widgets of js/buch-os6.js.
 * Loaded by the Dutch editions right after js/buch-os6.js; the engine and the shared words are in js/buch-nl.js.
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
window.BuchNL && BuchNL.add('os6', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs os6/*)
        // the helpers of the module (the pieces of the tangram, the start shapes of wuerfelbauos6), reported for every page that loads it;
        // the same Dutch as mathe6-nl (nl-15) writes for them
        'Quadrat': 'Vierkant', 'Parallelogramm': 'Parallellogram', 'Treppe': 'Trap', 'Turm': 'Toren', 'Mauer': 'Muur', 'Selbst bauen': 'Zelf bouwen',
        // book nl-14 mathe5-nl:
        // wuerfelbauos6 (lb3-2): exactly the Dutch of mathe6-nl (nl-15), identical copies for the merge
        'vorne': 'voor', 'Körper aus Würfeln im Schrägbild': 'Ruimtefiguur van kubussen in scheve projectie',
        'Bauplan: Draufsicht mit den Höhen': 'Bouwplan: bovenaanzicht met de hoogtes', 'Bauplan': 'Bouwplan',
        'von vorn': 'van voren', 'von rechts': 'van rechts',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'Tik in het bouwplan op een vakje: het getal zegt hoeveel kubussen daar op elkaar staan (tot 3, daarna weer 0). Ribbe 1 cm.',
        // book nl-15 mathe6-nl:
        // the helpers of the module (the pieces of the tangram), the same words as gy6
        'Quadrat': 'Vierkant', 'Parallelogramm': 'Parallellogram',
        // titelbildos6, wuerfelbauos6 (lb4): a solid of unit cubes ("Körper" is the geometrie word Ruimtefiguur)
        'Treppe': 'Trap', 'Turm': 'Toren', 'Mauer': 'Muur', 'Selbst bauen': 'Zelf bouwen', 'vorne': 'voor',
        'Körper aus Würfeln im Schrägbild': 'Ruimtefiguur van kubussen in scheve projectie',
        'Bauplan: Draufsicht mit den Höhen': 'Bouwplan: bovenaanzicht met de hoogtes', 'Bauplan': 'Bouwplan',
        'von vorn': 'van voren', 'von rechts': 'van rechts',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'Tik in het bouwplan op een vakje: het getal zegt hoeveel kubussen daar op elkaar staan (tot 3, daarna weer 0). Ribbe 1 cm.',
        // tangramos6 (chapter K; "Quadrat", "Parallelogramm" are the gy6 words)
        'Tangram: sieben Teile in einem Quadrat': 'Tangram: zeven stukken in een vierkant',
        // hanoios6 (chapter K): schijven, stokken, zetten ("Neu" is the gy5 word Opnieuw)
        '3 Scheiben': '3 schijven', '4 Scheiben': '4 schijven', '5 Scheiben': '5 schijven', '6 Scheiben': '6 schijven', 'Anzahl der Scheiben': 'Aantal schijven',
        'Lösung zeigen': 'Oplossing tonen', 'Mit der kleinstmöglichen Zahl von Zügen.': 'Met het kleinst mogelijke aantal zetten.',
        'Nicht erlaubt: Eine größere Scheibe darf nie auf einer kleineren liegen.': 'Niet toegestaan: een grotere schijf mag nooit op een kleinere liggen.',
        'Bringe alle Scheiben von A nach C. Tippe erst auf den Stab, von dem du nimmst, dann auf den Ziel-Stab. Immer nur eine Scheibe, nie eine größere auf eine kleinere.':
            'Breng alle schijven van A naar C. Tik eerst op de stok waar je een schijf vanaf pakt, dan op de stok waar hij heen moet. Telkens maar één schijf, nooit een grotere op een kleinere.',
        // nimos6 (chapter K): lucifers, pakken
        '15 Hölzer': '15 lucifers', '21 Hölzer': '21 lucifers', '30 Hölzer': '30 lucifers', 'Anzahl der Hölzer': 'Aantal lucifers', 'ohne Hilfe': 'zonder hulp',
        'Vierer zeigen': 'Viertallen tonen', 'Hilfe': 'Hulp', 'Nimm 1': 'Pak 1', 'Nimm 2': 'Pak 2', 'Nimm 3': 'Pak 3',
        'Der Computer überlegt …': 'De computer denkt na …', 'Du bist dran: Nimm 1, 2 oder 3 Hölzer.': 'Jij bent aan de beurt: pak 1, 2 of 3 lucifers.',
        // schiebeos6 (chapter K): de schuifpuzzel ("Größe" is only the aria label of the size buttons: the gy5 word Grootheid)
        '3 × 3 · 8 Steine': '3 × 3 · 8 blokjes', '4 × 4 · 15 Steine': '4 × 4 · 15 blokjes', 'Mischen': 'Husselen', 'Ordnen': 'Ordenen',
        'Geordnet. Tippe auf „Mischen“.': 'Op volgorde. Tik op „Husselen”.',
        'Tippe auf einen Stein neben der Lücke, er rutscht hinein. Ordne die Zahlen der Reihe nach, die Lücke unten rechts.':
            'Tik op een blokje naast het gat, dan schuift het erin. Zet de getallen op volgorde, met het gat rechtsonder.',
        'Grün: Der Stein steht schon richtig. Gemischt wird nur mit erlaubten Zügen, darum ist jedes Puzzle lösbar. Vertauscht man dagegen zwei Steine, geht es nie mehr auf.':
            'Groen: het blokje staat al goed. Er wordt alleen met toegestane zetten gehusseld, daarom is elke puzzel oplosbaar. Verwissel je daarentegen twee blokjes, dan lukt het nooit meer.',
        // augensummeos6 (chapter K): two dice ("1-mal" … "Löschen" are the gy6 words)
        'Die 36 Ergebnisse zweier Würfel mit ihrer Augensumme': 'De 36 uitkomsten van twee dobbelstenen met de som van de ogen',
        'Säulendiagramm: relative Häufigkeiten der Augensummen': 'Staafdiagram: relatieve frequenties van de sommen van de ogen',
        // book nl-16 mathe7-nl:
        // tangramos6 (os6 nl0 belongs to mathe5-nl; what OS 7 needs stands here)
        'großes Dreieck': 'Grote driehoek', 'mittleres Dreieck': 'Middelgrote driehoek', 'kleines Dreieck': 'Kleine driehoek',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs os6/*)
        // the pieces of the tangram
        ['großes Dreieck', 'grote driehoek'], ['mittleres Dreieck', 'middelgrote driehoek'], ['kleines Dreieck', 'kleine driehoek'],
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // titelbildos6 (the cover)
        ['Titelbild: ein Tangram-Quadrat aus sieben Teilen, ein Kreis mit drei farbigen Vierteln, ein Zahlenstrahl, der Turm von Hanoi und ein Körper aus Würfeln',
            'Omslag: een tangramvierkant van zeven stukken, een cirkel met drie gekleurde kwarten, een getallenlijn, de toren van Hanoi en een ruimtefiguur van kubussen'],
        // tangramos6: the pieces and the lines under the piece's name
        ['großes Dreieck', 'grote driehoek'], ['mittleres Dreieck', 'middelgrote driehoek'], ['kleines Dreieck', 'kleine driehoek'],
        ['Anteil am Quadrat: $', 'Deel van het vierkant: $'], ['Ist das Quadrat 4 cm × 4 cm groß, hat das Teil $', 'Is het vierkant 4 cm × 4 cm, dan is de oppervlakte van het stuk $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'Tik op een stuk. Alle zeven samen vormen het hele vierkant: $'],
        // hanoios6 and schiebeos6: the count of the moves
        ['Züge: <b>', 'Zetten: <b>'], ['Mindestens nötig: $', 'Minimaal nodig: $'], ['<b>Geschafft!</b>', '<b>Gelukt!</b>'],
        // nimos6: the end of the game and the help line
        ['Du hast das letzte Holz genommen und gewonnen!', 'Jij hebt de laatste lucifer gepakt en gewonnen!'], ['Der Computer hat das letzte Holz genommen.', 'De computer heeft de laatste lucifer gepakt.'],
        [' Probier es noch einmal.', ' Probeer het nog een keer.'], ['Wer das letzte Holz nimmt, gewinnt.', 'Wie de laatste lucifer pakt, wint.'],
        [' Die Farben zeigen Vierergruppen vom Ende her: Lass dem Computer immer ein Vielfaches von 4 übrig.', ' De kleuren tonen groepjes van vier, vanaf het eind geteld: laat voor de computer altijd een veelvoud van 4 over.'],
        // augensummeos6: the help line around the list of the six ways to make 7
        ['Tippe auf ein Feld oder eine Säule. Die gestrichelte Linie zeigt den Anteil der Felder. Die 7 hat die meisten Felder (', 'Tik op een vakje of een staaf. De gestippelde lijn toont het deel van de vakjes. De 7 heeft de meeste vakjes ('],
        ['), die 2 und die 12 nur eins.', '), de 2 en de 12 maar één.'],
        // book nl-16 mathe7-nl:
        // tangramos6
        ['Genauso groß: ', 'Even groot: '], [' (hell markiert).', ' (licht gemarkeerd).'],
        ['Tangram: sieben Teile in einem Quadrat', 'Tangram: zeven stukken in een vierkant'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-14 mathe5-nl:
        // wuerfelbauos6: "<b>7</b> Würfel · Volumen $7 cm³$ · Oberfläche $30 cm²$" (the rules of mathe6-nl, nl-15, identical copies)
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, (m, n) => '<b>' + n + '</b> ' + (n === '1' ? 'kubus' : 'kubussen') + ' · inhoud $'], [/\$ · Oberfläche \$/g, '$$ · oppervlakte $$'],
        // book nl-15 mathe6-nl:
        // wuerfelbauos6: "<b>7</b> Würfel · Volumen $7 cm³$ · Oberfläche $30 cm²$" (kubussen · inhoud · oppervlakte, as the page says)
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, (m, n) => '<b>' + n + '</b> ' + (n === '1' ? 'kubus' : 'kubussen') + ' · inhoud $'], [/\$ · Oberfläche \$/g, '$$ · oppervlakte $$'],
        // tangramos6: the bold name of the piece in lower case, like "grote driehoek", and the pieces of the same area
        [/(<p style="margin:0"><b>)(Quadrat|Parallelogramm|großes Dreieck|mittleres Dreieck|kleines Dreieck)(<\/b><\/p>)/g, (m, a, t, b) => a +
            ({ 'Quadrat': 'vierkant', 'Parallelogramm': 'parallellogram', 'großes Dreieck': 'grote driehoek', 'mittleres Dreieck': 'middelgrote driehoek', 'kleines Dreieck': 'kleine driehoek' })[t] + b],
        [/Genauso groß: ([^<]+?) \(hell markiert\)\./g, (m, list) => 'Even groot: ' + list.split(', ').map(t =>
            ({ 'Quadrat': 'vierkant', 'Parallelogramm': 'parallellogram', 'großes Dreieck': 'grote driehoek', 'mittleres Dreieck': 'middelgrote driehoek', 'kleines Dreieck': 'kleine driehoek' })[t] || t).join(', ') +
            ' (licht gemarkeerd).'],
        // hanoios6
        [/^Turm von Hanoi mit (\d+) Scheiben$/, 'Toren van Hanoi met $1 schijven'], [/Es geht auch mit (\d+) Zügen\./g, 'Het kan ook in $1 zetten.'],
        // nimos6: the log "Du: 1 · Computer: 3", the picture, "Noch 17 Hölzer."
        [/\bDu: (?=\d)/g, 'Jij: '],
        [/^(\d+) Hölzer liegen noch$/, (m, n) => (n === '1' ? 'Er ligt nog 1 lucifer' : 'Er liggen nog ' + n + ' lucifers')],
        [/<p style="margin:0">Noch <b>(\d+)<\/b> Hölzer\.<\/p>/g, (m, n) => '<p style="margin:0">Nog <b>' + n + '</b> ' + (n === '1' ? 'lucifer' : 'lucifers') + '.</p>'],
        // schiebeos6
        [/^Schiebepuzzle mit (\d+) Steinen$/, 'Schuifpuzzel met $1 blokjes'],
        [/<b>Geschafft in (\d+) Zügen!<\/b>/g, (m, n) => '<b>Gelukt in ' + n + (n === '1' ? ' zet!' : ' zetten!') + '</b>'],
        // augensummeos6: "100 Würfe · zuletzt 3 + 4 = 7", "Augensumme 7: 17-mal, relativ $…$", " · im Gitter 6 von 36 Feldern, also $…$"
        [/<p style="margin:0">(\d+) Würfe/g, (m, n) => '<p style="margin:0">' + n + (n === '1' ? ' worp' : ' worpen')], [/ · zuletzt (?=\d)/g, ' · laatste: '],
        [/Augensumme <b>(\d+)<\/b>: (\d+)-mal(, relativ \$)?/g, (m, s, k, r) => 'Som van de ogen <b>' + s + '</b>: ' + k + ' keer' + (r ? ', relatief $' : '')],
        [/ · im Gitter (\d+) von 36 Feldern, also \$/g, (m, w) => ' · in het rooster ' + w + (w === '1' ? ' vakje' : ' vakjes') + ' van de 36, dus $'],
        // book nl-16 mathe7-nl:
        // tangramos6: the list of the pieces of the same size, tied to its sentence
        [/Genauso groß: ([^<]*?) \(hell markiert\)\./g, (m, l) => 'Even groot: ' + l.replace(/großes Dreieck/g, 'grote driehoek').replace(/mittleres Dreieck/g, 'middelgrote driehoek')
            .replace(/kleines Dreieck/g, 'kleine driehoek').replace(/Quadrat/g, 'vierkant').replace(/Parallelogramm/g, 'parallellogram') + ' (licht gemarkeerd).'],
    ]
});
