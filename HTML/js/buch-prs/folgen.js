/* js/buch-prs/folgen.js — Dari for the widgets of js/buch-folgen.js.
 * Loaded by the Dari editions right after js/buch-folgen.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('folgen', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-12 mathegy10-prs:
        // Folge = ترادف, Glied = حد, Grenzwert = لمیت, explizit / rekursiv = صریح / بازگشتی, beschränkt = محدود, Schranke = کران,
        // streng monoton steigend / fallend = اکیداً صعودی / نزولی (estelahat.md prs-12)
        // folge (lb4-5): the seg buttons and the plot
        'Folge': 'ترادف', 'Anzahl der Glieder': 'تعداد حدها', 'Glieder einer Zahlenfolge als Punkte': 'حدهای یک ترادف عددی به شکل نقطه',
        'arithmetisch': 'حسابی', 'geometrisch': 'هندسی', 'alternierend': 'متناوب‌العلامه', 'Fibonacci': 'فیبوناچی', 'Heron (√2)': 'هرون (\u2066√2\u2069)',
        // epsilonschlauch (lb4-5)
        'Breite $\\varepsilon$ des Schlauchs': 'عرض $\\varepsilon$ نوار', 'Folgenglieder und ein Streifen um den Grenzwert': 'حدهای ترادف و یک نوار در اطراف لمیت',
        // kreisparameter (lb4-5)
        'Kreis': 'دایره', 'Ellipse (Ausblick)': 'بیضوی (نگاهی به پیش)', 'Kurve': 'منحنی', 'Abspielen': 'پخش', 'Anhalten': 'توقف',
        'Ein Punkt läuft auf einem Kreis, gesteuert vom Parameter t': 'یک نقطه روی دایره حرکت می‌کند و پارامتر t آن را رهبری می‌کند',
        'Parameter $t$ (Winkel)': 'پارامتر $t$ (زاویه)', 'Radius $r$': 'شعاع $r$', 'Halbachse $a$': 'نیم‌محور $a$', 'Halbachse $b$': 'نیم‌محور $b$',
        // (end prs-12)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-12 mathegy10-prs:
        // folge (lb4-5): the lines under the table and the properties of the six sequences
        ['explizit: keine einfache Formel, die Folge ist <b>rekursiv</b> festgelegt.', 'صریح: فورمول ساده‌ای ندارد، ترادف به شکل <b>بازگشتی</b> تعریف شده است.'],
        ['explizit: $', 'صریح: $'], ['rekursiv: $', 'بازگشتی: $'],
        ['<b>Monotonie:</b>', '<b>صعودی / نزولی:</b>'], ['<b>Schranken:</b>', '<b>کران‌ها:</b>'], ['<b>Grenzwert:</b>', '<b>لمیت:</b>'],
        ['ab dem zweiten Glied ', 'از حد دوم به بعد '], ['streng monoton <b>steigend</b>', 'اکیداً <b>صعودی</b>'], ['streng monoton <b>fallend</b>', 'اکیداً <b>نزولی</b>'],
        ['nach unten beschränkt ($a_n \\geq 2$), nach oben <b>nicht</b> beschränkt', 'از پایین محدود ($a_n \\geq 2$)، از بالا <b>محدود نیست</b>'],
        ['nach oben <b>nicht</b> beschränkt', 'از بالا <b>محدود نیست</b>'],
        ['kein Grenzwert: Die Glieder wachsen über jede Grenze.', 'لمیت ندارد: حدها از هر سرحدی بزرگتر می‌شوند.'],
        ['beschränkt: $', 'محدود: $'], ['$, von beiden Seiten abwechselnd', '$، به نوبت از هر دو طرف'], ['Grenzwert $', 'لمیت $'],
        ['$ wird immer kleiner', '$ همیشه کوچکتر می‌شود'],
        ['<b>nicht</b> monoton: Das Vorzeichen wechselt bei jedem Glied', '<b>نه صعودی و نه نزولی</b>: علامه در هر حد تغییر می‌کند'],
        ['kein Grenzwert. Aber die Quotienten $\\tfrac{a_{n+1}}{a_n}$ nähern sich dem goldenen Schnitt $1{,}618\\ldots$',
            'لمیت ندارد. اما خارج قسمت‌های $\\tfrac{a_{n+1}}{a_n}$ به نسبت طلایی $1{,}618\\ldots$ نزدیک می‌شوند'],
        ['$, schon $a_5$ stimmt auf elf Nachkommastellen', '$، همین $a_5$ تا یازده رقم بعد از اعشار درست است'],
        // epsilonschlauch (lb4-5): the end of the last line (its start is a rule)
        ['Mach $\\varepsilon$ kleiner: $n_0$ wird größer, aber es gibt <b>immer</b> eins. Genau das bedeutet „Grenzwert“.',
            '$\\varepsilon$ را کوچکتر کنید: $n_0$ بزرگتر می‌شود، اما <b>همیشه</b> یک $n_0$ وجود دارد. معنای «لمیت» دقیقاً همین است.'],
        // kreisparameter (lb4-5)
        ['$ im Bogenmaß · ', '$ به رادیان · '], ['Probe: $', 'امتحان: $'],
        ['$. Jeder Wert von $t$ liefert einen Punkt, der genau $r$ vom Mittelpunkt entfernt ist.', '$. هر قیمت $t$ نقطه‌ای می‌دهد که فاصلهٔ آن از مرکز پوره $r$ است.'],
        ['Mit zwei verschiedenen Halbachsen wird der Kreis in einer Richtung gestreckt: eine <b>Ellipse</b>, $', 'با دو نیم‌محور مختلف، دایره در یک جهت کشیده می‌شود: یک <b>بیضوی</b>، $'],
        ['$. So laufen Planeten um die Sonne.', '$. سیاره‌ها همین طور به دور آفتاب می‌چرخند.'],
        // (end prs-12)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-12 mathegy10-prs:
        // epsilonschlauch (lb4-5): "$a_n = …$ hat den Grenzwert $g = 1$. Schlauch: $…$" and "Ab $n_0 = 6$ liegen alle … davor liegen 5 außerhalb."
        [/\$a_n = ([^$]*)\$ hat den Grenzwert \$g = ([^$]*)\$\. Schlauch: \$/g, (m, a, g) => 'ترادف $a_n = ' + a + '$ دارای لمیت $g = ' + g + '$ است. نوار: $'],
        [/Ab \$n_0 = (\d+)\$ liegen <b>alle<\/b> weiteren Glieder im Schlauch, davor (?:liegen (\d+) außerhalb|keines außerhalb)\. /g,
            (m, n, k) => 'از $n_0 = ' + n + '$ به بعد <b>همهٔ</b> حدهای دیگر داخل نوار اند، پیش از آن ' + (k ? k + ' حد بیرون نوار است' : 'هیچ حدی بیرون نیست') + '. '],
        // (end prs-12)
    ]
});
