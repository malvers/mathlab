/* js/buch-uk/os8.js — Ukrainian for the widgets of js/buch-os8.js.
 * Loaded by the Ukrainian editions right after js/buch-os8.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os8.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os8', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os8/*)
        // the materials of zylinderos8 (RHO), the three examples of tarifos8 (TARIFE: Handy = мобільний зв’язок, Carsharing = каршеринг)
        // and of zaehlenos8 (ZAEHL: Zahlenschloss = кодовий замок, Ring = диск, Menü = комплексний обід, Outfit = комплект одягу)
        'Holz': 'Деревина', 'Aluminium': 'Алюміній', 'Stahl': 'Сталь',
        'Handy': 'Мобільний зв’язок', 'Minuten': 'хвилини', '€ pro Minute': '€ за хвилину', 'Strom': 'Електроенергія', 'kWh im Jahr': 'кВт·год на рік',
        '€ pro kWh': '€ за кВт·год', 'Carsharing': 'Каршеринг', 'Kilometer': 'кілометри', '€ pro km': '€ за км',
        'Zahlenschloss': 'Кодовий замок', '1. Ring': '1-й диск', '2. Ring': '2-й диск', '3. Ring': '3-й диск', 'Kombinationen': 'комбінацій',
        'Menü': 'Комплексний обід', 'Vorspeise': 'Закуска', 'Hauptgericht': 'Основна страва', 'Nachtisch': 'Десерт', 'Menüs': 'варіантів обіду',
        'Outfit': 'Комплект одягу', 'T-Shirt': 'Футболка', 'Hose': 'Штани', 'Schuhe': 'Взуття', 'Outfits': 'комплектів',
        // book uk-4 mathe8-uk:
        // termwertos8 (Term = вираз, Termwert = значення виразу, gleichwertig = тотожно рівні; the sentences with "Für $x = …$" are rules below)
        'Termpaar': 'Пара виразів', 'Einsetzen: $x$': 'Підстав: $x$',
        // flaecheos8 ('Term' as gy8, for a page without gy8)
        'Term': 'Вираз', 'Darstellung': 'Подання', 'mit Zahlen': 'з числами', 'mit x': 'з x',
        'Faktor $a$': 'Множник $a$', 'Länge $b$': 'Довжина $b$', 'Länge $c$': 'Довжина $c$',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b plus c)': 'Прямокутник висотою a, поділений на дві частини: a помножити на (b плюс c)',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b minus c)': 'Прямокутник висотою a, поділений на дві частини: a помножити на (b мінус c)',
        // linearos8 (Steigung = кутовий коефіцієнт m, y-Achsenabschnitt = перетин з віссю y n: the letters of the widget, the canvas label "m = 2" stays)
        'Steigung $m$': 'Кутовий коефіцієнт $m$', 'y-Achsenabschnitt $n$': 'Перетин з віссю $y$: $n$',
        'Graph einer proportionalen Funktion mit Steigungsdreieck': 'Графік прямої пропорційності з трикутником нахилу',
        'Graph einer linearen Funktion mit Steigungsdreieck': 'Графік лінійної функції з трикутником нахилу',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os8/*)
        // book uk-4 mathe8-uk:
        // titelbildos8 (a phrase: the label sits inside the svg tag)
        ['Titelbild: zwei sich schneidende Geraden, ein Kreiszylinder im Schrägbild, eine zentrische Streckung, ein Baumdiagramm und ein Kettenblatt',
            'Обкладинка: дві прямі, що перетинаються, циліндр на об’ємному рисунку, гомотетія, дерево ймовірностей і передня зірочка велосипеда'],
        // termwertos8
        ['In allen Zeilen derselbe Wert. Die Tabelle beweist es nicht, aber eine Umformung zeigt: Die Terme sind <b>gleichwertig</b>.',
            'У всіх рядках те саме значення. Таблиця цього не доводить, але перетворення показує: вирази <b>тотожно рівні</b>.'],
        // flaecheos8
        ['Ausmultiplizieren: ', 'Розкриття дужок: '], ['Ausklammern, von rechts nach links gelesen: $', 'Винесення за дужки (читаємо справа наліво): $'],
        ['Vom ganzen Rechteck $a \\cdot b$ wird der schraffierte Streifen $a \\cdot c$ abgezogen.', 'Від усього прямокутника $a \\cdot b$ віднімають заштриховану смужку $a \\cdot c$.'],
        ['Das ganze Rechteck ist so groß wie seine beiden Teile zusammen.', 'Площа всього прямокутника дорівнює сумі площ двох його частин.'],
        [' Jeder Summand in der Klammer wird mit dem Faktor $a$ multipliziert.', ' Кожен доданок у дужках множать на множник $a$.'],
        // linearos8 (after the point rule of js/buch-uk.js the point is (0; 0) already)
        ['Der Graph verläuft <b>waagerecht</b>.', 'Графік іде <b>горизонтально</b>.'],
        ['Jede Stelle ist eine Nullstelle.', 'Кожне значення $x$ є нулем функції.'], ['Es gibt keine Nullstelle.', 'Нулів функція не має.'],
        ['Nullstelle (türkis): $0 = ', 'Нуль функції (бірюзова точка): $0 = '], ['$, also $x_0 = ', '$, тобто $x_0 = '],
        ['Schnittpunkt mit der y-Achse (weiß): $', 'Точка перетину з віссю y (біла): $'],
        ['Der Graph ist eine Gerade durch den Ursprung $(0; 0)$.', 'Графік — пряма, що проходить через початок координат $(0; 0)$.'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os8/*)
        // book uk-4 mathe8-uk:
        // termwertos8: "Für $x = …$ ist $3(x + 2) = …$" / "und $…$." on the second line, the verdict and "Dass sie in 3 Zeilen übereinstimmen, reicht nicht."
        [/Für \$x = ([^$]+)\$ sind die Werte verschieden: Die Terme sind <b>nicht gleichwertig<\/b>\./g, 'При $x = $1$ значення різні: вирази <b>не є тотожно рівними</b>.'],
        [/ Dass sie in (\d+) Zeilen? übereinstimmen, reicht nicht\./g, (m, n) => ' Того, що вони збігаються в ' + n + ' ' + BuchUK.plural(n, 'рядку', 'рядках', 'рядках') + ', недостатньо.'],
        [/Für \$x = ([^$]+)\$ ist \$/g, 'При $x = $1$ маємо $'],
        [/(<p style="margin:4px 0 0">)und \$/g, '$1і $'],
        // flaecheos8: "Probe mit $x = 5$: $3 \cdot (5 + 2) = 21$ und $3 \cdot 5 + 6 = 21$."
        [/Probe mit \$x = ([^$]+)\$: (\$[^$]+\$) und (\$[^$]+\$)\./g, 'Перевірка при $x = $1$: $2 і $3.'],
        // linearos8: the trend sentence
        [/Der Graph <b>steigt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach oben\./g, 'Графік <b>зростає</b>: якщо пройти 1 праворуч, він піднімається на $1.'],
        [/Der Graph <b>fällt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach unten\./g, 'Графік <b>спадає</b>: якщо пройти 1 праворуч, він опускається на $1.'],
    ]
});
