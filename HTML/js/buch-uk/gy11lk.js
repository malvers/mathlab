/* js/buch-uk/gy11lk.js — Ukrainian for the widgets of js/buch-gy11lk.js.
 * Loaded by the Ukrainian editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy11lk.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy11lk', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // the examples of epsdelta, stetigkeit, linapprox ("x² bei 1" = «x² у точці 1»), the products of verflechtung
        // ("Classic" and "Mix" stay as product names; Zartbitter / Vollmilch = чорний / молочний шоколад)
        'x² bei 1': 'x² у точці 1', '(x² − 4)/(x − 2) bei 2': '(x² − 4)/(x − 2) у точці 2', 'sin x / x bei 0': 'sin x / x у точці 0', '√x bei 4': '√x у точці 4',
        'Sprung bei 0': 'стрибок у точці 0', 'zwei Parabel- und Geradenstücke': 'частини параболи й прямої', 'Parameter $a$': 'Параметр $a$',
        'Gerade und Wurzel': 'пряма й корінь', 'Lücke füllen': 'заповнити «дірку»', 'Funktionswert $b$ an der Stelle 1': 'Значення функції $b$ у точці 1',
        'eˣ bei 0': 'eˣ у точці 0', 'sin x bei 0': 'sin x у точці 0', 'ln x bei 1': 'ln x у точці 1',
        'Kakao': 'Какао', 'Zucker': 'Цукор', 'Milch': 'Молоко', 'Zartbitter': 'Чорний', 'Vollmilch': 'Молочний', 'Classic': 'Classic', 'Mix': 'Mix',
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
        // epsdelta (lb1-1): Streifen = смуга, Behauptung = твердження
        'Streifenbreite $\\varepsilon$': 'Ширина смуги $\\varepsilon$',
        'Graph mit einem waagerechten Streifen der Breite Epsilon um den Grenzwert und einem senkrechten Streifen der Breite Delta um die Stelle': 'Графік із горизонтальною смугою ширини епсилон навколо границі й вертикальною смугою ширини дельта навколо точки',
        // stetigkeit (lb1-1): stetig = неперервна, Sprungstelle = стрибок, hebbare Unstetigkeit = усувний розрив, Übergangsstelle = точка стику
        'Abschnittsweise definierte Funktion mit Übergangsstelle': 'Кусково задана функція з точкою стику',
        // linapprox (lb1-2): lineare Approximation = лінійне наближення, Ausschnitt = вікно
        'Ausschnitt: halbe Breite $r$': 'Вікно: половина ширини $r$',
        'Funktionsgraph und Tangente in einem Ausschnitt, der sich verkleinern lässt': 'Графік функції й дотична у вікні, яке можна зменшувати',
        // ablnachdef (lb1-2): Schrittweite = крок, Sekante = січна, Tangente = дотична (the canvas label)
        'Schrittweite $h = 10^{-k}$': 'Крок $h = 10^{-k}$', 'Tangente': 'Дотична', '$a = e$ setzen': 'Узяти $a = e$',
        'Graph von a hoch x mit Sekante durch (0|1) und Tangente': 'Графік a в степені x із січною через (0; 1) і дотичною',
        // produktregel (lb1-3): Produktregel = похідна добутку (правило для добутку), Zuwachs = приріст, Streifen = смуга, Ecke = кутик
        'Zuwachs $h$ von $x$': 'Приріст $h$ аргументу $x$',
        // randextrema (lb1-4): globale Extrema = найбільше й найменше значення на проміжку, lokal = локальний, Rand = кінець проміжку
        'Funktionsgraph mit einem Intervall, seinen lokalen und globalen Extrema': 'Графік функції з проміжком, локальними екстремумами, найбільшим і найменшим значеннями',
        'linker Rand $a$': 'Лівий кінець $a$', 'rechter Rand $b$': 'Правий кінець $b$', 'lokales Maximum': 'локальний максимум',
        'lokales Minimum': 'локальний мінімум', 'Rand': 'кінець', 'Art': 'Вид', 'Globales Maximum': 'Найбільше значення', 'globales Minimum': 'найменше значення',
        // drehraum (lb2): Drehachse = вісь повороту, Drehmatrix = матриця повороту
        'Dieses Bild braucht js/buch-vektoren.js.': 'Для цього рисунка потрібен js/buch-vektoren.js.', 'Drehachse:': 'Вісь повороту:', 'Drehachse': 'Вісь повороту', 'x-Achse': 'вісь x', 'y-Achse': 'вісь y', 'z-Achse': 'вісь z',
        'Ein Haus wird im Raum um eine Koordinatenachse gedreht': 'Будиночок обертається в просторі навколо координатної осі',
        // verflechtung (lb2): Verflechtung = виробничий ланцюг, ME (Mengeneinheit) = од., Rohstoff / Zwischen- / Endprodukt = сировина / проміжний / кінцевий продукт
        'Tafeln „Classic“ $e_1$': 'Плитки «Classic» $e_1$', 'Boxen „Mix“ $e_2$': 'Коробки «Mix» $e_2$',
        // rettung (lb1-5): Rettungsschwimmerin = рятувальниця, Lot = перпендикуляр, Brechungsgesetz = закон заломлення (Снелліуса)
        'Tempo im Sand $v_1$ (m/s)': 'Швидкість на піску $v_1$ (м/с)', 'Tempo im Wasser $v_2$ (m/s)': 'Швидкість у воді $v_2$ (м/с)',
        'Strand und Wasser: der Weg der Rettungsschwimmerin von A über den Punkt P an der Wasserlinie zum Schwimmer B':
            'Пляж і вода: шлях рятувальниці від A через точку P на лінії води до плавця B',
        'Die Zeit T in Abhängigkeit vom Punkt x, an dem sie ins Wasser geht': 'Час T залежно від точки x, у якій вона заходить у воду',
        'Sand': 'Пісок', 'Wasser': 'Вода', 'T in s': 'T, с',
        // fixpunkt (wb2): Fixpunkt = нерухома точка, anziehend / abstoßend = притягувальна / відштовхувальна, Spinnennetz = павутиння
        'Funktion φ': 'Функція φ', 'Fixpunktiteration: Spinnennetz zwischen dem Graphen von φ und der Geraden y = x': 'Ітерація нерухомої точки: павутиння між графіком φ і прямою y = x',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
        // titelbildgy11lk (start page): an SVG aria-label only matches as a phrase
        ['Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz', 'Обкладинка: крива з дотичною, епсилон-дельта-смуга навколо точки й ітерація нерухомої точки у вигляді павутиння'],
        // epsdelta: the sentences in Ukrainian word order (the condition after «для яких»)
        ['$, Behauptung: $', '$, твердження: $'], ['$. Orange: alle $y$ mit $|y - ', '$. Помаранчева смуга: усі $y$, для яких $|y - '],
        ['Blau: Für alle $x \\neq ', 'Синя смуга: для всіх $x \\neq '], ['$ mit $|x - ', '$, для яких $|x - '],
        ['| < \\delta$ liegt $f(x)$ im orangen Streifen. Das größte passende $\\delta$ ist hier etwa <b>$', '| < \\delta$, значення $f(x)$ лежить у помаранчевій смузі. Найбільше відповідне $\\delta$ тут приблизно <b>$'],
        [' (exakt: $', ' (точно: $'],
        ['. Mach $\\varepsilon$ kleiner: Es gibt immer noch ein $\\delta > 0$. Genau das heißt „Grenzwert“.', '. Зменш $\\varepsilon$: відповідне $\\delta > 0$ однаково існує. Саме це й означає «границя».'],
        ['Kein $\\delta$ passt:', 'Жодне $\\delta$ не підходить:'],
        ['So nah man der 0 von links auch kommt, dort ist $f(x) = -1$, also mindestens 2 vom behaupteten Grenzwert entfernt. Für $\\varepsilon < 2$ scheitert jede Wahl. Die Funktion hat bei 0 keinen Grenzwert, nur einseitige.',
            'Хоч як близько підійти до 0 ліворуч, там $f(x) = -1$, тобто до заявленої границі щонайменше 2. Для $\\varepsilon < 2$ жоден вибір не вдається. У точці 0 функція не має границі, лише односторонні.'],
        // stetigkeit ("<b>Stetig an der Stelle 1:</b>" has its rule below)
        [':</b> linksseitiger Grenzwert, rechtsseitiger Grenzwert und Funktionswert stimmen überein. Der Graph lässt sich ohne Absetzen zeichnen.',
            ':</b> лівостороння границя, правостороння границя й значення функції збігаються. Графік можна намалювати, не відриваючи олівця.'],
        ['<b>Sprungstelle:</b> Die einseitigen Grenzwerte sind verschieden, der Graph springt um ', '<b>Стрибок:</b> односторонні границі різні, графік стрибає на '],
        ['. Stetig wird $f$ nur für $', '. Неперервною $f$ стає лише за $'], ['<b>Hebbare Unstetigkeit:</b> Der Grenzwert ', '<b>Усувний розрив:</b> границя '],
        [' existiert, aber der Funktionswert ist ', ' існує, але значення функції дорівнює '], ['. Mit $b = ', '. За $b = '], ['$ wird die Lücke geschlossen.', '$ «дірка» закривається.'],
        // linapprox (the separable verb "weicht … ab" as three pieces)
        ['$, Tangente in $x_0 = ', '$, дотична в точці $x_0 = '], ['$, also $f(x_0 + h)', '$, тобто $f(x_0 + h)'],
        ['Am Rand des Ausschnitts ($h = \\pm', 'На краю вікна ($h = \\pm'], ['$) weicht die Tangente höchstens um ', '$) дотична відхиляється щонайбільше на '],
        [' ab, das sind ', ', тобто на '],
        [' pro Einheit von $h$. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            ' на одиницю $h$. Зменш $r$: похибка зменшується швидше, ніж $h$, і зблизька крива виглядає як її дотична.'],
        // ablnachdef ("Für $a = 2$ geht der Quotient gegen …" has its rule below)
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0; 1)$.', ': досить знати границю $\\dfrac{a^h - 1}{h}$ при $h \\to 0$, тобто кутовий коефіцієнт у точці $(0; 1)$.'],
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0 \\mid 1)$.', ': досить знати границю $\\dfrac{a^h - 1}{h}$ при $h \\to 0$, тобто кутовий коефіцієнт у точці $(0; 1)$.'],
        ['$, also $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. ', '$, отже, $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. '],
        ['Für $a = e$ ist der Grenzwert genau 1: $\\left(e^x\\right)\' = e^x$.', 'Для $a = e$ границя дорівнює рівно 1: $\\left(e^x\\right)\' = e^x$.'],
        ['Bei welcher Basis ist der Grenzwert genau 1?', 'За якої основи границя дорівнює рівно 1?'],
        // produktregel: the SVG aria-label (only as a phrase) and the sentences
        ['Rechteck mit den Seiten u und v und seinem Zuwachs aus zwei Streifen und einer Ecke', 'Прямокутник зі сторонами u і v та його приріст із двох смуг і кутика'],
        ['$ bei $x = 1{,}5$. Wächst $x$ um $h$, wächst die Fläche $u \\cdot v$ um zwei Streifen und eine Ecke:',
            '$ при $x = 1{,}5$. Якщо $x$ збільшується на $h$, площа $u \\cdot v$ збільшується на дві смуги й кутик:'],
        ['Für $h \\to 0$ geht die Ecke $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ gegen $0 \\cdot v\'$, übrig bleibt $u\\,v\' + u\'\\,v = ',
            'При $h \\to 0$ кутик $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ прямує до $0 \\cdot v\'$, і залишається $u\\,v\' + u\'\\,v = '],
        ['$: die <b>Produktregel</b>.', '$: це <b>правило для добутку</b>.'],
        // randextrema
        ['$ auf $[', '$ на $['],
        [']$. Kandidaten: die Stellen mit $f\'(x) = 0$ und Vorzeichenwechsel im Inneren, dazu die beiden Ränder.',
            ']$. Кандидати: точки всередині, де $f\'(x) = 0$ і $f\'$ змінює знак, а також обидва кінці.'],
        [' auf dem Intervall. ', ' на проміжку. '],
        ['Ein globales Extremum liegt am <b>Rand</b>: Dort ist $f\'$ nicht null.', 'Одне з цих значень досягається на <b>кінці</b> проміжку: там $f\'$ не дорівнює нулю.'],
        ['Hier liegen beide globalen Extrema im Inneren.', 'Тут обидва значення досягаються всередині проміжку.'],
        // drehraum ("Drehung um die z-Achse um 90°:" has its rule below)
        ['$. Die Koordinate längs der Drehachse bleibt gleich, ', '$. Координата вздовж осі повороту не змінюється, '], ['die beiden anderen werden wie in der Ebene gedreht.', 'а дві інші повертаються, як на площині.'],
        // verflechtung (the order sentence and the quantities under the boxes have their rules below; the node letters R, Z, E stay as on the page)
        ['Gozinto-Graph: drei Rohstoffe, zwei Zwischenprodukte, zwei Endprodukte, an den Pfeilen die benötigten Mengen', 'Граф Гозінто: три види сировини, два проміжні продукти, два кінцеві продукти, біля стрілок — потрібні кількості'],
        ['Zwischenprodukte: $\\vec{z} = B \\cdot \\vec{e} = ', 'Проміжні продукти: $\\vec{z} = B \\cdot \\vec{e} = '], ['Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', 'Сировина: $\\vec{r} = A \\cdot \\vec{z} = '],
        ['In einem Schritt: $C = A \\cdot B = ', 'Одним кроком: $C = A \\cdot B = '], ['$ gibt den Rohstoffbedarf je Endprodukt an, und $C \\cdot \\vec{e} = ', '$ показує витрати сировини на одиницю кінцевого продукту, а $C \\cdot \\vec{e} = '],
        // rettung
        ['Bei $x = ', 'При $x = '], ['$ m braucht sie ', '$ м їй потрібно '], [' s, am schnellsten ist sie bei <b>$x \\approx ', ' с, найшвидше — при <b>$x \\approx '],
        ['$ m</b> mit ', '$ м</b>: '], [' s (grün).', ' с (зелена точка).'],
        ['Winkel zum Lot: im Sand $\\alpha = ', 'Кути з перпендикуляром: на піску $\\alpha = '], ['$, im Wasser $\\beta = ', '$, у воді $\\beta = '],
        ['$. Im Optimum ist $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: ', '$. В оптимумі $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: '],
        ['$ und $\\dfrac{\\sin ', '$ і $\\dfrac{\\sin '], ['$, das Brechungsgesetz.', '$ — закон заломлення.'],
        // fixpunkt
        ['10 Schritte', '10 кроків'],
        ['Hier ist $\\varphi\'(x^*) = 0$: Die Folge konvergiert extrem schnell, die Zahl der richtigen Stellen verdoppelt sich etwa bei jedem Schritt (das ist das Newton-Verfahren für $x^2 - 2 = 0$).',
            'Тут $\\varphi\'(x^*) = 0$: послідовність збігається надзвичайно швидко, кількість правильних знаків приблизно подвоюється на кожному кроці (це метод Ньютона для $x^2 - 2 = 0$).'],
        ['Wegen $|\\varphi\'(x^*)| < 1$ ist der Fixpunkt <b>anziehend</b>: Nahe bei $x^*$ schrumpft der Fehler bei jedem Schritt etwa um diesen Faktor.',
            'Оскільки $|\\varphi\'(x^*)| < 1$, нерухома точка <b>притягувальна</b>: поблизу $x^*$ похибка на кожному кроці приблизно множиться на це число.'],
        [' Weil $\\varphi\' < 0$ ist, springt die Folge um den Fixpunkt herum (Spirale).', ' Оскільки $\\varphi\' < 0$, послідовність перескакує з одного боку нерухомої точки на інший (спіраль).'],
        [' Weil $\\varphi\' > 0$ ist, nähert sie sich von einer Seite (Treppe).', ' Оскільки $\\varphi\' > 0$, вона наближається з одного боку (сходинки).'],
        ['Hier ist $|\\varphi\'(x^*)| = 1$: Der Satz sagt nichts. Bei $\\varphi(x) = \\tfrac2x$ springt die Folge ewig zwischen zwei Werten hin und her, ein Zyklus.',
            'Тут $|\\varphi\'(x^*)| = 1$: теорема нічого не каже. Для $\\varphi(x) = \\tfrac2x$ послідовність без кінця перескакує між двома значеннями — це цикл.'],
        ['Wegen $|\\varphi\'(x^*)| > 1$ ist der Fixpunkt <b>abstoßend</b>: Selbst ganz nahe bei $x^*$ wächst der Fehler, die Folge läuft weg.',
            'Оскільки $|\\varphi\'(x^*)| > 1$, нерухома точка <b>відштовхувальна</b>: навіть зовсім близько до $x^*$ похибка зростає, і послідовність утікає.'],
        ['$ mit $\\varphi(x) = ', '$ з $\\varphi(x) = '], ['$, Fixpunkt $x^* \\approx ', '$, нерухома точка $x^* \\approx '], ['$ (grün), $|\\varphi\'(x^*)| \\approx ', '$ (зелена), $|\\varphi\'(x^*)| \\approx '],
        ['\\text{sehr groß}', '\\text{дуже велике}'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy11lk/*)
        // book uk-16 mathe12lk-uk:
        // book uk-17 mathe13lk-uk:
        // book uk-22 mathegy11lk-uk:
        // stetigkeit: "<b>Stetig an der Stelle 1:</b>" → "<b>Неперервна в точці 1:</b>"
        [/<b>Stetig an der Stelle ([^:<]+):/g, '<b>Неперервна в точці $1:'],
        // ablnachdef: "Für $a = 2$ geht der Quotient gegen $\ln a \approx …$" → «Для $a = 2$ частка прямує до $\ln a \approx …$»
        [/Für \$a = ([^$]*)\$ geht der Quotient gegen \$/g, 'Для $$a = $1$$ частка прямує до $$'],
        // drehraum: "Drehung um die z-Achse um 90°:" → «Поворот навколо осі z на 90°:»
        [/Drehung um die ([xyz])-Achse um (\d+)°:/g, 'Поворот навколо осі $1 на $2°:'],
        // verflechtung: the order sentence with the Ukrainian plural, the quantities under the boxes ("12 ME" → «12 од.»)
        [/Für ([\d.]+) Tafeln und ([\d.]+) Boxen braucht man <b>([\d.]+) ME Kakao, ([\d.]+) ME Zucker und ([\d.]+) ME Milch<\/b>\./g, (m, a, b, c, d, e) =>
            'На ' + a + ' ' + BuchUK.plural(+a.replace(/\./g, ''), 'плитку', 'плитки', 'плиток') + ' та ' + b + ' ' + BuchUK.plural(+b.replace(/\./g, ''), 'коробку', 'коробки', 'коробок') +
            ' потрібно <b>' + c + ' од. какао, ' + d + ' од. цукру й ' + e + ' од. молока</b>.'],
        [/(<text class="lk-gz-qty"[^>]*>)([\d.]+) ME<\/text>/g, '$1$2 од.</text>'],
    ]
});
