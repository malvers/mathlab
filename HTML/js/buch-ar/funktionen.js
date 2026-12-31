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
        // shared with ar-8: Funktion = الدالة, Nullstelle = صفر الدالة, Parabel = قطع مكافئ, Scheitel = الرأس, Periode = الدورة;
        // new: Umkehrfunktion = الدالة العكسية, Grundfunktion = الدالة الأساسية, Bogenmaß = القياس الدائري, Amplitude = السعة,
        // Mittellinie = خط الوسط, Polstelle = القطب, Vorzeichenwechsel = تغيّر الإشارة, Vielfachheit = رتبة التكرار,
        // Halbwertszeit = عمر النصف, Parameter = المعلَمة (tools/buch-ar/mustalahat.md, unified)
        // cover (lb4-4), einheitskreis, sinus (lb1-2)
        'Graphen der Grundfunktionen': 'التمثيلات البيانية للدوال الأساسية',
        'Abspielen': 'تشغيل', 'Anhalten': 'إيقاف', 'Winkel $\\alpha$': 'الزاوية $\\alpha$', 'Einheitskreis und Sinuskurve': 'دائرة الوحدة ومنحنى الجيب',
        'Amplitude $a$': 'السعة $a$', 'Faktor $b$ (Periode $\\tfrac{2\\pi}{b}$)': 'العامل $b$ (الدورة $\\tfrac{2\\pi}{b}$)',
        'Verschiebung $c$ nach rechts': 'الانسحاب $c$ إلى اليمين', 'Verschiebung $d$ nach oben': 'الانسحاب $d$ إلى الأعلى',
        'Sinusfunktion mit Parametern': 'دالة الجيب مع المعلَمات',
        // tageslaenge (lb1-2): the months (the date of the slider is a rule)
        'Tag des Jahres': 'يوم السنة', 't in Tagen': 't بالأيام', 'Stunden': 'الساعات', 'Tageslänge in Dresden': 'طول النهار في دريسدن',
        'Jan': 'يناير', 'Feb': 'فبراير', 'Mär': 'مارس', 'Apr': 'أبريل', 'Mai': 'مايو', 'Jun': 'يونيو', 'Jul': 'يوليو', 'Aug': 'أغسطس',
        'Sep': 'سبتمبر', 'Okt': 'أكتوبر', 'Nov': 'نوفمبر', 'Dez': 'ديسمبر',
        // umkehr, expgleichung (lb4-1)
        'Funktion und Umkehrfunktion, gespiegelt an y = x': 'الدالة والدالة العكسية، بالانعكاس في المستقيم y = x',
        'Basis $a$': 'الأساس $a$', 'rechte Seite $b$': 'الطرف الأيمن $b$', 'Lösen': 'حُلّ',
        'Die Basis muss positiv und von 1 verschieden sein.': 'يجب أن يكون الأساس موجبًا ومختلفًا عن 1.',
        // parameter (GY 9/10)
        'Grundfunktion': 'الدالة الأساسية', 'Grundfunktion und veränderte Funktion': 'الدالة الأساسية والدالة المعدَّلة',
        'Das ist die Grundfunktion selbst.': 'هذه هي الدالة الأساسية نفسها.',
        // graphquiz (lb4-4)
        'Graph, zu dem der Term gesucht ist': 'التمثيل البياني الذي يُطلب مقداره الجبري', 'Nächster Graph': 'التمثيل البياني التالي',
        // parabel (GY 9): Streckfaktor = معامل التمدّد (ar-9)
        'Streckfaktor $a$': 'معامل التمدّد $a$', 'Verschiebung nach rechts $d$': 'الانسحاب إلى اليمين $d$', 'Verschiebung nach oben $e$': 'الانسحاب إلى الأعلى $e$',
        'Parabel mit verschiebbarem Scheitelpunkt': 'قطع مكافئ برأس يمكن تحريكه',
        'Für $a = 0$ ist der Graph keine Parabel, sondern eine Gerade.': 'عندما $a = 0$ لا يكون التمثيل البياني قطعًا مكافئًا، بل مستقيمًا.',
        // parabelschar (GY 9/10)
        'Funktionenschar': 'عائلة دوال', 'Parameter': 'المعلَمة', 'Schar von Parabeln mit einem hervorgehobenen Mitglied': 'عائلة من القطوع المكافئة مع عضو مميَّز',
        // ganzrational (GY 11)
        'Vielfachheit': 'رتبة التكرار', 'Vielfachheit kleiner': 'رتبة تكرار أصغر', 'Vielfachheit größer': 'رتبة تكرار أكبر', 'Faktor $a$': 'العامل $a$',
        'Zieh die Nullstellen auf der $x$-Achse. Vielfachheit 0 nimmt den Linearfaktor heraus.':
            'اسحب أصفار الدالة على محور $x$. رتبة التكرار 0 تحذف العامل الخطي.',
        'Ganzrationale Funktion mit verschiebbaren Nullstellen': 'دالة كثيرة حدود بأصفار يمكن تحريكها',
        // potenzfunktion (GY 9): the rows of its table (Definitionsbereich … Monotonie are ar-8 words)
        'Exponent': 'الأُس', 'Verwandte zeigen': 'إظهار الدوال القريبة', 'Graph einer Potenzfunktion': 'التمثيل البياني لدالة قوة',
        'Nullstelle': 'صفر الدالة', 'Polstelle': 'القطب', 'Gemeinsame Punkte': 'النقاط المشتركة',
        'keine, $f$ ist nur für $x \\geq 0$ definiert': 'لا يوجد، فالدالة $f$ معرّفة فقط عندما $x \\geq 0$',
        'achsensymmetrisch zur $y$-Achse, denn $f(-x) = f(x)$': 'متماثلة حول محور $y$، لأن $f(-x) = f(x)$',
        'punktsymmetrisch zum Ursprung, denn $f(-x) = -f(x)$': 'متماثلة حول نقطة الأصل، لأن $f(-x) = -f(x)$',
        'steigt für $x \\geq 0$': 'متزايدة عندما $x \\geq 0$', 'steigt überall': 'متزايدة في كل مكان',
        'fällt für $x < 0$, steigt für $x > 0$': 'متناقصة عندما $x < 0$، ومتزايدة عندما $x > 0$',
        'steigt für $x < 0$, fällt für $x > 0$': 'متزايدة عندما $x < 0$، ومتناقصة عندما $x > 0$',
        'fällt für $x < 0$ und fällt für $x > 0$': 'متناقصة عندما $x < 0$ ومتناقصة عندما $x > 0$',
        '$x = 0$, ohne Vorzeichenwechsel': 'عند $x = 0$، دون تغيّر الإشارة', '$x = 0$, mit Vorzeichenwechsel': 'عند $x = 0$، مع تغيّر الإشارة',
        'senkrecht $x = 0$, waagerecht $y = 0$': 'رأسي $x = 0$، أفقي $y = 0$',
        // extremwert (GY 9): the units leave the formulas
        'Aufgabe': 'التمرين', 'Seite $x$': 'الضلع $x$', 'Flächeninhalt in Abhängigkeit von x': 'المساحة بدلالة x', 'MAUER': 'الجدار',
        'x in m': 'x (م)', 'x in cm': 'x (سم)',
        'Zielgröße $A = x \\cdot (40 - 2x)$, Nebenbedingung: Zaunlänge $x + (40 - 2x) + x = 40$.':
            'الكمية المستهدفة $A = x \\cdot (40 - 2x)$، والشرط الإضافي: طول السياج $x + (40 - 2x) + x = 40$.',
        'Maximum: $x = 10\\,\\text{m}$, Breite $20\\,\\text{m}$, $A = 200\\,\\text{m}^2$.': 'القيمة العظمى: $x = 10$ م، والعرض $20$ م، و$A = 200$ م².',
        'Such die größte Fläche. Sie liegt am Scheitel der Parabel.': 'ابحث عن أكبر مساحة. إنها عند رأس القطع المكافئ.',
        'Zielgröße $A = x \\cdot y$, Nebenbedingung $2x + 2y = 24$, also $y = 12 - x$.': 'الكمية المستهدفة $A = x \\cdot y$، والشرط الإضافي $2x + 2y = 24$، إذن $y = 12 - x$.',
        'Maximum: das Quadrat mit $6\\,\\text{cm}$ Seitenlänge, $A = 36\\,\\text{cm}^2$.': 'القيمة العظمى: المربع الذي طول ضلعه $6$ سم، و$A = 36$ سم².',
        'Welches Rechteck mit Umfang $24\\,\\text{cm}$ hat die größte Fläche?': 'أي مستطيل محيطه $24$ سم له أكبر مساحة؟',
        // wachstum (lb1-1): presets, sliders, the coloured labels of "Eigene Werte" (Jahre = السنوات as elsewhere)
        'Sparen': 'الادّخار', 'Kernzerfall': 'الاضمحلال النووي', 'Eigene Werte': 'قيمك الخاصة', 'Lineares und exponentielles Wachstum': 'النمو الخطي والنمو الأسّي',
        'Startwert $a$': 'القيمة الابتدائية $a$', 'linear: Änderung $m$ pro Schritt': 'خطي: التغيّر $m$ في كل خطوة', 'exponentiell: Faktor $q$': 'أسّي: العامل $q$',
        'Zeitraum': 'المدة الزمنية', 'linear:': 'خطي:', 'exponentiell:': 'أسّي:', 'Jahre': 'السنوات', 'Tage': 'الأيام', 'Schritte': 'الخطوات',
        'Verdopplungszeit': 'زمن التضاعف', 'Halbwertszeit': 'عمر النصف',
        // (end ar-12)

        // book ar-16 mathe11-ar:
        // titelbild (the cover of BGY 11)
        'Titelbild: Parabel, Sinuskurve, Exponentialfunktion und Gerade': 'صورة الغلاف: قطع مكافئ، ومنحنى جيبي، ودالة أسّية، ومستقيم',
        // anscombe (lb3-5): Datensatz = مجموعة البيانات, Regressionsgerade = مستقيم الانحدار (as the GY books)
        'Datensatz': 'مجموعة البيانات', 'Datensatz I': 'مجموعة البيانات I', 'Datensatz II': 'مجموعة البيانات II',
        'Datensatz III': 'مجموعة البيانات III', 'Datensatz IV': 'مجموعة البيانات IV', 'Anscombe-Quartett': 'رباعية أنسكومب',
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
        // einheitskreis, sinus (lb1-2): «،» between the parts (a "·" after a digit reads like ٠)
        ['$ im Bogenmaß · ', '$ بالقياس الدائري، '], ['Amplitude $|a| = ', 'السعة $|a| = '], [' · Periode $p = ', '، الدورة $p = '],
        ['$ · Mittellinie $y = ', '$، خط الوسط $y = '], ['$ · Wertebereich $', '$، المدى $'],
        // umkehr (lb4-1): the point and its mirror image (the point rule of js/buch-ar.js writes P(1,5; 2,25))
        [' · Der Punkt $P(', '، والنقطة $P('], [')$ auf $f$ wird zum Punkt $P\'(', ')$ على $f$ تصبح النقطة $P\'('], [')$ auf $f^{-1}$.', ')$ على $f^{-1}$.'],
        // expgleichung (lb4-2)
        ['Probe: $', 'التحقق: $'],
        // parabel, parabelschar, extremwert (GY 9/10)
        ['eine (doppelte) Nullstelle: $x = ', 'صفر واحد (مضاعف): $x = '], ['Nullstellen: $', 'أصفار الدالة: $'],
        ['Scheitelpunktform: $', 'صيغة الرأس: $'], ['$ · Scheitel $S(', '$، الرأس $S('], ['Normalform: $', 'الصيغة العامة: $'],
        ['$ für $', '$ عندما $'], [' · Scheitel $(', '، الرأس $('],
        ['Rechteckiges Gehege an einer Mauer mit 40 m Zaun', 'حظيرة مستطيلة بجانب جدار بسياج طوله 40 م'],
        ['Rechteck mit festem Umfang 24 cm', 'مستطيل محيطه ثابت 24 سم'],
        // parameter (GY 9/10): the slider labels (the sentence "Der Graph ist …" is a rule)
        [': strecken in $y$-Richtung', ': التمديد في اتجاه $y$'], [': verschieben in $y$-Richtung', ': الانسحاب في اتجاه $y$'],
        [': stauchen in $x$-Richtung', ': الضغط في اتجاه $x$'], [': verschieben in $x$-Richtung', ': الانسحاب في اتجاه $x$'],
        ['mit $c = 0$ ist $g(x) = f(0)$ konstant', 'عندما $c = 0$ تكون $g(x) = f(0)$ ثابتة'],
        // ganzrational (GY 11)
        ['kein Vorzeichenwechsel, der Graph <b>berührt</b> die $x$-Achse', 'لا تغيّر في الإشارة، التمثيل البياني <b>يمسّ</b> محور $x$'],
        ['Vorzeichenwechsel, der Graph schneidet die $x$-Achse <b>flach</b> (Sattelpunkt)', 'تغيّر في الإشارة، التمثيل البياني يقطع محور $x$ <b>بانبساط</b> (نقطة سرجية)'],
        ['Vorzeichenwechsel, der Graph <b>schneidet</b> die $x$-Achse', 'تغيّر في الإشارة، التمثيل البياني <b>يقطع</b> محور $x$'],
        ['$ · Grad $', '$، الدرجة $'], ['Für $x \\to +\\infty$ geht $f(x) \\to ', 'عندما $x \\to +\\infty$ يكون $f(x) \\to '],
        ['$, für $x \\to -\\infty$ geht $f(x) \\to ', '$، وعندما $x \\to -\\infty$ يكون $f(x) \\to '],
        ['Es entscheidet nur der Summand mit der höchsten Potenz: $', 'الحاسم هو حدّ الجمع ذو القوة الأعلى وحده: $'],
        // wachstum (lb1-1): the two models and the sentences under the plot (the time units and the signed percentage are rules)
        ['einfache Zinsen (30 € pro Jahr)', 'فائدة بسيطة (30 يورو في السنة)'], ['Zinseszins (3 % pro Jahr)', 'فائدة مركّبة (3٪ في السنة)'],
        ['linear: jeden Tag 6,25 Prozentpunkte weniger', 'خطي: كل يوم أقل بـ6,25 نقطة مئوية'], ['Jod-131: Halbwertszeit 8 Tage', 'اليود-131: عمر النصف 8 أيام'],
        ['$ — in jedem Schritt wird mit <b>demselben Faktor</b> multipliziert', '$ — في كل خطوة نضرب في <b>العامل نفسه</b>'],
        ['$ — in jedem Schritt ', '$ — في كل خطوة '], ['geht <b>gleich viel</b> weg', 'يُطرح <b>المقدار نفسه</b>'],
        ['kommt <b>gleich viel</b> hinzu.', 'يُضاف <b>المقدار نفسه</b>.'],
        [', das sind ', '، أي '], [' % pro Schritt. ', '٪ في كل خطوة. '], ['Verdopplungszeit: $', 'زمن التضاعف: $'], ['Halbwertszeit: $', 'عمر النصف: $'],
        // (end ar-12)

        // book ar-16 mathe11-ar:
        // anscombe: the line under the plot ("… · $R^2 = …$": the dot between the two formulas becomes «،» - beside a digit it reads like ٠)
        ['Regressionsgerade: $', 'مستقيم الانحدار: $'], ['$ · $R^2 = ', '$، $R^2 = '],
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
        // tageslaenge (lb1-2): the date of the slider ("21. Jun" → «21 يونيو») and the sentence under the plot with the Arabic counting forms
        [/^(\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)$/, (m, d, mo) => d + ' ' + ({ Jan: 'يناير', Feb: 'فبراير', 'Mär': 'مارس', Apr: 'أبريل',
            Mai: 'مايو', Jun: 'يونيو', Jul: 'يوليو', Aug: 'أغسطس', Sep: 'سبتمبر', Okt: 'أكتوبر', Nov: 'نوفمبر', Dez: 'ديسمبر' })[mo]],
        [/\$ · am (\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez): <b>(\d+) h (\d+) min<\/b> Tageslicht/g, (m, d, mo, h, mi) => '$، في ' + d + ' ' +
            ({ Jan: 'يناير', Feb: 'فبراير', 'Mär': 'مارس', Apr: 'أبريل', Mai: 'مايو', Jun: 'يونيو', Jul: 'يوليو', Aug: 'أغسطس', Sep: 'سبتمبر', Okt: 'أكتوبر',
                Nov: 'نوفمبر', Dez: 'ديسمبر' })[mo] + ': <b>' +
            (+h === 1 ? 'ساعة واحدة' : +h === 2 ? 'ساعتان' : +h >= 3 && +h <= 10 ? h + ' ساعات' : h + ' ساعة') + ' و' +
            (+mi === 1 ? 'دقيقة واحدة' : +mi === 2 ? 'دقيقتان' : +mi >= 3 && +mi <= 10 ? mi + ' دقائق' : mi + ' دقيقة') + '</b> من ضوء النهار'],
        // expgleichung (lb4-2): "Keine Lösung: $2^x$ ist immer positiv, kann also nie $-3$ werden."
        [/Keine Lösung: \$([^$]*)\^x\$ ist immer positiv, kann also nie \$([^$]*)\$ werden\./g,
            (m, a, b) => 'لا يوجد حل: $' + a + '^x$ موجبة دائمًا، فلا يمكن أن تساوي $' + b + '$ أبدًا.'],
        // parameter (GY 9/10): "Der Graph ist A, B." → «التمثيل البياني A، وB.»; the pieces of the list
        // (not the os8 sentence "Der Graph ist eine Gerade durch den Ursprung …" - os8.js has it whole, OS 8 loads both)
        [/Der Graph ist (?!eine Gerade durch den Ursprung)([^<]*)\.(?=<\/p>)/g, (m, t) => 'التمثيل البياني ' + t.replace(/, (?=gespiegelt|in \$|um \$|mit \$c)/g, '، و') + '.'],
        [/gespiegelt an der \$([xy])\$-Achse und mit \$([^$]+)\$ (gestreckt|gestaucht)/g,
            (m, ax, f, w) => 'منعكس في محور $' + ax + '$ و' + (w === 'gestreckt' ? 'ممدَّد' : 'مضغوط') + ' بالعامل $' + f + '$'],
        [/gespiegelt an der \$([xy])\$-Achse, in \$x\$-Richtung mit Faktor (\$[^$]+\$)/g,
            (m, ax, f) => 'منعكس في محور $' + ax + '$، ومتغيّر في اتجاه $x$ بالعامل ' + f],
        [/gespiegelt an der \$([xy])\$-Achse/g, (m, ax) => 'منعكس في محور $' + ax + '$'],
        [/in \$([xy])\$-Richtung mit Faktor (\$[^$]+\$) (gestreckt|gestaucht)/g,
            (m, ax, f, w) => (w === 'gestreckt' ? 'ممدَّد' : 'مضغوط') + ' في اتجاه $' + ax + '$ بالعامل ' + f],
        [/um \$([^$]+)\$ nach (links|rechts|oben|unten) verschoben/g,
            (m, c, d) => 'منسحب بمقدار $' + c + '$ إلى ' + { links: 'اليسار', rechts: 'اليمين', oben: 'الأعلى', unten: 'الأسفل' }[d]],
        // parabel (GY 9): no zeros
        [/keine Nullstellen: Der Scheitel liegt (über|unter) der \$x\$-Achse und die Parabel ist nach (oben|unten) geöffnet\./g,
            (m, l, o) => 'لا توجد أصفار: الرأس ' + (l === 'über' ? 'فوق' : 'تحت') + ' محور $x$، والقطع المكافئ مفتوح إلى ' + (o === 'oben' ? 'الأعلى' : 'الأسفل') + '.'],
        // ganzrational (GY 11): "$x = 1$: doppelt → …" → «$x = 1$: رتبة التكرار 2 ← …» (the arrow points on in a right-to-left line)
        [/\$: (einfach|doppelt|dreifach|vierfach|fünffach|sechsfach|siebenfach|achtfach|neunfach) → /g,
            (m, w) => '$: رتبة التكرار ' + (['einfach', 'doppelt', 'dreifach', 'vierfach', 'fünffach', 'sechsfach', 'siebenfach', 'achtfach', 'neunfach'].indexOf(w) + 1) + ' ← '],
        // extremwert (GY 9): "Jetzt: A(6) = 6 · 28 = 168 m²" and the slider value "3 cm" with the units out of TeX ("6 m" is an ar-8 rule)
        [/Jetzt: \$(A\([^$]*?)\\,\\text\{(c?m)\}\^2\$/g, (m, t, u) => 'الآن: $' + t + '$ ' + (u === 'cm' ? 'سم²' : 'م²')],
        [/^(\d+(?:,\d+)?) cm$/, '$1 سم'],
        // wachstum (lb1-1): the time unit after a number with the Arabic counting forms (slider "40 Jahre", "Nach $16$ Tagen …",
        // "Halbwertszeit: $8$ Tage.") and the signed percentage ", das sind −8,3 % pro Schritt." as TeX (a raw "−8,3" jumps round)
        [/^(\d+) (Jahre|Tage|Schritte)$/, (m, n, u) => {
            const f = { Jahre: ['سنة واحدة', 'سنتان', 'سنوات', 'سنة'], Tage: ['يوم واحد', 'يومان', 'أيام', 'يومًا'], Schritte: ['خطوة واحدة', 'خطوتان', 'خطوات', 'خطوة'] }[u];
            return +n === 1 ? f[0] : +n === 2 ? f[1] : n + ' ' + (+n >= 3 && +n <= 10 ? f[2] : f[3]);
        }],
        [/\. Nach (\$[^$]*\$) (Jahre|Tage|Schritte)n wäre alles verbraucht\./g, (m, x, u) => {
            const n = parseFloat(x.replace(/[^\d,]/g, '').replace(',', '.'));
            const f = { Jahre: ['سنوات', 'سنة'], Tage: ['أيام', 'يومًا'], Schritte: ['خطوات', 'خطوة'] }[u];
            return '. بعد ' + x + ' ' + (n >= 3 && n <= 10 && n === Math.round(n) ? f[0] : f[1]) + ' ينفد كل شيء.';
        }],
        [/(: \$([^$]*)\$ )(Jahre|Tage|Schritte)\./g, (m, a, x, u) => {
            const n = parseFloat(x.replace(/[^\d,]/g, '').replace(',', '.'));
            const f = { Jahre: ['سنوات', 'سنة'], Tage: ['أيام', 'يومًا'], Schritte: ['خطوات', 'خطوة'] }[u];
            return a + (n >= 3 && n <= 10 && n === Math.round(n) ? f[0] : f[1]) + '.';
        }],
        [/, das sind ([+−])(\d+(?:,\d+)?) % pro Schritt\. /g, (m, s, p) => '، أي $' + (s === '−' ? '-' : '+') + p.replace(',', '{,}') + '\\,\\%$ في كل خطوة. '],
        // (end ar-12)

        // book ar-16 mathe11-ar:
        // parameter: for c < 0, |c| ≠ 1 in f(c·x) the widget writes "gespiegelt an der $y$-Achse, in $x$-Richtung mit Faktor $\tfrac{1}{3}$" -
        // the list rule of ar-12 has already turned its comma into «، و», so the rest is translated here (the words of ar-12)
        [/in \$([xy])\$-Richtung mit Faktor (\$[^$]+\$)(?! (?:gestreckt|gestaucht))/g, (m, ax, f) => 'متغيّر في اتجاه $' + ax + '$ بالعامل ' + f],
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // ganzrational (FOS 12 lb2-3): the summary line "$f(x) = …$ · Grad $4$ · $f(0) = -3$" - next to Arabic-Indic digits the
        // middle dot reads like a zero, so both separators become «،» (before the ar-13 phrase '$ · Grad $'); the arrow of the
        // list points in the reading direction of a right-to-left line (ar-13 writes «رتبة التكرار 2 ← …» already, this is the safety net)
        [/\$ · Grad \$(\d+)\$ · \$f\(0\) = /g, (m, n) => '$، الدرجة $' + n + '$، $f(0) = '],
        [/(رتبة التكرار \d+) → /g, '$1 ← '],
        // (end ar-20)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
