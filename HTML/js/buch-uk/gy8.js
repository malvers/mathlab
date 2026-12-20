/* js/buch-uk/gy8.js — Ukrainian for the widgets of js/buch-gy8.js.
 * Loaded by the Ukrainian editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy8.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy8', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book uk-2 mathe6-uk:
        // rueckwaerts8 ('Neues Rätsel' is the gy5 word Нова загадка): міркування від кінця, обернені дії
        'Rückwärts: ein Schritt': 'Назад: один крок', 'Alle Schritte': 'Усі кроки', 'Startzahl': 'Початкове число', 'Richtig!': 'Правильно!',
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // termbaum8 (Term = вираз, Teilterm = частина виразу, Knoten = вузол; the sentences with the term in them are rules below)
        'Term': 'Вираз', 'Wert für $x$': 'Значення $x$',
        // rueckwaerts8 on pages without gy5: 'Neues Rätsel' as the gy5 word (Нова загадка)
        'Neues Rätsel': 'Нова загадка',
        // wegzeit8 (Mia → Марічка as the chapter text; the distance s and the time t stay, units in Cyrillic)
        'Zeit $t$ in min': 'Час $t$, хв', 't in min': 't, хв', 's in m': 's, м', 'Weg-Zeit-Diagramm des Schulwegs': 'Графік руху: шлях до школи',
        'Zuhause': 'Дім', 'Haltestelle': 'Зупинка', 'Schule': 'Школа',
        'Der Schulweg als Strecke, der Punkt zeigt, wo Mia gerade ist': 'Шлях до школи як відрізок; точка показує, де зараз Марічка',
        // lgs8 (Einsetzungs-, Gleichsetzungs-, Additionsverfahren = спосіб підстановки, порівняння, додавання; 'Alle Schritte' is the uk-2 word)
        'Einsetzungsverfahren': 'Спосіб підстановки', 'Gleichsetzungsverfahren': 'Спосіб порівняння', 'Additionsverfahren': 'Спосіб додавання',
        'Verfahren': 'Спосіб', 'Nächster Schritt': 'Наступний крок', 'Neues Gleichungssystem': 'Нова система рівнянь',
        'Die beiden Geraden des Gleichungssystems und ihr Schnittpunkt': 'Дві прямі системи рівнянь і точка їх перетину',
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book uk-2 mathe6-uk:
        // rueckwaerts8
        ['Das passt nicht.', 'Не підходить.'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            'Спробуй число в першій клітинці або обчислюй у зворотному порядку: кожну дію замінюють оберненою — додавання відніманням, множення діленням.'],
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // termbaum8
        ['Gerechnet wird von unten nach oben.', 'Обчислюють знизу вгору.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'Натисни на вузол — і його частина виразу засвітиться.'],
        // wegzeit8
        ['Mia ist in der Schule angekommen.', 'Марічка прийшла до школи.'], ['Der Graph steigt gleichmäßig.', 'Графік рівномірно піднімається.'],
        ['Der Graph verläuft waagerecht: Die Zeit läuft, der Weg bleibt gleich.', 'Графік іде горизонтально: час минає, а відстань не змінюється.'],
        ['Hier steigt der Graph am steilsten.', 'Тут графік піднімається найкрутіше.'], ['Der Graph steigt flacher als beim ersten Fußweg.', 'Графік піднімається положистіше, ніж на першій ділянці пішки.'],
        // lgs8 (the steps with a variable or a number in them are rules below)
        ['<b>Probe</b> in beiden Gleichungen, dann die Lösungsmenge.', '<b>Перевірка</b> в обох рівняннях, потім відповідь.'],
        ['Klammer auflösen und zusammenfassen.', 'Розкрий дужки й зведи подібні доданки.'],
        ['Löse beide Gleichungen nach $y$ auf.', 'З обох рівнянь вирази $y$.'],
        ['Die rechten Seiten sind beide gleich $y$, also sind sie gleich: Gleichsetzen.', 'Обидві праві частини дорівнюють $y$, отже, вони рівні між собою: прирівняй їх.'],
        ['Alle $x$ nach links, alle Zahlen nach rechts, dann teilen.', 'Усі доданки з $x$ — ліворуч, усі числа — праворуч, потім поділи.'],
        ['Multipliziere so, dass die Zahlen vor $y$ entgegengesetzt gleich werden.', 'Помнож так, щоб коефіцієнти при $y$ стали протилежними числами.'],
        ['Addiere die beiden Gleichungen: $y$ fällt weg.', 'Додай обидва рівняння: $y$ зникає.'],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book uk-2 mathe6-uk:
        // rueckwaerts8: the puzzle in words in the present tense (no gendered past for the speaker: «Я задумую число …»), the try, the backward solution
        [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g, (m, ops, e) => 'Я задумую число й обчислюю: ' +
            ops.split(', dann ').map(q => q.replace(/^plus (\d+)$/, 'додаю $1').replace(/^minus (\d+)$/, 'віднімаю $1').replace(/^mal (\d+)$/, 'множу на $1')
                .replace(/^geteilt durch (\d+)$/, 'ділю на $1')).join(', потім ') + '. Виходить $' + e + '$. Яке число я задумую?'],
        [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => 'З $' + a + '$ виходить $' + b + '$. '],
        [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>/g, (m, e) => 'У зворотному порядку від $' + e + '$, оберненими діями: початкове число — <b>'],
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$." and the selected node
        // (сума, різниця, добуток, частка, степінь; доданки, зменшуване і від’ємник, множники, ділене і дільник, основа і показник степеня)
        [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
            (m, t, k) => 'Вираз $' + t + '$ — це <b>' + ({ Summe: 'сума', Differenz: 'різниця', Produkt: 'добуток', Quotient: 'частка', Potenz: 'степінь' })[k] +
            '</b>: останньою виконують дію ' + ({ Summe: 'додавання', Differenz: 'віднімання', Produkt: 'множення', Quotient: 'ділення', Potenz: 'піднесення до степеня' })[k] + '. '],
        [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
            (m, p, a, b) => ({ 'Summanden': 'Доданки', 'Minuend und Subtrahend': 'Зменшуване і від’ємник', 'Faktoren': 'Множники', 'Dividend und Divisor': 'Ділене і дільник' })[p] + ': $' + a + '$ і $' + b + '$.'],
        [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'Основа $' + a + '$, показник степеня $' + b + '$.'],
        [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => 'При $x = ' + v + '$ його значення '],
        [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
            (m, t, k, v) => 'Вибрано частину виразу $' + t + '$: ' + ({ Summe: 'сума', Differenz: 'різниця', Produkt: 'добуток', Quotient: 'частка', Potenz: 'степінь' })[k] + ' зі значенням $' + v + '$.'],
        [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'Вибрано змінну $x$ зі значенням $' + v + '$.'],
        [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'Вибрано число $' + v + '$.'],
        [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => 'Дерево обчислення виразу ' + t],
        // wegzeit8: "Nach $t = 5$ min ist Mia <span …>$400$ m</span> von zu Hause entfernt." and "Sie fährt mit dem Bus: $300$ m pro Minute. ", the slider value "3 min"
        [/Nach \$t = ([^$]*)\$ min ist Mia <span class="b-res">\$([^$]*)\$ m<\/span> von zu Hause entfernt\./g,
            (m, t, d) => 'Через $t = ' + t + '$ хв Марічка перебуває на відстані <span class="b-res">$' + d + '$ м</span> від дому.'],
        [/Sie (geht zu Fuß zur Haltestelle|wartet an der Haltestelle|fährt mit dem Bus|geht das letzte Stück zur Schule)(?:: \$(\d+)\$ m pro Minute\. |\. )/g,
            (m, d, v) => ({ 'geht zu Fuß zur Haltestelle': 'Вона йде пішки до зупинки', 'wartet an der Haltestelle': 'Вона чекає на зупинці', 'fährt mit dem Bus': 'Вона їде автобусом',
                'geht das letzte Stück zur Schule': 'Вона йде пішки останню ділянку до школи' })[d] + (v ? ': $' + v + '$ м за хвилину. ' : '. ')],
        // wegzeit8: the slider value "3 min" (a digit before the unit, so no SVG coordinate can match)
        [/(\d) min(?![A-Za-zÄÖÜäöüß])/g, '$1 хв'],
        // lgs8: the answer instead of the solution set (notatsiia.md), the steps with a variable or a number
        [/(<p class="lg8-m">)\$L = \\\{\(([^$]*?)\)\\\}\$/g, '$1Відповідь: $$($2)$$'],
        [/Löse Gleichung I nach \$([xy])\$ auf\./g, 'З рівняння I вирази $$$1$$.'],
        [/Setze das für \$([xy])\$ in Gleichung II ein\./g, 'Підстав отриманий вираз замість $$$1$$ у рівняння II.'],
        [/Nach \$([xy])\$ auflösen\./g, 'Знайди $$$1$$.'],
        [/Setze \$([xy]) = (-?\d+)\$ in die umgestellte Gleichung ein\./g, 'Підстав $$$1 = $2$$ у перетворене рівняння.'],
        [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I \(umgestellt\) ein\./g, 'Підстав $$$1 = $2$$ у перетворене рівняння I.'],
        [/Setze \$([xy]) = (-?\d+)\$ in Gleichung I ein\./g, 'Підстав $$$1 = $2$$ у рівняння I.'],
        [/Schritt (\d+) von (\d+): erst selbst überlegen, dann aufdecken\./g, 'Крок $1 з $2: спочатку поміркуй, потім відкрий.'],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
    ]
});
