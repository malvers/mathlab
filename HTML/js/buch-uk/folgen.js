/* js/buch-uk/folgen.js — Ukrainian for the widgets of js/buch-folgen.js.
 * Loaded by the Ukrainian editions right after js/buch-folgen.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/folgen.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('folgen', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ of folge (uk-12): the names of the six sequences (Folge = послідовність, arithmetische / geometrische Folge = прогресія)
        'arithmetisch': 'арифметична', 'geometrisch': 'геометрична', 'alternierend': 'знакозмінна', 'Fibonacci': 'Фібоначчі', 'Heron (√2)': 'Герон (√2)',
        // book uk-12 mathegy10-uk:
        // folge (lb4-5): Glied = член послідовності, Schranke = межа (обмеженість), Grenzwert = границя
        'Folge': 'Послідовність', 'Anzahl der Glieder': 'Кількість членів', 'Glieder einer Zahlenfolge als Punkte': 'Члени числової послідовності як точки',
        'Monotonie:': 'Монотонність:', 'Schranken:': 'Обмеженість:', 'Grenzwert:': 'Границя:',
        // epsilonschlauch (lb4-5): Schlauch = смуга
        'Breite $\\varepsilon$ des Schlauchs': 'Ширина смуги $\\varepsilon$', 'Folgenglieder und ein Streifen um den Grenzwert': 'Члени послідовності й смуга навколо границі',
        // kreisparameter (lb4-5): параметричне задання, піввісь ('Abspielen', 'Anhalten' as in funktionen)
        'Ellipse (Ausblick)': 'Еліпс (погляд уперед)', 'Kurve': 'Крива', 'Ein Punkt läuft auf einem Kreis, gesteuert vom Parameter t': 'Точка рухається по колу, керована параметром t',
        'Parameter $t$ (Winkel)': 'Параметр $t$ (кут)', 'Radius $r$': 'Радіус $r$', 'Halbachse $a$': 'Піввісь $a$', 'Halbachse $b$': 'Піввісь $b$',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // SEQ of folge (uk-12): monotony, bounds and limit of the six sequences (phrases: some start with <b>, a word key would never match)
        ['streng monoton <b>steigend</b>: $a_{n+1} - a_n = 3 > 0$', 'строго <b>зростає</b>: $a_{n+1} - a_n = 3 > 0$'],
        ['nach unten beschränkt ($a_n \\geq 2$), nach oben <b>nicht</b> beschränkt', 'обмежена знизу ($a_n \\geq 2$), зверху <b>не</b> обмежена'],
        ['kein Grenzwert: Die Glieder wachsen über jede Grenze.', 'границі немає: члени перевищують будь-яку межу.'],
        ['streng monoton <b>fallend</b>: $\\tfrac{a_{n+1}}{a_n} = 0{,}5 < 1$', 'строго <b>спадає</b>: $\\tfrac{a_{n+1}}{a_n} = 0{,}5 < 1$'],
        ['beschränkt: $0 < a_n \\leq 8$', 'обмежена: $0 < a_n \\leq 8$'], ['Grenzwert $0$', 'границя $0$'],
        ['streng monoton <b>fallend</b>: $\\tfrac1n$ wird immer kleiner', 'строго <b>спадає</b>: $\\tfrac1n$ стає дедалі меншим'],
        ['beschränkt: $1 < a_n \\leq 2$', 'обмежена: $1 < a_n \\leq 2$'], ['Grenzwert $1$', 'границя $1$'],
        ['<b>nicht</b> monoton: Das Vorzeichen wechselt bei jedem Glied', '<b>не</b> монотонна: знак змінюється на кожному члені'],
        ['beschränkt: $-1 \\leq a_n \\leq \\tfrac12$', 'обмежена: $-1 \\leq a_n \\leq \\tfrac12$'],
        ['Grenzwert $0$, von beiden Seiten abwechselnd', 'границя $0$, наближення почергово з обох боків'],
        ['ab dem zweiten Glied streng monoton <b>steigend</b>', 'починаючи з другого члена строго <b>зростає</b>'], ['nach oben <b>nicht</b> beschränkt', 'зверху <b>не</b> обмежена'],
        ['kein Grenzwert. Aber die Quotienten $\\tfrac{a_{n+1}}{a_n}$ nähern sich dem goldenen Schnitt $1{,}618\\ldots$',
            'границі немає. Але частки $\\tfrac{a_{n+1}}{a_n}$ наближаються до золотого перерізу $1{,}618\\ldots$'],
        ['ab dem zweiten Glied streng monoton <b>fallend</b>', 'починаючи з другого члена строго <b>спадає</b>'], ['beschränkt: $1 \\leq a_n \\leq 1{,}5$', 'обмежена: $1 \\leq a_n \\leq 1{,}5$'],
        ['Grenzwert $\\sqrt2 \\approx 1{,}414214$, schon $a_5$ stimmt auf elf Nachkommastellen', 'границя $\\sqrt2 \\approx 1{,}414214$, уже $a_5$ збігається з нею до одинадцятого знака після коми'],
        // book uk-12 mathegy10-uk:
        // folge: the formulas above the three lines
        ['explizit: keine einfache Formel, die Folge ist <b>rekursiv</b> festgelegt.', 'явно: простої формули немає, послідовність задано <b>рекурентно</b>.'],
        ['explizit: $', 'явно: $'], ['rekursiv: $', 'рекурентно: $'],
        // epsilonschlauch: the first line (the third is a rule)
        ['$ hat den Grenzwert $g = ', '$ має границю $g = '], ['$. Schlauch: $', '$. Смуга: $'],
        // kreisparameter: the check and the ellipse
        ['$. Jeder Wert von $t$ liefert einen Punkt, der genau $r$ vom Mittelpunkt entfernt ist.', '$. Кожне значення $t$ дає точку, що лежить рівно на відстані $r$ від центра.'],
        ['Mit zwei verschiedenen Halbachsen wird der Kreis in einer Richtung gestreckt: eine <b>Ellipse</b>, $', 'Із двома різними півосями коло розтягується в одному напрямку: це <b>еліпс</b>, $'],
        ['$. So laufen Planeten um die Sonne.', '$. Так планети рухаються навколо Сонця.'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs folgen/*)
        // book uk-12 mathegy10-uk:
        // kreisparameter: the circle on its seg button ('Kreis' is 'Круг' as a word in gy5 / gy6: the disc of the fractions)
        [/(data-v="kreis">)Kreis(?=<)/g, '$1Коло'],
        // epsilonschlauch: "Ab $n_0 = 5$ liegen alle weiteren Glieder im Schlauch, davor liegen 4 außerhalb. …" with the Ukrainian plural
        [/Ab \$n_0 = (\d+)\$ liegen <b>alle<\/b> weiteren Glieder im Schlauch, davor (?:liegen (\d+) außerhalb|keines außerhalb)\. Mach \$\\varepsilon\$ kleiner: \$n_0\$ wird größer, aber es gibt <b>immer<\/b> eins\. Genau das bedeutet „Grenzwert“\./g,
            (m, n0, k) => 'Починаючи з $n_0 = ' + n0 + '$, <b>усі</b> наступні члени лежать у смузі, а перед цим ' +
                (k ? k + ' ' + BuchUK.plural(k, 'член лежить', 'члени лежать', 'членів лежать') + ' поза нею' : 'поза нею немає жодного') +
                '. Зменш $\\varepsilon$: $n_0$ зросте, але такий номер <b>завжди</b> існує. Саме це й означає «границя».'],
    ]
});
