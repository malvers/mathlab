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
        // lgsgrafos8 ('Nächster Schritt' as gy7, gy8; 'Von vorn' as gy7: the same Ukrainian for a page without them)
        'Gleichungssystem': 'Система рівнянь', 'Nächster Schritt': 'Наступний крок', 'Von vorn': 'Спочатку',
        'Zwei Geraden eines Gleichungssystems im Koordinatensystem': 'Дві прямі системи рівнянь у системі координат',
        'Unendlich viele Lösungen.': 'Безліч розв’язків.',
        // tarifos8 (Tarif = тариф, Grundgebühr = фіксована плата; the tariffs keep the Latin A and B of the lines on the canvas; the units of the x axis)
        'Tarif A: Grundgebühr': 'Тариф A: фіксована плата', 'Tarif B: Grundgebühr': 'Тариф B: фіксована плата',
        'Tarif A: € pro Minute': 'Тариф A: € за хвилину', 'Tarif B: € pro Minute': 'Тариф B: € за хвилину',
        'Tarif A: € pro kWh': 'Тариф A: € за кВт·год', 'Tarif B: € pro kWh': 'Тариф B: € за кВт·год',
        'Tarif A: € pro km': 'Тариф A: € за км', 'Tarif B: € pro km': 'Тариф B: € за км',
        'Kosten der Tarife A und B in Abhängigkeit vom Verbrauch': 'Вартість тарифів A і B залежно від споживання',
        'min': 'хв', 'kWh': 'кВт·год', 'km': 'км',
        // lgsgrafos8, tarifos8, zaehlenos8: the seg labels
        'Beispiel': 'Приклад', 'Beispiel 1': 'Приклад 1', 'Beispiel 2': 'Приклад 2', 'Beispiel 3': 'Приклад 3', 'Beispiel 4': 'Приклад 4', 'Beispiel 5': 'Приклад 5',
        // rosetteos8 (Rosette = розетка, Blatt = пелюстка)
        'Hilfslinien ein/aus': 'Допоміжні лінії: увімк./вимк.', 'Zweiter Ring ein/aus': 'Друге кільце: увімк./вимк.', 'Anzahl der Blätter $n$': 'Кількість пелюсток $n$',
        'Bei 6 Blättern passt alles genau: Der Radius lässt sich sechsmal auf der Kreislinie abtragen. Jeder Bogen um einen der Punkte geht durch den Mittelpunkt und die beiden Nachbarpunkte. Die Blätter berühren sich gerade.':
            'При 6 пелюстках усе збігається точно: радіус можна відкласти по колу рівно шість разів. Кожна дуга навколо однієї з точок проходить через центр і дві сусідні точки. Пелюстки якраз торкаються одна одної.',
        // kreisflaecheos8 (u → C as the chapter text; the label of the picture as a word)
        'Anzahl der Stücke $n$': 'Кількість частин $n$', 'u : 2 = π · r': 'C : 2 = π · r',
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
        // lgsgrafos8 (after the point rule of js/buch-uk.js the point is (0; n) already)
        ['<b>Schritt 1:</b> Beide Gleichungen nach $y$ umstellen: $y = ', '<b>Крок 1:</b> з обох рівнянь вирази $y$: $y = '], ['$ und $y = ', '$ і $y = '],
        ['<b>Schritt 2:</b> Beide Geraden zeichnen: Start bei $(0; n)$, dann mit dem Steigungsdreieck weiter.',
            '<b>Крок 2:</b> побудуй обидві прямі: почни в точці $(0; n)$, далі — за трикутником нахилу.'],
        ['<b>Schritt 3:</b> Schnittpunkt ablesen: $S(', '<b>Крок 3:</b> знайди за рисунком точку перетину: $S('], ['$. Probe: $', '$. Перевірка: $'],
        ['<b>Schritt 3:</b> Beide Gleichungen beschreiben <b>dieselbe Gerade</b>. Jeder Punkt auf ihr erfüllt beide Gleichungen.',
            '<b>Крок 3:</b> обидва рівняння задають <b>одну й ту саму пряму</b>. Кожна точка на ній задовольняє обидва рівняння.'],
        ['<b>Schritt 3:</b> Gleiche Steigung, verschiedene y-Achsenabschnitte: Die Geraden sind <b>parallel</b> und schneiden sich nie.',
            '<b>Крок 3:</b> кутові коефіцієнти однакові, а точки перетину з віссю y різні: прямі <b>паралельні</b> й ніколи не перетинаються.'],
        ['Keine Lösung: $L = \\{\\,\\}$', 'Розв’язків немає.'],
        // tarifos8
        ['Tarif A: $y = ', 'Тариф A: $y = '], ['Tarif B: $y = ', 'тариф B: $y = '],
        ['($x$ in Minuten, $y$ in €)', '($x$ у хвилинах, $y$ у €)'], ['($x$ in kWh im Jahr, $y$ in €)', '($x$ у кВт·год на рік, $y$ у €)'],
        ['($x$ in Kilometer, $y$ in €)', '($x$ у кілометрах, $y$ у €)'],
        ['Beide Tarife kosten gleich viel pro Einheit, die Geraden sind parallel. ', 'Обидва тарифи коштують однаково за одиницю, прямі паралельні. '],
        ['Die Tarife sind gleich teuer.', 'Тарифи коштують однаково.'],
        ['Gleichsetzen: $', 'Прирівнюємо: $'], ['$ ergibt $x \\approx ', '$ дає $x \\approx '],
        // rosetteos8
        ['Jedes Blatt besteht aus zwei Kreisbögen mit dem Radius $r$ vom Mittelpunkt zu einem Punkt auf der Kreislinie. ', 'Кожна пелюстка складається з двох дуг радіуса $r$ від центра до точки на колі. '],
        ['Weil jedes Blatt $60^\\circ$ breit ist, bleiben bei weniger als 6 Blättern Lücken.', 'Оскільки кожна пелюстка має ширину $60^\\circ$, при менш ніж 6 пелюстках залишаються проміжки.'],
        ['Weil jedes Blatt $60^\\circ$ breit ist, überlappen sich die Blätter bei mehr als 6.', 'Оскільки кожна пелюстка має ширину $60^\\circ$, при більш ніж 6 пелюстках вони накладаються одна на одну.'],
        // kreisflaecheos8
        ['seine Länge ist der halbe Umfang $\\dfrac{u}{2} = \\pi \\cdot r$. Je mehr Stücke, desto genauer stimmt es:', 'а довжина — половині довжини кола: $\\dfrac{C}{2} = \\pi \\cdot r$. Що більше частин, то точніше це справджується:'],
        ['$A = r \\cdot \\pi \\cdot r = \\pi \\cdot r^2$', '$S = r \\cdot \\pi \\cdot r = \\pi \\cdot r^2$'],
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
        // lgsgrafos8: one solution as the answer (notatsiia.md), after the point rule: "$L = \{(2; 3)\}$" → "$(2; 3)$"
        [/(class="b-res">)Genau eine Lösung: \$L = \\\{\(([^$]*?)\)\\\}\$/g, '$1Один розв’язок: $$($2)$$'],
        // tarifos8: the money after the formula and the verdicts ("Bis etwa 100 min …" with the Cyrillic unit; the gy8 rule may have written хв already)
        [/\$\. Dann kosten beide etwa \$([^$]*)\$\./g, '$$. Тоді обидва коштують приблизно $$$1$$.'],
        [/Die Geraden schneiden sich nicht bei positivem Verbrauch: Tarif ([AB]) ist immer günstiger\./g, 'При додатному споживанні прямі не перетинаються: тариф $1 завжди дешевший.'],
        [/Tarif ([AB]) ist immer günstiger\./g, 'Тариф $1 завжди дешевший.'],
        [/Bis etwa ([\d.,\u202f\u00a0 ]+?) (min|хв|kWh|km) ist Tarif ([AB]) günstiger, darüber Tarif ([AB])\./g,
            (m, x, u, a, b) => 'Приблизно до ' + x + ' ' + ({ min: 'хв', 'хв': 'хв', kWh: 'кВт·год', km: 'км' })[u] + ' дешевший тариф ' + a + ', а понад це — тариф ' + b + '.'],
        // rosetteos8: the label of the picture and "Die Punkte teilen den Kreis in 5 gleiche Teile von je $72^\circ$. "
        [/Rosette mit (\d+) Blättern, mit dem Zirkel konstruiert/g, (m, n) => 'Розетка з ' + n + ' ' + BuchUK.plural(n, 'пелюсткою', 'пелюстками', 'пелюстками') + ', побудована циркулем'],
        [/Die Punkte teilen den Kreis in (\d+) gleiche Teile von je \$([^$]+)\$\. /g, (m, n, a) => 'Точки ділять коло на ' + n + ' ' + BuchUK.plural(n, 'рівну частину', 'рівні частини', 'рівних частин') + ' по $' + a + '$. '],
        // kreisflaecheos8: the label of the picture and the sentence with the number of pieces
        [/Ein Kreis in (\d+) Stücke geschnitten und die Stücke abwechselnd nebeneinandergelegt/g, (m, n) => 'Круг, розрізаний на ' + n + ' ' + BuchUK.plural(n, 'частину', 'частини', 'частин') + '; частини покладено поруч по черзі'],
        [/Die (\d+) Stücke bilden fast ein Rechteck\. Seine Höhe ist fast der Radius \$r\$ \(hier \$([^$]*)\\,\\%\$ von \$r\$\), /g,
            (m, n, p) => n + ' ' + BuchUK.plural(n, 'частина утворює', 'частини утворюють', 'частин утворюють') + ' майже прямокутник. Його висота майже дорівнює радіусу $r$ (тут $' + p + '\\,\\%$ від $r$), '],
    ]
});
