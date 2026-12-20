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
