/* js/buch-uk/gy11lk.js — Ukrainian for the widgets of js/buch-gy11lk.js.
 * Loaded by the Ukrainian editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy11lk.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy11lk', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // the examples of epsdelta, stetigkeit, linapprox ("x² bei 1" = «x² у точці 1»), the products of verflechtung
        // ("Classic" and "Mix" stay as product names; Zartbitter / Vollmilch = чорний / молочний шоколад)
        'x² bei 1': 'x² у точці 1', '(x² − 4)/(x − 2) bei 2': '(x² − 4)/(x − 2) у точці 2', 'sin x / x bei 0': 'sin x / x у точці 0', '√x bei 4': '√x у точці 4',
        'Sprung bei 0': 'стрибок у точці 0', 'zwei Parabel- und Geradenstücke': 'частини параболи й прямої', 'Parameter $a$': 'Параметр $a$',
        'Gerade und Wurzel': 'пряма й корінь', 'Lücke füllen': 'заповнити «дірку»', 'Funktionswert $b$ an der Stelle 1': 'Значення функції $b$ у точці 1',
        'eˣ bei 0': 'eˣ у точці 0', 'sin x bei 0': 'sin x у точці 0', 'ln x bei 1': 'ln x у точці 1',
        'Kakao': 'Какао', 'Zucker': 'Цукор', 'Milch': 'Молоко', 'Zartbitter': 'Чорний', 'Vollmilch': 'Молочний', 'Classic': 'Classic', 'Mix': 'Mix',
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
        // titelbildgy11lk (start page): an SVG aria-label only matches as a phrase
        ['Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz', 'Обкладинка: крива з дотичною, епсилон-дельта-смуга навколо точки й ітерація нерухомої точки у вигляді павутиння'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
    ]
});
