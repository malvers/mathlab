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
        // book uk-5 mathe9-uk:
        // mittelwerte (Mittelwert = середнє арифметичне, short «Середнє» in the picture; Median = медіана, Modalwert = мода, Ausreißer = викид)
        'Ausreißer dazu (75 min)': 'Додати викид (75 хв)', 'Ausreißer weg': 'Прибрати викид', 'Fahrzeit in min': 'Час у дорозі, хв',
        'Median': 'Медіана', 'Mittelwert': 'Середнє', 'Modalwert': 'Мода',
        'Punktdiagramm der Fahrzeiten mit Median und Mittelwert': 'Точкова діаграма часу в дорозі з медіаною й середнім',
        'Zieh die Punkte. Ein einzelner weiter Weg verschiebt den Mittelwert deutlich, den Median kaum.':
            'Тягни точки. Одна-єдина довга дорога помітно зсуває середнє арифметичне, а медіану — майже ні.',
        // achsentrick
        'Abgeschnittene Achse': 'Обрізана вісь', 'Bild statt Balken': 'Малюнок замість стовпчика', 'Trick': 'Хитрість', 'Achse beginnt bei': 'Вісь починається з',
        'Säulendiagramm Mitglieder eines Sportvereins': 'Стовпчаста діаграма: члени спортивного клубу',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': 'Два символи грошей, другий удвічі вищий і вдвічі ширший',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
            'Вісь починається не з нуля. Зі стовпчиками це завжди вводить в оману, бо око порівнює їхні висоти. На лінійних діаграмах пізніший початок осі звичний, але тоді з чітким знаком розриву.',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': 'Вісь із нуля: висоти можна чесно порівнювати.',
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book uk-3 mathe7-uk:
        // book uk-5 mathe9-uk:
        // mittelwerte
        ['Geordnet ($n = ', 'Упорядковано ($n = '], ['keiner (jeder Wert kommt nur einmal vor)', 'немає (кожне значення трапляється лише раз)'],
        // achsentrick
        ['Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.',
            'Виторг <b>подвоївся</b>. Правий малюнок удвічі вищий, але й удвічі ширший.'],
        ['Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.',
            'Око порівнює площі: $2 \\cdot 2 = 4$, малюнок здається <b>учетверо</b> більшим. А якщо намалювати його об’ємним тілом, то навіть у $2^3 = 8$ разів.'],
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs daten/*)
        // book uk-3 mathe7-uk:
        // book uk-5 mathe9-uk:
        // mittelwerte: minutes in Cyrillic, "und" between several modes
        [/(\d) und (?=[\d und]*\d min)/g, '$1 і '], [/(\d|\$) min(?![A-Za-z])/g, '$1 хв'],
        // achsentrick: how many times higher the last column looks, and the real increase
        [/Mitglieder eines Sportvereins\. Die letzte Säule <b>wirkt<\/b> ([\d,]+)-mal so hoch wie die erste\./, (m, n) => 'Члени спортивного клубу. Останній стовпчик <b>здається</b> у ' + n + ' ' +
            BuchUK.plural(n, 'раз', 'рази', 'разів', 'раза') + ' вищим за перший.'],
        [/Tatsächlich: (\$[^$]*\$), also ein Plus von ([\d,]+) %\./, (m, q, p) => 'Насправді: ' + q + ', тобто зростання на ' + p + ' %.'],
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
