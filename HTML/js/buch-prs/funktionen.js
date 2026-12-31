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
        // shared with prs-8: Funktion = تابع, Nullstelle = صفر تابع, Parabel = پارابول, Scheitel = رأس, Periode = دوره (detektiv);
        // new: Umkehrfunktion = تابع معکوس, Grundfunktion = تابع اساسی, Bogenmaß = رادیان, Amplitude = دامنه, Mittellinie = خط وسط,
        // Polstelle = قطب, Vorzeichenwechsel = تغییر علامه, Vielfachheit = مرتبهٔ تکرار, Halbwertszeit = نیمه‌عمر (estelahat.md prs-12)
        // cover (lb4-4), einheitskreis, sinus (lb1-2)
        'Graphen der Grundfunktionen': 'گراف‌های توابع اساسی',
        'Abspielen': 'پخش', 'Anhalten': 'توقف', 'Winkel $\\alpha$': 'زاویهٔ $\\alpha$', 'Einheitskreis und Sinuskurve': 'دایرهٔ واحد و منحنی ساین',
        'Amplitude $a$': 'دامنه $a$', 'Faktor $b$ (Periode $\\tfrac{2\\pi}{b}$)': 'ضریب $b$، دوره $\\tfrac{2\\pi}{b}$',
        'Verschiebung $c$ nach rechts': 'انتقال $c$ به طرف راست', 'Verschiebung $d$ nach oben': 'انتقال $d$ به طرف بالا',
        'Sinusfunktion mit Parametern': 'تابع ساین با پارامترها',
        // tageslaenge (lb1-2): the months (the date of the slider is a rule)
        'Tag des Jahres': 'روز سال', 't in Tagen': 't به روز', 'Stunden': 'ساعت', 'Tageslänge in Dresden': 'طول روز در درسدن',
        'Jan': 'جنوری', 'Feb': 'فبروری', 'Mär': 'مارچ', 'Apr': 'اپریل', 'Mai': 'می', 'Jun': 'جون', 'Jul': 'جولای', 'Aug': 'اگست',
        'Sep': 'سپتمبر', 'Okt': 'اکتوبر', 'Nov': 'نومبر', 'Dez': 'دسمبر',
        // umkehr, expgleichung (lb4-1)
        'Funktion und Umkehrfunktion, gespiegelt an y = x': 'تابع و تابع معکوس آن، منعکس‌شده نسبت به y = x',
        'Basis $a$': 'قاعدهٔ $a$', 'rechte Seite $b$': 'طرف راست $b$', 'Lösen': 'حل کردن',
        'Die Basis muss positiv und von 1 verschieden sein.': 'قاعده باید مثبت و مخالف 1 باشد.',
        // parameter (GY 9/10)
        'Grundfunktion': 'تابع اساسی', 'Grundfunktion und veränderte Funktion': 'تابع اساسی و تابع تغییر یافته',
        'Das ist die Grundfunktion selbst.': 'این خود تابع اساسی است.',
        // graphquiz (lb4-4)
        'Graph, zu dem der Term gesucht ist': 'گرافی که افادهٔ آن خواسته شده است', 'Nächster Graph': 'گراف بعدی',
        // parabel (GY 9)
        'Streckfaktor $a$': 'ضریب کشش $a$', 'Verschiebung nach rechts $d$': 'انتقال به طرف راست $d$', 'Verschiebung nach oben $e$': 'انتقال به طرف بالا $e$',
        'Parabel mit verschiebbarem Scheitelpunkt': 'پارابول با رأس قابل حرکت',
        'Für $a = 0$ ist der Graph keine Parabel, sondern eine Gerade.': 'برای $a = 0$ گراف پارابول نیست، بلکه یک خط مستقیم است.',
        // parabelschar (GY 9/10)
        'Funktionenschar': 'خانوادهٔ توابع', 'Parameter': 'پارامتر', 'Schar von Parabeln mit einem hervorgehobenen Mitglied': 'خانوادهٔ پارابول‌ها با یک عضو برجسته',
        // ganzrational (GY 11)
        'Vielfachheit': 'مرتبهٔ تکرار', 'Vielfachheit kleiner': 'مرتبهٔ تکرار کمتر', 'Vielfachheit größer': 'مرتبهٔ تکرار بیشتر', 'Faktor $a$': 'جزء ضربی $a$',
        'Zieh die Nullstellen auf der $x$-Achse. Vielfachheit 0 nimmt den Linearfaktor heraus.':
            'صفرهای تابع را روی محور $x$ بکشید. مرتبهٔ تکرار 0 جزء ضربی خطی را حذف می‌کند.',
        'Ganzrationale Funktion mit verschiebbaren Nullstellen': 'تابع کثیرالحدود با صفرهای قابل حرکت',
        // potenzfunktion (GY 9): the rows of its table (Definitionsbereich … Monotonie are prs-8 words)
        'Exponent': 'طاقت‌نما', 'Verwandte zeigen': 'نشان دادن توابع هم‌خانواده', 'Graph einer Potenzfunktion': 'گراف یک تابع طاقتی',
        'Nullstelle': 'صفر تابع', 'Polstelle': 'قطب', 'Gemeinsame Punkte': 'نقاط مشترک',
        'keine, $f$ ist nur für $x \\geq 0$ definiert': 'ندارد، $f$ فقط برای $x \\geq 0$ تعریف شده است',
        'achsensymmetrisch zur $y$-Achse, denn $f(-x) = f(x)$': 'متناظر محوری نسبت به محور $y$، زیرا $f(-x) = f(x)$',
        'punktsymmetrisch zum Ursprung, denn $f(-x) = -f(x)$': 'متناظر مرکزی نسبت به مبدأ، زیرا $f(-x) = -f(x)$',
        'steigt für $x \\geq 0$': 'برای $x \\geq 0$ صعودی', 'steigt überall': 'در همه جا صعودی',
        'fällt für $x < 0$, steigt für $x > 0$': 'برای $x < 0$ نزولی، برای $x > 0$ صعودی',
        'steigt für $x < 0$, fällt für $x > 0$': 'برای $x < 0$ صعودی، برای $x > 0$ نزولی',
        'fällt für $x < 0$ und fällt für $x > 0$': 'برای $x < 0$ نزولی و برای $x > 0$ نزولی',
        '$x = 0$, ohne Vorzeichenwechsel': '$x = 0$، بدون تغییر علامه', '$x = 0$, mit Vorzeichenwechsel': '$x = 0$، با تغییر علامه',
        'senkrecht $x = 0$, waagerecht $y = 0$': 'قایم $x = 0$، افقی $y = 0$',
        // extremwert (GY 9): the units leave the formulas
        'Aufgabe': 'سؤال', 'Seite $x$': 'ضلع $x$', 'Flächeninhalt in Abhängigkeit von x': 'مساحت به حیث تابعی از x', 'MAUER': 'دیوار',
        'x in m': 'x به متر', 'x in cm': 'x به سانتی‌متر',
        'Zielgröße $A = x \\cdot (40 - 2x)$, Nebenbedingung: Zaunlänge $x + (40 - 2x) + x = 40$.':
            'کمیت هدف $A = x \\cdot (40 - 2x)$، شرط فرعی: طول کتاره $x + (40 - 2x) + x = 40$.',
        'Maximum: $x = 10\\,\\text{m}$, Breite $20\\,\\text{m}$, $A = 200\\,\\text{m}^2$.': 'حد اعظمی: $x = 10$ متر، عرض $20$ متر، $A = 200$ متر مربع.',
        'Such die größte Fläche. Sie liegt am Scheitel der Parabel.': 'بزرگترین مساحت را دریابید. آن در رأس پارابول قرار دارد.',
        'Zielgröße $A = x \\cdot y$, Nebenbedingung $2x + 2y = 24$, also $y = 12 - x$.': 'کمیت هدف $A = x \\cdot y$، شرط فرعی $2x + 2y = 24$، پس $y = 12 - x$.',
        'Maximum: das Quadrat mit $6\\,\\text{cm}$ Seitenlänge, $A = 36\\,\\text{cm}^2$.': 'حد اعظمی: مربع با طول ضلع $6$ سانتی‌متر، $A = 36$ سانتی‌متر مربع.',
        'Welches Rechteck mit Umfang $24\\,\\text{cm}$ hat die größte Fläche?': 'کدام مستطیل با محیط $24$ سانتی‌متر بزرگترین مساحت را دارد؟',
        // wachstum (lb1-1): presets, sliders, the coloured labels of "Eigene Werte"
        'Sparen': 'پس‌انداز', 'Kernzerfall': 'تجزیهٔ هسته‌ای', 'Eigene Werte': 'قیمت‌های خودتان', 'Lineares und exponentielles Wachstum': 'رشد خطی و نمایی',
        'Startwert $a$': 'قیمت آغازین $a$', 'linear: Änderung $m$ pro Schritt': 'خطی: تغییر $m$ در هر گام', 'exponentiell: Faktor $q$': 'نمایی: ضریب $q$',
        'Zeitraum': 'مدت زمان', 'linear:': 'خطی:', 'exponentiell:': 'نمایی:', 'Jahre': 'سال‌ها', 'Tage': 'روز', 'Schritte': 'گام‌ها',
        'Verdopplungszeit': 'زمان دو برابر شدن', 'Halbwertszeit': 'نیمه‌عمر',
        // (end prs-12)

        // book prs-16 mathe11-prs:
        // titelbild (the cover of BGY 11)
        'Titelbild: Parabel, Sinuskurve, Exponentialfunktion und Gerade': 'تصویر جلد: پارابول، منحنی ساین، تابع نمایی و خط مستقیم',
        // anscombe (lb3-5): Datensatz = مجموعهٔ معلومات, Regressionsgerade = خط رگرسیون (prs-8)
        'Datensatz': 'مجموعهٔ معلومات', 'Datensatz I': 'مجموعهٔ معلومات I', 'Datensatz II': 'مجموعهٔ معلومات II',
        'Datensatz III': 'مجموعهٔ معلومات III', 'Datensatz IV': 'مجموعهٔ معلومات IV', 'Anscombe-Quartett': 'چهارگانهٔ انسکوم',
        // (end prs-16)

        // book prs-20 mathefos12-prs:
        // (end prs-20)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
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
        ['keine Nullstelle', 'صفر ندارد'], ['Diskriminante: $', 'دیسکریمینانت: $'], ['$ hat $D = 1 - a$.', '$ دارای $D = 1 - a$ است.'],
        ['Ausklammern: $', 'بیرون کشیدن عامل مشترک: $'], ['$. Die Scheitel $S', '$. رأس‌های $S'],
        ['$ liegen alle auf der Parabel $y = -x^2$ (gestrichelt).', '$ همه روی پارابول $y = -x^2$ (نقطه‌چین) قرار دارند.'],
        ['keine Parabel, sondern die Gerade ', 'پارابول نیست، بلکه خط مستقیم '], ['nach unten geöffnet mit dem Scheitel ', 'رو به پایین باز، با رأس '],
        ['$ hat nur für $k > 0$ Lösungen. Der Fall $k = 0$ muss extra betrachtet werden, weil dann das $x^2$ verschwindet.',
            '$ فقط برای $k > 0$ حل دارد. حالت $k = 0$ را باید جداگانه بررسی کرد، زیرا آن وقت $x^2$ از بین می‌رود.'],
        // (end prs-8)

        // book prs-12 mathegy10-prs:
        // einheitskreis, sinus (lb1-2)
        ['$ im Bogenmaß · ', '$ به رادیان · '], ['Amplitude $|a| = ', 'دامنه $|a| = '], [' · Periode $p = ', ' · دوره $p = '],
        ['$ · Mittellinie $y = ', '$ · خط وسط $y = '], ['$ · Wertebereich $', '$ · ساحهٔ قیمت‌ها $'],
        // umkehr (lb4-1): the point and its mirror image (the point rule of js/buch-prs.js writes P(1,5; 2,25))
        [' · Der Punkt $P(', ' · نقطهٔ $P('], [')$ auf $f$ wird zum Punkt $P\'(', ')$ روی $f$ به نقطهٔ $P\'('], [')$ auf $f^{-1}$.', ')$ روی $f^{-1}$ تبدیل می‌شود.'],
        // expgleichung (lb4-2)
        ['Probe: $', 'امتحان: $'],
        // parabel, parabelschar, extremwert (GY 9/10)
        ['eine (doppelte) Nullstelle: $x = ', 'یک صفر (مضاعف): $x = '], ['Nullstellen: $', 'صفرهای تابع: $'],
        ['Scheitelpunktform: $', 'شکل رأس: $'], ['$ · Scheitel $S(', '$ · رأس $S('], ['Normalform: $', 'شکل نورمال: $'],
        ['$ für $', '$ برای $'], [' · Scheitel $(', ' · رأس $('],
        ['Rechteckiges Gehege an einer Mauer mit 40 m Zaun', 'محوطهٔ مستطیلی کنار دیوار با 40 متر کتاره'],
        ['Rechteck mit festem Umfang 24 cm', 'مستطیل با محیط ثابت 24 سانتی‌متر'],
        // parameter (GY 9/10): the slider labels (the sentence "Der Graph ist …" is a rule)
        [': strecken in $y$-Richtung', ': کشیدن در جهت $y$'], [': verschieben in $y$-Richtung', ': انتقال در جهت $y$'],
        [': stauchen in $x$-Richtung', ': فشردن در جهت $x$'], [': verschieben in $x$-Richtung', ': انتقال در جهت $x$'],
        ['mit $c = 0$ ist $g(x) = f(0)$ konstant', 'با $c = 0$، $g(x) = f(0)$ ثابت است'],
        // ganzrational (GY 11)
        ['kein Vorzeichenwechsel, der Graph <b>berührt</b> die $x$-Achse', 'بدون تغییر علامه، گراف با محور $x$ <b>تماس دارد</b>'],
        ['Vorzeichenwechsel, der Graph schneidet die $x$-Achse <b>flach</b> (Sattelpunkt)', 'تغییر علامه، گراف محور $x$ را <b>هموار</b> قطع می‌کند (نقطهٔ زینی)'],
        ['Vorzeichenwechsel, der Graph <b>schneidet</b> die $x$-Achse', 'تغییر علامه، گراف محور $x$ را <b>قطع می‌کند</b>'],
        ['$ · Grad $', '$ · درجه $'], ['Für $x \\to +\\infty$ geht $f(x) \\to ', 'برای $x \\to +\\infty$ داریم $f(x) \\to '],
        ['$, für $x \\to -\\infty$ geht $f(x) \\to ', '$، برای $x \\to -\\infty$ داریم $f(x) \\to '],
        ['Es entscheidet nur der Summand mit der höchsten Potenz: $', 'فقط جزء جمع با بزرگترین طاقت تعیین‌کننده است: $'],
        // wachstum (lb1-1): the two models and the sentences under the plot (the time units are rules)
        ['einfache Zinsen (30 € pro Jahr)', 'ربح ساده (30 یورو در سال)'], ['Zinseszins (3 % pro Jahr)', 'ربح مرکب (3 % در سال)'],
        ['linear: jeden Tag 6,25 Prozentpunkte weniger', 'خطی: هر روز 6,25 واحد فیصدی کمتر'], ['Jod-131: Halbwertszeit 8 Tage', 'ید-131: نیمه‌عمر 8 روز'],
        ['$ — in jedem Schritt wird mit <b>demselben Faktor</b> multipliziert', '$ — در هر گام در <b>همان ضریب</b> ضرب می‌شود'],
        ['$ — in jedem Schritt ', '$ — در هر گام '], ['geht <b>gleich viel</b> weg', '<b>به همان اندازه</b> کم می‌شود'],
        ['kommt <b>gleich viel</b> hinzu.', '<b>به همان اندازه</b> اضافه می‌شود.'],
        [', das sind ', '، یعنی '], [' % pro Schritt. ', ' % در هر گام. '], ['Verdopplungszeit: $', 'زمان دو برابر شدن: $'], ['Halbwertszeit: $', 'نیمه‌عمر: $'],
        // (end prs-12)

        // book prs-16 mathe11-prs:
        // anscombe: the line under the plot ("… · $R^2 = …$" stays)
        ['Regressionsgerade: $', 'خط رگرسیون: $'],
        // (end prs-16)

        // book prs-20 mathefos12-prs:
        // (end prs-20)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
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
        // tageslaenge (lb1-2): the date of the slider ("21. Jun" → «21 جون») and the sentence under the plot
        [/^(\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)$/, (m, d, mo) => d + ' ' + ({ Jan: 'جنوری', Feb: 'فبروری', 'Mär': 'مارچ', Apr: 'اپریل',
            Mai: 'می', Jun: 'جون', Jul: 'جولای', Aug: 'اگست', Sep: 'سپتمبر', Okt: 'اکتوبر', Nov: 'نومبر', Dez: 'دسمبر' })[mo]],
        [/\$ · am (\d+)\. (Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez): <b>(\d+) h (\d+) min<\/b> Tageslicht/g, (m, d, mo, h, mi) => '$ · در ' + d + ' ' +
            ({ Jan: 'جنوری', Feb: 'فبروری', 'Mär': 'مارچ', Apr: 'اپریل', Mai: 'می', Jun: 'جون', Jul: 'جولای', Aug: 'اگست', Sep: 'سپتمبر', Okt: 'اکتوبر',
                Nov: 'نومبر', Dez: 'دسمبر' })[mo] + ': <b>' + h + ' ساعت و ' + mi + ' دقیقه</b> روشنی روز'],
        // expgleichung (lb4-2): "Keine Lösung: $2^x$ ist immer positiv, kann also nie $-3$ werden."
        [/Keine Lösung: \$([^$]*)\^x\$ ist immer positiv, kann also nie \$([^$]*)\$ werden\./g,
            (m, a, b) => 'حل ندارد: $' + a + '^x$ همیشه مثبت است، پس هرگز $' + b + '$ نمی‌شود.'],
        // parameter (GY 9/10): "Der Graph ist A, B." → «گراف A، B است.»; the pieces of the list
        // (not the os8 sentence "Der Graph ist eine Gerade durch den Ursprung …" - os8.js has it whole, OS 8 loads both)
        [/Der Graph ist (?!eine Gerade durch den Ursprung)([^<]*)\.(?=<\/p>)/g, (m, t) => 'گراف ' + t.replace(/, (?=gespiegelt|in \$|um \$|mit \$c)/g, '، ') + ' است.'],
        [/gespiegelt an der \$([xy])\$-Achse und mit \$([^$]+)\$ (gestreckt|gestaucht)/g,
            (m, ax, f, w) => 'نسبت به محور $' + ax + '$ منعکس و با ضریب $' + f + '$ ' + (w === 'gestreckt' ? 'کشیده' : 'فشرده') + ' شده'],
        [/gespiegelt an der \$([xy])\$-Achse, in \$x\$-Richtung mit Faktor (\$[^$]+\$)/g,
            (m, ax, f) => 'نسبت به محور $' + ax + '$ منعکس و در جهت $x$ با ضریب ' + f + ' تغییر یافته'],
        [/gespiegelt an der \$([xy])\$-Achse/g, (m, ax) => 'نسبت به محور $' + ax + '$ منعکس شده'],
        [/in \$([xy])\$-Richtung mit Faktor (\$[^$]+\$) (gestreckt|gestaucht)/g,
            (m, ax, f, w) => 'در جهت $' + ax + '$ با ضریب ' + f + ' ' + (w === 'gestreckt' ? 'کشیده' : 'فشرده') + ' شده'],
        [/um \$([^$]+)\$ nach (links|rechts|oben|unten) verschoben/g,
            (m, c, d) => '$' + c + '$ واحد به طرف ' + { links: 'چپ', rechts: 'راست', oben: 'بالا', unten: 'پایین' }[d] + ' انتقال یافته'],
        // parabel (GY 9): no zeros
        [/keine Nullstellen: Der Scheitel liegt (über|unter) der \$x\$-Achse und die Parabel ist nach (oben|unten) geöffnet\./g,
            (m, l, o) => 'صفر ندارد: رأس ' + (l === 'über' ? 'بالای' : 'پایین') + ' محور $x$ است و دهانهٔ پارابول به طرف ' + (o === 'oben' ? 'بالا' : 'پایین') + ' باز است.'],
        // ganzrational (GY 11): "$x = 1$: doppelt → …" → «$x = 1$: مرتبهٔ تکرار 2 → …»
        [/\$: (einfach|doppelt|dreifach|vierfach|fünffach|sechsfach|siebenfach|achtfach|neunfach) → /g,
            (m, w) => '$: مرتبهٔ تکرار ' + (['einfach', 'doppelt', 'dreifach', 'vierfach', 'fünffach', 'sechsfach', 'siebenfach', 'achtfach', 'neunfach'].indexOf(w) + 1) + ' → '],
        // extremwert (GY 9): "Jetzt: A(6) = 6 · 28 = 168 m²" and the slider value "3 cm" with the units out of TeX ("6 m" is a prs-8 rule)
        [/Jetzt: \$(A\([^$]*?)\\,\\text\{(c?m)\}\^2\$/g, (m, t, u) => 'اکنون: $' + t + '$ ' + (u === 'cm' ? 'سانتی‌متر مربع' : 'متر مربع')],
        [/^(\d+(?:,\d+)?) cm$/, '$1 سانتی‌متر'],
        // wachstum (lb1-1): the time unit of the presets after a number (slider, "Nach $16$ Tagen …", "Halbwertszeit: $8$ Tage.")
        [/^(\d+) (Jahre|Tage|Schritte)$/, (m, n, u) => n + ' ' + { Jahre: 'سال', Tage: 'روز', Schritte: 'گام' }[u]],
        [/\. Nach (\$[^$]*\$) (Jahre|Tage|Schritte)n wäre alles verbraucht\./g,
            (m, x, u) => '. بعد از ' + x + ' ' + { Jahre: 'سال', Tage: 'روز', Schritte: 'گام' }[u] + ' همه چیز تمام می‌شد.'],
        [/(: \$[^$]*\$ )(Jahre|Tage|Schritte)\./g, (m, a, u) => a + { Jahre: 'سال', Tage: 'روز', Schritte: 'گام' }[u] + '.'],
        // (end prs-12)

        // book prs-16 mathe11-prs:
        // parameter: for c < 0, |c| ≠ 1 in f(c·x) the widget writes "gespiegelt an der $y$-Achse, in $x$-Richtung mit Faktor $\tfrac{1}{3}$" -
        // the list rule of prs-12 has already turned its comma into «،», so the rest is translated here
        [/in \$([xy])\$-Richtung mit Faktor (\$[^$]+\$)(?! (?:gestreckt|gestaucht))/g, (m, ax, f) => 'در جهت $' + ax + '$ با ضریب ' + f + ' تغییر یافته'],
        // (end prs-16)

        // book prs-20 mathefos12-prs:
        // ganzrational (FOS 12 lb2-3): the summary line "$f(x) = …$ · Grad $4$ · $f(0) = -3$" - next to Persian digits the
        // middle dot reads like a zero («−۳ · ۴» looked like «−۳۰۴»), so the separators become «،»; and the arrow of the
        // list points in the reading direction of a right-to-left line («مرتبهٔ تکرار 2 ← …», as notation.md: next = ←)
        [/\$ · Grad \$(\d+)\$ · \$f\(0\) = /g, (m, n) => '$، درجه $' + n + '$، $f(0) = '],
        [/(مرتبهٔ تکرار \d+) → /g, '$1 ← '],
        // (end prs-20)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ]
});
