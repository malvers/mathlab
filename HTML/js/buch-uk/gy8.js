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
        'Original': 'Оригінал',   // streckung8 table head; 'Bild' there comes from the word of gy5/gy6 when they are loaded, else from the rule below
        // the names of termbaum8 (TNAME): сума, різниця, добуток, частка, степінь and their parts (the sentences are rules of block uk-3)
        'Differenz': 'Різниця', 'Produkt': 'Добуток', 'Quotient': 'Частка', 'Potenz': 'Степінь', 'Summanden': 'Доданки', 'Faktoren': 'Множники',
        'Minuend und Subtrahend': 'Зменшуване й від’ємник', 'Dividend und Divisor': 'Ділене й дільник', 'Basis und Exponent': 'Основа й показник',
        // book uk-2 mathe6-uk:
        // rueckwaerts8 ('Neues Rätsel' is the gy5 word Нова загадка): міркування від кінця, обернені дії
        'Rückwärts: ein Schritt': 'Назад: один крок', 'Alle Schritte': 'Усі кроки', 'Startzahl': 'Початкове число', 'Richtig!': 'Правильно!',
        // book uk-3 mathe7-uk:
        // gluecksrad8 (Glücksrad = колесо фортуни, Feld = сектор, Laplace-Versuch = експеримент Лапласа; the counts are rules below)
        'Felder': 'Сектори', 'ein Feld weniger': 'на один сектор менше', 'ein Feld mehr': 'на один сектор більше', 'gleich groß': 'однакові',
        'verschieden groß': 'різні за розміром', 'Größe der Felder': 'Розмір секторів', 'Drehen': 'Закрутити',
        // termbaum8 (Term = вираз, Teilterm = частина виразу, Knoten = вузол; the sentences with the term in them are rules below)
        'Term': 'Вираз', 'Wert für $x$': 'Значення $x$',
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
        // streckung8 (zentrische Streckung = гомотетія, Streckfaktor = коефіцієнт гомотетії k; the centre keeps the widget's Z)
        'Streckfaktor $k$': 'Коефіцієнт $k$', 'gleich': 'однаковий', 'Fläche': 'Площа',
        'Winkel bei $A$': 'Кут при $A$',
        // aehnlich8 (the head "Seiten­verhältnis" has a soft hyphen)
        'Ein Beispiel zeigen': 'Показати приклад', 'gegeben': 'дано', 'dein Dreieck': 'твій трикутник',
        'Ein gegebenes Dreieck und ein zweites Dreieck zum Vergleichen': 'Даний трикутник і другий трикутник для порівняння',
        'klein': 'малий', 'mittel': 'середній', 'groß': 'великий', 'Winkel, gegeben': 'Кути, дано', 'Winkel bei dir': 'Твої кути', 'Seiten\u00adverhältnis': 'Відношення сторін',
        // gulliver8 ('Oberfläche', 'Volumen' are the os8 words of the same page; 'Einheitswürfel', a single cube here, is a rule: gy5 has the plural word)
        'k = 12 (Gulliver)': 'k = 12 (Гуллівер)', 'Streckfaktor': 'Коефіцієнт подібності', 'großer Würfel': 'великий куб',
        'Faktor': 'Коефіцієнт', 'Kantenlänge': 'Довжина ребра',
        // schatten8 (Försterdreieck = трикутник лісника, Stab = жердина)
        'Schattenmethode': 'Метод тіні', 'Försterdreieck': 'Трикутник лісника', 'Methode': 'Метод', 'Sonnenhöhe': 'Висота Сонця', 'Abstand $d$ zum Baum': 'Відстань $d$ до дерева',
        'Höhe ausrechnen': 'Обчислити висоту', 'Neuer Baum': 'Нове дерево', 'Stab 2 m': 'Жердина 2 м',
        'Baum und Stab mit ihren Schatten': 'Дерево й жердина з їхніми тінями', 'Höhenmessung mit dem Försterdreieck': 'Вимірювання висоти трикутником лісника',
        // gluecksrad8 (Glücksrad = колесо фортуни, Feld = сектор, Laplace-Versuch = класична ймовірність)
        'Felder': 'Сектори', 'ein Feld weniger': 'на один сектор менше', 'ein Feld mehr': 'на один сектор більше', 'gleich groß': 'однакові', 'verschieden groß': 'різні',
        'Größe der Felder': 'Розмір секторів', 'Drehen': 'Крутити',
        'Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.': 'Натискай на сектори колеса: вони утворюють подію $E$ (жовті). Потім крутни колесо.',
        // sammel8 (Bild = наліпка, Tüte = пакетик)
        'Größe des Albums': 'Розмір альбому', 'Eine Tüte öffnen': 'Відкрити пакетик', 'Bis das Album voll ist': 'Доки альбом не заповниться', '1000 Alben': '1000 альбомів',
        'Neues Album': 'Новий альбом', 'Mittelwert': 'Середнє', 'Anzahl der Tüten bis zum vollen Album': 'Кількість пакетиків до повного альбому',
        'Histogramm: wie viele Tüten 1000 Alben gebraucht haben': 'Гістограма: скільки пакетиків знадобилося для 1000 альбомів',
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // binomformeln8 (binomische Formeln = формули скороченого множення: квадрат суми, квадрат різниці, різниця квадратів)
        '1. Formel': 'Формула 1', '2. Formel': 'Формула 2', '3. Formel': 'Формула 3', 'Binomische Formel': 'Формула скороченого множення',
        'Länge $a$': 'Довжина $a$', 'Länge $b$': 'Довжина $b$',
        // ziffern8 (coin: Wappen = герб Г, Zahl = число Ч; "Würfel" is the die here; the sentences with numbers are rules below)
        'als Münze': 'як монету', 'als Würfel': 'як кубик', 'Lesart': 'Як читати', 'Neue Tabelle': 'Нова таблиця',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book uk-2 mathe6-uk:
        // rueckwaerts8
        ['Das passt nicht.', 'Не підходить.'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            'Спробуй число в першій клітинці або обчислюй у зворотному порядку: кожну дію замінюють оберненою — додавання відніманням, множення діленням.'],
        // book uk-3 mathe7-uk:
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', 'Торкайся секторів колеса: вони утворюють подію $E$ (жовті). Потім закрути колесо.'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', 'Усі сектори однакові: це <b>експеримент Лапласа</b>.'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', 'Сектори <b>різні за розміром</b>: це <b>не</b> експеримент Лапласа.'],
        ['$ wäre falsch.', '$ — було б неправильно.'], ['Es zählt der Anteil am ganzen Rad: ', 'Важить частка від усього колеса: '],
        [' · Wahrscheinlichkeit $P(E)', ' · ймовірність $P(E)'],
        // termbaum8
        ['Gerechnet wird von unten nach oben.', 'Обчислюють знизу вгору.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'Торкнися вузла — і його частина виразу підсвітиться.'],
        // book uk-4 mathe8-uk:
        // termbaum8
        ['Gerechnet wird von unten nach oben.', 'Обчислюють знизу вгору.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'Торкнися вузла — і його частина виразу підсвітиться.'],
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
        // streckung8
        ['Mit $k = 0$ fallen alle Bildpunkte auf $Z$: Das Bild ist nur noch ein Punkt.', 'При $k = 0$ усі точки-образи потрапляють у $Z$: образ — це лише точка.'],
        ['Mit $k = 1$ bleibt jeder Punkt, wo er ist.', 'При $k = 1$ кожна точка залишається на місці.'],
        ['Mit $k = -1$ ist die Streckung eine Punktspiegelung an $Z$.', 'При $k = -1$ гомотетія — це центральна симетрія відносно $Z$.'],
        [' Alle Winkel bleiben gleich.', ' Усі кути зберігаються.'],
        ['Zieh an $Z$, $A$, $B$ und $C$. Die gestrichelten Strahlen beginnen in $Z$ und gehen durch Punkt und Bildpunkt.',
            'Пересувай $Z$, $A$, $B$ і $C$. Штрихові промені починаються в $Z$ і проходять через точку та її образ.'],
        // aehnlich8
        ['Die drei Punkte liegen auf einer Geraden: Das ist kein Dreieck.', 'Три точки лежать на одній прямій: це не трикутник.'],
        [' Mit $k = 1$ sind die Dreiecke sogar kongruent.', ' При $k = 1$ трикутники навіть рівні.'], ['Noch nicht ähnlich: ', 'Ще не подібні: '],
        ['Nur ein Winkel stimmt.', 'Збігається лише один кут.'], ['Kein Winkel stimmt.', 'Жоден кут не збігається.'], [' Die Seitenverhältnisse sind verschieden.', ' Відношення сторін різні.'],
        ['Zieh die gelben Ecken auf die Gitterpunkte. Schaffst du ein Dreieck, das ähnlich zum gegebenen ist, aber anders liegt?',
            'Перетягуй жовті вершини у вузли сітки. Чи вдасться тобі побудувати трикутник, подібний до даного, але розташований інакше?'],
        // gulliver8
        ['Gulliver ist 12-mal so groß wie ein Liliputaner. Seine Haut hat also die $144$-fache Fläche, sein Körper das $1728$-fache Volumen. ',
            'Гуллівер у 12 разів вищий за ліліпута. Отже, площа його шкіри в $144$ рази більша, а об’єм тіла — у $1728$ разів більший. '],
        ['Bei Jonathan Swift rechnen die Mathematiker des Kaisers genau so und geben ihm jeden Tag Essen für 1724 Liliputaner, vier weniger als $12^3$.',
            'У Джонатана Свіфта математики імператора рахують саме так і щодня дають йому їжу для 1724 ліліпутів — на чотири менше, ніж $12^3$.'],
        // schatten8
        ['Deine Peillinie geht über die Spitze hinweg: Geh näher heran.', 'Твоя лінія візування проходить над верхівкою: підійди ближче.'],
        // gluecksrad8
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>. ', 'Усі сектори однакові: <b>класична ймовірність</b> (рівноможливі результати). '],
        ['Es zählt der Anteil am ganzen Rad: ', 'Важить частка від усього колеса: '], [' · Wahrscheinlichkeit $P(E) \\approx ', ' · ймовірність $P(E) \\approx '],
        // sammel8
        ['Man kann es auch ausrechnen, mit Mitteln aus der Oberstufe: $', 'Це можна й обчислити — засобами старших класів: $'],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // titelbildgy8 (an aria label on an SVG only matches as a phrase)
        ['Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm',
            'Обкладинка: трикутник, збільшений гомотетією з центра, квадрат із частин a², двічі ab і b², дві прямі з точкою перетину та дерево ймовірностей'],
        // binomformeln8 (the colours of the picture: LAM yellow a², CY light blue ab, PHI green b², red strips)
        ['Binomische Formel als Flächenbild', 'Формула скороченого множення у вигляді площ'],
        ['Das große Quadrat besteht aus vier Teilen: $a^2$, zweimal $ab$ und $b^2$. Wer nur $a^2 + b^2$ rechnet, vergisst die beiden blauen Rechtecke.',
            'Великий квадрат складається з чотирьох частин: $a^2$, двічі $ab$ і $b^2$. Хто рахує лише $a^2 + b^2$, той забуває про два блакитні прямокутники.'],
        ['Vom Quadrat $a^2$ nimmst du die beiden roten Streifen $ab$ weg. Das grüne Eckquadrat $b^2$ steckt in beiden Streifen, du hast es also zweimal weggenommen. Einmal kommt es zurück: $+\\,b^2$.',
            'Від квадрата $a^2$ ти забираєш дві червоні смуги $ab$. Зелений кутовий квадрат $b^2$ є в обох смугах, тож його забрано двічі. Один раз його треба повернути: $+\\,b^2$.'],
        ['Aus dem Quadrat $a^2$ wird die Ecke $b^2$ herausgeschnitten. Das blaue Stück wird gedreht und rechts angelegt: Es entsteht ein Rechteck mit den Seiten $a + b$ und $a - b$.',
            'Із квадрата $a^2$ вирізають кут $b^2$. Блакитну частину повертають і прикладають праворуч: виходить прямокутник зі сторонами $a + b$ і $a - b$.'],
        // ziffern8
        ['Gerade Ziffer (0, 2, 4, 6, 8) = Wappen, ungerade = Zahl. Jede Ziffer ist ein Münzwurf.', 'Парна цифра (0, 2, 4, 6, 8) — герб, непарна — число. Кожна цифра — одне підкидання монети.'],
        // mcpi8 (Viertelkreis = чверть круга; the aria label of the canvas only matches as a phrase; the counts are rules below)
        ['Zufallspunkte in einem Quadrat, Treffer im Viertelkreis gelb', 'Випадкові точки в квадраті, точки в чверті круга — жовті'],
        ['Der Viertelkreis bedeckt $\\tfrac{\\pi}{4}$ des Quadrats, also ist ', 'Чверть круга займає $\\tfrac{\\pi}{4}$ квадрата, отже, '],
        ['(Abweichung $', '(відхилення $'], ['Noch keine Punkte. Lass es regnen!', 'Точок ще немає. Нехай іде дощ!'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy8/*)
        [/<th>Original<\/th><th>Bild<\/th>/g, '<th>Оригінал</th><th>Образ</th>'],
        // book uk-2 mathe6-uk:
        // rueckwaerts8: the puzzle in words in the present tense (no gendered past for the speaker: «Я задумую число …»), the try, the backward solution
        [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g, (m, ops, e) => 'Я задумую число й обчислюю: ' +
            ops.split(', dann ').map(q => q.replace(/^plus (\d+)$/, 'додаю $1').replace(/^minus (\d+)$/, 'віднімаю $1').replace(/^mal (\d+)$/, 'множу на $1')
                .replace(/^geteilt durch (\d+)$/, 'ділю на $1')).join(', потім ') + '. Виходить $' + e + '$. Яке число я задумую?'],
        [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => 'З $' + a + '$ виходить $' + b + '$. '],
        [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>/g, (m, e) => 'У зворотному порядку від $' + e + '$, оберненими діями: початкове число — <b>'],
        // book uk-3 mathe7-uk:
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, (m, n) => 'Колесо фортуни з ' + n + ' ' + BuchUK.plural(n, 'сектором', 'секторами', 'секторами')],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'Останнє обертання: сектор <b>' + f + '</b>, подія $E$ ' + (n ? 'не відбулася.' : 'відбулася.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'Обертань: $' + a + '$ · подія $E$ відбулася: $' + b + '$ · відносна частота '],
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$.", the value, the selected node, the aria
        // (сума, різниця, добуток, частка, степінь; доданки, зменшуване й від’ємник, множники, ділене й дільник, основа й показник)
        ...(() => {
            const IS = { Summe: 'сумою', Differenz: 'різницею', Produkt: 'добутком', Quotient: 'часткою', Potenz: 'степенем' };
            const NOM = { Summe: 'сума', Differenz: 'різниця', Produkt: 'добуток', Quotient: 'частка', Potenz: 'степінь' };
            const LAST = { Summe: 'додавання', Differenz: 'віднімання', Produkt: 'множення', Quotient: 'ділення', Potenz: 'піднесення до степеня' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => 'Вираз $' + t + '$ є <b>' + IS[k] + '</b>: останньою дією є ' + LAST[k] + '. '],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => ({ 'Summanden': 'Доданки', 'Minuend und Subtrahend': 'Зменшуване й від’ємник', 'Faktoren': 'Множники', 'Dividend und Divisor': 'Ділене й дільник' })[p] + ': $' + a + '$ і $' + b + '$.'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'Основа $' + a + '$, показник $' + b + '$.'],
                [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => 'При $x = ' + v + '$ його значення дорівнює '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => 'Вибрано: частина виразу $' + t + '$ — ' + NOM[k] + ' зі значенням $' + v + '$.'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'Вибрано: змінна $x$ зі значенням $' + v + '$.'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'Вибрано: число $' + v + '$.'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => 'Дерево обчислення виразу ' + t],
            ];
        })(),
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
        // streckung8: the aria label, the sentences with k
        // streckung8: the head of the table as a rule ("Bild" is Рисунок in gy5; here the image of a mapping, образ)
        [/<th>Original<\/th><th>Bild<\/th><th>Verhältnis<\/th>/g, '<th>Фігура</th><th>Образ</th><th>Відношення</th>'],
        // gulliver8: the single unit cube in the picture and in the head of the table (gy5 has the plural word "Одиничні кубики")
        [/(class="g8-lab"[^>]*>)Einheitswürfel(?=<)/g, '$1Одиничний кубик'], [/<th>Einheitswürfel<\/th>/g, '<th>Одиничний кубик</th>'],
        [/Zentrische Streckung des Dreiecks ABC am Zentrum Z mit dem Faktor ([^"<]*)/g, 'Гомотетія трикутника ABC з центром Z і коефіцієнтом $1'],
        [/Bei negativem \$k\$ liegt jeder Bildpunkt auf der anderen Seite von \$Z\$\. Die Bildstrecken sind \$\|k\| = ([^$]*)\$-mal so lang\./g,
            'При від’ємному $$k$$ кожна точка-образ лежить по інший бік від $$Z$$. Кожен відрізок-образ дорівнює відрізку, помноженому на $$|k| = $1$$.'],
        [/(Eine <b>Vergrößerung<\/b>|<b>Eine Verkleinerung<\/b>): Jede Strecke wird \$([^$]*)\$-mal so lang, die Fläche \$k\^2 = ([^$]*)\$-mal so groß\./g,
            (m, w, a, b) => (/Vergr/.test(w) ? '<b>Збільшення</b>' : '<b>Зменшення</b>') + ': кожен відрізок множиться на $' + a + '$, а площа — на $k^2 = ' + b + '$.'],
        // aehnlich8: the verdict with k
        [/<b class="g-ok">Ähnlich!<\/b> Alle Winkel stimmen überein, und alle Seiten sind mit demselben Faktor \$k \\approx ([^$]*)\$ gestreckt\./g,
            '<b class="g-ok">Подібні!</b> Усі кути збігаються, і всі сторони помножено на той самий коефіцієнт $$k \\approx $1$$.'],
        // gulliver8: the picture's label and the sentence for k = 1 … 5 (у 2 рази, у 8 разів)
        [/Ein Einheitswürfel und ein Würfel aus (\d+) hoch drei Einheitswürfeln/g, 'Одиничний кубик і куб із $1³ одиничних кубиків'],
        [/Alle Längen werden \$(\d+)\$-mal so groß, jede Fläche \$(\d+)\^2 = (\d+)\$-mal so groß, das Volumen \$(\d+)\^3 = (\d+)\$-mal so groß\./g,
            (m, k, a, a2, b, b3) => 'Усі довжини збільшуються в $' + k + '$ ' + BuchUK.plural(k, 'раз', 'рази', 'разів') + ', кожна площа — у $' + a + '^2 = ' + a2 + '$ ' +
                BuchUK.plural(a2, 'раз', 'рази', 'разів') + ', об’єм — у $' + b + '^3 = ' + b3 + '$ ' + BuchUK.plural(b3, 'раз', 'рази', 'разів') + '.'],
        // schatten8: the shadow method and the forester's triangle (the metres in Cyrillic)
        [/Gemessen: Der Stab ist \$2\$ m hoch, sein Schatten ist \$s \\approx ([^$]*)\$ m lang\. Der Schatten des Baums ist \$S \\approx ([^$]*)\$ m lang\./g,
            'Виміряно: жердина має висоту $$2$$ м, її тінь — $$s \\approx $1$$ м. Тінь дерева — $$S \\approx $2$$ м.'],
        [/Die Sonnenstrahlen fallen parallel ein\. Das blaue und das gelbe Dreieck sind deshalb ähnlich: /g, 'Сонячні промені падають паралельно. Тому синій і жовтий трикутники подібні: '],
        [/(<span class="b-res">\$H = [^$]*\$) m<\/span>\. Tatsächlich ist der Baum \$([^$]*)\$ m hoch\./g, '$1 м</span>. Насправді висота дерева $$$2$$ м.'],
        [/Du hältst ein gleichschenklig-rechtwinkliges Dreieck vor das Auge \(Augenhöhe \$1\{,\}6\$ m\) und peilst an seiner langen Seite entlang\. Diese Linie steigt unter \$45\^\\circ\$: /g,
            'Ти тримаєш рівнобедрений прямокутний трикутник біля ока (висота очей $$1{,}6$$ м) і дивишся вздовж його довгої сторони. Ця лінія піднімається під кутом $$45^\\circ$$: '],
        [/Auf \$d = ([^$]*)\$ m steigt sie um \$([^$]*)\$ m\./g, 'на відстані $$d = $1$$ м вона піднімається на $$$2$$ м.'],
        [/<b class="g-ok">Treffer!<\/b> Du siehst genau die Spitze\. (<span class="b-res">\$H = d \+ 1\{,\}6\\,\\text\{m\} = [^$]*\$) m<\/span>/g, '<b class="g-ok">Влучно!</b> Ти бачиш саме верхівку. $1 м</span>'],
        [/Du siehst den Baum in \$([^$]*)\$ m Höhe, unter der Spitze: Geh weiter zurück\./g, 'Ти бачиш дерево на висоті $$$1$$ м, нижче від верхівки: відійди далі.'],
        // the TeX units of the gy8 widgets in Cyrillic (after the sentence rules above, which still see the German \text{m})
        [/\\text\{( ?)(mm|cm|dm|km|m|kg|g)\}/g, (m, s, u) => '\\text{' + s + ({ mm: 'мм', cm: 'см', dm: 'дм', km: 'км', m: 'м', kg: 'кг', g: 'г' })[u] + '}'],
        // gluecksrad8: the aria label, the unequal fields, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, (m, n) => 'Колесо фортуни з ' + n + ' ' + BuchUK.plural(n, 'сектором', 'секторами', 'секторами')],
        [/Die Felder sind <b>verschieden groß<\/b>: Das ist <b>kein<\/b> Laplace-Versuch\. (\$\\tfrac\{\|E\|\}\{\|\\Omega\|\} = \\tfrac\{\d+\}\{\d+\}\$) wäre falsch\. /g,
            'Сектори <b>різні</b>: це <b>не</b> класична ймовірність. $1 було б неправильно. '],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'Останній оберт: сектор <b>' + f + '</b>, подія $E$ ' + (n ? 'не відбулася.' : 'відбулася.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'Обертів: $' + a + '$ · подія $E$ відбулася $' + b + '$ ' + BuchUK.plural(+b.replace(/\D/g, ''), 'раз', 'рази', 'разів') + ' · відносна частота '],
        // sammel8: the album sizes on the buttons, the slots' titles, the state line, the 1000 albums
        [/(data-v="\d+">)(\d+) Bilder(?=<)/g, (m, a, n) => a + n + ' ' + BuchUK.plural(n, 'наліпка', 'наліпки', 'наліпок')],
        [/^Bild (\d+)$/, 'Наліпка $1'],
        [/Geöffnet: \$(\d+)\$ Tüten · im Album: \$(\d+)\$ von \$(\d+)\$ Bildern · doppelt: \$(\d+)\$/g,
            (m, p, g, n, d) => 'Відкрито: $' + p + '$ ' + BuchUK.plural(p, 'пакетик', 'пакетики', 'пакетиків') + ' · в альбомі: $' + g + '$ з $' + n + '$ наліпок · повторів: $' + d + '$'],
        [/<b class="g-ok">Voll!<\/b>/g, '<b class="g-ok">Заповнено!</b>'],
        [/Jede Tüte enthält ein Bild\. Alle (\d+) Bilder sind gleich häufig\. Wie viele Tüten brauchst du, bis das Album voll ist\?/g,
            'У кожному пакетику одна наліпка. Усі $1 наліпок трапляються однаково часто. Скільки пакетиків тобі знадобиться, щоб заповнити альбом?'],
        [/1000 Alben: Im Mittel brauchte man (<span class="b-res">\$[^$]*\$) Tüten<\/span> \(am wenigsten \$(\d+)\$, am meisten \$(\d+)\$\)\. /g,
            '1000 альбомів: у середньому знадобилося $1 пакетика</span> (найменше $$$2$$, найбільше $$$3$$). '],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // ziffern8: the coin count, the dice and the table of the dice reading (absolut / relativ tied to the row, gy6 is not loaded)
        [/Wappen: \$(\d+)\$ · Zahl: \$(\d+)\$ · relative Häufigkeit von Wappen: \$/g, (m, a, b) => 'Герб: $' + a + '$ · число: $' + b + '$ · відносна частота герба: $'],
        [/Ziffern 1 bis 6 sind Augenzahlen, 0, 7, 8 und 9 werden übersprungen \(grau\)\. So entstehen (\d+) Würfe\./g,
            (m, n) => 'Цифри від 1 до 6 — це кількість очок, 0, 7, 8 і 9 пропускаємо (сірі). Так виходить ' + n + ' ' + BuchUK.plural(n, 'кидок', 'кидки', 'кидків') + '.'],
        [/(<table class="b-table g-tab"><tr><th>)Augenzahl(?=<\/th>)/g, '$1Кількість очок'], [/<tr><td>absolut<\/td>/g, '<tr><td>абсолютна частота</td>'],
        [/<tr><td>relativ<\/td>/g, '<tr><td>відносна частота</td>'],
        // streckung8: "Bild" in the head of the table (the words "Original" and "Verhältnis" are already parked as whole labels when the rules run,
        // so the uk0 and uk-4 rules for the whole head no longer match on pages without a word for "Bild")
        [/<th>Bild<\/th>(?=<th>(?:Verhältnis|\u0003\d+\u0004)<\/th>)/g, '<th>Образ</th>'],
        // gulliver8: the rows "Oberfläche", "Volumen" of its table (the os8 words are not loaded on GY pages), and k = 1 after the uk-4 sentence rule
        [/<tr><td>Oberfläche<\/td>/g, '<tr><td>Площа поверхні</td>'], [/<tr><td>Volumen<\/td>/g, '<tr><td>Об’єм</td>'],
        [/Усі довжини збільшуються в \$1\$ раз, кожна площа — у \$1\^2 = 1\$ раз, об’єм — у \$1\^3 = 1\$ раз\./g, 'При $$k = 1$$ довжини, площі й об’єм не змінюються.'],
        // mcpi8: the buttons "+100 Punkte" ("+1 000" with a narrow space; 100, 1000, 10 000 all take «точок») and the counts
        [/\+(\d[\d\s\u202f\u00a0]*?) Punkte</g, '+$1 точок<'],
        [/Von \$([^$]*)\$ Punkten liegen \$([^$]*)\$ im Viertelkreis, das ist der Anteil \$/g, (m, a, b) => 'З $' + a + '$ точок у чверті круга лежать $' + b + '$, тобто частка дорівнює $'],
    ]
});
