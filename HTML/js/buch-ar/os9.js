/* js/buch-ar/os9.js — Arabic for the widgets of js/buch-os9.js.
 * Loaded by the Arabic editions right after js/buch-os9.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/os9.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('os9', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // the helpers of the module (outside every widget; check.mjs os9/*): the given pieces of rwdreieckos9 (RWD)
        '$c$ und $\\alpha$': '$c$ و$\\alpha$', '$b$ und $\\alpha$': '$b$ و$\\alpha$', '$a$ und $\\alpha$': '$a$ و$\\alpha$',
        '$a$ und $b$': '$a$ و$b$', '$a$ und $c$': '$a$ و$c$',
        // titelbildos9
        'Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel':
            'صورة الغلاف: مثلث قائم الزاوية مع مربعات على أضلاعه، وقطع مكافئ لمسار رمية، ومخروط وكرة',
        // abstandos9 (Hypotenuse = الوتر, Kathete = الضلع القائم, mustalahat.md §4)
        'Zwei verschiebbare Punkte und ihr Abstand als Hypotenuse': 'نقطتان يمكن تحريكهما والمسافة بينهما وترًا',
        'Die Strecke ist die Hypotenuse eines rechtwinkligen Dreiecks, die Katheten laufen parallel zu den Achsen.':
            'القطعة المستقيمة هي وتر مثلث قائم الزاوية، وضلعاه القائمان يوازيان المحورين.',
        // umkehros9 (Umkehrung = العكس, pythagoreische Zahlentripel = ثلاثيات فيثاغورس; a triple is no product: «3، 4، 5»)
        'Seite $a$': 'الضلع $a$', 'Seite $b$': 'الضلع $b$', 'Seite $c$': 'الضلع $c$',
        '3 · 4 · 5': '3، 4، 5', '5 · 12 · 13': '5، 12، 13', '6 · 8 · 10': '6، 8، 10', '8 · 15 · 17': '8، 15، 17', '4 · 5 · 6': '4، 5، 6',
        'Kein Dreieck möglich': 'لا يمكن إنشاء مثلث', 'Aus diesen Seiten entsteht kein Dreieck.': 'لا يمكن إنشاء مثلث من هذه الأضلاع.',
        'Zwei Seiten zusammen müssen länger sein als die dritte.': 'يجب أن يكون مجموع طولي أي ضلعين أكبر من طول الضلع الثالث.',
        'Gleich: Nach der Umkehrung des Satzes von Pythagoras hat das Dreieck bei $C$ einen rechten Winkel.':
            'متساويان: حسب عكس مبرهنة فيثاغورس، للمثلث زاوية قائمة عند $C$.',
        'Ganze Zahlen mit $a^2 + b^2 = c^2$ heißen pythagoreische Zahlentripel.': 'الأعداد الصحيحة التي تحقّق $a^2 + b^2 = c^2$ تُسمّى ثلاثيات فيثاغورس.',
        // rwdreieckos9 (Gegenkathete / Ankathete = الضلع المقابل / الضلع المجاور, mustalahat.md §4; Gegeben = المعطيات)
        'Gegeben': 'المعطيات', 'Winkel $\\alpha$': 'الزاوية $\\alpha$',
        'Rechtwinkliges Dreieck mit dem rechten Winkel bei C': 'مثلث قائم الزاوية، زاويته القائمة عند C',
        'Die Kathete $a$ muss kürzer sein als die Hypotenuse $c$.': 'يجب أن يكون الضلع القائم $a$ أقصر من الوتر $c$.',
        'Gegenkathete von $\\alpha$ ist $a$, Ankathete ist $b$, Hypotenuse ist $c$. Der Taschenrechner steht auf DEG.':
            'الضلع المقابل للزاوية $\\alpha$ هو $a$، والضلع المجاور هو $b$، والوتر هو $c$. الآلة الحاسبة مضبوطة على DEG (الدرجات).',
        // steigungos9 (Steigung = الميل, Steigungswinkel = زاوية الميل, Straße = الطريق)
        // SVG text: a label that starts with a number gets U+200F in front, so that it runs right to left («100 م» from the right);
        // no isolates U+2067 … U+2069 there - Chrome draws the first digit after them apart («٠٠ م أفقيًا١»)
        'Steigung in Prozent': 'الميل بالنسبة المئوية', '100 m waagerecht': '\u200f100 م أفقيًا',
        '100 % sind genau $45^\\circ$: Es geht so weit hoch wie nach vorn.': 'الميل 100٪ يساوي تمامًا $45^\\circ$: يصعد الطريق بقدر ما يتقدّم أفقيًا.',
        'Mehr als 100 % ist steiler als $45^\\circ$, das gibt es nur bei Treppen und Bergbahnen.':
            'الميل الأكبر من 100٪ أشدّ انحدارًا من $45^\\circ$، وهذا لا يوجد إلا في الأدراج وقطارات الجبال.',
        'Die Prozentzahl wächst nicht im gleichen Maß wie der Winkel: Doppelte Prozent sind nicht doppelter Winkel.':
            'النسبة المئوية لا تكبر بالمقدار نفسه الذي تكبر به الزاوية: ضعف النسبة المئوية لا يعني ضعف الزاوية.',
        // dachos9 (Satteldach = سقف جملوني, Giebel = الجملون (الواجهة المثلثة), Sparren = العارضة, First = قمة السقف)
        'Hausbreite $b$': 'عرض البيت $b$', 'Dachneigung $\\alpha$': 'ميل السقف $\\alpha$', 'Hauslänge $l$': 'طول البيت $l$',
        'Firsthöhe': 'ارتفاع قمة السقف', 'Sparrenlänge': 'طول العارضة', 'Dachfläche': 'مساحة السقف',
        'Die Höhe teilt den Giebel in zwei gleiche rechtwinklige Dreiecke. Dachüberstände sind hier nicht mitgerechnet.':
            'يقسم الارتفاع الجملون إلى مثلثين قائمين متطابقين. بروزات السقف غير محسوبة هنا.',
        // kugelos9 (Kugel = الكرة, Zylinder = الأسطوانة; the letters O, V, V_Z of the German book stay)
        'Radius gegeben': 'نصف القطر معطى', 'Volumen gegeben': 'الحجم معطى', 'Volumen $V$': 'الحجم $V$', 'Radius $r$': 'نصف القطر $r$',
        'Radius': 'نصف القطر', 'Oberfläche': 'المساحة الكلية', 'Volumen': 'الحجم', 'Zylinder darum': 'الأسطوانة المحيطة',
        'Eine Kugel in einem Zylinder, der genau um sie passt': 'كرة داخل أسطوانة تحيط بها تمامًا',
        'Die Kugel füllt immer genau $\\tfrac{2}{3}$ des Zylinders, der um sie passt. Das hat Archimedes entdeckt.':
            'تملأ الكرة دائمًا $\\tfrac{2}{3}$ الأسطوانة التي تحيط بها تمامًا. وهذا ما اكتشفه أرخميدس.',
        // turmos9 (Halbkugel = نصف الكرة, Mantellinie = الراسم, Silo = الصومعة; V_Z, V_K, V_H and A_G as the German book)
        'Turm: Zylinder + Kegel': 'برج: أسطوانة + مخروط', 'Silo: Zylinder + Halbkugel': 'صومعة: أسطوانة + نصف كرة',
        'Höhe des Zylinders $h$': 'ارتفاع الأسطوانة $h$', 'Höhe des Kegels $h_K$': 'ارتفاع المخروط $h_K$',
        'Zylinder': 'الأسطوانة', 'Kegel': 'المخروط', 'Halbkugel': 'نصف الكرة', 'Mantellinie': 'الراسم', 'Körper': 'المجسّم',
        'Turm aus einem Zylinder mit einem Kegeldach': 'برج من أسطوانة بسقف مخروطي',
        'Silo aus einem Zylinder mit einer Halbkugel als Dach': 'صومعة من أسطوانة سقفها نصف كرة',
        'Zur Oberfläche gehören nur die Außenflächen: Der Deckkreis des Zylinders liegt innen und zählt nicht mit.':
            'لا تدخل في المساحة الكلية إلا السطوح الخارجية: الدائرة العليا للأسطوانة تقع في الداخل ولا تُحسب.',
        // parabelos9 (Parabel = القطع المكافئ, Normalparabel = القطع المكافئ الأساسي y = x², Scheitelpunkt = الرأس, Streckfaktor = معامل التمدّد)
        'Form': 'الصيغة', 'Graph einer quadratischen Funktion mit Scheitelpunkt': 'التمثيل البياني لدالة تربيعية مع رأسها',
        'Streckfaktor $a$': 'معامل التمدّد $a$', 'Verschiebung $c$': 'الإزاحة $c$',
        '$d$ (nach links, wenn positiv)': '$d$ (إلى اليسار إذا كان موجبًا)', '$e$ (nach oben, wenn positiv)': '$e$ (إلى الأعلى إذا كان موجبًا)',
        // quadglos9 (Lösung = الحل, Diskriminante = المميّز, the letter D as the German book)
        'Drei Parabeln mit zwei, einer und keiner Nullstelle': 'ثلاثة قطوع مكافئة: بصفرين، وبصفر واحد، وبلا أصفار',
        'Parabel y = x² + p x + q mit ihren Nullstellen': 'القطع المكافئ y = x² + p x + q مع أصفاره',
        // fibonaccios9 (Quotient = خارج القسمة, pl. خوارج القسمة; Wert = القيمة)
        'Anzahl der Fibonacci-Zahlen $n$': 'عدد أعداد فيبوناتشي $n$', 'Quotient': 'خارج القسمة', 'Wert': 'القيمة',
        'Quotienten benachbarter Fibonacci-Zahlen nähern sich der Zahl 1,618': 'خوارج قسمة أعداد فيبوناتشي المتجاورة تقترب من العدد 1,618',
        'Jede Zahl ist die Summe der beiden davor. Die Quotienten springen abwechselnd über und unter die grüne Linie $\\Phi \\approx 1{,}618$ und kommen ihr immer näher.':
            'كل عدد هو مجموع العددين اللذين قبله. تقفز خوارج القسمة بالتناوب فوق الخط الأخضر $\\Phi \\approx 1{,}618$ وتحته، وتقترب منه أكثر فأكثر.',
        // spannweiteos9 (Mittelwert = الوسط الحسابي, Zentralwert = الوسيط, Spannweite = المدى, Ausreißer = القيمة الشاذة)
        'Ausreißer zu A (5,8 m)': 'قيمة شاذة في A (5,8 م)', 'Ausreißer weg': 'حذف القيمة الشاذة', 'Streuung von B': 'تشتّت B',
        'GRUPPE A': 'المجموعة A', 'GRUPPE B': 'المجموعة B', 'kleinster Wert': 'أصغر قيمة', 'größter Wert': 'أكبر قيمة',
        'Mittelwert': 'الوسط الحسابي', 'Zentralwert': 'الوسيط', 'Spannweite': 'المدى',
        'Weitsprungweiten zweier Gruppen mit Mittelwert und Spannweite': 'مسافات الوثب الطويل لمجموعتين مع الوسط الحسابي والمدى',
        'Weiße Linie: Mittelwert. Die Klammer unter den Punkten reicht vom kleinsten bis zum größten Wert, ihre Länge ist die Spannweite. Ausgedachte Werte.':
            'الخط الأبيض: الوسط الحسابي. القوس تحت النقاط يمتد من أصغر قيمة إلى أكبر قيمة، وطوله هو المدى. القيم مُتخيَّلة.',
        // (end ar-9)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // titelbildos9 (also a phrase: the label sits inside the svg tag)
        ['Titelbild: ein rechtwinkliges Dreieck mit Quadraten über den Seiten, eine Wurfparabel, ein Kegel und eine Kugel',
            'صورة الغلاف: مثلث قائم الزاوية مع مربعات على أضلاعه، وقطع مكافئ لمسار رمية، ومخروط وكرة'],
        // umkehros9
        ['$ und $c^2 = ', '$ و$c^2 = '],
        // steigungos9 (the first sentence is a rule below)
        ['Steigungswinkel: $', 'زاوية الميل: $'],
        // kugelos9: the bold sums of turmos9 are a rule below
        // parabelos9 (opening, width and the range are rules below)
        ['Quadratische Ergänzung: $', 'إكمال المربع: $'],
        ['$: Für $a = 0$ ist der Graph keine Parabel mehr, sondern eine waagerechte Gerade.', '$: عندما $a = 0$ لا يعود التمثيل البياني قطعًا مكافئًا، بل يصبح مستقيمًا أفقيًا.'],
        ['$ · Scheitelpunkt $S(', '$ · الرأس $S('], [')$ (weiß)', ')$ (باللون الأبيض)'],
        ['Nullstellen (türkis): ', 'أصفار الدالة (باللون الفيروزي): '], ['genau eine, $x_0 = ', 'صفر واحد فقط، $x_0 = '],
        ['keine, die Parabel trifft die x-Achse nicht', 'لا يوجد، فالقطع المكافئ لا يلاقي محور x'],
        // quadglos9
        ['$ &nbsp; mit $p = ', '$ &nbsp; حيث $p = '], ['$, $q = ', '$، $q = '],
        ['<b>Zwei Lösungen</b>, weil die Diskriminante $D = ', '<b>حلّان</b>، لأن المميّز $D = '], [' &gt; 0$ ist: $x_1 ', ' &gt; 0$: $x_1 '],
        ['<b>Genau eine Lösung</b>, weil $D = 0$ ist: $x = ', '<b>حل واحد فقط</b>، لأن $D = 0$: $x = '],
        ['$. Der Scheitelpunkt liegt auf der x-Achse.', '$. رأس القطع المكافئ يقع على محور x.'],
        ['<b>Keine Lösung</b>, weil $D = ', '<b>لا يوجد حل</b>، لأن $D = '],
        [' &lt; 0$ ist: Aus einer negativen Zahl zieht man keine Wurzel. Die Parabel liegt ganz über der x-Achse.',
            ' &lt; 0$: لا يوجد جذر تربيعي لعدد سالب. القطع المكافئ يقع كله فوق محور x.'],
        // fibonaccios9
        ['Fibonacci-Zahlen: ', 'أعداد فيبوناتشي: '],
        // (end ar-9)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // steigungos9: the sentence under the picture and the label of the triangle (before the units below)
        [/\$(\d+)\\,\\%\$ Steigung: auf 100 m waagerecht (\d+) m höher, also /, (m, p, h) => 'ميل $' + p + '\\,\\%$: على مسافة أفقية 100 م يرتفع الطريق ' + h + ' م، إذن '],
        [/^Steigungsdreieck einer Straße mit (\d+) Prozent Steigung$/, (m, p) => 'مثلث الميل لطريق ميله ' + p + '٪'],
        // dachos9
        [/^Querschnitt eines Satteldachs mit Neigung (\d+) Grad$/, (m, n) => 'مقطع عرضي لسقف جملوني ميله ' + n + ' درجة'],
        // umkehros9: the triangle's label and the angle at C
        [/^Dreieck mit den Seiten (\d+), (\d+) und (\d+)$/, (m, a, b, c) => 'مثلث أطوال أضلاعه ' + a + '، ' + b + ' و' + c],
        [/Nicht gleich: Der Winkel bei \$C\$ ist (kleiner|größer) als \$90\^\\circ\$, nämlich etwa \$([^$]*)\$\./,
            (m, k, w) => 'غير متساويين: الزاوية عند $C$ ' + (k === 'kleiner' ? 'أصغر' : 'أكبر') + ' من $90^\\circ$، فهي تقريبًا $' + w + '$.'],
        // fibonaccios9: the list of the numbers with the Arabic comma (the rules run before the phrases, so on the German line)
        [/Fibonacci-Zahlen: ((?:\d+, )+\d+)/, (m, l) => 'Fibonacci-Zahlen: ' + l.replace(/, /g, '، ')],
        // turmos9 and spannweiteos9: the bold cells of the tables (a word cannot start with <b>)
        [/<td><b>(Volumen|Oberfläche|Spannweite)<\/b><\/td>/g, (m, w) => '<td><b>' + ({ 'Volumen': 'الحجم', 'Oberfläche': 'المساحة الكلية', 'Spannweite': 'المدى' })[w] + '</b></td>'],
        // parabelos9: opening and width, minimum or maximum (نقطة صغرى / نقطة عظمى), the range (المدى) and the monotony
        [/Die Parabel ist nach (oben|unten) geöffnet und (so weit wie die Normalparabel|enger als die Normalparabel \(gestreckt\)|weiter als die Normalparabel \(gestaucht\))\. Der Scheitelpunkt ist ein <b>(Minimum|Maximum)<\/b>\./,
            (m, o, f, x) => 'القطع المكافئ مفتوح إلى ' + (o === 'oben' ? 'الأعلى' : 'الأسفل') + '، و' +
                (f[0] === 's' ? 'عرضه مثل عرض القطع المكافئ الأساسي' : f[0] === 'e' ? 'هو أضيق من القطع المكافئ الأساسي (ممدَّد)' : 'هو أعرض من القطع المكافئ الأساسي (مضغوط)') +
                '. الرأس نقطة <b>' + (x === 'Minimum' ? 'صغرى' : 'عظمى') + '</b>.'],
        [/Wertebereich: \$y (\\geq|\\leq) ([^$]*)\$\. (Fallend|Steigend) für \$x &lt; ([^$]*)\$, (?:steigend|fallend) für \$x &gt; ([^$]*)\$\./,
            (m, rel, v, d, x1, x2) => 'المدى: $y ' + rel + ' ' + v + '$. الدالة ' + (d === 'Fallend' ? 'متناقصة' : 'متزايدة') + ' عندما $x &lt; ' + x1 + '$، و' +
                (d === 'Fallend' ? 'متزايدة' : 'متناقصة') + ' عندما $x &gt; ' + x2 + '$.'],
        // the units of every widget on the pages of OS 9 (geometrie, trigonometrie and os9 write them; os9 loads last, so this
        // runs after the rules of the other modules): the Arabic abbreviations of the Mashreq books (notation.md) - a slider value
        // stays on one line, a unit leaves the formula ("$V \approx 12{,}5\,\text{cm}^3$" → "$V \approx 12{,}5$ سم³"), a plain
        // "24 cm²" → "24 سم²" (never before a number: an SVG path "M62 222 l16 -6" stays)
        ...(() => {
            const U = { 'mm': 'مم', 'cm': 'سم', 'dm': 'دسم', 'km': 'كم', 'm': 'م' };
            const pw = p => p === '²' || p === '^2' ? '²' : p === '³' || p === '^3' ? '³' : '';
            return [
                // a length in an SVG label (steigungos9, dachos9 "b = 9,0 m", the axis of spannweiteos9): U+200F in front makes the
                // label right to left, so it reads «12 م» from the right (an isolate U+2067 breaks the first digit in Chrome's SVG text)
                [/(<text\b[^>]*>)([^<]*?\d) (mm|cm|dm|km|m)([²³]?)(<\/text>)/g, (m, t, a, u, p, e) => t + '\u200f' + a + ' ' + U[u] + pw(p) + e],
                [/^([\d.,]+) (mm|cm|dm|km|m)([²³]?)$/, (m, n, u, p) => n.replace(/\.(?=\d{3}(?!\d))/g, '\u00a0') + '\u00a0' + U[u] + pw(p)],
                [/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body, at, all) => {
                    let last = null;
                    body = body.replace(/\s*(?:\\,)?\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + pw(p); return ''; });
                    // w390b: an equation that is a whole line or cell ("<td>$O = 4\pi r^2 \approx 50{,}27$ سم²</td>") and its unit in
                    // one left-to-right isolate after an RLM (as in ar-2): the unit right of the result, not left of "O"; a formula
                    // in a sentence or a " · " list as before (the rule at the end of this block needs "$ سم · $")
                    if (/=|\\approx/.test(body) && /(^|>)\s*$/.test(all.slice(0, at)) && /^\s*(<|$)/.test(all.slice(at + m.length))) return '\u200F\u2066$' + body + '$\u00A0' + last + '\u2069';
                    return '$' + body + '$ ' + last;
                }],
                [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß0-9²³/])(?! ?-?\d)/g, (m, d, u, p) => d + ' ' + U[u] + pw(p)],
                // a unit that left its formula, then " · " and the next formula (spitzkoerper "… سم² · $M = … 188{,}5$"): right to left
                // the dot stands beside the last digits of the next formula and reads like the Arabic zero ٠ - the Arabic comma instead
                [/\$ (مم|سم|دسم|كم|م)([²³]?) · \$/g, '$ $1$2، $'],
            ];
        })(),
        // (end ar-9)
    ]
});
