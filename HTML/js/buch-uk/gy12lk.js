/* js/buch-uk/gy12lk.js — Ukrainian for the widgets of js/buch-gy12lk.js.
 * Loaded by the Ukrainian editions right after js/buch-gy12lk.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy12lk.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy12lk', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy12lk/*)
        // the solids of rotation and the improper integrals (helpers of rotation and uneigentlich)
        'Kegel': 'Конус', 'Kugel': 'Куля', 'Paraboloid': 'Параболоїд', 'Fass': 'Бочка', '1/√x bei 0': '1/√x біля 0',
        // book uk-17 mathe13lk-uk:
        // book uk-23 mathegy12lk-uk:
        // normalverteilung and moivre (lb6): Dichte = щільність, Verteilungsfunktion = функція розподілу, Säule = стовпчик
        'ml': 'мл', 'Erwartungswert $\\mu$': 'Математичне сподівання $\\mu$', 'Standardabweichung $\\sigma$': 'Середнє квадратичне відхилення $\\sigma$', '$\\sigma$-Regeln': 'Правила $\\sigma$',
        'Verteilungsfunktion': 'Функція розподілу', 'Ansicht': 'Вигляд', 'Histogramm': 'Гістограма', 'standardisiert': 'стандартизовано',
        'Dichtefunktion der Normalverteilung mit markierter Fläche': 'Щільність нормального розподілу з позначеною площею',
        'erfüllt': 'виконується', 'nicht erfüllt': 'не виконується',
        'Histogramm der Binomialverteilung mit der Glockenkurve gleichen Erwartungswerts und gleicher Standardabweichung': 'Гістограма біноміального розподілу й дзвоноподібна крива з тим самим математичним сподіванням і тим самим середнім квадратичним відхиленням',
        // hesse2d (lb8-1): Hessesche Normalform = нормальне рівняння Гессе, Lot = перпендикуляр
        'Richtung des Normalenvektors': 'Напрям вектора нормалі',
        'Gerade mit Normaleneinheitsvektor, ein Punkt P und sein Lot auf die Gerade': 'Пряма з одиничним вектором нормалі, точка P і перпендикуляр, опущений з неї на пряму',
        'P liegt auf der Geraden.': 'P лежить на прямій.', 'Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.': 'Додатне: P лежить з того боку, куди напрямлений $\\vec n_0$.',
        'Negativ: P liegt auf der anderen Seite.': 'Від’ємне: P лежить з іншого боку.',
        // rotation (lb5-3): Rotationskörper = тіло обертання, Kreisscheibe = диск
        'Ziehen zum Drehen': 'Тягни, щоб повернути', 'Welcher Körper?': 'Яке тіло?', 'Kreisscheiben $n$': 'Диски $n$', 'aus': 'вимкн.',
        'Rotationskörper im räumlichen Koordinatensystem, durch Ziehen drehbar': 'Тіло обертання в просторовій системі координат, його можна обертати перетягуванням',
        'Schalte Kreisscheiben zu: Jede Scheibe hat das Volumen $\\pi \\, r^2 \\, \\Delta x$ mit $r = f(x)$.': 'Увімкни диски: кожен диск має об’єм $\\pi \\, r^2 \\, \\Delta x$, де $r = f(x)$.',
        // abstand3d (lb8-3): Lotfußpunkt = основа перпендикуляра
        'Das 3D-Modul fehlt.': 'Модуль 3D не завантажено.', 'Beispiel 3': 'Приклад 3', 'Ursprungsgerade': 'Пряма через початок координат', 'P auf g': 'P на g',
        // integralfunktion (lb5-2): Integralfunktion = інтеграл зі змінною верхньою межею, untere Grenze = нижня межа
        'Welche Funktion?': 'Яка функція?', 'untere Grenze $a$': 'нижня межа $a$', 'Graph von f mit der Fläche von a bis x': 'Графік f із площею від a до x',
        'Graph der Integralfunktion mit Tangente': 'Графік інтеграла зі змінною верхньою межею з дотичною',
        // simpson (wb5): Keplersche Fassregel = формула Кеплера для бочок, Simpsonregel = формула Сімпсона, Abbruchregel = правило зупинки
        'Anzahl der Streifen $n$ (gerade)': 'Кількість смуг $n$ (парна)', 'Graph mit Parabelbögen über je zwei Streifen': 'Графік з дугами парабол над кожними двома смугами',
        'Trapez': 'Трапеція', 'Simpson': 'Сімпсон',
        // uneigentlich (lb9-2): unbegrenzte Fläche = необмежена фігура, Grenze = межа, Grenzwert = границя
        'Grenze': 'Межа', 'obere Grenze $b$': 'верхня межа $b$',
        'Fläche unter einer Kurve bis zu einer verschiebbaren Grenze': 'Площа під кривою до рухомої межі',
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy12lk/*)
        // book uk-17 mathe13lk-uk:
        // book uk-23 mathegy12lk-uk:
        // the cover (an aria-label: a phrase, not a word)
        ['Titelbild: ein Rotationskörper mit Kreisscheiben, ein Binomialhistogramm unter der Glockenkurve, zwei windschiefe Geraden mit ihrem kürzesten Verbindungsstück',
        'Обкладинка: тіло обертання з дисками, гістограма біноміального розподілу під дзвоноподібною кривою, дві мимобіжні прямі з найкоротшим відрізком між ними'],
        // normalverteilung and moivre (lb6); the view button "Dichte" is a probability density here (щільність), not the Dichte = густина of
        // gy7, so it is a phrase and not a word
        ['Dichte', 'Щільність'],
        [' mit $\\mu = ', ', де $\\mu = '], ['$ und $\\sigma = ', '$ і $\\sigma = '],
        ['Standardisieren: $Z = \\dfrac{X - \\mu}{\\sigma}$ ist standardnormalverteilt.', 'Стандартизація: $Z = \\dfrac{X - \\mu}{\\sigma}$ має стандартний нормальний розподіл.'],
        ['. Das ist die gelbe Fläche.', '. Це жовта площа.'], ['. Das ist der gelbe Anstieg der Verteilungsfunktion.', '. Це жовтий приріст функції розподілу.'],
        ['Standardisiert: Jede Säule wird um $\\mu$ verschoben, in der Breite durch $\\sigma$ geteilt und in der Höhe mit $\\sigma$ multipliziert. Für großes $n$ legen sich alle Histogramme auf dieselbe Kurve $\\varphi$.',
        'Стандартизовано: кожен стовпчик зсунуто на $\\mu$, його ширину поділено на $\\sigma$, а висоту помножено на $\\sigma$. Для великих $n$ усі гістограми лягають на ту саму криву $\\varphi$.'],
        ['Größte Abweichung zwischen $P(X = k)$ und der Glockenkurve an der Stelle $k$: $', 'Найбільше відхилення між $P(X = k)$ і дзвоноподібною кривою в точці $k$: $'],
        ['Erwartungswert $\\mu = n \\cdot p = ', 'Математичне сподівання $\\mu = n \\cdot p = '],
        ['$, Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$, середнє квадратичне відхилення $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        ['Laplace-Bedingung $\\sigma > 3$: ', 'Умова Лапласа $\\sigma > 3$: '],
        // hesse2d
        ['Hessesche Normalform: $', 'Нормальне рівняння Гессе: $'], ['mit $|\\vec n_0| = 1$.', ', де $|\\vec n_0| = 1$.'], ['Punkt einsetzen: $', 'Підставляємо точку: $'],
        ['Abstand $d(P, g) \\approx ', 'Відстань $d(P, g) \\approx '],
        ['$. P liegt auf der Geraden.', '$. P лежить на прямій.'], ['$. Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.', '$. Додатне: P лежить з того боку, куди напрямлений $\\vec n_0$.'],
        ['$. Negativ: P liegt auf der anderen Seite.', '$. Від’ємне: P лежить з іншого боку.'],
        // rotation
        ['$, Abweichung $', '$, відхилення $'],
        // abstand3d
        ['Lotfußpunkt: $', 'Основа перпендикуляра: $'], ['$ gibt $t = ', '$ дає $t = '], ['$, also $F(', '$, отже, $F('], ['$ und $d(P, g) = ', '$ і $d(P, g) = '],
        ['Kontrolle mit dem Vektorprodukt: $', 'Перевірка за допомогою векторного добутку: $'],
        ['. $P$ liegt auf $g$.', '. $P$ лежить на $g$.'],
        ['$: Die Geraden sind parallel. Dann ist ihr Abstand der Abstand des Punktes $Q$ von $g$: $d ', '$: прямі паралельні. Тоді відстань між ними дорівнює відстані від точки $Q$ до $g$: $d '],
        [', sie sind identisch.', ', вони збігаються.'], ['$ steht auf beiden Geraden senkrecht, $', '$ перпендикулярний до обох прямих, $'],
        // integralfunktion
        ['An der Stelle $x = ', 'У точці $x = '],
        [' (x links von a: das Integral zählt rückwärts)', ' (x лівіше від a: інтеграл рахує у зворотному напрямі)'],
        ['Die pinke Tangente an $I$ hat die Steigung $', 'Рожева дотична до $I$ має кутовий коефіцієнт $'], ['$, und das ist genau $f(', '$, і це точно $f('],
        [')$. Das ist der Hauptsatz: $I_a\'(x) = f(x)$.', ')$. Це і є основна теорема: $I_a\'(x) = f(x)$.'],
        // simpson (wb5)
        ['Abbruchregel „zwei Simpson-Werte unterscheiden sich um weniger als $10^{-6}$“: ', 'Правило зупинки «два значення за Сімпсоном відрізняються менш ніж на $10^{-6}$»: '],
        ['erst sehr spät erfüllt.', 'виконується лише дуже пізно.'],
        // uneigentlich (lb9-2)
        [' (die Grenze liegt weit rechts außerhalb des Bildes)', ' (межа лежить далеко праворуч за межами рисунка)'], ['Grenzwert: $', 'Границя: $'],
        [': Die Fläche ist unbegrenzt, obwohl der Graph sich der Achse nähert.', ': площа нескінченна, хоча графік наближається до осі.'],
        [': Die unbegrenzte Fläche hat einen endlichen Inhalt.', ': необмежена фігура має скінченну площу.'],
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy12lk/*)
        // book uk-17 mathe13lk-uk:
        // book uk-23 mathegy12lk-uk:
        // normalverteilung: the unit of the filling machine (data-unit="ml") only inside \text{…}, never in plain text
        [/\\text\{ml\}/g, '\\text{мл}'],
        // hesse2d: the widget writes "= 0$ mit $|n_0| = 1$" with a space; the Ukrainian comma goes right after the formula
        [/\$ mit \$\|\\vec n_0\| = 1\$\./g, '$$, де $$|\\vec n_0| = 1$$.'],
        // rotation: "$f(x) = …$ auf $[-2;\ 2]$ dreht sich um die $x$-Achse: "
        [/\$ auf \$\[([^\]$]*)\]\$ dreht sich um die \$x\$-Achse: /g, '$$ на $$[$1]$$ обертається навколо осі $$x$$: '],
        // rotation: "Summe der 12 Kreisscheiben (Radius in der Mitte jedes Streifens): "
        [/Summe der (\d+) Kreisscheiben \(Radius in der Mitte jedes Streifens\): /g, (m, n) => 'Сума ' + n + ' ' + BuchUK.plural(+n, 'диска', 'дисків', 'дисків') + ' (радіус посередині кожної смуги): '],
        // abstand3d: intersection point S, skew lines with the feet F and G
        [/\. Abstand \$0\$: Die Geraden <b>schneiden<\/b> sich in \$S\(([^)]*)\)\$\./g, '. Відстань $$0$$: прямі <b>перетинаються</b> в точці $$S($1)$$.'],
        [/\. <b>Windschief<\/b>; das kürzeste Verbindungsstück \(pink\) verbindet \$F\(([^)]*)\)\$ und \$G\(([^)]*)\)\$\./g, '. <b>Мимобіжні</b>; найкоротший відрізок (рожевий) сполучає $$F($1)$$ і $$G($2)$$.'],
        // uneigentlich (lb9-2): the area is S in the Ukrainian text (uk-21), the widget writes A in its rows and its limit
        [/\$: \$A \\approx /g, '$$: $$S \\approx '], [/\\to (0|\\infty)\} A = /g, '\\to $1} S = '],
        // simpson (wb5): "Simpson mit $n = 4$: ", the error ratios and the stopping rule
        [/\. Simpson mit \$n = (\d+)\$: /g, '. За Сімпсоном при $$n = $1$$: '],
        [/Doppelt so viele Streifen: Trapezfehler etwa durch \$([^$]*)\$, Simpsonfehler etwa durch \$([^$]*)\$ geteilt\. /g,
        'Удвічі більше смуг: похибка методу трапецій зменшується приблизно в $$$1$$ раза, похибка Сімпсона — приблизно в $$$2$$ раза. '],
        [/erfüllt ab \$n = (\d+)\$\./g, 'виконується, починаючи з $$n = $1$$.'],
    ]
});
