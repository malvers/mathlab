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
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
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
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs lgs/*)
        // book uk-10 mathegy8-uk:
        // book uk-13 mathe11-uk:
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
