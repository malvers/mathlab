/* js/buch-uk/daten.js — Ukrainian for the widgets of js/buch-daten.js.
 * Loaded by the Ukrainian editions right after js/buch-daten.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/daten.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('daten', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book uk-3 mathe7-uk:
        // achsentrick (Säulendiagramm = стовпчаста діаграма)
        'Abgeschnittene Achse': 'Обрізана вісь', 'Bild statt Balken': 'Малюнок замість стовпчиків', 'Achse beginnt bei': 'Вісь починається з', 'Trick': 'Прийом',
        'Säulendiagramm Mitglieder eines Sportvereins': 'Стовпчаста діаграма: члени спортивного клубу',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': 'Два знаки грошей, другий удвічі вищий і вдвічі ширший',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
            'Вісь починається не з нуля. Для стовпчиків це завжди вводить в оману, бо око порівнює їхні висоти. На лінійних діаграмах вісь часто починають не з нуля, але тоді з чітким знаком розриву.',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': 'Вісь від нуля: висоти можна чесно порівнювати.',
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book uk-3 mathe7-uk:
        // achsentrick
        ['Tatsächlich: $', 'Насправді: $'],
        ['Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.',
            'Виторг <b>подвоївся</b>. Правий малюнок удвічі вищий, але й удвічі ширший.'],
        ['Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.',
            'Око порівнює площі: $2 \\cdot 2 = 4$, тож малюнок здається <b>учетверо</b> більшим. А намальований як тіло — навіть у $2^3 = 8$ разів.'],
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book uk-3 mathe7-uk:
        // achsentrick: "Die letzte Säule <b>wirkt</b> 3,7-mal so hoch" (a fraction takes «раза»), "also ein Plus von 6,1 %", "100 Mio. €"
        [/Mitglieder eines Sportvereins\. Die letzte Säule <b>wirkt<\/b> ([\d,]+)-mal so hoch wie die erste\./g, (m, v) =>
            'Члени спортивного клубу. Останній стовпчик <b>здається</b> в ' + v + ' ' + (/,/.test(v) ? 'раза' : BuchUK.plural(v, 'раз', 'рази', 'разів')) + ' вищим за перший.'],
        [/\$, also ein Plus von ([\d,]+) %\./g, '$$, тобто зростання на $1 %.'],
        [/(\d+) Mio\. €/g, '$1 млн €'],
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
