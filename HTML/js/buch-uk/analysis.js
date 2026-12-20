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
        // book uk-21 mathegy12-uk:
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
        // book uk-21 mathegy12-uk:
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
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
