/* js/buch-uk/analysis.js — Ukrainian for the widgets of js/buch-analysis.js.
 * Loaded by the Ukrainian editions right after js/buch-analysis.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/analysis.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('analysis', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // grenzwert (lb1-1): Grenzwert = границя, waagerechte / senkrechte Asymptote = горизонтальна / вертикальна асимптота,
        // Loch = виколота точка («дірка»), Annäherung = наближення
        'Annäherung, Schritt $k$': 'Наближення, крок $k$', 'Graph mit Annäherung an einen Grenzwert': 'Графік із наближенням до границі',
        'Annäherung:': 'Наближення:', 'Richtung': 'Напрям',
        // sekante, ableitungsgraph (lb1-2): Sekante = січна, Tangente = дотична, Steigung = кутовий коефіцієнт, f′ = «f штрих»
        'Abstand $h$ von $P$ zu $Q$': 'Відстань $h$ від $P$ до $Q$', 'Tangente zeigen': 'Показати дотичну', 'Tangente ausblenden': 'Сховати дотичну',
        'Sekante durch P und Q nähert sich der Tangente': 'Січна через P і Q наближається до дотичної',
        'Ganzen Graphen von f′ zeigen': 'Показати весь графік f′', 'Spur löschen': 'Стерти слід',
        'Oben: f mit Tangente. Ziehe den Punkt P. Unten: Jede Tangentensteigung wird zu einem Punkt des Graphen von f′.':
            'Угорі: f із дотичною. Тягни точку P. Унизу: кожен кутовий коефіцієнт дотичної стає точкою графіка f′.',
        'Graph von f mit Tangente': 'Графік f із дотичною', 'Graph der Ableitung f Strich': 'Графік похідної f штрих',
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // grenzwert (lb1-1)
        ['$x$ links', '$x$ зліва'], ['$x$ rechts', '$x$ справа'],
        ['links gegen $-\\infty$, rechts gegen $+\\infty$: kein Grenzwert, senkrechte Asymptote $x = 1$',
            'зліва прямує до $-\\infty$, справа — до $+\\infty$: границі немає, вертикальна асимптота $x = 1$'],
        ['wächst über alle Grenzen: $f(x) \\to \\infty$, kein Grenzwert', 'необмежено зростає: $f(x) \\to \\infty$, границі немає'],
        ['An der Stelle $x = 1$ ist $f$ nicht definiert, der Graph hat dort ein Loch. Der Grenzwert existiert trotzdem: Kürzen gibt $',
            'У точці $x = 1$ функція $f$ не визначена, графік має там виколоту точку («дірку»). Проте границя існує: після скорочення маємо $'],
        ['Bei $x = 0$ ist $f$ nicht definiert. Die Werte kommen trotzdem beliebig nah an 1 heran.', 'При $x = 0$ функція $f$ не визначена. Проте значення як завгодно близько підходять до 1.'],
        ['Der Graph pendelt um die $x$-Achse, die Ausschläge werden immer kleiner.', 'Графік коливається навколо осі $x$, і розмах коливань стає дедалі меншим.'],
        ['Waagerechte Asymptote: $y = ', 'Горизонтальна асимптота: $y = '],
        // sekante, ableitungsgraph (lb1-2)
        ['$ mit $h = ', '$ при $h = '], ['Sekantensteigung (Differenzenquotient): $', 'Кутовий коефіцієнт січної (різницеве відношення): $'],
        ['Tangentensteigung: $f', 'Кутовий коефіцієнт дотичної: $f'], ['· Für $h \\to 0$ wird aus der Sekante die Tangente.', '· При $h \\to 0$ січна стає дотичною.'],
        ['· Mach $h$ kleiner.', '· Зменш $h$.'], ['$ · Steigung in $P', '$ · кутовий коефіцієнт у точці $P'],
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // grenzwert (lb1-1): "$f(x) = …$ für $x \to 1$" → "$f(x) = …$ при $x \to 1$"
        [/(<p style="margin:0 0 8px">)(\$[^$]*\$) für (\$[^$]*\$)(<\/p>)/g, '$1$2 при $3$4'],
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
