/* js/buch-ar/os8.js — Arabic for the widgets of js/buch-os8.js.
 * Loaded by the Arabic editions right after js/buch-os8.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/os8.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('os8', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-7 mathe8-ar:
        // the helpers of the module (outside every widget; check.mjs os8/*): the materials of zylinderos8 (RHO; Stahl = فولاذ),
        // the three examples of tarifos8 (TARIFE: Handy = الهاتف المحمول, Strom = الكهرباء, Carsharing = مشاركة السيارات;
        // kWh = كيلوواط ساعة) and of zaehlenos8 (ZAEHL: Zahlenschloss = قفل رقمي, Ring = حلقة, Menü = وجبة, Outfit = طقم ملابس)
        'Holz': 'الخشب', 'Aluminium': 'الألومنيوم', 'Stahl': 'الفولاذ',
        'Handy': 'الهاتف المحمول', 'Minuten': 'الدقائق', '€ pro Minute': 'يورو لكل دقيقة', 'Strom': 'الكهرباء', 'kWh im Jahr': 'كيلوواط ساعة في السنة',
        '€ pro kWh': 'يورو لكل كيلوواط ساعة', 'Carsharing': 'مشاركة السيارات', 'Kilometer': 'الكيلومترات', '€ pro km': 'يورو لكل كم',
        'Zahlenschloss': 'قفل رقمي', '1. Ring': 'الحلقة 1', '2. Ring': 'الحلقة 2', '3. Ring': 'الحلقة 3', 'Kombinationen': 'التركيبات',
        'Menü': 'وجبة', 'Vorspeise': 'المقبّلات', 'Hauptgericht': 'الطبق الرئيسي', 'Nachtisch': 'الحلوى', 'Menüs': 'الوجبات',
        'Outfit': 'طقم ملابس', 'T-Shirt': 'القميص', 'Hose': 'البنطال', 'Schuhe': 'الحذاء', 'Outfits': 'الأطقم',
        // titelbildos8
        'Titelbild: zwei sich schneidende Geraden, ein Kreiszylinder im Schrägbild, eine zentrische Streckung, ein Baumdiagramm und ein Kettenblatt':
            'صورة الغلاف: مستقيمان متقاطعان، وأسطوانة دائرية بالرسم المائل، وتحاكٍ، ومخطط شجري، وترس دراجة أمامي',
        // termwertos8 (Term = المقدار الجبري, gleichwertig = متكافئ; the sentences with "Für $x = …$" are rules below)
        'Termpaar': 'زوج المقادير', 'Einsetzen: $x$': 'التعويض: $x$',
        // flaecheos8 (Ausmultiplizieren = فك الأقواس, Ausklammern = إخراج العامل المشترك)
        'Term': 'المقدار الجبري', 'Darstellung': 'التمثيل', 'mit Zahlen': 'بالأعداد', 'mit x': 'بالمتغيّر x',
        'Faktor $a$': 'العامل $a$', 'Länge $b$': 'الطول $b$', 'Länge $c$': 'الطول $c$',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b plus c)': 'مستطيل ارتفاعه a، مقسوم إلى جزأين: a ضرب (b زائد c)',
        'Rechteck mit der Höhe a, aufgeteilt in zwei Teile: a mal (b minus c)': 'مستطيل ارتفاعه a، مقسوم إلى جزأين: a ضرب (b ناقص c)',
        // linearos8 (Steigung = الميل m, y-Achsenabschnitt = المقطع الصادي n: the letters of the widget; the canvas label "m = 2" stays)
        'Steigung $m$': 'الميل $m$', 'y-Achsenabschnitt $n$': 'المقطع الصادي $n$',
        'Graph einer proportionalen Funktion mit Steigungsdreieck': 'التمثيل البياني لدالة تناسب طردي مع مثلث الميل',
        'Graph einer linearen Funktion mit Steigungsdreieck': 'التمثيل البياني لدالة خطية مع مثلث الميل',
        // lgsgrafos8 ('Nächster Schritt', 'Von vorn', 'Alle Schritte' as gy5 and os5)
        'Gleichungssystem': 'نظام المعادلات', 'Nächster Schritt': 'الخطوة التالية', 'Von vorn': 'من البداية', 'Alle Schritte': 'كل الخطوات',
        'Zwei Geraden eines Gleichungssystems im Koordinatensystem': 'مستقيما نظام معادلات في المستوى الإحداثي',
        // tarifos8 (Tarif = التعرفة, Grundgebühr = الرسم الأساسي; the tariffs keep the Latin A and B of the lines on the canvas; the units of the x axis)
        'Tarif A: Grundgebühr': 'التعرفة A: الرسم الأساسي', 'Tarif B: Grundgebühr': 'التعرفة B: الرسم الأساسي',
        'Tarif A: € pro Minute': 'التعرفة A: يورو لكل دقيقة', 'Tarif B: € pro Minute': 'التعرفة B: يورو لكل دقيقة',
        'Tarif A: € pro kWh': 'التعرفة A: يورو لكل كيلوواط ساعة', 'Tarif B: € pro kWh': 'التعرفة B: يورو لكل كيلوواط ساعة',
        'Tarif A: € pro km': 'التعرفة A: يورو لكل كم', 'Tarif B: € pro km': 'التعرفة B: يورو لكل كم',
        'Kosten der Tarife A und B in Abhängigkeit vom Verbrauch': 'تكلفة التعرفتين A وB بحسب الاستهلاك',
        'min': 'دقيقة', 'kWh': 'كيلوواط ساعة', 'km': 'كم', '€': 'يورو',
        // lgsgrafos8, tarifos8, zaehlenos8: the seg labels
        'Beispiel 1': 'المثال 1', 'Beispiel 2': 'المثال 2', 'Beispiel 3': 'المثال 3', 'Beispiel 4': 'المثال 4', 'Beispiel 5': 'المثال 5',
        // rosetteos8 (Rosette = وردة زخرفية, Blatt = بتلة, Zirkel = الفرجار)
        'Hilfslinien ein/aus': 'خطوط المساعدة: إظهار/إخفاء', 'Zweiter Ring ein/aus': 'الحلقة الثانية: إظهار/إخفاء', 'Anzahl der Blätter $n$': 'عدد البتلات $n$',
        'Bei 6 Blättern passt alles genau: Der Radius lässt sich sechsmal auf der Kreislinie abtragen. Jeder Bogen um einen der Punkte geht durch den Mittelpunkt und die beiden Nachbarpunkte. Die Blätter berühren sich gerade.':
            'مع 6 بتلات يتطابق كل شيء تمامًا: يمكن نقل نصف القطر على محيط الدائرة ست مرات بالضبط. كل قوس حول إحدى النقاط يمر بالمركز وبالنقطتين المجاورتين. والبتلات تتلامس تمامًا.',
        // kreisflaecheos8 (Stück = قطعة; the label of the picture with ÷ and ×, as the formulas of an Arabic page show them)
        'Anzahl der Stücke $n$': 'عدد القطع $n$', 'u : 2 = π · r': 'u ÷ 2 = π × r',
        // zylinderos8 (Kreiszylinder = أسطوانة دائرية, Hohlzylinder = أسطوانة مجوّفة, Mantel = السطح الجانبي; the letters A_G, A_M, O, V of the
        // German book; 'Körper' as os6, 'Schrägbild', 'Netz', 'Volumen', 'Größe' as gy5 - check.mjs allows one Arabic per German word)
        'Kreiszylinder': 'أسطوانة دائرية', 'Hohlzylinder': 'أسطوانة مجوّفة', 'Körper': 'المجسّم', 'Schrägbild': 'الرسم المائل', 'Netz': 'الشبكة',
        'Material': 'المادة', 'Radius $r$': 'نصف القطر $r$', 'Innenradius $r_i$': 'نصف القطر الداخلي $r_i$', 'Höhe $h$': 'الارتفاع $h$',
        'Mantel': 'السطح الجانبي', 'Größe': 'الكمية', 'Formel und Wert': 'الصيغة والقيمة',
        'Grundfläche (Kreisring)': 'القاعدة (حلقة دائرية)', 'Außenmantel': 'السطح الجانبي الخارجي', 'Innenmantel': 'السطح الجانبي الداخلي',
        'Grundfläche': 'مساحة القاعدة', 'Oberfläche': 'المساحة الكلية', 'Volumen': 'الحجم',
        'Der Mantel ist ein Rechteck: so breit wie der Umfang des Grundkreises, so hoch wie der Zylinder.':
            'السطح الجانبي مستطيل: عرضه يساوي محيط دائرة القاعدة، وارتفاعه يساوي ارتفاع الأسطوانة.',
        'Im Schrägbild wird der Grundkreis zur flachen Ellipse. Verdeckte Linien sind gestrichelt.':
            'في الرسم المائل تصبح دائرة القاعدة قطعًا ناقصًا مسطّحًا. والخطوط المخفية متقطّعة.',
        // zaehlenos8 (Anordnung = ترتيب, Zählprinzip = مبدأ العدّ, Möglichkeit = إمكانية; the examples are helper words above)
        'Anordnungen': 'الترتيبات', 'Zählprinzip': 'مبدأ العدّ', 'Art': 'النوع', 'Anzahl der Personen $n$': 'عدد الأشخاص $n$',
        '1. Ring: Möglichkeiten': 'الحلقة 1: عدد الإمكانات', '2. Ring: Möglichkeiten': 'الحلقة 2: عدد الإمكانات', '3. Ring: Möglichkeiten': 'الحلقة 3: عدد الإمكانات',
        'Vorspeise: Möglichkeiten': 'المقبّلات: عدد الإمكانات', 'Hauptgericht: Möglichkeiten': 'الطبق الرئيسي: عدد الإمكانات', 'Nachtisch: Möglichkeiten': 'الحلوى: عدد الإمكانات',
        'T-Shirt: Möglichkeiten': 'القميص: عدد الإمكانات', 'Hose: Möglichkeiten': 'البنطال: عدد الإمكانات', 'Schuhe: Möglichkeiten': 'الحذاء: عدد الإمكانات',
        // stromos8 (Abschlag = الدفعة المسبقة, Nachzahlung = دفعة إضافية, Guthaben = مبلغ مسترد, Grundpreis = السعر الأساسي,
        // Arbeitspreis = سعر الاستهلاك; kWh = كيلوواط ساعة, as the Arab electricity bills write it)
        'Verbrauch im Jahr': 'الاستهلاك في السنة', 'Arbeitspreis in ct/kWh': 'سعر الاستهلاك بالسنت لكل كيلوواط ساعة', 'Grundpreis im Monat': 'السعر الأساسي في الشهر',
        'Abschlag im Monat': 'الدفعة المسبقة في الشهر', 'Kosten': 'التكاليف', 'gezahlt': 'المدفوع',
        'Balken: Jahreskosten aus Arbeitspreis und Grundpreis gegen die gezahlten Abschläge': 'أعمدة: التكاليف السنوية من سعر الاستهلاك والسعر الأساسي مقابل الدفعات المسبقة المدفوعة',
        'Arbeitspreis': 'سعر الاستهلاك', 'Grundpreis': 'السعر الأساسي', 'Jahreskosten': 'التكاليف السنوية', 'Abschläge': 'الدفعات المسبقة',
        'Kosten und Abschläge sind genau gleich.': 'التكاليف والدفعات المسبقة متساوية تمامًا.',
        // raumos8 (Verschnitt = الهدر, Laminat = اللامينيت, Eimer = سطل, Anstrich = طبقة دهان; 'Länge $a$' and 'Breite $b$' are rules below -
        // these sliders are in metres)
        'Raumhöhe $h$': 'ارتفاع الغرفة $h$', 'Türen': 'الأبواب', 'Fenster': 'النوافذ', 'Verschnitt beim Boden': 'الهدر في الأرضية',
        'Grundriss eines Zimmers und seine vier Wände nebeneinander, mit Türen und Fenstern': 'مسقط أفقي لغرفة وجدرانها الأربعة جنبًا إلى جنب، مع الأبواب والنوافذ',
        'Bodenfläche': 'مساحة الأرضية', 'Wandfläche': 'مساحة الجدران', 'Farbe (2 Anstriche)': 'الدهان (طبقتان)', 'Material zusammen': 'مجموع المواد',
        'Luftraum des Zimmers': 'حجم هواء الغرفة',
        // fahrrados8 (Kettenblatt = الترس الأمامي, Ritzel = الترس الخلفي, Übersetzung = نسبة النقل i, Trittfrequenz = معدّل الدوس,
        // Kurbelumdrehung = دورة الدوّاسة, Zoll = بوصة, Reifen = الإطار, Felge = الطوق; u for the circumference as the chapters)
        'Reifengröße': 'مقاس الإطار', 'Kettenblatt vorn (Zähne)': 'الترس الأمامي (الأسنان)', 'Ritzel hinten (Zähne)': 'الترس الخلفي (الأسنان)',
        'Trittfrequenz (pro Minute)': 'معدّل الدوس (في الدقيقة)', 'Übersetzung': 'نسبة النقل', 'Radumfang': 'محيط العجلة',
        'Weg pro Kurbelumdrehung': 'المسافة لكل دورة دوّاسة', 'Geschwindigkeit': 'السرعة', 'Kurbelumdrehungen pro km': 'دورات الدوّاسة لكل كم',
        'Vereinfacht ist hier der Raddurchmesser die Zollangabe mal $2{,}54\\,\\text{cm}$. Großes Kettenblatt und kleines Ritzel: schnell, aber schwer zu treten.':
            'للتبسيط نأخذ هنا قطر العجلة مساويًا لعدد البوصات مضروبًا في $2{,}54$ سم. ترس أمامي كبير وترس خلفي صغير: سرعة عالية، لكن الدوس صعب.',
        // reifenos8
        'Reifen': 'الإطار', 'Reifenbreite': 'عرض الإطار', 'Raddurchmesser': 'قطر العجلة', 'in Zoll': 'بالبوصة', 'Umdrehungen pro km': 'عدد الدورات لكل كم',
        // (end ar-7)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-7 mathe8-ar:
        // termwertos8
        ['In allen Zeilen derselbe Wert. Die Tabelle beweist es nicht, aber eine Umformung zeigt: Die Terme sind <b>gleichwertig</b>.',
            'القيمة نفسها في كل الصفوف. الجدول لا يبرهن ذلك، لكن التحويل يبيّن: المقداران <b>متكافئان</b>.'],
        // flaecheos8
        ['Ausmultiplizieren: ', 'فك الأقواس: '], ['Ausklammern, von rechts nach links gelesen: $', 'إخراج العامل المشترك، أي المعادلة نفسها مقروءة بالعكس: $'],
        ['Vom ganzen Rechteck $a \\cdot b$ wird der schraffierte Streifen $a \\cdot c$ abgezogen.', 'من المستطيل كله $a \\cdot b$ نطرح الشريط المظلَّل $a \\cdot c$.'],
        ['Das ganze Rechteck ist so groß wie seine beiden Teile zusammen.', 'مساحة المستطيل كله تساوي مجموع مساحتي جزأيه.'],
        [' Jeder Summand in der Klammer wird mit dem Faktor $a$ multipliziert.', ' كل حدّ داخل القوس يُضرب في العامل $a$.'],
        // linearos8 (after the point rule of js/buch-ar.js the point is (0; 0) already)
        ['Der Graph verläuft <b>waagerecht</b>.', 'التمثيل البياني <b>أفقي</b>.'],
        ['Jede Stelle ist eine Nullstelle.', 'كل قيمة لـx صفرٌ للدالة.'], ['Es gibt keine Nullstelle.', 'لا توجد أصفار للدالة.'],
        ['Nullstelle (türkis): $0 = ', 'صفر الدالة (فيروزي): $0 = '], ['$, also $x_0 = ', '$، إذن $x_0 = '],
        ['Schnittpunkt mit der y-Achse (weiß): $', 'نقطة التقاطع مع محور الصادات (أبيض): $'],
        ['Der Graph ist eine Gerade durch den Ursprung $(0; 0)$.', 'التمثيل البياني مستقيم يمر بنقطة الأصل $(0; 0)$.'],
        // lgsgrafos8 (after the point rule of js/buch-ar.js the point is (0; n) already; L = مجموعة الحل, the letter of the German book)
        ['<b>Schritt 1:</b> Beide Gleichungen nach $y$ umstellen: $y = ', '<b>الخطوة 1:</b> حلّ المعادلتين بالنسبة إلى $y$: $y = '], ['$ und $y = ', '$ و$y = '],
        ['<b>Schritt 2:</b> Beide Geraden zeichnen: Start bei $(0; n)$, dann mit dem Steigungsdreieck weiter.',
            '<b>الخطوة 2:</b> ارسم المستقيمين: ابدأ من $(0; n)$، ثم تابع بمثلث الميل.'],
        ['<b>Schritt 3:</b> Schnittpunkt ablesen: $S(', '<b>الخطوة 3:</b> اقرأ نقطة التقاطع: $S('], ['$. Probe: $', '$. التحقق: $'],
        ['Genau eine Lösung: $L', 'حل واحد فقط: $L'],
        ['<b>Schritt 3:</b> Beide Gleichungen beschreiben <b>dieselbe Gerade</b>. Jeder Punkt auf ihr erfüllt beide Gleichungen.',
            '<b>الخطوة 3:</b> المعادلتان تصفان <b>المستقيم نفسه</b>. كل نقطة عليه تحقّق المعادلتين.'],
        ['Unendlich viele Lösungen.', 'عدد لا نهائي من الحلول.'],
        ['<b>Schritt 3:</b> Gleiche Steigung, verschiedene y-Achsenabschnitte: Die Geraden sind <b>parallel</b> und schneiden sich nie.',
            '<b>الخطوة 3:</b> الميل نفسه ومقطعان صاديان مختلفان: المستقيمان <b>متوازيان</b> ولا يتقاطعان أبدًا.'],
        ['Keine Lösung: $L', 'لا يوجد حل: $L'],
        // tarifos8
        ['Tarif A: $y = ', 'التعرفة A: $y = '], ['Tarif B: $y = ', 'التعرفة B: $y = '],
        ['($x$ in Minuten, $y$ in €)', '($x$ بالدقائق، $y$ باليورو)'], ['($x$ in kWh im Jahr, $y$ in €)', '($x$ بالكيلوواط ساعة في السنة، $y$ باليورو)'],
        ['($x$ in Kilometer, $y$ in €)', '($x$ بالكيلومترات، $y$ باليورو)'],
        ['Beide Tarife kosten gleich viel pro Einheit, die Geraden sind parallel. ', 'للتعرفتين السعر نفسه لكل وحدة، فالمستقيمان متوازيان. '],
        ['Die Tarife sind gleich teuer.', 'التعرفتان متساويتان في التكلفة.'],
        ['Gleichsetzen: $', 'المساواة: $'], ['$ ergibt $x \\approx ', '$ تعطي $x \\approx '],
        // rosetteos8
        ['Jedes Blatt besteht aus zwei Kreisbögen mit dem Radius $r$ vom Mittelpunkt zu einem Punkt auf der Kreislinie. ',
            'تتكوّن كل بتلة من قوسين دائريين نصف قطر كل منهما $r$، من المركز إلى نقطة على محيط الدائرة. '],
        ['Weil jedes Blatt $60^\\circ$ breit ist, bleiben bei weniger als 6 Blättern Lücken.', 'لأن عرض كل بتلة $60^\\circ$، تبقى فراغات عندما يكون عدد البتلات أقل من 6.'],
        ['Weil jedes Blatt $60^\\circ$ breit ist, überlappen sich die Blätter bei mehr als 6.', 'لأن عرض كل بتلة $60^\\circ$، تتداخل البتلات عندما يكون عددها أكثر من 6.'],
        // kreisflaecheos8
        ['seine Länge ist der halbe Umfang $\\dfrac{u}{2} = \\pi \\cdot r$. Je mehr Stücke, desto genauer stimmt es:',
            'وطوله نصف المحيط $\\dfrac{u}{2} = \\pi \\cdot r$. كلما زاد عدد القطع، كان ذلك أدق:'],
        // zylinderos8: the mass row
        ['Masse (Holz, $', 'الكتلة (خشب، $'], ['Masse (Aluminium, $', 'الكتلة (ألومنيوم، $'], ['Masse (Stahl, $', 'الكتلة (فولاذ، $'],
        // zaehlenos8
        ['Das sind zu viele, um sie alle aufzuschreiben. Bei 4 Personen sind es noch 24.', 'هذه كثيرة جدًا لنكتبها كلها. مع 4 أشخاص يكون عددها 24 فقط.'],
        ['Die Wahrscheinlichkeit, dass eine zufällige Sitzordnung genau die alphabetische ist: $', 'احتمال أن يكون ترتيب جلوس عشوائي هو الترتيب الأبجدي تمامًا: $'],
        ['Vorspeise: ', 'المقبّلات: '], ['Hauptgericht: ', 'الطبق الرئيسي: '], ['Nachtisch: ', 'الحلوى: '], ['T-Shirt: ', 'القميص: '], ['Hose: ', 'البنطال: '], ['Schuhe: ', 'الحذاء: '],
        ['Für jede Wahl im ersten Schritt gibt es alle Möglichkeiten des zweiten, für jede dieser Kombinationen alle des dritten: Die Anzahlen werden multipliziert.',
            'لكل اختيار في الخطوة الأولى توجد كل إمكانات الخطوة الثانية، ولكل واحدة من هذه التركيبات كل إمكانات الخطوة الثالثة: لذلك نضرب الأعداد.'],
        [' Wer die Kombination rät, trifft beim ersten Versuch mit der Wahrscheinlichkeit $', ' من يخمّن الرمز يصيبه من المحاولة الأولى باحتمال $'],
        // stromos8 (the money left the formula already: "$126{,}00$ يورو")
        ['<b>Nachzahlung</b>: $', '<b>دفعة إضافية</b>: $'], ['. Die Abschläge waren zu niedrig.', '. كانت الدفعات المسبقة منخفضة جدًا.'],
        ['<b>Guthaben</b>: $', '<b>مبلغ مسترد</b>: $'], [' werden zurückgezahlt.', ' يُعاد إليك.'],
        // reifenos8
        ['Aufschrift auf dem Reifen: ', 'الكتابة على الإطار: '], [' (Breite in mm, dann Felgendurchmesser in mm)', ' (العرض بالمليمتر، ثم قطر الطوق بالمليمتر)'],
        // (end ar-7)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-7 mathe8-ar:
        // termwertos8: "Für $x = …$ ist $3(x + 2) = …$" / "und $…$." on the second line, the verdict and "Dass sie in 3 Zeilen übereinstimmen,
        // reicht nicht." (1 → «في صف واحد», 2 → «في صفّين», 3–6 → «في 3 صفوف»)
        [/Für \$x = ([^$]+)\$ sind die Werte verschieden: Die Terme sind <b>nicht gleichwertig<\/b>\./g, (m, x) => 'عندما $x = ' + x + '$ تختلف القيمتان: المقداران <b>غير متكافئين</b>.'],
        [/ Dass sie in (\d+) Zeilen? übereinstimmen, reicht nicht\./g, (m, n) => ' وتساويهما ' + (n === '1' ? 'في صف واحد' : n === '2' ? 'في صفّين' : 'في ' + n + ' صفوف') + ' لا يكفي.'],
        [/Für \$x = ([^$]+)\$ ist \$/g, (m, x) => 'عندما $x = ' + x + '$ يكون $'],
        [/(<p style="margin:4px 0 0">)und \$/g, (m, p) => p + 'و$'],
        // flaecheos8: "Probe mit $x = 5$: $3 \cdot (5 + 2) = 21$ und $3 \cdot 5 + 6 = 21$."
        [/Probe mit \$x = ([^$]+)\$: (\$[^$]+\$) und (\$[^$]+\$)\./g, (m, x, a, b) => 'التحقق عندما $x = ' + x + '$: ' + a + ' و' + b + '.'],
        // linearos8: the line starts with the equation - an RLM makes it an Arabic line (the equation first, on the right); the trend sentence
        [/(<p style="margin:0 0 6px">)(\$y = [^$]*\$ · )/g, '$1\u200f$2'],
        [/Der Graph <b>steigt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach oben\./g, (m, v) => 'التمثيل البياني <b>يتزايد</b>: إذا تقدّمت 1 إلى اليمين، يرتفع ' + v + ' إلى الأعلى.'],
        [/Der Graph <b>fällt<\/b>: Geht man 1 nach rechts, geht es ([\d,]+) nach unten\./g, (m, v) => 'التمثيل البياني <b>يتناقص</b>: إذا تقدّمت 1 إلى اليمين، ينخفض ' + v + ' إلى الأسفل.'],
        // tarifos8: the verdicts ("Bis etwa 100 min …" with the Arabic unit), the money after the break-even formula
        [/\$\. Dann kosten beide etwa \$([^$]*?)\\,\\text\{€\}\$\./g, (m, v) => '$. عندها تكلّف كلتاهما نحو $' + v + '$ يورو.'],
        [/Die Geraden schneiden sich nicht bei positivem Verbrauch: Tarif ([AB]) ist immer günstiger\./g, (m, t) => 'لا يتقاطع المستقيمان عند استهلاك موجب: التعرفة ' + t + ' أرخص دائمًا.'],
        [/Tarif ([AB]) ist immer günstiger\./g, (m, t) => 'التعرفة ' + t + ' أرخص دائمًا.'],
        // (the verdict is a span alone in its line: an RLM in front of it makes the line an Arabic one, the span on the right)
        [/(<p style="margin:0">)(<span class="b-res">Bis etwa )/g, '$1\u200f$2'],
        [/Bis etwa ([\d.,\u202f\u00a0 ]+?) (min|kWh|km) ist Tarif ([AB]) günstiger, darüber Tarif ([AB])\./g,
            (m, x, u, a, b) => 'حتى نحو ' + x + ' ' + ({ min: 'دقيقة', kWh: 'كيلوواط ساعة', km: 'كم' })[u] + ' تكون التعرفة ' + a + ' أرخص، وبعد ذلك التعرفة ' + b + '.'],
        // tarifos8, stromos8: the money on a slider ("4,99 €", "12,50 €", "70 €") - a whole string of one amount
        [/^([\d.,\u00a0\u202f]+) €$/, (m, v) => v + '\u00a0يورو'],
        // rosetteos8: the label of the picture and "Die Punkte teilen den Kreis in 5 gleiche Teile von je $72^\circ$. " (3–10 أجزاء، 11+ جزءًا)
        [/Rosette mit (\d+) Blättern, mit dem Zirkel konstruiert/g, (m, n) => 'وردة زخرفية من ' + n + ' ' + (+n <= 10 ? 'بتلات' : 'بتلة') + '، مرسومة بالفرجار'],
        [/Die Punkte teilen den Kreis in (\d+) gleiche Teile von je \$([^$]+)\$\. /g, (m, n, a) => 'تقسم النقاط الدائرة إلى ' + n + ' ' + (+n <= 10 ? 'أجزاء متساوية' : 'جزءًا متساويًا') + '، قياس كل منها $' + a + '$. '],
        // kreisflaecheos8: the label of the picture and the sentence with the number of pieces
        [/Ein Kreis in (\d+) Stücke geschnitten und die Stücke abwechselnd nebeneinandergelegt/g, (m, n) => 'دائرة مقطّعة إلى ' + n + ' ' + (+n <= 10 ? 'قطع' : 'قطعة') + '، والقطع موضوعة جنبًا إلى جنب بالتناوب'],
        [/Die (\d+) Stücke bilden fast ein Rechteck\. Seine Höhe ist fast der Radius \$r\$ \(hier \$([^$]*)\\,\\%\$ von \$r\$\), /g,
            (m, n, p) => 'تكوّن القطع (وعددها ' + n + ') مستطيلًا تقريبًا. ارتفاعه يساوي نصف القطر $r$ تقريبًا (هنا $' + p + '\\,\\%$ من $r$)، '],
        // zylinderos8: the picture's label (before the unit rules below)
        [/(Hohlzylinder|Kreiszylinder) mit dem Radius ([\d,]+) cm und der Höhe ([\d,]+) cm/g,
            (m, k, r, h) => (k === 'Hohlzylinder' ? 'أسطوانة مجوّفة' : 'أسطوانة دائرية') + ' نصف قطرها ' + r + ' سم وارتفاعها ' + h + ' سم'],
        // zaehlenos8: "3 Personen auf 3 Plätzen: …" (the numbers after the nouns: no counting forms needed), the rings in the summary
        // line, the result "$10 \cdot 10 \cdot 10 = 1000$ Kombinationen" as «عدد التركيبات: $…$» (an Arabic line, the noun first)
        [/(\d+) Personen auf (\d+) Plätzen: Für den ersten Platz gibt es (\d+) Möglichkeiten, für den zweiten noch (\d+), und so weiter bis zum letzten Platz\./g,
            (m, a, b, c, d) => 'عدد الأشخاص ' + a + ' وعدد المقاعد ' + b + ': للمقعد الأول ' + c + ' إمكانات، وللمقعد الثاني ' + d + '، وهكذا حتى المقعد الأخير.'],
        [/([123])\. Ring: /g, (m, n) => 'الحلقة ' + n + ': '],
        [/(<p style="margin:8px 0 0">)\$([^$]+)\$ (Kombinationen|Menüs|Outfits)(?=<\/p>)/g,
            (m, p, x, w) => p + 'عدد ' + ({ Kombinationen: 'التركيبات', Menüs: 'الوجبات', Outfits: 'الأطقم' })[w] + ': $' + x + '$'],
        // stromos8: the new instalment
        [/ Ein passender neuer Abschlag wäre etwa \$([^$]*?)\\,\\text\{€\}\$ im Monat\./g, (m, v) => ' والدفعة المسبقة الجديدة المناسبة نحو $' + v + '$ يورو في الشهر.'],
        // raumos8: the sliders in metres, the unrolled walls, the waste, the packs and tins (1 علبة، 2 علبتان، 3–10 علب، 11+ علبة;
        // سطل، سطلان، سطول، سطلًا), the note with the prices
        [/(^|>)Länge \$a\$(?=<|$)/g, '$1الطول $$a$$'], [/(^|>)Breite \$b\$(?=<|$)/g, '$1العرض $$b$$'],
        [/Wände abgewickelt: ([\d,]+) m lang, ([\d,]+) m hoch/g, (m, a, b) => 'الجدران مفرودة: الطول ' + a + ' م، الارتفاع ' + b + ' م'],
        [/(<td>)mit (\d+)[  ]?% Verschnitt(<\/td>)/g, (m, a, n, b) => a + 'مع هدر ' + n + '٪' + b],
        // (the cells with packs and tins read right to left - their first strong letter is the Arabic unit - so their arrows turn round: «←»)
        [/\$ → (\d+) Pakete zu \$([^$]*)\$ → \$/g, (m, n, a) => '$ ← ' + n + ' ' + (n === '1' ? 'علبة' : n === '2' ? 'علبتان' : +n <= 10 ? 'علب' : 'علبة') + '، في كل منها $' + a + '$ ← $'],
        [/\\,\\ell\$ → (\d+) Eimer zu 5 ℓ → \$/g, (m, n) => '\\,\\text{ل}$ ← ' + n + ' ' + (n === '1' ? 'سطل' : n === '2' ? 'سطلان' : +n <= 10 ? 'سطول' : 'سطلًا') + '، سعة كل منها 5 ل ← $'],
        // qa: finanz.js (loaded before this file on mathe8-ar 6) turns "21,90 €," into «21,90 يورو» first
        [/Annahmen: Laminat im Paket zu ([\d,]+) m² für 21,90 (?:€|يورو), Tür 1,8 m², Fenster 1,56 m², 1 ℓ Farbe reicht für 7 m², Eimer zu 5 ℓ für 24,95 (?:€|يورو)\. Pakete und Eimer gibt es nur ganz: Es wird aufgerundet\./g,
            (m, p) => 'الافتراضات: اللامينيت في علب، في كل منها ' + p + ' م² بسعر 21,90 يورو، الباب 1,8 م²، النافذة 1,56 م²، لتر واحد من الدهان يكفي 7 م²، سطل سعته 5 ل بسعر 24,95 يورو. العلب والسطول لا تُباع إلا كاملة: لذلك نقرّب إلى الأعلى.'],
        // fahrrados8: the chain drive and the labels in its picture (11–52 teeth: «44 سنًّا»)
        [/Kettenantrieb: Kettenblatt mit (\d+) Zähnen, Ritzel mit (\d+) Zähnen und das Hinterrad/g,
            (m, a, b) => 'نقل الحركة بالسلسلة: ترس أمامي له ' + a + ' سنًّا، وترس خلفي له ' + b + ' سنًّا، والعجلة الخلفية'],
        [/>Kettenblatt (\d+)</g, '>الترس الأمامي $1<'], [/>Ritzel (\d+)</g, '>الترس الخلفي $1<'],
        // reifenos8: the wheel in the picture, the remark on the inch size
        [/Laufrad mit Felge (\d+) mm und Reifen (\d+) mm breit/g, (m, a, b) => 'عجلة بطوق ' + a + ' مم وإطار عرضه ' + b + ' مم'],
        [/Die Zollangabe ist eher ein Name: Ein „(\d+)-Zoll-Rad“ hat hier \$([^$]*)\$ Zoll\. Genauer ist die Millimeterangabe\./g,
            (m, z, v) => 'المقاس بالبوصة أقرب إلى اسم: «عجلة ' + z + ' بوصة» قطرها هنا $' + v + '$ بوصة. والمقاس بالمليمتر أدق.'],
        // fahrrados8, reifenos8: "28 Zoll" on the buttons
        [/(\d+) Zoll\b/g, '$1 بوصة'],
        // reifenos8, raumos8: a division inside the formula of a table cell is ÷ (notation.md): "$700 : 25{,}4$", "\text{m}^2 : 7"
        [/<td>\$[^$]*\$/g, c => c.replace(/ : /g, ' \\div ')],
        // the units of the os8 widgets with the Arabic abbreviations of the Mashreq books (notation.md). Scoped to what the os8 widgets
        // write (their table cells, the electricity result, their sliders and picture labels), so that the units of other modules on the
        // same page reach their own dictionaries unchanged. In a table cell the units stay in the formula as \text{…} with a
        // left-to-right mark after the Arabic (the digits after it stay European numbers, so the formula keeps its order); the
        // exponent stays outside the text («سم²» - the font draws ² as a small Arabic-Indic digit)
        ...(() => {
            const U = { 'mm': 'مم', 'cm': 'سم', 'dm': 'دسم', 'km': 'كم', 'm': 'م', 'kg': 'كغ', 'g': 'غ', 'h': 'ساعة', 'min': 'دقيقة', '€': 'يورو', 'kWh': 'كيلوواط ساعة' };
            const LRM = '\u200e';
            return [
                [/<td>[^<]*<\/td>/g, c => c
                    .replace(/\\tfrac\{\\text\{(g|m|km)\}\}\{\\text\{(cm|min|h)\}(\^3)?\}/g, (m, a, b, p) => '\\tfrac{\\text{' + U[a] + LRM + '}}{\\text{' + U[b] + LRM + '}' + (p || '') + '}')
                    .replace(/\\text\{ ?(mm|cm|dm|km|m|kg|g|€)\}(\^[23])?/g, (m, u, p) => '\\text{' + U[u] + LRM + '}' + (p || ''))
                    .replace(/\\,\\ell(?![A-Za-z])/g, '\\,\\text{ل' + LRM + '}')],
                // stromos8: the money of the result leaves the formula ("<b>دفعة إضافية</b>: $126{,}00$ يورو")
                [/(<b>(?:Nachzahlung|Guthaben)<\/b>: \$[^$]*?)\\,\\text\{€\}\$/g, (m, a) => a + '$ يورو'],
                // the value of a slider ("3 cm", "4,2 m", "2500 kWh", "37 mm") stays on one line: no-break space before the unit;
                // kWh as «ك.و.س», the short form of the Arab electricity bills (the long one runs into the slider track)
                // w390: before «ك.و.س» a plain space - the value breaks onto two lines as the German "2500 kWh" does (on one
                // line it ran 17 px into the slider track at 390 px)
                [/^([\d,]+) (mm|cm|m|kWh)$/, (m, n, u) => n + (u === 'kWh' ? ' ك.و.س' : '\u00a0' + U[u])],
                // the labels in the pictures of raumos8 and reifenos8: "a = 4,2 m", "d = 696 mm", "37 mm"
                [/(<text[^>]*>)([^<]*?\d) (mm|cm|m)(<\/text>)/g, (m, a, t, u, b) => a + t + ' ' + U[u] + b],
            ];
        })(),
        // (end ar-7)
    ]
});
