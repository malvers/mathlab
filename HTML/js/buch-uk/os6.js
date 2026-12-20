/* js/buch-uk/os6.js — Ukrainian for the widgets of js/buch-os6.js.
 * Loaded by the Ukrainian editions right after js/buch-os6.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/os6.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('os6', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs os6/*)
        // TANS (tangramos6): the names of the seven tans (lower case as in German, the square and the parallelogram as words of gy6)
        'großes Dreieck': 'великий трикутник', 'mittleres Dreieck': 'середній трикутник', 'kleines Dreieck': 'малий трикутник', 'Quadrat': 'Квадрат',
        'Parallelogramm': 'Паралелограм',
        // book uk-1 mathe5-uk:
        // wuerfelbauos6: тіло з кубиків, план споруди (вигляд згори з висотами), вигляд спереду / справа; об’єм, площа поверхні
        'Treppe': 'Сходинки', 'Turm': 'Вежа', 'Mauer': 'Стіна', 'Selbst bauen': 'Своя споруда', 'Körper': 'Тіло', 'vorne': 'спереду',
        'Körper aus Würfeln im Schrägbild': 'Тіло з кубиків на об’ємному рисунку', 'Bauplan: Draufsicht mit den Höhen': 'План: вигляд згори з висотами',
        'Bauplan': 'План', 'von vorn': 'вигляд спереду', 'von rechts': 'вигляд справа', 'Neu': 'Спочатку',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'Натисни на клітинку плану: число показує, скільки кубиків там стоїть один на одному (до 3, потім знову 0). Довжина ребра 1 см.',
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book uk-1 mathe5-uk:
        // book uk-2 mathe6-uk:
        // titelbildos6 (the cover)
        ['Titelbild: ein Tangram-Quadrat aus sieben Teilen, ein Kreis mit drei farbigen Vierteln, ein Zahlenstrahl, der Turm von Hanoi und ein Körper aus Würfeln',
            'Обкладинка: квадрат танграму із семи частин, круг із трьома кольоровими чвертями, числовий промінь, Ханойська вежа й тіло з кубиків'],
        // book uk-3 mathe7-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book uk-1 mathe5-uk:
        // wuerfelbauos6: "<b>7</b> кубиків · об’єм $7\text{ см}^3$ · площа поверхні $30\text{ см}^2$"
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, (m, n) => '<b>' + n + '</b> ' + BuchUK.plural(n, 'кубик', 'кубики', 'кубиків') + ' · об’єм $'],
        [/\$ · Oberfläche \$/g, '$$ · площа поверхні $$'], [/\\text\{ ?cm\}/g, '\\text{ см}'],
        // book uk-2 mathe6-uk:
        // book uk-3 mathe7-uk:
    ]
});
