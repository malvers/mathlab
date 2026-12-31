/* js/buch-uk/lgs.js — Ukrainian for the widgets of js/buch-lgs.js.
 * Loaded by the Ukrainian editions right after js/buch-lgs.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/lgs.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('lgs', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs lgs/*)
        // book uk-10 mathegy8-uk:
        // geraden (Lösung = розв’язок; 'Beispiel' is an engine word)
        'eine Lösung': 'один розв’язок', 'keine Lösung': 'розв’язків немає', 'unendlich viele': 'безліч розв’язків',
        // book uk-13 mathe11-uk:
        // matrizen, pagerank ('10 Schritte' as in gy11lk.js, which this book does not load)
        'mit $r =$': 'з $r =$', 'Neue Matrizen': 'Нові матриці', 'Wähle eine Rechnung.': 'Вибери дію.', '1 Schritt': '1 крок', '10 Schritte': '10 кроків',
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // gauss (lb2): Zeilenumformung = перетворення рядків, Stufenform = східчастий вигляд, Pivot = ведучий елемент; rows I, II, III
        'Ausführen': 'Виконати', 'Nächster Schritt': 'Наступний крок', 'Neues LGS': 'Нова система',
        'Zeile + k · Zeile': 'рядок + k · рядок', 'Zeile · k': 'рядок · k', 'tauschen': 'поміняти місцями', 'Zielzeile': 'Рядок, що змінюється', 'zweite Zeile': 'Другий рядок', 'Faktor k': 'Множник k',
        'Ziel I': 'змінити I', 'Ziel II': 'змінити II', 'Ziel III': 'змінити III', 'mit I': 'з I', 'mit II': 'з II', 'mit III': 'з III',
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs lgs/*)
        // book uk-10 mathegy8-uk:
        // geraden (the aria label of the plot only matches as a phrase)
        ['Gleichung I ist fest: $x + y = 4$. Verändere Gleichung II: $a\\,x + b\\,y = c$.', 'Рівняння I незмінне: $x + y = 4$. Змінюй рівняння II: $a\\,x + b\\,y = c$.'],
        ['Zwei Geraden', 'Дві прямі'], ['Gleichung II lautet $0 = 0$, sie schränkt nichts ein.', 'Рівняння II має вигляд $0 = 0$, воно нічого не обмежує.'],
        ['Gleichung II lautet $0 = ', 'Рівняння II має вигляд $0 = '], ['$: ein Widerspruch, keine Lösung.', '$ — суперечність, розв’язків немає.'],
        ['<b>Genau eine Lösung</b>: Die Geraden schneiden sich in $S(', '<b>Один розв’язок</b>: прямі перетинаються в точці $S('],
        ['<b>Unendlich viele Lösungen</b>: Beide Gleichungen beschreiben dieselbe Gerade.', '<b>Безліч розв’язків</b>: обидва рівняння задають ту саму пряму.'],
        ['<b>Keine Lösung</b>: Die Geraden sind parallel und verschieden.', '<b>Розв’язків немає</b>: прямі паралельні й різні.'],
        // book uk-13 mathe11-uk:
        // matrizen, pagerank (the aria-label of an SVG only matches as a phrase; Format = розмір m × n)
        ['Gleiche Stellen werden addiert.', 'Додаються елементи, що стоять на однакових місцях.'], ['Gleiche Stellen werden subtrahiert.', 'Віднімаються елементи, що стоять на однакових місцях.'],
        ['Jeder Eintrag wird mit $r$ multipliziert.', 'Кожен елемент множиться на $r$.'],
        ['Aus Zeilen werden Spalten: aus einer $2 \\times 3$- wird eine $3 \\times 2$-Matrix.', 'Рядки стають стовпцями: з матриці розміру $2 \\times 3$ виходить матриця розміру $3 \\times 2$.'],
        ['Summe: $', 'Сума: $'], ['Vier Webseiten und ihre Links', 'Чотири вебсторінки та їхні посилання'],
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // gauss (lb2)
        ['Fertig: $x = ', 'Готово: $x = '],
        ['Stufenform erreicht. Jetzt kannst du von unten nach oben einsetzen oder mit „Nächster Schritt“ weiter umformen (Gauß-Jordan).',
            'Східчастий вигляд отримано. Тепер можна підставляти знизу вгору або перетворювати далі кнопкою «Наступний крок» (метод Гаусса — Жордана).'],
        ['Wähle eine Umformung und führe sie aus, oder lass dir mit „Nächster Schritt“ helfen.', 'Вибери перетворення й виконай його або скористайся підказкою «Наступний крок».'],
        ['Wähle zwei verschiedene Zeilen.', 'Вибери два різні рядки.'], ['Gib für $k$ eine Zahl ein, z. B. -2 oder 1/3.', 'Введи число для $k$, напр. -2 або 1/3.'],
        ['Mit $0$ multiplizieren ist keine Äquivalenzumformung.', 'Множення на $0$ — не рівносильне перетворення.'],
        ['Eine Zeile zu sich selbst zu addieren ändert die Lösungsmenge. Wähle eine andere Zeile.', 'Якщо додати рядок до самого себе, зміниться множина розв’язків. Вибери інший рядок.'],
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs lgs/*)
        // book uk-10 mathegy8-uk:
        // book uk-13 mathe11-uk:
        // pagerank: "Schritt 3:" above the vector
        [/Schritt (\d+):/g, 'Крок $1:'],
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // gauss (lb2): "In Spalte 2 gibt es keinen Pivot mehr: …"
        [/In Spalte (\d) gibt es keinen Pivot mehr: Das LGS hat keine oder unendlich viele Lösungen\./g,
            'У стовпці $1 більше немає ведучого елемента: система не має розв’язків або має їх безліч.'],
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
