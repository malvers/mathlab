/* js/buch-prs/stochastik.js — Dari for the widgets of js/buch-stochastik.js.
 * Loaded by the Dari editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('stochastik', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // terms as prs-5: Zufallsversuch = تجربهٔ تصادفی, Ereignis = حادثه, Gegenereignis = حادثهٔ متمم, Würfel = دانهٔ تاس;
        // Urne = ظرف, Kugel = مهره, Zurücklegen = برگرداندن, Pfadregel = قاعدهٔ مسیر, Baumdiagramm = دیاگرام درختی (prs-8)
        'Baumdiagramm': 'دیاگرام درختی', 'Baumdiagramm: zwei Kugeln ohne Zurücklegen': 'دیاگرام درختی: دو مهره بدون برگرداندن',
        // baum
        'Rot': 'سرخ', 'Blau': 'آبی', 'eine rote Kugel weniger': 'یک مهرهٔ سرخ کمتر', 'eine rote Kugel mehr': 'یک مهرهٔ سرخ بیشتر',
        'eine blaue Kugel weniger': 'یک مهرهٔ آبی کمتر', 'eine blaue Kugel mehr': 'یک مهرهٔ آبی بیشتر', 'Anzahl der Züge': 'تعداد کشیدن‌ها',
        '2 Züge': '2 بار کشیدن', '3 Züge': '3 بار کشیدن', 'Ziehen': 'کشیدن', 'ohne Zurücklegen': 'بدون برگرداندن', 'mit Zurücklegen': 'با برگرداندن',
        'Urne:': 'ظرف:', 'Ereignis wählen:': 'یک حادثه را انتخاب کنید:', 'Ereignis': 'حادثه', 'beide Rot': 'هر دو سرخ', 'alle Rot': 'همه سرخ',
        'genau einmal Rot': 'پوره یک بار سرخ', 'mindestens einmal Rot': 'دست کم یک بار سرخ', 'keinmal Rot': 'هیچ بار سرخ نه',
        'beide gleich': 'هر دو یکسان', 'alle gleich': 'همه یکسان', 'leeren': 'پاک کردن', 'Baumdiagramm der Urne': 'دیاگرام درختی ظرف',
        'unmöglich': 'ناممکن',
        // simulation
        'Münze': 'سکه', 'Zwei Würfel': 'دو دانهٔ تاس', 'Urne': 'ظرف', 'De Méré': 'دو مِره', 'Wappen': 'شیر', 'Sechs': 'شش',
        'Augensumme 7': 'مجموع خال‌ها 7', 'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'هر دو سرخ (3 سرخ، 2 آبی، بدون برگرداندن)',
        'mindestens eine Sechs in vier Würfen': 'دست کم یک شش در چهار پرتاب', 'Zufallsversuch': 'تجربهٔ تصادفی', 'Durchführen:': 'اجرا کنید:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'فریکونسی نسبی نظر به تعداد آزمایش‌ها',
        'VERSUCHE n': 'آزمایش‌ها n', 'TREFFER': 'وقوع حادثه', 'REL. HÄUFIGKEIT': 'فریکونسی نسبی', 'WAHRSCHEINLICHKEIT': 'احتمال',
        'Noch kein Versuch – starte mit +1 oder +10.': 'هنوز هیچ آزمایشی نشده است – با \u2066+1\u2069 یا \u2066+10\u2069 شروع کنید.',
        // ziegen (Tür = دروازه, Auto = موتر, Ziege = بز)
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            'پشت یک دروازه یک موتر است و پشت هر یک از دو دروازهٔ دیگر یک بز. یک دروازه را انتخاب کنید.',
        'Neues Spiel': 'بازی نو', '1000 Spiele vom Rechner spielen lassen': 'بگذارید کمپیوتر 1000 بار بازی کند', 'Strategie': 'ستراتیژی',
        'Spiele': 'بازی‌ها', 'Autos': 'موترها', 'Gewinnquote': 'فیصد برد', 'du: bleiben': 'شما: ماندن', 'du: wechseln': 'شما: عوض کردن',
        'Rechner: bleiben': 'کمپیوتر: ماندن', 'Rechner: wechseln': 'کمپیوتر: عوض کردن',
        // venn (unvereinbar = ناسازگار, Vorlage = نمونه, Verknüpfung = عملیه)
        'Vorlage': 'نمونه', 'gerade · Vielfaches von 3': 'جفت · مضرب 3', 'Primzahl · größer als 6': 'عدد اولیه · بزرگتر از 6', 'unvereinbar': 'ناسازگار',
        '$A$ bearbeiten': 'تغییر دادن $A$', '$B$ bearbeiten': 'تغییر دادن $B$', 'Ereignis bearbeiten': 'تغییر دادن حادثه', 'Verknüpfung:': 'عملیه:',
        'Verknüpfung': 'عملیه', 'Mengendiagramm der Ereignisse A und B': 'دیاگرام ست حادثه‌های A و B',
        'Die Zahlen, die in beiden Ereignissen liegen.': 'عددهایی که در هر دو حادثه قرار دارند.',
        // urne
        'Kugeln $n$': 'مهره‌ها $n$', 'Ziehungen $k$': 'کشیدن‌ها $k$', 'mit Reihenfolge': 'با ترتیب', 'ohne Reihenfolge': 'بدون ترتیب', 'Reihenfolge': 'ترتیب',
        'Zurücklegen': 'برگرداندن', 'Einmal ziehen': 'یک بار بکشید', 'URNE': 'ظرف',
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // unabhaengig, vierfeld-trainer (lb4-1): stochastisch unabhängig = مستقل (استقلال احتمالی), unvereinbar = ناسازگار (prs-8),
        // Vierfeldertafel = جدول چهارخانه‌ای
        'Unabhängig machen': 'مستقل ساختن', 'Unvereinbar machen': 'ناسازگار ساختن',
        'Anzahlen': 'تعدادها', 'Wahrscheinlichkeiten': 'احتمال‌ها', 'Neue Tafel': 'جدول نو', 'Darstellung': 'نمایش',
        'A und B': 'A و B', 'A und nicht B': 'A و نه B', 'nicht A und B': 'نه A و B', 'nicht A und nicht B': 'نه A و نه B',
        'A gesamt': 'مجموع A', 'nicht A gesamt': 'مجموع نه A', 'B gesamt': 'مجموع B', 'nicht B gesamt': 'مجموع نه B', 'gesamt': 'مجموع',
        // histo-hero (start pages): Histogramm = هستوگرام (prs-8), Binomialverteilung = توزیع دوحده‌ای
        'Histogramm einer Wahrscheinlichkeitsverteilung': 'هستوگرام یک توزیع احتمال', 'Histogramm einer Binomialverteilung': 'هستوگرام یک توزیع دوحده‌ای',
        // bernoulli-baum, binomial, pascal (lb4-2): Bernoulli-Kette = زنجیرهٔ برنولی, Treffer = موفقیت (the tree letters T / N stay, named in
        // the chapter text), Trefferwahrscheinlichkeit = احتمال موفقیت, Pascalsches Dreieck = مثلث پاسکال, \binom stays
        'Stufen $n$:': 'مرحله‌ها $n$:', 'Anzahl der Stufen': 'تعداد مرحله‌ها', 'Trefferwahrscheinlichkeit $p$': 'احتمال موفقیت $p$',
        'Genau $k$ Treffer:': 'پوره $k$ موفقیت:', 'Anzahl der Treffer': 'تعداد موفقیت‌ها', 'Baumdiagramm einer Bernoulli-Kette': 'دیاگرام درختی یک زنجیرهٔ برنولی',
        'Anzahl der Versuche $n$': 'تعداد آزمایش‌ها $n$', 'Was wird berechnet?': 'چه چیزی محاسبه شود؟',
        'Histogramm der Binomialverteilung': 'هستوگرام توزیع دوحده‌ای', '$n$ (Zeile)': '$n$ (سطر)', '$k$ (Stelle)': '$k$ (جای)',
        // zufallsgroesse (lb4-2, GY 10 lb2-2): Zufallsgröße = متحول تصادفی (prs-8), Erwartungswert = قیمت متوقعه, Varianz = واریانس,
        // Standardabweichung = انحراف معیاری; Einsatz = فیس بازی, Auszahlung = پول دریافتی, Gewinn = برد; the words of spiele.js (not loaded here)
        'Augenzahl': 'تعداد خال', 'Drei Münzen': 'سه سکه', 'Anzahl Wappen': 'تعداد شیرها', 'Augensumme': 'مجموع خال‌ها',
        'Augensumme zweier Würfel': 'مجموع خال‌های دو دانهٔ تاس', 'Glücksrad': 'چرخ بخت', 'Gewinn = Auszahlung − Einsatz': 'برد = پول دریافتی − فیس بازی',
        'Gewinn bei 1 € Einsatz': 'برد با 1 یورو فیس بازی', 'Zufallsgröße': 'متحول تصادفی', 'Einsatz': 'فیس بازی',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'توزیع احتمال به شکل گراف میله‌ای', 'Spielen:': 'بازی کنید:',
        'SPIELE n': 'بازی‌ها n', 'MITTELWERT': 'اوسط', 'ERWARTUNGSWERT': 'قیمت متوقعه', 'LETZTE': 'آخرین‌ها',
        // (end prs-13)

        // book prs-17 mathefos11-prs:
        // schnelltest (FOS 11 lb2-2, GY 11 LK, BGY 11): krank / gesund = بیمار / صحتمند, Sensitivität / Spezifität = حساسیت / اختصاصیت (low),
        // positiv / negativ getestet = تست مثبت / منفی; Anteil = سهم (as prs-13 unabhaengig)
        'Anteil der Erkrankten': 'سهم بیماران', 'Test erkennt Kranke (Sensitivität)': 'تست بیماران را تشخیص می‌دهد (حساسیت)',
        'Test erkennt Gesunde (Spezifität)': 'تست افراد صحتمند را تشخیص می‌دهد (اختصاصیت)', 'Anzahlen (von 10 000)': 'تعدادها (از 10\u00a0000)',
        'positiv $T^+$': 'مثبت $T^+$', 'negativ $T^-$': 'منفی $T^-$', 'krank $K$': 'بیمار $K$', 'gesund $\\overline{K}$': 'صحتمند $\\overline{K}$',
        'krank': 'بیمار', 'gesund': 'صحتمند', 'Baumdiagramm: krank oder gesund, dann Testergebnis': 'دیاگرام درختی: بیمار یا صحتمند، بعد نتیجهٔ تست',
        // stichprobe, signifikanztest (GY 12): Stichprobe = نمونه, Stichprobenumfang = اندازهٔ نمونه, Grundgesamtheit = جامعهٔ احصائیوی (low),
        // Nullhypothese = فرضیهٔ صفر, Signifikanzniveau = سطح معنی‌داری, Ablehnungsbereich = ساحهٔ رد, Fehler 1. / 2. Art = خطای نوع اول / دوم,
        // links- / rechts- / zweiseitig = یک‌طرفهٔ چپ / یک‌طرفهٔ راست / دوطرفه (low)
        'Anteil in der Grundgesamtheit $p$': 'سهم در جامعهٔ احصائیوی $p$', 'Stichprobenumfang $n$': 'اندازهٔ نمونه $n$',
        'Stichproben ziehen:': 'گرفتن نمونه‌ها:', 'Verteilung der relativen Häufigkeiten vieler Stichproben': 'توزیع فریکونسی‌های نسبی نمونه‌های زیاد',
        'Noch keine Stichprobe gezogen.': 'هنوز هیچ نمونه‌ای گرفته نشده است.',
        'Nullhypothese $p_0$': 'فرضیهٔ صفر $p_0$', 'Test:': 'تست:', 'linksseitig': 'یک‌طرفهٔ چپ', 'rechtsseitig': 'یک‌طرفهٔ راست', 'zweiseitig': 'دوطرفه',
        'Art des Tests': 'نوع تست', 'Signifikanzniveau $\\alpha$:': 'سطح معنی‌داری $\\alpha$:', 'Signifikanzniveau': 'سطح معنی‌داری',
        'Beobachtete Trefferzahl $k$': 'تعداد موفقیت‌های مشاهده‌شده $k$', 'Fehler 2. Art zeigen: wahres $p$ =': 'نمایش خطای نوع دوم با p واقعی',
        'Binomialverteilung unter der Nullhypothese mit Ablehnungsbereich': 'توزیع دوحده‌ای تحت فرضیهٔ صفر با ساحهٔ رد',
        // (end prs-17)

        // book prs-19 mathe12-prs:
        // (end prs-19)

        // book prs-24b pruefung-prs:
        // (end prs-24b)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // baum
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'روی آخر مسیرها (طرف راست درخت) کلیک کنید یا در بالا یک حادثه را انتخاب کنید. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'کتاب قاعده‌های مسیر را برای شما حساب می‌کند.'],
        ['1. Pfadregel', 'قاعدهٔ اول مسیر'], [' (multiplizieren entlang des Pfades):', ' (ضرب در امتداد مسیر):'],
        ['2. Pfadregel', 'قاعدهٔ دوم مسیر'], [' (Pfade addieren):', ' (جمع کردن مسیرها):'],
        // simulation
        ['Ereignis: <b>', 'حادثه: <b>'], ['Zuletzt: ', 'آخرین‌ها: '],
        // ziegen
        ['Gewonnen – das Auto! ', 'بردید – موتر! '], ['Leider eine Ziege. ', 'افسوس، یک بز. '], ['Du hast gewechselt.', 'شما انتخاب را عوض کردید.'],
        ['Du bist geblieben.', 'شما سر انتخاب خود ماندید.'],
        // venn
        ['Ein Glücksrad hat 12 gleich große Felder: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Wähle eine Vorlage oder stell $A$ und $B$ selbst zusammen: Ereignis wählen, dann Zahlen antippen.',
            'یک چرخ بخت 12 خانهٔ هم‌اندازه دارد: $\\Omega = \\{1; 2; \\ldots; 12\\}$. یک نمونه را انتخاب کنید یا $A$ و $B$ را خودتان بسازید: حادثه را انتخاب کنید، بعد روی عددها بزنید.'],
        ['$A$ oder $B$ (oder beide)', '$A$ یا $B$ (یا هر دو)'], ['$A$ und $B$', '$A$ و $B$'], ['weder $A$ noch $B$', 'نه $A$ و نه $B$'],
        ['nicht $A$ und nicht $B$', 'نه $A$ و نه $B$'], ['nicht $A$ oder nicht $B$', 'نه $A$ یا نه $B$'], ['nicht beide', 'نه هر دو'], ['nicht $A$', 'نه $A$'],
        ['Additionssatz: $', 'قضیهٔ جمع: $'],
        [' · $A$ und $B$ sind <b>unvereinbar</b> ($A \\cap B = \\emptyset$), es wird nichts doppelt gezählt.', ' · $A$ و $B$ <b>ناسازگار</b> اند ($A \\cap B = \\emptyset$)، هیچ چیز دو بار شمرده نمی‌شود.'],
        ['Gegenereignis: $', 'حادثهٔ متمم: $'],
        ['$: Die Ereignisse sind <b>unvereinbar</b>, sie können nicht zusammen eintreten.', '$: حادثه‌ها <b>ناسازگار</b> اند، با هم واقع شده نمی‌توانند.'],
        ['Regel von de Morgan: $', 'قاعدهٔ دمورگان: $'], ['$. Wähle die andere Seite und vergleiche: Es ist dieselbe Menge.', '$. طرف دیگر را انتخاب و مقایسه کنید: همان ست است.'],
        // urne
        ['Variation mit Wiederholung', 'ترتیب با تکرار'], ['Variation ohne Wiederholung', 'ترتیب بدون تکرار'], ['Permutation (alle Kugeln, mit Reihenfolge)', 'پرموتیشن (همهٔ مهره‌ها، با ترتیب)'],
        ['Kombination ohne Wiederholung', 'ترکیب بدون تکرار'], ['Kombination mit Wiederholung', 'ترکیب با تکرار'], [' · Beispiel: ', ' · مثال: '],
        ['Anzahl der Möglichkeiten: ', 'تعداد امکان‌ها: '], ['Gezogen: <b>', 'کشیده شد: <b>'],
        ['Ergebnisse als Tupel $(\\ldots)$: Die Reihenfolge zählt.', 'نتیجه‌ها به شکل چندتایی‌های مرتب $(\\ldots)$: ترتیب مهم است.'],
        ['Ergebnisse als Mengen $\\{\\ldots\\}$: Die Reihenfolge zählt nicht.', 'نتیجه‌ها به شکل ست‌ها $\\{\\ldots\\}$: ترتیب مهم نیست.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // unabhaengig (lb4-1): the aria label of the square (an SVG attribute: a phrase)
        ['Einheitsquadrat: Anteil von A in B und in nicht B', 'مربع واحد: سهم A در B و در نه B'], ['$ und $P(A \\cap B) = ', '$ و $P(A \\cap B) = '],
        ['<b>Unabhängig:</b> Ob $B$ eintritt oder nicht, der Anteil von $A$ bleibt gleich. Im Quadrat liegt die Grenze in beiden Spalten auf gleicher Höhe.',
            '<b>مستقل:</b> چه $B$ واقع شود چه نشود، سهم $A$ یکسان می‌ماند. در مربع، مرز در هر دو ستون در یک ارتفاع است.'],
        ['<b>Unvereinbar</b> ($A \\cap B = \\emptyset$) und damit <b>abhängig</b>: Wenn $B$ eintritt, kann $A$ nicht mehr eintreten.',
            '<b>ناسازگار</b> ($A \\cap B = \\emptyset$) و بنابراین <b>وابسته</b>: اگر $B$ واقع شود، $A$ دیگر واقع شده نمی‌تواند.'],
        ['<b>Abhängig:</b> $B$ verändert die Wahrscheinlichkeit von $A$ nach oben.', '<b>وابسته:</b> $B$ احتمال $A$ را بیشتر می‌سازد.'],
        ['<b>Abhängig:</b> $B$ verändert die Wahrscheinlichkeit von $A$ nach unten.', '<b>وابسته:</b> $B$ احتمال $A$ را کمتر می‌سازد.'],
        // vierfeld-trainer (lb4-1)
        [' alles richtig', ' همه درست'],
        // bernoulli-baum (lb4-2, GY 10 lb2-1)
        ['Formel von Bernoulli: $P(X = ', 'فورمول برنولی: $P(X = '],
        // binomial (lb4-2)
        ['$X$ ist binomialverteilt mit $n = ', '$X$ توزیع دوحده‌ای دارد با $n = '], ['$ und $p = ', '$ و $p = '],
        ['Erwartungswert $\\mu = n \\cdot p = ', 'قیمت متوقعه $\\mu = n \\cdot p = '],
        ['$ · Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$ · انحراف معیاری $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        // pascal (lb4-2): the aria label of the SVG (a phrase)
        ['Pascalsches Dreieck bis zur Zeile ', 'مثلث پاسکال تا سطر '], ['Summenregel (grün umrandet): $', 'قاعدهٔ جمع (با چوکات سبز): $'],
        ['Symmetrie (gestrichelt): $', 'تناظر (خط‌چین): $'], ['Die Mitte der Zeile: $', 'وسط سطر: $'], ['$ ist hier sein eigenes Spiegelbild.', '$ این‌جا تصویر آیینه‌ای خودش است.'],
        // zufallsgroesse (lb4-2, GY 10 lb2-2): the help line "$X$ = …" with the games' rules, the result lines
        ['$X$ = Augenzahl.', '$X$ = تعداد خال.'], ['$X$ = Anzahl Wappen.', '$X$ = تعداد شیرها.'], ['$X$ = Augensumme zweier Würfel.', '$X$ = مجموع خال‌های دو دانهٔ تاس.'],
        ['$X$ = Gewinn = Auszahlung − Einsatz.', '$X$ = برد = پول دریافتی − فیس بازی.'], ['$X$ = Gewinn bei 1 € Einsatz.', '$X$ = برد با 1 یورو فیس بازی.'],
        [' Auszahlungen 0 €, 1 €, 2 €, 10 € mit den Wahrscheinlichkeiten $\\tfrac12$, $\\tfrac14$, $\\tfrac18$, $\\tfrac18$.',
            ' پول دریافتی 0، 1، 2 یا 10 یورو با احتمال‌های $\\tfrac12$، $\\tfrac14$، $\\tfrac18$ و $\\tfrac18$.'],
        [' Du setzt 1 € auf eine Zahl, dann werden drei Würfel geworfen. Für jeden Würfel mit deiner Zahl bekommst du 1 € Gewinn, sonst ist der Einsatz weg.',
            ' شما 1 یورو روی یک عدد می‌گذارید، بعد سه دانهٔ تاس انداخته می‌شود. برای هر دانهٔ تاس که عدد شما را نشان دهد 1 یورو برد می‌گیرید، ورنه فیس بازی از دست می‌رود.'],
        ['Erwartungswert: $', 'قیمت متوقعه: $'], ['Varianz: $V(X) = \\sum', 'واریانس: $V(X) = \\sum'],
        ['$ · Standardabweichung: $\\sigma = \\sqrt{V(X)} \\approx ', '$ · انحراف معیاری: $\\sigma = \\sqrt{V(X)} \\approx '],
        ['Das Spiel ist <b>fair</b>.', 'بازی <b>عادلانه</b> است.'],
        // (end prs-13)

        // book prs-17 mathefos11-prs:
        // schnelltest: the result lines (the counts by the rule below, the share as a phrase)
        ['Anteil der Kranken unter den positiv Getesteten: ', 'سهم بیماران در میان کسانی که تست‌شان مثبت است: '],
        // stichprobe: the means of the samples, the theory line
        ['Mittelwert der $h$: $', 'اوسط $h$: $'], ['$ · Standardabweichung der $h$: $', '$ · انحراف معیاری $h$: $'], ['Theorie: $', 'تیوری: $'],
        ['$. Viermal so großes $n$ halbiert die Streuung.', '$. اگر $n$ چهار برابر شود، پراکندگی نصف می‌شود.'],
        // signifikanztest: hypotheses, the rejection region, the decision, the error of the second kind
        ['$ gegen $H_1\\colon ', '$ در مقابل $H_1\\colon '], ['Ablehnungsbereich (rot): $', 'ساحهٔ رد (سرخ): $'],
        ['$ · tatsächliche Irrtumswahrscheinlichkeit $', '$ · احتمال واقعی خطا $'], ['Beobachtet $k = ', 'مشاهده‌شده: $k = '],
        ['<b>$H_0$ wird abgelehnt.</b> Das Ergebnis ist signifikant.', '<b>$H_0$ رد می‌شود.</b> نتیجه معنی‌دار است.'],
        ['<b>$H_0$ wird nicht abgelehnt.</b> Das beweist aber nicht, dass $H_0$ stimmt.', '<b>$H_0$ رد نمی‌شود.</b> اما این ثابت نمی‌کند که $H_0$ درست است.'],
        ['Ist in Wahrheit $p = ', 'اگر در حقیقت $p = '], ['$ (violett), wird $H_0$ mit $\\beta \\approx ', '$ (بنفش) باشد، $H_0$ با احتمال $\\beta \\approx '],
        ['$ fälschlich beibehalten (Fehler 2. Art).', '$ به اشتباه نگه داشته می‌شود (خطای نوع دوم).'],
        // (end prs-17)

        // book prs-19 mathe12-prs:
        // (end prs-19)

        // book prs-24b pruefung-prs:
        // (end prs-24b)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ],
    rule: [
        // prs0: "Würfel" is a die here and a cube in gy7 (no page loads both): a rule, not a second word
        [/^Würfel$/, 'دانهٔ تاس'], [/>Würfel</g, '>دانهٔ تاس<'],
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // ziegen: the doors with their numbers (the sentences first, then the bare "Tür 1")
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            'مجری برنامه می‌داند که موتر کجاست و دروازهٔ $1 را باز می‌کند: یک بز. آیا سر انتخاب خود می‌مانید یا آن را عوض می‌کنید؟'],
        [/Bei Tür (\d) bleiben/g, 'ماندن سر دروازهٔ $1'], [/Zu Tür (\d) wechseln/g, 'رفتن به دروازهٔ $1'],
        [/\bTür (\d)\b/g, 'دروازهٔ $1'], [/\bTÜR (\d)\b/g, 'دروازهٔ $1'],
        // urne: the steppers' aria labels and the examples
        [/^([nk]) kleiner$/, '$1 کوچکتر'], [/^([nk]) größer$/, '$1 بزرگتر'],
        [/ein Zahlenschloss mit (\d+) Rädern zu je (\d+) Ziffern/g, 'یک قفل رمزدار با $1 چرخ، هر چرخ با $2 رقم'],
        [/(\d+) Personen stellen sich in eine Reihe/g, '$1 نفر در یک قطار می‌ایستند'],
        [/ein Siegerpodest: (\d+) von (\d+) Startern auf die Plätze 1 bis (\d+)/g, 'سکوی برندگان: $1 نفر از $2 شرکت‌کننده در جاهای 1 تا $3'],
        [/Lotto: (\d+) aus (\d+) Zahlen, die Reihenfolge der Ziehung zählt nicht/g, 'لاتری: $1 عدد از $2 عدد، ترتیب کشیدن مهم نیست'],
        [/(\d+) Kugeln Eis aus (\d+) Sorten, eine Sorte darf mehrfach vorkommen/g, '$1 گلوله شیریخ از $2 نوع، یک نوع می‌تواند چند بار بیاید'],
        [/(\d{1,3}(?:\.\d{3})*) Möglichkeiten sind zu viele zum Auflisten\. Genau dafür gibt es die Formel\./g,
            (m, n) => n.replace(/\./g, '\u00a0') + ' امکان برای لست کردن زیاد است. فورمول درست برای همین است.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // vierfeld-trainer (lb4-1): "3 von 5 richtig" → "3 از 5 درست"
        [/ (\d+) von (\d+) richtig$/, ' $1 از $2 درست'],
        // bernoulli-baum (lb4-2, GY 10 lb2-1): "Pfade mit genau 2 Treffern: $\binom{4}{2} = 6$ · jeder hat die Wahrscheinlichkeit $…"
        [/Pfade mit genau (\d+) Treffern: (\$[^$]*\$) · jeder hat die Wahrscheinlichkeit \$/g, 'مسیرهای با پوره $1 موفقیت: $2 · احتمال هر یک $'],
        // pascal (lb4-2): "So viele Möglichkeiten gibt es, $2$ aus $5$ auszuwählen." and the symmetry sentence
        [/: So viele Möglichkeiten gibt es, \$(\d+)\$ aus \$(\d+)\$ auszuwählen\./g, (m, k, n) => ': این تعداد امکان برای انتخاب $' + k + '$ از $' + n + '$ وجود دارد.'],
        [/\$, denn \$(\d+)\$ auswählen heißt \$(\d+)\$ weglassen\./g, (m, k, r) => '$، زیرا انتخاب $' + k + '$ یعنی کنار گذاشتن $' + r + '$.'],
        // zufallsgroesse (lb4-2): "Auf lange Sicht verlierst du im Mittel 0,25 € pro Spiel."
        [/ · Auf lange Sicht <b>(verlierst|gewinnst)<\/b> du im Mittel (\$[^$]*\$) € pro Spiel\./g, (m, w, x) => ' · در درازمدت به طور اوسط در هر بازی ' + x + ' یورو <b>' +
            (w === 'verlierst' ? 'می‌بازید' : 'می‌برید') + '</b>.'],
        // (end prs-13)

        // book prs-17 mathefos11-prs:
        // schnelltest: "Positiv getestet werden <b>690</b> von 10 000 Personen – aber nur <b>190</b> davon sind wirklich krank."
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10 000 Personen – aber nur <b>([^<]*)<\/b> davon sind wirklich krank\./g,
            'از 10\u00a0000 نفر، تست <b>$1</b> نفر مثبت می‌شود – اما فقط <b>$2</b> نفر از آن‌ها واقعاً بیمار اند.'],
        // stichprobe: "250 Stichproben vom Umfang 50 · letzte: $h = 0,32$ (gold)"
        [/([\d\u202f\u00a0]+) Stichproben? vom Umfang (\d+) · letzte: (\$[^$]*\$) \(gold\)/g, '$1 نمونه با اندازهٔ $2 · آخرین: $3 (طلایی)'],
        // signifikanztest: the Persian comma between the two formulas "$n = 50$, $\alpha = 5\,\%$" (only after $n = …$)
        [/(\$n = \d+\$), (\$\\alpha = )/g, '$1، $2'],
        // signifikanztest: the rejection region "\{32, \ldots, 50\}" with semicolons (a comma between Persian digits reads as a decimal comma)
        [/\\\{(\d+), \\ldots, (\d+)\\\}/g, (m, a, b) => '\\{' + a + '; \\ldots; ' + b + '\\}'],
        // (end prs-17)

        // book prs-19 mathe12-prs:
        // (end prs-19)

        // book prs-24b pruefung-prs:
        // (end prs-24b)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ]
});
