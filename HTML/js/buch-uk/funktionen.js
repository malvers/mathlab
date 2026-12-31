/* js/buch-uk/funktionen.js — Ukrainian for the widgets of js/buch-funktionen.js.
 * Loaded by the Ukrainian editions right after js/buch-funktionen.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/funktionen.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('funktionen', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs funktionen/*)
        // book uk-4 mathe8-uk:
        // the funktionen helpers outside every widget that check.mjs counts for every page with funktionen (CURVES of the vertical line test,
        // EXT of extremwert): 'Betrag' (модуль) is a rule on its seg button, because "Betrag" is also an amount of money
        'Parabel': 'Парабола', 'Liegende Spitze': 'Лежачий кут', 'Liegende Parabel': 'Лежача парабола', 'Wurzel': 'Корінь', 'Hyperbel': 'Гіпербола',
        'Zaun an der Mauer': 'Паркан біля стіни', 'Rechteck mit Umfang 24 cm': 'Прямокутник із периметром 24 см',
        // gerade
        'Gerade durch zwei verschiebbare Punkte': 'Пряма через дві точки, які можна пересувати',
        // book uk-5 mathe9-uk:
        // wurf (senkrechter Wurf = кидок вертикально вгору)
        'Abwurfhöhe $h_0$': 'Висота кидка $h_0$', 'Abwurfgeschwindigkeit $v_0$': 'Початкова швидкість $v_0$',
        't in s': 't, с', 'h in m': 'h, м', 'Höhe beim senkrechten Wurf': 'Висота під час кидка вертикально вгору',
        // book uk-6 mathe10-uk:
        // einheitskreis, sinus (lb2-3): радіанна міра, середня лінія, множина значень
        'Abspielen': 'Відтворити', 'Anhalten': 'Зупинити', 'Winkel $\\alpha$': 'Кут $\\alpha$', 'Einheitskreis und Sinuskurve': 'Одиничне коло й синусоїда',
        'Amplitude $a$': 'Амплітуда $a$', 'Faktor $b$ (Periode $\\tfrac{2\\pi}{b}$)': 'Множник $b$ (період $\\tfrac{2\\pi}{b}$)',
        'Verschiebung $c$ nach rechts': 'Зсув $c$ праворуч', 'Verschiebung $d$ nach oben': 'Зсув $d$ угору', 'Sinusfunktion mit Parametern': 'Функція синус із параметрами',
        // potenzfunktion (lb2-1): степенева функція; D(f) область визначення, E(f) множина значень; Polstelle = точка розриву
        'Exponent': 'Показник', 'Verwandte zeigen': 'Показати споріднені', 'Graph einer Potenzfunktion': 'Графік степеневої функції',
        'Definitionsbereich': 'Область визначення', 'Wertebereich': 'Множина значень', 'Symmetrie': 'Симетрія', 'Nullstelle': 'Нуль функції',
        'keine': 'немає', 'Polstelle': 'Точка розриву', 'Asymptoten': 'Асимптоти', 'Monotonie': 'Монотонність', 'Gemeinsame Punkte': 'Спільні точки',
        'keine, $f$ ist nur für $x \\geq 0$ definiert': 'немає, $f$ визначена лише для $x \\geq 0$',
        'achsensymmetrisch zur $y$-Achse, denn $f(-x) = f(x)$': 'симетрична відносно осі $y$, бо $f(-x) = f(x)$',
        'punktsymmetrisch zum Ursprung, denn $f(-x) = -f(x)$': 'симетрична відносно початку координат, бо $f(-x) = -f(x)$',
        'steigt für $x \\geq 0$': 'зростає для $x \\geq 0$', 'steigt überall': 'зростає на всій області визначення',
        'fällt für $x < 0$, steigt für $x > 0$': 'спадає для $x < 0$, зростає для $x > 0$',
        'steigt für $x < 0$, fällt für $x > 0$': 'зростає для $x < 0$, спадає для $x > 0$',
        'fällt für $x < 0$ und fällt für $x > 0$': 'спадає для $x < 0$ і спадає для $x > 0$',
        '$x = 0$, ohne Vorzeichenwechsel': '$x = 0$, без зміни знака', '$x = 0$, mit Vorzeichenwechsel': '$x = 0$, зі зміною знака',
        'senkrecht $x = 0$, waagerecht $y = 0$': 'вертикальна $x = 0$, горизонтальна $y = 0$',
        // book uk-10 mathegy8-uk:
        // funktion (Senkrechten-Test = тест вертикальної прямої; the sentences with numbers are rules below)
        'Kurve': 'Крива', 'keine Funktion': 'не функція', 'Ist die Kurve der Graph einer Funktion?': 'Чи є крива графіком функції?',
        // detektiv (the cells of its table; Definitionsbereich, Wertebereich, Monotonie, Symmetrie, Asymptoten, keine are uk-6 words)
        'fallend für $x \\leq 0$, steigend für $x \\geq 0$': 'спадає при $x \\leq 0$, зростає при $x \\geq 0$',
        'achsensymmetrisch zur $y$-Achse': 'симетрична відносно осі $y$', 'überall steigend': 'зростає на всій області визначення',
        'punktsymmetrisch zum Ursprung': 'симетрична відносно початку координат',
        'fallend auf $x < 0$ und fallend auf $x > 0$': 'спадає при $x < 0$ і спадає при $x > 0$',
        '$x = 0$ (senkrecht) und $y = 0$ (waagerecht)': '$x = 0$ (вертикальна) і $y = 0$ (горизонтальна)', '$y = 0$ für $x \\to -\\infty$': '$y = 0$ при $x \\to -\\infty$',
        '$x = k \\cdot \\pi$ mit $k \\in \\mathbb{Z}$': '$x = k \\cdot \\pi$, де $k \\in \\mathbb{Z}$', 'abwechselnd steigend und fallend': 'по черзі зростає й спадає',
        'ja, Periode $2\\pi$': 'так, період $2\\pi$', '$x = -2$ und $x = 2$': '$x = -2$ і $x = 2$', '$x = 0$ (doppelt)': '$x = 0$ (подвійний)',
        'Nullstellen': 'Нулі функції', 'Periodisch?': 'Періодична?', 'Alle aufdecken': 'Відкрити все', 'nein': 'ні',
        'aufdecken': 'відкрити',
        // regression (Regressionsgerade = пряма регресії, Messreihe = ряд вимірювань; 'linear', 'quadratisch', 'exponentiell', 'Modell' are engine words)
        'Kerze': 'Свічка', 'Brenndauer in h': 'Час горіння, год', 'Länge in cm': 'Довжина, см', 'Bremsweg': 'Гальмівний шлях', 'Tempo in km/h': 'Швидкість, км/год',
        'Bremsweg in m': 'Гальмівний шлях, м', 'Abkühlen': 'Охолодження', 'Zeit in min': 'Час, хв', 'ΔT in °C': 'ΔT, °C', 'Weltbevölkerung': 'Населення Землі',
        'Jahr': 'Рік', 'Mrd. Menschen': 'млрд людей', 'Messreihe': 'Ряд вимірювань',
        // lage (the seg buttons show the keys of PRE; Achsenabschnitt = точка перетину з віссю y as uk-4)
        'schneidend': 'перетинаються', 'orthogonal': 'перпендикулярні', 'parallel': 'паралельні', 'identisch': 'збігаються',
        '$g$: Anstieg $m_1$': '$g$: кутовий коефіцієнт $m_1$', '$g$: Achsenabschnitt $n_1$': '$g$: перетин з віссю y, $n_1$',
        '$h$: Anstieg $m_2$': '$h$: кутовий коефіцієнт $m_2$', '$h$: Achsenabschnitt $n_2$': '$h$: перетин з віссю y, $n_2$',
        // book uk-11 mathegy9-uk:
        // parameter (Grundfunktion = базова функція; the sentence "Der Graph ist …" by the rules below)
        'Grundfunktion': 'Базова функція', 'Grundfunktion und veränderte Funktion': 'Базова функція й змінена функція',
        'Das ist die Grundfunktion selbst.': 'Це сама базова функція.',
        // parabel (Scheitelpunktform = запис через вершину; the widget's "Normalform" a·x² + b·x + c is the загальний вигляд of the page)
        'Streckfaktor $a$': 'Коефіцієнт $a$', 'Verschiebung nach rechts $d$': 'Зсув праворуч $d$', 'Verschiebung nach oben $e$': 'Зсув угору $e$',
        'Für $a = 0$ ist der Graph keine Parabel, sondern eine Gerade.': 'При $a = 0$ графік — не парабола, а пряма.',
        // parabelschar (Funktionenschar = сім’я функцій; the cases of SCHAREN are helpers of uk-4)
        'Funktionenschar': 'Сім’я функцій', 'Parameter': 'Параметр',
        // extremwert (the area keeps the widget's letter A, the chapter text says so; Zielgröße = цільова величина, Nebenbedingung = додаткова умова)
        'Aufgabe': 'Завдання', 'Seite $x$': 'Сторона $x$', 'Flächeninhalt in Abhängigkeit von x': 'Площа залежно від x', 'MAUER': 'СТІНА',
        'x in m': 'x, м', 'x in cm': 'x, см', 'A in m²': 'A, м²', 'A in cm²': 'A, см²',
        'Zielgröße $A = x \\cdot (40 - 2x)$, Nebenbedingung: Zaunlänge $x + (40 - 2x) + x = 40$.': 'Цільова величина $A = x \\cdot (40 - 2x)$, додаткова умова: довжина паркану $x + (40 - 2x) + x = 40$.',
        'Scheitelpunktform: $A(x) = -2x^2 + 40x = -2(x - 10)^2 + 200$': 'Запис через вершину: $A(x) = -2x^2 + 40x = -2(x - 10)^2 + 200$',
        'Maximum: $x = 10\\,\\text{m}$, Breite $20\\,\\text{m}$, $A = 200\\,\\text{m}^2$.': 'Максимум: $x = 10\\,\\text{м}$, ширина $20\\,\\text{м}$, $A = 200\\,\\text{м}^2$.',
        'Such die größte Fläche. Sie liegt am Scheitel der Parabel.': 'Знайди найбільшу площу. Вона — у вершині параболи.',
        'Zielgröße $A = x \\cdot y$, Nebenbedingung $2x + 2y = 24$, also $y = 12 - x$.': 'Цільова величина $A = x \\cdot y$, додаткова умова $2x + 2y = 24$, тобто $y = 12 - x$.',
        'Scheitelpunktform: $A(x) = -x^2 + 12x = -(x - 6)^2 + 36$': 'Запис через вершину: $A(x) = -x^2 + 12x = -(x - 6)^2 + 36$',
        'Maximum: das Quadrat mit $6\\,\\text{cm}$ Seitenlänge, $A = 36\\,\\text{cm}^2$.': 'Максимум: квадрат зі стороною $6\\,\\text{см}$, $A = 36\\,\\text{см}^2$.',
        'Welches Rechteck mit Umfang $24\\,\\text{cm}$ hat die größte Fläche?': 'Який прямокутник із периметром $24\\,\\text{см}$ має найбільшу площу?',
        // wachstum (linear / exponentiell = лінійне / показникове зростання; the time units with plurals by the rules below)
        'Sparen': 'Заощадження', 'Kernzerfall': 'Радіоактивний розпад', 'Eigene Werte': 'Власні значення',
        'Startwert $a$': 'Початкове значення $a$', 'linear: Änderung $m$ pro Schritt': 'лінійно: зміна $m$ за крок', 'exponentiell: Faktor $q$': 'показниково: множник $q$',
        'Zeitraum': 'Проміжок часу', 'Lineares und exponentielles Wachstum': 'Лінійне й показникове зростання',
        'linear': 'лінійно', 'exponentiell': 'показниково', 'linear:': 'лінійно:', 'exponentiell:': 'показниково:',
        // book uk-12 mathegy10-uk:
        // wachstum (lb1-1): the presets, the sliders and the plot
        'Sparen': 'Заощадження', 'Kernzerfall': 'Радіоактивний розпад', 'Eigene Werte': 'Власні значення',
        'Lineares und exponentielles Wachstum': 'Лінійне й експоненціальне зростання', 'Startwert $a$': 'Початкове значення $a$',
        'linear: Änderung $m$ pro Schritt': 'лінійна: зміна $m$ за крок', 'exponentiell: Faktor $q$': 'показникова: множник $q$', 'Zeitraum': 'Проміжок часу',
        // regression (lb1-1): the four data sets, axes and messages ('Jahr' as in trigonometrie)
        'Kerze': 'Свічка', 'Brenndauer in h': 'Час горіння, год', 'Länge in cm': 'Довжина, см', 'Bremsweg': 'Гальмівний шлях',
        'Tempo in km/h': 'Швидкість, км/год', 'Bremsweg in m': 'Гальмівний шлях, м', 'Abkühlen': 'Охолодження', 'Zeit in min': 'Час, хв',
        'ΔT in °C': 'ΔT, °C', 'Weltbevölkerung': 'Населення світу', 'Jahr': 'Рік', 'Mrd. Menschen': 'Млрд людей', 'Messreihe': 'Ряд вимірювань',
        'Messpunkte und Regressionskurve': 'Точки вимірювань і крива регресії', 'Messpunkte lassen sich verschieben': 'Точки вимірювань можна пересувати',
        'Für ein exponentielles Modell müssen die Werte positiv sein.': 'Для показникової моделі всі значення мають бути додатними.',
        // tageslaenge (lb1-2): slider, axes, aria ('Stunden' as in exponential)
        'Tag des Jahres': 'День року', 't in Tagen': 't, дні', 'Stunden': 'години', 'Tageslänge in Dresden': 'Тривалість дня в Дрездені',
        // umkehr, expgleichung (lb4-1): обернена функція, основа, права частина
        'Funktion und Umkehrfunktion, gespiegelt an y = x': 'Функція й обернена функція, відображені відносно y = x',
        'Basis $a$': 'Основа $a$', 'rechte Seite $b$': 'права частина $b$', 'Lösen': 'Розв’язати',
        'Die Basis muss positiv und von 1 verschieden sein.': 'Основа має бути додатною й не дорівнювати 1.',
        // graphquiz (lb4-4)
        'Graph, zu dem der Term gesucht ist': 'Графік, до якого треба знайти формулу', 'Nächster Graph': 'Наступний графік',
        // book uk-13 mathe11-uk:
        // anscombe (lb3-5): the seg buttons and their group
        'Datensatz': 'Набір даних', 'Datensatz I': 'Набір даних I', 'Datensatz II': 'Набір даних II', 'Datensatz III': 'Набір даних III', 'Datensatz IV': 'Набір даних IV',
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // ganzrational (lb1-4): Vielfachheit = кратність (нуля), Linearfaktor = лінійний множник
        'Faktor $a$': 'Множник $a$', 'Ganzrationale Funktion mit verschiebbaren Nullstellen': 'Ціла раціональна функція з рухомими нулями',
        'Zieh die Nullstellen auf der $x$-Achse. Vielfachheit 0 nimmt den Linearfaktor heraus.': 'Тягни нулі вздовж осі $x$. Кратність 0 прибирає лінійний множник.',
        'Vielfachheit': 'Кратність', 'Vielfachheit kleiner': 'Зменшити кратність', 'Vielfachheit größer': 'Збільшити кратність',
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs funktionen/*)
        // book uk-4 mathe8-uk:
        // the helpers: the reasons of CURVES and the cases of SCHAREN (the point (0; -4) after the point rule of js/buch-uk.js; the
        // discriminant of x² + px + q as the Ukrainian D/4)
        ['Rechts von $x = -1$ trifft jede senkrechte Gerade die Kurve zweimal: Zu $x = 1$ gehören $y = 2$ und $y = -2$.',
            'Праворуч від $x = -1$ кожна вертикальна пряма перетинає криву двічі: значенню $x = 1$ відповідають $y = 2$ і $y = -2$.'],
        ['zwei Nullstellen $x = 1 \\pm \\sqrt{1 - a}$', 'два нулі $x = 1 \\pm \\sqrt{1 - a}$'], ['eine (doppelte) Nullstelle $x = 1$', 'один (подвійний) нуль $x = 1$'],
        ['keine Nullstelle', 'нулів немає'], ['Diskriminante: $x^2 - 2x + a = 0$ hat $D = 1 - a$.', 'Дискримінант: для рівняння $x^2 - 2x + a = 0$ маємо $\\tfrac{D}{4} = 1 - a$.'],
        ['zwei Nullstellen $x = 0$ und $x = -a$', 'два нулі $x = 0$ і $x = -a$'], ['eine doppelte Nullstelle $x = 0$', 'один подвійний нуль $x = 0$'],
        ['Ausklammern: $x^2 + ax = x(x + a) = 0$. Die Scheitel $S\\left(-\\tfrac{a}{2}; -\\tfrac{a^2}{4}\\right)$ liegen alle auf der Parabel $y = -x^2$ (gestrichelt).',
            'Виносимо за дужки: $x^2 + ax = x(x + a) = 0$. Вершини $S\\left(-\\tfrac{a}{2}; -\\tfrac{a^2}{4}\\right)$ усі лежать на параболі $y = -x^2$ (штрихова лінія).'],
        ['zwei Nullstellen $x = \\pm \\tfrac{2}{\\sqrt{k}}$', 'два нулі $x = \\pm \\tfrac{2}{\\sqrt{k}}$'],
        ['keine Parabel, sondern die Gerade $y = -4$: keine Nullstelle', 'не парабола, а пряма $y = -4$: нулів немає'],
        ['nach unten geöffnet mit dem Scheitel $(0; -4)$: keine Nullstelle', 'вітки напрямлені вниз, вершина $(0; -4)$: нулів немає'],
        ['$kx^2 = 4$ hat nur für $k > 0$ Lösungen. Der Fall $k = 0$ muss extra betrachtet werden, weil dann das $x^2$ verschwindet.',
            'Рівняння $kx^2 = 4$ має розв’язки лише при $k > 0$. Випадок $k = 0$ треба розглянути окремо, бо тоді $x^2$ зникає.'],
        // gerade
        ['Beide Punkte liegen senkrecht übereinander. Die Gerade $x = ', 'Обидві точки лежать одна над одною. Пряма $x = '], ['$ ist <b>kein</b> Funktionsgraph.', '$ <b>не є</b> графіком функції.'],
        ['Steigung $m = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{', 'Кутовий коефіцієнт $m = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{'], ['Achsenabschnitt $n = ', 'Перетин з віссю y: $n = '],
        ['$ (weißer Punkt)', '$ (біла точка)'], [' · Nullstelle $x_0 = -\\tfrac{n}{m} = ', ' · нуль функції $x_0 = -\\tfrac{n}{m} = '], [' · waagerechte Gerade', ' · горизонтальна пряма'],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // einheitskreis, sinus
        ['$ im Bogenmaß · ', '$ у радіанній мірі · '], ['Amplitude $|a| = ', 'Амплітуда $|a| = '], [' · Periode $p = ', ' · період $p = '],
        ['$ · Mittellinie $y = ', '$ · середня лінія $y = '], ['$ · Wertebereich $', '$ · множина значень $'],
        // book uk-10 mathegy8-uk:
        // funktion, detektiv (aria labels of the plots only match as phrases)
        ['Zieh den türkisen Punkt unten: Die senkrechte Gerade wandert mit. Wie oft trifft sie die Kurve?',
            'Пересувай бірюзову точку внизу: вертикальна пряма рухається разом із нею. Скільки разів вона перетинає криву?'],
        ['Kurve mit verschiebbarer senkrechter Gerade', 'Крива з вертикальною прямою, яку можна пересувати'],
        ['Entscheide mit den Knöpfen. Danach siehst du Definitions- und Wertebereich.', 'Виріши за допомогою кнопок. Потім ти побачиш область визначення й множину значень.'],
        ['Graph der gewählten Funktion', 'Графік вибраної функції'],
        // regression (the unit rule of gy8 has already written "45 хв" when gy8 is loaded: both keys)
        ['Wann ist die Kerze abgebrannt?', 'Коли свічка догорить?'], ['Bremsweg bei 150 km/h?', 'Гальмівний шлях при 150 км/год?'],
        ['Temperaturunterschied nach 45 min?', 'Різниця температур через 45 хв?'], ['Temperaturunterschied nach 45 хв?', 'Різниця температур через 45 хв?'],
        ['Prognose für 2050?', 'Прогноз на 2050 рік?'], ['Messpunkte und Regressionskurve', 'Точки вимірювань і крива регресії'],
        ['Messpunkte lassen sich verschieben', 'Точки вимірювань можна пересувати'],
        ['Für ein exponentielles Modell müssen die Werte positiv sein.', 'Для показникової моделі значення мають бути додатними.'],
        ['Regressionsfunktion: $', 'Функція регресії: $'], [' &nbsp;mit $x$ = Jahre seit 1950', ' &nbsp;де $x$ — роки від 1950'],
        ['Bestimmtheitsmaß $R^2 = ', 'Коефіцієнт детермінації $R^2 = '], ['(passt sehr gut)', '(підходить дуже добре)'], ['(passt gut)', '(підходить добре)'],
        ['(passt mäßig)', '(підходить посередньо)'], [' Das Modell sagt: $f(', ' Модель дає: $f('],
        // lage
        ['Zwei Geraden und ihre Lage zueinander', 'Дві прямі та їхнє взаємне розташування'],
        ['Gleicher Anstieg und gleicher Achsenabschnitt: <b>identisch</b>. Jeder Punkt ist gemeinsam.',
            'Однакові кутові коефіцієнти й однакові точки перетину з віссю y: прямі <b>збігаються</b>. Усі точки спільні.'],
        ['Gleicher Anstieg $m_1 = m_2$, verschiedene Achsenabschnitte: <b>parallel</b>. Es gibt keinen Schnittpunkt.',
            'Однакові кутові коефіцієнти $m_1 = m_2$, різні точки перетину з віссю y: прямі <b>паралельні</b>. Точки перетину немає.'],
        ['$: Die Geraden sind <b>orthogonal</b> (senkrecht zueinander).', '$: прямі <b>перпендикулярні</b>.'],
        ['Verschiedene Anstiege: Die Geraden <b>schneiden</b> sich.', 'Різні кутові коефіцієнти: прямі <b>перетинаються</b>.'],
        ['<br>Gleichsetzen: $', '<br>Прирівнюємо: $'], ['$ ergibt $x = \\dfrac{n_2 - n_1}{m_1 - m_2} = ', '$ дає $x = \\dfrac{n_2 - n_1}{m_1 - m_2} = '],
        ['parallel zur $x$-Achse', 'паралельна осі $x$'],
        // book uk-11 mathegy9-uk:
        // parameter: the slider labels "$c \cdot f(x)$: strecken in $y$-Richtung", c = 0 in f(c·x)
        [': strecken in $y$-Richtung', ': розтяг уздовж осі $y$'], [': verschieben in $y$-Richtung', ': зсув уздовж осі $y$'],
        [': stauchen in $x$-Richtung', ': стиск уздовж осі $x$'], [': verschieben in $x$-Richtung', ': зсув уздовж осі $x$'],
        ['mit $c = 0$ ist $g(x) = f(0)$ konstant', 'при $c = 0$ функція $g(x) = f(0)$ стала'],
        // parabel: the aria-label of the plot, the lines under the graph
        ['Parabel mit verschiebbarem Scheitelpunkt', 'Парабола з вершиною, яку можна пересувати'],
        ['eine (doppelte) Nullstelle: $x = ', 'один (подвійний) нуль: $x = '], ['Nullstellen: $x_1 = ', 'Нулі: $x_1 = '],
        ['Scheitelpunktform: $f(x) = ', 'Запис через вершину: $f(x) = '], ['$ · Scheitel $S(', '$ · вершина $S('],
        ['Normalform: $f(x) = ', 'Загальний вигляд: $f(x) = '],
        // parabelschar: the aria-label of the plot, the line under it
        ['Schar von Parabeln mit einem hervorgehobenen Mitglied', 'Сім’я парабол із виділеним представником'],
        ['$ für $', '$ для $'], ['Nullstellen: $', 'Нулі: $'], [' · Scheitel $(', ' · вершина $('],
        // extremwert: the aria-labels of the two pictures
        ['Rechteckiges Gehege an einer Mauer mit 40 m Zaun', 'Прямокутний загін біля стіни з 40 м паркану'],
        ['Rechteck mit festem Umfang 24 cm', 'Прямокутник зі сталим периметром 24 см'],
        // wachstum: the two models of the examples and the sentences under the graph
        ['einfache Zinsen (30 € pro Jahr)', 'прості відсотки (30 € на рік)'], ['Zinseszins (3 % pro Jahr)', 'складні відсотки (3 % на рік)'],
        ['linear: jeden Tag 6,25 Prozentpunkte weniger', 'лінійно: щодня на 6,25 відсоткового пункту менше'], ['Jod-131: Halbwertszeit 8 Tage', 'йод-131: період напіврозпаду 8 днів'],
        ['$ — in jedem Schritt ', '$ — на кожному кроці '], ['geht <b>gleich viel</b> weg', 'віднімається <b>та сама величина</b>'],
        ['kommt <b>gleich viel</b> hinzu.', 'додається <b>та сама величина</b>.'],
        ['$ — in jedem Schritt wird mit <b>demselben Faktor</b> multipliziert', '$ — на кожному кроці множимо на <b>той самий множник</b>'],
        [', das sind ', ', це '], [' % pro Schritt. ', ' % за крок. '], ['Verdopplungszeit: $', 'Час подвоєння: $'], ['Halbwertszeit: $', 'Період напіврозпаду: $'],
        // book uk-12 mathegy10-uk:
        // wachstum: the two sentences under the plot (the endings with the time unit are rules)
        ['einfache Zinsen (30 € pro Jahr)', 'прості відсотки (30 € на рік)'], ['Zinseszins (3 % pro Jahr)', 'складні відсотки (3 % на рік)'],
        ['linear: jeden Tag 6,25 Prozentpunkte weniger', 'лінійно: щодня на 6,25 відсоткового пункту менше'],
        ['Jod-131: Halbwertszeit 8 Tage', 'йод-131: період напіврозпаду 8 днів'],
        [' — in jedem Schritt geht <b>gleich viel</b> weg', ' — на кожному кроці віднімається <b>та сама величина</b>'],
        [' — in jedem Schritt kommt <b>gleich viel</b> hinzu.', ' — на кожному кроці додається <b>та сама величина</b>.'],
        [' — in jedem Schritt wird mit <b>demselben Faktor</b> multipliziert', ' — на кожному кроці множимо на <b>той самий множник</b>'],
        // regression: the result lines
        ['Regressionsfunktion: $', 'Функція регресії: $'], [' &nbsp;mit $x$ = Jahre seit 1950', ' &nbsp;де $x$ — роки від 1950'],
        ['Bestimmtheitsmaß $R^2 = ', 'Коефіцієнт детермінації $R^2 = '], ['(passt sehr gut)', '(підходить дуже добре)'], ['(passt gut)', '(підходить добре)'],
        ['(passt mäßig)', '(підходить посередньо)'], ['Wann ist die Kerze abgebrannt?', 'Коли свічка догорить?'], ['Bremsweg bei 150 km/h?', 'Гальмівний шлях при 150 км/год?'],
        ['Temperaturunterschied nach 45 min?', 'Різниця температур через 45 хв?'], ['Prognose für 2050?', 'Прогноз на 2050 рік?'], [' Das Modell sagt: $f(', ' Модель дає: $f('],
        // umkehr: the point and its mirror image (the points with a semicolon by the point rule of js/buch-uk.js)
        [' · Der Punkt $P(', ' · Точка $P('], [')$ auf $f$ wird zum Punkt $P\'(', ')$ на графіку $f$ переходить у точку $P\'('], [')$ auf $f^{-1}$.', ')$ на графіку $f^{-1}$.'],
        // expgleichung: the check (the sentence without a solution is a rule)
        ['Probe: $', 'Перевірка: $'],
        // cover (lb4-4): the aria-label of the hero picture
        ['Graphen der Grundfunktionen', 'Графіки основних функцій'],
        // book uk-13 mathe11-uk:
        // anscombe (lb3-5; Regressionsgerade = пряма регресії)
        ['Regressionsgerade: $', 'Пряма регресії: $'], ['Anscombe-Quartett', 'Квартет Енскомба'],
        // the cover (titelbild, start page; an SVG aria-label only matches as a phrase)
        ['Titelbild: Parabel, Sinuskurve, Exponentialfunktion und Gerade', 'Обкладинка: парабола, синусоїда, показникова функція і пряма'],
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // ganzrational (lb1-4)
        ['kein Vorzeichenwechsel, der Graph <b>berührt</b> die $x$-Achse', 'знак не змінюється, графік <b>дотикається</b> до осі $x$'],
        ['Vorzeichenwechsel, der Graph schneidet die $x$-Achse <b>flach</b> (Sattelpunkt)', 'знак змінюється, графік перетинає вісь $x$ <b>полого</b> (сідлова точка)'],
        ['Vorzeichenwechsel, der Graph <b>schneidet</b> die $x$-Achse', 'знак змінюється, графік <b>перетинає</b> вісь $x$'],
        ['$ · Grad $', '$ · степінь $'], ['Für $x \\to +\\infty$ geht $f(x) \\to ', 'При $x \\to +\\infty$ маємо $f(x) \\to '],
        ['$, für $x \\to -\\infty$ geht $f(x) \\to ', '$, при $x \\to -\\infty$ маємо $f(x) \\to '],
        ['Es entscheidet nur der Summand mit der höchsten Potenz: $', 'Вирішує лише доданок із найвищим степенем: $'],
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs funktionen/*)
        // book uk-4 mathe8-uk:
        // the helpers: "Betrag" (the curve y = |x| − 1) on its seg button
        [/(data-v="betrag">)Betrag(?=<)/g, '$1Модуль'],
        // the reason of "Liegende Parabel" as a rule: the header rule "Zu …" of js/buch-uk.js would change its start before the phrases run
        [/Zu \$x = 2\$ gehören \$y = 2\$ und \$y = -2\$\. Eine Funktion ordnet jedem \$x\$ aber genau ein \$y\$ zu\./g,
            () => 'Значенню $x = 2$ відповідають $y = 2$ і $y = -2$. А функція кожному $x$ ставить у відповідність рівно одне $y$.'],
        // book uk-5 mathe9-uk:
        // wurf: the sentence under the graph with the seconds in Cyrillic (the unit rule of geometrie may already have written м),
        // and the speed of the slider
        [/Höchster Punkt nach \$t_S = \\tfrac\{v_0\}\{g\} \\approx ([^$]*)\\,\\text\{s\}\$ in \$([^$]*)\\,\\text\{[mм]\}\$ Höhe\. Aufprall nach \$([^$]*)\\,\\text\{s\}\$\./,
            (m, t, h, tl) => 'Найвища точка через $t_S = \\tfrac{v_0}{g} \\approx ' + t + '\\,\\text{с}$ на висоті $' + h + '\\,\\text{м}$. Падіння на землю через $' + tl + '\\,\\text{с}$.'],
        [/(\d) m\/s(?![A-Za-z])/g, '$1 м/с'],
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // funktion: the hits of the vertical line (Ukrainian plural), the verdict (b with a class is parked for the pieces), D and W as D(f), E(f)
        [/\$ · Bei \$x = ([^$]*)\$ trifft die Senkrechte die Kurve <b>(gar nicht|genau einmal|(\d+)-mal)<\/b>((?:: \$y = [^$]*\$(?: und \$y = [^$]*\$)*)?)\./g,
            (m, x, w, n, ys) => '$ · При $x = ' + x + '$ вертикальна пряма ' + (w === 'gar nicht' ? '<b>не перетинає</b> криву' : w === 'genau einmal' ? 'перетинає криву <b>рівно один раз</b>' :
                'перетинає криву <b>' + n + ' ' + BuchUK.plural(n, 'раз', 'рази', 'разів') + '</b>') + ys.replace(/\$ und \$/g, '$ і $') + '.'],
        [/<b class="ug-yes">Richtig\.<\/b> /g, '<b class="ug-yes">Правильно.</b> '], [/<b class="ug-no">Nicht ganz\.<\/b> /g, '<b class="ug-no">Не зовсім.</b> '],
        [/Jede senkrechte Gerade trifft die Kurve höchstens einmal: eine Funktion\. <span class="b-res">\$D = ([^$]*)\$, \$W = ([^$]*)\$<\/span>/g,
            (m, d, w) => 'Кожна вертикальна пряма перетинає криву щонайбільше один раз: це функція. <span class="b-res">$D(f) = ' + d + '$, $E(f) = ' + w + '$</span>'],
        // lage: the point of intersection (the engine has already written S(1; 2)) and the angle between the lines
        [/\$, also <span class="b-res">(\$S\([^$]*\)\$)<\/span> · Schnittwinkel \$/g, (m, s) => '$, отже, <span class="b-res">' + s + '</span> · кут між прямими $'],
        // book uk-11 mathegy9-uk:
        // parameter: "Der Graph ist …" with impersonal forms (відображено, розтягнуто, зсунуто), so no gender agreement is needed
        [/(<p style="margin:0">)Der Graph ist (?=gespiegelt|in \$[xy]\$-Richtung|um \$|mit \$c = 0)/g, '$1Графік '],
        [/gespiegelt an der \$([xy])\$-Achse und mit \$([^$]+)\$ (gestreckt|gestaucht)/g,
            (m, ax, f, w) => 'відображено відносно осі $' + ax + '$ і ' + (w === 'gestreckt' ? 'розтягнуто' : 'стиснуто') + ' з коефіцієнтом $' + f + '$'],
        [/gespiegelt an der \$([xy])\$-Achse, in \$x\$-Richtung mit Faktor (\$[^$]+\$)/g,
            (m, ax, f) => 'відображено відносно осі $' + ax + '$ і змінено вздовж осі $x$ з коефіцієнтом ' + f],
        [/gespiegelt an der \$([xy])\$-Achse/g, (m, ax) => 'відображено відносно осі $' + ax + '$'],
        [/in \$([xy])\$-Richtung mit Faktor (\$[^$]+\$) (gestreckt|gestaucht)/g,
            (m, ax, f, w) => (w === 'gestreckt' ? 'розтягнуто' : 'стиснуто') + ' вздовж осі $' + ax + '$ з коефіцієнтом ' + f],
        [/um \$([^$]+)\$ nach (links|rechts|oben|unten) verschoben/g,
            (m, c, d) => 'зсунуто на $' + c + '$ ' + { links: 'ліворуч', rechts: 'праворуч', oben: 'угору', unten: 'униз' }[d]],
        // parabel: no zeros
        [/keine Nullstellen: Der Scheitel liegt (über|unter) der \$x\$-Achse und die Parabel ist nach (oben|unten) geöffnet\./g,
            (m, l, o) => 'нулів немає: вершина лежить ' + (l === 'über' ? 'вище' : 'нижче') + ' від осі $x$, а вітки параболи напрямлені ' + (o === 'oben' ? 'вгору' : 'вниз') + '.'],
        // extremwert: "Jetzt: A(6) = 6 · 28 = 168 m²" and the slider value "6 m" with Cyrillic units
        [/Jetzt: \$A\(([^$]*)\\,\\text\{(c?m)\}\^2\$/g, (m, t, u) => 'Зараз: $A(' + t + '\\,\\text{' + (u === 'cm' ? 'см' : 'м') + '}^2$'],
        [/(^|>)(\d+(?:,\d+)?) (c?m)(?=$|<)/g, (m, a, n, u) => a + n + ' ' + (u === 'cm' ? 'см' : 'м')],
        // wachstum: years, days and steps after a number with the Ukrainian plural (slider value, "Nach $16$ Tagen wäre alles verbraucht.", "Halbwertszeit: $8$ Tage.")
        [/\. Nach \$([^$]*)\$ (Jahre|Tage|Schritte)n wäre alles verbraucht\./g, (m, v, u) => '. Через $' + v + '$ ' +
            { Jahre: BuchUK.plural(v.replace(/[{}]/g, ''), 'рік', 'роки', 'років', 'року'), Tage: BuchUK.plural(v.replace(/[{}]/g, ''), 'день', 'дні', 'днів', 'дня'), Schritte: BuchUK.plural(v.replace(/[{}]/g, ''), 'крок', 'кроки', 'кроків', 'кроку') }[u] + ' усе було б вичерпано.'],
        [/(: \$([^$]*)\$ )(Jahre|Tage|Schritte)\./g, (m, a, v, u) => a +
            { Jahre: BuchUK.plural(v.replace(/[{}]/g, ''), 'рік', 'роки', 'років', 'року'), Tage: BuchUK.plural(v.replace(/[{}]/g, ''), 'день', 'дні', 'днів', 'дня'), Schritte: BuchUK.plural(v.replace(/[{}]/g, ''), 'крок', 'кроки', 'кроків', 'кроку') }[u] + '.'],
        [/(^|>)(\d+) (Jahre|Tage|Schritte)(?=$|<)/g, (m, a, v, u) => a + v + ' ' +
            { Jahre: BuchUK.plural(v.replace(/[{}]/g, ''), 'рік', 'роки', 'років'), Tage: BuchUK.plural(v.replace(/[{}]/g, ''), 'день', 'дні', 'днів'), Schritte: BuchUK.plural(v.replace(/[{}]/g, ''), 'крок', 'кроки', 'кроків') }[u]],
        // book uk-12 mathegy10-uk:
        // wachstum: the time unit of the presets (Jahre, Tage, Schritte) with the Ukrainian plural, in the slider and in both sentences;
        // the labels of the preset "Eigene Werte" in their coloured spans
        [/^(\d+) (Jahre|Tage|Schritte)$/, (m, n, u) => n + ' ' + BuchUK.plural(n, ...({ Jahre: ['рік', 'роки', 'років'], Tage: ['день', 'дні', 'днів'], Schritte: ['крок', 'кроки', 'кроків'] })[u])],
        [/\. Nach \$([^$]*)\$ (Jahre|Tage|Schritte)n wäre alles verbraucht\./g, (m, x, u) => '. Через $' + x + '$ ' +
            BuchUK.plural(x.replace('{,}', ','), ...({ Jahre: ['рік', 'роки', 'років', 'року'], Tage: ['день', 'дні', 'днів', 'дня'], Schritte: ['крок', 'кроки', 'кроків', 'кроку'] })[u]).replace(/[аеєиіїоуюя]$/, '$& в').replace(/[^в]$/, '$& у') + 'се було б вичерпано.'],
        [/, das sind ([+−])([\d,]+) % pro Schritt\. (Verdopplungszeit|Halbwertszeit): \$([^$]*)\$ (Jahre|Tage|Schritte)\./g, (m, s, p, w, x, u) => ', тобто ' + s + p + ' % за крок. ' +
            (w === 'Verdopplungszeit' ? 'Час подвоєння' : 'Період напіврозпаду') + ': $' + x + '$ ' +
            BuchUK.plural(x.replace('{,}', ','), ...({ Jahre: ['рік', 'роки', 'років', 'року'], Tage: ['день', 'дні', 'днів', 'дня'], Schritte: ['крок', 'кроки', 'кроків', 'кроку'] })[u]) + '.'],
        [/>linear:<\/span>/g, '>лінійна модель:</span>'], [/>exponentiell:<\/span>/g, '>показникова модель:</span>'],
        // tageslaenge: the date of the slider ("21. Jun" → «21 червня») and the sentence under the plot
        [/^(\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)$/, (m, d, mo) => d + ' ' + ({ Jan: 'січня', Feb: 'лютого', 'Mär': 'березня', Apr: 'квітня', Mai: 'травня',
            Jun: 'червня', Jul: 'липня', Aug: 'серпня', Sep: 'вересня', Okt: 'жовтня', Nov: 'листопада', Dez: 'грудня' })[mo]],
        [/\$ · am (\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez): <b>(\d+) h (\d+) min<\/b> Tageslicht/g, (m, d, mo, h, mi) => '$ · ' + d + ' ' + ({ Jan: 'січня',
            Feb: 'лютого', 'Mär': 'березня', Apr: 'квітня', Mai: 'травня', Jun: 'червня', Jul: 'липня', Aug: 'серпня', Sep: 'вересня', Okt: 'жовтня', Nov: 'листопада',
            Dez: 'грудня' })[mo] + ': <b>' + h + ' год ' + mi + ' хв</b> світлового дня'],
        // expgleichung: "Keine Lösung: $2^x$ ist immer positiv, kann also nie $-3$ werden."
        [/Keine Lösung: \$([^$]*)\^x\$ ist immer positiv, kann also nie \$([^$]*)\$ werden\./g, (m, a, b) => 'Розв’язків немає: $' + a + '^x$ завжди додатне, тому ніколи не дорівнює $' + b + '$.'],
        // graphquiz: the score "3 richtig" → «Правильно: 3»
        [/^(\d+) richtig$/, 'Правильно: $1'],
        // book uk-13 mathe11-uk:
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // ganzrational (lb1-4): "$x = 1$: doppelt → …" → "$x = 1$: кратність 2 → …"
        [/\$: (einfach|doppelt|dreifach|vierfach|fünffach|sechsfach|siebenfach|achtfach|neunfach) → /g,
            (m, w) => '$: кратність ' + (['einfach', 'doppelt', 'dreifach', 'vierfach', 'fünffach', 'sechsfach', 'siebenfach', 'achtfach', 'neunfach'].indexOf(w) + 1) + ' → '],
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
