/* js/buch-uk/os9.js — Ukrainian for the widgets of js/buch-os9.js.
 * Loaded by the Ukrainian editions right after js/buch-os9.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os9.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os9', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os9/*)
        // rwdreieckos9: the choices of the given pieces (RWD, outside the widget)
        '$c$ und $\\alpha$': '$c$ і $\\alpha$', '$b$ und $\\alpha$': '$b$ і $\\alpha$', '$a$ und $\\alpha$': '$a$ і $\\alpha$',
        '$a$ und $b$': '$a$ і $b$', '$a$ und $c$': '$a$ і $c$',
        // book uk-5 mathe9-uk:
        // abstandos9 (the distance PQ as Ukrainian textbooks write a length; the points get their semicolon from the engine)
        'Zwei verschiebbare Punkte und ihr Abstand als Hypotenuse': 'Дві рухомі точки й відстань між ними як гіпотенуза',
        // umkehros9 (Umkehrung = обернена теорема, pythagoreische Zahlentripel = піфагорові трійки)
        'Seite $a$': 'Сторона $a$', 'Seite $b$': 'Сторона $b$', 'Seite $c$': 'Сторона $c$',
        'Kein Dreieck möglich': 'Трикутник неможливий', 'Aus diesen Seiten entsteht kein Dreieck.': 'З таких сторін трикутник не утвориться.',
        'Zwei Seiten zusammen müssen länger sein als die dritte.': 'Будь-які дві сторони разом мають бути довшими за третю.',
        // rwdreieckos9 ('Winkel $\\alpha$' is in geometrie, 'Seite $a$' … above)
        'Gegeben': 'Дано', 'Rechtwinkliges Dreieck mit dem rechten Winkel bei C': 'Прямокутний трикутник із прямим кутом при вершині C',
        'Die Kathete $a$ muss kürzer sein als die Hypotenuse $c$.': 'Катет $a$ має бути коротшим за гіпотенузу $c$.',
        // steigungos9 (Steigung in Prozent = ухил у відсотках, Steigungswinkel = кут підйому)
        'Steigung in Prozent': 'Ухил у відсотках', '100 m waagerecht': '100 м по горизонталі',
        '100 % sind genau $45^\\circ$: Es geht so weit hoch wie nach vorn.': '100 % — це рівно $45^\\circ$: дорога піднімається на стільки ж, на скільки просувається вперед.',
        'Mehr als 100 % ist steiler als $45^\\circ$, das gibt es nur bei Treppen und Bergbahnen.': 'Ухил понад 100 % крутіший за $45^\\circ$ — таке буває лише на сходах і гірських залізницях.',
        'Die Prozentzahl wächst nicht im gleichen Maß wie der Winkel: Doppelte Prozent sind nicht doppelter Winkel.':
            'Відсоток зростає не так, як кут: подвоєні відсотки — це не подвоєний кут.',
        // dachos9 (Satteldach = двосхилий дах, First = гребінь, Sparren = крокви, Giebel = фронтон)
        'Hausbreite $b$': 'Ширина будинку $b$', 'Dachneigung $\\alpha$': 'Нахил даху $\\alpha$', 'Hauslänge $l$': 'Довжина будинку $l$',
        'Firsthöhe': 'Висота гребеня', 'Sparrenlänge': 'Довжина крокви', 'Dachfläche': 'Площа даху',
        'Die Höhe teilt den Giebel in zwei gleiche rechtwinklige Dreiecke. Dachüberstände sind hier nicht mitgerechnet.':
            'Висота ділить фронтон на два рівні прямокутні трикутники. Звиси даху тут не враховано.',
        // kugelos9 (Kugel = куля, its surface S = 4πr² as Ukrainian textbooks write the area of a sphere; the cylinder V_ц)
        'Radius gegeben': 'Дано радіус', 'Volumen gegeben': 'Дано об’єм', 'Volumen $V$': 'Об’єм $V$',
        'Radius': 'Радіус', 'Oberfläche': 'Площа поверхні', 'Volumen': 'Об’єм', 'Zylinder darum': 'Описаний циліндр',
        'Eine Kugel in einem Zylinder, der genau um sie passt': 'Куля в описаному навколо неї циліндрі',
        'Die Kugel füllt immer genau $\\tfrac{2}{3}$ des Zylinders, der um sie passt. Das hat Archimedes entdeckt.':
            'Куля завжди заповнює рівно $\\tfrac{2}{3}$ описаного навколо неї циліндра. Це відкрив Архімед.',
        // turmos9 (Halbkugel = півкуля; the volumes V_ц, V_к, V_пк and the base S_осн in Cyrillic subscripts)
        'Turm: Zylinder + Kegel': 'Вежа: циліндр + конус', 'Silo: Zylinder + Halbkugel': 'Силос: циліндр + півкуля',
        'Höhe des Zylinders $h$': 'Висота циліндра $h$', 'Höhe des Kegels $h_K$': 'Висота конуса $h_K$',
        'Zylinder': 'Циліндр', 'Kegel': 'Конус', 'Halbkugel': 'Півкуля', 'Mantellinie': 'Твірна', 'Körper': 'Тіло',
        'Turm aus einem Zylinder mit einem Kegeldach': 'Вежа з циліндра й конічного даху',
        'Silo aus einem Zylinder mit einer Halbkugel als Dach': 'Силос із циліндра з півкулею як дахом',
        'Zur Oberfläche gehören nur die Außenflächen: Der Deckkreis des Zylinders liegt innen und zählt nicht mit.':
            'До площі поверхні належать лише зовнішні поверхні: верхня основа циліндра лежить усередині й не враховується.',
        // parabelos9 (Normalparabel = парабола y = x², Scheitelpunkt S = вершина S; the sliders keep d, e and p, q as the German
        // quadglos9 (the German p-q formula = формула коренів зведеного квадратного рівняння; D = (p/2)² - q as the German book
        // calls it, lb3-2 says once that the usual b² - 4ac is 4D)
        'Drei Parabeln mit zwei, einer und keiner Nullstelle': 'Три параболи: із двома нулями, з одним нулем і без нулів',
        'Parabel y = x² + p x + q mit ihren Nullstellen': 'Парабола y = x² + p x + q та її нулі',
        // fibonaccios9 (Quotient = частка)
        'Anzahl der Fibonacci-Zahlen $n$': 'Кількість чисел Фібоначчі $n$', 'Quotient': 'Частка', 'Wert': 'Значення',
        'Quotienten benachbarter Fibonacci-Zahlen nähern sich der Zahl 1,618': 'Частки сусідніх чисел Фібоначчі наближаються до числа 1,618',
        'Jede Zahl ist die Summe der beiden davor. Die Quotienten springen abwechselnd über und unter die grüne Linie $\\Phi \\approx 1{,}618$ und kommen ihr immer näher.':
            'Кожне число — сума двох попередніх. Частки по черзі стрибають то вище, то нижче за зелену лінію $\\Phi \\approx 1{,}618$ і підходять до неї дедалі ближче.',
        // spannweiteos9 (Spannweite = розмах, Zentralwert = медіана; the groups А and Б as in lb4)
        'Ausreißer zu A (5,8 m)': 'Викид до групи А (5,8 м)', 'Ausreißer weg': 'Прибрати викид', 'Streuung von B': 'Розсіяння групи Б',
        'GRUPPE A': 'ГРУПА А', 'GRUPPE B': 'ГРУПА Б', 'kleinster Wert': 'найменше значення', 'größter Wert': 'найбільше значення',
        'Mittelwert': 'Середнє', 'Zentralwert': 'Медіана', 'Spannweite': 'Розмах',
        'Weitsprungweiten zweier Gruppen mit Mittelwert und Spannweite': 'Результати стрибків у довжину двох груп із середнім і розмахом',
        'Weiße Linie: Mittelwert. Die Klammer unter den Punkten reicht vom kleinsten bis zum größten Wert, ihre Länge ist die Spannweite. Ausgedachte Werte.':
            'Біла лінія: середнє арифметичне. Дужка під точками тягнеться від найменшого до найбільшого значення, її довжина — розмах. Значення вигадані.',
        // book writes the forms y = (x + d)² + e and y = x² + px + q, «зведений вигляд»)
        'Form': 'Вигляд', 'Graph einer quadratischen Funktion mit Scheitelpunkt': 'Графік квадратичної функції з вершиною',
        'Streckfaktor $a$': 'Коефіцієнт $a$', 'Verschiebung $c$': 'Зсув $c$',
        '$d$ (nach links, wenn positiv)': '$d$ (ліворуч, якщо додатне)', '$e$ (nach oben, wenn positiv)': '$e$ (угору, якщо додатне)',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book uk-5 mathe9-uk:
        // titelbildos9 (a phrase: the label sits inside the svg tag)
        ['Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel',
            'Обкладинка: прямокутний трикутник із квадратами на сторонах, парабола кидка, конус і куля'],
        // abstandos9
        ['\\overline{PQ} = \\sqrt{\\Delta x^2', 'PQ = \\sqrt{\\Delta x^2'],
        ['Die Strecke ist die Hypotenuse eines rechtwinkligen Dreiecks, die Katheten laufen parallel zu den Achsen.',
            'Відрізок — це гіпотенуза прямокутного трикутника, катети паралельні осям.'],
        // umkehros9
        ['$ und $c^2 = ', '$ і $c^2 = '],
        ['Gleich: Nach der Umkehrung des Satzes von Pythagoras hat das Dreieck bei $C$ einen rechten Winkel.',
            'Дорівнює: за теоремою, оберненою до теореми Піфагора, кут трикутника при вершині $C$ прямий.'],
        ['Ganze Zahlen mit $a^2 + b^2 = c^2$ heißen pythagoreische Zahlentripel.', 'Натуральні числа, для яких $a^2 + b^2 = c^2$, називають піфагоровими трійками.'],
        // rwdreieckos9
        ['Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.',
            'Протилежний катет кута $\\alpha$ — $a$, прилеглий — $b$, гіпотенуза — $c$. Калькулятор налаштовано на градуси (DEG).'],
        // steigungos9
        ['Steigungswinkel: $', 'Кут підйому: $'],
        // kugelos9
        ['$O = 4\\pi r^2', '$S = 4\\pi r^2'], ['$V_Z = \\pi r^2', '$V_\\text{ц} = \\pi r^2'],
        // turmos9
        ['V_Z = \\pi r^2 h', 'V_\\text{ц} = \\pi r^2 h'], ['V_K = \\tfrac{1}{3}', 'V_\\text{к} = \\tfrac{1}{3}'], ['V_H = \\tfrac{2}{3}', 'V_\\text{пк} = \\tfrac{2}{3}'],
        ['A_G + 2\\pi r h', 'S_\\text{осн} + 2\\pi r h'],
        // parabelos9
        ['Quadratische Ergänzung: $', 'Виділення повного квадрата: $'],
        ['$: Für $a = 0$ ist der Graph keine Parabel mehr, sondern eine waagerechte Gerade.', '$: при $a = 0$ графік уже не парабола, а горизонтальна пряма.'],
        ['$ · Scheitelpunkt $S(', '$ · вершина $S('], [')$ (weiß)', ')$ (біла точка)'],
        ['Nullstellen (türkis): ', 'Нулі функції (бірюзові точки): '], ['genau eine, $x_0 = ', 'рівно один, $x_0 = '],
        ['keine, die Parabel trifft die x-Achse nicht', 'немає, парабола не перетинає вісь x'],
        // quadglos9
        ['$ &nbsp; mit $p = ', '$ &nbsp; де $p = '],
        ['<b>Zwei Lösungen</b>, weil die Diskriminante $D = ', '<b>Два корені</b>, бо дискримінант $D = '], [' &gt; 0$ ist: $x_1 ', ' &gt; 0$: $x_1 '],
        ['<b>Genau eine Lösung</b>, weil $D = 0$ ist: $x = ', '<b>Рівно один корінь</b>, бо $D = 0$: $x = '],
        ['$. Der Scheitelpunkt liegt auf der x-Achse.', '$. Вершина параболи лежить на осі x.'],
        ['<b>Keine Lösung</b>, weil $D = ', '<b>Коренів немає</b>, бо $D = '],
        [' &lt; 0$ ist: Aus einer negativen Zahl zieht man keine Wurzel. Die Parabel liegt ganz über der x-Achse.',
            ' &lt; 0$: квадратний корінь із від’ємного числа не добувається. Парабола лежить повністю над віссю x.'],
        // fibonaccios9
        ['Fibonacci-Zahlen: ', 'Числа Фібоначчі: '],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os9/*)
        // book uk-5 mathe9-uk:
        // umkehros9: the triangle's label and the angle at C
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, 'Трикутник зі сторонами $1, $2 і $3'],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$([^$]*)\$\./,
            (m, k, w) => 'Не дорівнює: кут при вершині $C$ ' + (k === 'kleiner' ? 'менший' : 'більший') + ' за $90^\\circ$, а саме приблизно $' + w + '$.'],
        // steigungos9: the sentence under the picture (the unit rule of geometrie has already written м) and the label of the triangle
        [/\$(\d+)\\,\\%\$ Steigung: auf 100 [mм] waagerecht (\d+) [mм] höher, also /, (m, p, h) => 'Ухил $' + p + '\\,\\%$: на 100 м по горизонталі підйом на ' + h + ' м, отже, '],
        [/^Steigungsdreieck einer Straße mit (\d+) Prozent Steigung$/, (m, p) => 'Прямокутний трикутник ухилу дороги: ' + p + ' %'],
        // dachos9
        [/^Querschnitt eines Satteldachs mit Neigung (\d+) Grad$/, 'Поперечний переріз двосхилого даху з нахилом $1°'],
        // turmos9: the bold sums of the table (a word cannot start with <b>)
        [/<td><b>(Volumen|Oberfläche)<\/b><\/td>/g, (m, w) => '<td><b>' + (w === 'Volumen' ? 'Об’єм' : 'Площа поверхні') + '</b></td>'],
        // parabelos9: opening and width, minimum or maximum, the range and the monotony in Ukrainian word order
        [/Die Parabel ist nach (oben|unten) geöffnet und (so weit wie die Normalparabel|enger als die Normalparabel \(gestreckt\)|weiter als die Normalparabel \(gestaucht\))\. Der Scheitelpunkt ist ein <b>(Minimum|Maximum)<\/b>\./,
            (m, o, f, x) => 'Вітки параболи напрямлені ' + (o === 'oben' ? 'вгору' : 'вниз') + ', і вона ' +
                (f[0] === 's' ? 'така сама завширшки, як парабола $y = x^2$' : f[0] === 'e' ? 'вужча за параболу $y = x^2$ (розтягнута)' : 'ширша за параболу $y = x^2$ (стиснута)') +
                '. Вершина — точка <b>' + (x === 'Minimum' ? 'мінімуму' : 'максимуму') + '</b>.'],
        [/Wertebereich: \$y (\\geq|\\leq) ([^$]*)\$\. (Fallend|Steigend) für \$x &lt; ([^$]*)\$, (?:steigend|fallend) für \$x &gt; ([^$]*)\$\./,
            (m, rel, v, d, x1, x2) => 'Множина значень: $y ' + rel + ' ' + v + '$. Функція ' + (d === 'Fallend' ? 'спадає' : 'зростає') + ' при $x &lt; ' + x1 + '$ і ' +
                (d === 'Fallend' ? 'зростає' : 'спадає') + ' при $x &gt; ' + x2 + '$.'],
        // spannweiteos9: the bold row of the table and the column heads А, Б (only these coloured heads: a word 'B' would hit point labels)
        [/<td><b>Spannweite<\/b><\/td>/g, '<td><b>Розмах</b></td>'], [/(<th style="color:[^"]*">)A(<\/th>)/g, '$1А$2'], [/(<th style="color:[^"]*">)B(<\/th>)/g, '$1Б$2'],
    ]
});
