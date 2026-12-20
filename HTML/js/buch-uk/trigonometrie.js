/* js/buch-uk/trigonometrie.js — Ukrainian for the widgets of js/buch-trigonometrie.js.
 * Loaded by the Ukrainian editions right after js/buch-trigonometrie.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/trigonometrie.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('trigonometrie', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // book uk-5 mathe9-uk:
        // pyramidekegel (Seitenhöhe = апофема, Seitenkante = бічне ребро, Mantellinie = твірна s as the widget writes it,
        // Öffnungswinkel = кут розхилу конуса; 'Quadratische Pyramide', 'Körper', 'Grundkante $a$', 'Höhe $h$' as in gy7)
        'Quadratische Pyramide': 'Чотирикутна піраміда', 'Kegel': 'Конус', 'Körper': 'Тіло', 'Grundkante $a$': 'Ребро основи $a$', 'Höhe $h$': 'Висота $h$',
        'Radius $r$': 'Радіус $r$', 'Höhe – Seitenhöhe': 'Висота – апофема', 'Höhe – Seitenkante': 'Висота – бічне ребро', 'Höhe – Mantellinie': 'Висота – твірна',
        'Rechtwinkliges Dreieck': 'Прямокутний трикутник',
        'Schrägbild einer quadratischen Pyramide mit einem rechtwinkligen Dreieck': 'Об’ємний рисунок правильної чотирикутної піраміди з прямокутним трикутником',
        'Schrägbild eines Kegels mit einem rechtwinkligen Dreieck': 'Об’ємний рисунок конуса з прямокутним трикутником',
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // book uk-5 mathe9-uk:
        // pyramidekegel
        ['Seitenhöhe $h_s = \\sqrt{h^2', 'Апофема $h_s = \\sqrt{h^2'], ['Neigungswinkel der Seitenfläche: $', 'Кут нахилу бічної грані: $'],
        ['Seitenkante $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$ mit der Diagonale $d = a\\sqrt2 \\approx ', 'Бічне ребро $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$, де діагональ основи $d = a\\sqrt2 \\approx '],
        ['Neigungswinkel der Seitenkante: $', 'Кут нахилу бічного ребра: $'], ['Volumen $V = \\tfrac13', 'Об’єм $V = \\tfrac13'],
        ['$ · Oberfläche $O = a^2 + 4 \\cdot \\tfrac12 a h_s = a^2 + 2a\\,h_s \\approx ', '$ · площа повної поверхні $S_\\text{повн} = a^2 + 4 \\cdot \\tfrac12 a h_s = a^2 + 2a\\,h_s \\approx '],
        ['Mantellinie $s = \\sqrt{h^2 + r^2}', 'Твірна $s = \\sqrt{h^2 + r^2}'], ['halber Öffnungswinkel: $', 'половина кута розхилу: $'],
        ['$ · Öffnungswinkel $2\\delta', '$ · кут розхилу $2\\delta'], ['$ · Mantel $M = \\pi r s', '$ · бічна поверхня $S_\\text{біч} = \\pi r s'],
        ['$ · Oberfläche $O = \\pi r^2 + \\pi r s', '$ · повна поверхня $S_\\text{повн} = \\pi r^2 + \\pi r s'],
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
