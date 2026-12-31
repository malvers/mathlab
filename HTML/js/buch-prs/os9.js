/* js/buch-prs/os9.js — Dari for the widgets of js/buch-os9.js.
 * Loaded by the Dari editions right after js/buch-os9.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('os9', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-9 mathe9-prs:
        // the helpers of the module (outside every widget; check.mjs os9/*): the given pieces of rwdreieckos9 (RWD)
        '$c$ und $\\alpha$': '$c$ و $\\alpha$', '$b$ und $\\alpha$': '$b$ و $\\alpha$', '$a$ und $\\alpha$': '$a$ و $\\alpha$',
        '$a$ und $b$': '$a$ و $b$', '$a$ und $c$': '$a$ و $c$',
        // titelbildos9
        'Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel':
            'تصویر جلد: یک مثلث قایم‌الزاویه با مربع‌ها روی ضلع‌ها، یک پارابول پرتاب، یک مخروط و یک کره',
        // abstandos9 (Hypotenuse = وتر, Kathete = ضلع قایم, as the Afghan grade 9 book)
        'Zwei verschiebbare Punkte und ihr Abstand als Hypotenuse': 'دو نقطهٔ قابل جابه‌جایی و فاصلهٔ آن‌ها به حیث وتر',
        'Die Strecke ist die Hypotenuse eines rechtwinkligen Dreiecks, die Katheten laufen parallel zu den Achsen.':
            'قطعه خط، وتر یک مثلث قایم‌الزاویه است؛ ضلع‌های قایم موازی با محورها هستند.',
        // umkehros9 (Umkehrung = عکس قضیه, pythagoreische Zahlentripel = سه‌تایی‌های فیثاغورثی; a triple is no product: «3، 4، 5»)
        'Seite $a$': 'ضلع $a$', 'Seite $b$': 'ضلع $b$', 'Seite $c$': 'ضلع $c$',
        '3 · 4 · 5': '3، 4، 5', '5 · 12 · 13': '5، 12، 13', '6 · 8 · 10': '6، 8، 10', '8 · 15 · 17': '8، 15، 17', '4 · 5 · 6': '4، 5، 6',
        'Kein Dreieck möglich': 'مثلث ممکن نیست', 'Aus diesen Seiten entsteht kein Dreieck.': '\u2067از این ضلع‌ها مثلث ساخته نمی‌شود.\u2069',
        'Zwei Seiten zusammen müssen länger sein als die dritte.': 'هر دو ضلع روی هم باید از ضلع سوم درازتر باشند.',
        'Gleich: Nach der Umkehrung des Satzes von Pythagoras hat das Dreieck bei $C$ einen rechten Winkel.':
            'مساوی: مطابق عکس قضیهٔ فیثاغورث، مثلث در رأس $C$ زاویهٔ قایمه دارد.',
        'Ganze Zahlen mit $a^2 + b^2 = c^2$ heißen pythagoreische Zahlentripel.': 'اعداد طبیعی با $a^2 + b^2 = c^2$ را سه‌تایی‌های فیثاغورثی می‌نامند.',
        // rwdreieckos9 (Gegenkathete / Ankathete = ضلع مقابل / ضلع مجاور, as the Afghan grade 9 book)
        'Gegeben': 'معلوم', 'Winkel $\\alpha$': 'زاویهٔ $\\alpha$',
        'Rechtwinkliges Dreieck mit dem rechten Winkel bei C': 'مثلث قایم‌الزاویه با زاویهٔ قایمه در C',
        'Die Kathete $a$ muss kürzer sein als die Hypotenuse $c$.': 'ضلع قایم $a$ باید از وتر $c$ کوتاه‌تر باشد.',
        'Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.':
            'ضلع مقابل $\\alpha$ ضلع $a$ است، ضلع مجاور $b$ و وتر $c$. ماشین حساب روی DEG (درجه) است.',
        // steigungos9 (Steigung = میلان, Steigungswinkel = زاویهٔ میلان, Straße = سرک)
        // SVG text runs left to right: a label with a number and a Dari word sits in a right-to-left isolate (U+2067 … U+2069)
        'Steigung in Prozent': 'میلان به فیصد', '100 m waagerecht': '\u2067100 متر افقی\u2069',
        '100 % sind genau $45^\\circ$: Es geht so weit hoch wie nach vorn.': '100٪ پوره $45^\\circ$ است: سرک همان‌قدر بالا می‌رود که به پیش.',
        'Mehr als 100 % ist steiler als $45^\\circ$, das gibt es nur bei Treppen und Bergbahnen.':
            'بیشتر از 100٪ از $45^\\circ$ تیزتر است؛ این تنها در زینه‌ها و ریل‌های کوهستانی دیده می‌شود.',
        'Die Prozentzahl wächst nicht im gleichen Maß wie der Winkel: Doppelte Prozent sind nicht doppelter Winkel.':
            'فیصد به همان اندازهٔ زاویه بزرگ نمی‌شود: دو برابر فیصد، دو برابر زاویه نیست.',
        // dachos9 (Satteldach = بام دوطرفه, Giebel = سهٔ بام as gy6 of prs-4, Sparren = تیر بام; low)
        'Hausbreite $b$': 'عرض خانه $b$', 'Dachneigung $\\alpha$': 'میلان بام $\\alpha$', 'Hauslänge $l$': 'طول خانه $l$',
        'Firsthöhe': 'ارتفاع بام', 'Sparrenlänge': 'طول تیر بام', 'Dachfläche': 'مساحت بام',
        'Die Höhe teilt den Giebel in zwei gleiche rechtwinklige Dreiecke. Dachüberstände sind hier nicht mitgerechnet.':
            'ارتفاع، سهٔ بام را به دو مثلث قایم‌الزاویهٔ مساوی تقسیم می‌کند. لبه‌های بیرون‌آمدهٔ بام این‌جا حساب نشده‌اند.',
        // kugelos9 (Kugel = کره, Zylinder = استوانه; the letters O, V, V_Z of the German book stay)
        'Radius gegeben': 'شعاع معلوم است', 'Volumen gegeben': 'حجم معلوم است', 'Volumen $V$': 'حجم $V$', 'Radius $r$': 'شعاع $r$',
        'Radius': 'شعاع', 'Oberfläche': 'مساحت تمام سطوح', 'Volumen': 'حجم', 'Zylinder darum': 'استوانهٔ دور کره',
        'Eine Kugel in einem Zylinder, der genau um sie passt': 'یک کره در استوانه‌ای که پوره دور آن جا می‌شود',
        'Die Kugel füllt immer genau $\\tfrac{2}{3}$ des Zylinders, der um sie passt. Das hat Archimedes entdeckt.':
            'کره همیشه پوره $\\tfrac{2}{3}$ استوانه‌ای را پر می‌کند که دور آن جا می‌شود. این را ارشمیدس کشف کرد.',
        // turmos9 (Halbkugel = نیم‌کره, Mantellinie = مولد; V_Z, V_K, V_H and A_G as the German book)
        'Turm: Zylinder + Kegel': 'برج: استوانه + مخروط', 'Silo: Zylinder + Halbkugel': 'سیلو: استوانه + نیم‌کره',
        'Höhe des Zylinders $h$': 'ارتفاع استوانه $h$', 'Höhe des Kegels $h_K$': 'ارتفاع مخروط $h_K$',
        'Zylinder': 'استوانه', 'Kegel': 'مخروط', 'Halbkugel': 'نیم‌کره', 'Mantellinie': 'مولد', 'Körper': 'جسم',
        'Turm aus einem Zylinder mit einem Kegeldach': 'برجی از یک استوانه با بام مخروطی',
        'Silo aus einem Zylinder mit einer Halbkugel als Dach': 'سیلویی از یک استوانه با یک نیم‌کره به حیث بام',
        'Zur Oberfläche gehören nur die Außenflächen: Der Deckkreis des Zylinders liegt innen und zählt nicht mit.':
            'تنها سطوح بیرونی جزء مساحت تمام سطوح اند: دایرهٔ بالایی استوانه در داخل است و حساب نمی‌شود.',
        // parabelos9 (Parabel = پارابول, Normalparabel = پارابول نورمال y = x², Scheitelpunkt = رأس, Streckfaktor = ضریب کشش)
        'Form': 'شکل', 'Graph einer quadratischen Funktion mit Scheitelpunkt': 'گراف یک تابع درجهٔ دوم با رأس آن',
        'Streckfaktor $a$': 'ضریب کشش $a$', 'Verschiebung $c$': 'انتقال $c$',
        '$d$ (nach links, wenn positiv)': '$d$ (اگر مثبت باشد، به طرف چپ)', '$e$ (nach oben, wenn positiv)': '$e$ (اگر مثبت باشد، به طرف بالا)',
        // quadglos9 (Lösung = حل as the Afghan grade 9 book, Diskriminante D as the German book)
        'Drei Parabeln mit zwei, einer und keiner Nullstelle': 'سه پارابول با دو صفر، یک صفر و بدون صفر',
        'Parabel y = x² + p x + q mit ihren Nullstellen': 'پارابول y = x² + p x + q با صفرهای آن',
        // fibonaccios9 (Quotient = خارج قسمت, Wert = قیمت)
        'Anzahl der Fibonacci-Zahlen $n$': 'تعداد اعداد فیبوناچی $n$', 'Quotient': 'خارج قسمت', 'Wert': 'قیمت',
        'Quotienten benachbarter Fibonacci-Zahlen nähern sich der Zahl 1,618': 'خارج قسمت‌های اعداد پهلوی هم فیبوناچی به عدد 1,618 نزدیک می‌شوند',
        'Jede Zahl ist die Summe der beiden davor. Die Quotienten springen abwechselnd über und unter die grüne Linie $\\Phi \\approx 1{,}618$ und kommen ihr immer näher.':
            'هر عدد مجموع دو عدد پیش از خود است. خارج قسمت‌ها به نوبت بالا و پایین خط سبز $\\Phi \\approx 1{,}618$ می‌جهند و همیشه به آن نزدیک‌تر می‌شوند.',
        // spannweiteos9 (Mittelwert = اوسط, Zentralwert = میانه, Spannweite = ساحهٔ تغییرات (low), Ausreißer = قیمت دورافتاده (low))
        'Ausreißer zu A (5,8 m)': 'قیمت دورافتاده به A (5,8 متر)', 'Ausreißer weg': 'برداشتن قیمت پرت', 'Streuung von B': 'پراکندگی B',
        'GRUPPE A': '\u2067گروه A\u2069', 'GRUPPE B': '\u2067گروه B\u2069', 'kleinster Wert': 'کوچک‌ترین قیمت', 'größter Wert': 'بزرگ‌ترین قیمت',
        'Mittelwert': 'اوسط', 'Zentralwert': 'میانه', 'Spannweite': 'ساحهٔ تغییرات',
        'Weitsprungweiten zweier Gruppen mit Mittelwert und Spannweite': 'فاصله‌های پرش طول دو گروه با اوسط و ساحهٔ تغییرات',
        'Weiße Linie: Mittelwert. Die Klammer unter den Punkten reicht vom kleinsten bis zum größten Wert, ihre Länge ist die Spannweite. Ausgedachte Werte.':
            'خط سفید: اوسط. قوس زیر نقطه‌ها از کوچک‌ترین تا بزرگ‌ترین قیمت می‌رسد و طول آن ساحهٔ تغییرات است. قیمت‌ها ساختگی اند.',
        // (end prs-9)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-9 mathe9-prs:
        // titelbildos9 (also a phrase: the label sits inside the svg tag)
        ['Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel',
            'تصویر جلد: یک مثلث قایم‌الزاویه با مربع‌ها روی ضلع‌ها، یک پارابول پرتاب، یک مخروط و یک کره'],
        // umkehros9
        ['$ und $c^2 = ', '$ و $c^2 = '],
        // steigungos9 (the first sentence is a rule below)
        ['Steigungswinkel: $', 'زاویهٔ میلان: $'],
        // kugelos9: the bold sums of turmos9 are a rule below
        // parabelos9 (opening, width and the range are rules below)
        ['Quadratische Ergänzung: $', 'تکمیل مربع: $'],
        ['$: Für $a = 0$ ist der Graph keine Parabel mehr, sondern eine waagerechte Gerade.', '$: برای $a = 0$ گراف دیگر پارابول نیست، بلکه یک خط مستقیم افقی است.'],
        ['$ · Scheitelpunkt $S(', '$ · رأس $S('], [')$ (weiß)', ')$ (سفید)'],
        ['Nullstellen (türkis): ', 'صفرهای تابع (فیروزه‌ای): '], ['genau eine, $x_0 = ', 'پوره یکی، $x_0 = '],
        ['keine, die Parabel trifft die x-Achse nicht', 'هیچ، پارابول محور x را قطع نمی‌کند'],
        // quadglos9
        ['$ &nbsp; mit $p = ', '$ &nbsp; با $p = '], ['$, $q = ', '$، $q = '],
        ['<b>Zwei Lösungen</b>, weil die Diskriminante $D = ', '<b>دو حل</b>، زیرا دیسکریمینانت $D = '], [' &gt; 0$ ist: $x_1 ', ' &gt; 0$ است: $x_1 '],
        ['<b>Genau eine Lösung</b>, weil $D = 0$ ist: $x = ', '<b>پوره یک حل</b>، زیرا $D = 0$ است: $x = '],
        ['$. Der Scheitelpunkt liegt auf der x-Achse.', '$. رأس پارابول روی محور x قرار دارد.'],
        ['<b>Keine Lösung</b>, weil $D = ', '<b>هیچ حل ندارد</b>، زیرا $D = '],
        [' &lt; 0$ ist: Aus einer negativen Zahl zieht man keine Wurzel. Die Parabel liegt ganz über der x-Achse.',
            ' &lt; 0$ است: از یک عدد منفی جذر گرفته نمی‌شود. پارابول کاملاً بالای محور x قرار دارد.'],
        // fibonaccios9
        ['Fibonacci-Zahlen: ', 'اعداد فیبوناچی: '],
        // (end prs-9)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-9 mathe9-prs:
        // steigungos9: the sentence under the picture and the label of the triangle (before the units below)
        [/\$(\d+)\\,\\%\$ Steigung: auf 100 m waagerecht (\d+) m höher, also /, (m, p, h) => 'میلان $' + p + '\\,\\%$: در 100 متر فاصلهٔ افقی ' + h + ' متر بالاتر، پس '],
        [/^Steigungsdreieck einer Straße mit (\d+) Prozent Steigung$/, (m, p) => 'مثلث میلان یک سرک با میلان ' + p + '٪'],
        // dachos9
        [/^Querschnitt eines Satteldachs mit Neigung (\d+) Grad$/, (m, n) => 'مقطع یک بام دوطرفه با میلان ' + n + ' درجه'],
        // umkehros9: the triangle's label and the angle at C
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, (m, a, b, c) => 'مثلث با ضلع‌های ' + a + '، ' + b + ' و ' + c],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$([^$]*)\$\./,
            (m, k, w) => 'مساوی نیست: زاویه در رأس $C$ ' + (k === 'kleiner' ? 'کوچک‌تر' : 'بزرگ‌تر') + ' از $90^\\circ$ است، یعنی تقریباً $' + w + '$.'],
        // turmos9 and spannweiteos9: the bold cells of the tables (a word cannot start with <b>)
        [/<td><b>(Volumen|Oberfläche|Spannweite)<\/b><\/td>/g, (m, w) => '<td><b>' + ({ 'Volumen': 'حجم', 'Oberfläche': 'مساحت تمام سطوح', 'Spannweite': 'ساحهٔ تغییرات' })[w] + '</b></td>'],
        // parabelos9: opening and width, minimum or maximum (اصغری / اعظمی), the range (ساحهٔ قیمت‌ها) and the monotony
        [/Die Parabel ist nach (oben|unten) geöffnet und (so weit wie die Normalparabel|enger als die Normalparabel \(gestreckt\)|weiter als die Normalparabel \(gestaucht\))\. Der Scheitelpunkt ist ein <b>(Minimum|Maximum)<\/b>\./,
            (m, o, f, x) => 'دهانهٔ پارابول به طرف ' + (o === 'oben' ? 'بالا' : 'پایین') + ' باز است و ' +
                (f[0] === 's' ? 'به اندازهٔ پارابول نورمال باز است' : f[0] === 'e' ? 'از پارابول نورمال تنگ‌تر است (کشیده)' : 'از پارابول نورمال بازتر است (فشرده)') +
                '. رأس، نقطهٔ <b>' + (x === 'Minimum' ? 'اصغری (مینیمم)' : 'اعظمی (ماکزیمم)') + '</b> است.'],
        [/Wertebereich: \$y (\\geq|\\leq) ([^$]*)\$\. (Fallend|Steigend) für \$x &lt; ([^$]*)\$, (?:steigend|fallend) für \$x &gt; ([^$]*)\$\./,
            (m, rel, v, d, x1, x2) => 'ساحهٔ قیمت‌ها: $y ' + rel + ' ' + v + '$. برای $x &lt; ' + x1 + '$ ' + (d === 'Fallend' ? 'نزولی' : 'صعودی') + ' و برای $x &gt; ' + x2 + '$ ' +
                (d === 'Fallend' ? 'صعودی' : 'نزولی') + ' است.'],
        // the units of every widget on the pages of OS 9 (geometrie, trigonometrie and os9 write them; os9 loads last, so this
        // runs after the rules of the other modules): spelled out in Dari (notation.md) - a slider value stays on one line, a
        // unit leaves the formula ("$V \approx 12{,}5\,\text{cm}^3$" → "$V \approx 12{,}5$ سانتی‌متر مکعب"), a plain "24 cm²" → "24 سانتی‌متر مربع"
        // (never before a number: an SVG path "M62 222 l16 -6" stays)
        ...(() => {
            const U = { 'mm': 'ملی‌متر', 'cm': 'سانتی‌متر', 'dm': 'دسی‌متر', 'km': 'کیلومتر', 'm': 'متر' };
            const pw = p => p === '²' || p === '^2' ? ' مربع' : p === '³' || p === '^3' ? ' مکعب' : '';
            return [
                // a length in an SVG label (steigungos9, dachos9 "b = 9,0 m", the axis of spannweiteos9): SVG text runs left to right,
                // so the label sits in a right-to-left isolate and reads «12 متر» from the right
                [/(<text\b[^>]*>)([^<]*?\d) (mm|cm|dm|km|m)([²³]?)(<\/text>)/g, (m, t, a, u, p, e) => t + '\u2067' + a + ' ' + U[u] + pw(p) + '\u2069' + e],
                [/^([\d.,]+) (mm|cm|dm|km|m)([²³]?)$/, (m, n, u, p) => n.replace(/\.(?=\d{3}(?!\d))/g, '\u00a0') + '\u00a0' + U[u] + pw(p)],
                [/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body) => {
                    let last = null;
                    body = body.replace(/\s*(?:\\,)?\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + pw(p); return ''; });
                    return '$' + body + '$ ' + last;
                }],
                [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß0-9²³/])(?! ?-?\d)/g, (m, d, u, p) => d + ' ' + U[u] + pw(p)],
            ];
        })(),
        // (end prs-9)
    ]
});
