/* js/buch-uk/gy11.js — Ukrainian for the widgets of js/buch-gy11.js.
 * Loaded by the Ukrainian editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy11.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy11', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-20 mathegy11-uk:
        // kettenregel (lb1-3): Kettenregel = похідна складеної функції, äußere / innere Funktion = зовнішня / внутрішня функція
        'Äußere Funktion u(z)': 'Зовнішня функція u(z)', 'Innere Funktion v(x)': 'Внутрішня функція v(x)',
        'Verkettete Funktion mit Tangente an einem verschiebbaren Punkt': 'Складена функція з дотичною в точці, яку можна пересувати',
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-20 mathegy11-uk:
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung', 'Обкладинка: січні, що наближаються до дотичної, дотичні методу Ньютона на шляху до нуля функції, площина, яку протинає пряма, і стовпчики біноміального розподілу'],
        // kettenregel (lb1-3)
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$ &nbsp;·&nbsp; зовнішня $u(z) = '], ['$, innen $v(x) = ', '$, внутрішня $v(x) = '],
        ['An der Stelle $x_0 = ', 'У точці $x_0 = '], ['$ ist $v(x_0) = ', '$ маємо $v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$: там $f$ не визначена або не диференційовна. Тягни точку далі.'],
        ["$, also $f'(x_0) \\approx ", "$, отже, $f'(x_0) \\approx "],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0{,}0001$): $', '$. Перевірка за різницевим відношенням ($h = 0{,}0001$): $'],
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-20 mathegy11-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
