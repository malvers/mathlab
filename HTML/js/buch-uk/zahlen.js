/* js/buch-uk/zahlen.js — Ukrainian for the widgets of js/buch-zahlen.js.
 * Loaded by the Ukrainian editions right after js/buch-zahlen.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/zahlen.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('zahlen', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        // schaltung (the circuits are helpers of the module: CIRCUITS); Wechselschaltung = схема з прохідними вимикачами (сходова клітка)
        'Reihe (UND)': 'Послідовне (І)', 'Parallel (ODER)': 'Паралельне (АБО)', 'Wechselschaltung': 'Прохідні вимикачі',
        'Die Lampe leuchtet nur, wenn <b>beide</b> Schalter geschlossen sind.': 'Лампа світить лише тоді, коли <b>обидва</b> вимикачі замкнені.',
        'Die Lampe leuchtet, wenn <b>mindestens einer</b> der Schalter geschlossen ist.': 'Лампа світить, коли замкнений <b>хоча б один</b> вимикач.',
        'Treppenhaus: Jeder der beiden Schalter kann die Lampe ein- und ausschalten. Sie leuchtet, wenn beide Schalter <b>gleich</b> stehen.': 'Сходова клітка: кожен із двох вимикачів може вмикати й вимикати лампу. Вона світить, коли обидва вимикачі стоять <b>однаково</b>.',
        // book uk-11 mathegy9-uk:
        // zahlenbereiche (числові множини; the answers by the rules below)
        'Kleinster Bereich:': 'Найменша множина:', 'Nächste Zahl': 'Наступне число', 'DIE ZAHL': 'ЧИСЛО', 'Richtig!': 'Правильно!',
        'In welchen <b>kleinsten</b> Zahlenbereich gehört sie? Tippe auf einen Knopf oder ins Bild.': 'До якої <b>найменшої</b> числової множини воно належить? Натисни кнопку або торкнися рисунка.',
        // book uk-12 mathegy10-uk:
        // komplex (wb): Rechenart = дія, Betrag = модуль
        'Rechenart': 'Дія', 'Gaußsche Zahlenebene mit zwei komplexen Zahlen als Pfeile': 'Комплексна площина з двома комплексними числами у вигляді стрілок', 'Ergebnis': 'Результат',
        // book uk-18 mathefos11-uk:
        // schaltung (Schaltung = схема, Schalter umlegen = перемкнути вимикач, Quelle = джерело струму)
        'Schaltung': 'Схема', 'Schalter $a$ umlegen': 'Перемкнути вимикач $a$', 'Schalter $b$ umlegen': 'Перемкнути вимикач $b$',
        'Schalter a': 'Вимикач a', 'Schalter b': 'Вимикач b', 'Quelle': 'Джерело',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        // zahlenbereiche: why a number belongs to its set (helpers NUMS, SET_NAME)
        ['eine natürliche Zahl', 'натуральне число'], ['eine negative ganze Zahl', 'від’ємне ціле число'],
        ['ein Bruch, der keine ganze Zahl ist', 'дріб, який не є цілим числом'], ['periodisch: ', 'періодичний дріб: '],
        ['$ ist irrational: nicht abbrechend und nicht periodisch', '$ — ірраціональне число: нескінченний неперіодичний дріб'],
        ['$ ist irrational', '$ — ірраціональне число'],
        ['nicht abbrechend und nicht periodisch, also irrational', 'нескінченний неперіодичний дріб, отже, ірраціональне число'],
        ['$5$ ist keine Quadratzahl, also ist $\\sqrt{5}$ irrational', '$5$ не є квадратом натурального числа, тому $\\sqrt{5}$ — ірраціональне число'],
        ['der Betrag: ', 'модуль: '],
        ['natürliche Zahlen', 'натуральні числа'], ['ganze Zahlen', 'цілі числа'], ['rationale Zahlen', 'раціональні числа'], ['reelle Zahlen', 'дійсні числа'],
        // book uk-11 mathegy9-uk:
        // zahlenbereiche: the aria-label of the svg (a phrase), the pieces of the answers
        ['Zahlenbereiche als ineinander liegende Mengen: N in Z in Q in R', 'Числові множини, вкладені одна в одну: N у Z, Z у Q, Q у R'],
        ['. Damit liegt sie auch in jedem größeren Bereich.', '. Отже, воно належить і кожній більшій множині.'],
        ['. Tipp: ', '. Підказка: '], ['Lässt sie sich als Bruch schreiben?', 'Чи можна записати його у вигляді дробу?'], ['Rechne sie zuerst aus.', 'Спочатку обчисли його.'],
        // book uk-12 mathegy10-uk:
        // komplex: the conjugate in TeX, the modulus and the note under the product
        ['\\quad\\text{(an der reellen Achse gespiegelt)}', '\\quad\\text{(відображення відносно дійсної осі)}'], ['$ · Betrag $|z_1| = \\sqrt{', '$ · модуль $|z_1| = \\sqrt{'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird aus dem letzten Summanden eine reelle Zahl. Die Beträge multiplizieren sich, die Winkel addieren sich.',
            'Оскільки $\\mathrm{i}^2 = -1$, останній доданок стає дійсним числом. Модулі перемножуються, а кути додаються.'],
        // book uk-18 mathefos11-uk:
        // schaltung: the aria-label of the svg (a phrase, uk-8) and the line under the circuit (L is the lamp)
        ['Stromkreis mit zwei Schaltern und einer Lampe', 'Електричне коло з двома вимикачами й лампою'],
        ['Term: $L = ', 'Вираз: $L = '], ['$ · jetzt: $a = ', '$ · зараз: $a = '],
        // titelbildfos11: the aria-label of the cover (a phrase, as uk-13)
        ['Titelbild: zwei Geraden mit Schnittpunkt, eine Parabel, eine Funktion dritten Grades mit drei Nullstellen und ein Säulendiagramm',
            'Обкладинка: дві прямі, що перетинаються, парабола, функція третього степеня з трьома нулями та стовпчаста діаграма'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        // book uk-11 mathegy9-uk:
        // zahlenbereiche: "Richtig: 3 von 5" and the Ukrainian word order of the answers (die Zahl → «число», neuter)
        [/Richtig: (\d+) von (\d+)/g, 'Правильно: $1 із $2'],
        [/\$ liegt in \$(\\mathbb\{[NZQR]\})\$: /g, (m, k) => '$ належить множині $' + k + '$: '],
        [/Sie liegt zwar in \$(\\mathbb\{[NZQR]\})\$, aber es gibt einen <b>kleineren<\/b> Bereich\./g, (m, k) => 'Воно справді належить множині $' + k + '$, але є <b>менша</b> множина.'],
        [/^Nein, \$(.+?)\$ gehört nicht zu den (natürliche|ganze|rationale|reelle) Zahlen\./, (m, x, k) => 'Ні, $' + x + '$ не є ' + { 'natürliche': 'натуральним', 'ganze': 'цілим', 'rationale': 'раціональним', 'reelle': 'дійсним' }[k] + ' числом.'],
        // book uk-12 mathegy10-uk:
        // book uk-18 mathefos11-uk:
        // schaltung: "→ Lampe <b>an</b>" / "<b>aus</b>" (the rules run before the pieces)
        [/→ Lampe <b>an<\/b>/g, '→ лампа <b>світить</b>'], [/→ Lampe <b>aus<\/b>/g, '→ лампа <b>не світить</b>'],
    ]
});
