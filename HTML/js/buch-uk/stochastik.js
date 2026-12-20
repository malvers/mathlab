/* js/buch-uk/stochastik.js — Ukrainian for the widgets of js/buch-stochastik.js.
 * Loaded by the Ukrainian editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/stochastik.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('stochastik', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // book uk-4 mathe8-uk:
        // the stochastik helpers outside every widget (treeSVG, the event sets of VOPS / VPRE; check.mjs stochastik/*)
        'Baumdiagramm': 'Дерево ймовірностей',
        // baum (Urne = урна, Zug = вибір, mit / ohne Zurücklegen = з поверненням / без повернення; 'Rot' as gy6, the engine's 'Blau' is 'Синя';
        // the tree letters R/B → Ч/С are rules below)
        'Rot': 'Червона', 'eine rote Kugel weniger': 'на одну червону кульку менше', 'eine rote Kugel mehr': 'на одну червону кульку більше',
        'eine blaue Kugel weniger': 'на одну синю кульку менше', 'eine blaue Kugel mehr': 'на одну синю кульку більше',
        'Anzahl der Züge': 'Кількість виборів', '2 Züge': '2 вибори', '3 Züge': '3 вибори', 'Ziehen': 'Вибір',
        'ohne Zurücklegen': 'без повернення', 'mit Zurücklegen': 'з поверненням', 'Urne:': 'Урна:',
        'Ereignis wählen:': 'Вибери подію:', 'Ereignis': 'Подія', 'Baumdiagramm der Urne': 'Дерево ймовірностей для урни', 'unmöglich': 'неможливо',
        'beide Rot': 'обидві червоні', 'alle Rot': 'усі червоні', 'genau einmal Rot': 'рівно одна червона', 'mindestens einmal Rot': 'щонайменше одна червона',
        'keinmal Rot': 'жодної червоної', 'beide gleich': 'обидві однакові', 'alle gleich': 'усі однакові', 'leeren': 'очистити',
        // simulation (Wappen = герб, the coin letters W/Z → Г/Ч; "Würfel" is a rule on its seg button: in gy7 the word is the cube)
        'Münze': 'Монета', 'Zwei Würfel': 'Два кубики', 'Urne': 'Урна', 'Wappen': 'герб', 'Sechs': 'шістка', 'Augensumme 7': 'сума очок 7',
        'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'обидві червоні (3 червоні, 2 сині, без повернення)',
        'mindestens eine Sechs in vier Würfen': 'щонайменше одна шістка за чотири кидки', 'Zufallsversuch': 'Випадковий експеримент', 'Durchführen:': 'Провести:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'Відносна частота залежно від кількості спроб',
        'VERSUCHE n': 'СПРОБИ n', 'TREFFER': 'УСПІХИ', 'REL. HÄUFIGKEIT': 'ВІДН. ЧАСТОТА', 'WAHRSCHEINLICHKEIT': 'ЙМОВІРНІСТЬ', 'De Méré': 'Де Мере',
        // book uk-6 mathe10-uk:
        // histo-hero (lb3)
        'Histogramm einer Wahrscheinlichkeitsverteilung': 'Гістограма розподілу ймовірностей', 'Histogramm einer Binomialverteilung': 'Гістограма біноміального розподілу',
        // book uk-10 mathegy8-uk:
        // book uk-12 mathegy10-uk:
        // bernoulli-baum (lb2-1): Treffer = успіх, Niete = невдача; the tree letters T/N → У/Н (rule below), \binom → C_n^k (notatsiia.md)
        'Stufen $n$:': 'Етапи $n$:', 'Anzahl der Stufen': 'Кількість етапів', 'Trefferwahrscheinlichkeit $p$': 'Ймовірність успіху $p$',
        'Genau $k$ Treffer:': 'Рівно $k$ успіхів:', 'Anzahl der Treffer': 'Кількість успіхів',
        // zufallsgroesse (lb2-2): Erwartungswert = математичне сподівання M(X), Varianz V(X) → D(X) as uk-6; 'Würfel' is a rule on its seg button
        'Drei Münzen': 'Три монети', 'Einsatz': 'Ставка', 'Spielen:': 'Зіграти:', 'SPIELE n': 'ІГРИ n', 'MITTELWERT': 'СЕРЕДНЄ', 'ERWARTUNGSWERT': 'М. СПОДІВАННЯ',
        'LETZTE': 'ОСТАННІ',
        // book uk-13 mathe11-uk:
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // book uk-4 mathe8-uk:
        // the helpers: the events of VOPS / VPRE
        ['$A$ oder $B$ (oder beide)', '$A$ або $B$ (або обидві)'], ['$A$ und $B$', '$A$ і $B$'], ['weder $A$ noch $B$', 'ні $A$, ні $B$'],
        ['nicht $A$ und nicht $B$', 'не $A$ і не $B$'], ['nicht $A$ oder nicht $B$', 'не $A$ або не $B$'], ['nicht beide', 'не обидві'], ['nicht $A$', 'не $A$'],
        ['gerade · Vielfaches von 3', 'парне · кратне 3'], ['Primzahl · größer als 6', 'просте · більше за 6'],
        // baum, simulation
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'Натисни на кінці шляхів (праворуч у дереві) або вибери подію вгорі. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'Підручник покаже тобі обчислення за правилами для гілок.'],
        ['<b>1. Pfadregel</b> (multiplizieren entlang des Pfades):', '<b>1-ше правило</b> (множимо вздовж шляху):'],
        ['<b>2. Pfadregel</b> (Pfade addieren):', '<b>2-ге правило</b> (додаємо шляхи):'],
        ['Ereignis: <b>', 'Подія: <b>'], ['Zuletzt: ', 'Останні: '], ['Noch kein Versuch – starte mit +1 oder +10.', 'Ще жодної спроби — почни з +1 або +10.'],
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // book uk-12 mathegy10-uk:
        // bernoulli-baum: the aria-label of the tree (an SVG attribute: a phrase, uk-8)
        ['Baumdiagramm einer Bernoulli-Kette', 'Дерево ймовірностей схеми Бернуллі'],
        // zufallsgroesse: the help line "$X$ = …" with the games' rules, the result lines
        ['$X$ = Augenzahl.', '$X$ — число очок.'], ['$X$ = Anzahl Wappen.', '$X$ — кількість гербів.'], ['$X$ = Augensumme zweier Würfel.', '$X$ — сума очок двох кубиків.'],
        ['$X$ = Gewinn = Auszahlung − Einsatz.', '$X$ — виграш = виплата − ставка.'], ['$X$ = Gewinn bei 1 € Einsatz.', '$X$ — виграш при ставці 1 €.'],
        [' Auszahlungen 0 €, 1 €, 2 €, 10 € mit den Wahrscheinlichkeiten $\\tfrac12$, $\\tfrac14$, $\\tfrac18$, $\\tfrac18$.', ' Виплати 0 €, 1 €, 2 €, 10 € з імовірностями $\\tfrac12$, $\\tfrac14$, $\\tfrac18$, $\\tfrac18$.'],
        [' Du setzt 1 € auf eine Zahl, dann werden drei Würfel geworfen. Für jeden Würfel mit deiner Zahl bekommst du 1 € Gewinn, sonst ist der Einsatz weg.',
            ' Ти ставиш 1 € на одне число, потім кидають три кубики. За кожен кубик із твоїм числом ти отримуєш 1 € виграшу, інакше ставка пропадає.'],
        ['Erwartungswert: $', 'Математичне сподівання: $'], ['Varianz: $V(X) = \\sum', 'Дисперсія: $D(X) = \\sum'],
        ['$ · Standardabweichung: $\\sigma = \\sqrt{V(X)} \\approx ', '$ · середнє квадратичне відхилення: $\\sigma = \\sqrt{D(X)} \\approx '],
        // book uk-13 mathe11-uk:
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // book uk-4 mathe8-uk:
        // the letters in the trees: R/B (rot/blau) → Ч/С (червона/синя), the ends of the paths and "$P(\text{RB}) = …$" (notatsiia.md: letters from Ukrainian words)
        [/(font-weight:700">)([RB])(<\/(?:text|tspan)>)/g, (m, a, l, b) => a + (l === 'R' ? 'Ч' : 'С') + b],
        [/(<text x="10" y="20">)([RB]{2,3})(<\/text>)/g, (m, a, k, b) => a + k.replace(/[RB]/g, l => (l === 'R' ? 'Ч' : 'С')) + b],
        [/\\text\{([RB]+)\}/g, (m, k) => '\\text{' + k.replace(/[RB]/g, l => (l === 'R' ? 'Ч' : 'С')) + '}'],
        // simulation: the die on its seg button, the coin W/Z → Г/Ч (герб/число), the urn's results RB → ЧС
        [/(data-x="wuerfel">)Würfel(?=<)/g, '$1Кубик'],
        [/(margin-right:10px">)W</g, '$1Г<'], [/(margin-right:10px">)Z</g, '$1Ч<'],
        [/(margin-right:10px">)([RB]{2})</g, (m, a, k) => a + k.replace(/[RB]/g, l => (l === 'R' ? 'Ч' : 'С')) + '<'],
        // book uk-6 mathe10-uk:
        // book uk-10 mathegy8-uk:
        // book uk-12 mathegy10-uk:
        // bernoulli-baum: the two result lines with C_n^k instead of \binom, and the letters of the tree T/N (Treffer/Niete) → У/Н
        // (успіх/невдача), only inside this tree
        [/Pfade mit genau (\d+) Treffern: \$\\binom\{(\d+)\}\{(\d+)\} = (\d+)\$ · jeder hat die Wahrscheinlichkeit \$/g, (m, k, n, k2, c) => 'Гілок рівно з ' + k + ' ' +
            BuchUK.plural(k, 'успіхом', 'успіхами', 'успіхами') + ': $C_{' + n + '}^{' + k2 + '} = ' + c + '$ · кожна має ймовірність $'],
        [/Formel von Bernoulli: \$P\(X = (\d+)\) = \\binom\{(\d+)\}\{(\d+)\}/g, 'Формула Бернуллі: $P(X = $1) = C_{$2}^{$3}'],
        [/^(<svg class="st-tree"[^>]*aria-label="Baumdiagramm einer Bernoulli-Kette">)([\s\S]*)$/, (m, head, body) => head + body
            .replace(/(font-weight:700">)([TN])(<\/text>)/g, (x, a, l, b) => a + (l === 'T' ? 'У' : 'Н') + b)
            .replace(/(<text x="10" y="20">)([TN]+)(<\/text>)/g, (x, a, k, b) => a + k.replace(/[TN]/g, l => (l === 'T' ? 'У' : 'Н')) + b)],
        // zufallsgroesse: the die on its seg button, and "Auf lange Sicht verlierst du im Mittel 0,25 € pro Spiel."
        [/(data-v="wuerfel">)Würfel(?=<)/g, '$1Кубик'],
        [/ · Auf lange Sicht <b>(verlierst|gewinnst)<\/b> du im Mittel (\$[^$]*\$) € pro Spiel\./g, (m, w, x) => ' · На довгій дистанції ти в середньому <b>' +
            (w === 'verlierst' ? 'програєш' : 'виграєш') + '</b> ' + x + ' € за гру.'],
        // book uk-13 mathe11-uk:
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-18 mathefos11-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
