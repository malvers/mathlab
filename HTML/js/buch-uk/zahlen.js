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
        // NUMS, SET_NAME, CIRCUITS of zahlenbereiche / schaltung (uk-12; GY 10 loads the module for komplex, the widgets are not on its pages)
        'eine negative ganze Zahl': 'від’ємне ціле число', 'ein Bruch, der keine ganze Zahl ist': 'дріб, який не є цілим числом',
        '$\\sqrt{2}$ ist irrational: nicht abbrechend und nicht periodisch': '$\\sqrt{2}$ — ірраціональне: нескінченний неперіодичний десятковий дріб',
        '$\\pi = 3{,}14159\\ldots$ ist irrational': '$\\pi = 3{,}14159\\ldots$ — ірраціональне', 'nicht abbrechend und nicht periodisch, also irrational': 'нескінченний і неперіодичний, отже, ірраціональне',
        '$5$ ist keine Quadratzahl, also ist $\\sqrt{5}$ irrational': '$5$ не є квадратом цілого числа, тому $\\sqrt{5}$ ірраціональне', 'der Betrag: $|-12| = 12$': 'модуль: $|-12| = 12$',
        'natürliche Zahlen': 'натуральні числа', 'ganze Zahlen': 'цілі числа', 'rationale Zahlen': 'раціональні числа', 'reelle Zahlen': 'дійсні числа',
        'Reihe (UND)': 'Послідовно (І)', 'Parallel (ODER)': 'Паралельно (АБО)', 'Wechselschaltung': 'Прохідний вимикач',
        'eine natürliche Zahl': 'натуральне число',
        // book uk-11 mathegy9-uk:
        // book uk-12 mathegy10-uk:
        // komplex (wb): Rechenart = дія, Betrag = модуль
        'Rechenart': 'Дія', 'Gaußsche Zahlenebene mit zwei komplexen Zahlen als Pfeile': 'Комплексна площина з двома комплексними числами у вигляді стрілок', 'Ergebnis': 'Результат',
        // book uk-18 mathefos11-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        // CIRCUITS of schaltung (uk-12): the three sentences (with <b>)
        ['Die Lampe leuchtet nur, wenn <b>beide</b> Schalter geschlossen sind.', 'Лампа світить, лише коли <b>обидва</b> вимикачі замкнені.'],
        ['Die Lampe leuchtet, wenn <b>mindestens einer</b> der Schalter geschlossen ist.', 'Лампа світить, коли замкнений <b>хоча б один</b> із вимикачів.'],
        ['Treppenhaus: Jeder der beiden Schalter kann die Lampe ein- und ausschalten. Sie leuchtet, wenn beide Schalter <b>gleich</b> stehen.',
            'Сходова клітка: кожен із двох вимикачів може вмикати й вимикати лампу. Вона світить, коли обидва вимикачі стоять <b>однаково</b>.'],
        // book uk-11 mathegy9-uk:
        // book uk-12 mathegy10-uk:
        // komplex: the conjugate in TeX, the modulus and the note under the product
        ['\\quad\\text{(an der reellen Achse gespiegelt)}', '\\quad\\text{(відображення відносно дійсної осі)}'], ['$ · Betrag $|z_1| = \\sqrt{', '$ · модуль $|z_1| = \\sqrt{'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird aus dem letzten Summanden eine reelle Zahl. Die Beträge multiplizieren sich, die Winkel addieren sich.',
            'Оскільки $\\mathrm{i}^2 = -1$, останній доданок стає дійсним числом. Модулі перемножуються, а кути додаються.'],
        // book uk-18 mathefos11-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        // book uk-11 mathegy9-uk:
        // book uk-12 mathegy10-uk:
        // book uk-18 mathefos11-uk:
    ]
});
