/* js/buch-uk/os6.js — Ukrainian for the widgets of js/buch-os6.js.
 * Loaded by the Ukrainian editions right after js/buch-os6.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os6.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os6', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os6/*)
        // TANS (tangramos6): the names of the seven tans (lower case as in German, the square and the parallelogram as words of gy6)
        'großes Dreieck': 'великий трикутник', 'mittleres Dreieck': 'середній трикутник', 'kleines Dreieck': 'малий трикутник', 'Quadrat': 'Квадрат',
        'Parallelogramm': 'Паралелограм',
        // book uk-1 mathe5-uk:
        // wuerfelbauos6: тіло з кубиків, план споруди (вигляд згори з висотами), вигляд спереду / справа; об’єм, площа поверхні
        'Treppe': 'Сходинки', 'Turm': 'Вежа', 'Mauer': 'Стіна', 'Selbst bauen': 'Своя споруда', 'Körper': 'Тіло', 'vorne': 'спереду',
        'Körper aus Würfeln im Schrägbild': 'Тіло з кубиків на об’ємному рисунку', 'Bauplan: Draufsicht mit den Höhen': 'План: вигляд згори з висотами',
        'Bauplan': 'План', 'von vorn': 'вигляд спереду', 'von rechts': 'вигляд справа', 'Neu': 'Спочатку',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'Натисни на клітинку плану: число показує, скільки кубиків там стоїть один на одному (до 3, потім знову 0). Довжина ребра 1 см.',
        // book uk-2 mathe6-uk:
        // all os6 strings OS 6 needs besides the uk0 tans and wuerfelbauos6 (uk-1); "Quadrat", "Parallelogramm" are the uk0 words
        // tangramos6 (chapter В)
        'Tangram: sieben Teile in einem Quadrat': 'Танграм: сім частин у квадраті',
        // hanoios6: диск, стрижень, хід ("Neu" is the gy5 word Спочатку)
        '3 Scheiben': '3 диски', '4 Scheiben': '4 диски', '5 Scheiben': '5 дисків', '6 Scheiben': '6 дисків', 'Anzahl der Scheiben': 'Кількість дисків',
        'Lösung zeigen': 'Показати розв’язання', 'Mit der kleinstmöglichen Zahl von Zügen.': 'Найменшою можливою кількістю ходів.',
        'Nicht erlaubt: Eine größere Scheibe darf nie auf einer kleineren liegen.': 'Так не можна: більший диск ніколи не може лежати на меншому.',
        'Bringe alle Scheiben von A nach C. Tippe erst auf den Stab, von dem du nimmst, dann auf den Ziel-Stab. Immer nur eine Scheibe, nie eine größere auf eine kleinere.':
            'Перенеси всі диски з A на C. Спочатку натисни на стрижень, з якого береш диск, потім — на стрижень, куди його кладеш. Щоразу лише один диск і ніколи більший на менший.',
        // nimos6: сірники, брати
        '15 Hölzer': '15 сірників', '21 Hölzer': '21 сірник', '30 Hölzer': '30 сірників', 'Anzahl der Hölzer': 'Кількість сірників', 'ohne Hilfe': 'без підказки',
        'Vierer zeigen': 'Показати четвірки', 'Hilfe': 'Підказка', 'Nimm 1': 'Візьми 1', 'Nimm 2': 'Візьми 2', 'Nimm 3': 'Візьми 3',
        'Der Computer überlegt …': 'Комп’ютер думає …', 'Du bist dran: Nimm 1, 2 oder 3 Hölzer.': 'Твій хід: візьми 1, 2 або 3 сірники.',
        // schiebeos6: «п’ятнашки», фішка, вільна клітинка ("Größe" is only the aria label of the size buttons: the gy5 word Величина)
        '3 × 3 · 8 Steine': '3 × 3 · 8 фішок', '4 × 4 · 15 Steine': '4 × 4 · 15 фішок', 'Mischen': 'Перемішати', 'Ordnen': 'Упорядкувати',
        'Geordnet. Tippe auf „Mischen“.': 'Упорядковано. Натисни «Перемішати».',
        'Tippe auf einen Stein neben der Lücke, er rutscht hinein. Ordne die Zahlen der Reihe nach, die Lücke unten rechts.':
            'Натисни на фішку поруч із вільною клітинкою — вона туди зсунеться. Розстав числа по порядку, вільна клітинка — праворуч унизу.',
        'Grün: Der Stein steht schon richtig. Gemischt wird nur mit erlaubten Zügen, darum ist jedes Puzzle lösbar. Vertauscht man dagegen zwei Steine, geht es nie mehr auf.':
            'Зелена фішка вже стоїть на своєму місці. Перемішують лише дозволеними ходами, тому кожну головоломку можна розв’язати. А якщо поміняти місцями дві фішки, вона вже ніколи не складеться.',
        // augensummeos6: two dice ("1-mal" … "Löschen" are the gy6 words)
        'Die 36 Ergebnisse zweier Würfel mit ihrer Augensumme': '36 результатів кидання двох кубиків і суми очок',
        'Säulendiagramm: relative Häufigkeiten der Augensummen': 'Стовпчаста діаграма: відносні частоти сум очок',
        // book uk-3 mathe7-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // titelbildos6 (the cover)
        ['Titelbild: ein Tangram-Quadrat aus sieben Teilen, ein Kreis mit drei farbigen Vierteln, ein Zahlenstrahl, der Turm von Hanoi und ein Körper aus Würfeln',
            'Обкладинка: квадрат танграму із семи частин, круг із трьома кольоровими чвертями, числовий промінь, Ханойська вежа й тіло з кубиків'],
        // tangramos6: the lines under the piece's name (the bold name, the list of the twins and the 4 cm sentence are rules below)
        ['Anteil am Quadrat: $', 'Частка квадрата: $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'Натисни на частину. Усі сім разом утворюють цілий квадрат: $'],
        // hanoios6 and schiebeos6: the count of the moves
        ['Züge: <b>', 'Ходів: <b>'], ['Mindestens nötig: $', 'Щонайменше потрібно: $'], ['<b>Geschafft!</b>', '<b>Готово!</b>'],
        // nimos6: the end of the game (no gendered past for «ти») and the help line
        ['Du hast das letzte Holz genommen und gewonnen!', 'Останній сірник у тебе — перемога твоя!'], ['Der Computer hat das letzte Holz genommen.', 'Останній сірник узяв комп’ютер.'],
        [' Probier es noch einmal.', ' Спробуй ще раз.'], ['Wer das letzte Holz nimmt, gewinnt.', 'Хто бере останній сірник, той виграє.'],
        [' Die Farben zeigen Vierergruppen vom Ende her: Lass dem Computer immer ein Vielfaches von 4 übrig.',
            ' Кольори показують четвірки, рахуючи від кінця: завжди залишай комп’ютеру число сірників, кратне 4.'],
        // augensummeos6: the help line around the list of the six ways to make 7
        ['Tippe auf ein Feld oder eine Säule. Die gestrichelte Linie zeigt den Anteil der Felder. Die 7 hat die meisten Felder (',
            'Натисни на клітинку або на стовпчик. Пунктирна лінія показує частку клітинок. Найбільше клітинок має 7 ('],
        ['), die 2 und die 12 nur eins.', '), а 2 і 12 — лише по одній.'],
        // book uk-3 mathe7-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book uk-1 mathe5-uk:
        // wuerfelbauos6: "<b>7</b> кубиків · об’єм $7\text{ см}^3$ · площа поверхні $30\text{ см}^2$"
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, (m, n) => '<b>' + n + '</b> ' + BuchUK.plural(n, 'кубик', 'кубики', 'кубиків') + ' · об’єм $'],
        [/\$ · Oberfläche \$/g, '$$ · площа поверхні $$'], [/\\text\{ ?cm\}/g, '\\text{ см}'],
        // book uk-2 mathe6-uk:
        // tangramos6: the bold name of the piece with a capital letter, the pieces of the same size, the area for a 4 cm square
        [/(<p style="margin:0"><b>)(Quadrat|Parallelogramm|großes Dreieck|mittleres Dreieck|kleines Dreieck)(<\/b><\/p>)/g, (m, a, t, b) => a +
            ({ 'Quadrat': 'Квадрат', 'Parallelogramm': 'Паралелограм', 'großes Dreieck': 'Великий трикутник', 'mittleres Dreieck': 'Середній трикутник', 'kleines Dreieck': 'Малий трикутник' })[t] + b],
        [/Genauso groß: ([^<]*) \(hell markiert\)\./g, (m, l) => 'Такої самої площі: ' + l.split(', ').map(n => ({ 'großes Dreieck': 'великий трикутник',
            'mittleres Dreieck': 'середній трикутник', 'kleines Dreieck': 'малий трикутник', 'Quadrat': 'квадрат', 'Parallelogramm': 'паралелограм' })[n] || n).join(', ') +
            ' (виділено світлим).'],
        [/Ist das Quadrat 4 (?:cm|см) × 4 (?:cm|см) groß, hat das Teil \$/g, () => 'Якщо квадрат має розміри 4 см × 4 см, то площа частини — $'],
        // hanoios6
        [/^Turm von Hanoi mit (\d+) Scheiben$/, (m, n) => 'Ханойська вежа з ' + n + ' ' + BuchUK.plural(n, 'диска', 'дисків', 'дисків')],
        [/Es geht auch mit (\d+) Zügen\./g, (m, n) => 'Можна й за ' + n + ' ' + BuchUK.plural(n, 'хід', 'ходи', 'ходів') + '.'],
        // nimos6: the log "Ти: 1 · Комп’ютер: 3", the picture, "Залишилося 17 сірників."
        [/\bDu: (?=\d)/g, 'Ти: '], [/\bComputer: (?=\d)/g, 'Комп’ютер: '],
        [/^(\d+) Hölzer liegen noch$/, (m, n) => 'Залишилося ' + n + ' ' + BuchUK.plural(n, 'сірник', 'сірники', 'сірників')],
        [/<p style="margin:0">Noch <b>(\d+)<\/b> Hölzer\.<\/p>/g, (m, n) => '<p style="margin:0">Залишилося <b>' + n + '</b> ' + BuchUK.plural(n, 'сірник', 'сірники', 'сірників') + '.</p>'],
        // schiebeos6
        [/^Schiebepuzzle mit (\d+) Steinen$/, (m, n) => '«П’ятнашки» з ' + n + ' ' + BuchUK.plural(n, 'фішки', 'фішок', 'фішок')],
        [/<b>Geschafft in (\d+) Zügen!<\/b>/g, (m, n) => '<b>Готово за ' + n + ' ' + BuchUK.plural(n, 'хід', 'ходи', 'ходів') + '!</b>'],
        // augensummeos6: "100 кидків · останній 3 + 4 = 7", "Сума очок 7: 17 разів, відносна частота $…$", " · у сітці 6 з 36 клітинок, тобто $…$"
        [/<p style="margin:0">(\d+) Würfe/g, (m, n) => '<p style="margin:0">' + n + ' ' + BuchUK.plural(n, 'кидок', 'кидки', 'кидків')], [/ · zuletzt (?=\d)/g, ' · останній: '],
        [/Augensumme <b>(\d+)<\/b>: (\d+)-mal(, relativ \$)?/g, (m, s, k, r) => 'Сума очок <b>' + s + '</b>: ' + k + ' ' + BuchUK.plural(k, 'раз', 'рази', 'разів') +
            (r ? ', відносна частота $' : '')],
        [/ · im Gitter (\d+) von 36 Feldern, also \$/g, (m, w) => ' · у сітці ' + w + ' з 36 клітинок, тобто $'],
        // book uk-3 mathe7-uk:
    ]
});
