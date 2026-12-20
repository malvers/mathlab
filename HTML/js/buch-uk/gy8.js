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
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
    ]
});
