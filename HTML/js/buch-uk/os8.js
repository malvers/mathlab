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
        'Holz': 'Дерево', 'Aluminium': 'Алюміній', 'Stahl': 'Сталь',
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
        // zylinderos8 (Kreiszylinder = циліндр, Hohlzylinder = порожнистий циліндр, Mantel = бічна поверхня; the letters A_G, A_M, A_Mi, O, u →
        // S_осн, S_біч, S_вн, S_повн, C as the chapter texts (uk-2), phrases below; the same words as gy5 / os6 for 'Körper', 'Schrägbild', 'Netz', 'Volumen', 'Größe')
        'Kreiszylinder': 'Циліндр', 'Hohlzylinder': 'Порожнистий циліндр', 'Körper': 'Тіло', 'Schrägbild': 'Об’ємний рисунок', 'Netz': 'Розгортка',
        'Material': 'Матеріал', 'Radius $r$': 'Радіус $r$', 'Innenradius $r_i$': 'Внутрішній радіус $r_i$', 'Höhe $h$': 'Висота $h$',
        'Mantel': 'Бічна поверхня', 'u = 2πr': 'C = 2πr', 'Größe': 'Величина', 'Formel und Wert': 'Формула і значення',
        'Grundfläche (Kreisring)': 'Основа (кільце)', 'Außenmantel': 'Зовнішня бічна поверхня', 'Innenmantel': 'Внутрішня бічна поверхня',
        'Grundfläche': 'Площа основи', 'Oberfläche': 'Площа поверхні', 'Volumen': 'Об’єм',
        'Der Mantel ist ein Rechteck: so breit wie der Umfang des Grundkreises, so hoch wie der Zylinder.':
            'Бічна поверхня — це прямокутник: його ширина дорівнює довжині кола основи, а висота — висоті циліндра.',
        'Im Schrägbild wird der Grundkreis zur flachen Ellipse. Verdeckte Linien sind gestrichelt.':
            'На об’ємному рисунку коло основи стає пласким еліпсом. Невидимі лінії — штрихові.',
        // zaehlenos8 (Zählprinzip = правило добутку, Anordnung = перестановка, Möglichkeit = варіант; the examples are uk0 words)
        'Anordnungen': 'Перестановки', 'Zählprinzip': 'Правило добутку', 'Art': 'Вид', 'Anzahl der Personen $n$': 'Кількість осіб $n$',
        '1. Ring: Möglichkeiten': '1-й диск: варіанти', '2. Ring: Möglichkeiten': '2-й диск: варіанти', '3. Ring: Möglichkeiten': '3-й диск: варіанти',
        'Vorspeise: Möglichkeiten': 'Закуска: варіанти', 'Hauptgericht: Möglichkeiten': 'Основна страва: варіанти', 'Nachtisch: Möglichkeiten': 'Десерт: варіанти',
        'T-Shirt: Möglichkeiten': 'Футболка: варіанти', 'Hose: Möglichkeiten': 'Штани: варіанти', 'Schuhe: Möglichkeiten': 'Взуття: варіанти',
        'Das sind zu viele, um sie alle aufzuschreiben. Bei 4 Personen sind es noch 24.': 'Їх забагато, щоб усі записати. Для 4 осіб їх ще 24.',
        // stromos8 (Abschlag = авансовий платіж, Nachzahlung = доплата, Guthaben = переплата, Grundpreis = абонентська плата, Arbeitspreis = ціна за кВт·год)
        'Verbrauch im Jahr': 'Споживання за рік', 'Arbeitspreis in ct/kWh': 'Ціна за кВт·год, центи', 'Grundpreis im Monat': 'Абонентська плата на місяць',
        'Abschlag im Monat': 'Авансовий платіж на місяць', 'Kosten': 'Витрати', 'gezahlt': 'сплачено',
        'Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge': 'Стовпці: річні витрати (спожита енергія й абонентська плата) і сплачені авансові платежі',
        'Arbeitspreis': 'Спожита енергія', 'Grundpreis': 'Абонентська плата', 'Jahreskosten': 'Річні витрати', 'Abschläge': 'Авансові платежі',
        'Kosten und Abschläge sind genau gleich.': 'Витрати й авансові платежі точно однакові.',
        // raumos8 (Verschnitt = відходи; 'Länge $b$' is the flaecheos8 word above)
        'Länge $a$': 'Довжина $a$', 'Breite $b$': 'Ширина $b$', 'Raumhöhe $h$': 'Висота кімнати $h$', 'Türen': 'Двері', 'Fenster': 'Вікна',
        'Verschnitt beim Boden': 'Відходи для підлоги',
        'Grundriss eines Zimmers und seine vier Wände nebeneinander, mit Türen und Fenstern': 'План кімнати і її чотири стіни поруч, із дверима й вікнами',
        'Bodenfläche': 'Площа підлоги', 'Wandfläche': 'Площа стін', 'Farbe (2 Anstriche)': 'Фарба (2 шари)', 'Material zusammen': 'Матеріали разом',
        'Luftraum des Zimmers': 'Об’єм повітря в кімнаті',
        // fahrrados8 (Kettenblatt = передня зірочка, Ritzel = задня зірочка, Übersetzung = передаточне число i, Trittfrequenz = частота обертання педалей,
        // Kurbelumdrehung = оберт педалей, Zoll = дюйм; u → C as the pages; 'Geschwindigkeit' as gy7)
        'Reifengröße': 'Розмір шини', 'Kettenblatt vorn (Zähne)': 'Передня зірочка (зубці)', 'Ritzel hinten (Zähne)': 'Задня зірочка (зубці)',
        'Trittfrequenz (pro Minute)': 'Частота обертання педалей (за хвилину)', 'Übersetzung': 'Передаточне число', 'Radumfang': 'Довжина кола колеса',
        'Weg pro Kurbelumdrehung': 'Шлях за оберт педалей', 'Geschwindigkeit': 'Швидкість', 'Kurbelumdrehungen pro km': 'Обертів педалей на км',
        'Vereinfacht ist hier der Raddurchmesser die Zollangabe mal $2{,}54\\,\\text{cm}$. Großes Kettenblatt und kleines Ritzel: schnell, aber schwer zu treten.':
            'Для спрощення тут діаметр колеса дорівнює розміру в дюймах, помноженому на $2{,}54\\,\\text{см}$. Велика передня зірочка й мала задня: швидко, але важко крутити педалі.',
        // reifenos8
        'Reifen': 'Шина', 'Reifenbreite': 'Ширина шини', 'Raddurchmesser': 'Діаметр колеса', 'in Zoll': 'у дюймах', 'Umdrehungen pro km': 'Обертів на км',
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
        // zylinderos8: the formulas of the table with the Ukrainian letters, the mass row
        ['$A_G = \\pi \\cdot (r^2 - r_i^2)$', '$S_\\text{осн} = \\pi \\cdot (r^2 - r_i^2)$'], ['$A_{M} = 2\\pi \\cdot r \\cdot h$', '$S_\\text{біч} = 2\\pi \\cdot r \\cdot h$'],
        ['$A_{Mi} = 2\\pi \\cdot r_i \\cdot h$', '$S_\\text{вн} = 2\\pi \\cdot r_i \\cdot h$'], ['$O = 2 A_G + A_M + A_{Mi}$', '$S_\\text{повн} = 2 S_\\text{осн} + S_\\text{біч} + S_\\text{вн}$'],
        ['$V = A_G \\cdot h$', '$V = S_\\text{осн} \\cdot h$'], ['$A_G = \\pi \\cdot r^2$', '$S_\\text{осн} = \\pi \\cdot r^2$'], ['$A_M = 2\\pi \\cdot r \\cdot h$', '$S_\\text{біч} = 2\\pi \\cdot r \\cdot h$'],
        ['$O = 2 A_G + A_M$', '$S_\\text{повн} = 2 S_\\text{осн} + S_\\text{біч}$'],
        ['Masse (Holz, $', 'Маса (деревина, $'], ['Masse (Aluminium, $', 'Маса (алюміній, $'], ['Masse (Stahl, $', 'Маса (сталь, $'],
        // zaehlenos8
        ['Die Wahrscheinlichkeit, dass eine zufällige Sitzordnung genau die alphabetische ist: $', 'Імовірність того, що випадкове розсадження буде саме за абеткою: $'],
        ['Vorspeise: ', 'Закуска: '], ['Hauptgericht: ', 'Основна страва: '], ['Nachtisch: ', 'Десерт: '], ['T-Shirt: ', 'Футболка: '], ['Hose: ', 'Штани: '], ['Schuhe: ', 'Взуття: '],
        ['Für jede Wahl im ersten Schritt gibt es alle Möglichkeiten des zweiten, für jede dieser Kombinationen alle des dritten: Die Anzahlen werden multipliziert.',
            'Для кожного вибору на першому кроці є всі варіанти другого, а для кожної такої комбінації — усі варіанти третього: кількості перемножують.'],
        [' Wer die Kombination rät, trifft beim ersten Versuch mit der Wahrscheinlichkeit $', ' Хто вгадує комбінацію, з першої спроби влучає з імовірністю $'],
        // stromos8 (the amounts are TeX money, 126{,}00 €)
        ['<b>Nachzahlung</b>: $', '<b>Доплата</b>: $'], ['$. Die Abschläge waren zu niedrig.', '$. Авансові платежі були замалими.'],
        ['<b>Guthaben</b>: $', '<b>Переплата</b>: $'], ['$ werden zurückgezahlt.', '$ повертають.'],
        [' Ein passender neuer Abschlag wäre etwa $', ' Відповідний новий авансовий платіж — приблизно $'], ['\\,\\text{€}$ im Monat.', '\\,\\text{€}$ на місяць.'],
        // fahrrados8: the circumference C
        ['$u = \\pi \\cdot ', '$C = \\pi \\cdot '], ['$i \\cdot u \\approx ', '$i \\cdot C \\approx '],
        // reifenos8
        ['Aufschrift auf dem Reifen: ', 'Напис на шині: '], [' (Breite in mm, dann Felgendurchmesser in mm)', ' (спочатку ширина в мм, потім діаметр обода в мм)'],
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
        // zylinderos8: the picture's label (before the unit rules below)
        [/(Hohlzylinder|Kreiszylinder) mit dem Radius ([\d,]+) (?:cm|см) und der Höhe ([\d,]+) (?:cm|см)/g,
            (m, k, r, h) => (k === 'Hohlzylinder' ? 'Порожнистий циліндр' : 'Циліндр') + ' з радіусом ' + r + ' см і висотою ' + h + ' см'],
        // the units of the os8 widgets in Cyrillic (notatsiia.md): "3,0 cm" on the sliders, "\text{cm}^2", "\text{kg}", "\tfrac{\text{g}}{\text{cm}^3}" (never before a digit: an SVG path "1 m5 5" must stay)
        [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß²³\d.,])/g, (m, d, u, p) => d + ' ' + ({ mm: 'мм', cm: 'см', dm: 'дм', km: 'км', m: 'м' })[u] + p],
        [/\\text\{( ?)(mm|cm|dm|km|m|kg|g)\}/g, (m, s, u) => '\\text{' + s + ({ mm: 'мм', cm: 'см', dm: 'дм', km: 'км', m: 'м', kg: 'кг', g: 'г' })[u] + '}'],
        // zaehlenos8: "3 Personen auf 3 Plätzen: …", the rings in the summary line, the number with its noun ("1000 комбінацій", "24 варіанти обіду")
        [/(\d+) Personen auf (\d+) Plätzen: Für den ersten Platz gibt es (\d+) Möglichkeiten, für den zweiten noch (\d+), und so weiter bis zum letzten Platz\./g,
            (m, a, b, c, d) => a + ' ' + BuchUK.plural(a, 'особа', 'особи', 'осіб') + ' на ' + b + ' ' + BuchUK.plural(b, 'місці', 'місцях', 'місцях') + ': для першого місця є ' + c + ' ' +
                BuchUK.plural(c, 'варіант', 'варіанти', 'варіантів') + ', для другого — ще ' + d + ' і так далі до останнього місця.'],
        [/([123])\. Ring: /g, '$1-й диск: '],
        [/ = ([^$]+)\$ (Kombinationen|Menüs|Outfits)/g, (m, x, w) => { const n = +x.replace(/[^\d]/g, ''); return ' = ' + x + '$ ' + ({
            Kombinationen: BuchUK.plural(n, 'комбінація', 'комбінації', 'комбінацій'), Menüs: BuchUK.plural(n, 'варіант обіду', 'варіанти обіду', 'варіантів обіду'),
            Outfits: BuchUK.plural(n, 'комплект', 'комплекти', 'комплектів') })[w]; }],
        // stromos8: the slider value "2.500 kWh"
        [/(\d) kWh(?![A-Za-z])/g, '$1 кВт·год'],
        // raumos8: the unrolled walls, the waste, the packs and tins, the note with the prices (the unit rule above may have written м already)
        [/Wände abgewickelt: ([\d,]+) [mм] lang, ([\d,]+) [mм] hoch/g, 'Розгорнуті стіни: довжина $1 м, висота $2 м'],
        [/(<td>)mit (\d+)[  ]?% Verschnitt(<\/td>)/g, '$1з $2 % на відходи$3'],
        [/ → (\d+) Pakete zu \$/g, (m, n) => ' → ' + n + ' ' + BuchUK.plural(n, 'упаковка', 'упаковки', 'упаковок') + ' по $'],
        [/\\,\\ell\$ → (\d+) Eimer zu 5 ℓ/g, (m, n) => '\\,\\text{л}$ → ' + n + ' ' + BuchUK.plural(n, 'відро', 'відра', 'відер') + ' по 5 л'],
        [/Annahmen: Laminat im Paket zu ([\d,]+) [mм]² für 21,90 €, Tür 1,8 [mм]², Fenster 1,56 [mм]², 1 ℓ Farbe reicht für 7 [mм]², Eimer zu 5 ℓ für 24,95 €\. Pakete und Eimer gibt es nur ganz: Es wird aufgerundet\./g,
            (m, p) => 'Припущення: ламінат в упаковках по ' + p + ' м² за 21,90 €, двері 1,8 м², вікно 1,56 м², 1 л фарби вистачає на 7 м², відро на 5 л — 24,95 €. Упаковки й відра продають лише цілими: округлюємо в більший бік.'],
        // fahrrados8: the chain drive and the labels in its picture, the TeX units h and min of the speed
        [/Kettenantrieb: Kettenblatt mit (\d+) Zähnen, Ritzel mit (\d+) Zähnen und das Hinterrad/g,
            (m, a, b) => 'Ланцюгова передача: передня зірочка з ' + a + ' ' + BuchUK.plural(a, 'зубцем', 'зубцями', 'зубцями') + ', задня — з ' + b + ' ' + BuchUK.plural(b, 'зубцем', 'зубцями', 'зубцями') + ' і заднє колесо'],
        [/>Kettenblatt (\d+)</g, '>Передня зірочка $1<'], [/>Ritzel (\d+)</g, '>Задня зірочка $1<'],
        [/\\text\{(h|min)\}/g, (m, u) => '\\text{' + ({ h: 'год', min: 'хв' })[u] + '}'],
        // reifenos8: the wheel in the picture (the unit rule above may have written мм already), the remark on the inch size (before the buttons below)
        [/Laufrad mit Felge (\d+) (?:mm|мм) und Reifen (\d+) (?:mm|мм) breit/g, 'Колесо з ободом $1 мм і шиною завширшки $2 мм'],
        [/Die Zollangabe ist eher ein Name: Ein „(\d+)-Zoll-Rad“ hat hier \$([^$]*)\$ Zoll\. Genauer ist die Millimeterangabe\./g,
            (m, z, v) => 'Розмір у дюймах — це радше назва: «' + z + '-дюймове колесо» тут має $' + v + '$ дюйма. Точніше — розмір у міліметрах.'],
        // fahrrados8, reifenos8: "28 Zoll" on the buttons (28 дюймів, 24 дюйми)
        [/(\d+) Zoll\b/g, (m, n) => n + ' ' + BuchUK.plural(n, 'дюйм', 'дюйми', 'дюймів')],
    ]
});
