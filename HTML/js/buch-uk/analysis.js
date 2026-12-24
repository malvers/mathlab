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
        // graph labels (data-labels of the hero graphs lb2-2, lb2-5; gy7 / gy11lk have 'Tangente' too, but those modules are not loaded here)
        'Tangente': 'Дотична', 'Wendetangente': 'Дотична в точці перегину',
        // book uk-15 mathe13-uk:
        // gewinn (lb6): Kosten / Erlös / Gewinn = витрати / виручка / прибуток (the letters K, E, G stay), Stück = шт.
        'Verkaufspreis $p$ (€ pro Stück)': 'Ціна продажу $p$ (€ за виріб)', 'x in Stück': 'x, шт.', 'Kosten, Erlös und Gewinn': 'Витрати, виручка й прибуток',
        'Bei diesem Preis wird nie Gewinn gemacht.': 'За такої ціни прибутку немає за жодного обсягу.', 'Kein positives Gewinnmaximum.': 'Додатного максимального прибутку немає.',
        // book uk-16 mathe12lk-uk:
        // graph label (data-labels of the hero graph of lb2-7: the knick-free connecting piece between two roads)
        'Lückenschluss': 'Сполучна ділянка',
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // efunktion (lb2-1, lb4-2): modes, sliders, how often the interest is paid ('Was wird gezeigt?' and 'Verschiebung $c$' as vektoren.js
        // and os9.js write them - those modules are not loaded on these pages)
        'Welche Basis?': 'Яка основа?', 'a = e setzen': 'Покласти a = e', 'Zinseszins': 'Складні відсотки', 'Was wird gezeigt?': 'Що показати?',
        'Exponentialfunktionen und die Eulersche Zahl e': 'Показникові функції та число Ейлера e',
        'im Exponenten $b$': 'у показнику $b$', 'Verschiebung $c$': 'Зсув $c$', 'Verzinsung': 'Нарахування відсотків',
        'jährlich': 'щороку', 'halbjährlich': 'щопівроку', 'vierteljährlich': 'щокварталу', 'monatlich': 'щомісяця', 'wöchentlich': 'щотижня',
        'täglich': 'щодня', 'stündlich': 'щогодини', 'minütlich': 'щохвилини',
        // book uk-20 mathegy11-uk:
        // grenzwert (lb1-1): Grenzwert = границя, waagerechte / senkrechte Asymptote = горизонтальна / вертикальна асимптота,
        // Loch = виколота точка («дірка»), Annäherung = наближення
        'Annäherung, Schritt $k$': 'Наближення, крок $k$', 'Graph mit Annäherung an einen Grenzwert': 'Графік із наближенням до границі',
        'Annäherung:': 'Наближення:', 'Richtung': 'Напрям',
        // sekante, ableitungsgraph (lb1-2): Sekante = січна, Tangente = дотична, Steigung = кутовий коефіцієнт, f′ = «f штрих»
        'Abstand $h$ von $P$ zu $Q$': 'Відстань $h$ від $P$ до $Q$', 'Tangente zeigen': 'Показати дотичну', 'Tangente ausblenden': 'Сховати дотичну',
        'Sekante durch P und Q nähert sich der Tangente': 'Січна через P і Q наближається до дотичної',
        'Ganzen Graphen von f′ zeigen': 'Показати весь графік f′', 'Spur löschen': 'Стерти слід',
        'Oben: f mit Tangente. Ziehe den Punkt P. Unten: Jede Tangentensteigung wird zu einem Punkt des Graphen von f′.':
            'Угорі: f із дотичною. Тягни точку P. Унизу: кожен кутовий коефіцієнт дотичної стає точкою графіка f′.',
        'Graph von f mit Tangente': 'Графік f із дотичною', 'Graph der Ableitung f Strich': 'Графік похідної f штрих',
        // ableiten (lb1-3): ableiten = знайти похідну («Знайди похідну»), Potenzen = степені, Wurzeln = корені, Produkte = добутки
        'Potenzen': 'Степені', 'Summen': 'Суми', 'Wurzeln und Brüche': 'Корені й дроби', 'eˣ und sin x': 'eˣ і sin x', 'Produkte': 'Добутки',
        'Gemischt': 'Змішано', 'Aufgabenart': 'Тип вправи', 'z. B. 6x^2 - 2 oder cos x': 'напр. 6x^2 - 2 або cos x', 'Lösung': 'Розв’язання',
        'Neue Aufgabe': 'Нове завдання',
        // tangente (lb1-3): Normale = нормаль, Berührpunkt = точка дотику (the widget keeps m_t, m_n)
        'Tangente und Normale an einen Graphen': 'Дотична й нормаль до графіка',
        // kurve (lb1-4): Hochpunkt / Tiefpunkt / Wendepunkt / Sattelpunkt = точка максимуму / мінімуму / перегину / сідлова точка;
        // the letters H, T, W on the canvas stay (German initials, named once in lb1-4)
        '$a$ (vor $x^3$)': '$a$ (коефіцієнт при $x^3$)', '$b$ (vor $x^2$)': '$b$ (коефіцієнт при $x^2$)', '$c$ (vor $x$)': '$c$ (коефіцієнт при $x$)',
        'Zeige auch:': 'Показати також:', 'nur f': 'лише f', 'f′ und f″': 'f′ і f″', 'Ableitungen zeigen': 'Показати похідні',
        'Graph einer Funktion dritten Grades mit Extrem- und Wendepunkten': 'Графік функції третього степеня з точками екстремуму й перегину',
        'Intervall': 'Проміжок', 'konstant': 'стала', 'steigt ↗': 'зростає ↗', 'fällt ↘': 'спадає ↘',
        // bruchfunktion (lb1-4): Polstelle = полюс, (hebbare) Lücke = «дірка» (усувний розрив), Zählergrad = степінь чисельника
        'Lücke': 'Дірка', 'ohne Vorzeichenwechsel': 'Без зміни знака', 'schiefe Asymptote': 'Похила асимптота',
        'Beispiele:': 'Приклади:', 'Zähler:': 'Чисельник:', 'Nenner:': 'Знаменник:', 'Grad 0': 'Степінь 0', 'Grad 1': 'Степінь 1', 'Grad 2': 'Степінь 2',
        'Grad des Zählers': 'Степінь чисельника', 'Grad des Nenners': 'Степінь знаменника', 'Faktor $k$': 'Множник $k$',
        'Graph einer gebrochenrationalen Funktion mit Polstellen, Lücken und Asymptoten': 'Графік дробово-раціональної функції з полюсами, «дірками» й асимптотами',
        // steckbrief (lb1-5): Funktion aus Bedingungen = функція за умовами («Steckbrief»), Ansatz = «шукаємо у вигляді»
        'Parabel durch 3 Punkte': 'Парабола через 3 точки', 'Kubisch: Extrempunkt + 2 Punkte': 'Кубічна: точка екстремуму + 2 точки',
        'Kubisch: Wendepunkt mit Tangente + Punkt': 'Кубічна: точка перегину з дотичною + точка', 'Bedingungen': 'Умови',
        'Steigung im Wendepunkt $m$': 'Кутовий коефіцієнт у точці перегину $m$', 'Funktion aus Bedingungen': 'Функція за умовами',
        // optimieren (lb1-5): Zielfunktion = цільова функція, Nebenbedingung = додаткова умова; the surface of the tin is S (German O, by a rule),
        // the pen keeps the widget's A as in mathegy9-uk (funktionen: 'A in m²' = 'A, м²')
        'Schachtel': 'Коробка', 'Dose': 'Банка', 'Problem': 'Задача', 'Zielfunktion': 'Цільова функція', 'Lösung mit der Ableitung': 'Розв’язання за допомогою похідної',
        'x in cm': 'x, см', 'V in cm³': 'V, см³', 'r in cm': 'r, см', 'O in cm²': 'S, см²', 'x in m': 'x, м',
        'Karton mit ausgeschnittenen Ecken': 'Картон із вирізаними кутами', 'Zylindrische Dose': 'Циліндрична банка', 'Gehege an einer Mauer': 'Загін біля стіни',
        'Mauer': 'Стіна', '30 cm': '30 см', '20 cm': '20 см',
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
        // titelbild12 (start page; an SVG aria-label, so a phrase)
        ['Titelbild: Kurve mit Wendetangente und Ableitung, Binomialverteilung und ein Vektor im Raum',
            'Обкладинка: крива з дотичною в точці перегину та її похідна, біноміальний розподіл і вектор у просторі'],
        // book uk-15 mathe13-uk:
        // gewinn (lb6): Gewinnschwelle = поріг рентабельності, Gewinngrenze = межа прибутковості, Gewinnmaximum = максимальний прибуток
        ['Gewinnschwelle bei $x \\approx ', 'Поріг рентабельності при $x \\approx '], ['$, Gewinngrenze bei $x \\approx ', '$, межа прибутковості при $x \\approx '],
        ['Gewinn ab $x \\approx ', 'Прибуток починається від $x \\approx '], ['Gewinnmaximum: $G\'(x) = 0$ bei $x \\approx ', 'Максимальний прибуток: $G\'(x) = 0$ при $x \\approx '],
        ['$ Stück, $G \\approx ', '$ шт., $G \\approx '], ['$ Stück.', '$ шт.'],
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // efunktion (lb2-1, lb4-2): the result lines (the phrases run after the rules; "(0 \mid 1)" is "(0; 1)" by then)
        [' · Steigung in $(0; 1)$: $', ' · кутовий коефіцієнт дотичної в точці $(0; 1)$: $'],
        ["<b>Treffer:</b> Bei $a = \\mathrm{e} \\approx 2{,}71828$ ist die Steigung genau $1$ und $f'(x) = f(x)$: Die Graphen von $f$ und $f'$ liegen aufeinander.",
            "<b>Влучно!</b> При $a = \\mathrm{e} \\approx 2{,}71828$ кутовий коефіцієнт дорівнює рівно $1$ і $f'(x) = f(x)$: графіки $f$ і $f'$ збігаються."],
        ["Die Ableitung ist $f'(x) = ", "Похідна $f'(x) = "],
        [" \\cdot f(x)$, ein Vielfaches von $f$. Für welche Basis ist der Faktor genau $1$?", " \\cdot f(x)$ — це $f$, помножена на число. За якої основи цей множник дорівнює рівно $1$?"],
        [' · Mit $a = 0$ oder $b = 0$ ist $f$ konstant.', ' · Якщо $a = 0$ або $b = 0$, функція $f$ стала.'],
        ['Schnittpunkt mit der $y$-Achse: $', 'Точка перетину з віссю $y$: $'], [' · Nullstelle: ', ' · нуль: '],
        ['keine, denn $\\mathrm{e}^{bx} > 0$ ', 'немає, бо $\\mathrm{e}^{bx} > 0$ '],
        ['$: waagerechte Asymptote $y = ', '$: горизонтальна асимптота $y = '],
        ['Ein Euro, 100 % Zinsen im Jahr, ', 'Один євро, 100 % річних, '],
        // the frequency inside the sentence (a word only translates a whole label)
        ['jährlich verzinst: ', 'нарахування щороку: '], ['halbjährlich verzinst: ', 'нарахування щопівроку: '], ['vierteljährlich verzinst: ', 'нарахування щокварталу: '],
        ['monatlich verzinst: ', 'нарахування щомісяця: '], ['wöchentlich verzinst: ', 'нарахування щотижня: '], ['täglich verzinst: ', 'нарахування щодня: '],
        ['stündlich verzinst: ', 'нарахування щогодини: '], ['minütlich verzinst: ', 'нарахування щохвилини: '],
        ['Je öfter verzinst wird, desto näher kommt das Guthaben an $\\mathrm{e} = 2{,}718281\\ldots$ heran, aber nie darüber: $',
            'Що частіше нараховують відсотки, то ближче сума на рахунку до $\\mathrm{e} = 2{,}718281\\ldots$, але вона ніколи його не перевищує: $'],
        // titelbildfos12 (start page; an SVG aria-label, so a phrase)
        ['Titelbild: Exponentialkurve mit Hochpunkt, Wendetangente und Rechtecken darunter, eine Hyperbel mit Asymptoten und ein Parallelogramm im Raum mit seinem Vektorprodukt',
            'Обкладинка: показникова крива з точкою максимуму, дотичною в точці перегину й прямокутниками під нею, гіпербола з асимптотами та паралелограм у просторі з його векторним добутком'],
        // book uk-20 mathegy11-uk:
        // grenzwert (lb1-1)
        ['$x$ links', '$x$ зліва'], ['$x$ rechts', '$x$ справа'],
        ['links gegen $-\\infty$, rechts gegen $+\\infty$: kein Grenzwert, senkrechte Asymptote $x = 1$',
            'зліва прямує до $-\\infty$, справа — до $+\\infty$: границі немає, вертикальна асимптота $x = 1$'],
        ['wächst über alle Grenzen: $f(x) \\to \\infty$, kein Grenzwert', 'необмежено зростає: $f(x) \\to \\infty$, границі немає'],
        ['An der Stelle $x = 1$ ist $f$ nicht definiert, der Graph hat dort ein Loch. Der Grenzwert existiert trotzdem: Kürzen gibt $',
            'У точці $x = 1$ функція $f$ не визначена, графік має там виколоту точку («дірку»). Проте границя існує: після скорочення маємо $'],
        ['Bei $x = 0$ ist $f$ nicht definiert. Die Werte kommen trotzdem beliebig nah an 1 heran.', 'При $x = 0$ функція $f$ не визначена. Проте значення як завгодно близько підходять до 1.'],
        ['Der Graph pendelt um die $x$-Achse, die Ausschläge werden immer kleiner.', 'Графік коливається навколо осі $x$, і розмах коливань стає дедалі меншим.'],
        ['Waagerechte Asymptote: $y = ', 'Горизонтальна асимптота: $y = '],
        // sekante, ableitungsgraph (lb1-2)
        ['$ mit $h = ', '$ при $h = '], ['Sekantensteigung (Differenzenquotient): $', 'Кутовий коефіцієнт січної (різницеве відношення): $'],
        ['Tangentensteigung: $f', 'Кутовий коефіцієнт дотичної: $f'], ['· Für $h \\to 0$ wird aus der Sekante die Tangente.', '· При $h \\to 0$ січна стає дотичною.'],
        ['· Mach $h$ kleiner.', '· Зменш $h$.'], ['$ · Steigung in $P', '$ · кутовий коефіцієнт у точці $P'],
        // ableiten (lb1-3): the tips of the derivative tasks (module helpers TASKS, whole sentences; Potenz-/Faktor-/Summen-/Produktregel =
        // правило для степеня / сталого множника / суми / добутку)
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', 'Правило для степеня $(x^n)\' = n\\,x^{n-1}$ і правило сталого множника: множник лишається.'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', 'Правило суми: похідну кожного доданка знаходять окремо. Сталий доданок зникає.'],
        ['$\\sqrt{x} = x^{\\frac12}$, also $(\\sqrt{x})\' = \\tfrac12 x^{-\\frac12} = \\dfrac{1}{2\\sqrt{x}}$.', '$\\sqrt{x} = x^{\\frac12}$, отже, $(\\sqrt{x})\' = \\tfrac12 x^{-\\frac12} = \\dfrac{1}{2\\sqrt{x}}$.'],
        ['$\\tfrac{1}{x} = x^{-1}$, also $(x^{-1})\' = -x^{-2} = -\\dfrac{1}{x^2}$.', '$\\tfrac{1}{x} = x^{-1}$, отже, $(x^{-1})\' = -x^{-2} = -\\dfrac{1}{x^2}$.'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', 'Правило для степеня справджується й для раціональних показників: '],
        ['$\\tfrac{1}{x^2} = x^{-2}$, also $(x^{-2})\' = -2x^{-3}$.', '$\\tfrac{1}{x^2} = x^{-2}$, отже, $(x^{-2})\' = -2x^{-3}$.'],
        ['$(\\mathrm{e}^x)\' = \\mathrm{e}^x$ und $(\\sin x)\' = \\cos x$.', '$(\\mathrm{e}^x)\' = \\mathrm{e}^x$ і $(\\sin x)\' = \\cos x$.'],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', 'Правило суми; похідна $\\mathrm{e}^x$ дорівнює $\\mathrm{e}^x$.'],
        ['$(\\sin x)\' = \\cos x$, und $(c \\cdot x)\' = c$.', '$(\\sin x)\' = \\cos x$, а $(c \\cdot x)\' = c$.'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit ', 'Правило добутку $(u \\cdot v)\' = u\'v + uv\'$, де '], ['Produktregel mit $u = ', 'Правило добутку, де $u = '],
        // ableiten (lb1-3): the widget
        ['Leite ab: $f(x) = ', 'Знайди похідну: $f(x) = '], ['Das kann ich nicht lesen. Schreibe zum Beispiel ', 'Цього я не можу прочитати. Напиши, наприклад, '],
        ['<b>Richtig!</b>', '<b>Правильно!</b>'], ['Noch nicht. Tipp: ', 'Ще ні. Підказка: '],
        // tangente (lb1-3)
        ['$ · Berührpunkt $P', '$ · точка дотику $P'], ['Tangente: $', 'Дотична: $'],
        ['Normale (senkrecht zur Tangente, $m_n = -\\tfrac{1}{m_t}$): $', 'Нормаль (перпендикулярна до дотичної, $m_n = -\\tfrac{1}{m_t}$): $'],
        // kurve (lb1-4)
        ['Hochpunkt $H', 'Точка максимуму $H'], ['Tiefpunkt $T', 'Точка мінімуму $T'], ['keine Extrempunkte', 'точок екстремуму немає'],
        [' · Sattelpunkt bei $x = ', ' · сідлова точка при $x = '], ['Wendepunkt $W', 'Точка перегину $W'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$: там $f\'\'(x) = 0$, а кутовий коефіцієнт найменший.'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$: там $f\'\'(x) = 0$, а кутовий коефіцієнт найбільший.'],
        ['Für $a = 0$ ist $f$ eine Parabel (oder Gerade) ohne Wendepunkt.', 'При $a = 0$ функція $f$ — парабола (або пряма) без точки перегину.'],
        // bruchfunktion (lb1-4)
        ['Nullstelle des Zählers $z_', 'Нуль чисельника $z_'], ['Nullstelle des Nenners $p_', 'Нуль знаменника $p_'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist ', 'Після скорочення в знаменнику вже немає $x$: графік — '],
        ['eine waagerechte Gerade', 'горизонтальна пряма'], ['eine Gerade', 'пряма'],
        ['Zählergrad kleiner als Nennergrad: waagerechte Asymptote $y = 0$, die $x$-Achse.', 'Степінь чисельника менший за степінь знаменника: горизонтальна асимптота $y = 0$, тобто вісь $x$.'],
        ['Zählergrad gleich Nennergrad: waagerechte Asymptote $y = ', 'Степені чисельника й знаменника рівні: горизонтальна асимптота $y = '],
        ['$ (Quotient der Leitkoeffizienten).', '$ (частка старших коефіцієнтів).'],
        ['Zählergrad um 1 größer: Polynomdivision ergibt $f(x) = ', 'Степінь чисельника на 1 більший: ділення многочленів дає $f(x) = '],
        ['}$, schiefe Asymptote $y = ', '}$, похила асимптота $y = '], ['Kürzen: $f(x) = ', 'Після скорочення: $f(x) = '], ['$ für $x \\neq ', '$ при $x \\neq '],
        ['$ · hebbare Lücken', '$ · усувні розриви («дірки»)'], ['$ · hebbare Lücke', '$ · усувний розрив («дірка»)'],
        ['Nullstellen: ', 'Нулі: '], [' · Polstellen: ', ' · полюси: '],
        ['$ mit Vorzeichenwechsel', '$ зі зміною знака'], ['$ ohne Vorzeichenwechsel', '$ без зміни знака'], [' (senkrechte Asymptote)', ' (вертикальна асимптота)'],
        // steckbrief (lb1-5)
        ['Lösung: $f(x) = ', 'Розв’язок: $f(x) = '], ['Ansatz: $f(x) = ', 'Шукаємо у вигляді: $f(x) = '],
        ['Achtung: Bei $E$ ist $f\'\'(x) = 0$, das ist ein Sattelpunkt, kein Extrempunkt.', 'Увага: у точці $E$ маємо $f\'\'(x) = 0$, це сідлова точка, а не точка екстремуму.'],
        ['Probe: $f\'\'(', 'Перевірка: $f\'\'('], ['< 0$, also ein Hochpunkt.', '< 0$, отже, це точка максимуму.'], ['> 0$, also ein Tiefpunkt.', '> 0$, отже, це точка мінімуму.'],
        ['Mit diesen Bedingungen hat das Gleichungssystem keine eindeutige Lösung. Zwei Punkte mit gleichem $x$?',
            'За цих умов система рівнянь не має єдиного розв’язку. Дві точки з однаковим $x$?'],
        // optimieren (lb1-5): the three tasks and the sentences after the result (the result sentence itself is a rule)
        ['Aus einem Karton von 30 cm × 20 cm werden an den Ecken Quadrate mit der Seite $x$ ausgeschnitten und die Ränder hochgeklappt. Für welches $x$ wird das Volumen der offenen Schachtel am größten?',
            'Із картону розміром 30 см × 20 см на кутах вирізають квадрати зі стороною $x$ і загинають краї догори. За якого $x$ об’єм відкритої коробки найбільший?'],
        ['Eine zylindrische Dose soll 1 Liter fassen ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Für welchen Radius $r$ braucht man am wenigsten Blech?',
            'Циліндрична банка має вміщувати 1 літр ($V = \\pi r^2 h = 1000\\,\\text{см}^3$). За якого радіуса $r$ на неї піде найменше жерсті?'],
        ['Mit 60 m Zaun soll an einer Mauer ein rechteckiges Gehege abgesteckt werden. Die Mauer bildet eine Seite. Wie groß wird die Fläche höchstens?',
            '60 м паркану мають огородити біля стіни прямокутний загін. Стіна утворює одну сторону. Якою найбільшою може бути площа?'],
        [' Die zweite Lösung $x \\approx ', ' Другий корінь $x \\approx '], ['$ liegt außerhalb von $0 < x < 10$.', '$ лежить поза проміжком $0 < x < 10$.'],
        [' Dann ist $h = ', ' Тоді $h = '], ['\\,\\text{cm} = 2r$: Die beste Dose ist so hoch wie breit.', '\\,\\text{см} = 2r$: найкраща банка має однакові висоту й ширину.'],
        [' Die Seite parallel zur Mauer ist dann $60 - 2 \\cdot 15 = 30\\,\\text{m}$ lang.', ' Сторона, паралельна стіні, тоді має довжину $60 - 2 \\cdot 15 = 30\\,\\text{м}$.'],
        // book uk-21 mathegy12-uk:
        // titelbildgy12 (start page)
        ['Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor',
            'Обкладинка: площа під кривою з трапеціями, гістограма з червоною критичною областю, пряма, що перетинає площину, з кутом між ними та вектором нормалі'],
        // the task rules of ableiten and integrieren (module helpers, check.mjs analysis/*)
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', 'Правило для степеня $(x^n)\' = n\\,x^{n-1}$ і правило сталого множника: множник лишається.'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', 'Правило суми: похідну кожного доданка знаходять окремо. Сталий доданок зникає.'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', 'Правило для степеня справджується й для раціональних показників: '],
        ['$ und $(\\sin x)\' = \\cos x$.', '$ і $(\\sin x)\' = \\cos x$.'],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', 'Правило суми; похідна $\\mathrm{e}^x$ дорівнює $\\mathrm{e}^x$.'],
        ['$(\\sin x)\' = \\cos x$, und $(c \\cdot x)\' = c$.', '$(\\sin x)\' = \\cos x$, а $(c \\cdot x)\' = c$.'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit $u = ', 'Похідна добутку $(u \\cdot v)\' = u\'v + uv\'$, де $u = '],
        ['Produktregel mit $u = ', 'Правило добутку, де $u = '],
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
        ['Das kann ich nicht lesen. Schreibe zum Beispiel ', 'Цього я не можу прочитати. Напиши, наприклад, '],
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
        ['Hochpunkt $H', 'Точка максимуму $H'], ['Tiefpunkt $T', 'Точка мінімуму $T'], ['keine Extrempunkte', 'точок екстремуму немає'],
        [' · Sattelpunkt bei $x = ', ' · сідлова точка при $x = '], ['Wendepunkt $W', 'Точка перегину $W'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$: там $f\'\'(x) = 0$, а кутовий коефіцієнт найменший.'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$: там $f\'\'(x) = 0$, а кутовий коефіцієнт найбільший.'],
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
        // efunktion (lb2-1, lb4-2): "Für $x \to -\infty$ geht $f(x) \to 1$" → "При $x \to -\infty$ маємо $f(x) \to 1$" (both signs; the same
        // output as the funktionen phrase for +∞)
        [/Für (\$x \\to [-+]\\infty\$) geht (\$f\(x\) \\to )/g, 'При $1 маємо $2'],
        // efunktion: "… kann nicht $-0,5$ sein" → "… не може дорівнювати $-0,5$" (the beginning is a phrase)
        [/kann nicht (\$[^$]*\$) sein/g, 'не може дорівнювати $1'],
        // efunktion: "$f$ ist überall streng monoton steigend, weil $f'(x)$ immer positiv ist." in one piece
        [/\$f\$ ist überall streng monoton (steigend|fallend), weil \$f'\(x\)\$ immer (positiv|negativ) ist\./g,
            (m, a, b) => '$f$ строго ' + (a === 'steigend' ? 'зростає' : 'спадає') + ' на всій числовій прямій, бо $f\'(x)$ завжди ' + (b === 'positiv' ? 'додатна' : 'від’ємна') + '.'],
        // efunktion (zins): "525.600-mal $\tfrac{" → "525 600 разів по $\tfrac{" (Ukrainian plural, narrow no-break space for thousands)
        [/(\d{1,3}(?:\.\d{3})*)-mal \$\\tfrac\{/g, (m, n) => n.replace(/\./g, '\u202F') + ' ' + BuchUK.plural(+n.replace(/\./g, ''), 'раз', 'рази', 'разів') + ' по $\\tfrac{'],
        // book uk-20 mathegy11-uk:
        // grenzwert (lb1-1): "$f(x) = …$ für $x \to 1$" → "$f(x) = …$ при $x \to 1$"
        [/(<p style="margin:0 0 8px">)(\$[^$]*\$) für (\$[^$]*\$)(<\/p>)/g, '$1$2 при $3$4'],
        // ableiten (lb1-3): "· 3 von 5 gelöst" → "· розв’язано 3 з 5"
        [/ · (\d+) von (\d+) gelöst/g, (m, a, b) => ' · розв’язано ' + a + ' з ' + b],
        // bruchfunktion (lb1-4): the preset button "Polstelle" is «Полюс» here, because GY 11 tells poles, jumps and holes apart
        // (funktionen.js has the word «Точка розриву» of grades 9–10). The whole labels are replaced before the rules and parked as
        // \u0003n\u0004, so the rule swaps the parked label right after data-p="pol" (harmless if the engine changes: then «Точка розриву»)
        [/(data-p="pol">)(?:Polstelle|\u0003\d+\u0004)(?=<)/g, '$1Полюс'],
        // bruchfunktion (lb1-4): "… mit einem Loch.", "Nullstellen: keine", "Polstellen: keine" (the rules run before the phrases)
        [/ mit (Löchern|einem Loch)\./g, (m, w) => w === 'Löchern' ? ' з виколотими точками.' : ' з виколотою точкою.'],
        [/Nullstellen: keine(?![a-zäöüß])/g, 'Нулі: немає'], [/Polstellen: keine(?![a-zäöüß])/g, 'полюси: немає'],
        // optimieren (lb1-5): the surface of the tin (German O) is S, the pen keeps A; units in Cyrillic; only the
        // sentences of this widget (the formulas with their own numbers, "Bei $x = …$:", "… ergibt … mit … (Maximum).")
        [/\$O(\(r\) = 2\\pi r\^2|'\(r\) = 4\\pi r)/g, '$S$1'],
        [/>Bei \$([a-z]) = ([^$]*)\\,\\text\{(cm|m)\}\$: \$([VOA]) \\approx /g,
            (m, v, x, u, q) => '>При $' + v + ' = ' + x + '\\,\\text{' + (u === 'cm' ? 'см' : 'м') + '}$: $' + (q === 'O' ? 'S' : q) + ' \\approx '],
        [/(<p style="margin:8px 0 0">\$[^$]*\$) ergibt \$([a-z]) \\approx ([^$]*)\\,\\text\{(cm|m)\}\$ mit \$([VOA]) \\approx ([^$]*)\$ \((Maximum|Minimum)\)\./g,
            (m, a, v, x, u, q, y, k) => a + ' дає $' + v + ' \\approx ' + x + '\\,\\text{' + (u === 'cm' ? 'см' : 'м') + '}$, при цьому $' + (q === 'O' ? 'S' : q) + ' \\approx ' + y +
                '$ (' + (k === 'Maximum' ? 'максимум' : 'мінімум') + ').'],
        // the value of the slider ("2,5 cm") and the labels of the sketch ("r = 3 cm, h = 35,37 cm", "44 m", "x = 8 m")
        [/^(\d+(?:,\d+)?) (cm|m)$/, (m, n, u) => n + ' ' + (u === 'cm' ? 'см' : 'м')],
        [/>r = (\d+(?:,\d+)?) cm, h = (\d+(?:,\d+)?) cm</g, '>r = $1 см, h = $2 см<'], [/>(x = )?(\d+(?:,\d+)?) m</g, '>$1$2 м<'],
        // book uk-21 mathegy12-uk:
        // integrieren: "3 von 4 gelöst"
        [/ · (\d+) von (\d+) gelöst</g, ' · $1 з $2 розв’язано<'],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
