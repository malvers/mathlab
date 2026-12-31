/* js/buch-uk/gy11.js — Ukrainian for the widgets of js/buch-gy11.js.
 * Loaded by the Ukrainian editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy11.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy11', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-20 mathegy11-uk:
        // kettenregel (lb1-3): Kettenregel = похідна складеної функції, äußere / innere Funktion = зовнішня / внутрішня функція
        'Äußere Funktion u(z)': 'Зовнішня функція u(z)', 'Innere Funktion v(x)': 'Внутрішня функція v(x)',
        'Verkettete Funktion mit Tangente an einem verschiebbaren Punkt': 'Складена функція з дотичною в точці, яку можна пересувати',
        // matrixprodukt (lb2): Typ (m,n) = розмір m × n, verkettet = узгоджені; drehmatrix: Drehmatrix = матриця повороту
        'Typen der Matrizen': 'Розміри матриць', 'Reihenfolge': 'Порядок', 'Neue Zahlen': 'Нові числа', 'nicht definiert': 'не визначено',
        '(2,2) · (2,2)': '(2 × 2) · (2 × 2)', '(2,3) · (3,1)': '(2 × 3) · (3 × 1)', '(2,3) · (3,2)': '(2 × 3) · (3 × 2)', '(3,3) · (3,1)': '(3 × 3) · (3 × 1)',
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': 'Фігуру повертають навколо початку координат матрицею повороту',
        'Drehwinkel $\\varphi$': 'Кут повороту $\\varphi$',
        // newton (wb2): Newton-Verfahren = метод Ньютона, Startwert = початкове значення
        'Nächster Schritt': 'Наступний крок', '5 Schritte': '5 кроків', 'Die Folge läuft weg: anderer Startwert.': 'Послідовність «тікає»: вибери інше початкове значення.',
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-20 mathegy11-uk:
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung', 'Обкладинка: січні, що наближаються до дотичної, дотичні методу Ньютона на шляху до нуля функції, площина, яку протинає пряма, і стовпчики біноміального розподілу'],
        // kettenregel (lb1-3)
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$ &nbsp;·&nbsp; зовнішня $u(z) = '], ['$, innen $v(x) = ', '$, внутрішня $v(x) = '],
        ['An der Stelle $x_0 = ', 'У точці $x_0 = '], ['$ ist $v(x_0) = ', '$ маємо $v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$: там $f$ не визначена або не диференційовна. Тягни точку далі.'],
        ["$, also $f'(x_0) \\approx ", "$, отже, $f'(x_0) \\approx "],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0{,}0001$): $', '$. Перевірка за різницевим відношенням ($h = 0{,}0001$): $'],
        // matrixprodukt (lb2): the sentences with a type are rules (m × n)
        ['$ ist nicht definiert.', '$ не визначено.'], ['$ ergibt hier zufällig dasselbe.', '$ випадково дає тут те саме.'],
        ['$ ergibt andere Zahlen.', '$ дає інші числа.'], ['Andersherum: ', 'Навпаки: '],
        [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', ' Переставний закон для матриць загалом не виконується.'],
        // drehmatrix (lb2)
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · Поворот навколо початку координат — проти годинникової стрілки.'],
        // newton (wb2)
        ['Newton-Verfahren: Tangenten führen zur Nullstelle', 'Метод Ньютона: дотичні ведуть до нуля функції'],
        ["$ und $f'(x) = ", "$ і $f'(x) = "],
        ["$. Iteration: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. Den Startwert verschiebst du mit dem weißen Punkt auf der $x$-Achse.",
            "$. Ітерація: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. Початкове значення пересувай білою точкою на осі $x$."],
        ['Die Folge läuft weg: anderer Startwert.', 'Послідовність «тікає»: вибери інше початкове значення.'],
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-20 mathegy11-uk:
        // matrixprodukt (lb2): the type (2,3) becomes the size 2 × 3; columns and rows with Ukrainian plurals
        [/<p style="margin:0">\$([AB])\$ hat den Typ \$\((\d),(\d)\)\$, \$([AB])\$ den Typ \$\((\d),(\d)\)\$\. [AB] hat (\d) Spalten, [AB] aber (\d) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\.<\/p>/g,
            (m, p, a, b, q, c, d, sp, ze) => '<p style="margin:0">Матриця $' + p + '$ має розмір $' + a + ' \\times ' + b + '$, матриця $' + q + '$ — розмір $' + c + ' \\times ' + d + '$. У $' + p + '$ ' +
                sp + ' ' + BuchUK.plural(+sp, 'стовпець', 'стовпці', 'стовпців') + ', а в $' + q + '$ — ' + ze + ' ' + BuchUK.plural(+ze, 'рядок', 'рядки', 'рядків') + ': у такому порядку матриці не узгоджені, добутку не існує.</p>'],
        [/<p style="margin:0 0 6px">Typen: \$\((\d),(\d)\) \\cdot \((\d),(\d)\) = \((\d),(\d)\)\$ · Klick auf ein Feld des Ergebnisses\.<\/p>/g,
            (m, a, b, c, d, e, f) => '<p style="margin:0 0 6px">Розміри: $(' + a + ' \\times ' + b + ') \\cdot (' + c + ' \\times ' + d + ') = ' + e + ' \\times ' + f + '$ · Клацни на клітинку результату.</p>'],
        [/<p style="margin:0">Zeile (\d) von \$([AB])\$ mal Spalte (\d) von \$([AB])\$: /g,
            (m, i, p, j, q) => '<p style="margin:0">Рядок ' + i + ' матриці $' + p + '$, помножений на стовпець ' + j + ' матриці $' + q + '$: '],
        [/\$ hat den Typ \$\((\d),(\d)\)\$, ist also etwas ganz anderes\./g, (m, a, b) => '$ має розмір $' + a + ' \\times ' + b + '$, тобто це щось зовсім інше.'],
        // newton (wb2): "Bei $x_{3}$ ist $f'(x) = 0$: …"
        [/Bei \$x_\{(\d+)\}\$ ist \$f'\(x\) = 0\$: Die Tangente ist waagerecht, das Verfahren bricht ab\./g,
            (m, n) => "При $x_{" + n + "}$ маємо $f'(x) = 0$: дотична горизонтальна, метод зупиняється."],
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
