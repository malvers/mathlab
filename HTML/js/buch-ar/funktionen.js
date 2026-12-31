/* js/buch-ar/funktionen.js — Arabic for the widgets of js/buch-funktionen.js.
 * Loaded by the Arabic editions right after js/buch-funktionen.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/funktionen.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('funktionen', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // shared: Funktion = الدالة, Gerade = مستقيم, senkrecht = رأسي, Anstieg/Steigung = الميل, Achsenabschnitt = المقطع الصادي,
        // Nullstelle = صفر الدالة, Definitionsbereich = المجال, Wertebereich = المدى (tools/buch-ar/mustalahat.md ar-8)
        'Richtig.': 'صحيح.', 'Nicht ganz.': 'ليس تمامًا.', 'ja': 'نعم', 'nein': 'لا', 'keine': 'لا يوجد',
        // detektiv
        'Definitionsbereich': 'المجال', 'Wertebereich': 'المدى', 'Nullstellen': 'أصفار الدالة', 'Monotonie': 'الاطّراد',
        'Symmetrie': 'التماثل', 'Periodisch?': 'دورية؟', 'Asymptoten': 'الخطوط المقاربة', 'aufdecken': 'إظهار', 'Alle aufdecken': 'إظهار الكل',
        'überall steigend': 'متزايدة في كل مكان', 'punktsymmetrisch zum Ursprung': 'متماثلة حول نقطة الأصل', 'abwechselnd steigend und fallend': 'متزايدة ومتناقصة بالتناوب',
        'Graph der gewählten Funktion': 'التمثيل البياني للدالة المختارة',
        // funktion (the vertical line test) and its curves
        'Kurve': 'منحنى', 'Parabel': 'قطع مكافئ', 'Liegende Spitze': 'رأس مدبّب مستلقٍ', 'Liegende Parabel': 'قطع مكافئ مستلقٍ', 'Wurzel': 'الجذر',
        'Hyperbel': 'قطع زائد', 'Betrag': 'القيمة المطلقة', 'keine Funktion': 'ليست دالة', 'Ist die Kurve der Graph einer Funktion?': 'هل المنحنى تمثيل بياني لدالة؟',
        'Kurve mit verschiebbarer senkrechter Gerade': 'منحنى مع مستقيم رأسي يمكن تحريكه',
        'Zieh den türkisen Punkt unten: Die senkrechte Gerade wandert mit. Wie oft trifft sie die Kurve?':
            'اسحب النقطة الفيروزية في الأسفل: يتحرّك المستقيم الرأسي معها. كم مرة يقطع المنحنى؟',
        // gerade, lage
        'Gerade durch zwei verschiebbare Punkte': 'مستقيم يمرّ بنقطتين يمكن تحريكهما', 'Zwei Geraden und ihre Lage zueinander': 'مستقيمان ووضع كلٍّ منهما بالنسبة إلى الآخر',
        'schneidend': 'متقاطعان', 'orthogonal': 'متعامدان', 'parallel': 'متوازيان', 'identisch': 'منطبقان',
        // regression (Messreihe = سلسلة قياسات, Bestimmtheitsmaß = معامل التحديد)
        'Messreihe': 'سلسلة القياسات', 'Kerze': 'الشمعة', 'Brenndauer in h': 'مدة الاحتراق بالساعات', 'Länge in cm': 'الطول بالسنتيمتر',
        'Bremsweg': 'مسافة الكبح', 'Tempo in km/h': 'السرعة بالكيلومتر في الساعة', 'Bremsweg in m': 'مسافة الكبح بالمتر', 'Abkühlen': 'التبريد',
        'Zeit in min': 'الزمن بالدقائق', 'ΔT in °C': 'ΔT بالدرجات المئوية', 'Weltbevölkerung': 'سكان العالم', 'Jahr': 'السنة', 'Mrd. Menschen': 'مليار إنسان',
        'Messpunkte und Regressionskurve': 'نقاط القياس ومنحنى الانحدار', 'Messpunkte lassen sich verschieben': 'يمكن تحريك نقاط القياس',
        'Für ein exponentielles Modell müssen die Werte positiv sein.': 'في النموذج الأسّي يجب أن تكون القيم موجبة.',
        // wurf (mathe9): the axes
        't in s': 't بالثواني', 'h in m': 'h بالمتر', 'Höhe beim senkrechten Wurf': 'الارتفاع في الرمي الرأسي',
        // helpers of the module (extremwert, GY 9)
        'Zaun an der Mauer': 'سياج بجانب الجدار', 'Rechteck mit Umfang 24 cm': 'مستطيل محيطه 24 سم', 'A in m²': 'A بالمتر المربع', 'A in cm²': 'A بالسنتيمتر المربع',
        // (end ar-8)

        // book ar-12 mathegy10-ar:
        // (end ar-12)

        // book ar-16 mathe11-ar:
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        ['$ und $', '$ و$'], [' (doppelt)', ' (مضاعف)'],
        // detektiv
        ['fallend für $x \\leq 0$, steigend für $x \\geq 0$', 'متناقصة عندما $x \\leq 0$، ومتزايدة عندما $x \\geq 0$'],
        ['achsensymmetrisch zur $y$-Achse', 'متماثلة حول محور $y$'],
        ['fallend auf $x < 0$ und fallend auf $x > 0$', 'متناقصة على $x < 0$ ومتناقصة على $x > 0$'],
        ['$ (senkrecht) und $', '$ (رأسي) و$'], ['$ (waagerecht)', '$ (أفقي)'],
        ['$ für $x \\to -\\infty$', '$ عندما $x \\to -\\infty$'], ['$ mit $k \\in', '$ حيث $k \\in'], ['ja, Periode $', 'نعم، الدورة $'],
        // funktion
        ['$ · Bei $x = ', '$ · عند $x = '],
        ['Jede senkrechte Gerade trifft die Kurve höchstens einmal: eine Funktion. ', 'كل مستقيم رأسي يقطع المنحنى مرة واحدة على الأكثر: إنها دالة. '],
        ['Entscheide mit den Knöpfen. Danach siehst du Definitions- und Wertebereich.', 'قرّر بالأزرار. بعد ذلك ترى المجال والمدى.'],
        ['Rechts von $x = -1$ trifft jede senkrechte Gerade die Kurve zweimal: Zu $x = 1$ gehören $y = 2$ und $y = -2$.',
            'على يمين $x = -1$ يقطع كل مستقيم رأسي المنحنى مرتين: يقابل $x = 1$ كلٌّ من $y = 2$ و$y = -2$.'],
        // gerade
        ['Beide Punkte liegen senkrecht übereinander. Die Gerade $x = ', 'النقطتان واقعتان رأسيًا إحداهما فوق الأخرى. المستقيم $x = '],
        ['$ ist <b>kein</b> Funktionsgraph.', '$ <b>ليس</b> تمثيلًا بيانيًا لدالة.'],
        ['Steigung $m', 'الميل $m'], ['Achsenabschnitt $n', 'المقطع الصادي $n'], ['$ (weißer Punkt)', '$ (النقطة البيضاء)'],
        [' · Nullstelle $x_0', ' · صفر الدالة $x_0'], [' · waagerechte Gerade', ' · مستقيم أفقي'],
        // lage
        ['Anstieg $m', 'الميل $m'],
        ['Gleicher Anstieg und gleicher Achsenabschnitt: <b>identisch</b>. Jeder Punkt ist gemeinsam.', 'الميل نفسه والمقطع الصادي نفسه: <b>منطبقان</b>. كل نقطة مشتركة.'],
        ['Gleicher Anstieg $m_1 = m_2$, verschiedene Achsenabschnitte: <b>parallel</b>. Es gibt keinen Schnittpunkt.',
            'الميل نفسه $m_1 = m_2$، ومقطعان صاديان مختلفان: <b>متوازيان</b>. لا توجد نقطة تقاطع.'],
        ['$: Die Geraden sind <b>orthogonal</b> (senkrecht zueinander).', '$: المستقيمان <b>متعامدان</b>.'],
        ['Verschiedene Anstiege: Die Geraden <b>schneiden</b> sich.', 'ميلان مختلفان: المستقيمان <b>يتقاطعان</b>.'],
        ['Gleichsetzen: $', 'المساواة: $'], ['$ ergibt $x = ', '$ تعطي $x = '], ['$, also ', '$، إذن '],
        [' · Schnittwinkel $', ' · زاوية التقاطع $'], ['parallel zur $x$-Achse', 'موازٍ لمحور $x$'],
        // regression
        ['Wann ist die Kerze abgebrannt?', 'متى تحترق الشمعة كلها؟'], ['Bremsweg bei 150 km/h?', 'مسافة الكبح عند 150 كم/سا؟'],
        ['Temperaturunterschied nach 45 min?', 'فرق درجة الحرارة بعد 45 دقيقة؟'], ['Prognose für 2050?', 'التنبّؤ لعام 2050؟'],
        ['Regressionsfunktion: $', 'دالة الانحدار: $'], [' &nbsp;mit $x$ = Jahre seit 1950', ' &nbsp;حيث $x$ = عدد السنوات منذ 1950'],
        ['Bestimmtheitsmaß $R^2', 'معامل التحديد $R^2'], ['(passt sehr gut)', '(مناسب جدًا)'], ['(passt gut)', '(مناسب)'],
        ['(passt mäßig)', '(مناسب إلى حدّ ما)'], [' Das Modell sagt: $f(', ' يقول النموذج: $f('],
        // wurf (mathe9)
        ['Abwurfhöhe $h_0$', 'ارتفاع الرمي $h_0$'], ['Abwurfgeschwindigkeit $v_0$', 'سرعة الرمي $v_0$'],
        // helpers of the module (parabelschar, GY 9/10)
        ['zwei Nullstellen ', 'صفران '], ['eine (doppelte) Nullstelle ', 'صفر واحد (مضاعف) '], ['eine doppelte Nullstelle ', 'صفر مضاعف '],
        ['keine Nullstelle', 'لا يوجد صفر'], ['Diskriminante: $', 'المميّز: $'], ['$ hat $D = 1 - a$.', '$ مميّزها $D = 1 - a$.'],
        ['Ausklammern: $', 'إخراج العامل المشترك: $'], ['$. Die Scheitel $S', '$. الرؤوس $S'],
        ['$ liegen alle auf der Parabel $y = -x^2$ (gestrichelt).', '$ تقع كلها على القطع المكافئ $y = -x^2$ (المتقطّع).'],
        ['keine Parabel, sondern die Gerade ', 'ليس قطعًا مكافئًا، بل المستقيم '], ['nach unten geöffnet mit dem Scheitel ', 'مفتوح إلى الأسفل ورأسه '],
        ['$ hat nur für $k > 0$ Lösungen. Der Fall $k = 0$ muss extra betrachtet werden, weil dann das $x^2$ verschwindet.',
            '$ لها حلول فقط عندما $k > 0$. والحالة $k = 0$ يجب أن تُدرَس وحدها، لأن $x^2$ يختفي عندئذٍ.'],
        // (end ar-8)

        // book ar-12 mathegy10-ar:
        // (end ar-12)

        // book ar-16 mathe11-ar:
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // funktion: "Bei $x = 1$ trifft die Senkrechte die Kurve <b>genau einmal</b>"
        [/ trifft die Senkrechte die Kurve <b>(gar nicht|genau einmal|(\d+)-mal)<\/b>/g, (m, k, n) => ' يقطع المستقيمُ الرأسي المنحنى <b>' +
            (n ? (+n === 2 ? 'مرتين' : n + (+n <= 10 ? ' مرات' : ' مرة')) : k === 'gar nicht' ? 'ولا مرة' : 'مرة واحدة بالضبط') + '</b>'],
        // a whole sentence that starts with "Zu" (before the header rule «Zu …» of js/buch-ar.js)
        [/Zu \$x = 2\$ gehören \$y = 2\$ und \$y = -2\$\. Eine Funktion ordnet jedem \$x\$ aber genau ein \$y\$ zu\./g,
            'يقابل $x = 2$ كلٌّ من $y = 2$ و$y = -2$. لكن الدالة تقابل كل $x$ بقيمة $y$ واحدة بالضبط.'],
        // wurf (mathe9): the slider values and the result with the units out of TeX
        [/^([-−]?\d+(?:,\d+)?) m$/, '$1 م'], [/^([-−]?\d+(?:,\d+)?) m\/s$/, '$1 م/ث'],
        [/Höchster Punkt nach \$t_S = \\tfrac\{v_0\}\{g\} \\approx ([^$]*?)\\,\\text\{s\}\$ in \$([^$]*?)\\,\\text\{m\}\$ Höhe\. Aufprall nach \$([^$]*?)\\,\\text\{s\}\$\./g,
            (m, a, b, c) => 'أعلى نقطة بعد $t_S = \\tfrac{v_0}{g} \\approx ' + a + '$ ثانية على ارتفاع $' + b + '$ م. الارتطام بالأرض بعد $' + c + '$ ثانية.'],
        // (end ar-8)

        // book ar-12 mathegy10-ar:
        // (end ar-12)

        // book ar-16 mathe11-ar:
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
