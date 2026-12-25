/* js/buch-prs/funktionen.js — Dari for the widgets of js/buch-funktionen.js.
 * Loaded by the Dari editions right after js/buch-funktionen.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('funktionen', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // shared: Funktion = تابع, Gerade = خط مستقیم, senkrecht = قایم, Anstieg/Steigung = میل, Achsenabschnitt = عرض از مبدأ,
        // Nullstelle = صفر تابع, Definitionsbereich = ساحهٔ تعریف, Wertebereich = ساحهٔ قیمت‌ها (tools/buch-prs/estelahat.md prs-8)
        'Richtig.': 'درست است.', 'Nicht ganz.': 'نه کاملاً.', 'ja': 'بلی', 'nein': 'نخیر', 'keine': 'ندارد',
        // detektiv
        'Definitionsbereich': 'ساحهٔ تعریف', 'Wertebereich': 'ساحهٔ قیمت‌ها', 'Nullstellen': 'صفرهای تابع', 'Monotonie': 'صعودی / نزولی',
        'Symmetrie': 'تناظر', 'Periodisch?': 'متناوب؟', 'Asymptoten': 'مجانب‌ها', 'aufdecken': 'نشان دادن', 'Alle aufdecken': 'نشان دادن همه',
        'überall steigend': 'در همه جا صعودی', 'punktsymmetrisch zum Ursprung': 'متناظر مرکزی نسبت به مبدأ', 'abwechselnd steigend und fallend': 'به نوبت صعودی و نزولی',
        'Graph der gewählten Funktion': 'گراف تابع انتخاب‌شده',
        // funktion (the vertical line test) and its curves
        'Kurve': 'منحنی', 'Parabel': 'پارابول', 'Liegende Spitze': 'نوک خوابیده', 'Liegende Parabel': 'پارابول خوابیده', 'Wurzel': 'جذر',
        'Hyperbel': 'هایپربول', 'Betrag': 'قیمت مطلقه', 'keine Funktion': 'تابع نیست', 'Ist die Kurve der Graph einer Funktion?': 'آیا منحنی گراف یک تابع است؟',
        'Kurve mit verschiebbarer senkrechter Gerade': 'منحنی با یک خط قایم قابل حرکت',
        'Zieh den türkisen Punkt unten: Die senkrechte Gerade wandert mit. Wie oft trifft sie die Kurve?':
            'نقطهٔ فیروزه‌ای پایین را بکشید: خط قایم با آن حرکت می‌کند. این خط چند بار منحنی را قطع می‌کند؟',
        // gerade, lage
        'Gerade durch zwei verschiebbare Punkte': 'خط مستقیم از دو نقطهٔ قابل حرکت', 'Zwei Geraden und ihre Lage zueinander': 'دو خط مستقیم و وضعیت آن‌ها نسبت به یک‌دیگر',
        'schneidend': 'متقاطع', 'orthogonal': 'عمود', 'parallel': 'موازی', 'identisch': 'منطبق',
        // regression (Messreihe = سلسلهٔ اندازه‌گیری, Bestimmtheitsmaß = ضریب تعیین)
        'Messreihe': 'سلسلهٔ اندازه‌گیری', 'Kerze': 'شمع', 'Brenndauer in h': 'مدت سوختن به ساعت', 'Länge in cm': 'طول به سانتی‌متر',
        'Bremsweg': 'مسافهٔ برک', 'Tempo in km/h': 'سرعت به کیلومتر فی ساعت', 'Bremsweg in m': 'مسافهٔ برک به متر', 'Abkühlen': 'سرد شدن',
        'Zeit in min': 'زمان به دقیقه', 'ΔT in °C': 'ΔT به درجهٔ سانتی‌گراد', 'Weltbevölkerung': 'نفوس جهان', 'Jahr': 'سال', 'Mrd. Menschen': 'ملیارد انسان',
        'Messpunkte und Regressionskurve': 'نقاط اندازه‌گیری و منحنی رگرسیون', 'Messpunkte lassen sich verschieben': 'نقاط اندازه‌گیری را می‌توان حرکت داد',
        'Für ein exponentielles Modell müssen die Werte positiv sein.': 'برای یک مدل نمایی قیمت‌ها باید مثبت باشند.',
        // wurf (mathe9): the axes
        't in s': 't به ثانیه', 'h in m': 'h به متر', 'Höhe beim senkrechten Wurf': 'ارتفاع در پرتاب عمودی',
        // helpers of the module (extremwert, GY 9)
        'Zaun an der Mauer': 'کتاره کنار دیوار', 'Rechteck mit Umfang 24 cm': 'مستطیل با محیط 24 سانتی‌متر', 'A in m²': 'A به متر مربع', 'A in cm²': 'A به سانتی‌متر مربع',
        // (end prs-8)

        // book prs-12 mathegy10-prs:
        // (end prs-12)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        ['$ und $', '$ و $'], [' (doppelt)', ' (مضاعف)'],
        // detektiv
        ['fallend für $x \\leq 0$, steigend für $x \\geq 0$', 'نزولی برای $x \\leq 0$، صعودی برای $x \\geq 0$'],
        ['achsensymmetrisch zur $y$-Achse', 'متناظر محوری نسبت به محور $y$'],
        ['fallend auf $x < 0$ und fallend auf $x > 0$', 'نزولی روی $x < 0$ و نزولی روی $x > 0$'],
        ['$ (senkrecht) und $', '$ (قایم) و $'], ['$ (waagerecht)', '$ (افقی)'],
        ['$ für $x \\to -\\infty$', '$ برای $x \\to -\\infty$'], ['$ mit $k \\in', '$ با $k \\in'], ['ja, Periode $', 'بلی، دورهٔ $'],
        // funktion
        ['$ · Bei $x = ', '$ · در $x = '],
        ['Jede senkrechte Gerade trifft die Kurve höchstens einmal: eine Funktion. ', 'هر خط قایم منحنی را حد اکثر یک بار قطع می‌کند: یک تابع. '],
        ['Entscheide mit den Knöpfen. Danach siehst du Definitions- und Wertebereich.', 'با دکمه‌ها تصمیم بگیرید. بعد ساحهٔ تعریف و ساحهٔ قیمت‌ها را می‌بینید.'],
        ['Rechts von $x = -1$ trifft jede senkrechte Gerade die Kurve zweimal: Zu $x = 1$ gehören $y = 2$ und $y = -2$.',
            'در طرف راست $x = -1$ هر خط قایم منحنی را دو بار قطع می‌کند: به $x = 1$ هم $y = 2$ و هم $y = -2$ تعلق دارد.'],
        // gerade
        ['Beide Punkte liegen senkrecht übereinander. Die Gerade $x = ', 'هر دو نقطه به شکل قایم بالای یک‌دیگر قرار دارند. خط مستقیم $x = '],
        ['$ ist <b>kein</b> Funktionsgraph.', '$ <b>گراف تابع نیست</b>.'],
        ['Steigung $m', 'میل $m'], ['Achsenabschnitt $n', 'عرض از مبدأ $n'], ['$ (weißer Punkt)', '$ (نقطهٔ سفید)'],
        [' · Nullstelle $x_0', ' · صفر تابع $x_0'], [' · waagerechte Gerade', ' · خط افقی'],
        // lage
        ['Anstieg $m', 'میل $m'],
        ['Gleicher Anstieg und gleicher Achsenabschnitt: <b>identisch</b>. Jeder Punkt ist gemeinsam.', 'میل برابر و عرض از مبدأ برابر: <b>منطبق</b>. هر نقطه مشترک است.'],
        ['Gleicher Anstieg $m_1 = m_2$, verschiedene Achsenabschnitte: <b>parallel</b>. Es gibt keinen Schnittpunkt.',
            'میل برابر $m_1 = m_2$، عرض از مبدأهای مختلف: <b>موازی</b>. نقطهٔ تقاطع وجود ندارد.'],
        ['$: Die Geraden sind <b>orthogonal</b> (senkrecht zueinander).', '$: خط‌ها بر یک‌دیگر <b>عمود</b> اند.'],
        ['Verschiedene Anstiege: Die Geraden <b>schneiden</b> sich.', 'میل‌های مختلف: خط‌ها یک‌دیگر را <b>قطع می‌کنند</b>.'],
        ['Gleichsetzen: $', 'مساوی قرار دادن: $'], ['$ ergibt $x = ', '$ نتیجه می‌دهد $x = '], ['$, also ', '$، پس '],
        [' · Schnittwinkel $', ' · زاویهٔ تقاطع $'], ['parallel zur $x$-Achse', 'موازی با محور $x$'],
        // regression
        ['Wann ist die Kerze abgebrannt?', 'شمع چه وقت پوره می‌سوزد؟'], ['Bremsweg bei 150 km/h?', 'مسافهٔ برک در سرعت 150 کیلومتر فی ساعت؟'],
        ['Temperaturunterschied nach 45 min?', 'تفاوت درجهٔ حرارت بعد از 45 دقیقه؟'], ['Prognose für 2050?', 'پیش‌بینی برای 2050؟'],
        ['Regressionsfunktion: $', 'تابع رگرسیون: $'], [' &nbsp;mit $x$ = Jahre seit 1950', ' &nbsp;با $x$ = سال‌ها از 1950'],
        ['Bestimmtheitsmaß $R^2', 'ضریب تعیین $R^2'], ['(passt sehr gut)', '(بسیار خوب جور می‌آید)'], ['(passt gut)', '(خوب جور می‌آید)'],
        ['(passt mäßig)', '(متوسط جور می‌آید)'], [' Das Modell sagt: $f(', ' مدل می‌گوید: $f('],
        // wurf (mathe9)
        ['Abwurfhöhe $h_0$', 'ارتفاع پرتاب $h_0$'], ['Abwurfgeschwindigkeit $v_0$', 'سرعت پرتاب $v_0$'],
        // helpers of the module (parabelschar, GY 9/10)
        ['zwei Nullstellen ', 'دو صفر '], ['eine (doppelte) Nullstelle ', 'یک صفر (مضاعف) '], ['eine doppelte Nullstelle ', 'یک صفر مضاعف '],
        ['keine Nullstelle', 'صفر ندارد'], ['Diskriminante: $', 'ممیز: $'], ['$ hat $D = 1 - a$.', '$ دارای $D = 1 - a$ است.'],
        ['Ausklammern: $', 'بیرون کشیدن عامل مشترک: $'], ['$. Die Scheitel $S', '$. رأس‌های $S'],
        ['$ liegen alle auf der Parabel $y = -x^2$ (gestrichelt).', '$ همه روی پارابول $y = -x^2$ (نقطه‌چین) قرار دارند.'],
        ['keine Parabel, sondern die Gerade ', 'پارابول نیست، بلکه خط مستقیم '], ['nach unten geöffnet mit dem Scheitel ', 'رو به پایین باز، با رأس '],
        ['$ hat nur für $k > 0$ Lösungen. Der Fall $k = 0$ muss extra betrachtet werden, weil dann das $x^2$ verschwindet.',
            '$ فقط برای $k > 0$ حل دارد. حالت $k = 0$ را باید جداگانه بررسی کرد، زیرا آن وقت $x^2$ از بین می‌رود.'],
        // (end prs-8)

        // book prs-12 mathegy10-prs:
        // (end prs-12)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // funktion: "Bei $x = 1$ trifft die Senkrechte die Kurve <b>genau einmal</b>" - the verb goes to the end in Dari
        [/ trifft die Senkrechte die Kurve <b>(gar nicht|genau einmal|(\d+)-mal)<\/b>/g, (m, k, n) => ' خط قایم منحنی را <b>' +
            (n ? n + ' بار قطع می‌کند' : k === 'gar nicht' ? 'هیچ قطع نمی‌کند' : 'پوره یک بار قطع می‌کند') + '</b>'],
        // a whole sentence that starts with "Zu" (before the header rule «Zu …» of js/buch-prs.js)
        [/Zu \$x = 2\$ gehören \$y = 2\$ und \$y = -2\$\. Eine Funktion ordnet jedem \$x\$ aber genau ein \$y\$ zu\./g,
            'به $x = 2$ هم $y = 2$ و هم $y = -2$ تعلق دارد. اما یک تابع به هر $x$ پوره یک $y$ را نسبت می‌دهد.'],
        // wurf (mathe9): the slider values and the result with the units out of TeX
        [/^([-−]?\d+(?:,\d+)?) m$/, '$1 متر'], [/^([-−]?\d+(?:,\d+)?) m\/s$/, '$1 متر فی ثانیه'],
        [/Höchster Punkt nach \$t_S = \\tfrac\{v_0\}\{g\} \\approx ([^$]*?)\\,\\text\{s\}\$ in \$([^$]*?)\\,\\text\{m\}\$ Höhe\. Aufprall nach \$([^$]*?)\\,\\text\{s\}\$\./g,
            (m, a, b, c) => 'بلندترین نقطه بعد از $t_S = \\tfrac{v_0}{g} \\approx ' + a + '$ ثانیه در ارتفاع $' + b + '$ متر. برخورد به زمین بعد از $' + c + '$ ثانیه.'],
        // (end prs-8)

        // book prs-12 mathegy10-prs:
        // (end prs-12)
    ]
});
