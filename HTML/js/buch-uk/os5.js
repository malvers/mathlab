/* js/buch-uk/os5.js — Ukrainian for the widgets of js/buch-os5.js.
 * Loaded by the Ukrainian editions right after js/buch-os5.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os5.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os5', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os5/*)
        // book uk-1 mathe5-uk:
        // titelbildos5 (the cover of OS 5)
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            'Обкладинка: куб на рисунку та його розгортка, круг із двома зафарбованими третинами, відображений метелик, вавилонські числа клинописом і числовий промінь',
        // zahlenstrahlos5: числовий промінь, поділка (the step from mark to mark), попереднє / наступне число
        'Erkunden': 'Дослідження', 'Ablesen': 'Зчитування', 'Modus': 'Режим', 'Einteilung': 'Ціна поділки',
        'Welche Zahl ist markiert?': 'Яке число позначено?', 'Zahl': 'Число', 'Neue Aufgabe': 'Нове завдання',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            'Лічи поділки від лівого числа. Чому дорівнює крок від поділки до поділки?',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            'Перетягуй точку по числовому променю. Що правіше точка, то більше число.',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os5/*)
        // askRow: the feedback after "Перевірити" (" richtig" is the shared phrase of js/buch-uk.js)
        [' noch nicht', ' ще ні'],
        // book uk-1 mathe5-uk:
        // zahlenstrahlos5
        ['Richtig: ', 'Правильно: '],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os5/*)
        // book uk-1 mathe5-uk:
        // zahlenstrahlos5: the step buttons ("Schritt 1 000" → "Крок 1 000"), the aria label, the sentences (крок, кроки, кроків)
        [/(<button type="button" data-v="\d+">)Schritt ([\d\u202f ]+)(?=<\/button>)/g, '$1Крок $2'],
        [/^Zahlenstrahl von (.+) bis (.+)$/, 'Числовий промінь від $1 до $2'],
        [/Von ([\d\u202f ]+) bis ([\d\u202f ]+) sind es 10 Schritte, einer ist ([\d\u202f ]+) groß\./, 'Від $1 до $2 — 10 кроків, один крок дорівнює $3.'],
        [/<p>Links steht ([\d\u202f ]+), rechts ([\d\u202f ]+)\. Dazwischen liegen 10 gleich große Schritte\.<\/p>/,
            '<p>Ліворуч стоїть $1, праворуч — $2. Між ними 10 однакових кроків.</p>'],
        [/<p>Ein Schritt von Strich zu Strich ist <b>([\d\u202f ]+)<\/b>\. Der Punkt liegt (\d+) Schritte? rechts von ([\d\u202f ]+)\.<\/p>/,
            (m, s, k, a) => '<p>Крок від поділки до поділки дорівнює <b>' + s + '</b>. Точка лежить на ' + k + ' ' +
                BuchUK.plural(k, 'крок', 'кроки', 'кроків') + ' праворуч від ' + a + '.</p>'],
        [/<p class="g5-dim">Vorgänger ([^,<]+), Nachfolger ([^<]+)\.<\/p>/, '<p class="g5-dim">Попереднє число: $1, наступне: $2.</p>'],
        [/<p class="g5-dim">Die Zahl liegt zwischen ([\d\u202f ]+) und ([\d\u202f ]+)\.<\/p>/, '<p class="g5-dim">Число лежить між $1 і $2.</p>'],
    ]
});
