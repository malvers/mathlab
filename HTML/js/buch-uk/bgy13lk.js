/* js/buch-uk/bgy13lk.js — Ukrainian for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Ukrainian editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/bgy13lk.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('bgy13lk', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // book uk-17 mathe13lk-uk:
        // module helpers LEO (leontief) and UEB (uebergang): the three sectors (letters А, П, С in the table, rules below), the stages of the beetle, the three providers
        'Landwirtschaft': 'Аграрний сектор', 'Industrie': 'Промисловість', 'Dienstleistung': 'Сфера послуг', 'Markt': 'Ринок',
        'Eier': 'Яйця', 'Larven': 'Личинки', 'Käfer': 'Жуки', 'Anbieter A': 'Оператор A', 'Anbieter B': 'Оператор B', 'Anbieter C': 'Оператор C',
        // matrixinverse (wp2-1): Gauss-Jordan scheme (A | E); invertierbar = оборотна, Pivotelement = ведучий елемент
        'nicht invertierbar': 'необоротна', 'Beispielmatrix': 'Приклад матриці',
        // matrixinverse buttons: the same words as gy5 / gy7 (those modules are not loaded on wp2-1)
        'Alle Schritte': 'Усі кроки', 'Von vorn': 'Спочатку',
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // book uk-17 mathe13lk-uk:
        // the cover of the start page (titelbildbgy13lk)
        ['Titelbild: Trapeze unter einer Kurve, eine Glockenkurve mit rotem Ablehnungsbereich, ein Kreislauf Ei, Larve, Käfer',
            'Обкладинка: трапеції під кривою, дзвоноподібна крива з червоною критичною областю, цикл яйце — личинка — жук'],
        // matrixinverse (wp2-1)
        ['Weiter mit „Nächster Schritt“.', 'Далі — кнопка «Наступний крок».'],
        ['Neben $A$ steht die Einheitsmatrix $E$. Ziel: links $E$ erzeugen, mit denselben Zeilenumformungen wie rechts.',
            'Поруч з $A$ стоїть одинична матриця $E$. Мета: отримати ліворуч $E$ тими самими перетвореннями рядків, що й праворуч.'],
        ['Die dritte Zeile von $A$ ist die Summe der ersten beiden. Dann hat $A \\cdot \\vec{x} = \\vec{b}$ entweder keine oder unendlich viele Lösungen, nie genau eine.',
            'Третій рядок матриці $A$ — сума перших двох. Тоді система $A \\cdot \\vec{x} = \\vec{b}$ або не має розв’язків, або має їх нескінченно багато, але ніколи — рівно один.'],
        ['Links lässt sich keine Einheitsmatrix mehr erzeugen: Eine Zeile wird links ganz null, oder in einer Spalte gibt es keine Zahl $\\neq 0$ mehr.',
            'Ліворуч уже не вдається отримати одиничну матрицю: один рядок ліворуч стає повністю нульовим, або в якомусь стовпці вже немає числа $\\neq 0$.'],
        [' <b>$A$ ist nicht invertierbar.</b>', ' <b>$A$ необоротна.</b>'],
        ['Links steht $E$, rechts steht $A^{-1}$.', 'Ліворуч стоїть $E$, праворуч — $A^{-1}$.'],
        ['$. Probe: $A \\cdot A^{-1} = E$, zum Beispiel erste Zeile mal erste Spalte: $', '$. Перевірка: $A \\cdot A^{-1} = E$, наприклад, перший рядок на перший стовпець: $'],
        ['Das Gleichungssystem $A \\cdot \\vec{x} = ', 'Система рівнянь $A \\cdot \\vec{x} = '], ['$ hat die Lösung $\\vec{x} = A^{-1} \\cdot \\vec{b} = ', '$ має розв’язок $\\vec{x} = A^{-1} \\cdot \\vec{b} = '],
        // leontief (wp2-2): Endnachfrage = кінцевий попит, Technologiematrix = технологічна матриця, ME = од.
        ['Endnachfrage Landwirtschaft ', 'Кінцевий попит: аграрний сектор '], ['Endnachfrage Industrie ', 'Кінцевий попит: промисловість '],
        ['Endnachfrage Dienstleistung ', 'Кінцевий попит: сфера послуг '], ['Endnachfrage ', 'Кінцевий попит '],
        ['Zeile: liefernder Sektor, Spalte: empfangender Sektor. ', 'Рядок: сектор-постачальник, стовпець: сектор-отримувач. '],
        ['L = Landwirtschaft, I = Industrie, D = Dienstleistung', 'А — аграрний сектор, П — промисловість, С — сфера послуг'],
        ['. Summe = Produktion, alle Angaben gerundet in ME.', '. Сума = виробництво, усі значення округлено, в од.'],
        ['Technologiematrix $A = ', 'Технологічна матриця $A = '], ['$, Leontief-Inverse $', '$, обернена матриця Леонтьєва $'],
        ['$. Jede Zeile der Tabelle geht auf: Lieferungen an die drei Sektoren plus Endnachfrage ergeben die Produktion. ',
            '$. Кожен рядок таблиці сходиться: постачання трьом секторам плюс кінцевий попит дають виробництво. '],
        ['Insgesamt werden ', 'Загалом виробляється '], [' ME erzeugt, damit ', ' од., щоб '], [' ME den Markt erreichen.', ' од. надійшли на ринок.'], [' ME', ' од.'],
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // book uk-17 mathe13lk-uk:
        // matrixinverse: the steps with the row numbers I, II, III in Ukrainian word order
        [/Zeilen (I{1,3}) und (I{1,3}) tauschen, damit in Spalte (\d) oben keine Null steht\./g, 'Міняємо місцями рядки $1 і $2, щоб у стовпці $3 угорі не було нуля.'],
        [/Zeile (I{1,3}) durch \$([^$]+)\$ teilen: Das Pivotelement wird 1\./g, 'Ділимо рядок $1 на $$$2$$: ведучий елемент стає рівним 1.'],
        [/In Spalte (\d) Nullen erzeugen: \$/g, 'Отримуємо нулі в стовпці $1: $$'],
        [/Schritt (\d+) von (\d+): /g, 'Крок $1 з $2: '],
        // leontief: the sector letters of the table L, I, D → А, П, С (аграрний сектор, промисловість, сфера послуг)
        [/<th><\/th><th>L<\/th><th>I<\/th><th>D<\/th>/g, '<th></th><th>А</th><th>П</th><th>С</th>'],
        [/<tr><th>L<\/th><td>/g, '<tr><th>А</th><td>'], [/<tr><th>I<\/th><td>/g, '<tr><th>П</th><td>'], [/<tr><th>D<\/th><td>/g, '<tr><th>С</th><td>'],
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
