/* js/buch-uk/geometrie.js — Ukrainian for the widgets of js/buch-geometrie.js.
 * Loaded by the Ukrainian editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/geometrie.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('geometrie', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // vieleck (Archimedes: вписаний і описаний многокутник)
        'Ecken verdoppeln': 'Подвоїти кількість вершин', 'Zurück auf 6': 'Знову 6', 'Anzahl der Ecken $n$': 'Кількість вершин $n$',
        'Kreis mit einbeschriebenem und umbeschriebenem Vieleck': 'Коло із вписаним і описаним многокутниками', 'innen': 'усередині', 'außen': 'зовні',
        // book uk-5 mathe9-uk:
        // pythagoras (Kathetensatz / Höhensatz = the metric relations a² = c · p and h² = p · q, «теорема про катет / про висоту»)
        'Pythagoras': 'Піфагор', 'Kathetensatz': 'Про катет', 'Höhensatz': 'Про висоту', 'Satz': 'Теорема', 'gleichschenklig': 'рівнобедрений',
        'Rechtwinkliges Dreieck mit Quadraten über den Seiten': 'Прямокутний трикутник із квадратами на сторонах',
        'Zieh am Punkt $C$. Er bleibt auf dem Thaleskreis über $\\overline{AB}$, deshalb ist der Winkel bei $C$ immer ein rechter.':
            'Тягни точку $C$. Вона залишається на колі з діаметром $AB$ (коло Фалеса), тому кут при вершині $C$ завжди прямий.',
        // trigo (Gegenkathete / Ankathete = протилежний / прилеглий катет; tan is written tg by the engine and the KaTeX macro)
        'Sinus': 'Синус', 'Kosinus': 'Косинус', 'Tangens': 'Тангенс', 'Verhältnis': 'Відношення',
        'Winkel $\\alpha$': 'Кут $\\alpha$', 'Hypotenuse $c$': 'Гіпотенуза $c$',
        'Gegenkathete a': 'Протилежний катет a', 'Ankathete b': 'Прилеглий катет b', 'Hypotenuse c': 'Гіпотенуза c',
        'Rechtwinkliges Dreieck mit Winkel alpha': 'Прямокутний трикутник із кутом альфа',
        // spitzkoerper (Hilfsdreieck = допоміжний трикутник; the words of gy7 / trigonometrie again, for pages without them)
        'Kreiskegel': 'Конус', 'Seitenhöhe': 'Апофема', 'Seitenkante': 'Бічне ребро', 'Hilfsdreieck': 'Допоміжний трикутник',
        'Quadratische Pyramide': 'Чотирикутна піраміда', 'Körper': 'Тіло', 'Grundkante $a$': 'Ребро основи $a$', 'Höhe $h$': 'Висота $h$', 'Radius $r$': 'Радіус $r$',
        'Quadratische Pyramide im Schrägbild mit Hilfsdreieck': 'Об’ємний рисунок правильної чотирикутної піраміди з допоміжним трикутником',
        'Kreiskegel im Schrägbild mit Hilfsdreieck': 'Об’ємний рисунок конуса з допоміжним трикутником',
        // goldenerschnitt (Goldener Schnitt = золотий переріз, Pentagramm = пентаграма)
        'Strecke teilen': 'Поділ відрізка', 'Goldenes Rechteck': 'Золотий прямокутник', 'Pentagramm': 'Пентаграма', 'Ansicht': 'Вигляд',
        'Golden teilen': 'Золотий поділ', 'Quadrate abschneiden': 'Відрізати квадрати', 'Seite': 'Сторона',
        'Strecke AB mit Teilungspunkt T': 'Відрізок AB з точкою поділу T', 'Goldenes Rechteck, in Quadrate zerlegt, mit Spirale': 'Золотий прямокутник, розбитий на квадрати, зі спіраллю',
        'Regelmäßiges Fünfeck mit Pentagramm': 'Правильний п’ятикутник із пентаграмою',
        'Ganzes : größerer Teil': 'увесь : більша частина', 'größerer : kleinerer Teil': 'більша : менша частина',
        'größerer Teil': 'більша частина', 'kleinerer Teil': 'менша частина',
        'Zieh den Punkt $T$, bis beide Verhältnisse gleich sind.': 'Тягни точку $T$, доки обидва відношення не стануть рівними.',
        // book uk-6 mathe10-uk:
        // book uk-7 mathegy5-uk:
        // book uk-8 mathegy6-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // kreisteil (Mittelpunktswinkel = центральний кут; the letters of the Ukrainian school: дуга l, сектор S, довжина кола C)
        'Mittelpunktswinkel $\\alpha$': 'Центральний кут $\\alpha$', 'Kreisbogen': 'Дуга кола', 'Kreisausschnitt': 'Круговий сектор',
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // vieleck (the circumference C as the chapter text)
        ['Kreis mit $r = 1$, also $u = 2\\pi$. Umfang durch $2$:', 'Коло з $r = 1$, тобто $C = 2\\pi$. Половина периметра:'],
        // book uk-5 mathe9-uk:
        // pythagoras
        ['Die beiden Kathetenquadrate haben zusammen genau den Flächeninhalt des Hypotenusenquadrats.',
            'Квадрати на катетах разом мають рівно таку саму площу, як квадрат на гіпотенузі.'],
        ['$ und $c \\cdot p', '$ і $c \\cdot p'], ['$ und $c \\cdot q', '$ і $c \\cdot q'], ['$ und $p \\cdot q', '$ і $p \\cdot q'],
        ['Jedes Kathetenquadrat ist so groß wie das Rechteck darunter.', 'Кожен квадрат на катеті має таку саму площу, як прямокутник під ним.'],
        ['Das Höhenquadrat ist so groß wie das Rechteck aus den beiden Hypotenusenabschnitten.',
            'Квадрат на висоті має таку саму площу, як прямокутник зі сторонами, що дорівнюють двом відрізкам гіпотенузи.'],
        // trigo
        ['\\text{Gegenkathete}', '\\text{протилежний катет}'], ['\\text{Ankathete}', '\\text{прилеглий катет}'], ['\\text{Hypotenuse}', '\\text{гіпотенуза}'],
        ['Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.',
            'Зміни $c$: трикутник стає більшим або меншим, а три відношення залишаються тими самими. Вони залежать лише від кута.'],
        // spitzkoerper: the areas S_осн, S_біч, S_повн (German G, M, O)
        ['$G = a^2 = ', '$S_\\text{осн} = a^2 = '], ['$M = 4 \\cdot \\tfrac12 a\\,h_s \\approx ', '$S_\\text{біч} = 4 \\cdot \\tfrac12 a\\,h_s \\approx '],
        ['$O = G + M \\approx ', '$S_\\text{повн} = S_\\text{осн} + S_\\text{біч} \\approx '], ['$V = \\tfrac13\\,G\\,h \\approx ', '$V = \\tfrac13\\,S_\\text{осн}\\,h \\approx '],
        ['$G = \\pi r^2 \\approx ', '$S_\\text{осн} = \\pi r^2 \\approx '], ['$M = \\pi r s \\approx ', '$S_\\text{біч} = \\pi r s \\approx '],
        ['$O = \\pi r^2 + \\pi r s \\approx ', '$S_\\text{повн} = \\pi r^2 + \\pi r s \\approx '],
        // goldenerschnitt
        ['$\\overline{AB} = 10$ · größerer Teil $', '$AB = 10$ · більша частина $'], ['$ · kleinerer Teil $', '$ · менша частина $'],
        ['$\\tfrac{\\text{Ganzes}}{\\text{größerer Teil}} \\approx ', '$\\tfrac{\\text{увесь}}{\\text{більша частина}} \\approx '],
        ['$ &nbsp; $\\tfrac{\\text{größerer Teil}}{\\text{kleinerer Teil}} \\approx ', '$ &nbsp; $\\tfrac{\\text{більша частина}}{\\text{менша частина}} \\approx '],
        ['Beide Verhältnisse sind gleich: goldener Schnitt, $', 'Обидва відношення рівні: золотий переріз, $'],
        [' $s$ und Diagonale $d$ des regelmäßigen Fünfecks: $', ' $s$ і діагональ $d$ правильного п’ятикутника: $'],
        ['Jede Diagonale wird von einer anderen im goldenen Schnitt geteilt: ', 'Кожну діагональ інша діагональ ділить у золотому перерізі: '],
        [' $= \\Phi$, und der größere Teil ist genau so lang wie die Seite.', ' $= \\Phi$, а більша частина має таку саму довжину, як сторона.'],
        // book uk-6 mathe10-uk:
        // book uk-7 mathegy5-uk:
        // book uk-8 mathegy6-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // titelbildgy9 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: rechtwinkliges Dreieck mit den Quadraten über seinen Seiten, ein goldenes Rechteck mit Spirale, ein Kreis zwischen zwei Sechsecken und eine Parabel',
            'Обкладинка: прямокутний трикутник із квадратами на його сторонах, золотий прямокутник зі спіраллю, коло між двома шестикутниками й парабола'],
        // kreisteil: the aria-label, the lines under the picture with l, S, C instead of the German b, A, u
        ['Kreis mit Kreisausschnitt und Kreisbogen', 'Коло з круговим сектором і дугою'],
        ['Anteil am Vollkreis: $\\tfrac{\\alpha}{360^\\circ} = ', 'Частка повного круга: $\\tfrac{\\alpha}{360^\\circ} = '],
        [' $b = \\tfrac{\\alpha}{360^\\circ} \\cdot 2\\pi r \\approx ', ' $l = \\tfrac{\\alpha}{360^\\circ} \\cdot 2\\pi r \\approx '],
        [' $A = \\tfrac{\\alpha}{360^\\circ} \\cdot \\pi r^2 \\approx ', ' $S = \\tfrac{\\alpha}{360^\\circ} \\cdot \\pi r^2 \\approx '],
        ['Zieh am Ende des Bogens. Zum Vergleich der ganze Kreis: $u \\approx ', 'Тягни за кінець дуги. Для порівняння весь круг: $C \\approx '],
        ['$, $A \\approx ', '$, $S \\approx '],
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs geometrie/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // vieleck: "Also $3{,}10583 < \pi < 3{,}21539$, Abstand $0{,}10956$."
        [/Also \$([^$]*)\$, Abstand \$([^$]*)\$\./g, 'Отже, $$$1$$, різниця $$$2$$.'],
        // book uk-5 mathe9-uk:
        // the units of all widgets of the page in Cyrillic (notatsiia.md), as the gy5 rules of uk-1: "24 cm²" → "24 см²",
        // "\text{ cm}^2" → "\text{ см}^2", in TeX also l, ml, kg, g, t and km/h
        // (never l or ml here, and never before a number: an SVG path "M62 222 l16 -6" must stay as it is)
        [/(\d) (mm|cm|dm|km|m|kg)([²³]?)(?![A-Za-zÄÖÜäöüß0-9²³/])(?! ?-?\d)/g, (m, d, u, p) => d + ' ' + ({ 'mm': 'мм', 'cm': 'см', 'dm': 'дм', 'km': 'км', 'm': 'м', 'kg': 'кг' })[u] + p],
        [/\\text\{(\\?,? ?)(mm|cm|dm|km|m|ml|l|kg|g|t|km\/h|m\/s)\}/g, (m, s, u) => '\\text{' + s + ({ 'mm': 'мм', 'cm': 'см', 'dm': 'дм', 'km': 'км', 'm': 'м',
            'ml': 'мл', 'l': 'л', 'kg': 'кг', 'g': 'г', 't': 'т', 'km/h': 'км/год', 'm/s': 'м/с' })[u] + '}'],
        // goldenerschnitt: the golden rectangle and the number of cuts with the Ukrainian plural
        [/Seiten \$([^$]*) : 1\$\. Schneidet man das Quadrat über der kurzen Seite ab, bleibt wieder ein goldenes Rechteck übrig, um den Faktor \$\\Phi\$ verkleinert\./,
            (m, x) => 'Сторони $' + x + ' : 1$. Якщо відрізати квадрат на короткій стороні, знову залишиться золотий прямокутник, зменшений у $\\Phi$ разів.'],
        [/Nach (\d+) Schnitt(?:en)? ist die lange Seite nur noch (\$[^$]*\$) so lang\. Die Viertelkreise bilden die <b>goldene Spirale<\/b>\./,
            (m, n, v) => 'Після ' + n + ' ' + BuchUK.plural(n, 'розрізу', 'розрізів', 'розрізів') + ' довга сторона становить лише ' + v + ' початкової. Чверті кіл утворюють <b>золоту спіраль</b>.'],
        // book uk-6 mathe10-uk:
        // book uk-7 mathegy5-uk:
        // book uk-8 mathegy6-uk:
        // book uk-9 mathegy7-uk:
        // book uk-10 mathegy8-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
