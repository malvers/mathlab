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
        // book uk-5 mathe9-uk:
        // schraegbild7, faltnetz7, drittel7 for the pyramids (Schrägbild = рисунок (косокутна проєкція), Zweitafelbild = креслення у двох
        // проєкціях, Aufriss / Grundriss = вигляд спереду / згори, Ordnungslinie = лінія зв’язку; the bodies as gy6 of uk-2)
        'Fichtenholz': 'Ялина', 'Glas': 'Скло', 'Stahl': 'Сталь', 'Schrägbild': 'Об’ємний рисунок', 'Zweitafelbild': 'Дві проєкції', 'Wahre Länge': 'Справжня довжина',
        'Darstellung': 'Зображення', 'Körper': 'Тіло', 'Grundkante $a$': 'Ребро основи $a$', 'Kante $b$': 'Ребро $b$', 'Höhe $h$': 'Висота $h$', 'Stoff': 'Матеріал',
        'Deckkante $b$': 'Ребро верхньої основи $b$', 'Breite $b$': 'Ширина $b$',
        'Würfel': 'Куб', 'Quader': 'Прямокутний паралелепіпед', 'Dreiecksprisma': 'Трикутна призма', 'Sechseckprisma': 'Шестикутна призма',
        'Quadr. Pyramide': 'Чотирикутна піраміда', 'Quadratische Pyramide': 'Чотирикутна піраміда', 'Dreieckspyramide': 'Трикутна піраміда',
        'Pyramidenstumpf': 'Зрізана піраміда', 'Tetraeder': 'Тетраедр', 'Oktaeder': 'Октаедр', 'Dodekaeder': 'Додекаедр', 'Ikosaeder': 'Ікосаедр',
        'AUFRISS': 'ВИГЛЯД СПЕРЕДУ', 'GRUNDRISS': 'ВИГЛЯД ЗГОРИ', 'Ziehen zum Drehen': 'Тягни, щоб повернути', 'Körper in 3D': 'Тіло в 3D',
        'Falten': 'Складання', '▶ Zusammenfalten': '▶ Скласти', '◀ Auffalten': '◀ Розгорнути', 'Ein Netz faltet sich zu einem Körper': 'Розгортка складається в тіло',
        'Zusammenschieben': 'Зсування', '▶ Zusammenschieben': '▶ Зсунути', '◀ Auseinander': '◀ Розсунути',
        'Drei gleiche Pyramiden ergeben einen Würfel': 'Три однакові піраміди утворюють куб',
        'Der Würfel hat die Kantenlänge $a$. Alle drei Pyramiden haben ihre Spitze in derselben Würfelecke. Jede hat ein Quadrat mit $G = a^2$ als Grundfläche und die Höhe $h = a$.':
            'Ребро куба має довжину $a$. Усі три піраміди мають вершину в одній і тій самій вершині куба. Основа кожної — квадрат площею $S_\\text{осн} = a^2$, а висота $h = a$.',
        // diagramm7 (Säulen-, Linien-, Kreisdiagramm = стовпчаста, лінійна, кругова діаграма; the voters of the class election get
        // Ukrainian names as in lb4: Анна, Богдан, Віктор, Дарина)
        'zu Fuß': 'Пішки', 'Fahrrad': 'Велосипед', 'Bus, Bahn': 'Автобус, поїзд', 'Auto': 'Авто',
        'Anna': 'Анна', 'Ben': 'Богдан', 'Cem': 'Віктор', 'Dana': 'Дарина', 'Antworten': 'Відповіді', 'Stimmen': 'Голоси', 'cm': 'см',
        'Säulendiagramm': 'Стовпчаста', 'Liniendiagramm': 'Лінійна', 'Kreisdiagramm': 'Кругова', 'Diagramm': 'Діаграма',
        'Woche': 'Тиждень', 'Anteil': 'Частка', 'Winkel': 'Кут', 'weniger': 'менше', 'mehr': 'більше',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'Лінійна діаграма тут не підходить: категорії не мають порядку, і між ними немає проміжних значень.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'Кругова діаграма тут не підходить: вона показує частки цілого. Висоти за окремі тижні разом не утворюють змістовного цілого.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'Лінійна діаграма підходить: вона показує, як величина змінюється з часом.',
        // book uk-9 mathegy7-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // schraegbild7 (the areas S_осн, S_біч, S_повн and the density ρ as in the Ukrainian pages, German G, M, O, ϱ)
        [' · Ecken $', ' · вершини $'], ['$ · Kanten $', '$ · ребра $'], ['$ · Flächen $', '$ · грані $'], ['Ecken $e = ', 'Вершини $e = '],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>Об’ємний рисунок:</b> ребра, що йдуть углиб, проводь під кутом $45^\\circ$ і скорочуй <b>удвічі</b>. Усі інші ребра мають справжню довжину. Невидимі ребра — штрихові.'],
        ["<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. Bezeichnung: $A'$ im Grundriss, $A''$ im Aufriss.",
            "<b>Вигляд спереду</b> (угорі): тіло спереду. <b>Вигляд згори</b> (унизу): тіло згори. Відповідні точки лежать на <b>лінії зв’язку</b>, перпендикулярній до осі проєкцій $x_{12}$. Позначення: $A'$ на вигляді згори, $A''$ на вигляді спереду."],
        ['Die Seitenkante ', 'Бічне ребро '],
        [" liegt schräg im Raum. In beiden Rissen erscheint sie <b>verkürzt</b>. Drehe sie im Grundriss um $S'$, bis sie parallel zur Rissachse liegt: $B_0'$. Die Ordnungslinie führt zu $B_0''$. Die Strecke ",
            " лежить у просторі похило. На обох проєкціях воно <b>скорочене</b>. Поверни його на вигляді згори навколо $S'$, поки воно не стане паралельним осі проєкцій: $B_0'$. Лінія зв’язку веде до $B_0''$. Відрізок "],
        [' zeigt die <b>wahre Länge</b>.', ' показує <b>справжню довжину</b>.'], ['Gemessen: $', 'Виміряно: $'],
        ['$h_s$ ist die Höhe einer Seitenfläche, hier gemessen: $h_s \\approx ', '$h_s$ — апофема (висота бічної грані), тут виміряно: $h_s \\approx '],
        ['$V = V_{\\text{groß}} - V_{\\text{klein}}$: Ergänze den Stumpf zur ganzen Pyramide (Höhe $', '$V = V_{\\text{вел}} - V_{\\text{мал}}$: доповни зрізану піраміду до повної (висота $'],
        ['$ cm) und ziehe die kleine Spitze ab.', '$ см) і відніми малу піраміду біля вершини.'],
        ['Die vier Seitenflächen sind Trapeze mit der Höhe $h_s \\approx ', 'Чотири бічні грані — трапеції з висотою $h_s \\approx '],
        ['$G = a \\cdot b$ · $M = u \\cdot h$ · $O = 2G + M$ · $V = G \\cdot h$',
            '$S_\\text{осн} = a \\cdot b$ · $S_\\text{біч} = P_\\text{осн} \\cdot h$ · $S_\\text{повн} = 2S_\\text{осн} + S_\\text{біч}$ · $V = S_\\text{осн} \\cdot h$'],
        ['$M = u \\cdot h$ · $O = 2G + M$ · $V = G \\cdot h$', '$S_\\text{біч} = P_\\text{осн} \\cdot h$ · $S_\\text{повн} = 2S_\\text{осн} + S_\\text{біч}$ · $V = S_\\text{осн} \\cdot h$'],
        ['$G \\approx ', '$S_\\text{осн} \\approx '], ['$M \\approx ', '$S_\\text{біч} \\approx '], ['$O \\approx ', '$S_\\text{повн} \\approx '], ['\\varrho', '\\rho'],
        // drittel7
        ['Drei gleiche Pyramiden füllen den Würfel: $3 \\cdot V_{\\text{Pyramide}} = a^3$, also ', 'Три однакові піраміди заповнюють куб: $3 \\cdot V_{\\text{піраміди}} = a^3$, отже, '],
        ['$V_{\\text{Pyramide}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$', '$V_{\\text{піраміди}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot S_\\text{осн} \\cdot h$'],
        // diagramm7: the titles of the data sets (also inside <b> and in the label of the picture)
        ['Wie kommst du zur Schule? Umfrage in einer Klasse', 'Як ти добираєшся до школи? Опитування в класі'],
        ['Klassensprecherwahl: Stimmen', 'Вибори старости класу: голоси'], ['Höhe einer Sonnenblume, jede Woche gemessen', 'Висота соняшника, виміряна щотижня'],
        // book uk-9 mathegy7-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // book uk-5 mathe9-uk:
        // schraegbild7 and faltnetz7: the body in bold and in the picture's label, the material of the mass, the pyramid's formulas
        ...(() => {
            const B = { 'Würfel': 'Куб', 'Quader': 'Прямокутний паралелепіпед', 'Dreiecksprisma': 'Трикутна призма', 'Sechseckprisma': 'Шестикутна призма',
                'Quadratische Pyramide': 'Чотирикутна піраміда', 'Dreieckspyramide': 'Трикутна піраміда', 'Pyramidenstumpf': 'Зрізана піраміда',
                'Tetraeder': 'Тетраедр', 'Oktaeder': 'Октаедр', 'Dodekaeder': 'Додекаедр', 'Ikosaeder': 'Ікосаедр' };
            const K = '(' + Object.keys(B).join('|') + ')';
            const N = { 'Dreieck': ['трикутник', 'трикутники', 'трикутників'], 'Viereck': ['чотирикутник', 'чотирикутники', 'чотирикутників'],
                'Fünfeck': ['п’ятикутник', 'п’ятикутники', 'п’ятикутників'], 'Sechseck': ['шестикутник', 'шестикутники', 'шестикутників'] };
            return [
                [new RegExp('<b>' + K + '</b>', 'g'), (m, k) => '<b>' + B[k] + '</b>'],
                [new RegExp('^' + K + ' im (Schrägbild|Zweitafelbild)$'), (m, k, w) => (w === 'Schrägbild' ? 'Об’ємний рисунок: ' : 'Креслення у двох проєкціях: ') + B[k].toLowerCase()],
                [/Masse aus (Fichtenholz|Glas|Stahl) \(\$\\varrho = /, (m, s) => 'Маса ' + ({ 'Fichtenholz': 'з ялини', 'Glas': 'зі скла', 'Stahl': 'зі сталі' })[s] + ' ($\\rho = '],
                [/\$M = (\d) \\cdot \\tfrac12 \\cdot a \\cdot h_s\$ · \$O = G \+ M\$ · \$V = \\tfrac13 \\cdot G \\cdot h\$/,
                    (m, n) => '$S_\\text{біч} = ' + n + ' \\cdot \\tfrac12 \\cdot a \\cdot h_s$ · $S_\\text{повн} = S_\\text{осн} + S_\\text{біч}$ · $V = \\tfrac13 \\cdot S_\\text{осн} \\cdot h$'],
                [/(\d+) (Dreieck|Viereck|Fünfeck|Sechseck)e?(?=, |<\/p>)/g, (m, n, k) => n + ' ' + BuchUK.plural(n, ...N[k])],
                [/Alle Flächen sind gleiche regelmäßige (Dreieck|Viereck|Fünfeck|Sechseck)e, an jeder Ecke stoßen (\d+) zusammen\./,
                    (m, k, n) => 'Усі грані — однакові правильні ' + N[k][1] + ', у кожній вершині сходяться ' + n + ' ' + BuchUK.plural(n, 'грань', 'грані', 'граней') + '.'],
            ];
        })(),
        // diagramm7: the label of the picture and the sum under the table with the Ukrainian plural
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, k) => ({ 'Säulendiagramm': 'Стовпчаста діаграма', 'Liniendiagramm': 'Лінійна діаграма',
            'Kreisdiagramm': 'Кругова діаграма' })[k] + ': ' + t],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 % = 360°\. Im Kreisdiagramm gehören zu 1 % genau 3,6°\./, (m, n, u) => 'Разом: ' + n + ' ' +
            (u === 'Antworten' ? BuchUK.plural(n, 'відповідь', 'відповіді', 'відповідей') : BuchUK.plural(n, 'голос', 'голоси', 'голосів')) +
            ' = 100 % = 360°. На круговій діаграмі 1 % відповідає рівно 3,6°.'],
        // book uk-9 mathegy7-uk:
    ]
});
