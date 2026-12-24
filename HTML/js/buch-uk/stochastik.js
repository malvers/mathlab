/* js/buch-uk/stochastik.js — Ukrainian for the widgets of js/buch-stochastik.js.
 * Loaded by the Ukrainian editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/stochastik.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('stochastik', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // book uk-4 mathe8-uk:
        // the stochastik helpers outside every widget (treeSVG, the event sets of VOPS / VPRE; check.mjs stochastik/*)
        'Baumdiagramm': 'Дерево ймовірностей',
        // baum (Urne = урна, Zug = вибір, mit / ohne Zurücklegen = з поверненням / без повернення; 'Rot' as gy6, the engine's 'Blau' is 'Синя';
        // the tree letters R/B → Ч/С are rules below)
        'Rot': 'Червона', 'eine rote Kugel weniger': 'на одну червону кульку менше', 'eine rote Kugel mehr': 'на одну червону кульку більше',
        'eine blaue Kugel weniger': 'на одну синю кульку менше', 'eine blaue Kugel mehr': 'на одну синю кульку більше',
        'Anzahl der Züge': 'Кількість виборів', '2 Züge': '2 вибори', '3 Züge': '3 вибори', 'Ziehen': 'Вибір',
        'ohne Zurücklegen': 'без повернення', 'mit Zurücklegen': 'з поверненням', 'Urne:': 'Урна:',
        'Ereignis wählen:': 'Вибери подію:', 'Ereignis': 'Подія', 'Baumdiagramm der Urne': 'Дерево ймовірностей для урни', 'unmöglich': 'неможливо',
        'beide Rot': 'обидві червоні', 'alle Rot': 'усі червоні', 'genau einmal Rot': 'рівно одна червона', 'mindestens einmal Rot': 'щонайменше одна червона',
        'keinmal Rot': 'жодної червоної', 'beide gleich': 'обидві однакові', 'alle gleich': 'усі однакові', 'leeren': 'очистити',
        // simulation (Wappen = герб, the coin letters W/Z → Г/Ч; "Würfel" is a rule on its seg button: in gy7 the word is the cube)
        'Münze': 'Монета', 'Zwei Würfel': 'Два кубики', 'Urne': 'Урна', 'Wappen': 'герб', 'Sechs': 'шістка', 'Augensumme 7': 'сума очок 7',
        'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'обидві червоні (3 червоні, 2 сині, без повернення)',
        'mindestens eine Sechs in vier Würfen': 'щонайменше одна шістка за чотири кидки', 'Zufallsversuch': 'Випадковий експеримент', 'Durchführen:': 'Провести:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'Відносна частота залежно від кількості спроб',
        'VERSUCHE n': 'СПРОБИ n', 'TREFFER': 'УСПІХИ', 'REL. HÄUFIGKEIT': 'ВІДН. ЧАСТОТА', 'WAHRSCHEINLICHKEIT': 'ЙМОВІРНІСТЬ', 'De Méré': 'Де Мере',
        // book uk-6 mathe10-uk:
        // histo-hero (lb3)
        'Histogramm einer Wahrscheinlichkeitsverteilung': 'Гістограма розподілу ймовірностей', 'Histogramm einer Binomialverteilung': 'Гістограма біноміального розподілу',
        // book uk-10 mathegy8-uk:
        // venn (Vereinigung = об’єднання, Durchschnitt = переріз, unvereinbar = несумісні; the events of VOPS / VPRE are uk-4 phrases)
        'Vorlage': 'Шаблон', 'Ereignis bearbeiten': 'Яку подію змінювати', '$A$ bearbeiten': 'Змінювати $A$', '$B$ bearbeiten': 'Змінювати $B$',
        'Verknüpfung': 'Дія', 'Verknüpfung:': 'Дія:', 'unvereinbar': 'несумісні',
        // urne (Urne = урна, Zug = вибір as uk-4; Variation / Permutation / Kombination = розміщення / перестановка / комбінація; the examples are rules)
        'Kugeln $n$': 'Кульки $n$', 'Ziehungen $k$': 'Вибори $k$', 'n kleiner': 'зменшити n', 'n größer': 'збільшити n', 'k kleiner': 'зменшити k',
        'k größer': 'збільшити k', 'mit Reihenfolge': 'з урахуванням порядку', 'ohne Reihenfolge': 'без урахування порядку', 'Reihenfolge': 'Порядок',
        'Zurücklegen': 'Повернення', 'Einmal ziehen': 'Витягнути один раз', 'URNE': 'УРНА',
        // ziegen (Ziegenproblem = задача про кіз, Moderator = ведучий; no gendered past for «ти»: «Вибір змінено»; the doors with numbers are rules)
        'Neues Spiel': 'Нова гра', 'Strategie': 'Стратегія', 'Spiele': 'Ігри', 'Autos': 'Автомобілі', 'Gewinnquote': 'Частка виграшів',
        'du: bleiben': 'ти: залишаєшся', 'du: wechseln': 'ти: змінюєш', 'Rechner: bleiben': 'комп’ютер: залишається', 'Rechner: wechseln': 'комп’ютер: змінює',
        '1000 Spiele vom Rechner spielen lassen': 'Нехай комп’ютер зіграє 1000 ігор',
        // book uk-12 mathegy10-uk:
        // bernoulli-baum (lb2-1): Treffer = успіх, Niete = невдача; the tree letters T/N → У/Н (rule below), \binom → C_n^k (notatsiia.md)
        'Stufen $n$:': 'Етапи $n$:', 'Anzahl der Stufen': 'Кількість етапів', 'Trefferwahrscheinlichkeit $p$': 'Ймовірність успіху $p$',
        'Genau $k$ Treffer:': 'Рівно $k$ успіхів:', 'Anzahl der Treffer': 'Кількість успіхів',
        // zufallsgroesse (lb2-2): Erwartungswert = математичне сподівання M(X), Varianz V(X) → D(X) as uk-6; 'Würfel' is a rule on its seg button
        'Drei Münzen': 'Три монети', 'Einsatz': 'Ставка', 'Spielen:': 'Зіграти:', 'SPIELE n': 'ІГРИ n', 'MITTELWERT': 'СЕРЕДНЄ', 'ERWARTUNGSWERT': 'М. СПОДІВАННЯ',
        'LETZTE': 'ОСТАННІ',
        // book uk-13 mathe11-uk:
        // schnelltest (Sensitivität = чутливість, Spezifität = специфічність)
        'Anteil der Erkrankten': 'Частка хворих', 'Test erkennt Kranke (Sensitivität)': 'Тест розпізнає хворих (чутливість)',
        'Test erkennt Gesunde (Spezifität)': 'Тест розпізнає здорових (специфічність)', 'Anzahlen (von 10 000)': 'Кількості (із 10\u202f000)',
        'positiv $T^+$': 'позитивний $T^+$', 'negativ $T^-$': 'негативний $T^-$', 'krank $K$': 'хворі $K$', 'gesund $\\overline{K}$': 'здорові $\\overline{K}$',
        'krank': 'хворі', 'gesund': 'здорові',
        // book uk-14 mathe12-uk:
        // schnelltest (lb1-1): Sensitivität / Spezifität = чутливість / специфічність; the letters K (krank) and G (gesund) of the tree stay
        'Anteil der Erkrankten': 'Частка хворих', 'Test erkennt Kranke (Sensitivität)': 'Тест виявляє хворих (чутливість)',
        'Test erkennt Gesunde (Spezifität)': 'Тест розпізнає здорових (специфічність)', 'Anzahlen (von 10 000)': 'Кількості (з 10 000)',
        'positiv $T^+$': 'позитивний $T^+$', 'negativ $T^-$': 'негативний $T^-$', 'krank $K$': 'хворі $K$', 'gesund $\\overline{K}$': 'здорові $\\overline{K}$',
        'krank': 'хворі', 'gesund': 'здорові',
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // unabhaengig, vierfeld-trainer (lb4-1): stochastisch unabhängig = незалежні, unvereinbar = несумісні, Vierfeldertafel = таблиця 2 × 2
        'Unabhängig machen': 'Зробити незалежними', 'Unvereinbar machen': 'Зробити несумісними',
        'Anzahlen': 'Кількості', 'Wahrscheinlichkeiten': 'Ймовірності', 'Neue Tafel': 'Нова таблиця', 'Darstellung': 'Подання',
        'A und B': 'A і B', 'A und nicht B': 'A і не B', 'nicht A und B': 'не A і B', 'nicht A und nicht B': 'не A і не B',
        'A gesamt': 'A разом', 'nicht A gesamt': 'не A разом', 'B gesamt': 'B разом', 'nicht B gesamt': 'не B разом', 'gesamt': 'Разом',
        // binomial, pascal (lb4-2): Bernoulli-Kette = схема Бернуллі, Trefferwahrscheinlichkeit = імовірність успіху, Pascalsches Dreieck = трикутник Паскаля;
        // \binom → C_n^k in the result lines of these two widgets (rules below, notatsiia.md)
        'Anzahl der Versuche $n$': 'Кількість випробувань $n$', 'Trefferwahrscheinlichkeit $p$': 'Імовірність успіху $p$', 'Was wird berechnet?': 'Що обчислюємо?',
        'Histogramm der Binomialverteilung': 'Гістограма біноміального розподілу', '$n$ (Zeile)': '$n$ (рядок)', '$k$ (Stelle)': '$k$ (місце)',
        // zufallsgroesse (lb4-2): the words uk-6 / uk-12 have in spiele.js (not loaded here), with the same Ukrainian; "Chuck-a-luck" stays a name
        'Augensumme': 'Сума очок', 'Glücksrad': 'Колесо фортуни', 'Zufallsgröße': 'Випадкова величина',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'Розподіл імовірностей у вигляді стовпчастої діаграми',
        // book uk-21 mathegy12-uk:
        // stichprobe, signifikanztest, binomial (lb6): Grundgesamtheit = генеральна сукупність, Stichprobe = вибірка, Nullhypothese = нульова гіпотеза,
        // Ablehnungsbereich = критична область, Signifikanzniveau = рівень значущості, Fehler 2. Art = помилка другого роду, Treffer = успіх
        'Anteil in der Grundgesamtheit $p$': 'Частка в генеральній сукупності $p$', 'Stichprobenumfang $n$': 'Обсяг вибірки $n$', 'Stichproben ziehen:': 'Узяти вибірки:',
        'Verteilung der relativen Häufigkeiten vieler Stichproben': 'Розподіл відносних частот багатьох вибірок', 'Noch keine Stichprobe gezogen.': 'Ще не взято жодної вибірки.',
        'Nullhypothese $p_0$': 'Нульова гіпотеза $p_0$', 'Test:': 'Критерій:', 'linksseitig': 'лівобічний', 'rechtsseitig': 'правобічний', 'zweiseitig': 'двобічний',
        'Art des Tests': 'Вид критерію', 'Signifikanzniveau $\\alpha$:': 'Рівень значущості $\\alpha$:', 'Signifikanzniveau': 'Рівень значущості',
        'Beobachtete Trefferzahl $k$': 'Спостережена кількість успіхів $k$',
        'Binomialverteilung unter der Nullhypothese mit Ablehnungsbereich': 'Біноміальний розподіл за нульової гіпотези з критичною областю',
        'Anzahl der Versuche $n$': 'Кількість випробувань $n$', 'Was wird berechnet?': 'Що обчислюємо?', 'Histogramm der Binomialverteilung': 'Гістограма біноміального розподілу',
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // book uk-4 mathe8-uk:
        // the helpers: the events of VOPS / VPRE
        ['$A$ oder $B$ (oder beide)', '$A$ або $B$ (або обидві)'], ['$A$ und $B$', '$A$ і $B$'], ['weder $A$ noch $B$', 'ні $A$, ні $B$'],
        ['nicht $A$ und nicht $B$', 'не $A$ і не $B$'], ['nicht $A$ oder nicht $B$', 'не $A$ або не $B$'], ['nicht beide', 'не обидві'], ['nicht $A$', 'не $A$'],
        ['gerade · Vielfaches von 3', 'парне · кратне 3'], ['Primzahl · größer als 6', 'просте · більше за 6'],
        // baum, simulation
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'Натисни на кінці шляхів (праворуч у дереві) або вибери подію вгорі. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'Підручник покаже тобі обчислення за правилами для гілок.'],
        ['<b>1. Pfadregel</b> (multiplizieren entlang des Pfades):', '<b>1-ше правило</b> (множимо вздовж шляху):'],
        ['<b>2. Pfadregel</b> (Pfade addieren):', '<b>2-ге правило</b> (додаємо шляхи):'],
        ['Ereignis: <b>', 'Подія: <b>'], ['Zuletzt: ', 'Останні: '], ['Noch kein Versuch – starte mit +1 oder +10.', 'Ще жодної спроби — почни з +1 або +10.'],
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // venn (the aria label of an SVG only matches as a phrase)
        ['Ein Glücksrad hat 12 gleich große Felder: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Wähle eine Vorlage oder stell $A$ und $B$ selbst zusammen: Ereignis wählen, dann Zahlen antippen.',
            'Колесо фортуни має 12 однакових секторів: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Вибери шаблон або склади $A$ і $B$ самостійно: вибери подію, а потім натискай на числа.'],
        ['Mengendiagramm der Ereignisse A und B', 'Діаграма Венна для подій A і B'], ['Additionssatz: $P(A \\cup B)', 'Теорема додавання: $P(A \\cup B)'],
        [' · $A$ und $B$ sind <b>unvereinbar</b> ($A \\cap B = \\emptyset$), es wird nichts doppelt gezählt.', ' · $A$ і $B$ <b>несумісні</b> ($A \\cap B = \\emptyset$), нічого не пораховано двічі.'],
        ['Gegenereignis: $P(\\overline{A})', 'Протилежна подія: $P(\\overline{A})'],
        ['Die Zahlen, die in beiden Ereignissen liegen.', 'Числа, які належать до обох подій.'],
        ['$A \\cap B = \\emptyset$: Die Ereignisse sind <b>unvereinbar</b>, sie können nicht zusammen eintreten.', '$A \\cap B = \\emptyset$: події <b>несумісні</b>, вони не можуть відбутися разом.'],
        ['Regel von de Morgan: $', 'Закон де Моргана: $'], ['$. Wähle die andere Seite und vergleiche: Es ist dieselbe Menge.', '$. Вибери другу частину й порівняй: це та сама множина.'],
        // urne
        ['Variation mit Wiederholung', 'Розміщення з повтореннями'], ['Permutation (alle Kugeln, mit Reihenfolge)', 'Перестановка (усі кульки, з урахуванням порядку)'],
        ['Variation ohne Wiederholung', 'Розміщення без повторень'], ['Kombination ohne Wiederholung', 'Комбінація без повторень'],
        ['Kombination mit Wiederholung', 'Комбінація з повтореннями'], ['</b> · Beispiel: ', '</b> · приклад: '],
        ['Gezogen: <b>', 'Витягнуто: <b>'], ['Ergebnisse als Tupel $(\\ldots)$: Die Reihenfolge zählt.', 'Результати як упорядковані набори $(\\ldots)$: порядок важливий.'],
        ['Ergebnisse als Mengen $\\{\\ldots\\}$: Die Reihenfolge zählt nicht.', 'Результати як множини $\\{\\ldots\\}$: порядок не важливий.'],
        [' Genau dafür gibt es die Formel.', ' Саме для цього й існує формула.'],
        // baum-hero (an aria label: only as a phrase)
        ['Baumdiagramm: zwei Kugeln ohne Zurücklegen', 'Дерево ймовірностей: дві кульки без повернення'],
        // ziegen
        ['Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.', 'За одними дверима стоїть автомобіль, за двома іншими — по козі. Вибери двері.'],
        ['Gewonnen – das Auto! ', 'Виграш — автомобіль! '], ['Leider eine Ziege. ', 'На жаль, коза. '], ['Du hast gewechselt.', 'Вибір змінено.'], ['Du bist geblieben.', 'Вибір не змінено.'],
        // book uk-12 mathegy10-uk:
        // bernoulli-baum: the aria-label of the tree (an SVG attribute: a phrase, uk-8)
        ['Baumdiagramm einer Bernoulli-Kette', 'Дерево ймовірностей схеми Бернуллі'],
        // zufallsgroesse: the help line "$X$ = …" with the games' rules, the result lines
        ['$X$ = Augenzahl.', '$X$ — число очок.'], ['$X$ = Anzahl Wappen.', '$X$ — кількість гербів.'], ['$X$ = Augensumme zweier Würfel.', '$X$ — сума очок двох кубиків.'],
        ['$X$ = Gewinn = Auszahlung − Einsatz.', '$X$ — виграш = виплата − ставка.'], ['$X$ = Gewinn bei 1 € Einsatz.', '$X$ — виграш при ставці 1 €.'],
        [' Auszahlungen 0 €, 1 €, 2 €, 10 € mit den Wahrscheinlichkeiten $\\tfrac12$, $\\tfrac14$, $\\tfrac18$, $\\tfrac18$.', ' Виплати 0 €, 1 €, 2 €, 10 € з імовірностями $\\tfrac12$, $\\tfrac14$, $\\tfrac18$, $\\tfrac18$.'],
        [' Du setzt 1 € auf eine Zahl, dann werden drei Würfel geworfen. Für jeden Würfel mit deiner Zahl bekommst du 1 € Gewinn, sonst ist der Einsatz weg.',
            ' Ти ставиш 1 € на одне число, потім кидають три кубики. За кожен кубик із твоїм числом ти отримуєш 1 € виграшу, інакше ставка пропадає.'],
        ['Erwartungswert: $', 'Математичне сподівання: $'], ['Varianz: $V(X) = \\sum', 'Дисперсія: $D(X) = \\sum'],
        ['$ · Standardabweichung: $\\sigma = \\sqrt{V(X)} \\approx ', '$ · середнє квадратичне відхилення: $\\sigma = \\sqrt{D(X)} \\approx '],
        // book uk-13 mathe11-uk:
        // schnelltest (K = хворі, from krank, and G stay the widget's letters; the aria-label of the tree only matches as a phrase)
        ['Baumdiagramm: krank oder gesund, dann Testergebnis', 'Дерево ймовірностей: хворий чи здоровий, потім результат тесту'],
        ['Anteil der Kranken unter den positiv Getesteten: ', 'Частка хворих серед тих, у кого тест позитивний: '],
        // book uk-14 mathe12-uk:
        // schnelltest (lb1-1): the aria label of the tree (an SVG attribute: a phrase) and the result line
        ['Baumdiagramm: krank oder gesund, dann Testergebnis', 'Дерево ймовірностей: хворий чи здоровий, потім результат тесту'],
        ['Anteil der Kranken unter den positiv Getesteten: ', 'Частка хворих серед тих, у кого тест позитивний: '],
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // unabhaengig (lb4-1): the aria label of the square (an SVG attribute: a phrase, uk-8)
        ['Einheitsquadrat: Anteil von A in B und in nicht B', 'Одиничний квадрат: частка A в B і в не-B'], ['$ und $P(A \\cap B) = ', '$ і $P(A \\cap B) = '],
        ['<b>Unabhängig:</b> Ob $B$ eintritt oder nicht, der Anteil von $A$ bleibt gleich. Im Quadrat liegt die Grenze in beiden Spalten auf gleicher Höhe.',
            '<b>Незалежні:</b> настає $B$ чи ні, частка $A$ лишається тією самою. У квадраті межа в обох стовпцях на однаковій висоті.'],
        ['<b>Unvereinbar</b> ($A \\cap B = \\emptyset$) und damit <b>abhängig</b>: Wenn $B$ eintritt, kann $A$ nicht mehr eintreten.',
            '<b>Несумісні</b> ($A \\cap B = \\emptyset$), а отже, <b>залежні</b>: якщо настає $B$, то $A$ вже не може настати.'],
        ['<b>Abhängig:</b> $B$ verändert die Wahrscheinlichkeit von $A$ nach oben.', '<b>Залежні:</b> $B$ збільшує ймовірність $A$.'],
        ['<b>Abhängig:</b> $B$ verändert die Wahrscheinlichkeit von $A$ nach unten.', '<b>Залежні:</b> $B$ зменшує ймовірність $A$.'],
        // vierfeld-trainer (lb4-1)
        [' alles richtig', ' усе правильно'],
        // binomial (lb4-2)
        ['$X$ ist binomialverteilt mit $n = ', '$X$ має біноміальний розподіл із $n = '], ['$ und $p = ', '$ і $p = '],
        ['Erwartungswert $\\mu = n \\cdot p = ', 'Математичне сподівання $\\mu = n \\cdot p = '],
        ['$ · Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$ · середнє квадратичне відхилення $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        // pascal (lb4-2): the aria label of the SVG (a phrase, uk-8)
        ['Pascalsches Dreieck bis zur Zeile ', 'Трикутник Паскаля до рядка '], ['Summenregel (grün umrandet): $', 'Правило суми (у зеленій рамці): $'],
        ['Symmetrie (gestrichelt): $', 'Симетрія (пунктир): $'], ['Die Mitte der Zeile: $', 'Середина рядка: $'], ['$ ist hier sein eigenes Spiegelbild.', '$ тут симетричне саме собі.'],
        // zufallsgroesse (lb4-2): the fair game, as uk-6 in spiele.js (not loaded here)
        ['Das Spiel ist <b>fair</b>.', 'Гра <b>справедлива</b>.'],
        // book uk-21 mathegy12-uk:
        // stichprobe (lb6)
        ['$ (gold)', '$ (золотиста)'], ['Mittelwert der $h$: $', 'Середнє значення $h$: $'], ['$ · Standardabweichung der $h$: $', '$ · середнє квадратичне відхилення $h$: $'],
        ['Theorie: $\\sqrt{', 'Теорія: $\\sqrt{'], ['$. Viermal so großes $n$ halbiert die Streuung.', '$. Учетверо більше $n$ удвічі зменшує розкид.'],
        // signifikanztest (lb6)
        ['Fehler 2. Art zeigen: wahres $p$ =', 'Показати помилку другого роду: справжнє $p$ ='], ['$ gegen $H_1\\colon ', '$ проти $H_1\\colon '],
        ['Ablehnungsbereich (rot): $\\overline{A} = ', 'Критична область (червона): $\\overline{A} = '], ['$ · tatsächliche Irrtumswahrscheinlichkeit $\\approx ', '$ · фактична ймовірність помилки $\\approx '],
        ['Beobachtet $k = ', 'Спостережено $k = '], ['$H_0$ wird nicht abgelehnt.', '$H_0$ не відхиляють.'], ['$H_0$ wird abgelehnt.', '$H_0$ відхиляють.'],
        [' Das Ergebnis ist signifikant.', ' Результат статистично значущий.'], [' Das beweist aber nicht, dass $H_0$ stimmt.', ' Але це не доводить, що $H_0$ правильна.'],
        ['Ist in Wahrheit $p = ', 'Якщо насправді $p = '], ['$ (violett), wird $H_0$ mit $\\beta \\approx ', '$ (фіолетовий), то $H_0$ з імовірністю $\\beta \\approx '],
        ['$ fälschlich beibehalten (Fehler 2. Art).', '$ помилково приймають (помилка другого роду).'],
        // binomial (lb6)
        ['$X$ ist binomialverteilt mit $n = ', '$X$ має біноміальний розподіл із $n = '], ['$ und $p = ', '$ і $p = '],
        ['Erwartungswert $\\mu = n \\cdot p = ', 'Математичне сподівання $\\mu = n \\cdot p = '],
        ['$ · Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$ · середнє квадратичне відхилення $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // book uk-4 mathe8-uk:
        // the letters in the trees: R/B (rot/blau) → Ч/С (червона/синя), the ends of the paths and "$P(\text{RB}) = …$" (notatsiia.md: letters from Ukrainian words)
        [/(font-weight:700">)([RB])(<\/(?:text|tspan)>)/g, (m, a, l, b) => a + (l === 'R' ? 'Ч' : 'С') + b],
        [/(<text x="10" y="20">)([RB]{2,3})(<\/text>)/g, (m, a, k, b) => a + k.replace(/[RB]/g, l => (l === 'R' ? 'Ч' : 'С')) + b],
        [/\\text\{([RB]+)\}/g, (m, k) => '\\text{' + k.replace(/[RB]/g, l => (l === 'R' ? 'Ч' : 'С')) + '}'],
        // simulation: the die on its seg button, the coin W/Z → Г/Ч (герб/число), the urn's results RB → ЧС
        [/(data-x="wuerfel">)Würfel(?=<)/g, '$1Кубик'],
        [/(margin-right:10px">)W</g, '$1Г<'], [/(margin-right:10px">)Z</g, '$1Ч<'],
        [/(margin-right:10px">)([RB]{2})</g, (m, a, k) => a + k.replace(/[RB]/g, l => (l === 'R' ? 'Ч' : 'С')) + '<'],
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // urne: the examples with their numbers (Ukrainian plural), the count with C_n^k instead of \binom (notatsiia.md; only in this widget's line),
        // the German thousands dot of toLocaleString('de-DE') as a narrow space
        [/ein Zahlenschloss mit (\d+) Rädern zu je (\d+) Ziffern/g, (m, k, n) => 'кодовий замок із ' + k + ' ' + BuchUK.plural(k, 'диском', 'дисками', 'дисками') + ' по ' + n + ' ' + BuchUK.plural(n, 'цифрі', 'цифри', 'цифр')],
        [/(\d+) Personen stellen sich in eine Reihe/g, (m, n) => n + ' ' + BuchUK.plural(n, 'людина стає', 'людини стають', 'людей стають') + ' в ряд'],
        [/ein Siegerpodest: (\d+) von (\d+) Startern auf die Plätze 1 bis (\d+)/g, (m, k, n, p) => 'п’єдестал пошани: ' + k + ' з ' + n + ' учасників на місця від 1 до ' + p],
        [/Lotto: (\d+) aus (\d+) Zahlen, die Reihenfolge der Ziehung zählt nicht/g, (m, k, n) => 'лото: ' + k + ' з ' + n + ' чисел, порядок витягування не важливий'],
        [/(\d+) Kugeln Eis aus (\d+) Sorten, eine Sorte darf mehrfach vorkommen/g, (m, k, n) => k + ' ' + BuchUK.plural(k, 'кулька', 'кульки', 'кульок') + ' морозива з ' + n + ' сортів, сорт може повторюватися'],
        [/Anzahl der Möglichkeiten: <span class="b-res">\$([^$]*)\$/g, (m, t) => 'Кількість можливостей: <span class="b-res">$' + t.replace(/\\binom\{([^{}]+)\}\{([^{}]+)\}/g, (b, n, k) => 'C_{' + n + '}^{' + k + '}') + '$'],
        [/(\d{1,3}(?:\.\d{3})*) Möglichkeiten sind zu viele zum Auflisten\./g, (m, n) => n.replace(/\./g, '\u202f') + ' можливостей — забагато, щоб перелічити.'],
        // ziegen: the doors with their numbers (the aria label and the plate), the host's sentence and the two buttons
        [/aria-label="Tür (\d)"><span class="st-door-no">TÜR (\d)</g, 'aria-label="Двері $1"><span class="st-door-no">ДВЕРІ $2<'],
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            'Ведучий знає, де стоїть автомобіль, і відчиняє двері $1: там коза. Ти залишаєшся чи змінюєш вибір?'],
        [/(data-act="stay">)Bei Tür (\d) bleiben</g, '$1Залишитися біля дверей $2<'], [/(data-act="swap" data-to="\d">)Zu Tür (\d) wechseln</g, '$1Перейти до дверей $2<'],
        // book uk-12 mathegy10-uk:
        // bernoulli-baum: the two result lines with C_n^k instead of \binom, and the letters of the tree T/N (Treffer/Niete) → У/Н
        // (успіх/невдача), only inside this tree
        [/Pfade mit genau (\d+) Treffern: \$\\binom\{(\d+)\}\{(\d+)\} = (\d+)\$ · jeder hat die Wahrscheinlichkeit \$/g, (m, k, n, k2, c) => 'Гілок рівно з ' + k + ' ' +
            BuchUK.plural(k, 'успіхом', 'успіхами', 'успіхами') + ': $C_{' + n + '}^{' + k2 + '} = ' + c + '$ · кожна має ймовірність $'],
        [/Formel von Bernoulli: \$P\(X = (\d+)\) = \\binom\{(\d+)\}\{(\d+)\}/g, 'Формула Бернуллі: $P(X = $1) = C_{$2}^{$3}'],
        [/^(<svg class="st-tree"[^>]*aria-label="Baumdiagramm einer Bernoulli-Kette">)([\s\S]*)$/, (m, head, body) => head + body
            .replace(/(font-weight:700">)([TN])(<\/text>)/g, (x, a, l, b) => a + (l === 'T' ? 'У' : 'Н') + b)
            .replace(/(<text x="10" y="20">)([TN]+)(<\/text>)/g, (x, a, k, b) => a + k.replace(/[TN]/g, l => (l === 'T' ? 'У' : 'Н')) + b)],
        // zufallsgroesse: the die on its seg button, and "Auf lange Sicht verlierst du im Mittel 0,25 € pro Spiel."
        [/(data-v="wuerfel">)Würfel(?=<)/g, '$1Кубик'],
        [/ · Auf lange Sicht <b>(verlierst|gewinnst)<\/b> du im Mittel (\$[^$]*\$) € pro Spiel\./g, (m, w, x) => ' · На довгій дистанції ти в середньому <b>' +
            (w === 'verlierst' ? 'програєш' : 'виграєш') + '</b> ' + x + ' € за гру.'],
        // book uk-13 mathe11-uk:
        // schnelltest: "Positiv getestet werden <b>680</b> von 10 000 Personen – aber nur <b>190</b> davon sind wirklich krank."
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10[\s\u00a0\u202f.]?000 Personen – aber nur <b>([^<]*)<\/b> davon sind wirklich krank\./g,
            (m, a, b) => 'Позитивний тест мають <b>' + a + '</b> із 10\u202f000 осіб — але лише <b>' + b + '</b> з них справді хворі.'],
        // book uk-14 mathe12-uk:
        // schnelltest (lb1-1): "Positiv getestet werden <b>680</b> von 10 000 Personen – aber nur <b>190</b> davon sind wirklich krank."
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10[\s\u00a0\u202f.]?000 Personen – aber nur <b>([^<]*)<\/b> davon sind wirklich krank\./g,
            (m, n, k) => 'Позитивний тест мають <b>' + n + '</b> із 10\u202f000 осіб — але справді хворі з них лише <b>' + k + '</b>.'],
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // vierfeld-trainer (lb4-1): "3 von 5 richtig" → "правильно 3 з 5"
        [/ (\d+) von (\d+) richtig$/, ' правильно $1 з $2'],
        // binomial (lb4-2): \binom{n}{k} → C_n^k in "P(X = 6) = \binom{20}{6} \cdot …" and "P(X \le 6) = \sum_{i=0}^{6} \binom{20}{i} \cdot …"
        [/(P\(X (?:=|\\le) \d+\) = (?:\\sum_\{i=0\}\^\{\d+\} )?)\\binom\{(\d+)\}\{(\d+|i)\}/g, '$1C_{$2}^{$3}'],
        // pascal (lb4-2): every \binom of its result lines → C_n^k; "So viele Möglichkeiten gibt es, $2$ aus $5$ auszuwählen." and the symmetry sentence
        [/^[\s\S]*(?:So viele Möglichkeiten gibt es|Summenregel \(grün umrandet\)|Symmetrie \(gestrichelt\)|Die Mitte der Zeile)[\s\S]*$/,
            s => s.replace(/\\binom\{(\d+)\}\{(\d+)\}/g, 'C_{$1}^{$2}')],
        [/: So viele Möglichkeiten gibt es, \$(\d+)\$ aus \$(\d+)\$ auszuwählen\./g, (m, k, n) => ': стільки є способів вибрати $' + k + '$ з $' + n + '$.'],
        [/\$, denn \$(\d+)\$ auswählen heißt \$(\d+)\$ weglassen\./g, (m, k, r) => '$, бо вибрати $' + k + '$ — те саме, що відкинути $' + r + '$.'],
        // zufallsgroesse (lb4-2): the expected value M(X) as in the chapter text (German E(X)); the same rule as uk-6 in spiele.js, which this page does not load
        [/\$E\(X\) = /g, '$M(X) = '],
        // book uk-21 mathegy12-uk:
        // stichprobe: the count of samples with the Ukrainian plural ("1 вибірка обсягом 50 · остання: …")
        [/([\d\u202f\u00a0 .]+) Stichproben? vom Umfang (\d+) · letzte: \$h = /g, (m, c, n) => c + ' ' + BuchUK.plural(+c.replace(/\D/g, ''), 'вибірка', 'вибірки', 'вибірок') + ' обсягом ' + n + ' · остання: $h = '],
        // signifikanztest: the rejection region with semicolons {0; …; 39}
        [/\\\{(\d+), \\ldots, (\d+)\\\}/g, '\\{$1;\\ \\ldots;\\ $2\\}'],
        // binomial: C_n^k instead of \binom in the Bernoulli formula (notatsiia.md; only before "\cdot <p>^{")
        [/\\binom\{(\d+)\}\{(i|\d+)\} \\cdot (\d+(?:\{,\}\d+)?)\^\{/g, 'C_{$1}^{$2} \\cdot $3^{'],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
