/* js/buch-uk/gy7.js — Ukrainian for the widgets of js/buch-gy7.js.
 * Loaded by the Ukrainian editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy7.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy7', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // the gy7 helpers outside every widget (BODY and the 3D stage; check.mjs gy7/*): "Würfel" (the cube) is a rule below, tied to the
        // seg button, because "Würfel" is also the die (гральний кубик) in other modules
        'Quader': 'Прямокутний паралелепіпед', 'Dreiecksprisma': 'Трикутна призма', 'Sechseckprisma': 'Шестикутна призма',
        'Quadratische Pyramide': 'Чотирикутна піраміда', 'Quadr. Pyramide': 'Чотирикутна піраміда', 'Dreieckspyramide': 'Трикутна піраміда',
        'Pyramidenstumpf': 'Зрізана піраміда', 'Tetraeder': 'Тетраедр', 'Oktaeder': 'Октаедр', 'Dodekaeder': 'Додекаедр', 'Ikosaeder': 'Ікосаедр',
        'Körper in 3D': 'Тривимірне тіло', 'Ziehen zum Drehen': 'Потягни, щоб повернути',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'Терези в рівновазі: ліворуч три скриньки x і дві гирі, праворуч одна скринька x і шість гир',
        // umstellen7 (eine Formel umstellen = виразити змінну з формули; the buttons "nach $b$" show only the letter, the label says what it is)
        'Rechteck': 'Прямокутник', 'Umfang': 'Периметр', 'Geschwindigkeit': 'Швидкість', 'Dichte': 'Густина', 'Pyramide': 'Піраміда', 'Formel': 'Формула',
        '⇄ Seiten tauschen': '⇄ Поміняти частини місцями', 'umstellen nach': 'Виразити', 'Nächster Schritt': 'Наступний крок', 'Von vorn': 'Спочатку',
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', 'Готово. На числах: '], ['. Probe: ', '. Перевірка: '], ['Stahl, $', 'Сталь, $'], ['Wasser, $', 'Вода, $'],
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // BODY: the cube on its seg button
        [/(data-v="wuerfel">)Würfel(?=<)/g, '$1Куб'],
        // umstellen7: area S, perimeter P, base area S_осн as in the chapter texts (uk-1, uk-2), units in Cyrillic; tied to the markup of its output
        [/^[\s\S]*class="um7-row[\s\S]*$/, s => s.replace(/(?<![\\A-Za-z])A(?![A-Za-z])/g, 'S').replace(/(?<![\\A-Za-z])u(?![A-Za-z])/g, 'P')
            .replace(/(?<![\\A-Za-z])G(?![A-Za-z])/g, 'S_{\\text{осн}}')
            .replace(/\\text\{(cm|km|h|g)\}/g, (m, u) => '\\text{' + ({ cm: 'см', km: 'км', h: 'год', g: 'г' })[u] + '}')],
        // umstellen7: the instruction, the buttons "nach $b$" → "$b$" (the base area of the pyramid S_осн)
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g,
            'Вирази $$$2$$ з формули $$$1$$: виконуй ту саму дію з <b>обома</b> частинами, доки $$$3$$ не залишиться окремо.'],
        [/(<button type="button" data-v="G">)nach \$G\$(?=<\/button>)/g, '$1$$S_{\\text{осн}}$$'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(?=<\/button>)/g, '$1$2'],
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    ]
});
