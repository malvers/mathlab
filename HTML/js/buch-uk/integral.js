/* js/buch-uk/integral.js — Ukrainian for the widgets of js/buch-integral.js.
 * Loaded by the Ukrainian editions right after js/buch-integral.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/integral.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('integral', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-21 mathegy12-uk:
        // stammfunktion (lb5-1): Stammfunktion = первісна, Schar = сім’я, Steigung = кутовий коефіцієнт (нахил)
        'Konstante $C$': 'Стала $C$', 'Schar von Stammfunktionen': 'Сім’я первісних', 'Die Funktion f': 'Функція f',
        'Oben: Stammfunktionen F + C (die gewählte hell). Ziehe den Punkt. Unten: f. Die Steigung von F im Punkt ist genau der Funktionswert f(x₀).':
            'Угорі: первісні F + C (вибрана — яскрава). Перетягни точку. Унизу: f. Кутовий коефіцієнт дотичної до F у точці точно дорівнює значенню функції f(x₀).',
        // bestand (lb5-2): Bestand = величина, Änderungsrate = швидкість зміни, Zuflussrate = швидкість притоку
        'Wassertank': 'Бак із водою', 'Zuflussrate in l/min': 'Швидкість притоку, л/хв', 'Wasser in l': 'Вода, л', 'Autofahrt': 'Поїздка автомобілем',
        'v in m/s': 'v, м/с', 's in m': 's, м', 'Zeit $t$': 'Час $t$',
        'Bis $t = 6$ fließt Wasser zu, danach läuft es ab (negative Änderungsrate). Der Bestand ist bei $t = 6$ am größten.':
            'До $t = 6$ вода надходить, потім витікає (від’ємна швидкість зміни). Води найбільше при $t = 6$.',
        'Die Fläche unter dem Geschwindigkeitsgraphen ist der zurückgelegte Weg.': 'Площа під графіком швидкості — це пройдений шлях.',
        'Änderungsrate mit Fläche': 'Швидкість зміни з площею', 'Rekonstruierter Bestand': 'Відновлена величина',
        // integral (lb5-2)
        'Bestimmtes Integral zwischen zwei Grenzen': 'Визначений інтеграл між двома межами',
        // zwischenflaeche (lb5-3): Schnittstelle = (абсциса) точки перетину
        'Parabel und Gerade': 'Парабола і пряма', 'Kubik und Parabel': 'Кубічна парабола й парабола', 'Sinus und Kosinus': 'Синус і косинус',
        'Funktionen': 'Функції', 'Fläche zwischen zwei Graphen': 'Площа між двома графіками', 'Zu wenige Schnittstellen im Bild.': 'Замало точок перетину на рисунку.',
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book uk-15 mathe13-uk:
        // the cover of the start page (BGY 13); an aria-label of an SVG only matches as a phrase (uk-8)
        ['Titelbild: Glockenkurve über dem Histogramm eines Tests mit Ablehnungsbereich, eine Ebene im Raum mit Normalenvektor und Gerade',
            'Обкладинка: дзвоноподібна крива над гістограмою критерію з критичною областю, площина в просторі з вектором нормалі та пряма'],
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-21 mathegy12-uk:
        // stammfunktion (lb5-1)
        ['$ · Stammfunktionen $F(x) = ', '$ · первісні $F(x) = '], [' + C$, denn $F\'(x) = f(x)$.', ' + C$, бо $F\'(x) = f(x)$.'],
        ['Bei $x_0 = ', 'При $x_0 = '], ['$: Steigung von $F$ $= f(', '$: кутовий коефіцієнт дотичної до $F$ $= f('], ['$, egal welches $C$.', '$ за будь-якого $C$.'],
        // bestand (lb5-2)
        ['$ · Anfangsbestand $', '$ · початкове значення $'], ['Bestand nach $t = ', 'Значення в момент $t = '],
        // integral (lb5-2): the area is S in the Ukrainian text (German A)
        ['Teilstücke zwischen den Nullstellen: ', 'Частини між нулями функції: '],
        ['Flächeninhalt zwischen Graph und $x$-Achse: $A \\approx ', 'Площа між графіком і віссю $x$: $S \\approx '],
        [' · Das Integral ist kleiner, weil Flächen unter der Achse (rot) negativ zählen.', ' · Інтеграл менший, бо площі під віссю (червоні) враховуються зі знаком «мінус».'],
        [' · Achtung: $a > b$ dreht das Vorzeichen.', ' · Увага: $a > b$ змінює знак.'],
        // zwischenflaeche (lb5-3): the area S (German A); the whole sentence as a phrase, else the header rule "^Zu " hits it
        ['$ · Schnittstellen: ', '$ · точки перетину: '], ['$A = \\left|\\int_{', '$S = \\left|\\int_{'],
        ['Zu wenige Schnittstellen im Bild.', 'Замало точок перетину на рисунку.'],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs integral/*)
        // book uk-15 mathe13-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-21 mathegy12-uk:
        // bestand: the units in TeX and on the time slider (l, m, min, s)
        [/\\text\{(l|m)\}/g, (m, u) => '\\text{' + ({ l: 'л', m: 'м' })[u] + '}'], [/^([\d,]+) (min|s)$/, (m, v, u) => v + ' ' + ({ min: 'хв', s: 'с' })[u]],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
