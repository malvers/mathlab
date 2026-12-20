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
        // book uk-21 mathegy12-uk:
        // the 3D stage (module helpers, check.mjs vektoren/*)
        'Räumliches Koordinatensystem': 'Просторова система координат', 'Ziehen zum Drehen': 'Тягни, щоб повернути', 'Beispiele:': 'Приклади:',
        // raum-hero, skalarprodukt, kreuzprodukt, ebene3d (lb7-1): Skalarprodukt = скалярний добуток, Vektorprodukt = векторний добуток,
        // Normalenvektor = вектор нормалі, Koordinatenform = загальне рівняння площини, Spurpunkte = точки перетину з осями
        'Räumliches Koordinatensystem mit einem Punkt und seinem Ortsvektor': 'Просторова система координат із точкою та її радіус-вектором',
        'spitzer Winkel': 'гострий кут', 'orthogonal': 'перпендикулярні', 'stumpfer Winkel': 'тупий кут', 'parallel': 'паралельні',
        'Mit dem Nullvektor gibt es keinen Winkel.': 'З нульовим вектором кута немає.',
        'zwei Vektoren': 'два вектори', 'Dachfläche': 'Площа даху', 'in der x-y-Ebene': 'у площині xy', 'Parallelogramm': 'Паралелограм', 'Dreieck': 'Трикутник',
        'Welche Fläche?': 'Яка фігура?',
        'Ebene und Normalenvektor': 'Площина й вектор нормалі', 'Liegt der Punkt in E?': 'Чи лежить точка в E?', 'Gerade schneidet Ebene': 'Пряма перетинає площину',
        'Was wird gezeigt?': 'Що показати?', '$Q$ liegt in $E$': '$Q$ лежить в $E$', '$Q$ liegt nicht in $E$': '$Q$ не лежить в $E$',
        // winkel3d, pyramide (lb7-2): Schnittwinkel = кут між прямими / площинами, Innenwinkel = двогранний кут, G, M, O → S_осн, S_біч, S_повн (phrases)
        'Gerade – Gerade': 'Пряма — пряма', 'Gerade – Ebene': 'Пряма — площина', 'Ebene – Ebene': 'Площина — площина', 'spitz': 'гострий',
        'stumpfe Vektoren': 'вектори з тупим кутом', 'senkrecht': 'перпендикулярні', 'schräg': 'похила', 'Dach und Boden': 'Дах і підлога', 'Welcher Winkel?': 'Який кут?',
        'Der Nullvektor hat keine Richtung, er liefert keinen Winkel.': 'Нульовий вектор не має напрямку, тож кута він не дає.',
        'Pyramide': 'Піраміда', 'Prisma (schief möglich)': 'Призма (можна похилу)', 'Körper': 'Тіло', 'Grundkante $a$': 'Ребро основи $a$', 'Höhe $h$': 'Висота $h$',
        'Verschiebung der Spitze in $x$': 'Зсув вершини по $x$',
        // raum3d, lot3d (lb7-3): Lotgerade = перпендикуляр (пряма, перпендикулярна до площини), Lotfußpunkt = основа перпендикуляра,
        // Spiegelpunkt = симетрична точка, Mittelpunkt (einer Strecke) = середина
        'Punkte und Verbindungsvektor': 'Точки й вектор між ними', 'Summe und Differenz': 'Сума й різниця', 'Vielfaches': 'Добуток на число',
        'Summe oder Differenz': 'Сума чи різниця', 'Faktor $r$': 'Множник $r$',
        'Punkt über E': 'Точка над E', 'Ursprung': 'Початок координат', 'Punkt unter E': 'Точка під E', 'Punkt in E': 'Точка в E',
        'Konstante $d$ in $\\vec{n} \\circ \\vec{x} = d$': 'Стала $d$ у $\\vec{n} \\circ \\vec{x} = d$',
        'Der Normalenvektor darf nicht der Nullvektor sein.': 'Вектор нормалі не може бути нульовим.',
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
        // book uk-21 mathegy12-uk:
        // skalarprodukt (lb7-1)
        ['$, also $\\varphi \\approx ', '$, отже, $\\varphi \\approx '], [' (stumpf: das Skalarprodukt ist negativ)', ' (тупий: скалярний добуток від’ємний)'],
        [' (spitz: das Skalarprodukt ist positiv)', ' (гострий: скалярний добуток додатний)'], [' (parallel, gleiche Richtung)', ' (паралельні, однаковий напрямок)'],
        // kreuzprodukt (lb7-1): the area S (German A), Flächeneinheiten = квадратні одиниці
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel: Das Vektorprodukt ist der Nullvektor, sie spannen keine Fläche auf.', '$\\vec{u}$ і $\\vec{v}$ паралельні: векторний добуток — нульовий вектор, фігури вони не утворюють.'],
        ['Probe: $(\\vec{u} \\times \\vec{v})', 'Перевірка: $(\\vec{u} \\times \\vec{v})'], ['$ und $(\\vec{u} \\times \\vec{v}) \\circ \\vec{v} = ', '$ і $(\\vec{u} \\times \\vec{v}) \\circ \\vec{v} = '],
        ['$: Das Vektorprodukt steht senkrecht auf beiden Vektoren', '$: векторний добуток перпендикулярний до обох векторів'], [' (im Bild verkürzt gezeichnet)', ' (на рисунку зображено вкороченим)'],
        ['Dreieck: $A = \\tfrac12\\,|', 'Трикутник: $S = \\tfrac12\\,|'], ['Parallelogramm: $A = |', 'Паралелограм: $S = |'], [' Flächeneinheiten', ' кв. од.'],
        // ebene3d (lb7-1, lb7-2)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel, sie spannen keine Ebene auf.', '$\\vec{u}$ і $\\vec{v}$ паралельні, площини вони не задають.'],
        ['Normalenvektor $\\vec{n} = \\vec{u} \\times \\vec{v} = ', 'Вектор нормалі $\\vec{n} = \\vec{u} \\times \\vec{v} = '], ['$ · Koordinatenform: $', '$ · загальне рівняння: $'],
        ['Spurpunkte mit den Achsen: ', 'Точки перетину з осями: '], ['Punktprobe: $', 'Підстановка точки: $'], ['. Abstand $\\approx ', '. Відстань $\\approx '],
        ['$\\vec{n} \\circ \\vec{w} = 0$: Die Gerade ist parallel zur Ebene ', '$\\vec{n} \\circ \\vec{w} = 0$: пряма паралельна площині '],
        ['und liegt in ihr.', 'і лежить у ній.'], ['und schneidet sie nicht.', 'і не перетинає її.'],
        ['Einsetzen von $g$ in $E$: $t = ', 'Підставляємо $g$ в $E$: $t = '], ['$, Schnittpunkt $S(', '$, точка перетину $S('],
        ['$ · Schnittwinkel: $\\sin \\varphi = ', '$ · кут між прямою й площиною: $\\sin \\varphi = '],
        // winkel3d (lb7-2)
        ['Die Richtungsvektoren sind parallel: Die Geraden sind parallel oder identisch, sie schneiden sich nicht unter einem Winkel.', 'Напрямні вектори колінеарні: прямі паралельні або збігаються, кута перетину немає.'],
        ['Die Vektoren selbst schließen $', 'Самі вектори утворюють кут $'], ['$ ein, also einen stumpfen Winkel. Die Geraden bilden den spitzen Nebenwinkel $180^\\circ - ', '$, тобто тупий. Прямі утворюють гострий суміжний кут $180^\\circ - '],
        ['$; dafür steht der Betrag im Zähler.', '$; для цього в чисельнику стоїть модуль.'],
        ['Das Skalarprodukt ist $0$: Die Geraden schneiden sich senkrecht.', 'Скалярний добуток дорівнює $0$: прямі перпендикулярні.'],
        ['Das Skalarprodukt ist positiv, der Winkel zwischen den Vektoren ist schon spitz.', 'Скалярний добуток додатний, кут між векторами вже гострий.'],
        ['Winkel zwischen $\\vec{u}$ und dem Normalenvektor: $\\cos\\alpha = ', 'Кут між $\\vec{u}$ і вектором нормалі: $\\cos\\alpha = '],
        ['Der Winkel zur Ebene ergänzt ihn zu $90^\\circ$: $\\sin\\varphi = ', 'Кут із площиною доповнює його до $90^\\circ$: $\\sin\\varphi = '],
        ['. Das Skalarprodukt ist $0$: $g$ ist parallel zu $E$ oder liegt in $E$.', '. Скалярний добуток дорівнює $0$: $g$ паралельна $E$ або лежить в $E$.'],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$.', '. $\\vec{u}$ колінеарний до $\\vec{n}$: $g$ перпендикулярна до $E$.'],
        ['. Gelb gestrichelt: die Projektion von $g$ in die Ebene.', '. Жовта штрихова лінія — проєкція $g$ на площину.'],
        ['Die Normalenvektoren sind parallel: Die Ebenen sind parallel oder identisch.', 'Вектори нормалі колінеарні: площини паралельні або збігаються.'],
        ['Weiß: die Schnittgerade $s$ mit dem Richtungsvektor $\\vec{n}_1 \\times \\vec{n}_2 = ', 'Біла пряма — пряма перетину $s$ із напрямним вектором $\\vec{n}_1 \\times \\vec{n}_2 = '],
        ['$. Gemessen wird der Winkel senkrecht zu ihr, zwischen den beiden farbigen Linien in den Ebenen.', '$. Кут вимірюють перпендикулярно до неї, між двома кольоровими лініями в площинах.'],
        // pyramide (lb7-2): S_осн, S_біч, S_повн for the German G, M, O (notatsiia.md)
        ['Grundfläche $G = ', 'Площа основи $S_\\text{осн} = '], ['$, Spitze $S(', '$, вершина $S('], ['$, Höhe $h = ', '$, висота $h = '], ['$ (rot)', '$ (червона)'],
        ['Volumen $V = \\tfrac13 \\cdot G \\cdot h \\approx ', 'Об’єм $V = \\tfrac13 \\cdot S_\\text{осн} \\cdot h \\approx '],
        ['$ · Mantel (4 Dreiecke, je $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx ', '$ · бічна поверхня $S_\\text{біч}$ (4 трикутники, кожен $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx '],
        ['Oberfläche $O = G + M \\approx ', 'Повна поверхня $S_\\text{повн} = S_\\text{осн} + S_\\text{біч} \\approx '],
        ['$ · Verschiebst du die Spitze waagerecht, bleibt das Volumen gleich, der Mantel nicht.', '$ · Якщо пересувати вершину горизонтально, об’єм не змінюється, а бічна поверхня — змінюється.'],
        ['$, Verschiebung der Deckfläche $\\vec{w} = ', '$, зсув верхньої основи $\\vec{w} = '], ['Volumen $V = G \\cdot h = ', 'Об’єм $V = S_\\text{осн} \\cdot h = '],
        ['$ (Prinzip von Cavalieri: auch schief) · Mantel (4 Parallelogramme, je $|\\vec{a} \\times \\vec{w}|$) $\\approx ', '$ (принцип Кавальєрі: і для похилої) · бічна поверхня $S_\\text{біч}$ (4 паралелограми, кожен $|\\vec{a} \\times \\vec{w}|$) $\\approx '],
        ['Oberfläche $O = 2G + M \\approx ', 'Повна поверхня $S_\\text{повн} = 2S_\\text{осн} + S_\\text{біч} \\approx '],
        // raum3d (lb7-3)
        [' Mittelpunkt M zeigen', ' Показати середину M'], ['Ortsvektoren $\\vec{OA} = ', 'Радіус-вектори $\\vec{OA} = '], ['$ · Verbindungsvektor $\\vec{AB} = ', '$ · вектор $\\vec{AB} = '],
        ['Länge: $|\\vec{AB}| = \\sqrt{', 'Довжина: $|\\vec{AB}| = \\sqrt{'], ['Mittelpunkt: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, also $', 'Середина: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, отже, $'],
        ['Subtrahieren heißt: den Gegenvektor $-\\vec{b}$ anhängen.', 'Відняти означає додати протилежний вектор $-\\vec{b}$.'],
        ['Addieren heißt: $\\vec{b}$ an die Spitze von $\\vec{a}$ hängen. Die Summe ist die Diagonale des Parallelogramms.', 'Додати означає відкласти $\\vec{b}$ від кінця $\\vec{a}$. Сума — діагональ паралелограма.'],
        ['Ein negativer Faktor dreht die Richtung um.', 'Від’ємний множник змінює напрямок на протилежний.'], ['Mit $r = 0$ entsteht der Nullvektor.', 'При $r = 0$ виходить нульовий вектор.'],
        [' Die Länge wird mit $|r| = ', ' Довжина множиться на $|r| = '], ['$ multipliziert: $|r \\cdot \\vec{a}| \\approx ', '$: $|r \\cdot \\vec{a}| \\approx '],
        // lot3d (lb7-3, lb8-1)
        [' Spiegelpunkt P′ zeigen', ' Показати симетричну точку P′'], ['$ · Lotgerade $l\\colon \\vec{x} = ', '$ · перпендикуляр $l\\colon \\vec{x} = '],
        ['$l$ in $E$ einsetzen: $', 'Підставляємо $l$ в $E$: $'], ['$, also $t = ', '$, отже, $t = '], ['$ · Lotfußpunkt $F(', '$ · основа перпендикуляра $F('],
        ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$.', '$t = 0$: точка $P$ сама лежить у площині, її відстань дорівнює $0$.'],
        ['Abstand: $|\\vec{PF}| = |t| \\cdot |\\vec{n}| = ', 'Відстань: $|\\vec{PF}| = |t| \\cdot |\\vec{n}| = '], ['$ · ohne Lotfußpunkt: $\\dfrac{|', '$ · без основи перпендикуляра: $\\dfrac{|'],
        ['Spiegelpunkt: $t$ verdoppeln, $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$, also $P\'(', 'Симетрична точка: подвоїти $t$, $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$, отже, $P\'('],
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
        // book uk-21 mathegy12-uk:
        // the coordinate inputs (module helper): "A ( 2 ; 1 ; 3 )" with the Ukrainian semicolon, and their aria labels
        [/<span class="vk-par">\|<\/span>/g, '<span class="vk-par">;</span>'],
        [/aria-label="(Vektor|Punkt) ([^,"]+), ([xyz])-Koordinate"/g, (m, k, n, c) => 'aria-label="' + (k === 'Vektor' ? 'Вектор ' : 'Точка ') + n + ', координата ' + c + '"'],
        // book uk-22 mathegy11lk-uk:
        // book uk-23 mathegy12lk-uk:
        // book uk-24 pruefung-uk (Abitur: start page, abi-*):
        // book uk-24b pruefung-uk (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
