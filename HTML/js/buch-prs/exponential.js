/* js/buch-prs/exponential.js — Dari for the widgets of js/buch-exponential.js.
 * Loaded by the Dari editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('exponential', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-11 mathe10-prs:
        // the helpers of the module (outside every widget; check.mjs exponential/*): Wachstum / Zerfall = رشد / زوال (low),
        // Bestand = مقدار, Schranke = حد, Wachstumsfaktor = ضریب رشد, Halbwertszeit = نیمه‌عمر, Polstelle = قطب (low),
        // Asymptote = مجانب (prs-8), Nullstelle = صفر تابع (prs-8/9). Word values are final: ٪ and (0;\ 1) are written here.
        // MODELS of wachstumsmodell ('linear', 'exponentiell', 'Modell' are in js/buch-prs.js)
        'beschränkt': 'محدود', 'logistisch': 'لوجستیک',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': 'قلک: در آغاز 50 یورو، هر هفته 20 یورو اضافه می‌شود.',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': 'کشت باکتریا: 200 باکتریا، هر ساعت 30٪ بیشتر.',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
            'یک نوشابه از یخچال (6 درجهٔ سانتی‌گراد) تا درجهٔ حرارت اتاق (22 درجهٔ سانتی‌گراد) گرم می‌شود. فاصله تا درجهٔ حرارت اتاق در هر دقیقه 15٪ کم می‌شود.',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': 'یک افواه در مکتبی با 800 شاگرد: در آغاز 10 نفر آن را می‌دانند.',
        'Wochen': 'هفته', 'Stunden': 'ساعت', 'Minuten': 'دقیقه', 'Tage': 'روز',
        'Betrag in €': 'مقدار به یورو', 'Anzahl': 'تعداد', 'Temperatur in °C': 'درجهٔ حرارت (°C)', 'kennen es': 'تعداد کسانی که می‌دانند',
        'Zunahme $d$ pro Schritt': 'افزایش $d$ در هر قدم', 'Wachstumsfaktor $q$': 'ضریب رشد $q$',
        'Anteil $k$ des Abstands pro Schritt': 'حصهٔ $k$ از فاصله در هر قدم', 'Wachstumskonstante $k$': 'ثابت رشد $k$',
        // CLASSES of funktionsklassen: the classes (ganzrational = کثیرالحدودی, gebrochenrational = ناطق کسری, low) and the rows of the table
        'ganzrational': 'کثیرالحدودی', 'gebrochenrational': 'ناطق کسری', 'Wurzel': 'جذر', 'logarithmisch': 'لوگاریتمی', 'trigonometrisch': 'مثلثاتی',
        'Term': 'افاده', 'Nullstellen': 'صفرهای تابع', 'Verlauf': 'شکل گراف', 'Besonderheit': 'ویژگی', 'Asymptote': 'مجانب',
        'Nullstelle und Asymptote': 'صفر تابع و مجانب', 'Definitionsbereich': 'ساحهٔ تعریف', 'Wertebereich': 'ساحهٔ قیمت‌ها', 'Symmetrie': 'تناظر',
        '$a_n x^n + \\ldots + a_1 x + a_0$, zum Beispiel $x^2$ oder $x^3 - 3x$': '$a_n x^n + \\ldots + a_1 x + a_0$، مثلاً $x^2$ یا $x^3 - 3x$',
        'alle reellen Zahlen': 'همهٔ اعداد حقیقی', 'höchstens $n$ Stück (Grad $n$)': 'حد اکثر $n$ صفر (درجهٔ $n$)',
        'für große $|x|$ bestimmt der Summand mit dem höchsten Exponenten den Verlauf, keine Asymptoten': 'برای $|x|$ بزرگ، حدی که بزرگ‌ترین طاقت‌نما را دارد شکل گراف را تعیین می‌کند؛ مجانب ندارد',
        'nur gerade Exponenten: achsensymmetrisch zur $y$-Achse, nur ungerade: punktsymmetrisch zum Ursprung': 'فقط طاقت‌نماهای جفت: متناظر محوری نسبت به محور $y$؛ فقط طاقت‌نماهای طاق: متناظر مرکزی نسبت به مبدأ',
        'ein Bruch mit $x$ im Nenner, zum Beispiel $\\tfrac{1}{x}$ oder $\\tfrac{2}{x - 1} + 1$': 'کسری که $x$ در مخرج آن است، مثلاً $\\tfrac{1}{x}$ یا $\\tfrac{2}{x - 1} + 1$',
        'alle reellen Zahlen außer den Nullstellen des Nenners': 'همهٔ اعداد حقیقی به جز صفرهای مخرج',
        'Fahrzeit $t = \\tfrac{s}{v}$ bei fester Strecke': 'وقت سفر $t = \\tfrac{s}{v}$ برای یک مسافهٔ ثابت',
        '$\\sqrt{x}$, verschoben oder gestreckt': '$\\sqrt{x}$، انتقال‌یافته یا کشیده', '$x \\geq 0$ (beim Grundtyp)': '$x \\geq 0$ (برای شکل اساسی)',
        '$y \\geq 0$ (beim Grundtyp)': '$y \\geq 0$ (برای شکل اساسی)',
        'Umkehrfunktion von $y = x^2$ für $x \\geq 0$, keine Asymptote': 'تابع معکوس $y = x^2$ برای $x \\geq 0$، مجانب ندارد',
        '$a \\cdot b^x$ mit $b > 0$, $b \\neq 1$': '$a \\cdot b^x$ با $b > 0$ و $b \\neq 1$',
        '$y > 0$ (für $a > 0$), also keine Nullstelle': '$y > 0$ (برای $a > 0$)، پس صفر ندارد',
        'die $x$-Achse, alle Graphen $b^x$ gehen durch $(0 \\mid 1)$': 'محور $x$؛ همهٔ گراف‌های $b^x$ از $(0;\\ 1)$ می‌گذرند',
        'Wachstum und Zerfall, Zinseszins': 'رشد و زوال، ربح مرکب',
        '$\\log_a x$ mit $a > 0$, $a \\neq 1$': '$\\log_a x$ با $a > 0$ و $a \\neq 1$',
        'Nullstelle $x = 1$, senkrechte Asymptote: die $y$-Achse': 'صفر تابع $x = 1$، مجانب عمودی: محور $y$',
        'Richterskala, Dezibel, pH-Wert': 'مقیاس ریشتر، دیسی‌بل، قیمت pH',
        '$\\sin x$, $\\cos x$, $\\tan x$, auch $a \\cdot \\sin(b(x - c)) + d$': '$\\sin x$، $\\cos x$، $\\tan x$، همچنین $a \\cdot \\sin(b(x - c)) + d$',
        'Sinus und Kosinus: alle reellen Zahlen; Tangens: ohne $\\tfrac{\\pi}{2} + k\\pi$': 'ساین و کوساین: همهٔ اعداد حقیقی؛ تانجانت: به جز $\\tfrac{\\pi}{2} + k\\pi$',
        'Sinus und Kosinus: $-1 \\leq y \\leq 1$; Tangens: alle reellen Zahlen': 'ساین و کوساین: $-1 \\leq y \\leq 1$؛ تانجانت: همهٔ اعداد حقیقی',
        'Schwingungen, Gezeiten, Tageslänge': 'نوسان‌ها، مد و جزر، طول روز',
        // APPS of expanwendung: the four situations, their sentences and axes (the questions are rules below)
        'Sparen': 'پس‌انداز', 'Medikament': 'دوا', 'Bakterien': 'باکتریا', 'Jahre': 'سال‌ها',
        '2000 € werden mit 3 % pro Jahr verzinst.': '2000 یورو با ربح سالانهٔ 3٪ گذاشته می‌شود.',
        'Kohlenstoff-14 zerfällt mit einer Halbwertszeit von 5730 Jahren.': 'کاربن-14 با نیمه‌عمر 5730 سال زوال می‌یابد.',
        '400 mg eines Wirkstoffs, der Körper baut pro Stunde 20 % ab.': '400 ملی‌گرام مادهٔ دوا؛ بدن در هر ساعت 20٪ آن را از بین می‌برد.',
        '500 Bakterien, die Anzahl verdoppelt sich alle 3 Stunden.': '500 باکتریا؛ تعداد آن‌ها هر 3 ساعت دو برابر می‌شود.',
        't in Jahre': 't به سال', 't in Stunden': 't به ساعت', 'in €': 'به یورو', 'in %': 'به ٪', 'in mg': 'به ملی‌گرام',
        // SK of skizze: the steps of the six sketches (whole labels after the step number; the points written with a semicolon)
        'Grundfunktion $2^x$, um 4 nach <b>unten</b> verschoben: waagerechte Asymptote $y = -4$.': 'تابع اساسی $2^x$، 4 واحد به <b>پایین</b> انتقال یافته: مجانب افقی $y = -4$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = 1 - 4 = -3$.': 'نقطهٔ تقاطع با محور $y$: $f(0) = 1 - 4 = -3$.',
        'Nullstelle: $2^x = 4 \\Rightarrow x = 2$.': 'صفر تابع: $2^x = 4 \\Rightarrow x = 2$.',
        'Ein Punkt mehr: $f(3) = 8 - 4 = 4$. Streng monoton steigend.': 'یک نقطهٔ دیگر: $f(3) = 8 - 4 = 4$. اکیداً صعودی.',
        'Scheitelpunktform: Scheitel $S(1 \\mid 4)$, nach <b>unten</b> geöffnet, so breit wie die Normalparabel.': 'شکل رأس: رأس $S(1;\\ 4)$، دهانه به طرف <b>پایین</b> باز، به اندازهٔ پارابول نورمال.',
        'Nullstellen: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, also $x = -1$ und $x = 3$.': 'صفرهای تابع: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$، پس $x = -1$ و $x = 3$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = -1 + 4 = 3$, gespiegelt an $x = 1$ auch $(2 \\mid 3)$.': 'نقطهٔ تقاطع با محور $y$: $f(0) = -1 + 4 = 3$؛ با انعکاس نسبت به $x = 1$ نقطهٔ $(2;\\ 3)$ هم.',
        'Grundfunktion $\\tfrac1x$, um 2 nach rechts verschoben: <b>Polstelle</b> $x = 2$ mit senkrechter Asymptote.': 'تابع اساسی $\\tfrac1x$، 2 واحد به راست انتقال یافته: <b>قطب</b> $x = 2$ با مجانب عمودی.',
        'Um 1 nach oben verschoben: waagerechte Asymptote $y = 1$.': '1 واحد به بالا انتقال یافته: مجانب افقی $y = 1$.',
        'Nullstelle: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.': 'صفر تابع: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.',
        '$y$-Achse: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; rechts der Polstelle zum Beispiel $f(3) = 2$.': 'محور $y$: $f(0) = -\\tfrac12 + 1 = \\tfrac12$؛ در طرف راست قطب مثلاً $f(3) = 2$.',
        'Grundfunktion $\\log_2 x$, um 1 nach <b>links</b> verschoben: Definitionsbereich $x > -1$, senkrechte Asymptote $x = -1$.': 'تابع اساسی $\\log_2 x$، 1 واحد به <b>چپ</b> انتقال یافته: ساحهٔ تعریف $x > -1$، مجانب عمودی $x = -1$.',
        'Nullstelle: $x + 1 = 1 \\Rightarrow x = 0$. Sie ist zugleich der Schnittpunkt mit der $y$-Achse.': 'صفر تابع: $x + 1 = 1 \\Rightarrow x = 0$. این در عین حال نقطهٔ تقاطع با محور $y$ است.',
        'Weitere Punkte an Zweierpotenzen: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.': 'نقطه‌های دیگر در جاهایی که $x + 1$ طاقتی از 2 است: $f(1) = 1$، $f(3) = 2$، $f(7) = 3$.',
        'Mittellinie $y = 1$, Amplitude 2: Die Werte liegen zwischen $-1$ und $3$.': 'خط وسط $y = 1$، امپلیتود 2: قیمت‌ها بین $-1$ و $3$ قرار دارند.',
        'Periode $2\\pi$ wie beim Sinus. Hochpunkt bei $\\tfrac{\\pi}{2}$, Tiefpunkt bei $\\tfrac{3\\pi}{2}$.': 'دورهٔ $2\\pi$ مانند ساین. نقطهٔ اعظمی در $\\tfrac{\\pi}{2}$، نقطهٔ اصغری در $\\tfrac{3\\pi}{2}$.',
        'Auf der Mittellinie bei $0$, $\\pi$ und $2\\pi$.': 'روی خط وسط در $0$، $\\pi$ و $2\\pi$.',
        'Ausklammern: $x(x^2 - 4) = x(x - 2)(x + 2)$, Nullstellen $-2$, $0$ und $2$.': 'بیرون کشیدن عامل مشترک: $x(x^2 - 4) = x(x - 2)(x + 2)$، صفرهای تابع $-2$، $0$ و $2$.',
        'Nur ungerade Exponenten: <b>punktsymmetrisch</b> zum Ursprung. Für große $x$ entscheidet $x^3$: rechts nach oben, links nach unten.': 'فقط طاقت‌نماهای طاق: <b>متناظر مرکزی</b> نسبت به مبدأ. برای $x$ بزرگ، $x^3$ تعیین می‌کند: در راست به طرف بالا، در چپ به طرف پایین.',
        'Zwei Punkte: $f(1) = -3$ und, symmetrisch, $f(-1) = 3$.': 'دو نقطه: $f(1) = -3$ و به طور متناظر $f(-1) = 3$.',
        // funktionsklassen (lb2-3)
        'Funktionsklasse': 'نوع تابع', 'Typische Graphen der gewählten Funktionsklasse': 'گراف‌های نمونهٔ نوع تابع انتخاب‌شده',
        // wachstumsmodell (lb2-2)
        'Bestand Schritt für Schritt': 'مقدار قدم به قدم', 'Anfangsbestand $B_0$': 'مقدار اولیه $B_0$', 'Schranke $S$': 'حد $S$',
        'Anzahl der Schritte': 'تعداد قدم‌ها', 'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': '<b>حاصل تفریق</b> قیمت‌های پی‌درپی ثابت است.',
        // book prs-11 for mathegy10-prs (prs-12): rechenschieber (Rechenschieber = خط‌کش محاسبه, Zunge = تیغهٔ لغزنده, Läufer = نشانگر, low)
        'Faktor $a$': 'جزء ضربی $a$', 'Faktor $b$': 'جزء ضربی $b$',
        // expanwendung
        'Sachverhalt': 'موقعیت', 'Wachstums- oder Zerfallskurve mit Zielwert': 'منحنی رشد یا زوال با قیمت هدف', 'Zielwert $Z$': 'قیمت هدف $Z$',
        // logfunktion
        'Basis $a$': 'قاعدهٔ $a$', 'Verschiebung $d$ nach rechts': 'انتقال $d$ به راست', 'Verschiebung $e$ nach oben': 'انتقال $e$ به بالا',
        'Logarithmusfunktion mit Asymptote': 'تابع لوگاریتمی با مجانب',
        'Die Basis $a = 1$ ist nicht erlaubt: $1^y$ ist immer $1$, man kann also nicht nach $y$ auflösen.': 'قاعدهٔ $a = 1$ مجاز نیست: $1^y$ همیشه $1$ است، پس معادله را نسبت به $y$ حل کرده نمی‌توانیم.',
        'senkrechte Asymptote': 'مجانب عمودی',
        // verkettung (Verknüpfung = عملیه, innere / äußere Funktion = تابع داخلی / خارجی; 'Ergebnis' = 'جواب' as gy6 / os5)
        'Funktion f': 'تابع f', 'Funktion g': 'تابع g', 'Verknüpfung:': 'عملیه:', 'Verknüpfung': 'عملیه', 'Zwei Funktionen und ihre Verknüpfung': 'دو تابع و عملیهٔ آن‌ها',
        'Ergebnis': 'جواب',
        // skizze ('Nächster Schritt' as gy5 / gy7)
        'Nächster Schritt': 'قدم بعدی', 'Graph zeigen': 'نشان دادن گراف', 'Andere Funktion': 'تابع دیگر',
        'Skizze: charakteristische Punkte und Asymptoten': 'خاکه: نقطه‌های مشخصه و مجانب‌ها',
        'Jetzt die Punkte glatt verbinden und die Asymptoten beachten. So sieht der Graph aus.': 'حالا نقطه‌ها را به شکل هموار وصل کنید و متوجه مجانب‌ها باشید. گراف این‌طور معلوم می‌شود.',
        'Überleg zuerst selbst: Welche Grundfunktion steckt darin? Wie ist sie verschoben oder gestreckt? Dann Schritt für Schritt aufdecken.':
            'اول خودتان فکر کنید: کدام تابع اساسی در آن پنهان است؟ چطور انتقال یافته یا کشیده شده است؟ بعد قدم به قدم آن را باز کنید.',
        // (end prs-11)

        // book prs-15 mathegy11lk-prs:
        // (no exponential widget on the pages of GY 11 LK, BGY 11, GY 12, FOS 11 in round 5 - nothing to add)
        // (end prs-15)

        // book prs-24 pruefung-prs:
        // (wachstumsmodell on abi-wachstum and blf-wachstum: every string is in the prs-11 block - nothing to add)
        // (end prs-24)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-11 mathe10-prs:
        // CLASSES of funktionsklassen: the two cells that start with <b> (a word cannot start with a tag)
        ['<b>Polstellen</b> mit senkrechten Asymptoten, oft eine waagerechte Asymptote', '<b>قطب‌ها</b> با مجانب‌های عمودی، اکثراً یک مجانب افقی'],
        ['<b>periodisch</b>: Periode $2\\pi$ bei Sinus und Kosinus, $\\pi$ beim Tangens', '<b>متناوب</b>: دورهٔ $2\\pi$ برای ساین و کوساین، $\\pi$ برای تانجانت'],
        // FN of verkettung: the two domain notes, alone or before " Darum muss man prüfen …"
        ['Unter der Wurzel darf keine negative Zahl stehen.', 'زیر جذر عدد منفی آمده نمی‌تواند.'], ['Ein Nenner darf nicht null werden.', 'مخرج صفر شده نمی‌تواند.'],
        // APPS of expanwendung: the starts of the four questions (the whole questions are rules below; these pieces only cover what the rules leave)
        ['Wann ist das Kapital auf', 'چه وقت سرمایه می‌رسد به'], ['Wann ist der Anteil auf', 'چه وقت حصه می‌رسد به'], ['Wann sind nur noch', 'چه وقت فقط باقی می‌ماند'],
        ['Wann sind es', 'چه وقت تعداد می‌رسد به'], [' übrig', ''],
        // wachstumsmodell
        ['rekursiv: $B_0 = ', 'بازگشتی: $B_0 = '], ['explizit: $', 'صریح: $'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', '<b>خارج قسمت</b> قیمت‌های پی‌درپی ثابت است: '], ['Der Bestand bleibt gleich.', 'مقدار تغییر نمی‌کند.'],
        [' pro Schritt (Abnahme).', ' در هر قدم (کاهش).'], [' pro Schritt.', ' در هر قدم.'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', '<b>فاصله تا حد</b> با ضریب $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$ کوچک می‌شود؛ مقدار همیشه به $S$ نزدیک‌تر می‌شود، بدون این‌که از آن بگذرد.'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', 'در آغاز مقدار تقریباً به شکل نمایی رشد می‌کند، در نزدیکی $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
            '$ از همه تیزتر، بعد حد آن را آهسته می‌سازد. برای این محاسبهٔ قدم به قدم فورمول صریح ساده‌ای وجود ندارد؛ قدم به قدم حساب می‌شود، بهتر است با یک جدول محاسباتی.'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>متوجه باشید:</b> با یک $k$ به این بزرگی، مقدار از حد می‌پرد و نوسان می‌کند.'],
        // book prs-11 for mathegy10-prs (prs-12): rechenschieber, logfunktion, verkettung, skizze
        ['Rechenschieber: verschiebbare Zunge über einer festen Skala', 'خط‌کش محاسبه: تیغهٔ لغزنده بالای یک درجه‌بندی ثابت'],
        ['Der Anfang der oberen Skala steht über $a = ', 'آغاز درجه‌بندی بالایی روی $a = '], ['$, der Läufer über $b = ', '$ قرار دارد و نشانگر روی $b = '],
        ['$ auf der oberen Skala. Unten liest man ab: <b>$', '$ درجه‌بندی بالایی. در پایین خوانده می‌شود: <b>$'],
        [' · Weil $a \\cdot b > 10$ ist, steht hier der <b>rechte</b> Index über $a$, man liest $\\tfrac{a \\cdot b}{10}$ ab: $a \\cdot b = ',
            ' · چون $a \\cdot b > 10$ است، این‌جا نشانهٔ <b>راست</b> روی $a$ قرار دارد و $\\tfrac{a \\cdot b}{10}$ خوانده می‌شود: $a \\cdot b = '],
        ['Längen auf der Skala sind Logarithmen: $\\lg ', 'طول‌ها روی درجه‌بندی لوگاریتم اند: $\\lg '],
        ['$. Aus dem Addieren der Längen wird ein Multiplizieren der Zahlen.', '$. از جمع کردن طول‌ها ضرب کردن اعداد به دست می‌آید.'],
        ['streng monoton <b>steigend</b> ($a > 1$)', 'اکیداً <b>صعودی</b> ($a > 1$)'], ['streng monoton <b>fallend</b> ($0 < a < 1$)', 'اکیداً <b>نزولی</b> ($0 < a < 1$)'],
        ['Definitionsbereich $x > ', 'ساحهٔ تعریف $x > '], ['$ · Wertebereich: alle reellen Zahlen · ', '$ · ساحهٔ قیمت‌ها: همهٔ اعداد حقیقی · '],
        ['Nullstelle: $', 'صفر تابع: $'], ['$ · weiße Punkte: $(', '$ · نقطه‌های سفید: $('], [')$ und $(', ')$ و $('],
        [' · Gespiegelt an $y = x$ wird daraus die Exponentialfunktion $y = ', ' · انعکاس آن نسبت به $y = x$ تابع نمایی است: $y = '],
        ['Innere Funktion: $', 'تابع داخلی: $'], ['$, äußere Funktion: $', '$، تابع خارجی: $'], ['$. Man setzt die innere in die äußere ein.', '$. تابع داخلی را در تابع خارجی قرار می‌دهند.'],
        [' Darum muss man prüfen, für welche $x$ die innere Funktion einen erlaubten Wert liefert.', ' به همین دلیل باید بررسی کرد که تابع داخلی برای کدام $x$ قیمت مجاز می‌دهد.'],
        ['Beim Quotienten fallen außerdem alle Stellen weg, an denen $g(x) = 0$ ist.', 'در خارج قسمت علاوه بر آن همهٔ جاهایی که $g(x) = 0$ است، حذف می‌شوند.'],
        ['Der Definitionsbereich ist der Bereich, in dem <b>beide</b> Funktionen definiert sind.', 'ساحهٔ تعریف آن ساحه‌ای است که <b>هر دو</b> تابع در آن تعریف شده اند.'],
        ['Im Allgemeinen ist $f(g(x)) \\neq g(f(x))$: Probier die andere Reihenfolge.', 'به طور عموم $f(g(x)) \\neq g(f(x))$ است: ترتیب دیگر را امتحان کنید.'],
        ['Skizziere ohne Taschenrechner:', 'بدون ماشین حساب خاکه بکشید:'],
        // (end prs-11)

        // book prs-15 mathegy11lk-prs:
        // (no exponential widget on the pages of GY 11 LK, BGY 11, GY 12, FOS 11 in round 5 - nothing to add)
        // (end prs-15)

        // book prs-24 pruefung-prs:
        // (wachstumsmodell on abi-wachstum and blf-wachstum: every string is in the prs-11 block - nothing to add)
        // (end prs-24)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-11 mathe10-prs:
        // expanwendung: the slider "3000 €" (from 10.000 € on js/buch-prs.js returns the number before any rule), the questions "Wann ist das Kapital auf 3000 €?" … (German thousands
        // dots → U+00A0), the slider value "50 mg" and the time unit at the end of the solution
        [/^(\d+) €$/, '$1\u00a0یورو'],
        [/Wann ist das Kapital auf ([^?<]+)\?/g, (m, z) => 'چه وقت سرمایه به ' + z.replace(/\./g, '\u00a0').replace(/ €$/, ' یورو') + ' می‌رسد؟'],
        [/Wann ist der Anteil auf ([^?<]+)\?/g, (m, z) => 'چه وقت حصه به ' + z.replace(/\./g, '\u00a0') + ' می‌رسد؟'],
        [/Wann sind nur noch ([^?<]+) mg übrig\?/g, (m, z) => 'چه وقت فقط ' + z.replace(/\./g, '\u00a0') + ' ملی‌گرام باقی می‌ماند؟'],
        [/Wann sind es ([^?<]+)\?/g, (m, z) => 'چه وقت تعداد آن‌ها به ' + z.replace(/\./g, '\u00a0') + ' می‌رسد؟'],
        [/^(\d[\d.]*) mg$/, (m, z) => z.replace(/\./g, '\u00a0') + '\u00a0ملی‌گرام'],
        [/\$ (Jahre|Stunden)<\/p>/g, (m, u) => '$ ' + (u === 'Jahre' ? 'سال' : 'ساعت') + '</p>'],
        // book prs-11 for mathegy10-prs (prs-12): skizze "(Funktion 1 von 6)"
        [/\(Funktion (\d+) von (\d+)\)/g, '(تابع $1 از $2)'],
        // (end prs-11)

        // book prs-15 mathegy11lk-prs:
        // (no exponential widget on the pages of GY 11 LK, BGY 11, GY 12, FOS 11 in round 5 - nothing to add)
        // (end prs-15)

        // book prs-24 pruefung-prs:
        // (wachstumsmodell on abi-wachstum and blf-wachstum: every string is in the prs-11 block - nothing to add)
        // (end prs-24)
    ]
});
