/* js/buch-uk/vektoren.js — Ukrainian for the widgets of js/buch-vektoren.js.
 * Loaded by the Ukrainian editions right after js/buch-vektoren.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/vektoren.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('vektoren', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // the 3D stage and the coordinate inputs (module helpers, needed by every page with a 3D widget): points with semicolons, also the
        // bars between the inputs "( 2 | -1 | 1 )"
        'Räumliches Koordinatensystem': 'Система координат у просторі', 'Ziehen zum Drehen': 'Тягни, щоб повернути', 'Beispiele:': 'Приклади:', '|': ';',
        // raum-hero, raum3d (lb3-1): Ortsvektor = радіус-вектор, Verbindungsvektor = вектор AB, Betrag = довжина (модуль), Mittelpunkt = середина M,
        // Nullvektor = нульовий вектор, Vielfaches = добуток на число
        'Räumliches Koordinatensystem mit einem Punkt und seinem Ortsvektor': 'Система координат у просторі з точкою та її радіус-вектором',
        'Punkte und Verbindungsvektor': 'Точки й вектор між ними', 'Summe und Differenz': 'Сума й різниця', 'Vielfaches': 'Добуток на число',
        'Was wird gezeigt?': 'Що показати?', 'Mittelpunkt M zeigen': 'Показати середину M', 'Summe oder Differenz': 'Сума чи різниця', 'Faktor $r$': 'Множник $r$',
        // viereck3d (lb3-1): Raute = ромб, Viereck = чотирикутник
        'Parallelogramm': 'Паралелограм', 'Rechteck': 'Прямокутник', 'Raute': 'Ромб', 'Quadrat': 'Квадрат', 'Trapez': 'Трапеція',
        // gerade3d, geradenlage (lb3-2): Stützvektor = опорний вектор, Richtungsvektor = напрямний вектор, Punktprobe = перевірка точки,
        // Spurpunkt = слід прямої (S_xy stays), identisch / parallel / schneidend / windschief = збігаються / паралельні / перетинаються / мимобіжні
        'Parameter $t$': 'Параметр $t$',
        'identisch': 'збігаються', 'parallel': 'паралельні', 'schneidend': 'перетинаються', 'windschief': 'мимобіжні',
        // ebene3d (lb3-3): Spannvektoren = напрямні вектори площини, Koordinatenform = координатна форма (загальне рівняння),
        // Normalenvektor = вектор нормалі (a look ahead to grade 12), Schnittpunkt S stays
        'Ebene und Normalenvektor': 'Площина й вектор нормалі', 'Liegt der Punkt in E?': 'Чи лежить точка в E?', 'Gerade schneidet Ebene': 'Пряма перетинає площину',
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // raum3d (lb3-1)
        ['Ortsvektoren $\\vec{OA} = ', 'Радіус-вектори $\\vec{OA} = '], ['$ · Verbindungsvektor $\\vec{AB}', '$ · вектор $\\vec{AB}'],
        ['Länge: $|\\vec{AB}|', 'Довжина: $|\\vec{AB}|'],
        ['Mittelpunkt: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, also $', 'Середина: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, отже, $'],
        ['Subtrahieren heißt: den Gegenvektor $-\\vec{b}$ anhängen.', 'Віднімати означає приєднати протилежний вектор $-\\vec{b}$.'],
        ['Addieren heißt: $\\vec{b}$ an die Spitze von $\\vec{a}$ hängen. Die Summe ist die Diagonale des Parallelogramms.',
            'Додавати означає відкласти $\\vec{b}$ від кінця $\\vec{a}$. Сума — це діагональ паралелограма.'],
        ['Ein negativer Faktor dreht die Richtung um.', 'Від’ємний множник змінює напрям на протилежний.'], ['Mit $r = 0$ entsteht der Nullvektor.', 'При $r = 0$ виходить нульовий вектор.'],
        [' Die Länge wird mit $|r| = ', ' Довжина множиться на $|r| = '], ['$ multipliziert: $|r', '$: $|r'],
        // viereck3d (lb3-1): "$ABCD$ ist ein <b>Quadrat</b>" → "$ABCD$ — <b>квадрат</b>"
        ['$ und $|\\vec{AD}| \\approx ', '$ і $|\\vec{AD}| \\approx '], ['$: benachbarte Seiten gleich lang', '$: сусідні сторони рівні'],
        ['$: rechter Winkel bei $A$', '$: прямий кут при вершині $A$'], ['$: Diagonalen senkrecht zueinander', '$: діагоналі перпендикулярні'],
        ['$: gegenüberliegende Seiten parallel und gleich lang', '$: протилежні сторони паралельні й рівні'],
        ['kein ebenes Viereck: Die vier Punkte liegen nicht in einer Ebene.', 'не плоский чотирикутник: чотири точки не лежать в одній площині.'],
        ['ein <b>Quadrat</b>', '<b>квадрат</b>'], ['ein <b>Rechteck</b>', '<b>прямокутник</b>'], ['eine <b>Raute</b>', '<b>ромб</b>'],
        ['ein <b>Parallelogramm</b>', '<b>паралелограм</b>'], ['ein <b>Trapez</b> (ein Paar paralleler Seiten)', '<b>трапеція</b> (одна пара паралельних сторін)'],
        ['ein allgemeines Viereck', 'довільний чотирикутник'], ['$ABCD$ ist ', '$ABCD$ — '],
        // gerade3d (lb3-2)
        ['Der Richtungsvektor darf nicht der Nullvektor sein.', 'Напрямний вектор не може бути нульовим.'],
        ['Punktprobe für $Q(', 'Перевірка точки $Q('], ['Alle Zeilen liefern $t = ', 'Усі рядки дають $t = '], ['$, also <b>$Q \\in g$</b>.', '$, отже, <b>$Q \\in g$</b>.'],
        ['Die Zeilen liefern verschiedene Werte für $t$, also <b>$Q \\notin g$</b>.', 'Рядки дають різні значення $t$, отже, <b>$Q \\notin g$</b>.'],
        ['Spurpunkte: ', 'Сліди: '],
        // geradenlage (lb3-2)
        ['Richtungsvektoren dürfen nicht der Nullvektor sein.', 'Напрямні вектори не можуть бути нульовими.'],
        ['Die Richtungsvektoren sind parallel ($\\vec{v} = ', 'Напрямні вектори паралельні ($\\vec{v} = '],
        ['Der Stützpunkt $Q$ liegt auf $g$: <b>identisch</b>.', 'Опорна точка $Q$ лежить на $g$: прямі <b>збігаються</b>.'],
        ['Der Stützpunkt $Q$ liegt nicht auf $g$: <b>echt parallel</b>.', 'Опорна точка $Q$ не лежить на $g$: прямі <b>паралельні</b> (і різні).'],
        ['Nicht parallel. Gleichsetzen ergibt $t = ', 'Не паралельні. Прирівнювання дає $t = '],
        ['$: <b>schneidend</b> im Punkt $S(', '$: прямі <b>перетинаються</b> в точці $S('],
        ['Nicht parallel und das Gleichungssystem hat keine Lösung: <b>windschief</b>. Kürzester Abstand (rot gestrichelt) $\\approx ',
            'Не паралельні, і система рівнянь не має розв’язків: прямі <b>мимобіжні</b>. Найкоротша відстань (червоний пунктир) $\\approx '],
        // ebene3d (lb3-3)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel, sie spannen keine Ebene auf.', '$\\vec{u}$ і $\\vec{v}$ паралельні, вони не задають площини.'],
        ['Normalenvektor $\\vec{n} = ', 'Вектор нормалі $\\vec{n} = '], ['$ · Koordinatenform: $', '$ · координатна форма: $'],
        ['Spurpunkte mit den Achsen: ', 'Точки перетину з осями: '], ['Punktprobe: $', 'Перевірка точки: $'], ['$: <b>$Q$ liegt in $E$</b>.', '$: <b>$Q$ лежить в $E$</b>.'],
        ['$: <b>$Q$ liegt nicht in $E$</b>. Abstand $\\approx ', '$: <b>$Q$ не лежить в $E$</b>. Відстань $\\approx '],
        [': Die Gerade ist parallel zur Ebene ', ': пряма паралельна площині '], ['und liegt in ihr.', 'і лежить у ній.'], ['und schneidet sie nicht.', 'і не перетинає її.'],
        ['Einsetzen von $g$ in $E$: $t = ', 'Підстановка $g$ в $E$: $t = '], ['$, Schnittpunkt $S(', '$, точка перетину $S('], [' · Schnittwinkel: $', ' · кут між прямою й площиною: $'],
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs vektoren/*)
        // book uk-14 mathe12-uk:
        // book uk-15 mathe13-uk:
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-19 mathefos12-uk:
        // book uk-20 mathegy11-uk:
        // the coordinate inputs: aria-label "Vektor a, x-Koordinate" / "Punkt A, y-Koordinate"
        [/^(Vektor|Punkt) (\S+), ([xyz])-Koordinate$/, (m, w, n, ax) => (w === 'Vektor' ? 'Вектор ' : 'Точка ') + n + ', координата ' + ax],
        // the scalar product is a · b in Ukrainian books, German a ∘ b (viereck3d): every " \circ " between two terms; degrees "^\circ" have no
        // space before and stay
        [/ \\circ /g, ' \\cdot '],
        // gerade3d (lb3-2): "Spurpunkte: keine" (the rules run before the phrases)
        [/Spurpunkte: keine(?![a-zäöüß])/g, 'Сліди: немає'],
        // book uk-21 mathegy12-uk:
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
