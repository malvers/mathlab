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
        // prozent7 (Grundwert = ціле G, Prozentwert = частина W, Prozentsatz = відсоток p %, terminolohiia uk-3; the sentences with numbers are rules)
        'Grundwert $G$': 'Ціле $G$', 'Prozentsatz $p\\,\\%$': 'Відсоток $p\\,\\%$', 'Änderung um': 'Зміна на',
        'Danach um denselben Prozentsatz zurück': 'Потім назад на той самий відсоток', 'Balken vor und nach der Änderung': 'Смуги до і після зміни',
        'Die drei Grundaufgaben:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$':
            'Три основні задачі:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$',
        'Neuer Wert:': 'Нове значення:',
        // diagramm7 (стовпчаста / лінійна / кругова діаграма; the class election with Ukrainian names)
        'Wie kommst du zur Schule? Umfrage in einer Klasse': 'Як ти добираєшся до школи? Опитування в класі', 'Antworten': 'Відповіді', 'zu Fuß': 'пішки',
        'Fahrrad': 'велосипед', 'Bus, Bahn': 'автобус, поїзд', 'Auto': 'автомобіль', 'Klassensprecherwahl: Stimmen': 'Вибори старости класу: голоси', 'Stimmen': 'Голоси',
        'Anna': 'Анна', 'Ben': 'Богдан', 'Cem': 'Семен', 'Dana': 'Дарина',
        'Höhe einer Sonnenblume, jede Woche gemessen': 'Висота соняшника, виміряна щотижня',
        'Säulendiagramm': 'Стовпчаста діаграма', 'Liniendiagramm': 'Лінійна діаграма', 'Kreisdiagramm': 'Кругова діаграма', 'Diagramm': 'Діаграма',
        'Woche': 'Тиждень', 'Winkel': 'Кут', 'Anteil': 'Частка', 'weniger': 'менше', 'mehr': 'більше', 'cm': 'см',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'Лінійна діаграма тут не підходить: категорії не мають порядку, і між ними немає проміжних значень.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'Кругова діаграма тут не підходить: вона показує частки одного цілого. Висоти за окремі тижні разом не утворюють змістовного цілого.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'Лінійна діаграма підходить: вона показує, як величина змінюється з часом.',
        // zahlengerade7 (Zahlengerade = координатна пряма, Betrag = модуль, Gegenzahl = протилежне число)
        'Gegenzahlen': 'Протилежні числа', 'Addieren': 'Додавання', 'Subtrahieren': 'Віднімання', 'Rechenart': 'Дія',
        'erste Zahl $a$': 'перше число $a$', 'zweite Zahl $b$': 'друге число $b$',
        'Zieh die Punkte $a$ und $b$ auf der Zahlengeraden. Sie rasten in halben Schritten ein.': 'Перетягуй точки $a$ і $b$ на координатній прямій. Вони зупиняються з кроком $\\tfrac12$.',
        'Zahlengerade mit rationalen Zahlen': 'Координатна пряма з раціональними числами', 'Rechnen als Bewegung auf der Zahlengeraden': 'Обчислення як рух по координатній прямій',
        'Betrag:': 'Модуль:', ', der Abstand von der Null · Gegenzahl:': ', відстань від нуля · протилежне число:', ', gespiegelt an der Null': ', симетричне відносно нуля',
        'Eine positive Zahl addieren: nach rechts. Eine negative Zahl addieren: nach links.': 'Додати додатне число — рух праворуч. Додати від’ємне число — рух ліворуч.',
        'Start': 'Початок',
        // zahlbereiche7 (ℕ with 0 as in the German school, ℚ⁺ = дробові числа, as uk-2)
        'Wohin gehört die Zahl?': 'Куди належить число?', 'Nächste Zahl': 'Наступне число', 'DIE ZAHL': 'ЧИСЛО',
        '$\\mathbb{Z}$, aber nicht $\\mathbb{N}$': '$\\mathbb{Z}$, але не $\\mathbb{N}$', '$\\mathbb{Q}^+$, aber nicht $\\mathbb{N}$': '$\\mathbb{Q}^+$, але не $\\mathbb{N}$',
        'nur $\\mathbb{Q}$': 'лише $\\mathbb{Q}$', 'Nur das Bild': 'Лише рисунок', 'Teilmengen': 'Підмножини', 'Schnittmenge': 'Переріз', 'Vereinigung': 'Об’єднання', 'Mengen': 'Множини',
        'rationale Zahlen': 'раціональні числа', 'ganze Zahlen': 'цілі числа', 'gebrochene Zahlen': 'дробові числа', 'natürliche': 'натуральні',
        'Mengendiagramm: natürliche, ganze, gebrochene und rationale Zahlen': 'Діаграма множин: натуральні, цілі, дробові й раціональні числа',
        'In welchen Teil des Bildes gehört sie? Tippe auf einen Knopf oder ins Bild.': 'До якої частини рисунка воно належить? Торкнися кнопки або рисунка.',
        'Die <b>ganzen</b> Zahlen $\\mathbb{Z}$ und die <b>gebrochenen</b> Zahlen $\\mathbb{Q}^+$ überlappen sich. Im Überlapp liegen die <b>natürlichen</b> Zahlen $\\mathbb{N}$. Alles zusammen liegt in den <b>rationalen</b> Zahlen $\\mathbb{Q}$.':
            '<b>Цілі</b> числа $\\mathbb{Z}$ і <b>дробові</b> числа $\\mathbb{Q}^+$ перекриваються. У спільній частині лежать <b>натуральні</b> числа $\\mathbb{N}$. Усе разом лежить у множині <b>раціональних</b> чисел $\\mathbb{Q}$.',
        // vorzeichen7 (Vorzeichenregeln = правила знаків, Potenz = степінь; the switch "Potenzen" is a rule below)
        'Multiplizieren': 'Множення', 'Muster': 'Закономірність', 'erster Faktor': 'перший множник', 'Nächste Zeile': 'Наступний рядок',
        'positiv': 'додатне', 'negativ': 'від’ємне', 'Die Ergebnisse auf der Zahlengeraden': 'Результати на координатній прямій',
        'Wie geht das Muster weiter? Überlege, bevor du die nächste Zeile aufdeckst.': 'Як продовжується закономірність? Поміркуй, перш ніж відкрити наступний рядок.',
        'Plus mal minus ergibt minus.': 'Плюс на мінус дає мінус.', 'Minus mal minus ergibt plus. Minus mal plus ergibt minus.': 'Мінус на мінус дає плюс. Мінус на плюс дає мінус.',
        'Gerader Exponent: positiv. Ungerader Exponent: negativ. Denn je zwei Minuszeichen heben sich auf.':
            'Парний показник — додатне. Непарний показник — від’ємне. Бо кожні два мінуси взаємно знищуються.',
        'Vorsicht: $-2^2 = -(2 \\cdot 2) = -4$, aber $(-2)^2 = 4$. Die Klammer entscheidet.': 'Обережно: $-2^2 = -(2 \\cdot 2) = -4$, але $(-2)^2 = 4$. Усе вирішують дужки.',
        // the step buttons of vorzeichen7 and umstellen7 (the same words as gy5.js and os5.js, not loaded on these pages)
        'Von vorn': 'Спочатку', 'Nächster Schritt': 'Наступний крок', 'Alle Schritte': 'Усі кроки',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'Терези в рівновазі: ліворуч три коробки x і дві гирі, праворуч одна коробка x і шість гир',
        // umstellen7 (the perimeter P and the area S as uk-1, the base area S_осн as uk-2: rules below; the buttons "nach $b$" show only the letter)
        'Rechteck': 'Прямокутник', 'Umfang': 'Периметр', 'Geschwindigkeit': 'Швидкість', 'Pyramide': 'Піраміда', 'Formel': 'Формула', 'Dichte': 'Густина',
        'Quader': 'Прямокутний паралелепіпед', '⇄ Seiten tauschen': '⇄ Поміняти частини місцями', 'umstellen nach': 'виразити',
        // the solids of BODY and the 3D stage Stage7 (module helpers; "Würfel" = куб here, the die of zufall6 is a rule of uk-2)
        'Würfel': 'Куб', 'Quadratische Pyramide': 'Чотирикутна піраміда', 'Dreieckspyramide': 'Трикутна піраміда', 'Pyramidenstumpf': 'Зрізана піраміда',
        'Tetraeder': 'Тетраедр', 'Oktaeder': 'Октаедр', 'Dodekaeder': 'Додекаедр', 'Ikosaeder': 'Ікосаедр', 'Körper in 3D': 'Тривимірне тіло',
        'Ziehen zum Drehen': 'Перетягни, щоб повернути', 'Dreiecksprisma': 'Трикутна призма', 'Sechseckprisma': 'Шестикутна призма',
        // schraegbild7 (Schrägbild = об’ємний рисунок, Zweitafelbild = дві проєкції: Aufriss / Grundriss = вигляд спереду / вигляд згори,
        // Rissachse = вісь проєкцій x12, Ordnungslinie = лінія зв’язку, wahre Länge = справжня довжина)
        'Schrägbild': 'Об’ємний рисунок', 'Zweitafelbild': 'Дві проєкції', 'Wahre Länge': 'Справжня довжина', 'Darstellung': 'Подання', 'Körper': 'Тіло',
        'Quadr. Pyramide': 'Чотирикутна піраміда', 'Kante $b$': 'Ребро $b$', 'Deckkante $b$': 'Ребро верхньої основи $b$', 'Grundkante $a$': 'Ребро основи $a$',
        'Höhe $h$': 'Висота $h$', 'AUFRISS': 'ВИГЛЯД СПЕРЕДУ', 'GRUNDRISS': 'ВИГЛЯД ЗГОРИ',
        // faltnetz7
        'Falten': 'Складання', '▶ Zusammenfalten': '▶ Скласти', '◀ Auffalten': '◀ Розгорнути', 'Ein Netz faltet sich zu einem Körper': 'Розгортка складається в тіло',
        // eckenwinkel7 (regular polygons around one vertex; the polygon names Dreiecke … Sechsecke are words of os7.js)
        'Vieleck': 'Многокутник', 'Anzahl an der Ecke': 'Кількість при вершині', 'flach': 'площина',
        'Spalten: wie viele Vielecke an einer Ecke. Genau fünf Felder haben ein Häkchen: Es gibt genau fünf platonische Körper.':
            'Стовпці: скільки многокутників при одній вершині. Рівно п’ять клітинок мають галочку: існує рівно п’ять правильних многогранників (платонових тіл).',
        'Dreiecke': 'Трикутники', 'Quadrate': 'Квадрати', 'Fünfecke': 'П’ятикутники', 'Sechsecke': 'Шестикутники',
        // schraegbild7 with data-calc (the materials of the mass)
        'Glas': 'Скло', 'Stahl': 'Сталь',
        // book uk-4 mathe8-uk:
        // the gy7 helpers outside every widget (BODY and the 3D stage; check.mjs gy7/*): "Würfel" (the cube) is a rule below, tied to the
        // seg button, because "Würfel" is also the die (гральний кубик) in other modules
        'Quader': 'Прямокутний паралелепіпед', 'Dreiecksprisma': 'Трикутна призма', 'Sechseckprisma': 'Шестикутна призма',
        'Quadratische Pyramide': 'Чотирикутна піраміда', 'Quadr. Pyramide': 'Чотирикутна піраміда', 'Dreieckspyramide': 'Трикутна піраміда',
        'Pyramidenstumpf': 'Зрізана піраміда', 'Tetraeder': 'Тетраедр', 'Oktaeder': 'Октаедр', 'Dodekaeder': 'Додекаедр', 'Ikosaeder': 'Ікосаедр',
        'Körper in 3D': 'Тривимірне тіло', 'Ziehen zum Drehen': 'Потягни, щоб повернути',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'Терези в рівновазі: ліворуч три скриньки x і дві гирі, праворуч одна скринька x і шість гир',
        // umstellen7 (eine Formel umstellen = виразити змінну з формули; the buttons "nach $b$" show only the letter, the label says what it is)
        'Rechteck': 'Прямокутник', 'Umfang': 'Периметр', 'Geschwindigkeit': 'Швидкість', 'Dichte': 'Густина', 'Pyramide': 'Піраміда', 'Formel': 'Формула',
        '⇄ Seiten tauschen': '⇄ Поміняти частини місцями', 'umstellen nach': 'Виразити', 'Nächster Schritt': 'Наступний крок', 'Von vorn': 'Спочатку',
        // kreisgerade7 (Passante = пряма, що не перетинає коло; Sekante = січна, Tangente = дотична, Sehne = хорда; the sentences are rules below)
        'Passante': 'Поза колом', 'Sekante': 'Січна', 'Tangente': 'Дотична',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            'Пересувай дві точки прямої. Коли відстань $d$ наближається до радіуса $r$, пряма фіксується як дотична.',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': 'Коло з прямою, що не перетинає коло, січною і дотичною',
        'Kreis mit einer verschiebbaren Geraden': 'Коло з прямою, яку можна пересувати',
        // kreiswinkel7 (Peripheriewinkel = вписаний кут, Zentriwinkel = центральний кут, Sehnenviereck = вписаний чотирикутник)
        'Thales': 'Фалес', 'Peripheriewinkel': 'Вписаний кут', 'Sehnenviereck': 'Вписаний чотирикутник', 'Satz': 'Теорема', 'Zentriwinkel': 'Центральний кут',
        'Beweisidee zeigen': 'Показати ідею доведення',
        'Satz des Thales: Dreieck über dem Durchmesser': 'Теорема Фалеса: трикутник над діаметром',
        'Peripheriewinkel und Zentriwinkel über einem Kreisbogen': 'Вписаний і центральний кути, що спираються на дугу',
        'Sehnenviereck mit seinen vier Winkeln': 'Вписаний чотирикутник і його чотири кути',
        // book uk-5 mathe9-uk:
        // schraegbild7, faltnetz7, drittel7 for the pyramids (Schrägbild = рисунок (косокутна проєкція), Zweitafelbild = креслення у двох
        // проєкціях, Aufriss / Grundriss = вигляд спереду / згори, Ordnungslinie = лінія зв’язку; the bodies as gy6 of uk-2)
        'Fichtenholz': 'Ялина', 'Glas': 'Скло', 'Stahl': 'Сталь', 'Schrägbild': 'Об’ємний рисунок', 'Zweitafelbild': 'Дві проєкції', 'Wahre Länge': 'Справжня довжина',
        'Darstellung': 'Подання', 'Körper': 'Тіло', 'Grundkante $a$': 'Ребро основи $a$', 'Kante $b$': 'Ребро $b$', 'Höhe $h$': 'Висота $h$', 'Stoff': 'Матеріал',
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
        'zu Fuß': 'пішки', 'Fahrrad': 'велосипед', 'Bus, Bahn': 'автобус, поїзд', 'Auto': 'автомобіль',
        'Anna': 'Анна', 'Ben': 'Богдан', 'Cem': 'Віктор', 'Dana': 'Дарина', 'Antworten': 'Відповіді', 'Stimmen': 'Голоси', 'cm': 'см',
        'Säulendiagramm': 'Стовпчаста', 'Liniendiagramm': 'Лінійна', 'Kreisdiagramm': 'Кругова', 'Diagramm': 'Діаграма',
        'Woche': 'Тиждень', 'Anteil': 'Частка', 'Winkel': 'Кут', 'weniger': 'менше', 'mehr': 'більше',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'Лінійна діаграма тут не підходить: категорії не мають порядку, і між ними немає проміжних значень.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'Кругова діаграма тут не підходить: вона показує частки цілого. Висоти за окремі тижні разом не утворюють змістовного цілого.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'Лінійна діаграма підходить: вона показує, як величина змінюється з часом.',
        // book uk-9 mathegy7-uk:
        // dreieckkreise7 (Umkreis = описане коло, Inkreis = вписане коло; the centres keep the widget's U and I, the radii r and ρ, as uk-8;
        // the sentences with the coloured lines and the aria label "Kreis" of the switch are rules)
        'Umkreis': 'Описане коло', 'Inkreis': 'Вписане коло', 'Dreieck mit Umkreis': 'Трикутник з описаним колом', 'Dreieck mit Inkreis': 'Трикутник із вписаним колом',
        'Zieh an den Ecken. In der Nähe von $90^\\circ$ rastet der Winkel an der gezogenen Ecke als rechter Winkel ein.':
            'Пересувай вершини. Поблизу $90^\\circ$ кут при вершині, яку ти пересуваєш, фіксується як прямий.',
        'Das Dreieck ist <b>rechtwinklig</b>: $U$ liegt genau in der Mitte der längsten Seite. Das ist der Satz des Thales von der anderen Seite gesehen.':
            'Трикутник <b>прямокутний</b>: $U$ лежить точно на середині найдовшої сторони. Це теорема Фалеса, побачена з іншого боку.',
        'Das Dreieck ist <b>stumpfwinklig</b>: $U$ liegt <b>außerhalb</b> des Dreiecks.': 'Трикутник <b>тупокутний</b>: $U$ лежить <b>поза</b> трикутником.',
        'Das Dreieck ist <b>spitzwinklig</b>: $U$ liegt <b>innerhalb</b> des Dreiecks.': 'Трикутник <b>гострокутний</b>: $U$ лежить <b>усередині</b> трикутника.',
        'Der Inkreis berührt jede Seite. $I$ liegt immer innerhalb des Dreiecks.': 'Вписане коло дотикається до кожної сторони. $I$ завжди лежить усередині трикутника.',
        'Die drei Ecken liegen fast auf einer Geraden. Zieh eine Ecke weiter weg.': 'Три вершини лежать майже на одній прямій. Відсунь одну вершину далі.',
        // konstruktion7 (Planfigur = рисунок-ескіз, Thaleskreis = коло Фалеса, the case WSW = КСК as uk-2; the steps are whole list items;
        // the step buttons 'Alle Schritte', 'Von vorn' are words of the uk-3 block above, 'Winkel $\\alpha$' is in geometrie)
        'Tangenten von P': 'Дотичні з точки P', 'Dreieck aus c, α, β': 'Трикутник за c, α, β', 'Tangenten an zwei Kreise': 'Дотичні до двох кіл',
        'Konstruktion': 'Побудова', '◀ Zurück': '◀ Назад', 'Weiter ▶': 'Далі ▶', 'Winkel $\\beta$': 'Кут $\\beta$', 'c = 6 cm': 'c = 6 см',
        'Konstruktion der Tangenten von einem Punkt an einen Kreis': 'Побудова дотичних до кола з точки',
        'Konstruktion eines Dreiecks aus einer Seite und zwei Winkeln': 'Побудова трикутника за стороною і двома кутами',
        'Konstruktion der gemeinsamen Tangenten an zwei Kreise': 'Побудова спільних дотичних до двох кіл',
        'Gegeben sind ein Kreis $k$ um $M$ mit $r = 2$ cm und ein Punkt $P$ außerhalb von $k$.': 'Дано коло $k$ із центром $M$ і $r = 2$ см та точку $P$ поза колом $k$.',
        'Verbinde $M$ und $P$.': 'Сполучи $M$ і $P$.',
        'Konstruiere die Mittelsenkrechte von $\\overline{MP}$: zwei Kreisbögen um $M$ und $P$ mit demselben Radius. Sie schneidet $\\overline{MP}$ im Mittelpunkt $H$.':
            'Побудуй серединний перпендикуляр до $\\overline{MP}$: дві дуги з центрами $M$ і $P$ однакового радіуса. Він перетинає $\\overline{MP}$ у середині $H$.',
        'Zeichne den Kreis um $H$ durch $M$ und $P$, den Thaleskreis über $\\overline{MP}$.': 'Проведи коло з центром $H$ через $M$ і $P$ — коло Фалеса над $\\overline{MP}$.',
        'Er schneidet $k$ in $B_1$ und $B_2$. Nach dem Satz des Thales sind die Winkel $\\angle MB_1P$ und $\\angle MB_2P$ rechte Winkel.':
            'Воно перетинає $k$ у точках $B_1$ і $B_2$. За теоремою Фалеса кути $\\angle MB_1P$ і $\\angle MB_2P$ прямі.',
        'Die Geraden $PB_1$ und $PB_2$ stehen in $B_1$ und $B_2$ senkrecht auf dem Radius: Das sind die beiden Tangenten von $P$ an $k$.':
            'Прямі $PB_1$ і $PB_2$ перпендикулярні до радіусів у точках $B_1$ і $B_2$: це дві дотичні з точки $P$ до кола $k$.',
        'Fertige eine Planfigur an und markiere, was gegeben ist: $c = 6$ cm, $\\alpha$ und $\\beta$. Das ist der Fall WSW.':
            'Зроби рисунок-ескіз і познач, що дано: $c = 6$ см, $\\alpha$ і $\\beta$. Це випадок КСК (сторона і два прилеглі кути).',
        'Zeichne die Strecke $\\overline{AB}$ mit $c = 6$ cm.': 'Накресли відрізок $\\overline{AB}$ завдовжки $c = 6$ см.',
        'Trage in $A$ den Winkel $\\alpha$ an.': 'Побудуй при вершині $A$ кут $\\alpha$.', 'Trage in $B$ den Winkel $\\beta$ an.': 'Побудуй при вершині $B$ кут $\\beta$.',
        'Die freien Schenkel schneiden sich im Punkt $C$.': 'Вільні сторони кутів перетинаються в точці $C$.',
        'Zeichne das Dreieck $ABC$. Probe: Miss $\\gamma$ und vergleiche mit $180^\\circ - \\alpha - \\beta$.':
            'Накресли трикутник $ABC$. Перевірка: виміряй $\\gamma$ і порівняй із $180^\\circ - \\alpha - \\beta$.',
        'Gegeben sind $k_1$ um $M_1$ mit $r_1 = 2$ cm und $k_2$ um $M_2$ mit $r_2 = 1$ cm. Gesucht sind die beiden gemeinsamen äußeren Tangenten.':
            'Дано коло $k_1$ із центром $M_1$ і $r_1 = 2$ см та коло $k_2$ із центром $M_2$ і $r_2 = 1$ см. Треба побудувати дві спільні зовнішні дотичні.',
        'Zeichne den Hilfskreis $h$ um $M_1$ mit dem Radius $r_1 - r_2 = 1$ cm.': 'Проведи допоміжне коло $h$ із центром $M_1$ і радіусом $r_1 - r_2 = 1$ см.',
        'Konstruiere die Tangenten von $M_2$ an $h$ wie bei „Tangenten von P“: Der Thaleskreis über $\\overline{M_1M_2}$ schneidet $h$ in $T_1$ und $T_2$.':
            'Побудуй дотичні з точки $M_2$ до кола $h$, як у задачі «Дотичні з точки P»: коло Фалеса над $\\overline{M_1M_2}$ перетинає $h$ у точках $T_1$ і $T_2$.',
        'Verlängere $M_1T_1$ und $M_1T_2$ bis zum Kreis $k_1$: die Berührungspunkte $B_1$ und $B_2$.': 'Продовж $M_1T_1$ і $M_1T_2$ до кола $k_1$: це точки дотику $B_1$ і $B_2$.',
        'Verschiebe die Hilfstangenten um $r_2$ nach außen: Die Parallelen durch $B_1$ und $B_2$ sind die gemeinsamen Tangenten. Sie berühren $k_2$ dort, wo der Radius senkrecht auf ihnen steht.':
            'Перенеси допоміжні дотичні на $r_2$ назовні: паралельні їм прямі через $B_1$ і $B_2$ — це спільні дотичні. Вони дотикаються до $k_2$ там, де радіус перпендикулярний до них.',
        'Du kannst $P$ verschieben, in jedem Schritt.': 'Точку $P$ можна пересувати на кожному кроці.', 'Du kannst $M_2$ verschieben, in jedem Schritt.': 'Точку $M_2$ можна пересувати на кожному кроці.',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // prozent7: the check and the way back
        ['Probe: $', 'Перевірка: $'], ['Zurückrechnen auf den Grundwert: $', 'Назад до цілого: $'],
        // zahlengerade7: order, distance, and adding as a move
        ['b$, denn $', 'b$, бо $'], [' liegt weiter <b>links</b>.', ' лежить <b>лівіше</b>.'], ['Abstand von $a$ und $b$: $', 'Відстань між $a$ і $b$: $'],
        ['Start bei $', 'Початок у точці $'], ['$, dann $', '$, потім на $'], ['nach <b>rechts</b>', '<b>праворуч</b>'], ['nach <b>links</b>', '<b>ліворуч</b>'],
        ['$ gar nicht.', '$ — тобто залишаємося на місці.'],
        ['Eine Zahl subtrahieren heißt ihre <b>Gegenzahl addieren</b>. ', 'Відняти число — це <b>додати протилежне до нього число</b>. '],
        ['Minus mal minus: Wer $', 'Мінус на мінус: хто віднімає $'], ['$ abzieht, geht nach rechts.', '$, той рухається праворуч.'],
        // zahlbereiche7: why a number belongs to its set, the hint and the set operations
        ['<b>Richtig!</b> $', '<b>Правильно!</b> $'], ['eine natürliche Zahl', 'натуральне число'], [', also natürlich', ', отже, натуральне'],
        ['der Betrag von $-4$ ist $4$', 'модуль числа $-4$ дорівнює $4$'], ['ganz und negativ', 'ціле й від’ємне'], ['ein Bruch ohne Minuszeichen', 'дріб без знака «мінус»'],
        ['zwischen 2 und 3, nicht ganz', 'між 2 і 3, не ціле'], ['negativ und nicht ganz', 'від’ємне й не ціле'],
        ['Noch nicht. Tipp: ', 'Ще ні. Підказка: '], ['Hat die Zahl ein Minuszeichen, wenn du sie ausrechnest?', 'Чи має число знак «мінус», якщо його обчислити?'],
        ['Rechne die Zahl zuerst aus. Ist sie ganz?', 'Спочатку обчисли число. Воно ціле?'],
        ['<b>Teilmenge:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ und $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Jede natürliche Zahl ist auch eine ganze Zahl, aber nicht umgekehrt: $-3 \\in \\mathbb{Z}$, aber $-3 \\notin \\mathbb{N}$.',
            '<b>Підмножина:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ і $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Кожне натуральне число є також цілим, але не навпаки: $-3 \\in \\mathbb{Z}$, але $-3 \\notin \\mathbb{N}$.'],
        ['<b>Schnittmenge:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Das sind die Zahlen, die in beiden Mengen liegen: ganz <b>und</b> ohne Minuszeichen.',
            '<b>Переріз:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Це числа, які лежать в обох множинах: цілі <b>й</b> без знака «мінус».'],
        ['<b>Vereinigungsmenge:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ enthält alle Zahlen, die in mindestens einer der beiden Mengen liegen. Das ist noch nicht ganz $\\mathbb{Q}$: $-\\tfrac12$ liegt in keiner von beiden.',
            '<b>Об’єднання:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ містить усі числа, які лежать хоча б в одній із двох множин. Це ще не вся множина $\\mathbb{Q}$: $-\\tfrac12$ не лежить у жодній із них.'],
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', 'Готово. З числами: '], ['. Probe: ', '. Перевірка: '], ['Stahl, $', 'Сталь, $'], ['Wasser, $', 'Вода, $'],
        // schraegbild7: the counts under the name of the solid, the representations
        [' · Ecken $', ' · вершини: $'], ['$ · Kanten $', '$ · ребра: $'], ['$ · Flächen $', '$ · грані: $'],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>Об’ємний рисунок:</b> ребра, що йдуть углиб, проводь під кутом $45^\\circ$ і скорочуй <b>удвічі</b>. Усі інші ребра мають справжню довжину. Невидимі ребра — штрихові.'],
        ['<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. ',
            '<b>Вигляд спереду</b> (угорі): тіло спереду. <b>Вигляд згори</b> (унизу): тіло згори. Відповідні точки лежать на <b>лінії зв’язку</b>, перпендикулярній до осі проєкцій $x_{12}$. '],
        ['Bezeichnung: $A\'$ im Grundriss, $A\'\'$ im Aufriss.', 'Позначення: $A\'$ на вигляді згори, $A\'\'$ на вигляді спереду.'],
        ['Gemessen: $\\overline{SB} \\approx ', 'Виміряно: $\\overline{SB} \\approx '],
        // faltnetz7: Euler with the Ukrainian letters В, Р, Г (вершини, ребра, грані)
        ['Ecken $e = ', 'Вершини: $\\text{В} = '], ['$ · Kanten $k = ', '$ · ребра: $\\text{Р} = '], ['$ · Flächen $f = ', '$ · грані: $\\text{Г} = '],
        // eckenwinkel7
        ['Jeder Innenwinkel: $', 'Кожен внутрішній кут: $'], ['^\\circ$ · an der Ecke: $', '^\\circ$ · при вершині: $'],
        ['Weniger als $360^\\circ$: Klappt man die Lücke zu, entsteht eine räumliche Ecke. ', 'Менше ніж $360^\\circ$: якщо закрити проміжок, утвориться вершина тіла. '],
        ['Genau $360^\\circ$: Die Vielecke liegen flach in der Ebene, ein Parkett. Eine Ecke eines Körpers entsteht nicht.',
            'Рівно $360^\\circ$: многокутники лежать пласко на площині — це паркет. Вершина тіла не утворюється.'],
        ['Mehr als $360^\\circ$: Die Vielecke überlappen sich. Daraus lässt sich keine Ecke falten.', 'Більше ніж $360^\\circ$: многокутники накладаються. Скласти з них вершину неможливо.'],
        // schraegbild7 with data-calc: the height of a lateral face h_s (апофема), the frustum as a big minus a small pyramid
        ['$h_s$ ist die Höhe einer Seitenfläche, hier gemessen: $h_s \\approx ', '$h_s$ — висота бічної грані (апофема), тут виміряно: $h_s \\approx '],
        [': Ergänze den Stumpf zur ganzen Pyramide (Höhe $', ': доповни зрізану піраміду до повної (висота $'], ['$ cm) und ziehe die kleine Spitze ab.', '$ см) і відніми малу верхню піраміду.'],
        ['Die vier Seitenflächen sind Trapeze mit der Höhe $h_s \\approx ', 'Чотири бічні грані — трапеції з висотою $h_s \\approx '],
        // book uk-4 mathe8-uk:
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', 'Готово. З числами: '], ['. Probe: ', '. Перевірка: '], ['Stahl, $', 'Сталь, $'], ['Wasser, $', 'Вода, $'],
        // kreisgerade7
        [' Die Sekante geht durch $M$: Die Sehne ist ein Durchmesser.', ' Січна проходить через $M$: хорда є діаметром.'],
        // kreiswinkel7 (Zentri-Peripheriewinkelsatz = теорема про вписаний кут, Peripheriewinkelsatz = її наслідок)
        ['<b>Satz des Thales:</b> Liegt $C$ auf dem Kreis über dem Durchmesser $\\overline{AB}$, so ist der Winkel bei $C$ ein rechter Winkel.',
            '<b>Теорема Фалеса:</b> якщо $C$ лежить на колі з діаметром $\\overline{AB}$, то кут при вершині $C$ прямий.'],
        ['Die Strecke $\\overline{MC}$ teilt das Dreieck in zwei <b>gleichschenklige</b> Dreiecke, denn $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. ',
            'Відрізок $\\overline{MC}$ ділить трикутник на два <b>рівнобедрені</b> трикутники, бо $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. '],
        ['Ihre Basiswinkel sind gleich: ', 'Їхні кути при основі рівні: '], ['$\\alpha$ bei $A$ und bei $C$', '$\\alpha$ при $A$ і при $C$'], ['$\\beta$ bei $B$ und bei $C$', '$\\beta$ при $B$ і при $C$'],
        ['Winkelsumme: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, also $\\gamma = \\alpha + \\beta = 90^\\circ$.',
            'Сума кутів: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, отже, $\\gamma = \\alpha + \\beta = 90^\\circ$.'],
        ['<b>Zentri-Peripheriewinkelsatz:</b> Der Zentriwinkel ist doppelt so groß wie jeder Peripheriewinkel über demselben Bogen. ',
            '<b>Теорема про вписаний кут:</b> центральний кут удвічі більший за будь-який вписаний кут, що спирається на ту саму дугу. '],
        ['<b>Peripheriewinkelsatz:</b> Alle Peripheriewinkel über demselben Bogen sind gleich groß. Zieh $P$ auf seinem Bogen hin und her.',
            '<b>Наслідок:</b> усі вписані кути, що спираються на ту саму дугу, рівні. Пересувай $P$ по його дузі туди й назад.'],
        ['Beweisidee: Der Durchmesser durch $P$ zerlegt die Figur in gleichschenklige Dreiecke mit der Spitze $M$. ',
            'Ідея доведення: діаметр, проведений через $P$, ділить фігуру на рівнобедрені трикутники з вершиною $M$. '],
        ['An jedem ist der Außenwinkel bei $M$ doppelt so groß wie ein Basiswinkel. Liegt $M$ nicht zwischen den Schenkeln, braucht der Beweis eine Fallunterscheidung.',
            'У кожному з них зовнішній кут при $M$ удвічі більший за кут при основі. Якщо $M$ не лежить між сторонами кута, доведення потребує розгляду окремих випадків.'],
        ['<b>Satz über die Gegenwinkel im Sehnenviereck:</b> In einem Viereck, dessen Ecken auf einem Kreis liegen, ergänzen sich gegenüberliegende Winkel zu $180^\\circ$.',
            '<b>Властивість вписаного чотирикутника:</b> у чотирикутнику, вершини якого лежать на колі, сума протилежних кутів дорівнює $180^\\circ$.'],
        ['Beweisidee: Die vier Radien zerlegen das Viereck in vier gleichschenklige Dreiecke. Jeder Winkel des Vierecks besteht aus zwei Basiswinkeln. ',
            'Ідея доведення: чотири радіуси ділять чотирикутник на чотири рівнобедрені трикутники. Кожен кут чотирикутника складається з двох кутів при основі. '],
        ['$\\alpha + \\gamma$ enthält jeden der vier verschiedenen Basiswinkel genau einmal, ebenso $\\beta + \\delta$. Beide Summen sind also gleich, zusammen $360^\\circ$, jede $180^\\circ$. ',
            'Сума $\\alpha + \\gamma$ містить кожен із чотирьох різних кутів при основі рівно один раз, так само й $\\beta + \\delta$. Отже, обидві суми рівні, разом $360^\\circ$, кожна — $180^\\circ$. '],
        ['(So einfach geht es, wenn $M$ im Viereck liegt.)', '(Так просто це, якщо $M$ лежить усередині чотирикутника.)'],
        // book uk-5 mathe9-uk:
        // schraegbild7 (the areas S_осн, S_біч, S_повн and the density ρ as in the Ukrainian pages, German G, M, O, ϱ)
        [' · Ecken $', ' · вершини: $'], ['$ · Kanten $', '$ · ребра: $'], ['$ · Flächen $', '$ · грані: $'], ['Ecken $e = ', 'Вершини: $\\text{В} = '],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>Об’ємний рисунок:</b> ребра, що йдуть углиб, проводь під кутом $45^\\circ$ і скорочуй <b>удвічі</b>. Усі інші ребра мають справжню довжину. Невидимі ребра — штрихові.'],
        ["<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. Bezeichnung: $A'$ im Grundriss, $A''$ im Aufriss.",
            "<b>Вигляд спереду</b> (угорі): тіло спереду. <b>Вигляд згори</b> (унизу): тіло згори. Відповідні точки лежать на <b>лінії зв’язку</b>, перпендикулярній до осі проєкцій $x_{12}$. Позначення: $A'$ на вигляді згори, $A''$ на вигляді спереду."],
        ['Die Seitenkante ', 'Бічне ребро '],
        [" liegt schräg im Raum. In beiden Rissen erscheint sie <b>verkürzt</b>. Drehe sie im Grundriss um $S'$, bis sie parallel zur Rissachse liegt: $B_0'$. Die Ordnungslinie führt zu $B_0''$. Die Strecke ",
            " лежить у просторі похило. На обох проєкціях воно <b>скорочене</b>. Поверни його на вигляді згори навколо $S'$, поки воно не стане паралельним осі проєкцій: $B_0'$. Лінія зв’язку веде до $B_0''$. Відрізок "],
        [' zeigt die <b>wahre Länge</b>.', ' показує <b>справжню довжину</b>.'], ['Gemessen: $', 'Виміряно: $'],
        ['$h_s$ ist die Höhe einer Seitenfläche, hier gemessen: $h_s \\approx ', '$h_s$ — висота бічної грані (апофема), тут виміряно: $h_s \\approx '],
        ['$V = V_{\\text{groß}} - V_{\\text{klein}}$: Ergänze den Stumpf zur ganzen Pyramide (Höhe $', '$V = V_{\\text{вел}} - V_{\\text{мал}}$: доповни зрізану піраміду до повної (висота $'],
        ['$ cm) und ziehe die kleine Spitze ab.', '$ см) і відніми малу верхню піраміду.'],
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
        // titelbildgy7 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl',
            'Обкладинка: коло з прямокутним трикутником, що спирається на діаметр, піраміда на об’ємному рисунку, ікосаедр, кругова діаграма й координатна пряма з числом і протилежним до нього числом'],
        // konstruktion7: the warning after "$\alpha + \beta = 190^\circ$"
        [': Die freien Schenkel schneiden sich nicht. Ein solches Dreieck gibt es nicht, denn die Winkelsumme im Dreieck beträgt $180^\\circ$.',
            ': вільні сторони кутів не перетинаються. Такого трикутника не існує, бо сума кутів трикутника дорівнює $180^\\circ$.'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // prozent7: the hundred square, the bars, the values (G, W, p %), increase and decrease "на" / "до", the way back
        [/(\d+) von 100 Feldern/g, '$1 зі 100 клітинок'],
        [/^Hunderterfeld mit (\d+) gefärbten Feldern( und Prozentstreifen)?$/, (m, n, s) => 'Поле зі 100 клітинок, зафарбовано ' + n + (s ? ', і смуга відсотків' : '')],
        [/>vorher 100 % · /g, '>було 100 % · '], [/>nachher (\d+) % · /g, '>стало $1 % · '], [/>zurück (\d+) % · /g, '>назад $1 % · '],
        [/Grundwert \$G = ([^$]+)\$ · Prozentsatz \$p\\,\\% = ([^$]+)\$/g, 'Ціле $$G = $1$$ · відсоток $$p\\,\\% = $2$$'],
        [/Prozentwert (<span class="g-lam">)\$W = (\d+)\\,\\% \\text\{ von \} /g, 'Частина $1$$W = $2\\,\\% \\text{ від } '],
        [/(Steigerung|Senkung) um \$(\d+)\\,\\%\$ heißt (?:Steigerung|Senkung) <b>auf<\/b> \$(\d+)\\,\\%\$\. Der Faktor ist \$/g, (m, k, a, b) =>
            (k === 'Steigerung' ? 'Підвищення' : 'Зниження') + ' на $' + a + '\\,\\%$ означає ' + (k === 'Steigerung' ? 'підвищення' : 'зниження') +
            ' <b>до</b> $' + b + '\\,\\%$. Множник дорівнює $'],
        [/Danach um \$(\d+)\\,\\%\$ (senken|erhöhen): /g, (m, p, v) => 'Потім ' + (v === 'senken' ? 'знизити' : 'підвищити') + ' на $' + p + '\\,\\%$: '],
        [/<b class="g-warn">Nicht<\/b> der alte Wert! Die zweiten \$(\d+)\\,\\%\$ beziehen sich auf einen anderen Grundwert\./g,
            'Це <b class="g-warn">не</b> старе значення! Другі $$$1\\,\\%$$ беруть від іншого цілого.'],
        // diagramm7: the aria "<title> als Säulendiagramm" and the line under the table
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, c) => ({ 'Wie kommst du zur Schule? Umfrage in einer Klasse': 'Як ти добираєшся до школи? Опитування в класі',
            'Klassensprecherwahl: Stimmen': 'Вибори старости класу, голоси', 'Höhe einer Sonnenblume, jede Woche gemessen': 'Висота соняшника, виміряна щотижня' }[t] || t) +
            ': ' + ({ Säulendiagramm: 'стовпчаста діаграма', Liniendiagramm: 'лінійна діаграма', Kreisdiagramm: 'кругова діаграма' }[c])],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 % = 360°\. Im Kreisdiagramm gehören zu 1 % genau 3,6°\./g, (m, n, u) => 'Разом: ' + n + ' ' +
            (u === 'Antworten' ? BuchUK.plural(n, 'відповідь', 'відповіді', 'відповідей') : BuchUK.plural(n, 'голос', 'голоси', 'голосів')) +
            ' = 100 % = 360°. На круговій діаграмі 1 % відповідає рівно 3,6°.'],
        // zahlbereiche7: "Richtig: 3 von 5"
        [/Richtig: (\d+) von (\d+)/g, 'Правильно: $1 із $2'],
        // vorzeichen7: the switch "Potenzen" (степені), the pattern sentence
        [/(data-v="potenz">)(?:Potenzen|\u0003\d+\u0004)(?=<\/button>)/g, '$1Степені'],
        [/Von Zeile zu Zeile wird das Ergebnis um 3 (kleiner|größer)\. Damit das Muster weitergeht, muss \$([^$]+)\$ sein\./g,
            (m, w, f) => 'Від рядка до рядка результат ' + (w === 'kleiner' ? 'зменшується' : 'збільшується') + ' на 3. Щоб закономірність продовжувалася, має бути $' + f + '$.'],
        // umstellen7: the instruction, the buttons "nach $b$" → "$b$" (G → S_осн), and in its steps the letters of the Ukrainian textbooks:
        // area S (German A), perimeter P (German u), base area S_осн (German G); tied to the rows "um7-row" of this widget
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g,
            'Вирази з формули $$$1$$ змінну $$$2$$: виконуй те саме з <b>обома</b> частинами, доки $$$3$$ не залишиться сама.'],
        [/(<button type="button" data-v="G">)nach \$G\$(<\/button>)/g, '$1$$S_\\text{осн}$$$2'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(<\/button>)/g, '$1$2$3'],
        [/^[\s\S]*class="um7-row[\s\S]*$/, s => s.replace(/\$[^$]*\$/g, t => t.replace(/\bA\b/g, 'S').replace(/\bu\b/g, 'P').replace(/\bG\b/g, 'S_\\text{осн}'))],
        // schraegbild7: the true length (wahre Länge) of the lateral edge, the aria "Quader im Schrägbild"
        [/Die Seitenkante (<span class="g-cy">)\$\\overline\{SB\}\$(<\/span>) liegt schräg im Raum\. In beiden Rissen erscheint sie <b>verkürzt<\/b>\. Drehe sie im Grundriss um \$S'\$, bis sie parallel zur Rissachse liegt: \$B_0'\$\. /g,
            'Бічне ребро $1$$\\overline{SB}$$$2 розташоване в просторі похило. На обох виглядах воно здається <b>коротшим</b>. Поверни його на вигляді згори навколо $$S\'$$, доки воно не стане паралельним до осі проєкцій: $$B_0\'$$. '],
        [/Die Ordnungslinie führt zu \$B_0''\$\. Die Strecke (<span class="g-lam">)\$\\overline\{S''B_0''\}\$(<\/span>) zeigt die <b>wahre Länge<\/b>\./g,
            'Лінія зв’язку веде до $$B_0\'\'$$. Відрізок $1$$\\overline{S\'\'B_0\'\'}$$$2 має <b>справжню довжину</b>.'],
        [/^(.+) im (Schrägbild|Zweitafelbild)$/, (m, b, v) => ({ 'Würfel': 'Куб', 'Quader': 'Прямокутний паралелепіпед', 'Dreiecksprisma': 'Трикутна призма',
            'Sechseckprisma': 'Шестикутна призма', 'Quadratische Pyramide': 'Чотирикутна піраміда', 'Dreieckspyramide': 'Трикутна піраміда',
            'Pyramidenstumpf': 'Зрізана піраміда' }[b] || b) + (v === 'Schrägbild' ? ': об’ємний рисунок' : ': дві проєкції')],
        // faltnetz7: "6 Vierecke", "2 Dreiecke, 3 Vierecke" after the name with the Ukrainian plural, Euler В − Р + Г
        [/(\d+) (Dreiecke?|Vierecke?|Fünfecke?|Sechsecke?)(?=, |<\/p>)/g, (m, n, w) => {
            const F = { Dreieck: ['трикутник', 'трикутники', 'трикутників'], Viereck: ['чотирикутник', 'чотирикутники', 'чотирикутників'],
                Fünfeck: ['п’ятикутник', 'п’ятикутники', 'п’ятикутників'], Sechseck: ['шестикутник', 'шестикутники', 'шестикутників'] }[w.replace(/e$/, '')];
            return n + ' ' + BuchUK.plural(n, F[0], F[1], F[2]);
        }],
        [/\$e - k \+ f = /g, '$$\\text{В} - \\text{Р} + \\text{Г} = '],
        // eckenwinkel7: "So ist das <b>Ikosaeder</b> gebaut.", the gap, the aria "5 regelmäßige 3-Ecke an einer Ecke" with the Ukrainian plural
        [/So ist (?:der|das) <b>([^<]+)<\/b> gebaut\./g, (m, s) => 'Так побудовано <b>' + ({ 'Tetraeder': 'тетраедр', 'Würfel': 'куб', 'Oktaeder': 'октаедр',
            'Dodekaeder': 'додекаедр', 'Ikosaeder': 'ікосаедр' }[s] || s) + '</b>.'],
        [/>Lücke (\d+)°</g, '>Проміжок $1°<'],
        [/^(\d+) regelmäßige (\d+)-Ecke an einer Ecke$/, (m, n, k) => {
            const F = { 3: ['правильний трикутник', 'правильні трикутники', 'правильних трикутників'], 4: ['квадрат', 'квадрати', 'квадратів'],
                5: ['правильний п’ятикутник', 'правильні п’ятикутники', 'правильних п’ятикутників'], 6: ['правильний шестикутник', 'правильні шестикутники', 'правильних шестикутників'] }[k];
            return n + ' ' + (F ? BuchUK.plural(n, F[0], F[1], F[2]) : k + '-кутників') + ' при одній вершині';
        }],
        // schraegbild7 with data-calc (the output ends with "Masse aus …"): the letters of the Ukrainian textbooks S_осн, S_біч, S_повн, P_осн
        // (German G, M, O, u, as uk-2 prisma6), V_вел / V_мал, and the material of the mass
        [/^[\s\S]*Masse aus [\s\S]*$/, s => s.replace(/\$[^$]*\$/g, t => t.replace(/(?<![A-Za-z\\])G(?![A-Za-z])/g, 'S_\\text{осн}').replace(/(?<![A-Za-z\\])M(?![A-Za-z])/g, 'S_\\text{біч}')
            .replace(/(?<![A-Za-z\\])O(?![A-Za-z])/g, 'S_\\text{повн}').replace(/(?<![A-Za-z\\])u(?![A-Za-z])/g, 'P_\\text{осн}')
            .replace(/\\text\{groß\}/g, '\\text{вел}').replace(/\\text\{klein\}/g, '\\text{мал}'))],
        [/Masse aus (Fichtenholz|Glas|Stahl) \(/g, (m, s) => 'Маса, якщо тіло ' + ({ Fichtenholz: 'з ялини', Glas: 'зі скла', Stahl: 'зі сталі' }[s]) + ' ('],
        // faltnetz7 with data-set="platon": the sentence about the regular solids
        [/Alle Flächen sind gleiche regelmäßige (Dreiecke|Vierecke|Fünfecke|Sechsecke), an jeder Ecke stoßen (\d+) zusammen\./g, (m, w, n) => 'Усі грані — однакові ' +
            ({ Dreiecke: 'правильні трикутники', Vierecke: 'квадрати', Fünfecke: 'правильні п’ятикутники', Sechsecke: 'правильні шестикутники' }[w]) + ', у кожній вершині їх сходиться ' + n + '.'],
        // book uk-4 mathe8-uk:
        // BODY: the cube on its seg button
        [/(data-v="wuerfel">)Würfel(?=<)/g, '$1Куб'],
        // umstellen7: area S, perimeter P, base area S_осн as in the chapter texts (uk-1, uk-2), units in Cyrillic; tied to the markup of its output
        [/^[\s\S]*class="um7-row[\s\S]*$/, s => s.replace(/(?<![\\A-Za-z])A(?![A-Za-z])/g, 'S').replace(/(?<![\\A-Za-z])u(?![A-Za-z])/g, 'P')
            .replace(/(?<![\\A-Za-z])G(?![A-Za-z])/g, 'S_{\\text{осн}}')
            .replace(/\\text\{(cm|km|h|g)\}/g, (m, u) => '\\text{' + ({ cm: 'см', km: 'км', h: 'год', g: 'г' })[u] + '}')],
        // umstellen7: the instruction, the buttons "nach $b$" → "$b$" (the base area of the pyramid S_осн)
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g,
            'Вирази $$$2$$ з формули $$$1$$: виконуй ту саму дію з <b>обома</b> частинами, доки $$$3$$ не залишиться окремо.'],
        [/(<button type="button" data-v="G">)nach \$G\$(?=<\/button>)/g, '$1$$S_{\\text{осн}}$$'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(?=<\/button>)/g, '$1$2'],
        // the lengths of the gy7 widgets in Cyrillic (notatsiia.md): "\text{cm}" → "\text{см}"
        [/\\text\{( ?)(mm|cm|dm|km|m)\}/g, (m, s, u) => '\\text{' + s + ({ mm: 'мм', cm: 'см', dm: 'дм', km: 'км', m: 'м' })[u] + '}'],
        // kreisgerade7: the distance and the three cases with the coloured name of the line (a rule: the coloured <b> is parked before the phrases)
        [/(\$r = 3\\,\\text\{(?:cm|см)\}\$) · Abstand der Geraden vom Mittelpunkt: \$d \\approx /g, '$1 · відстань від прямої до центра: $$d \\approx '],
        [/\$d > r\$: Die Gerade hat <b>keinen<\/b> Punkt mit dem Kreis gemeinsam\. Sie ist eine (<b class="g-lam"[^>]*>)Passante<\/b>\./g,
            '$$d > r$$: пряма <b>не має</b> спільних точок із колом, вона $1не перетинає коло</b>.'],
        [/\$d = r\$: Die Gerade hat <b>genau einen<\/b> Punkt \$B\$ mit dem Kreis gemeinsam, den Berührungspunkt\. Sie ist eine (<b class="g-lam">)Tangente<\/b>\. Der Radius (\$\\overline\{MB\}\$) steht senkrecht auf ihr\./g,
            '$$d = r$$: пряма має з колом <b>рівно одну</b> спільну точку $$B$$ — точку дотику. Це $1дотична</b>. Радіус $2 перпендикулярний до неї.'],
        [/\$d < r\$: Die Gerade schneidet den Kreis in <b>zwei<\/b> Punkten \$S_1\$ und \$S_2\$\. Sie ist eine (<b class="g-cy">)Sekante<\/b>\. Die Strecke (\$\\overline\{S_1S_2\}\$) ist eine <b>Sehne<\/b>, hier etwa \$([^$]*)\$ lang\./g,
            '$$d < r$$: пряма перетинає коло у <b>двох</b> точках $$S_1$$ і $$S_2$$. Це $1січна</b>. Відрізок $2 — <b>хорда</b>, тут її довжина приблизно $$$3$$.'],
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
        // dreieckkreise7: the aria label of the switch, the sentences with the coloured lines
        [/^Kreis$/, 'Коло'],
        [/Die drei (<span class="g-cy">)(?:Mittelsenkrechten|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$U\$\. Er ist von allen drei Ecken gleich weit entfernt:/g,
            'Три $1серединні перпендикуляри$2 перетинаються в одній точці $$U$$. Вона рівновіддалена від усіх трьох вершин:'],
        [/Die drei (<span class="g-cy">)(?:Winkelhalbierenden|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$I\$\. Er hat von allen drei <b>Seiten<\/b> denselben Abstand:/g,
            'Три $1бісектриси$2 перетинаються в одній точці $$I$$. Вона віддалена від усіх трьох <b>сторін</b> на ту саму відстань:'],
        // konstruktion7: "SCHRITT 2 VON 5"
        [/SCHRITT (\d+) VON (\d+)/g, 'КРОК $1 З $2'],
    ]
});
