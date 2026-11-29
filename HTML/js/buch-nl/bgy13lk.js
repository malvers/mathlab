/* js/buch-nl/bgy13lk.js — Dutch for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Dutch editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl2-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('bgy13lk', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // LEO (leontief): the three sectors; the short letters L, I, D of the table stay and are explained by a phrase of nl-5
        'Landwirtschaft': 'Landbouw', 'Industrie': 'Industrie', 'Dienstleistung': 'Dienstverlening',
        // UEB (uebergang): the stages of the beetle and the three providers
        'Eier': 'Eieren', 'Larven': 'Larven', 'Käfer': 'Kevers', 'Anbieter A': 'Aanbieder A', 'Anbieter B': 'Aanbieder B', 'Anbieter C': 'Aanbieder C',
        // book nl-5 mathe13lk-nl:
        // the cover of the start page (titelbildbgy13lk)
        'Titelbild: Trapeze unter einer Kurve, eine Glockenkurve mit rotem Ablehnungsbereich, ein Kreislauf Ei, Larve, Käfer':
            'Omslagafbeelding: trapezia onder een kromme, een klokkromme met een rood kritiek gebied, een kringloop ei, larve, kever',
        // biquadratisch (lb7-1): biquadratische Gleichung = bikwadratische vergelijking, Substitution = substitutie
        'Koeffizient $p$': 'Coëfficiënt $p$', 'Koeffizient $q$': 'Coëfficiënt $q$', 'Keine Lösung': 'Geen oplossing', 'Eine Lösung': 'Eén oplossing',
        'Die Parabel h(z) = z² + p·z + q mit ihren Nullstellen': 'De parabool h(z) = z² + p·z + q met haar nulpunten',
        'Der Graph von f(x) = x⁴ + p·x² + q mit seinen Nullstellen': 'De grafiek van f(x) = x⁴ + p·x² + q met zijn nulpunten',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // book nl-5 mathe13lk-nl:
        // biquadratisch (the widget computes p²/4 − q, which is D/4 of the abc-formule)
        [' = 0$ wird mit $z = x^2$ zu $z^2', ' = 0$ wordt met $z = x^2$ tot $z^2'], ['$, Diskriminante $\\tfrac{p^2}{4} - q = ', '$, $\\tfrac{D}{4} = \\tfrac{p^2}{4} - q = '],
        [' liefert $x = \\pm', ' geeft $x = \\pm'], [' liefert $x = 0$', ' geeft $x = 0$'], [' liefert nichts, denn $x^2$ ist nie negativ', ' geeft niets, want $x^2$ is nooit negatief'],
        ['keine Lösung $z$, die Diskriminante ist negativ', 'geen oplossing $z$, de discriminant is negatief'], [' Lösungen', ' oplossingen'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-5 mathe13lk-nl:
    ]
});
