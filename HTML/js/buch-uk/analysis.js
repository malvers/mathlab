/* js/buch-uk/analysis.js — Ukrainian for the widgets of js/buch-analysis.js.
 * Loaded by the Ukrainian editions right after js/buch-analysis.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/analysis.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('analysis', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // integrieren (lb5-1): Stammfunktion = первісна, lineare Verkettung = функція від лінійного аргументу
        'Potenzen': 'Степені', 'Summen': 'Суми', 'Wurzeln und Brüche': 'Корені й дроби', 'Lineare Verkettung': 'Лінійний аргумент',
        'Gemischt': 'Усі разом', 'Aufgabenart': 'Тип завдання', 'Lösung': 'Розв’язання', 'Neue Aufgabe': 'Нове завдання',
        'z. B. x^3/3 - 2x oder -cos(2x)/2': 'напр. x^3/3 - 2x або -cos(2x)/2',
        // abstandmin (lb8-1): Abstandsfunktion = функція відстані, Lotfußpunkt = основа перпендикуляра
        'Gerade': 'Пряма', 'Parabel': 'Парабола', 'Wurzelkurve': 'Графік кореня', 'Kurve:': 'Крива:', '$x$-Koordinate von $Q$': 'Координата $x$ точки $Q$',
        'Zieh den Punkt P. Der Schieber bewegt Q auf der Kurve, unten wächst und schrumpft der Abstand d(x).': 'Перетягни точку P. Повзунок рухає Q по кривій, а внизу відстань d(x) то зростає, то зменшується.',
        'Kurve, Punkt P und der Punkt Q auf der Kurve mit ihrem Abstand': 'Крива, точка P і точка Q на кривій із відстанню між ними',
        'Abstandsfunktion d(x) mit ihrem Minimum': 'Функція відстані d(x) з її мінімумом',
        // schar, geradenschar (lb8-2): Funktionenschar = сім’я функцій, Ortskurve = геометричне місце точок, Geradenbüschel = пучок прямих
        'Funktionenschar': 'Сім’я функцій', 'Funktionenschar mit Ortskurve': 'Сім’я функцій із геометричним місцем точок екстремуму', 'Parameter $a$': 'Параметр $a$',
        'Büschel': 'Пучок', 'Parallelen': 'Паралельні', 'Gerade und Parabel': 'Пряма й парабола', 'Geradenschar': 'Сім’я прямих',
        'Geradenschar mit der hervorgehobenen Geraden für den gewählten Parameter': 'Сім’я прямих із виділеною прямою для вибраного параметра',
        // kurve (abi): Funktionsuntersuchung = дослідження функції, Sattelpunkt = точка перегину з горизонтальною дотичною
        '$a$ (vor $x^3$)': '$a$ (при $x^3$)', '$b$ (vor $x^2$)': '$b$ (при $x^2$)', '$c$ (vor $x$)': '$c$ (при $x$)', 'Zeige auch:': 'Показати також:',
        'nur f': 'лише f', 'f′ und f″': 'f′ і f″', 'Ableitungen zeigen': 'Показати похідні', 'Intervall': 'Проміжок', 'konstant': 'стала', 'steigt ↗': 'зростає ↗', 'fällt ↘': 'спадає ↘',
        'Graph einer Funktion dritten Grades mit Extrem- und Wendepunkten': 'Графік функції третього степеня з точками екстремуму й перегину',
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // titelbildgy12 (start page)
        ['Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor',
            'Обкладинка: площа під кривою з трапеціями, гістограма з червоною критичною областю, пряма, що перетинає площину, з кутом між ними та вектором нормалі'],
        // the task rules of ableiten and integrieren (module helpers, check.mjs analysis/*)
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', 'Похідна степеня $(x^n)\' = n\\,x^{n-1}$ і сталий множник: множник залишається.'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', 'Похідна суми: кожен доданок диференціюють окремо. Сталий доданок зникає.'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', 'Формула похідної степеня діє й для раціональних показників: '],
        ['$ und $(\\sin x)\' = \\cos x$.', '$ і $(\\sin x)\' = \\cos x$.'],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', 'Похідна суми; під час диференціювання $\\mathrm{e}^x$ залишається $\\mathrm{e}^x$.'],
        ['$(\\sin x)\' = \\cos x$, und $(c \\cdot x)\' = c$.', '$(\\sin x)\' = \\cos x$, а $(c \\cdot x)\' = c$.'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit $u = ', 'Похідна добутку $(u \\cdot v)\' = u\'v + uv\'$, де $u = '],
        ['Produktregel mit $u = ', 'Похідна добутку, де $u = '],
        ['Potenzregel rückwärts: Exponent um 1 erhöhen, durch den neuen Exponenten teilen, ', 'Похідна степеня навпаки: показник збільшити на 1 і поділити на новий показник, '],
        ['Summen- und Faktorregel: Jeder Summand wird einzeln integriert, ein Faktor bleibt stehen. Eine Konstante $a$ hat die Stammfunktion $ax$.',
            'Правило суми й сталого множника: кожен доданок інтегрують окремо, множник залишається. Стала $a$ має первісну $ax$.'],
        ['$, durch $\\tfrac32$ teilen heißt mit $\\tfrac23$ malnehmen.', '$; поділити на $\\tfrac32$ означає помножити на $\\tfrac23$.'],
        ['$, durch $-1$ teilen, also $', '$, поділити на $-1$, отже, $'],
        ['$, durch $\\tfrac12$ teilen heißt verdoppeln.', '$; поділити на $\\tfrac12$ означає подвоїти.'],
        [': Exponent $', ': показник $'],
        ['Die Potenzregel gilt für jeden Exponenten $r \\neq -1$: ', 'Формула інтеграла степеня діє для кожного показника $r \\neq -1$: '],
        ['$ ist seine eigene Ableitung, also auch seine eigene Stammfunktion.', '$ — сама собі похідна, а отже, і сама собі первісна.'],
        ['Die Lücke der Potenzregel: $', 'Прогалина у формулі інтеграла степеня: $'], ['$. Für $x > 0$ reicht $\\ln x$.', '$. Для $x > 0$ досить $\\ln x$.'],
        ['Lineare Verkettung: $', 'Лінійний аргумент: $'],
        ['$. Probe: Die Kettenregel liefert den Faktor $a$, $\\tfrac1a$ hebt ihn auf.', '$. Перевірка: похідна складеної функції дає множник $a$, а $\\tfrac1a$ його компенсує.'],
        ['$: erst die Stammfunktion von $\\sin$, dann durch die innere Ableitung $a$ teilen.', '$: спочатку первісна $\\sin$, потім поділити на похідну внутрішньої функції $a$.'],
        ['$: Potenzregel für die Klammer, dann durch die innere Ableitung teilen.', '$: формула інтеграла степеня для дужки, потім поділити на похідну внутрішньої функції.'],
        ['$, also $', '$, отже, $'],
        // the sketches of the extremal problems (module helpers)
        ['aria-label="Karton mit ausgeschnittenen Ecken"', 'aria-label="Коробка з вирізаними кутами"'], ['aria-label="Zylindrische Dose"', 'aria-label="Циліндрична бляшанка"'],
        ['aria-label="Gehege an einer Mauer"', 'aria-label="Вольєр біля стіни"'], ['font:13px Raleway,sans-serif">Mauer<', 'font:13px Raleway,sans-serif">Стіна<'],
        // integrieren (lb5-1)
        ['Bestimme eine Stammfunktion: $f(x) = ', 'Знайди первісну: $f(x) = '],
        ['Das kann ich nicht lesen. Schreibe zum Beispiel ', 'Не можу це прочитати. Напиши, наприклад, '],
        ['<b>Richtig!</b> $F(x) = ', '<b>Правильно!</b> $F(x) = '],
        ['Noch nicht. Leite deine Lösung zur Probe ab. Tipp: ', 'Ще ні. Для перевірки знайди похідну своєї відповіді. Підказка: '],
        // abstandmin (lb8-1)
        ['Jetzt: $x = ', 'Зараз: $x = '], ['$ · am kleinsten bei $x \\approx ', '$ · найменша при $x \\approx '], ['$P$ liegt auf der Kurve, der Abstand ist $0$.', '$P$ лежить на кривій, відстань дорівнює $0$.'],
        ['Die kürzeste Strecke (grün) steht senkrecht auf der Tangente: Winkel $\\approx ', 'Найкоротший відрізок (зелений) перпендикулярний до дотичної: кут $\\approx '],
        ['^\\circ$. Deshalb heißt der Punkt auch Lotfußpunkt.', '^\\circ$. Тому цю точку називають також основою перпендикуляра.'],
        ['Das Minimum liegt am Rand des Bereichs, dort muss die Strecke nicht senkrecht auf der Tangente stehen.', 'Мінімум лежить на межі проміжку, там відрізок не обов’язково перпендикулярний до дотичної.'],
        // schar (lb8-2)
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.', 'Для $a \\le 0$ точок екстремуму немає: тоді $f_a\'(x) = 3x^2 - a$ не має нулів, у яких змінюється знак.'],
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.', 'Кожна парабола сім’ї проходить через початок координат, бо $f_a(0) = 0$ для всіх $a$.'],
        [' Ortskurve der Extrempunkte zeigen', ' Показати геометричне місце точок екстремуму'], ['Hochpunkt $(', 'точка максимуму $('], ['Tiefpunkt $(', 'точка мінімуму $('],
        ['$ · keine Extrempunkte', '$ · точок екстремуму немає'], ['Ortskurve aller Extrempunkte (violett): $', 'Геометричне місце всіх точок екстремуму (фіолетове): $'],
        // geradenschar (lb8-2): the point rule has already made (2 \mid 1) into (2; 1)
        ['Alle Geraden gehen durch $(2; 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'Усі прямі проходять через $(2; 1)$: при $x = 2$ параметр $a$ зникає. Параметр — це кутовий коефіцієнт, але однієї прямої бракує: вертикальної $x = 2$.'],
        ['Alle Geraden gehen durch $(2 \\mid 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'Усі прямі проходять через $(2; 1)$: при $x = 2$ параметр $a$ зникає. Параметр — це кутовий коефіцієнт, але однієї прямої бракує: вертикальної $x = 2$.'],
        ['Die Steigung ist immer $0{,}5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.', 'Кутовий коефіцієнт завжди дорівнює $0{,}5$: прямі паралельні й не мають спільної точки. Параметр їх зсуває.'],
        ['Schnitt mit $y = x^2 + 2$: $x^2 - ', 'Перетин з $y = x^2 + 2$: $x^2 - '], ['x + 1 = 0$, Diskriminante $a^2 - 4 = ', 'x + 1 = 0$, дискримінант $a^2 - 4 = '],
        ['zwei Schnittpunkte.', 'дві точки перетину.'], ['kein gemeinsamer Punkt.', 'спільних точок немає.'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', 'рівно одна точка, пряма <b>дотикається</b> до параболи в $x = '], ['$. Das passiert für $a = \\pm 2$.', '$. Так буває при $a = \\pm 2$.'],
        // kurve (abi)
        ['Hochpunkt $H', 'точка максимуму $H'], ['Tiefpunkt $T', 'точка мінімуму $T'], ['keine Extrempunkte', 'точок екстремуму немає'],
        [' · Sattelpunkt bei $x = ', ' · точка перегину з горизонтальною дотичною при $x = '], ['Wendepunkt $W', 'Точка перегину $W'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$: там $f\'\'(x) = 0$, а кутовий коефіцієнт дотичної найменший.'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$: там $f\'\'(x) = 0$, а кутовий коефіцієнт дотичної найбільший.'],
        ['Für $a = 0$ ist $f$ eine Parabel (oder Gerade) ohne Wendepunkt.', 'При $a = 0$ функція $f$ — парабола (або пряма) без точки перегину.'],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // integrieren: "3 von 4 gelöst"
        [/ · (\d+) von (\d+) gelöst</g, ' · $1 з $2 розв’язано<'],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
