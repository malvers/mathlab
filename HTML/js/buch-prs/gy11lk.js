/* js/buch-prs/gy11lk.js — Dari for the widgets of js/buch-gy11lk.js.
 * Loaded by the Dari editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy11lk', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // the helpers of the module (outside every widget; check.mjs gy11lk/*): the examples of epsdelta, stetigkeit, linapprox
        // ("x² bei 1" = «x² در نقطهٔ 1», the formula in a left-to-right isolate U+2066 … U+2069 first, so the Dari word decides
        // the direction of the button: a right-to-left line that reads x² first), the products of verflechtung ("Classic" and "Mix" stay as product names; Zartbitter /
        // Vollmilch = تلخ / شیری, the chocolate; Zucker = بوره, the Afghan word)
        'x² bei 1': '⁦x²⁩ در نقطهٔ 1', '(x² − 4)/(x − 2) bei 2': '⁦(x² − 4)/(x − 2)⁩ در نقطهٔ 2', 'sin x / x bei 0': '⁦sin x / x⁩ در نقطهٔ 0', '√x bei 4': '⁦√x⁩ در نقطهٔ 4',
        'Sprung bei 0': 'جهش در نقطهٔ 0', 'zwei Parabel- und Geradenstücke': 'تکه‌های پارابول و خط مستقیم', 'Parameter $a$': 'پارامتر $a$',
        'Gerade und Wurzel': 'خط مستقیم و جذر', 'Lücke füllen': 'پر کردن سوراخ', 'Funktionswert $b$ an der Stelle 1': 'قیمت تابع $b$ در نقطهٔ 1',
        'eˣ bei 0': '⁦eˣ⁩ در نقطهٔ 0', 'sin x bei 0': '⁦sin x⁩ در نقطهٔ 0', 'ln x bei 1': '⁦ln x⁩ در نقطهٔ 1',
        'Kakao': 'کاکائو', 'Zucker': 'بوره', 'Milch': 'شیر', 'Zartbitter': 'تلخ', 'Vollmilch': 'شیری', 'Classic': 'Classic', 'Mix': 'Mix',
        // epsdelta (lb1-1): Streifen = نوار, Behauptung = ادعا
        'Streifenbreite $\\varepsilon$': 'پهنای نوار $\\varepsilon$',
        'Graph mit einem waagerechten Streifen der Breite Epsilon um den Grenzwert und einem senkrechten Streifen der Breite Delta um die Stelle': 'گراف با یک نوار افقی به پهنای اپسیلون دور لیمت و یک نوار عمودی به پهنای دلتا دور نقطه',
        // stetigkeit (lb1-1): abschnittsweise definiert = چندضابطه‌ای (low), Übergangsstelle = نقطهٔ اتصال, hebbar = قابل رفع (prs-13)
        'Abschnittsweise definierte Funktion mit Übergangsstelle': 'تابع چندضابطه‌ای با نقطهٔ اتصال',
        // linapprox (lb1-2): lineare Approximation = تقریب خطی, Ausschnitt = پنجره
        'Ausschnitt: halbe Breite $r$': 'پنجره: نصف پهنا $r$',
        'Funktionsgraph und Tangente in einem Ausschnitt, der sich verkleinern lässt': 'گراف تابع و مماس در یک پنجره که می‌توان آن را کوچک کرد',
        // ablnachdef (lb1-2): Schrittweite = طول قدم, Tangente = مماس (gy7, the canvas label)
        'Schrittweite $h = 10^{-k}$': 'طول قدم $h = 10^{-k}$', 'Tangente': 'مماس', '$a = e$ setzen': '$a = e$ بگذارید',
        'Graph von a hoch x mit Sekante durch (0|1) und Tangente': 'گراف a به طاقت x با خط قاطع از (0; 1) و مماس',
        // produktregel (lb1-3): Zuwachs = افزایش, Streifen = نوار, Ecke = کنج
        'Zuwachs $h$ von $x$': 'افزایش $h$ در $x$',
        // randextrema (lb1-4): lokal / global = نسبی / مطلق (prs-13), Maximum = اعظمی (spiele), Rand (of an interval) = سرحد
        'Funktionsgraph mit einem Intervall, seinen lokalen und globalen Extrema': 'گراف تابع با یک انتروال و اکستریمم‌های نسبی و مطلق آن',
        'linker Rand $a$': 'سرحد چپ $a$', 'rechter Rand $b$': 'سرحد راست $b$', 'lokales Maximum': 'اعظمی نسبی',
        'lokales Minimum': 'اصغری نسبی', 'Rand': 'سرحد', 'Art': 'نوع', 'Globales Maximum': 'اعظمی مطلق', 'globales Minimum': 'اصغری مطلق',
        // drehraum (lb2): Drehachse = محور دوران, Drehmatrix = ماتریس دوران (prs-13)
        'Dieses Bild braucht js/buch-vektoren.js.': 'این تصویر به js/buch-vektoren.js ضرورت دارد.', 'Drehachse:': 'محور دوران:', 'Drehachse': 'محور دوران',
        'x-Achse': 'محور x', 'y-Achse': 'محور y', 'z-Achse': 'محور z',
        'Ein Haus wird im Raum um eine Koordinatenachse gedreht': 'یک خانه در فضا دور یک محور مختصات دوران داده می‌شود',
        // verflechtung (lb2): Verflechtung = زنجیرهٔ تولید (prs-13), ME (Mengeneinheit) = واحد, Rohstoff / Zwischen- / Endprodukt = مادهٔ خام / محصول
        // میانی / محصول نهایی, Tafel (chocolate) = قالب, Box = جعبه
        'Tafeln „Classic“ $e_1$': 'قالب‌های «Classic» $e_1$', 'Boxen „Mix“ $e_2$': 'جعبه‌های «Mix» $e_2$',
        // rettung (lb1-5): Rettungsschwimmerin = نجات‌دهنده, Lot = خط عمود, Brechungsgesetz = قانون انکسار; m/s spelled out
        'Tempo im Sand $v_1$ (m/s)': 'سرعت در ریگ $v_1$ (متر فی ثانیه)', 'Tempo im Wasser $v_2$ (m/s)': 'سرعت در آب $v_2$ (متر فی ثانیه)',
        'Strand und Wasser: der Weg der Rettungsschwimmerin von A über den Punkt P an der Wasserlinie zum Schwimmer B':
            'ساحل و آب: راه نجات‌دهنده از A از راه نقطهٔ P در کنار آب تا شناگر B',
        'Die Zeit T in Abhängigkeit vom Punkt x, an dem sie ins Wasser geht': 'زمان T وابسته به نقطهٔ x که نجات‌دهنده در آن داخل آب می‌شود',
        'Sand': 'ریگ', 'Wasser': 'آب', 'T in s': 'T به ثانیه',
        // fixpunkt (wb2): Fixpunkt = نقطهٔ ثابت, anziehend / abstoßend = جذب‌کننده / دفع‌کننده, Spinnennetz = تار عنکبوت, Zyklus = دور (prs-13)
        'Funktion φ': 'تابع φ', 'Fixpunktiteration: Spinnennetz zwischen dem Graphen von φ und der Geraden y = x': 'تکرار نقطهٔ ثابت: تار عنکبوت میان گراف φ و خط مستقیم y = x',
        '10 Schritte': '10 قدم',
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // titelbildgy11lk (start page): an SVG aria-label only matches as a phrase
        ['Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz', 'تصویر جلد: یک منحنی با مماس، نوار اپسیلون–دلتا دور یک نقطه و یک تکرار نقطهٔ ثابت به شکل تار عنکبوت'],
        // epsdelta: the number of δ at the end of its sentence («… تقریباً برابر است با 0,22»)
        ['$, Behauptung: $', '$، ادعا: $'], ['$. Orange: alle $y$ mit $|y - ', '$. نارنجی: همهٔ $y$ ها با $|y - '],
        ['Blau: Für alle $x \\neq ', 'آبی: برای همهٔ $x \\neq '], ['$ mit $|x - ', '$ با $|x - '],
        ['| < \\delta$ liegt $f(x)$ im orangen Streifen. Das größte passende $\\delta$ ist hier etwa <b>$', '| < \\delta$، $f(x)$ در نوار نارنجی قرار دارد. این‌جا بزرگ‌ترین $\\delta$ مناسب تقریباً برابر است با <b>$'],
        [' (exakt: $', ' (دقیق: $'],
        ['. Mach $\\varepsilon$ kleiner: Es gibt immer noch ein $\\delta > 0$. Genau das heißt „Grenzwert“.', '. $\\varepsilon$ را کوچک‌تر کنید: باز هم یک $\\delta > 0$ وجود دارد. معنای «لیمت» دقیقاً همین است.'],
        ['Kein $\\delta$ passt:', 'هیچ $\\delta$ مناسب نیست:'],
        ['So nah man der 0 von links auch kommt, dort ist $f(x) = -1$, also mindestens 2 vom behaupteten Grenzwert entfernt. Für $\\varepsilon < 2$ scheitert jede Wahl. Die Funktion hat bei 0 keinen Grenzwert, nur einseitige.',
            'هر قدر هم از طرف چپ به 0 نزدیک شوید، آن‌جا $f(x) = -1$ است، یعنی حد اقل 2 از لیمت ادعاشده دور است. برای $\\varepsilon < 2$ هر انتخابی ناکام می‌شود. تابع در 0 لیمت ندارد، فقط لیمت‌های یک‌طرفه دارد.'],
        ['\\text{ rechts, }', '\\text{ راست، }'], ['\\text{ links, also }', '\\text{ چپ، پس }'],
        // stetigkeit ("<b>Stetig an der Stelle 1:</b>" and the end of the jump sentence have their rules below)
        [':</b> linksseitiger Grenzwert, rechtsseitiger Grenzwert und Funktionswert stimmen überein. Der Graph lässt sich ohne Absetzen zeichnen.',
            ':</b> لیمت چپ، لیمت راست و قیمت تابع با هم برابر اند. گراف را می‌توان بدون برداشتن قلم رسم کرد.'],
        ['<b>Sprungstelle:</b> Die einseitigen Grenzwerte sind verschieden, der Graph springt um ', '<b>نقطهٔ جهش:</b> لیمت‌های یک‌طرفه مختلف اند، گراف به اندازهٔ '],
        ['. Stetig wird $f$ nur für $', ' جهش می‌کند. $f$ فقط برای $'], ['<b>Hebbare Unstetigkeit:</b> Der Grenzwert ', '<b>عدم متمادیت قابل رفع:</b> لیمت '],
        [' existiert, aber der Funktionswert ist ', ' وجود دارد، اما قیمت تابع برابر است با '], ['. Mit $b = ', '. با $b = '], ['$ wird die Lücke geschlossen.', '$ سوراخ بسته می‌شود.'],
        // linapprox (the separable verb "weicht … ab" as three pieces)
        ['$, Tangente in $x_0 = ', '$، مماس در $x_0 = '], ['$, also $f(x_0 + h)', '$، پس $f(x_0 + h)'],
        ['Am Rand des Ausschnitts ($h = \\pm', 'در کنارهٔ پنجره ($h = \\pm'], ['$) weicht die Tangente höchstens um ', '$) مماس حد اکثر به اندازهٔ '],
        [' ab, das sind ', ' انحراف دارد، یعنی '],
        [' pro Einheit von $h$. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            ' در هر واحد $h$. $r$ را کوچک‌تر کنید: خطا تیزتر از $h$ کوچک می‌شود و منحنی از نزدیک مانند مماس خود دیده می‌شود.'],
        // ablnachdef ("Für $a = 2$ geht der Quotient gegen …" has its rule below; the engine has made (0 \mid 1) into (0; 1) before)
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0; 1)$.', ': کافی است لیمت $\\dfrac{a^h - 1}{h}$ را برای $h \\to 0$ بدانیم، یعنی میل گراف در $(0;\\ 1)$.'],
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0 \\mid 1)$.', ': کافی است لیمت $\\dfrac{a^h - 1}{h}$ را برای $h \\to 0$ بدانیم، یعنی میل گراف در $(0;\\ 1)$.'],
        ['$ geht der Quotient gegen $\\ln a \\approx ', '$ خارج قسمت به $\\ln a \\approx '],
        ['$, also $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. ', '$ نزدیک می‌شود، پس $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. '],
        ['Für $a = e$ ist der Grenzwert genau 1: $\\left(e^x\\right)\' = e^x$.', 'برای $a = e$ لیمت پوره 1 است: $\\left(e^x\\right)\' = e^x$.'],
        ['Bei welcher Basis ist der Grenzwert genau 1?', 'برای کدام قاعده لیمت پوره 1 است؟'],
        // produktregel: the SVG aria-label (only as a phrase) and the sentences
        ['Rechteck mit den Seiten u und v und seinem Zuwachs aus zwei Streifen und einer Ecke', 'مستطیل با ضلع‌های u و v و افزایش آن از دو نوار و یک کنج'],
        ['$, $v(x) = \\tfrac12 x^2 + 1$ bei $x = 1{,}5$. Wächst $x$ um $h$, wächst die Fläche $u \\cdot v$ um zwei Streifen und eine Ecke:',
            '$، $v(x) = \\tfrac12 x^2 + 1$ در $x = 1{,}5$. اگر $x$ به اندازهٔ $h$ زیاد شود، مساحت $u \\cdot v$ به اندازهٔ دو نوار و یک کنج زیاد می‌شود:'],
        ['Für $h \\to 0$ geht die Ecke $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ gegen $0 \\cdot v\'$, übrig bleibt $u\\,v\' + u\'\\,v = ',
            'برای $h \\to 0$ کنج $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ به $0 \\cdot v\'$ نزدیک می‌شود و $u\\,v\' + u\'\\,v = '],
        ['$: die <b>Produktregel</b>.', '$ باقی می‌ماند: <b>قاعدهٔ ضرب</b>.'],
        // randextrema
        ['$ auf $[', '$ روی $['],
        [']$. Kandidaten: die Stellen mit $f\'(x) = 0$ und Vorzeichenwechsel im Inneren, dazu die beiden Ränder.',
            ']$. نقطه‌های نامزد: نقطه‌های داخل انتروال که در آن‌ها $f\'(x) = 0$ است و علامهٔ $f\'$ تغییر می‌کند، و هر دو سرحد.'],
        [' auf dem Intervall. ', ' روی انتروال. '],
        ['Ein globales Extremum liegt am <b>Rand</b>: Dort ist $f\'$ nicht null.', 'یک اکستریمم مطلق در <b>سرحد</b> است: آن‌جا $f\'$ صفر نیست.'],
        ['Hier liegen beide globalen Extrema im Inneren.', 'این‌جا هر دو اکستریمم مطلق در داخل انتروال اند.'],
        // drehraum ("Drehung um die z-Achse um 90°:" has its rule below)
        ['$. Die Koordinate längs der Drehachse bleibt gleich, ', '$. مختصه در امتداد محور دوران تغییر نمی‌کند، '], ['die beiden anderen werden wie in der Ebene gedreht.', 'و دو مختصهٔ دیگر مانند دوران در مستوی می‌چرخند.'],
        // verflechtung (the order sentence and the quantities under the boxes have their rules below; the node letters R, Z, E stay as on the page)
        ['Gozinto-Graph: drei Rohstoffe, zwei Zwischenprodukte, zwei Endprodukte, an den Pfeilen die benötigten Mengen', 'گراف گوزینتو: سه مادهٔ خام، دو محصول میانی، دو محصول نهایی، کنار تیرها مقدارهای لازم'],
        ['Zwischenprodukte: $\\vec{z} = B \\cdot \\vec{e} = ', 'محصولات میانی: $\\vec{z} = B \\cdot \\vec{e} = '], ['Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', 'مواد خام: $\\vec{r} = A \\cdot \\vec{z} = '],
        ['$, Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', '$، مواد خام: $\\vec{r} = A \\cdot \\vec{z} = '],
        ['In einem Schritt: $C = A \\cdot B = ', 'در یک قدم: $C = A \\cdot B = '], ['$ gibt den Rohstoffbedarf je Endprodukt an, und $C \\cdot \\vec{e} = ', '$ مواد خام لازم برای هر محصول نهایی را نشان می‌دهد، و $C \\cdot \\vec{e} = '],
        // verflechtung: fallbacks of the order rule below for the source pieces (the rule sees the whole sentence first)
        [' Tafeln und ', ' قالب و '], [' Boxen braucht man <b>', ' جعبه <b>'], [' ME Kakao, ', ' واحد کاکائو، '], [' ME Zucker und ', ' واحد بوره و '], [' ME Milch</b>.', ' واحد شیر</b> لازم است.'],
        // rettung (m and s spelled out)
        ['Bei $x = ', 'در $x = '], ['$ m braucht sie ', '$ متر، نجات‌دهنده '], [' s, am schnellsten ist sie bei <b>$x \\approx ', ' ثانیه وقت لازم دارد؛ تیزترین راه در <b>$x \\approx '],
        ['$ m</b> mit ', '$ متر</b> با '], [' s (grün).', ' ثانیه است (سبز).'],
        ['Winkel zum Lot: im Sand $\\alpha = ', 'زاویه‌ها با خط عمود: در ریگ $\\alpha = '], ['$, im Wasser $\\beta = ', '$، در آب $\\beta = '],
        ['$. Im Optimum ist $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: ', '$. در حالت بهینه $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$ است: '],
        ['$ und $\\dfrac{\\sin ', '$ و $\\dfrac{\\sin '], ['$, das Brechungsgesetz.', '$ – قانون انکسار.'],
        // fixpunkt
        ['Hier ist $\\varphi\'(x^*) = 0$: Die Folge konvergiert extrem schnell, die Zahl der richtigen Stellen verdoppelt sich etwa bei jedem Schritt (das ist das Newton-Verfahren für $x^2 - 2 = 0$).',
            'این‌جا $\\varphi\'(x^*) = 0$ است: ترادف بسیار تیز متقارب می‌شود و تعداد رقم‌های درست در هر قدم تقریباً دو برابر می‌شود (این روش نیوتن برای $x^2 - 2 = 0$ است).'],
        ['Wegen $|\\varphi\'(x^*)| < 1$ ist der Fixpunkt <b>anziehend</b>: Nahe bei $x^*$ schrumpft der Fehler bei jedem Schritt etwa um diesen Faktor.',
            'چون $|\\varphi\'(x^*)| < 1$ است، نقطهٔ ثابت <b>جذب‌کننده</b> است: نزدیک $x^*$ خطا در هر قدم تقریباً با همین ضریب کوچک می‌شود.'],
        [' Weil $\\varphi\' < 0$ ist, springt die Folge um den Fixpunkt herum (Spirale).', ' چون $\\varphi\' < 0$ است، ترادف دور نقطهٔ ثابت از یک طرف به طرف دیگر می‌جهد (مارپیچ).'],
        [' Weil $\\varphi\' > 0$ ist, nähert sie sich von einer Seite (Treppe).', ' چون $\\varphi\' > 0$ است، ترادف از یک طرف نزدیک می‌شود (زینه).'],
        ['Hier ist $|\\varphi\'(x^*)| = 1$: Der Satz sagt nichts. Bei $\\varphi(x) = \\tfrac2x$ springt die Folge ewig zwischen zwei Werten hin und her, ein Zyklus.',
            'این‌جا $|\\varphi\'(x^*)| = 1$ است: قضیه چیزی نمی‌گوید. برای $\\varphi(x) = \\tfrac2x$ ترادف همیشه میان دو قیمت رفت و آمد می‌کند – یک دور.'],
        ['Wegen $|\\varphi\'(x^*)| > 1$ ist der Fixpunkt <b>abstoßend</b>: Selbst ganz nahe bei $x^*$ wächst der Fehler, die Folge läuft weg.',
            'چون $|\\varphi\'(x^*)| > 1$ است، نقطهٔ ثابت <b>دفع‌کننده</b> است: حتی بسیار نزدیک $x^*$ خطا بزرگ می‌شود و ترادف دور می‌رود.'],
        ['$ mit $\\varphi(x) = ', '$ با $\\varphi(x) = '], ['$, Fixpunkt $x^* \\approx ', '$، نقطهٔ ثابت $x^* \\approx '], ['$ (grün), $|\\varphi\'(x^*)| \\approx ', '$ (سبز)، $|\\varphi\'(x^*)| \\approx '],
        ['\\text{sehr groß}', '\\text{بسیار بزرگ}'],
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // stetigkeit: "<b>Stetig an der Stelle 1:</b>" → «<b>متمادی در نقطهٔ 1:</b>»; the jump sentence with its verb after the number
        [/<b>Stetig an der Stelle ([^:<]+):/g, (m, x) => '<b>متمادی در نقطهٔ ' + x + ':'],
        [/\. Stetig wird \$f\$ nur für \$([ab]) = ([^$]*)\$\./g, (m, k, v) => ' جهش می‌کند. $f$ فقط برای $' + k + ' = ' + v + '$ متمادی می‌شود.'],
        // ablnachdef: "Für $a = 2$ geht der Quotient gegen $\ln a \approx …$" → «برای $a = 2$ خارج قسمت به $\ln a \approx …$ نزدیک می‌شود»
        [/Für \$a = ([^$]*)\$ geht der Quotient gegen \$\\ln a \\approx ([^$]*)\$, also /g, (m, a, l) => 'برای $a = ' + a + '$ خارج قسمت به $\\ln a \\approx ' + l + '$ نزدیک می‌شود، پس '],
        // randextrema: the Persian comma between the two global extrema
        [/(\d), (<span style="color:rgb\(160,200,90\)">)/g, (m, d, t) => d + '، ' + t],
        // … and a negative extremum («اصغری مطلق −2») in a left-to-right isolate (U+2066 … U+2069): U+2212 is a neutral in a
        // right-to-left line, and a mark U+200E would turn the direction of the widget's plaintext paragraph
        [/(<\/span> )(−[\d,]+)/g, (m, t, n) => t + '\u2066' + n + '\u2069'],
        // drehraum: "Drehung um die z-Achse um 90°:" → «دوران دور محور z به اندازهٔ 90°:»
        [/Drehung um die ([xyz])-Achse um (\d+)°:/g, (m, a, w) => 'دوران دور محور ' + a + ' به اندازهٔ ' + w + '°:'],
        // verflechtung: the order sentence in Dari word order (the verb at the end), the quantities under the boxes ("12 ME" → «12 واحد»)
        [/Für ([\d.]+) Tafeln und ([\d.]+) Boxen braucht man <b>([\d.]+) ME Kakao, ([\d.]+) ME Zucker und ([\d.]+) ME Milch<\/b>\./g, (m, a, b, c, d, e) =>
            'برای ' + a + ' قالب و ' + b + ' جعبه <b>' + c + ' واحد کاکائو، ' + d + ' واحد بوره و ' + e + ' واحد شیر</b> لازم است.'],
        [/(<text class="lk-gz-qty"[^>]*>)([\d.]+) ME<\/text>/g, (m, t, q) => t + q + ' واحد</text>'],
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ]
});
