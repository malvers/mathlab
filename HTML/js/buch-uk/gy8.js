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
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
    ]
});
