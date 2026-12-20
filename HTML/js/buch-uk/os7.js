/* js/buch-uk/os7.js — Ukrainian for the widgets of js/buch-os7.js.
 * Loaded by the Ukrainian editions right after js/buch-os7.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os7.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os7', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os7/*)
        // the materials of dichteos7 (STOFF) and the tilings of parkettos7 (PARK; Parkett = паркет, terminolohiia uk-3)
        'Holz': 'Дерево', 'Fichtenholz': 'Ялина', 'Eis': 'Лід', 'Aluminium': 'Алюміній', 'Eisen': 'Залізо', 'Gold': 'Золото',
        'Dreiecke': 'Трикутники', 'Quadrate': 'Квадрати', 'Sechsecke': 'Шестикутники', 'Fünfecke': 'П’ятикутники',
        'Achtecke und Quadrate': 'Восьмикутники й квадрати', 'Sechsecke und Dreiecke': 'Шестикутники й трикутники',
        // book uk-3 mathe7-uk:
        // titelbildos7
        'Titelbild: ein Hunderterfeld mit 25 hellen Feldern, ein Parkett aus Sechsecken, ein Zahlenstrahl von minus 3 bis 3, ein Prisma und ein Kreisdiagramm':
            'Обкладинка: поле зі 100 клітинок, 25 із них світлі, паркет із шестикутників, координатна пряма від мінус 3 до 3, призма й кругова діаграма',
        // tageszinsos7: K капітал, Z відсотки, p % відсоткова ставка (terminolohiia uk-3); the days are rules below
        'Kapital $K$': 'Капітал $K$', 'Zinssatz $p\\,\\%$': 'Відсоткова ставка $p\\,\\%$', 'Tage $t$': 'Кількість днів $t$', 'Jahr': 'Рік',
        // dichteos7
        'Stoff': 'Речовина', 'Länge $a$': 'Довжина $a$', 'Breite $b$': 'Ширина $b$', 'Höhe $c$': 'Висота $c$',
        // quadrantos7 (Quadrant = координатна чверть)
        'nur P': 'лише P', 'an der x-Achse': 'відносно осі x', 'an der y-Achse': 'відносно осі y', 'am Ursprung': 'відносно початку координат',
        'Spiegeln': 'Відобразити',
        // parkettos7
        'Parkett': 'Паркет',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os7/*)
        // parkettos7: the angles at one vertex (PARK)
        ['6 Dreiecke: $6 \\cdot 60^\\circ = 360^\\circ$', '6 трикутників: $6 \\cdot 60^\\circ = 360^\\circ$'],
        ['4 Quadrate: $4 \\cdot 90^\\circ = 360^\\circ$', '4 квадрати: $4 \\cdot 90^\\circ = 360^\\circ$'],
        ['3 Sechsecke: $3 \\cdot 120^\\circ = 360^\\circ$', '3 шестикутники: $3 \\cdot 120^\\circ = 360^\\circ$'],
        ['3 Fünfecke: $3 \\cdot 108^\\circ = 324^\\circ$ – es bleibt eine Lücke von $36^\\circ$. 4 Fünfecke: $432^\\circ$, das ist zu viel.',
            '3 п’ятикутники: $3 \\cdot 108^\\circ = 324^\\circ$ — залишається проміжок $36^\\circ$. 4 п’ятикутники: $432^\\circ$, це забагато.'],
        ['2 Achtecke und 1 Quadrat: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$', '2 восьмикутники й 1 квадрат: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$'],
        ['2 Sechsecke und 2 Dreiecke: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$', '2 шестикутники й 2 трикутники: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$'],
        // book uk-3 mathe7-uk:
        // tageszinsos7 (the aria label with the days and "für $90$ Tage: $Z" are rules below)
        ['Jahreszinsen: $Z', 'Річні відсотки: $Z'],
        ['Bei Banken hat ein Zinsjahr meist 360 Tage und jeder Monat 30 Tage. Gerundet wird erst am Ende auf ganze Cent.',
            'У банках рік для нарахування відсотків зазвичай має 360 днів, а кожен місяць — 30 днів. До цілих центів округлюють лише в кінці.'],
        // dichteos7: the density ρ (густина); the units are Cyrillic by the rules below, so the pieces stop before them
        ['Quader aus Holz, ', 'Прямокутний паралелепіпед із дерева, '], ['Quader aus Eis, ', 'Прямокутний паралелепіпед із льоду, '],
        ['Quader aus Aluminium, ', 'Прямокутний паралелепіпед з алюмінію, '], ['Quader aus Eisen, ', 'Прямокутний паралелепіпед із заліза, '],
        ['Quader aus Gold, ', 'Прямокутний паралелепіпед із золота, '],
        ['Volumen: $V', 'Об’єм: $V'], ['Masse: $m = \\varrho \\cdot V', 'Маса: $m = \\varrho \\cdot V'],
        ['Dichte von Fichtenholz: $\\varrho', 'Густина ялини: $\\varrho'], ['Dichte von Eis: $\\varrho', 'Густина льоду: $\\varrho'],
        ['Dichte von Aluminium: $\\varrho', 'Густина алюмінію: $\\varrho'], ['Dichte von Eisen: $\\varrho', 'Густина заліза: $\\varrho'],
        ['Dichte von Gold: $\\varrho', 'Густина золота: $\\varrho'],
        ['Die Dichte ist kleiner als die von Wasser (', 'Густина менша, ніж у води ('], ['): Der Körper schwimmt.', '): тіло плаває.'],
        ['Die Dichte ist größer als die von Wasser (', 'Густина більша, ніж у води ('], ['): Der Körper geht unter.', '): тіло тоне.'],
        // quadrantos7 (the point in the label of the picture is a rule below; $P(3 \mid 2)$ → $P(3; 2)$ by js/buch-uk.js)
        [')$ liegt ', ')$ лежить '], ['Spiegelpunkt: $P', 'Симетрична точка: $P'],
        ['auf einer Achse', 'на осі'], ['im I. Quadranten', 'у I чверті'], ['im II. Quadranten', 'у II чверті'],
        ['im III. Quadranten', 'у III чверті'], ['im IV. Quadranten', 'у IV чверті'],
        ['An der x-Achse ändert die y-Koordinate ihr Vorzeichen.', 'При симетрії відносно осі x координата y змінює знак.'],
        ['An der y-Achse ändert die x-Koordinate ihr Vorzeichen.', 'При симетрії відносно осі y координата x змінює знак.'],
        ['Am Ursprung ändern beide Koordinaten ihr Vorzeichen.', 'При симетрії відносно початку координат обидві координати змінюють знак.'],
        ['Ziehe P. Zuerst kommt die x-Koordinate (nach rechts oder links), dann die y-Koordinate (nach oben oder unten).',
            'Перетягни P. Спочатку записують координату x (праворуч чи ліворуч), потім координату y (угору чи вниз).'],
        // parkettos7
        ['Parkett: Dreiecke', 'Паркет: трикутники'], ['Parkett: Quadrate', 'Паркет: квадрати'], ['Parkett: Sechsecke', 'Паркет: шестикутники'],
        ['Parkett: Fünfecke', 'Паркет: п’ятикутники'], ['Parkett: Achtecke und Quadrate', 'Паркет: восьмикутники й квадрати'],
        ['Parkett: Sechsecke und Dreiecke', 'Паркет: шестикутники й трикутники'], ['An einer Ecke: ', 'При одній вершині: '],
        ['Ein Parkett bedeckt die Ebene ohne Lücken und ohne Überlappung. Das geht nur, wenn die Winkel an jeder Ecke zusammen genau $360^\\circ$ ergeben. ',
            'Паркет покриває площину без проміжків і без накладань. Це можливо лише тоді, коли кути при кожній вершині разом становлять рівно $360^\\circ$. '],
        ['Mit nur einer Sorte regelmäßiger Vielecke klappt das bei Dreiecken, Quadraten und Sechsecken.',
            'З одного виду правильних многокутників це вдається лише з трикутниками, квадратами й шестикутниками.'],
        // escheros7
        ['Parkett aus einer verformten Quadratkachel', 'Паркет із деформованої квадратної плитки'],
        ['Ziehe den <b>roten</b> Punkt: Die linke Kante biegt sich, die rechte Kante macht genau dieselbe Form. Ziehe den <b>lila</b> Punkt: Unten und oben ändern sich gemeinsam.',
            'Перетягни <b>червону</b> точку: ліва сторона вигинається, а права набуває точнісінько такої самої форми. Перетягни <b>фіолетову</b> точку: нижня й верхня сторони змінюються разом.'],
        ['Was auf einer Seite weggenommen wird, kommt auf der gegenüberliegenden Seite dazu. Darum hat die Kachel immer denselben Flächeninhalt wie das Quadrat – und sie füllt die Ebene lückenlos.',
            'Те, що забирають з одного боку, додають із протилежного. Тому плитка завжди має таку саму площу, як квадрат, — і заповнює площину без проміжків.'],
        ['So arbeitete M. C. Escher: Er veränderte Kanten eines Vielecks, verschob oder drehte die Änderung auf eine andere Kante und malte in die Kachel ein Tier.',
            'Так працював М. К. Ешер: він змінював сторони многокутника, переносив або повертав цю зміну на іншу сторону й малював у плитці тварину.'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os7/*)
        // book uk-3 mathe7-uk:
        // tageszinsos7: the days with the Ukrainian plural (1 день, 2 дні, 5 днів) on the strip, the slider and in "для 90 днів: Z"
        [/Zinsjahr mit 360 Tagen, davon (\d+) Tage?; Jahreszinsen und Tageszinsen als Säulen/g, (m, n) => 'Рік нарахування із 360 днів, з них ' + n + ' ' +
            BuchUK.plural(n, 'день', 'дні', 'днів') + '; річні й денні відсотки стовпчиками'],
        [/>(\d+) Tage?</g, (m, n) => '>' + n + ' ' + BuchUK.plural(n, 'день', 'дні', 'днів') + '<'],
        [/^(\d+) Tage?$/, (m, n) => n + ' ' + BuchUK.plural(n, 'день', 'дні', 'днів')],
        [/für \$(\d+)\$ Tage?: \$Z/g, (m, n) => 'за $' + n + '$ ' + BuchUK.plural(n, 'день', 'дні', 'днів') + ': $Z'],
        // dichteos7: the aria label of the cuboid; the lengths, masses and volumes of every widget on the page in Cyrillic
        // (the pages of mathe7 do not load gy5, whose rule does this for grades 5 and 6)
        [/(\d+) (?:cm|см) mal (\d+) (?:cm|см) mal (\d+) (?:cm|см)/g, '$1 см × $2 см × $3 см'],
        [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß²³])/g, (m, d, u, p) => d + ' ' + ({ 'mm': 'мм', 'cm': 'см', 'dm': 'дм', 'km': 'км', 'm': 'м' })[u] + p],
        [/\\text\{( ?)(mm|cm|dm|km|m|g|kg|ml|l|h|min)\}/g, (m, s, u) => '\\text{' + s + ({ 'mm': 'мм', 'cm': 'см', 'dm': 'дм', 'km': 'км', 'm': 'м', 'g': 'г', 'kg': 'кг',
            'ml': 'мл', 'l': 'л', 'h': 'год', 'min': 'хв' })[u] + '}'],
        // quadrantos7: the point in the label of the picture, P(3 | 2) → P(3; 2)
        [/Koordinatensystem mit vier Quadranten, Punkt P\((-?\d+) \| (-?\d+)\)/g, 'Система координат із чотирма чвертями, точка P($1; $2)'],
    ]
});
