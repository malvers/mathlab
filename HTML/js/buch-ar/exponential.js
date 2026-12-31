/* js/buch-ar/exponential.js — Arabic for the widgets of js/buch-exponential.js.
 * Loaded by the Arabic editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/exponential.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('exponential', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-11 mathe10-ar:
        // the helpers of the module (outside every widget; check.mjs exponential/*): Wachstum / Zerfall = النمو / الاضمحلال,
        // Bestand = الرصيد (the amount at a step), Schranke = الحد الأعلى, Wachstumsfaktor = معامل النمو, Halbwertszeit = عمر النصف,
        // Polstelle = قطب, Asymptote = الخط المقارب, Nullstelle = صفر الدالة. Word values are final: ٪ and (0;\ 1) are written here.
        // MODELS of wachstumsmodell ('linear', 'exponentiell', 'Modell' are in js/buch-ar.js)
        'beschränkt': 'محدود', 'logistisch': 'لوجستي',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': 'حصّالة: 50 يورو في البداية، وتُضاف إليها 20 يورو كل أسبوع.',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': 'مزرعة بكتيريا: 200 خلية بكتيرية، وتزيد كل ساعة بنسبة 30٪.',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
            'مشروب من الثلاجة (6 °س) يسخن حتى درجة حرارة الغرفة (22 °س). وفي كل دقيقة يصغر الفرق عن درجة حرارة الغرفة بنسبة 15٪.',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': 'شائعة في مدرسة فيها 800 طالبة وطالب: في البداية يعرفها 10.',
        'Wochen': 'الأسابيع', 'Stunden': 'الساعات', 'Minuten': 'الدقائق', 'Tage': 'الأيام',
        'Betrag in €': 'المبلغ باليورو', 'Anzahl': 'العدد', 'Temperatur in °C': 'درجة الحرارة (°س)', 'kennen es': 'عدد من يعرفونها',
        'Zunahme $d$ pro Schritt': 'الزيادة $d$ في كل خطوة', 'Wachstumsfaktor $q$': 'معامل النمو $q$',
        'Anteil $k$ des Abstands pro Schritt': 'الجزء $k$ من الفرق في كل خطوة', 'Wachstumskonstante $k$': 'ثابت النمو $k$',
        // CLASSES of funktionsklassen: the classes (masculine like 'exponentiell' = أسّي of js/buch-ar.js; 'Wurzel' = الجذر as
        // funktionen.js) and the rows of the table
        'ganzrational': 'كثير الحدود', 'gebrochenrational': 'نسبي', 'Wurzel': 'الجذر', 'logarithmisch': 'لوغاريتمي', 'trigonometrisch': 'مثلثي',
        'Term': 'المقدار الجبري', 'Nullstellen': 'أصفار الدالة', 'Verlauf': 'شكل المنحنى', 'Besonderheit': 'ما يميّزها', 'Asymptote': 'الخط المقارب',
        'Nullstelle und Asymptote': 'صفر الدالة والخط المقارب', 'Definitionsbereich': 'المجال', 'Wertebereich': 'المدى', 'Symmetrie': 'التماثل',
        '$a_n x^n + \\ldots + a_1 x + a_0$, zum Beispiel $x^2$ oder $x^3 - 3x$': '$a_n x^n + \\ldots + a_1 x + a_0$، مثلًا $x^2$ أو $x^3 - 3x$',
        'alle reellen Zahlen': 'جميع الأعداد الحقيقية', 'höchstens $n$ Stück (Grad $n$)': '$n$ صفرًا على الأكثر (الدرجة $n$)',
        'für große $|x|$ bestimmt der Summand mit dem höchsten Exponenten den Verlauf, keine Asymptoten': 'عندما تكون $|x|$ كبيرة يحدّد الحدّ ذو الأُس الأكبر شكل المنحنى؛ لا خطوط مقاربة',
        'nur gerade Exponenten: achsensymmetrisch zur $y$-Achse, nur ungerade: punktsymmetrisch zum Ursprung': 'أُسس زوجية فقط: متماثلة حول محور $y$؛ أُسس فردية فقط: متماثلة حول نقطة الأصل',
        'ein Bruch mit $x$ im Nenner, zum Beispiel $\\tfrac{1}{x}$ oder $\\tfrac{2}{x - 1} + 1$': 'كسر في مقامه $x$، مثلًا $\\tfrac{1}{x}$ أو $\\tfrac{2}{x - 1} + 1$',
        'alle reellen Zahlen außer den Nullstellen des Nenners': 'جميع الأعداد الحقيقية ما عدا أصفار المقام',
        'Fahrzeit $t = \\tfrac{s}{v}$ bei fester Strecke': 'زمن الرحلة $t = \\tfrac{s}{v}$ لمسافة ثابتة',
        '$\\sqrt{x}$, verschoben oder gestreckt': '$\\sqrt{x}$، مُزاحة أو ممدَّدة', '$x \\geq 0$ (beim Grundtyp)': '$x \\geq 0$ (للنوع الأساسي)',
        '$y \\geq 0$ (beim Grundtyp)': '$y \\geq 0$ (للنوع الأساسي)',
        'Umkehrfunktion von $y = x^2$ für $x \\geq 0$, keine Asymptote': 'الدالة العكسية للدالة $y = x^2$ عندما $x \\geq 0$، لا خط مقارب',
        '$a \\cdot b^x$ mit $b > 0$, $b \\neq 1$': '$a \\cdot b^x$ حيث $b > 0$ و$b \\neq 1$',
        '$y > 0$ (für $a > 0$), also keine Nullstelle': '$y > 0$ (عندما $a > 0$)، إذن لا صفر للدالة',
        'die $x$-Achse, alle Graphen $b^x$ gehen durch $(0 \\mid 1)$': 'محور $x$؛ كل المنحنيات $b^x$ تمرّ بالنقطة $(0;\\ 1)$',
        'Wachstum und Zerfall, Zinseszins': 'النمو والاضمحلال، الفائدة المركّبة',
        '$\\log_a x$ mit $a > 0$, $a \\neq 1$': '$\\log_a x$ حيث $a > 0$ و$a \\neq 1$',
        'Nullstelle $x = 1$, senkrechte Asymptote: die $y$-Achse': 'صفر الدالة $x = 1$، الخط المقارب الرأسي: محور $y$',
        'Richterskala, Dezibel, pH-Wert': 'مقياس ريختر، الديسيبل، الرقم الهيدروجيني pH',
        '$\\sin x$, $\\cos x$, $\\tan x$, auch $a \\cdot \\sin(b(x - c)) + d$': '$\\sin x$، $\\cos x$، $\\tan x$، وكذلك $a \\cdot \\sin(b(x - c)) + d$',
        'Sinus und Kosinus: alle reellen Zahlen; Tangens: ohne $\\tfrac{\\pi}{2} + k\\pi$': 'الجيب وجيب التمام: جميع الأعداد الحقيقية؛ الظل: ما عدا $\\tfrac{\\pi}{2} + k\\pi$',
        'Sinus und Kosinus: $-1 \\leq y \\leq 1$; Tangens: alle reellen Zahlen': 'الجيب وجيب التمام: $-1 \\leq y \\leq 1$؛ الظل: جميع الأعداد الحقيقية',
        'Schwingungen, Gezeiten, Tageslänge': 'الاهتزازات، المدّ والجزر، طول النهار',
        // APPS of expanwendung: the four situations, their sentences and axes (the questions are rules below)
        'Sparen': 'الادّخار', 'Medikament': 'الدواء', 'Bakterien': 'البكتيريا', 'Jahre': 'السنوات',
        '2000 € werden mit 3 % pro Jahr verzinst.': 'يُستثمر مبلغ 2000 يورو بفائدة 3٪ سنويًا.',
        'Kohlenstoff-14 zerfällt mit einer Halbwertszeit von 5730 Jahren.': 'يضمحلّ الكربون-14 بعمر نصف قدره 5730 سنة.',
        '400 mg eines Wirkstoffs, der Körper baut pro Stunde 20 % ab.': '400 ملغ من مادة دوائية، ويتخلّص الجسم من 20٪ منها كل ساعة.',
        '500 Bakterien, die Anzahl verdoppelt sich alle 3 Stunden.': '500 خلية بكتيرية، ويتضاعف عددها كل 3 ساعات.',
        't in Jahre': 't بالسنوات', 't in Stunden': 't بالساعات', 'in €': 'باليورو', 'in %': 'بالمئة', 'in mg': 'بالملغ',
        // SK of skizze: the steps of the six sketches (whole labels after the step number; the points written with a semicolon)
        'Grundfunktion $2^x$, um 4 nach <b>unten</b> verschoben: waagerechte Asymptote $y = -4$.': 'الدالة الأساسية $2^x$ مُزاحة 4 وحدات إلى <b>الأسفل</b>: الخط المقارب الأفقي $y = -4$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = 1 - 4 = -3$.': 'نقطة التقاطع مع محور $y$: $f(0) = 1 - 4 = -3$.',
        'Nullstelle: $2^x = 4 \\Rightarrow x = 2$.': 'صفر الدالة: $2^x = 4 \\Rightarrow x = 2$.',
        'Ein Punkt mehr: $f(3) = 8 - 4 = 4$. Streng monoton steigend.': 'نقطة أخرى: $f(3) = 8 - 4 = 4$. متزايدة تمامًا.',
        'Scheitelpunktform: Scheitel $S(1 \\mid 4)$, nach <b>unten</b> geöffnet, so breit wie die Normalparabel.': 'صيغة الرأس: الرأس $S(1;\\ 4)$، مفتوح إلى <b>الأسفل</b>، وعرضه مثل القطع المكافئ الأساسي.',
        'Nullstellen: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$, also $x = -1$ und $x = 3$.': 'أصفار الدالة: $(x - 1)^2 = 4 \\Rightarrow x - 1 = \\pm 2$، إذن $x = -1$ و$x = 3$.',
        'Schnittpunkt mit der $y$-Achse: $f(0) = -1 + 4 = 3$, gespiegelt an $x = 1$ auch $(2 \\mid 3)$.': 'نقطة التقاطع مع محور $y$: $f(0) = -1 + 4 = 3$، وبالانعكاس في $x = 1$ أيضًا $(2;\\ 3)$.',
        'Grundfunktion $\\tfrac1x$, um 2 nach rechts verschoben: <b>Polstelle</b> $x = 2$ mit senkrechter Asymptote.': 'الدالة الأساسية $\\tfrac1x$ مُزاحة وحدتين إلى اليمين: <b>قطب</b> عند $x = 2$ مع خط مقارب رأسي.',
        'Um 1 nach oben verschoben: waagerechte Asymptote $y = 1$.': 'مُزاحة وحدة واحدة إلى الأعلى: الخط المقارب الأفقي $y = 1$.',
        'Nullstelle: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.': 'صفر الدالة: $\\tfrac{1}{x - 2} = -1 \\Rightarrow x - 2 = -1 \\Rightarrow x = 1$.',
        '$y$-Achse: $f(0) = -\\tfrac12 + 1 = \\tfrac12$; rechts der Polstelle zum Beispiel $f(3) = 2$.': 'محور $y$: $f(0) = -\\tfrac12 + 1 = \\tfrac12$؛ وعلى يمين القطب مثلًا $f(3) = 2$.',
        'Grundfunktion $\\log_2 x$, um 1 nach <b>links</b> verschoben: Definitionsbereich $x > -1$, senkrechte Asymptote $x = -1$.': 'الدالة الأساسية $\\log_2 x$ مُزاحة وحدة واحدة إلى <b>اليسار</b>: المجال $x > -1$، الخط المقارب الرأسي $x = -1$.',
        'Nullstelle: $x + 1 = 1 \\Rightarrow x = 0$. Sie ist zugleich der Schnittpunkt mit der $y$-Achse.': 'صفر الدالة: $x + 1 = 1 \\Rightarrow x = 0$. وهو في الوقت نفسه نقطة التقاطع مع محور $y$.',
        'Weitere Punkte an Zweierpotenzen: $f(1) = 1$, $f(3) = 2$, $f(7) = 3$.': 'نقاط أخرى حيث $x + 1$ قوة للعدد 2: $f(1) = 1$، $f(3) = 2$، $f(7) = 3$.',
        'Mittellinie $y = 1$, Amplitude 2: Die Werte liegen zwischen $-1$ und $3$.': 'خط المنتصف $y = 1$، السعة 2: تقع القيم بين $-1$ و$3$.',
        'Periode $2\\pi$ wie beim Sinus. Hochpunkt bei $\\tfrac{\\pi}{2}$, Tiefpunkt bei $\\tfrac{3\\pi}{2}$.': 'الدورة $2\\pi$ كما في الجيب. نقطة عظمى عند $\\tfrac{\\pi}{2}$، ونقطة صغرى عند $\\tfrac{3\\pi}{2}$.',
        'Auf der Mittellinie bei $0$, $\\pi$ und $2\\pi$.': 'على خط المنتصف عند $0$ و$\\pi$ و$2\\pi$.',
        'Ausklammern: $x(x^2 - 4) = x(x - 2)(x + 2)$, Nullstellen $-2$, $0$ und $2$.': 'إخراج العامل المشترك: $x(x^2 - 4) = x(x - 2)(x + 2)$، أصفار الدالة $-2$ و$0$ و$2$.',
        'Nur ungerade Exponenten: <b>punktsymmetrisch</b> zum Ursprung. Für große $x$ entscheidet $x^3$: rechts nach oben, links nach unten.': 'أُسس فردية فقط: <b>متماثلة حول نقطة الأصل</b>. وعندما تكون $x$ كبيرة يقرّر $x^3$: إلى الأعلى يمينًا، وإلى الأسفل يسارًا.',
        'Zwei Punkte: $f(1) = -3$ und, symmetrisch, $f(-1) = 3$.': 'نقطتان: $f(1) = -3$، وبالتماثل $f(-1) = 3$.',
        // funktionsklassen (lb2-3)
        'Funktionsklasse': 'نوع الدالة', 'Typische Graphen der gewählten Funktionsklasse': 'تمثيلات بيانية نموذجية لنوع الدالة المختار',
        // wachstumsmodell (lb2-2)
        'Bestand Schritt für Schritt': 'الرصيد خطوة بخطوة', 'Anfangsbestand $B_0$': 'الرصيد الابتدائي $B_0$', 'Schranke $S$': 'الحد الأعلى $S$',
        'Anzahl der Schritte': 'عدد الخطوات', 'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': '<b>الفرق</b> بين كل قيمتين متتاليتين ثابت.',
        // book ar-11 for mathegy10-ar (ar-12): rechenschieber (Rechenschieber = المسطرة الحاسبة, Zunge = اللسان المنزلق, Läufer = المؤشّر)
        'Faktor $a$': 'العامل $a$', 'Faktor $b$': 'العامل $b$',
        // expanwendung
        'Sachverhalt': 'الموقف', 'Wachstums- oder Zerfallskurve mit Zielwert': 'منحنى النمو أو الاضمحلال مع القيمة المستهدفة', 'Zielwert $Z$': 'القيمة المستهدفة $Z$',
        // logfunktion
        'Basis $a$': 'الأساس $a$', 'Verschiebung $d$ nach rechts': 'الإزاحة $d$ إلى اليمين', 'Verschiebung $e$ nach oben': 'الإزاحة $e$ إلى الأعلى',
        'Logarithmusfunktion mit Asymptote': 'دالة لوغاريتمية مع خط مقارب',
        'Die Basis $a = 1$ ist nicht erlaubt: $1^y$ ist immer $1$, man kann also nicht nach $y$ auflösen.': 'الأساس $a = 1$ غير مسموح: $1^y$ يساوي $1$ دائمًا، فلا يمكن حل المعادلة بالنسبة إلى $y$.',
        'senkrechte Asymptote': 'خط مقارب رأسي',
        // verkettung (Verknüpfung = العملية as stochastik.js, innere / äußere Funktion = الدالة الداخلية / الخارجية; 'Ergebnis' = النتيجة as os5 / gy6)
        'Funktion f': 'الدالة f', 'Funktion g': 'الدالة g', 'Verknüpfung:': 'العملية:', 'Verknüpfung': 'العملية', 'Zwei Funktionen und ihre Verknüpfung': 'دالتان والعملية بينهما',
        'Ergebnis': 'النتيجة',
        // skizze ('Nächster Schritt' as gy5 / gy7)
        'Nächster Schritt': 'الخطوة التالية', 'Graph zeigen': 'إظهار التمثيل البياني', 'Andere Funktion': 'دالة أخرى',
        'Skizze: charakteristische Punkte und Asymptoten': 'رسم تقريبي: النقاط المميِّزة والخطوط المقاربة',
        'Jetzt die Punkte glatt verbinden und die Asymptoten beachten. So sieht der Graph aus.': 'الآن صِل النقاط بمنحنى أملس وانتبه إلى الخطوط المقاربة. هكذا يبدو التمثيل البياني.',
        'Überleg zuerst selbst: Welche Grundfunktion steckt darin? Wie ist sie verschoben oder gestreckt? Dann Schritt für Schritt aufdecken.':
            'فكّر أولًا بنفسك: ما الدالة الأساسية التي فيها؟ كيف أُزيحت أو مُدِّدت؟ ثم اكشف خطوة بخطوة.',
        // (end ar-11)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-24 pruefung-ar:
        // (wachstumsmodell on abi-wachstum and blf-wachstum: every string is in the ar-11 block - nothing to add)
        // (end ar-24)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-11 mathe10-ar:
        // CLASSES of funktionsklassen: the two cells that start with <b> (a word cannot start with a tag)
        ['<b>Polstellen</b> mit senkrechten Asymptoten, oft eine waagerechte Asymptote', '<b>أقطاب</b> مع خطوط مقاربة رأسية، وغالبًا خط مقارب أفقي'],
        ['<b>periodisch</b>: Periode $2\\pi$ bei Sinus und Kosinus, $\\pi$ beim Tangens', '<b>دورية</b>: الدورة $2\\pi$ للجيب وجيب التمام، و$\\pi$ للظل'],
        // FN of verkettung: the two domain notes, alone or before " Darum muss man prüfen …"
        ['Unter der Wurzel darf keine negative Zahl stehen.', 'لا يجوز أن يكون تحت الجذر عدد سالب.'], ['Ein Nenner darf nicht null werden.', 'لا يجوز أن يصبح المقام صفرًا.'],
        // APPS of expanwendung: the starts of the four questions (the whole questions are rules below; these pieces only cover what the rules leave)
        ['Wann ist das Kapital auf', 'متى يصل رأس المال إلى'], ['Wann ist der Anteil auf', 'متى تصل النسبة إلى'], ['Wann sind nur noch', 'متى لا يبقى إلا'],
        ['Wann sind es', 'متى يصبح العدد'], [' übrig', ''],
        // wachstumsmodell
        ['rekursiv: $B_0 = ', 'تعاوديًا: $B_0 = '], ['explizit: $', 'صراحةً: $'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', '<b>خارج القسمة</b> لكل قيمتين متتاليتين ثابت: '], ['Der Bestand bleibt gleich.', 'يبقى الرصيد كما هو.'],
        [' pro Schritt (Abnahme).', ' في كل خطوة (تناقص).'], [' pro Schritt.', ' في كل خطوة.'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', 'يصغر <b>الفرق عن الحد الأعلى</b> بالمعامل $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$، ويقترب الرصيد من $S$ أكثر فأكثر دون أن يتجاوزه.'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', 'في البداية ينمو الرصيد نموًّا أسّيًا تقريبًا، وقرب $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
            '$ ينمو أسرع ما يمكن، ثم يكبحه الحد الأعلى. لا توجد صيغة صريحة بسيطة لهذا الحساب التدريجي، فنحسب خطوة بخطوة، والأفضل بجدول البيانات.'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>انتبه:</b> مع $k$ بهذا الكبر يقفز الرصيد فوق الحد الأعلى ويتذبذب.'],
        // book ar-11 for mathegy10-ar (ar-12): rechenschieber, logfunktion, verkettung, skizze
        ['Rechenschieber: verschiebbare Zunge über einer festen Skala', 'المسطرة الحاسبة: لسان منزلق فوق تدريج ثابت'],
        ['Der Anfang der oberen Skala steht über $a = ', 'بداية التدريج العلوي فوق $a = '], ['$, der Läufer über $b = ', '$، والمؤشّر فوق $b = '],
        ['$ auf der oberen Skala. Unten liest man ab: <b>$', '$ على التدريج العلوي. وفي الأسفل نقرأ: <b>$'],
        [' · Weil $a \\cdot b > 10$ ist, steht hier der <b>rechte</b> Index über $a$, man liest $\\tfrac{a \\cdot b}{10}$ ab: $a \\cdot b = ',
            ' · لأن $a \\cdot b > 10$، يقف هنا المؤشّر <b>الأيمن</b> فوق $a$، ونقرأ $\\tfrac{a \\cdot b}{10}$: $a \\cdot b = '],
        ['Längen auf der Skala sind Logarithmen: $\\lg ', 'الأطوال على التدريج لوغاريتمات: $\\lg '],
        ['$. Aus dem Addieren der Längen wird ein Multiplizieren der Zahlen.', '$. فيصبح جمع الأطوال ضربًا للأعداد.'],
        ['streng monoton <b>steigend</b> ($a > 1$)', '<b>متزايدة</b> تمامًا ($a > 1$)'], ['streng monoton <b>fallend</b> ($0 < a < 1$)', '<b>متناقصة</b> تمامًا ($0 < a < 1$)'],
        ['Definitionsbereich $x > ', 'المجال $x > '], ['$ · Wertebereich: alle reellen Zahlen · ', '$ · المدى: جميع الأعداد الحقيقية · '],
        ['Nullstelle: $', 'صفر الدالة: $'], ['$ · weiße Punkte: $(', '$ · النقاط البيضاء: $('], [')$ und $(', ')$ و$('],
        [' · Gespiegelt an $y = x$ wird daraus die Exponentialfunktion $y = ', ' · بالانعكاس في $y = x$ تنتج الدالة الأسّية $y = '],
        ['Innere Funktion: $', 'الدالة الداخلية: $'], ['$, äußere Funktion: $', '$، الدالة الخارجية: $'], ['$. Man setzt die innere in die äußere ein.', '$. نعوّض الدالة الداخلية في الدالة الخارجية.'],
        [' Darum muss man prüfen, für welche $x$ die innere Funktion einen erlaubten Wert liefert.', ' لذلك يجب أن نتحقّق: لأي قيم $x$ تعطي الدالة الداخلية قيمة مسموحًا بها؟'],
        ['Beim Quotienten fallen außerdem alle Stellen weg, an denen $g(x) = 0$ ist.', 'وفي خارج القسمة تُستبعد أيضًا كل القيم التي يكون عندها $g(x) = 0$.'],
        ['Der Definitionsbereich ist der Bereich, in dem <b>beide</b> Funktionen definiert sind.', 'المجال هو المنطقة التي تكون فيها الدالتان <b>كلتاهما</b> معرّفتين.'],
        ['Im Allgemeinen ist $f(g(x)) \\neq g(f(x))$: Probier die andere Reihenfolge.', 'بشكل عام $f(g(x)) \\neq g(f(x))$: جرّب الترتيب الآخر.'],
        ['Skizziere ohne Taschenrechner:', 'ارسم رسمًا تقريبيًا بدون آلة حاسبة:'],
        // (end ar-11)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-24 pruefung-ar:
        // (wachstumsmodell on abi-wachstum and blf-wachstum: every string is in the ar-11 block - nothing to add)
        // (end ar-24)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-11 mathe10-ar:
        // expanwendung: the slider "3000 €" (from 10.000 € on js/buch-ar.js returns the number before any rule), the questions
        // "Wann ist das Kapital auf 3000 €?" … (German thousands dots → U+00A0), the slider value "50 mg" and the time unit at the
        // end of the solution
        [/^(\d+) €$/, '$1\u00a0يورو'],
        [/Wann ist das Kapital auf ([^?<]+)\?/g, (m, z) => 'متى يصل رأس المال إلى ' + z.replace(/\./g, '\u00a0').replace(/ €$/, ' يورو') + '؟'],
        [/Wann ist der Anteil auf ([^?<]+)\?/g, (m, z) => 'متى تصل النسبة إلى ' + z.replace(/\./g, '\u00a0').replace(/ %$/, '٪') + '؟'],
        [/Wann sind nur noch ([^?<]+) mg übrig\?/g, (m, z) => 'متى لا يبقى إلا ' + z.replace(/\./g, '\u00a0') + ' ملغ؟'],
        [/Wann sind es ([^?<]+)\?/g, (m, z) => 'متى يصبح العدد ' + z.replace(/\./g, '\u00a0') + '؟'],
        [/^(\d[\d.]*) mg$/, (m, z) => z.replace(/\./g, '\u00a0') + '\u00a0ملغ'],
        [/\$ (Jahre|Stunden)<\/p>/g, (m, u) => '$ ' + (u === 'Jahre' ? 'سنة' : 'ساعة') + '</p>'],
        // book ar-11 for mathegy10-ar (ar-12): skizze "(Funktion 1 von 6)"
        [/\(Funktion (\d+) von (\d+)\)/g, '(الدالة $1 من $2)'],
        // (end ar-11)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-24 pruefung-ar:
        // (wachstumsmodell on abi-wachstum and blf-wachstum: every string is in the ar-11 block - nothing to add)
        // (end ar-24)
    ]
});
