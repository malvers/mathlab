/* js/buch-prs/os8.js — Dari for the widgets of js/buch-os8.js.
 * Loaded by the Dari editions right after js/buch-os8.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('os8', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-7 mathe8-prs:
        // the helpers of the module (outside every widget; check.mjs os8/*): the materials of zylinderos8 (RHO; Stahl = فولاد),
        // the three examples of tarifos8 (TARIFE: Handy = موبایل, Strom = برق, Carsharing = موتر اشتراکی; kWh = کیلووات ساعت)
        // and of zaehlenos8 (ZAEHL: Zahlenschloss = قفل رمزدار, Ring = حلقه, Menü = مینوی غذا, Outfit = دست لباس, Hose = پتلون, Schuhe = بوت)
        'Holz': 'چوب', 'Aluminium': 'المونیم', 'Stahl': 'فولاد',
        'Handy': 'موبایل', 'Minuten': 'دقیقه', '€ pro Minute': 'یورو فی دقیقه', 'Strom': 'برق', 'kWh im Jahr': 'کیلووات ساعت در سال',
        '€ pro kWh': 'یورو فی کیلووات ساعت', 'Carsharing': 'موتر اشتراکی', 'Kilometer': 'کیلومتر', '€ pro km': 'یورو فی کیلومتر',
        'Zahlenschloss': 'قفل رمزدار', '1. Ring': 'حلقهٔ 1', '2. Ring': 'حلقهٔ 2', '3. Ring': 'حلقهٔ 3', 'Kombinationen': 'ترکیب',
        'Menü': 'مینوی غذا', 'Vorspeise': 'پیش‌غذا', 'Hauptgericht': 'غذای اصلی', 'Nachtisch': 'دسر', 'Menüs': 'مینو',
        'Outfit': 'دست لباس', 'T-Shirt': 'تی‌شرت', 'Hose': 'پتلون', 'Schuhe': 'بوت', 'Outfits': 'دست لباس',
        // titelbildos8
        'Titelbild: zwei sich schneidende Geraden, ein Kreiszylinder im Schrägbild, eine zentrische Streckung, ein Baumdiagramm und ein Kettenblatt':
            'تصویر جلد: دو خط مستقیم متقاطع، یک استوانهٔ دایروی در تصویر مایل، یک تجانس، یک دیاگرام درختی و یک چرخ‌دندهٔ بایسکل',
        // termwertos8 (Term = افاده, gleichwertig = معادل; the sentences with "Für $x = …$" are rules below)
        'Termpaar': 'جفت افاده‌ها', 'Einsetzen: $x$': 'قرار دادن: $x$',
        // flaecheos8 ('Term' as gy8, for a page without gy8; Ausmultiplizieren = ضرب کردن در قوس, Ausklammern = بیرون کشیدن جزء ضربی مشترک)
        'Term': 'افاده', 'Darstellung': 'نمایش', 'mit Zahlen': 'با اعداد', 'mit x': 'با x',
        'Faktor $a$': 'جزء ضربی $a$', 'Länge $b$': 'طول $b$', 'Länge $c$': 'طول $c$',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b plus c)': 'مستطیل با ارتفاع a، تقسیم‌شده به دو حصه: a ضرب (b جمع c)',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b minus c)': 'مستطیل با ارتفاع a، تقسیم‌شده به دو حصه: a ضرب (b تفریق c)',
        // linearos8 (Steigung = میل m, y-Achsenabschnitt = عرض از مبدأ n: the letters of the widget; the canvas label "m = 2" stays)
        'Steigung $m$': 'میل $m$', 'y-Achsenabschnitt $n$': 'عرض از مبدأ $n$',
        'Graph einer proportionalen Funktion mit Steigungsdreieck': 'گراف یک تابع متناسب با مثلث میل',
        'Graph einer linearen Funktion mit Steigungsdreieck': 'گراف یک تابع خطی با مثلث میل',
        // lgsgrafos8 ('Nächster Schritt', 'Von vorn' as gy5, gy6, os5; for the pages without gy7)
        'Gleichungssystem': 'سیستم معادله‌ها', 'Nächster Schritt': 'قدم بعدی', 'Von vorn': 'از سر',
        'Zwei Geraden eines Gleichungssystems im Koordinatensystem': 'دو خط مستقیم یک سیستم معادله‌ها در سیستم مختصات',
        // tarifos8 (Tarif = تعرفه, Grundgebühr = فیس اساسی; the tariffs keep the Latin A and B of the lines on the canvas; the units of the x axis)
        'Tarif A: Grundgebühr': 'تعرفهٔ A: فیس اساسی', 'Tarif B: Grundgebühr': 'تعرفهٔ B: فیس اساسی',
        'Tarif A: € pro Minute': 'تعرفهٔ A: یورو فی دقیقه', 'Tarif B: € pro Minute': 'تعرفهٔ B: یورو فی دقیقه',
        'Tarif A: € pro kWh': 'تعرفهٔ A: یورو فی کیلووات ساعت', 'Tarif B: € pro kWh': 'تعرفهٔ B: یورو فی کیلووات ساعت',
        'Tarif A: € pro km': 'تعرفهٔ A: یورو فی کیلومتر', 'Tarif B: € pro km': 'تعرفهٔ B: یورو فی کیلومتر',
        'Kosten der Tarife A und B in Abhängigkeit vom Verbrauch': 'قیمت تعرفه‌های A و B نظر به مقدار مصرف',
        'min': 'دقیقه', 'kWh': 'کیلووات ساعت', 'km': 'کیلومتر', '€': 'یورو',
        // lgsgrafos8, tarifos8, zaehlenos8: the seg labels
        'Beispiel 1': 'مثال 1', 'Beispiel 2': 'مثال 2', 'Beispiel 3': 'مثال 3', 'Beispiel 4': 'مثال 4', 'Beispiel 5': 'مثال 5',
        // rosetteos8 (Rosette = گل‌نقش, Blatt = گلبرگ, Zirkel = پرکار)
        'Hilfslinien ein/aus': 'خطوط کمکی: روشن/خاموش', 'Zweiter Ring ein/aus': 'حلقهٔ دوم: روشن/خاموش', 'Anzahl der Blätter $n$': 'تعداد گلبرگ‌ها $n$',
        'Bei 6 Blättern passt alles genau: Der Radius lässt sich sechsmal auf der Kreislinie abtragen. Jeder Bogen um einen der Punkte geht durch den Mittelpunkt und die beiden Nachbarpunkte. Die Blätter berühren sich gerade.':
            'با 6 گلبرگ همه چیز پوره جور می‌آید: شعاع را می‌توان پوره شش بار روی محیط دایره جدا کرد. هر قوس به دور یکی از نقطه‌ها از مرکز و از دو نقطهٔ همسایه می‌گذرد. گلبرگ‌ها درست به هم می‌رسند.',
        // kreisflaecheos8 (Stück = توته; the label of the picture with ÷ and ×, as the formulas of a Dari page show them)
        'Anzahl der Stücke $n$': 'تعداد توته‌ها $n$', 'u : 2 = π · r': 'u ÷ 2 = π × r',
        // zylinderos8 (Kreiszylinder = استوانهٔ دایروی, Hohlzylinder = استوانهٔ میان‌خالی, Mantel = سطح جانبی; the letters A_G, A_M, O, V of the
        // German book; 'Körper', 'Schrägbild', 'Netz', 'Volumen', 'Größe', 'Höhe $h$' as os6, gy5 and gy6)
        'Kreiszylinder': 'استوانهٔ دایروی', 'Hohlzylinder': 'استوانهٔ میان‌خالی', 'Körper': 'جسم', 'Schrägbild': 'تصویر مایل', 'Netz': 'شکل باز شده',
        'Material': 'ماده', 'Radius $r$': 'شعاع $r$', 'Innenradius $r_i$': 'شعاع داخلی $r_i$', 'Höhe $h$': 'ارتفاع $h$',
        'Mantel': 'سطح جانبی', 'Größe': 'کمیت', 'Formel und Wert': 'فورمول و قیمت',
        'Grundfläche (Kreisring)': 'قاعده (حلقهٔ دایروی)', 'Außenmantel': 'سطح جانبی بیرونی', 'Innenmantel': 'سطح جانبی داخلی',
        'Grundfläche': 'مساحت قاعده', 'Oberfläche': 'مساحت تمام سطوح', 'Volumen': 'حجم',
        'Der Mantel ist ein Rechteck: so breit wie der Umfang des Grundkreises, so hoch wie der Zylinder.':
            'سطح جانبی یک مستطیل است: عرض آن به اندازهٔ محیط دایرهٔ قاعده و ارتفاع آن به اندازهٔ ارتفاع استوانه است.',
        'Im Schrägbild wird der Grundkreis zur flachen Ellipse. Verdeckte Linien sind gestrichelt.':
            'در تصویر مایل، دایرهٔ قاعده به یک بیضوی پهن تبدیل می‌شود. خط‌های پنهان نقطه‌چین اند.',
        // zaehlenos8 (Anordnung = ترتیب, Zählprinzip = اصل شمارش, Möglichkeit = امکان; the examples are helper words above)
        'Anordnungen': 'ترتیب‌ها', 'Zählprinzip': 'اصل شمارش', 'Art': 'نوع', 'Anzahl der Personen $n$': 'تعداد اشخاص $n$',
        '1. Ring: Möglichkeiten': 'حلقهٔ 1: امکان‌ها', '2. Ring: Möglichkeiten': 'حلقهٔ 2: امکان‌ها', '3. Ring: Möglichkeiten': 'حلقهٔ 3: امکان‌ها',
        'Vorspeise: Möglichkeiten': 'پیش‌غذا: امکان‌ها', 'Hauptgericht: Möglichkeiten': 'غذای اصلی: امکان‌ها', 'Nachtisch: Möglichkeiten': 'دسر: امکان‌ها',
        'T-Shirt: Möglichkeiten': 'تی‌شرت: امکان‌ها', 'Hose: Möglichkeiten': 'پتلون: امکان‌ها', 'Schuhe: Möglichkeiten': 'بوت: امکان‌ها',
        // stromos8 (Abschlag = پیش‌پرداخت ماهانه, Nachzahlung = پرداخت باقی‌مانده, Guthaben = اضافه‌پرداخت, Grundpreis = فیس اساسی,
        // Arbeitspreis = قیمت مصرف; kWh = کیلووات ساعت, as the Afghan electricity bills write it)
        'Verbrauch im Jahr': 'مصرف در سال', 'Arbeitspreis in ct/kWh': 'قیمت هر کیلووات ساعت به سنت', 'Grundpreis im Monat': 'فیس اساسی در ماه',
        'Abschlag im Monat': 'پیش‌پرداخت ماهانه', 'Kosten': 'مصارف', 'gezahlt': 'پرداخته‌شده',
        'Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge': 'ستون‌ها: مصارف سالانه از قیمت مصرف و فیس اساسی در مقابل پیش‌پرداخت‌های پرداخته‌شده',
        'Arbeitspreis': 'قیمت مصرف', 'Grundpreis': 'فیس اساسی', 'Jahreskosten': 'مصارف سالانه', 'Abschläge': 'پیش‌پرداخت‌ها',
        'Kosten und Abschläge sind genau gleich.': 'مصارف و پیش‌پرداخت‌ها پوره برابر اند.',
        // raumos8 (Verschnitt = ضایعات, Laminat = لمینیت, Eimer = سطل, Anstrich = دست رنگ; 'Länge $a$' and 'Breite $b$' are rules below - os7 has
        // them with «(سانتی‌متر)», these sliders are in metres)
        'Raumhöhe $h$': 'ارتفاع اتاق $h$', 'Türen': 'دروازه‌ها', 'Fenster': 'کلکین‌ها', 'Verschnitt beim Boden': 'ضایعات در فرش کردن کف',
        'Grundriss eines Zimmers und seine vier Wände nebeneinander, mit Türen und Fenstern': 'نقشهٔ کف یک اتاق و چهار دیوار آن پهلوی هم، با دروازه‌ها و کلکین‌ها',
        'Bodenfläche': 'مساحت کف', 'Wandfläche': 'مساحت دیوارها', 'Farbe (2 Anstriche)': 'رنگ (2 دست)', 'Material zusammen': 'مجموع مواد',
        'Luftraum des Zimmers': 'حجم هوای اتاق',
        // fahrrados8 (Kettenblatt = چرخ‌دندهٔ پیشرو, Ritzel = چرخ‌دندهٔ عقب, Übersetzung = نسبت انتقال i, Trittfrequenz = دور پایدل,
        // Kurbelumdrehung = دور پایدل, Zoll = انچ, Reifen = تایر, Felge = رینگ; u for the circumference as the chapters)
        'Reifengröße': 'اندازهٔ تایر', 'Kettenblatt vorn (Zähne)': 'چرخ‌دندهٔ پیشرو (دندانه‌ها)', 'Ritzel hinten (Zähne)': 'چرخ‌دندهٔ عقب (دندانه‌ها)',
        'Trittfrequenz (pro Minute)': 'دور پایدل (در یک دقیقه)', 'Übersetzung': 'نسبت انتقال', 'Radumfang': 'محیط چرخ',
        'Weg pro Kurbelumdrehung': 'مسافه در هر دور پایدل', 'Geschwindigkeit': 'سرعت', 'Kurbelumdrehungen pro km': 'دور پایدل در هر کیلومتر',
        'Vereinfacht ist hier der Raddurchmesser die Zollangabe mal $2{,}54\\,\\text{cm}$. Großes Kettenblatt und kleines Ritzel: schnell, aber schwer zu treten.':
            'برای ساده‌سازی، این‌جا قطر چرخ همان عدد انچ ضرب $2{,}54$ سانتی‌متر گرفته شده است. چرخ‌دندهٔ پیشروی بزرگ و چرخ‌دندهٔ عقب کوچک: تیز، اما پایدل زدن سخت است.',
        // reifenos8
        'Reifen': 'تایر', 'Reifenbreite': 'عرض تایر', 'Raddurchmesser': 'قطر چرخ', 'in Zoll': 'به انچ', 'Umdrehungen pro km': 'دور در هر کیلومتر',
        // (end prs-7)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-7 mathe8-prs:
        // termwertos8
        ['In allen Zeilen derselbe Wert. Die Tabelle beweist es nicht, aber eine Umformung zeigt: Die Terme sind <b>gleichwertig</b>.',
            'در همهٔ سطرها قیمت یکسان است. جدول این را ثبوت نمی‌کند، اما یک تبدیل نشان می‌دهد: این افاده‌ها <b>معادل</b> اند.'],
        // flaecheos8
        ['Ausmultiplizieren: ', 'ضرب کردن در قوس: '], ['Ausklammern, von rechts nach links gelesen: $', 'بیرون کشیدن جزء ضربی مشترک، یعنی همان معادله از آخر به اول: $'],
        ['Vom ganzen Rechteck $a \\cdot b$ wird der schraffierte Streifen $a \\cdot c$ abgezogen.', 'از تمام مستطیل $a \\cdot b$ نوار خط‌خوردهٔ $a \\cdot c$ کم می‌شود.'],
        ['Das ganze Rechteck ist so groß wie seine beiden Teile zusammen.', 'تمام مستطیل به اندازهٔ هر دو حصهٔ آن با هم است.'],
        [' Jeder Summand in der Klammer wird mit dem Faktor $a$ multipliziert.', ' هر جزء جمع داخل قوس در جزء ضربی $a$ ضرب می‌شود.'],
        // linearos8 (after the point rule of js/buch-prs.js the point is (0; 0) already)
        ['Der Graph verläuft <b>waagerecht</b>.', 'گراف <b>افقی</b> است.'],
        ['Jede Stelle ist eine Nullstelle.', 'هر قیمت x یک صفر تابع است.'], ['Es gibt keine Nullstelle.', 'تابع صفر ندارد.'],
        ['Nullstelle (türkis): $0 = ', 'صفر تابع (فیروزه‌ای): $0 = '], ['$, also $x_0 = ', '$، پس $x_0 = '],
        ['Schnittpunkt mit der y-Achse (weiß): $', 'نقطهٔ تقاطع با محور y (سفید): $'],
        ['Der Graph ist eine Gerade durch den Ursprung $(0; 0)$.', 'گراف یک خط مستقیم است که از مبدأ $(0; 0)$ می‌گذرد.'],
        // lgsgrafos8 (after the point rule of js/buch-prs.js the point is (0; n) already; L = ست حل, the letter of the German book)
        ['<b>Schritt 1:</b> Beide Gleichungen nach $y$ umstellen: $y = ', '<b>قدم 1:</b> هر دو معادله را نسبت به $y$ حل کنید: $y = '], ['$ und $y = ', '$ و $y = '],
        ['<b>Schritt 2:</b> Beide Geraden zeichnen: Start bei $(0; n)$, dann mit dem Steigungsdreieck weiter.',
            '<b>قدم 2:</b> هر دو خط را رسم کنید: از $(0; n)$ شروع کنید، بعد با مثلث میل ادامه دهید.'],
        ['<b>Schritt 3:</b> Schnittpunkt ablesen: $S(', '<b>قدم 3:</b> نقطهٔ تقاطع را بخوانید: $S('], ['$. Probe: $', '$. امتحان: $'],
        ['Genau eine Lösung: $L', 'پوره یک حل: $L'],
        ['<b>Schritt 3:</b> Beide Gleichungen beschreiben <b>dieselbe Gerade</b>. Jeder Punkt auf ihr erfüllt beide Gleichungen.',
            '<b>قدم 3:</b> هر دو معادله <b>همان یک خط</b> را نشان می‌دهند. هر نقطهٔ روی آن در هر دو معادله صدق می‌کند.'],
        ['Unendlich viele Lösungen.', 'بی‌نهایت حل.'],
        ['<b>Schritt 3:</b> Gleiche Steigung, verschiedene y-Achsenabschnitte: Die Geraden sind <b>parallel</b> und schneiden sich nie.',
            '<b>قدم 3:</b> میل یکسان، عرض از مبدأ مختلف: خط‌ها <b>موازی</b> اند و هرگز یکدیگر را قطع نمی‌کنند.'],
        ['Keine Lösung: $L', 'حل ندارد: $L'],
        // tarifos8
        ['Tarif A: $y = ', 'تعرفهٔ A: $y = '], ['Tarif B: $y = ', 'تعرفهٔ B: $y = '],
        ['($x$ in Minuten, $y$ in €)', '($x$ به دقیقه، $y$ به یورو)'], ['($x$ in kWh im Jahr, $y$ in €)', '($x$ به کیلووات ساعت در سال، $y$ به یورو)'],
        ['($x$ in Kilometer, $y$ in €)', '($x$ به کیلومتر، $y$ به یورو)'],
        ['Beide Tarife kosten gleich viel pro Einheit, die Geraden sind parallel. ', 'قیمت هر دو تعرفه برای هر واحد یکسان است، خط‌ها موازی اند. '],
        ['Die Tarife sind gleich teuer.', 'قیمت هر دو تعرفه برابر است.'],
        ['Gleichsetzen: $', 'برابر قرار دادن: $'], ['$ ergibt $x \\approx ', '$ نتیجه می‌دهد $x \\approx '],
        // rosetteos8
        ['Jedes Blatt besteht aus zwei Kreisbögen mit dem Radius $r$ vom Mittelpunkt zu einem Punkt auf der Kreislinie. ',
            'هر گلبرگ از دو قوس دایره با شعاع $r$ از مرکز تا یک نقطه روی محیط دایره ساخته شده است. '],
        ['Weil jedes Blatt $60^\\circ$ breit ist, bleiben bei weniger als 6 Blättern Lücken.', 'چون هر گلبرگ $60^\\circ$ پهنا دارد، با کمتر از 6 گلبرگ خالیگاه باقی می‌ماند.'],
        ['Weil jedes Blatt $60^\\circ$ breit ist, überlappen sich die Blätter bei mehr als 6.', 'چون هر گلبرگ $60^\\circ$ پهنا دارد، با بیشتر از 6 گلبرگ، گلبرگ‌ها روی هم می‌افتند.'],
        // kreisflaecheos8
        ['seine Länge ist der halbe Umfang $\\dfrac{u}{2} = \\pi \\cdot r$. Je mehr Stücke, desto genauer stimmt es:',
            'و طول آن نصف محیط، یعنی $\\dfrac{u}{2} = \\pi \\cdot r$ است. هر قدر توته‌ها بیشتر باشند، به همان اندازه دقیق‌تر است:'],
        // zylinderos8: the mass row
        ['Masse (Holz, $', 'کتله (چوب، $'], ['Masse (Aluminium, $', 'کتله (المونیم، $'], ['Masse (Stahl, $', 'کتله (فولاد، $'],
        // zaehlenos8
        ['Das sind zu viele, um sie alle aufzuschreiben. Bei 4 Personen sind es noch 24.', 'این‌ها زیادتر از آن اند که همه را بنویسیم. با 4 شخص هنوز 24 ترتیب است.'],
        ['Die Wahrscheinlichkeit, dass eine zufällige Sitzordnung genau die alphabetische ist: $', 'احتمال اینکه یک ترتیب نشستن تصادفی پوره ترتیب الفبایی باشد: $'],
        ['Vorspeise: ', 'پیش‌غذا: '], ['Hauptgericht: ', 'غذای اصلی: '], ['Nachtisch: ', 'دسر: '], ['T-Shirt: ', 'تی‌شرت: '], ['Hose: ', 'پتلون: '], ['Schuhe: ', 'بوت: '],
        ['Für jede Wahl im ersten Schritt gibt es alle Möglichkeiten des zweiten, für jede dieser Kombinationen alle des dritten: Die Anzahlen werden multipliziert.',
            'برای هر انتخاب در قدم اول همهٔ امکان‌های قدم دوم هست، و برای هر کدام از این ترکیب‌ها همهٔ امکان‌های قدم سوم: تعدادها با هم ضرب می‌شوند.'],
        [' Wer die Kombination rät, trifft beim ersten Versuch mit der Wahrscheinlichkeit $', ' کسی که رمز را حدس می‌زند، در کوشش اول با احتمال $'],
        // stromos8 (the money left the formula already: "$126{,}00$ یورو")
        ['<b>Nachzahlung</b>: $', '<b>پرداخت باقی‌مانده</b>: $'], ['. Die Abschläge waren zu niedrig.', '. پیش‌پرداخت‌ها کم بودند.'],
        ['<b>Guthaben</b>: $', '<b>اضافه‌پرداخت</b>: $'], [' werden zurückgezahlt.', ' پس داده می‌شود.'],
        // reifenos8
        ['Aufschrift auf dem Reifen: ', 'نوشتهٔ روی تایر: '], [' (Breite in mm, dann Felgendurchmesser in mm)', ' (اول عرض به ملی‌متر، بعد قطر رینگ به ملی‌متر)'],
        // (end prs-7)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-7 mathe8-prs:
        // termwertos8: "Für $x = …$ ist $3(x + 2) = …$" / "und $…$." on the second line, the verdict and "Dass sie in 3 Zeilen übereinstimmen, reicht nicht."
        [/Für \$x = ([^$]+)\$ sind die Werte verschieden: Die Terme sind <b>nicht gleichwertig<\/b>\./g, (m, x) => 'برای $x = ' + x + '$ قیمت‌ها فرق دارند: این افاده‌ها <b>معادل نیستند</b>.'],
        [/ Dass sie in (\d+) Zeilen? übereinstimmen, reicht nicht\./g, (m, n) => ' اینکه در ' + n + ' سطر برابر اند، کافی نیست.'],
        [/Für \$x = ([^$]+)\$ ist \$/g, (m, x) => 'برای $x = ' + x + '$ داریم: $'],
        [/(<p style="margin:4px 0 0">)und \$/g, (m, p) => p + 'و $'],
        // flaecheos8: "Probe mit $x = 5$: $3 \cdot (5 + 2) = 21$ und $3 \cdot 5 + 6 = 21$."
        [/Probe mit \$x = ([^$]+)\$: (\$[^$]+\$) und (\$[^$]+\$)\./g, (m, x, a, b) => 'امتحان با $x = ' + x + '$: ' + a + ' و ' + b + '.'],
        // linearos8: the trend sentence
        [/Der Graph <b>steigt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach oben\./g, (m, v) => 'گراف <b>بالا می‌رود</b>: اگر 1 واحد به راست بروید، ' + v + ' واحد بالا می‌رود.'],
        [/Der Graph <b>fällt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach unten\./g, (m, v) => 'گراف <b>پایین می‌آید</b>: اگر 1 واحد به راست بروید، ' + v + ' واحد پایین می‌آید.'],
        // tarifos8: the verdicts ("Bis etwa 100 min …" with the Dari unit), the money after the break-even formula
        [/\$\. Dann kosten beide etwa \$([^$]*?)\\,\\text\{€\}\$\./g, (m, v) => '$. آن وقت قیمت هر دو تقریباً $' + v + '$ یورو است.'],
        [/Die Geraden schneiden sich nicht bei positivem Verbrauch: Tarif ([AB]) ist immer günstiger\./g, (m, t) => 'خط‌ها در مصرف مثبت یکدیگر را قطع نمی‌کنند: تعرفهٔ ' + t + ' همیشه ارزان‌تر است.'],
        [/Tarif ([AB]) ist immer günstiger\./g, (m, t) => 'تعرفهٔ ' + t + ' همیشه ارزان‌تر است.'],
        [/Bis etwa ([\d.,\u202f\u00a0 ]+?) (min|kWh|km) ist Tarif ([AB]) günstiger, darüber Tarif ([AB])\./g,
            (m, x, u, a, b) => 'تا تقریباً ' + x + ' ' + ({ min: 'دقیقه', kWh: 'کیلووات ساعت', km: 'کیلومتر' })[u] + ' تعرفهٔ ' + a + ' ارزان‌تر است، بالاتر از آن تعرفهٔ ' + b + '.'],
        // rosetteos8: the label of the picture and "Die Punkte teilen den Kreis in 5 gleiche Teile von je $72^\circ$. "
        [/Rosette mit (\d+) Blättern, mit dem Zirkel konstruiert/g, (m, n) => 'گل‌نقش با ' + n + ' گلبرگ، رسم‌شده با پرکار'],
        [/Die Punkte teilen den Kreis in (\d+) gleiche Teile von je \$([^$]+)\$\. /g, (m, n, a) => 'نقطه‌ها دایره را به ' + n + ' حصهٔ مساوی، هر کدام $' + a + '$، تقسیم می‌کنند. '],
        // kreisflaecheos8: the label of the picture and the sentence with the number of pieces
        [/Ein Kreis in (\d+) Stücke geschnitten und die Stücke abwechselnd nebeneinandergelegt/g, (m, n) => 'یک دایره که به ' + n + ' توته بریده شده و توته‌ها به نوبت پهلوی هم گذاشته شده‌اند'],
        [/Die (\d+) Stücke bilden fast ein Rechteck\. Seine Höhe ist fast der Radius \$r\$ \(hier \$([^$]*)\\,\\%\$ von \$r\$\), /g,
            (m, n, p) => n + ' توته تقریباً یک مستطیل می‌سازند. ارتفاع آن تقریباً شعاع $r$ است (این‌جا $' + p + '\\,\\%$ از $r$)، '],
        // zylinderos8: the picture's label (before the unit rules below)
        [/(Hohlzylinder|Kreiszylinder) mit dem Radius ([\d,]+) cm und der Höhe ([\d,]+) cm/g,
            (m, k, r, h) => (k === 'Hohlzylinder' ? 'استوانهٔ میان‌خالی' : 'استوانهٔ دایروی') + ' با شعاع ' + r + ' سانتی‌متر و ارتفاع ' + h + ' سانتی‌متر'],
        // zaehlenos8: "3 Personen auf 3 Plätzen: …", the rings in the summary line, the number with its noun (after a number Dari keeps the singular)
        [/(\d+) Personen auf (\d+) Plätzen: Für den ersten Platz gibt es (\d+) Möglichkeiten, für den zweiten noch (\d+), und so weiter bis zum letzten Platz\./g,
            (m, a, b, c, d) => a + ' شخص روی ' + b + ' چوکی: برای چوکی اول ' + c + ' امکان هست، برای چوکی دوم هنوز ' + d + ' امکان، و همین‌طور تا چوکی آخر.'],
        [/([123])\. Ring: /g, (m, n) => 'حلقهٔ ' + n + ': '],
        [/ = ([^$]+)\$ (Kombinationen|Menüs|Outfits)/g, (m, x, w) => ' = ' + x + '$ ' + ({ Kombinationen: 'ترکیب', Menüs: 'مینو', Outfits: 'دست لباس' })[w]],
        // stromos8: the new instalment
        [/ Ein passender neuer Abschlag wäre etwa \$([^$]*?)\\,\\text\{€\}\$ im Monat\./g, (m, v) => ' یک پیش‌پرداخت ماهانهٔ مناسب تقریباً $' + v + '$ یورو می‌بود.'],
        // raumos8: the sliders in metres, the unrolled walls, the waste, the packs and tins, the note with the prices
        [/(^|>)Länge \$a\$(?=<|$)/g, '$1طول $$a$$'], [/(^|>)Breite \$b\$(?=<|$)/g, '$1عرض $$b$$'],
        [/Wände abgewickelt: ([\d,]+) m lang, ([\d,]+) m hoch/g, (m, a, b) => 'دیوارها باز شده: طول ' + a + ' متر، ارتفاع ' + b + ' متر'],
        [/(<td>)mit (\d+)[  ]?% Verschnitt(<\/td>)/g, (m, a, n, b) => a + 'با ' + n + '٪ ضایعات' + b],
        // (the cells with packs and tins read right to left, so their arrows turn round: «←», as in every Dari line)
        [/\$ → (\d+) Pakete zu \$([^$]*)\$ → \$/g, (m, n, a) => '$ ← ' + n + ' بسته، هر کدام $' + a + '$ ← $'],
        [/\\,\\ell\$ → (\d+) Eimer zu 5 ℓ → \$/g, (m, n) => '\\,\\text{لیتر}$ ← ' + n + ' سطل، هر کدام 5 لیتر ← $'],
        [/Annahmen: Laminat im Paket zu ([\d,]+) m² für 21,90 €, Tür 1,8 m², Fenster 1,56 m², 1 ℓ Farbe reicht für 7 m², Eimer zu 5 ℓ für 24,95 €\. Pakete und Eimer gibt es nur ganz: Es wird aufgerundet\./g,
            (m, p) => 'فرض‌ها: لمینیت در بسته‌های ' + p + ' متر مربع به قیمت 21,90 یورو، دروازه 1,8 متر مربع، کلکین 1,56 متر مربع، 1 لیتر رنگ برای 7 متر مربع بس است، سطل 5 لیتری به قیمت 24,95 یورو. بسته‌ها و سطل‌ها فقط پوره فروخته می‌شوند: به بالا تقریب می‌شود.'],
        // fahrrados8: the chain drive and the labels in its picture
        [/Kettenantrieb: Kettenblatt mit (\d+) Zähnen, Ritzel mit (\d+) Zähnen und das Hinterrad/g,
            (m, a, b) => 'انتقال زنجیری: چرخ‌دندهٔ پیشرو با ' + a + ' دندانه، چرخ‌دندهٔ عقب با ' + b + ' دندانه و چرخ عقب'],
        [/>Kettenblatt (\d+)</g, '>چرخ‌دندهٔ پیشرو $1<'], [/>Ritzel (\d+)</g, '>چرخ‌دندهٔ عقب $1<'],
        // reifenos8: the wheel in the picture, the remark on the inch size
        [/Laufrad mit Felge (\d+) mm und Reifen (\d+) mm breit/g, (m, a, b) => 'چرخ با رینگ ' + a + ' ملی‌متر و تایر به عرض ' + b + ' ملی‌متر'],
        [/Die Zollangabe ist eher ein Name: Ein „(\d+)-Zoll-Rad“ hat hier \$([^$]*)\$ Zoll\. Genauer ist die Millimeterangabe\./g,
            (m, z, v) => 'اندازه به انچ بیشتر یک نام است: یک «چرخ ' + z + ' انچ» این‌جا $' + v + '$ انچ است. اندازه به ملی‌متر دقیق‌تر است.'],
        // fahrrados8, reifenos8: "28 Zoll" on the buttons
        [/(\d+) Zoll\b/g, '$1 انچ'],
        // reifenos8, raumos8: a division inside the formula of a table cell is ÷ (notation.md): "$700 : 25{,}4$", "\text{m}^2 : 7"
        [/<td>\$[^$]*\$/g, c => c.replace(/ : /g, ' \\div ')],
        // the units of the os8 widgets, spelled out in Afghan Dari (notation.md). Scoped to what the os8 widgets write (their table cells,
        // the electricity result, their sliders and picture labels), so that the units of other modules on the same page (gy7, gy8 …)
        // reach their own dictionaries unchanged. In a table cell the units stay in the formula as \text{…} with a left-to-right mark:
        // the cell then runs left to right like a line of mathematics ("$A_G = \pi r^2$ $\approx 28{,}27\,\text{سانتی‌متر مربع}$"); the mark
        // is a precaution for the numbers after a Dari word (a test showed KaTeX keeping the order without it)
        ...(() => {
            const U = { 'mm': 'ملی‌متر', 'cm': 'سانتی‌متر', 'dm': 'دسی‌متر', 'km': 'کیلومتر', 'm': 'متر', 'kg': 'کیلوگرام', 'g': 'گرام', 'h': 'ساعت', 'min': 'دقیقه', '€': 'یورو', 'kWh': 'کیلووات ساعت' };
            const pw = p => p === '²' || p === '^2' ? ' مربع' : p === '³' || p === '^3' ? ' مکعب' : '';
            const LRM = '\u200e';
            return [
                [/<td>[^<]*<\/td>/g, c => c
                    .replace(/\\tfrac\{\\text\{(g|m|km)\}\}\{\\text\{(cm|min|h)\}(\^3)?\}/g, (m, a, b, p) => '\\tfrac{\\text{' + U[a] + LRM + '}}{\\text{' + U[b] + pw(p) + LRM + '}}')
                    .replace(/\\text\{ ?(mm|cm|dm|km|m|kg|g|€)\}(\^[23])?/g, (m, u, p) => '\\text{' + U[u] + pw(p) + LRM + '}')
                    .replace(/\\,\\ell(?![A-Za-z])/g, '\\,\\text{لیتر' + LRM + '}')],
                // stromos8: the money of the result leaves the formula ("<b>پرداخت باقی‌مانده</b>: $126{,}00$ یورو")
                [/(<b>(?:Nachzahlung|Guthaben)<\/b>: \$[^$]*?)\\,\\text\{€\}\$/g, (m, a) => a + '$ یورو'],
                // the value of a slider ("3 cm", "4,2 m", "2500 kWh", "37 mm") stays on one line: no-break space before the unit
                [/^([\d,]+) (mm|cm|m|kWh)$/, (m, n, u) => n + '\u00a0' + U[u].replace(/ /g, '\u00a0')],
                // the labels in the pictures of raumos8 and reifenos8: "a = 4,2 m", "d = 696 mm", "37 mm"
                [/(<text[^>]*>)([^<]*?\d) (mm|cm|m)(<\/text>)/g, (m, a, t, u, b) => a + t + ' ' + U[u] + b],
            ];
        })(),
        // (end prs-7)
    ]
});
