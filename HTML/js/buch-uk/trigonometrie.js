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
        // Geo (the canvas of the triangle widgets)
        'Geometrische Figur': 'Геометрична фігура', 'Dreieck': 'Трикутник', 'Winkel $\\alpha$': 'Кут $\\alpha$',
        // messkurve (MESS): the four measurements and their axes; Mittellage = середня лінія (as the sinus widget writes it)
        'Ebbe und Flut': 'Приплив і відплив', 'Riesenrad': 'Колесо огляду', 'EKG': 'ЕКГ', 'Sonnenflecken': 'Сонячні плями',
        't in h': 't, год', 't in min': 't, хв', 't in s': 't, с', 'Jahr': 'Рік', 'Jahre': 'Роки',
        'Wasserstand in m': 'Рівень води, м', 'Höhe in m': 'Висота, м', 'Spannung in mV': 'Напруга, мВ', 'Fleckenzahl': 'Кількість плям',
        'Wasserstand an einem Pegel an der Nordsee, bezogen auf das mittlere Niveau (vereinfachte Werte).':
            'Рівень води на водомірному посту Північного моря відносно середнього рівня (спрощені значення).',
        'Höhe einer Gondel über dem Boden: Das Rad hat 50 m Durchmesser, die Achse liegt 27 m hoch, eine Umdrehung dauert 20 Minuten.':
            'Висота кабінки над землею: діаметр колеса 50 м, вісь розташована на висоті 27 м, один оберт триває 20 хвилин.',
        'Ein Elektrokardiogramm zeichnet die elektrische Spannung am Herzen auf (vereinfachte Kurve). Periodisch, aber keine Sinuskurve.':
            'Електрокардіограма записує електричну напругу серця (спрощена крива). Вона періодична, але це не синусоїда.',
        'Monatsmittel der Sonnenflecken als geglättetes Modell mit dem Zyklus von etwa 11 Jahren (vereinfachte Werte, nicht die Messreihe).':
            'Середня місячна кількість сонячних плям як згладжена модель із циклом приблизно 11 років (спрощені значення, а не справжній ряд вимірювань).',
        // dreieckloeser (CASES): the Ukrainian cases ССС, СКС, КСК, ССК (gy6 of uk-2) and the sliders ('Winkel $\\alpha$' at the top, for pages without geometrie)
        'SSS': 'ССС', 'SWS': 'СКС', 'WSW': 'КСК', 'SSW': 'ССК',
        'Seite $a$': 'Сторона $a$', 'Seite $b$': 'Сторона $b$', 'Seite $c$': 'Сторона $c$', 'Winkel $\\beta$': 'Кут $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': 'Кут $\\alpha$ (навпроти $a$)',
        // book uk-5 mathe9-uk:
        // pyramidekegel (Seitenhöhe = апофема, Seitenkante = бічне ребро, Mantellinie = твірна s as the widget writes it,
        // Öffnungswinkel = кут розхилу конуса; 'Quadratische Pyramide', 'Körper', 'Grundkante $a$', 'Höhe $h$' as in gy7)
        'Quadratische Pyramide': 'Чотирикутна піраміда', 'Kegel': 'Конус', 'Körper': 'Тіло', 'Grundkante $a$': 'Ребро основи $a$', 'Höhe $h$': 'Висота $h$',
        'Radius $r$': 'Радіус $r$', 'Höhe – Seitenhöhe': 'Висота – апофема', 'Höhe – Seitenkante': 'Висота – бічне ребро', 'Höhe – Mantellinie': 'Висота – твірна',
        'Rechtwinkliges Dreieck': 'Прямокутний трикутник',
        'Schrägbild einer quadratischen Pyramide mit einem rechtwinkligen Dreieck': 'Об’ємний рисунок правильної чотирикутної піраміди з прямокутним трикутником',
        'Schrägbild eines Kegels mit einem rechtwinkligen Dreieck': 'Об’ємний рисунок конуса з прямокутним трикутником',
        // book uk-6 mathe10-uk:
        // messkurve ('Mittellage' = середня лінія as the sinus widget)
        'Messreihe': 'Ряд вимірювань', 'Marker auf zwei Hochpunkte': 'Маркери на дві точки максимуму', 'Messkurve mit zwei verschiebbaren Markern': 'Крива вимірювань із двома рухомими маркерами',
        'Mittellage': 'середня лінія',
        // sinussatz, kosinussatz: the circumradius stays r as the widget draws it
        'Höhe $h_c$': 'Висота $h_c$', 'Umkreis': 'Описане коло', 'Hilfslinie': 'Допоміжна лінія', 'Dreieck mit verschiebbaren Ecken': 'Трикутник із рухомими вершинами',
        'Dreieck mit Quadraten über den drei Seiten': 'Трикутник із квадратами на трьох сторонах',
        // dreieckloeser ('Gegeben' = 'Дано' as gy6 / os9); the step tags as text and in capitals
        'Gegeben': 'Дано', 'Das berechnete Dreieck': 'Обчислений трикутник',
        'Kosinussatz': 'Теорема косинусів', 'Sinussatz': 'Теорема синусів', 'Winkelsumme': 'Сума кутів',
        'KOSINUSSATZ': 'ТЕОРЕМА КОСИНУСІВ', 'SINUSSATZ': 'ТЕОРЕМА СИНУСІВ', 'WINKELSUMME': 'СУМА КУТІВ',
        'Kein Dreieck: Jede Seite muss kürzer sein als die beiden anderen zusammen (Dreiecksungleichung).':
            'Трикутника не існує: кожна сторона має бути меншою за суму двох інших (нерівність трикутника).',
        // dreiecksflaeche
        'eingeschlossener Winkel $\\gamma$': 'Кут між ними $\\gamma$', 'Dreieck aus zwei Seiten und dem eingeschlossenen Winkel': 'Трикутник за двома сторонами й кутом між ними',
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // dreieckloeser (CASES): what is given, after "Дано: "
        ['drei Seiten', 'три сторони'], ['zwei Seiten und der eingeschlossene Winkel', 'дві сторони й кут між ними'],
        ['eine Seite und die beiden anliegenden Winkel', 'сторона й два прилеглі до неї кути'],
        ['zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt', 'дві сторони й кут, що лежить навпроти однієї з них'],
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
        // messkurve
        ['Abstand der Marker: <b>$', 'Відстань між маркерами: <b>$'],
        ['</b> · Liegen beide Marker auf benachbarten Hochpunkten, ist das die <b>Periode</b>.', '</b> · Якщо обидва маркери стоять на сусідніх точках максимуму, це і є <b>період</b>.'],
        ['Größter Wert $', 'Найбільше значення $'], ['$, kleinster Wert $', '$, найменше значення $'], [' · Amplitude $', ' · амплітуда $'],
        // sinussatz
        ['Die Höhe aus zwei Richtungen: ', 'Висота двома способами: '], ['$ und $h_c = ', '$ і $h_c = '],
        ['$. Gleichsetzen und teilen ergibt $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.', '$. Прирівнюємо й ділимо: $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.'],
        ['Alle drei Quotienten sind so groß wie der <b>Durchmesser des Umkreises</b>: $2r = ', 'Усі три частки дорівнюють <b>діаметру описаного кола</b>: $2r = '],
        // kosinussatz
        ['$: Der Korrekturterm ist null, es bleibt der <b>Satz des Pythagoras</b> $c^2 = a^2 + b^2$.', '$: поправка дорівнює нулю, залишається <b>теорема Піфагора</b> $c^2 = a^2 + b^2$.'],
        [', das Quadrat über $c$ ist <b>kleiner</b> als die beiden anderen zusammen.', ', квадрат на стороні $c$ <b>менший</b> за суму двох інших.'],
        [', das Quadrat über $c$ ist <b>größer</b> als die beiden anderen zusammen.', ', квадрат на стороні $c$ <b>більший</b> за суму двох інших.'],
        [' Zieh $C$, bis der Winkel genau $90^\\circ$ hat.', ' Потягни $C$, поки кут не стане рівно $90^\\circ$.'],
        // dreieckloeser
        ['Gegeben: ', 'Дано: '],
        ['. Die Bezeichnungen sind die üblichen: $a$ liegt $A$ gegenüber, $\\alpha$ liegt bei $A$.', '. Позначення звичайні: сторона $a$ лежить навпроти вершини $A$, кут $\\alpha$ — при вершині $A$.'],
        ['Kein Dreieck: Die beiden Winkel sind zusammen schon $', 'Трикутника не існує: сума двох кутів уже дорівнює $'], ['^\\circ$, für $\\gamma$ bleibt nichts übrig.', '^\\circ$, для $\\gamma$ нічого не залишається.'],
        ['\\text{ zu groß, }', '\\text{ завеликий, }'],
        [' > 1$ ist unmöglich: Die Seite $a$ ist zu kurz, sie erreicht die andere Schenkellinie gar nicht. <b>Kein Dreieck.</b>', ' > 1$ неможливо: сторона $a$ закоротка, вона взагалі не досягає другої сторони кута. <b>Трикутника не існує.</b>'],
        ['<b>Zwei Dreiecke</b> passen zu den Angaben: Die Seite $a$ schneidet die Schenkellinie zweimal. Das ist der mehrdeutige Fall von SSW (der gegebene Winkel liegt der <b>kürzeren</b> Seite gegenüber).',
            'Умову задовольняють <b>два трикутники</b>: сторона $a$ двічі перетинає другу сторону кута. Це неоднозначний випадок ССК (відомий кут лежить навпроти <b>меншої</b> сторони).'],
        ['Genau <b>ein</b> Dreieck: Der Winkel liegt der <b>längeren</b> (oder gleich langen) Seite gegenüber, dann ist SSW eindeutig.',
            'Рівно <b>один</b> трикутник: кут лежить навпроти <b>більшої</b> (або рівної) сторони, тоді ССК дає єдиний розв’язок.'],
        ['Genau <b>ein</b> Dreieck: Hier berührt $a$ die Schenkellinie nur, das Dreieck ist rechtwinklig.', 'Рівно <b>один</b> трикутник: тут $a$ лише дотикається до другої сторони кута, трикутник прямокутний.'],
        // dreiecksflaeche: the area S as in the chapter text (German A)
        ['Höhe $h = ', 'Висота $h = '], ['<p style="margin:0">$A = \\tfrac12', '<p style="margin:0">$S = \\tfrac12'], ['$ Flächeneinheiten', '$ кв. од.'],
        [' · Bei $90^\\circ$ ist die Fläche am größten.', ' · При $90^\\circ$ площа найбільша.'], [' · Derselbe Flächeninhalt bei $', ' · Така сама площа при $'],
        ['^\\circ$, denn $', '^\\circ$, бо $'],
        // book uk-12 mathegy10-uk:
        // titelbildgy10 (start page): the aria-label of the cover
        ['Titelbild: eine Sinuswelle, eine Exponentialkurve, ein allgemeines Dreieck mit Umkreis und eine Zahlenfolge, die sich ihrem Grenzwert nähert',
            'Обкладинка: синусоїда, крива показникової функції, довільний трикутник з описаним колом і числова послідовність, що наближається до своєї границі'],
        // tangensfunktion (lb4-3): the two aria-labels (the Geo one is an SVG: phrases, uk-8) and the sentence under the plots; Polstelle = точка розриву
        ['Einheitskreis mit Tangente an der Stelle 1', 'Одиничне коло з дотичною в точці 1'], ['Graph der Tangensfunktion mit Polstellen', 'Графік функції тангенс із точками розриву'],
        ['^\\circ$: Hier ist $\\cos\\alpha = 0$. Der Radius läuft parallel zur Tangente, $\\tan\\alpha$ ist <b>nicht definiert</b>. Der Graph hat eine <b>Polstelle</b>.',
            '^\\circ$: тут $\\cos\\alpha = 0$. Радіус паралельний дотичній, $\\tan\\alpha$ <b>не визначений</b>. Графік має <b>точку розриву</b>.'],
        ['$ · Am Kreis: die Länge des Abschnitts auf der Tangente bei $x = 1$', '$ · На колі: довжина відрізка на дотичній у точці $x = 1$'], [' (nach unten, also negativ)', ' (униз, тобто від’ємна)'],
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs trigonometrie/*)
        // messkurve: the unit after the distance of the markers (MESS: h, min, s, Jahre; two decimals → року) and after the amplitude (m, mV)
        [/\$ (h|min|s|Jahre)<\/b>/g, (m, u) => '$ ' + ({ h: 'год', min: 'хв', s: 'с', Jahre: 'року' })[u] + '</b>'],
        [/\$ (m|mV)<\/p>/g, (m, u) => '$ ' + ({ m: 'м', mV: 'мВ' })[u] + '</p>'],
        // book uk-5 mathe9-uk:
        // book uk-6 mathe10-uk:
        // book uk-12 mathegy10-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
