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
        // streuung (Streuung = розсіяння, Varianz = дисперсія, Spannweite = розмах; the towns keep the widget's Latin A and B, as the chapter text)
        'Stadt am Meer': 'Місто біля моря', 'Stadt im Binnenland': 'Місто в глибині материка',
        'A · STADT AM MEER': 'A · МІСТО БІЛЯ МОРЯ', 'B · STADT IM BINNENLAND': 'B · МІСТО В ГЛИБИНІ МАТЕРИКА',
        'Monatsmittel in °C': 'Середня за місяць, °C', 'Spannweite': 'Розмах', 'Varianz $s^2$': 'Дисперсія $s^2$',
        'Gleiches Jahresmittel, ganz anderes Klima. Der helle Streifen reicht von $\\bar{x} - s$ bis $\\bar{x} + s$. Modellwerte, keine Messdaten.':
            'Однакова середньорічна температура, зовсім різний клімат. Світла смуга тягнеться від $\\bar{x} - s$ до $\\bar{x} + s$. Модельні значення, а не результати вимірювань.',
        // histogramm (Klasse = інтервал групування)
        'absolute Häufigkeit': 'абсолютна частота', 'relative Häufigkeit': 'відносна частота', 'Häufigkeit': 'Частота',
        'Klassenbreite': 'Ширина інтервалу', 'Erste Klasse ab': 'Перший інтервал від', 'Körpergröße in cm': 'Зріст, см',
        'Sehr schmale Klassen zeigen fast nur Einzelwerte, sehr breite verwischen alles. Dazwischen erkennt man die Form der Verteilung.':
            'Дуже вузькі інтервали показують майже лише окремі значення, дуже широкі все розмивають. Між ними видно форму розподілу.',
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
        // mittelwerte
        ['Geordnet ($n = ', 'Упорядковано ($n = '], ['keiner (jeder Wert kommt nur einmal vor)', 'немає (кожне значення трапляється лише раз)'],
        // achsentrick
        ['Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.',
            'Виторг <b>подвоївся</b>. Правий малюнок удвічі вищий, але й удвічі ширший.'],
        ['Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.',
            'Око порівнює площі: $2 \\cdot 2 = 4$, тож малюнок здається <b>учетверо</b> більшим. А намальований як тіло — навіть у $2^3 = 8$ разів.'],
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // streuung, histogramm: the aria-labels of the pictures
        ['Zwei Datenreihen mit gleichem Mittelwert und unterschiedlicher Streuung', 'Два ряди даних з однаковим середнім і різним розсіянням'],
        ['Histogramm der Körpergrößen', 'Гістограма зросту'],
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
        // mittelwerte: minutes in Cyrillic, "und" between several modes
        [/(\d) und (?=[\d und]*\d min)/g, '$1 і '], [/(\d|\$) min(?![A-Za-z])/g, '$1 хв'],
        // achsentrick: how many times higher the last column looks, and the real increase
        [/Mitglieder eines Sportvereins\. Die letzte Säule <b>wirkt<\/b> ([\d,]+)-mal so hoch wie die erste\./, (m, n) => 'Члени спортивного клубу. Останній стовпчик <b>здається</b> у ' + n + ' ' +
            BuchUK.plural(n, 'раз', 'рази', 'разів', 'раза') + ' вищим за перший.'],
        [/Tatsächlich: (\$[^$]*\$), also ein Plus von ([\d,]+) %\./, (m, q, p) => 'Насправді: ' + q + ', тобто зростання на ' + p + ' %.'],
        // book uk-9 mathegy7-uk:
        // book uk-11 mathegy9-uk:
        // streuung: kelvin in Cyrillic in the table cells ("11 K", "15,69 K²"); histogramm: the slider values "5 cm" and the line under the picture
        [/(\d) K(²?)(?=<|$)/g, '$1 К$2'],
        // streuung: the slider label by a rule, because spannweiteos9 (os9, uk-5) has the same German label for its group Б
        [/(<label for="b-r\d+">)Streuung von B(?=<\/label>)/g, '$1Розсіяння міста B'],
        [/(^|>)(\d+(?:,\d+)?) cm(?=$|<)/g, '$1$2 см'],
        [/(\d+) Klassen der Breite (\d+) cm · häufigste Klasse (\$[^$]*\$) mit (\d+) von (\d+) Werten \(([^)]*)\)/g,
            (m, n, w, iv, c, all, p) => n + ' ' + BuchUK.plural(n, 'інтервал', 'інтервали', 'інтервалів') + ' завширшки ' + w + ' см · найчастіший інтервал ' + iv + ': ' + c + ' із ' + all + ' значень (' + p + ')'],
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
