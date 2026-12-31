/* js/buch-uk/exponential.js — Ukrainian for the widgets of js/buch-exponential.js.
 * Loaded by the Ukrainian editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/exponential.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('exponential', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // MODELS of wachstumsmodell: the four models (модель … лінійна / показникова as js/buch-uk.js), examples, sliders and axes;
        // the letters B, d, q, k, S stay
        'beschränkt': 'обмежена', 'logistisch': 'логістична',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': 'Скарбничка: спочатку 50 €, щотижня додається 20 €.',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': 'Колонія бактерій: 200 бактерій, щогодини на 30 % більше.',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
            'Напій із холодильника (6 °C) нагрівається до кімнатної температури (22 °C). Щохвилини різниця з кімнатною температурою зменшується на 15 %.',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': 'Чутка в школі, де навчається 800 учениць і учнів: спочатку її знають 10.',
        'Wochen': 'тижні', 'Stunden': 'години', 'Minuten': 'хвилини', 'Tage': 'дні',
        'Betrag in €': 'Сума, €', 'Anzahl': 'Кількість', 'Temperatur in °C': 'Температура, °C', 'kennen es': 'знають чутку',
        'Zunahme $d$ pro Schritt': 'Приріст $d$ за крок', 'Wachstumsfaktor $q$': 'Множник зростання $q$',
        'Anteil $k$ des Abstands pro Schritt': 'Частка $k$ різниці за крок', 'Wachstumskonstante $k$': 'Стала зростання $k$',
        // CLASSES of funktionsklassen: the classes (функція … ціла раціональна) and the rows of the table
        'ganzrational': 'ціла раціональна', 'gebrochenrational': 'дробово-раціональна', 'logarithmisch': 'логарифмічна', 'trigonometrisch': 'тригонометрична',
        'Term': 'Вираз', 'Nullstellen': 'Нулі функції', 'Verlauf': 'Поведінка графіка', 'Besonderheit': 'Особливість', 'Asymptote': 'Асимптота',
        'Nullstelle und Asymptote': 'Нуль функції й асимптота', 'Definitionsbereich': 'Область визначення', 'Wertebereich': 'Множина значень', 'Symmetrie': 'Симетрія',
        '$a_n x^n + \\ldots + a_1 x + a_0$, zum Beispiel $x^2$ oder $x^3 - 3x$': '$a_n x^n + \\ldots + a_1 x + a_0$, наприклад $x^2$ або $x^3 - 3x$',
        'alle reellen Zahlen': 'усі дійсні числа', 'höchstens $n$ Stück (Grad $n$)': 'не більше ніж $n$ (степінь $n$)',
        'für große $|x|$ bestimmt der Summand mit dem höchsten Exponenten den Verlauf, keine Asymptoten': 'для великих $|x|$ поведінку графіка визначає доданок із найбільшим показником, асимптот немає',
        'nur gerade Exponenten: achsensymmetrisch zur $y$-Achse, nur ungerade: punktsymmetrisch zum Ursprung': 'лише парні показники: симетрія відносно осі $y$, лише непарні: симетрія відносно початку координат',
        'ein Bruch mit $x$ im Nenner, zum Beispiel $\\tfrac{1}{x}$ oder $\\tfrac{2}{x - 1} + 1$': 'дріб зі змінною $x$ у знаменнику, наприклад $\\tfrac{1}{x}$ або $\\tfrac{2}{x - 1} + 1$',
        'alle reellen Zahlen außer den Nullstellen des Nenners': 'усі дійсні числа, крім нулів знаменника',
        'Fahrzeit $t = \\tfrac{s}{v}$ bei fester Strecke': 'час у дорозі $t = \\tfrac{s}{v}$ при сталій відстані',
        '$\\sqrt{x}$, verschoben oder gestreckt': '$\\sqrt{x}$, зсунута або розтягнута', '$x \\geq 0$ (beim Grundtyp)': '$x \\geq 0$ (для основного виду)',
        '$y \\geq 0$ (beim Grundtyp)': '$y \\geq 0$ (для основного виду)',
        'Umkehrfunktion von $y = x^2$ für $x \\geq 0$, keine Asymptote': 'обернена функція до $y = x^2$ для $x \\geq 0$, асимптоти немає',
        '$a \\cdot b^x$ mit $b > 0$, $b \\neq 1$': '$a \\cdot b^x$, де $b > 0$, $b \\neq 1$',
        '$y > 0$ (für $a > 0$), also keine Nullstelle': '$y > 0$ (для $a > 0$), отже, нулів немає',
        'die $x$-Achse, alle Graphen $b^x$ gehen durch $(0 \\mid 1)$': 'вісь $x$, усі графіки $b^x$ проходять через точку $(0; 1)$',
        'Wachstum und Zerfall, Zinseszins': 'зростання й розпад, складні відсотки',
        '$\\log_a x$ mit $a > 0$, $a \\neq 1$': '$\\log_a x$, де $a > 0$, $a \\neq 1$',
        'Nullstelle $x = 1$, senkrechte Asymptote: die $y$-Achse': 'нуль функції $x = 1$, вертикальна асимптота — вісь $y$',
        'Richterskala, Dezibel, pH-Wert': 'шкала Ріхтера, децибели, показник pH',
        '$\\sin x$, $\\cos x$, $\\tan x$, auch $a \\cdot \\sin(b(x - c)) + d$': '$\\sin x$, $\\cos x$, $\\tan x$, а також $a \\cdot \\sin(b(x - c)) + d$',
        'Sinus und Kosinus: alle reellen Zahlen; Tangens: ohne $\\tfrac{\\pi}{2} + k\\pi$': 'синус і косинус: усі дійсні числа; тангенс: крім $\\tfrac{\\pi}{2} + k\\pi$',
        'Sinus und Kosinus: $-1 \\leq y \\leq 1$; Tangens: alle reellen Zahlen': 'синус і косинус: $-1 \\leq y \\leq 1$; тангенс: усі дійсні числа',
        'Schwingungen, Gezeiten, Tageslänge': 'коливання, припливи, тривалість дня',
        // APPS of expanwendung (uk-12): the four situations, their sentences and axes ('Sparen' as in funktionen, 'Anzahl' as above)
        'Sparen': 'Заощадження', 'Medikament': 'Ліки', 'Bakterien': 'Бактерії', 'Jahre': 'Роки',
        '2000 € werden mit 3 % pro Jahr verzinst.': '2000 € вкладено під 3 % річних.',
        'Kohlenstoff-14 zerfällt mit einer Halbwertszeit von 5730 Jahren.': 'Вуглець-14 розпадається з періодом напіврозпаду 5730 років.',
        '400 mg eines Wirkstoffs, der Körper baut pro Stunde 20 % ab.': '400 мг діючої речовини, організм щогодини виводить 20 %.',
        '500 Bakterien, die Anzahl verdoppelt sich alle 3 Stunden.': '500 бактерій, їхня кількість подвоюється кожні 3 години.',
        't in Jahre': 't, роки', 't in Stunden': 't, год', 'in €': 'у €', 'in %': 'у %', 'in mg': 'у мг',
        // SK of skizze (uk-12): the steps of the six sketches (whole labels after the step number; the points written with a semicolon)
        'Grundfunktion $2^x$, um 4 nach <b>unten</b> verschoben: waagerechte Asymptote $y = -4$.': 'Основна функція $2^x$, зсунута на 4 <b>униз</b>: горизонтальна асимптота $y = -4$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = 1 - 4 = -3$.': 'Точка перетину з віссю $y$: $f(0) = 1 - 4 = -3$.',
        'Nullstelle: $2^x = 4 \\Rightarrow x = 2$.': 'Нуль функції: $2^x = 4 \\Rightarrow x = 2$.',
        'Ein Punkt mehr: $f(3) = 8 - 4 = 4$. Streng monoton steigend.': 'Ще одна точка: $f(3) = 8 - 4 = 4$. Функція строго зростає.',
        'Scheitelpunktform: Scheitel $S(1 \\mid 4)$, nach <b>unten</b> geöffnet, so breit wie die Normalparabel.': 'Запис через вершину: вершина $S(1; 4)$, вітки напрямлені <b>вниз</b>, ширина така сама, як у параболи $y = x^2$.',
        'Nullstellen: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, also $x = -1$ und $x = 3$.': 'Нулі функції: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, отже, $x = -1$ і $x = 3$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = -1 + 4 = 3$, gespiegelt an $x = 1$ auch $(2 \\mid 3)$.': 'Точка перетину з віссю $y$: $f(0) = -1 + 4 = 3$, а симетрично відносно $x = 1$ — ще й $(2; 3)$.',
        'Grundfunktion $\\tfrac1x$, um 2 nach rechts verschoben: <b>Polstelle</b> $x = 2$ mit senkrechter Asymptote.': 'Основна функція $\\tfrac1x$, зсунута на 2 праворуч: <b>точка розриву</b> $x = 2$ з вертикальною асимптотою.',
        'Um 1 nach oben verschoben: waagerechte Asymptote $y = 1$.': 'Зсув на 1 угору: горизонтальна асимптота $y = 1$.',
        'Nullstelle: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.': 'Нуль функції: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.',
        '$y$-Achse: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; rechts der Polstelle zum Beispiel $f(3) = 2$.': 'Вісь $y$: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; праворуч від точки розриву, наприклад, $f(3) = 2$.',
        'Grundfunktion $\\log_2 x$, um 1 nach <b>links</b> verschoben: Definitionsbereich $x > -1$, senkrechte Asymptote $x = -1$.': 'Основна функція $\\log_2 x$, зсунута на 1 <b>ліворуч</b>: область визначення $x > -1$, вертикальна асимптота $x = -1$.',
        'Nullstelle: $x + 1 = 1 \\Rightarrow x = 0$. Sie ist zugleich der Schnittpunkt mit der $y$-Achse.': 'Нуль функції: $x + 1 = 1 \\Rightarrow x = 0$. Це водночас і точка перетину з віссю $y$.',
        'Weitere Punkte an Zweierpotenzen: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.': 'Ще точки там, де $x + 1$ — степінь двійки: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.',
        'Mittellinie $y = 1$, Amplitude 2: Die Werte liegen zwischen $-1$ und $3$.': 'Середня лінія $y = 1$, амплітуда 2: значення лежать між $-1$ і $3$.',
        'Periode $2\\pi$ wie beim Sinus. Hochpunkt bei $\\tfrac{\\pi}{2}$, Tiefpunkt bei $\\tfrac{3\\pi}{2}$.': 'Період $2\\pi$, як у синуса. Точка максимуму при $\\tfrac{\\pi}{2}$, точка мінімуму при $\\tfrac{3\\pi}{2}$.',
        'Auf der Mittellinie bei $0$, $\\pi$ und $2\\pi$.': 'На середній лінії — при $0$, $\\pi$ і $2\\pi$.',
        'Ausklammern: $x(x^2 - 4) = x(x - 2)(x + 2)$, Nullstellen $-2$, $0$ und $2$.': 'Виносимо за дужки: $x(x^2 - 4) = x(x - 2)(x + 2)$, нулі $-2$, $0$ і $2$.',
        'Nur ungerade Exponenten: <b>punktsymmetrisch</b> zum Ursprung. Für große $x$ entscheidet $x^3$: rechts nach oben, links nach unten.': 'Лише непарні показники: <b>симетрія</b> відносно початку координат. Для великих $x$ усе вирішує $x^3$: праворуч угору, ліворуч униз.',
        'Zwei Punkte: $f(1) = -3$ und, symmetrisch, $f(-1) = 3$.': 'Дві точки: $f(1) = -3$ і, симетрично, $f(-1) = 3$.',
        // book uk-6 mathe10-uk:
        // funktionsklassen (lb2-3)
        'Funktionsklasse': 'Клас функцій', 'Typische Graphen der gewählten Funktionsklasse': 'Типові графіки вибраного класу функцій',
        // wachstumsmodell (lb2-2): Bestand = величина, Schranke = межа S
        'Bestand Schritt für Schritt': 'Величина крок за кроком', 'Anfangsbestand $B_0$': 'Початкове значення $B_0$', 'Schranke $S$': 'Межа $S$',
        'Anzahl der Schritte': 'Кількість кроків', 'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': '<b>Різниця</b> сусідніх значень стала.',
        // book uk-12 mathegy10-uk:
        // rechenschieber (lb4-1): логарифмічна лінійка, Zunge = движок, Läufer = бігунок
        'Faktor $a$': 'Множник $a$', 'Faktor $b$': 'Множник $b$',
        // expanwendung (lb4-2): the seg, the plot and the slider
        'Sachverhalt': 'Ситуація', 'Wachstums- oder Zerfallskurve mit Zielwert': 'Крива зростання або розпаду з цільовим значенням', 'Zielwert $Z$': 'Цільове значення $Z$',
        // logfunktion (lb4-2)
        'Verschiebung $d$ nach rechts': 'Зсув $d$ праворуч', 'Verschiebung $e$ nach oben': 'Зсув $e$ угору', 'Logarithmusfunktion mit Asymptote': 'Логарифмічна функція з асимптотою',
        'Die Basis $a = 1$ ist nicht erlaubt: $1^y$ ist immer $1$, man kann also nicht nach $y$ auflösen.': 'Основа $a = 1$ недопустима: $1^y$ завжди дорівнює $1$, тож розв’язати відносно $y$ не можна.',
        'senkrechte Asymptote': 'вертикальна асимптота',
        // verkettung (lb4-3): Verknüpfung = дія з функціями, Verkettung = складена функція (композиція)
        'Funktion f': 'Функція f', 'Funktion g': 'Функція g', 'Verknüpfung:': 'Дія:', 'Verknüpfung': 'Дія', 'Zwei Funktionen und ihre Verknüpfung': 'Дві функції та результат дії з ними',
        'Ergebnis': 'Результат',
        // skizze (lb4-4): the buttons, the head and the two fixed sentences ('Nächster Schritt' as gy5 / gy7)
        'Nächster Schritt': 'Наступний крок', 'Graph zeigen': 'Показати графік', 'Andere Funktion': 'Інша функція',
        'Skizze: charakteristische Punkte und Asymptoten': 'Ескіз: характерні точки й асимптоти', 'Skizziere ohne Taschenrechner:': 'Побудуй ескіз без калькулятора:',
        'Jetzt die Punkte glatt verbinden und die Asymptoten beachten. So sieht der Graph aus.': 'Тепер плавно з’єднай точки й зважай на асимптоти. Ось такий вигляд має графік.',
        'Überleg zuerst selbst: Welche Grundfunktion steckt darin? Wie ist sie verschoben oder gestreckt? Dann Schritt für Schritt aufdecken.':
            'Спершу подумай самостійно: яка основна функція тут захована? Як її зсунуто чи розтягнуто? Потім відкривай крок за кроком.',
        // book uk-20 mathegy11-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // CLASSES of funktionsklassen: the two rows with <b>
        ['<b>Polstellen</b> mit senkrechten Asymptoten, oft eine waagerechte Asymptote', '<b>точки розриву</b> з вертикальними асимптотами, часто є горизонтальна асимптота'],
        ['<b>periodisch</b>: Periode $2\\pi$ bei Sinus und Kosinus, $\\pi$ beim Tangens', '<b>періодичні</b>: період $2\\pi$ у синуса й косинуса, $\\pi$ у тангенса'],
        // APPS of expanwendung (uk-12): the starts of the four questions (the whole questions are rules below; these pieces only cover
        // what the rules leave)
        ['Wann ist das Kapital auf', 'Коли капітал досягне'], ['Wann ist der Anteil auf', 'Коли частка зменшиться до'], ['Wann sind nur noch', 'Коли залишиться лише'],
        ['Wann sind es', 'Коли їх буде'],
        // FN of verkettung (uk-12): the two domain notes, alone or before " Darum muss man prüfen …" (phrases, so they also work in a sentence)
        ['Unter der Wurzel darf keine negative Zahl stehen.', 'Під коренем не може стояти від’ємне число.'], ['Ein Nenner darf nicht null werden.', 'Знаменник не може дорівнювати нулю.'],
        // book uk-6 mathe10-uk:
        // wachstumsmodell
        ['rekursiv: $B_0 = ', 'рекурентно: $B_0 = '], ['explizit: $', 'явно: $'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', '<b>Частка</b> сусідніх значень стала: '], ['Der Bestand bleibt gleich.', 'Величина не змінюється.'],
        [' % pro Schritt (Abnahme).', ' % за крок (спадання).'], [' % pro Schritt.', ' % за крок.'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', '<b>Різниця до межі</b> зменшується з множником $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$, величина дедалі ближче підходить до $S$, але не перевищує її.'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', 'Спочатку величина зростає майже експоненціально, найшвидше — біля $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
            '$, потім її гальмує межа. Простої явної формули для такого покрокового обчислення немає: рахують крок за кроком, найкраще в електронній таблиці.'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>Увага:</b> при такому великому $k$ величина перескакує через межу й коливається.'],
        // book uk-12 mathegy10-uk:
        // rechenschieber: the aria-label of the SVG (a phrase, uk-8) and the two result lines
        ['Rechenschieber: verschiebbare Zunge über einer festen Skala', 'Логарифмічна лінійка: рухомий движок над нерухомою шкалою'],
        ['Der Anfang der oberen Skala steht über $a = ', 'Початок верхньої шкали стоїть над $a = '], ['$, der Läufer über $b = ', '$, бігунок — над $b = '],
        ['$ auf der oberen Skala. Unten liest man ab: <b>$', '$ на верхній шкалі. Унизу зчитуємо: <b>$'],
        [' · Weil $a \\cdot b > 10$ ist, steht hier der <b>rechte</b> Index über $a$, man liest $\\tfrac{a \\cdot b}{10}$ ab: $a \\cdot b = ',
            ' · Оскільки $a \\cdot b > 10$, тут над $a$ стоїть <b>правий</b> індекс, і зчитують $\\tfrac{a \\cdot b}{10}$: $a \\cdot b = '],
        ['Längen auf der Skala sind Logarithmen: $\\lg ', 'Довжини на шкалі — це логарифми: $\\lg '],
        ['$. Aus dem Addieren der Längen wird ein Multiplizieren der Zahlen.', '$. Додавання довжин перетворюється на множення чисел.'],
        // logfunktion: the three result lines (the points with a semicolon by the point rule of js/buch-uk.js)
        ['streng monoton <b>steigend</b> ($a > 1$)', 'строго <b>зростає</b> ($a > 1$)'], ['streng monoton <b>fallend</b> ($0 < a < 1$)', 'строго <b>спадає</b> ($0 < a < 1$)'],
        ['Definitionsbereich $x > ', 'Область визначення $x > '], ['$ · Wertebereich: alle reellen Zahlen · ', '$ · множина значень: усі дійсні числа · '],
        ['Nullstelle: $', 'Нуль функції: $'], ['$ · weiße Punkte: $(', '$ · білі точки: $('], [')$ und $(', ')$ і $('],
        [' · Gespiegelt an $y = x$ wird daraus die Exponentialfunktion $y = ', ' · Відображення відносно $y = x$ дає показникову функцію $y = '],
        // verkettung: the notes under the plot
        ['Innere Funktion: $', 'Внутрішня функція: $'], ['$, äußere Funktion: $', '$, зовнішня функція: $'], ['$. Man setzt die innere in die äußere ein.', '$. Внутрішню функцію підставляють у зовнішню.'],
        [' Darum muss man prüfen, für welche $x$ die innere Funktion einen erlaubten Wert liefert.', ' Тому треба перевірити, для яких $x$ внутрішня функція дає допустиме значення.'],
        ['Beim Quotienten fallen außerdem alle Stellen weg, an denen $g(x) = 0$ ist.', 'Для частки, крім того, вилучають усі точки, у яких $g(x) = 0$.'],
        ['Der Definitionsbereich ist der Bereich, in dem <b>beide</b> Funktionen definiert sind.', 'Область визначення — це множина, на якій визначені <b>обидві</b> функції.'],
        ['Im Allgemeinen ist $f(g(x)) \\neq g(f(x))$: Probier die andere Reihenfolge.', 'Загалом $f(g(x)) \\neq g(f(x))$: спробуй інший порядок.'],
        // book uk-20 mathegy11-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // APPS of expanwendung (uk-12): the questions "Wann ist das Kapital auf 3000 €?" … (German thousands dots → narrow spaces), the slider
        // value "50 mg" and the time unit at the end of the solution with the Ukrainian plural
        [/Wann ist das Kapital auf ([^?<]+)\?/g, (m, z) => 'Коли капітал досягне ' + z.replace(/\./g, '\u202f') + '?'],
        [/Wann ist der Anteil auf ([^?<]+)\?/g, (m, z) => 'Коли частка зменшиться до ' + z.replace(/\./g, '\u202f') + '?'],
        [/Wann sind nur noch ([^?<]+) mg übrig\?/g, (m, z) => 'Коли залишиться лише ' + z.replace(/\./g, '\u202f') + ' мг?'],
        [/Wann sind es ([^?<]+)\?/g, (m, z) => 'Коли їх буде ' + z.replace(/\./g, '\u202f') + '?'],
        [/^(\d[\d.]*) mg$/, (m, z) => z.replace(/\./g, '\u202f') + ' мг'],
        [/\\approx ([-\d{},]+)\$ (Jahre|Stunden)<\/p>/g, (m, x, u) => '\\approx ' + x + '$ ' +
            BuchUK.plural(x.replace('{,}', ','), ...(u === 'Jahre' ? ['рік', 'роки', 'років', 'року'] : ['година', 'години', 'годин', 'години'])) + '</p>'],
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // skizze: "(Funktion 1 von 6)"
        [/\(Funktion (\d+) von (\d+)\)/g, '(функція $1 з $2)'],
        // book uk-20 mathegy11-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
