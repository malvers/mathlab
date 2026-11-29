/* js/buch-nl/integral.js — Dutch for the widgets of js/buch-integral.js.
 * Loaded by the Dutch editions right after js/buch-integral.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package nl2-prep (08.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('integral', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book nl-3 mathe13-nl:
        // book nl-7 mathefos12-nl:
        // stammfunktion, integral, zwischenflaeche (lb3): Stammfunktion = primitieve, bestimmtes Integral = bepaalde integraal,
        // Schnittstellen = snijpunten (x-waarden), Teilstücke = deelstukken; also the helpers these widgets need (Brouwer, nl-3, may
        // write the same strings: the merge keeps one copy)
        'Konstante $C$': 'Constante $C$', 'Schar von Stammfunktionen': 'Familie van primitieven', 'Die Funktion f': 'De functie f',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
            'Boven: primitieven F + C (de gekozen licht). Sleep het punt. Onder: f. De helling van F in het punt is precies de functiewaarde f(x₀).',
        'Bestimmtes Integral zwischen zwei Grenzen': 'Bepaalde integraal tussen twee grenzen',
        'Parabel und Gerade': 'Parabool en lijn', 'Kubik und Parabel': 'Derdegraadsfunctie en parabool', 'Sinus und Kosinus': 'Sinus en cosinus',
        'Funktionen': 'Functies', 'Fläche zwischen zwei Graphen': 'Oppervlakte tussen twee grafieken',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book nl-3 mathe13-nl:
        // book nl-7 mathefos12-nl:
        // stammfunktion
        ['$ · Stammfunktionen $F(x) = ', '$ · primitieven $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$, want $F\'(x) = f(x)$.'],
        ['Bei $x_0 = ', 'Bij $x_0 = '], ['$: Steigung von $F$ $= f(', '$: helling van $F$ $= f('], ['$, egal welches $C$.', '$, welke $C$ ook.'],
        // integral
        ['Teilstücke zwischen den Nullstellen: ', 'Deelstukken tussen de nulpunten: '],
        ['Flächeninhalt zwischen Graph und $x$-Achse: $A \\approx ', 'Oppervlakte tussen grafiek en $x$-as: $A \\approx '],
        [' · Das Integral ist kleiner, weil Flächen unter der Achse (rot) negativ zählen.', ' · De integraal is kleiner, omdat oppervlakten onder de as (rood) negatief tellen.'],
        [' · Achtung: $a > b$ dreht das Vorzeichen.', ' · Let op: $a > b$ keert het teken om.'],
        // zwischenflaeche
        ['$ · Schnittstellen: ', '$ · snijpunten: '], ['Zu wenige Schnittstellen im Bild.', 'Te weinig snijpunten in de figuur.'],
        // the rule /^Zu (?=\S)/ of js/buch-nl.js (the headers "Zu Solita …") has already turned "Zu wenige" into "Over wenige"
        ['Over wenige Schnittstellen im Bild.', 'Te weinig snijpunten in de figuur.'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-3 mathe13-nl:
        // book nl-7 mathefos12-nl:
    ]
});
