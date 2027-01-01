/* js/buch-ar/gy8.js — Arabic for the widgets of js/buch-gy8.js.
 * Loaded by the Arabic editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy8.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy8', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // the names of termbaum8 (TNAME): المجموع، الفرق، حاصل الضرب، خارج القسمة، القوة and their parts (the sentences are rules below)
        'Differenz': 'الفرق', 'Produkt': 'حاصل الضرب', 'Quotient': 'خارج القسمة', 'Potenz': 'القوة', 'Summanden': 'حدّا الجمع', 'Faktoren': 'العاملان',
        'Minuend und Subtrahend': 'المطروح منه والمطروح', 'Dividend und Divisor': 'المقسوم والمقسوم عليه', 'Basis und Exponent': 'الأساس والأُس',
        // rueckwaerts8 ('Neues Rätsel' and 'Alle Schritte' as the gy5 and os5 words)
        'Rückwärts: ein Schritt': 'إلى الخلف: خطوة واحدة', 'Alle Schritte': 'كل الخطوات', 'Startzahl': 'عدد البداية', 'Richtig!': 'صحيح!',
        'Neues Rätsel': 'لغز جديد',
        // gluecksrad8 (Glücksrad = عجلة الحظ, Feld = خانة, Ereignis = حدث, Laplace-Versuch = تجربة لابلاس; the counts are rules below)
        'Felder': 'الخانات', 'ein Feld weniger': 'خانة أقل', 'ein Feld mehr': 'خانة أكثر', 'gleich groß': 'متساوية',
        'verschieden groß': 'مختلفة', 'Größe der Felder': 'حجم الخانات', 'Drehen': 'أدِر العجلة',
        // termbaum8 (Term = المقدار الجبري, Teilterm = المقدار الجزئي, Knoten = عقدة, Rechenbaum = شجرة الحساب)
        'Term': 'المقدار الجبري', 'Wert für $x$': 'قيمة $x$',
        // (end ar-5)

        // book ar-8 mathegy8-ar:
        // titelbildgy8
        'Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm':
            'صورة الغلاف: مثلث يُكبَّر بالتحاكي من مركز، ومربع من a² ومرتين ab وb²، ومستقيمان مع نقطة تقاطعهما، ومخطط شجري',
        // binomformeln8 (binomische Formel = المتطابقة الشهيرة)
        '1. Formel': 'المتطابقة الأولى', '2. Formel': 'المتطابقة الثانية', '3. Formel': 'المتطابقة الثالثة', 'Binomische Formel': 'المتطابقة الشهيرة',
        'Binomische Formel als Flächenbild': 'المتطابقة الشهيرة على شكل صورة مساحات',
        // wegzeit8 (Mia of the German book = ميا)
        'Zeit $t$ in min': 'الزمن $t$ بالدقائق', 't in min': 't بالدقائق', 's in m': 's بالمتر', 'Weg-Zeit-Diagramm des Schulwegs': 'مخطط المسافة والزمن للطريق إلى المدرسة',
        'Zuhause': 'البيت', 'Haltestelle': 'المحطة', 'Schule': 'المدرسة', 'Der Schulweg als Strecke, der Punkt zeigt, wo Mia gerade ist': 'الطريق إلى المدرسة على شكل قطعة مستقيمة، والنقطة تبيّن أين ميا الآن',
        'Mia ist in der Schule angekommen.': 'وصلت ميا إلى المدرسة.',
        // lgs8 (Einsetzungs- / Gleichsetzungs- / Additionsverfahren = طريقة التعويض / المساواة / الحذف بالجمع)
        'Einsetzungsverfahren': 'طريقة التعويض', 'Gleichsetzungsverfahren': 'طريقة المساواة', 'Additionsverfahren': 'طريقة الحذف بالجمع', 'Verfahren': 'الطريقة',
        'Nächster Schritt': 'الخطوة التالية', 'Neues Gleichungssystem': 'نظام معادلات جديد',
        'Die beiden Geraden des Gleichungssystems und ihr Schnittpunkt': 'مستقيما نظام المعادلات ونقطة تقاطعهما',
        // streckung8 (zentrische Streckung = التحاكي, Streckfaktor = معامل التحاكي, Bild = الصورة)
        'Streckfaktor $k$': 'معامل التحاكي $k$', 'Original': 'الأصل', 'Verhältnis': 'النسبة', 'Winkel bei $A$': 'الزاوية عند $A$', 'gleich': 'متساوية', 'Fläche': 'المساحة',
        // aehnlich8
        'Ein Beispiel zeigen': 'إظهار مثال', 'dein Dreieck': 'مثلثك', 'gegeben': 'المعطى', 'Ein gegebenes Dreieck und ein zweites Dreieck zum Vergleichen': 'مثلث معطى ومثلث ثانٍ للمقارنة',
        'klein': 'صغير', 'mittel': 'متوسط', 'groß': 'كبير', 'Winkel, gegeben': 'الزوايا، المعطى', 'Winkel bei dir': 'زواياك', 'Seiten\u00adverhältnis': 'نسبة الأضلاع',
        'Ähnlich!': 'متشابهان!', 'Die drei Punkte liegen auf einer Geraden: Das ist kein Dreieck.': 'النقاط الثلاث على مستقيم واحد: هذا ليس مثلثًا.',
        // gulliver8
        'k = 12 (Gulliver)': 'k = 12 (غوليفر)', 'Streckfaktor': 'معامل التحاكي', 'großer Würfel': 'المكعب الكبير', 'Faktor': 'المعامل',
        'Kantenlänge': 'طول الحرف', 'Oberfläche': 'المساحة الكلية', 'Volumen': 'الحجم',
        // schatten8 (Försterdreieck = مثلث حارس الغابة)
        'Schattenmethode': 'طريقة الظل', 'Försterdreieck': 'مثلث حارس الغابة', 'Methode': 'الطريقة', 'Sonnenhöhe': 'ارتفاع الشمس', 'Abstand $d$ zum Baum': 'البعد $d$ عن الشجرة',
        // w390: «عصا 2 م» as the German "Stab 2 m" - «عصا طولها 2 م» ran out of the picture on the left (its «م» cut off)
        'Höhe ausrechnen': 'احسب الارتفاع', 'Neuer Baum': 'شجرة جديدة', 'Stab 2 m': 'عصا 2 م', 'Treffer!': 'أصبت!',
        'Baum und Stab mit ihren Schatten': 'الشجرة والعصا مع ظلّيهما', 'Höhenmessung mit dem Försterdreieck': 'قياس الارتفاع بمثلث حارس الغابة',
        'Deine Peillinie geht über die Spitze hinweg: Geh näher heran.': 'خط تسديدك يمرّ فوق القمة: اقترب أكثر.',
        // sammel8 (Sammelbild = بطاقة, Tüte = كيس, Album = ألبوم)
        'Größe des Albums': 'حجم الألبوم', 'Eine Tüte öffnen': 'افتح كيسًا', 'Bis das Album voll ist': 'حتى يمتلئ الألبوم', '1000 Alben': '1000 ألبوم',
        'Neues Album': 'ألبوم جديد', 'Voll!': 'امتلأ!', 'Mittelwert': 'الوسط الحسابي', 'Anzahl der Tüten bis zum vollen Album': 'عدد الأكياس حتى يمتلئ الألبوم',
        'Histogramm: wie viele Tüten 1000 Alben gebraucht haben': 'مدرّج تكراري: كم كيسًا احتاجت 1000 ألبوم',
        // mcpi8
        'Zufallspunkte in einem Quadrat, Treffer im Viertelkreis gelb': 'نقاط عشوائية في مربع، والنقاط داخل ربع الدائرة صفراء',
        // ziffern8 (Wappen / Zahl = الصورة / الكتابة, Augenzahl = عدد النقاط)
        'als Münze': 'كقطعة نقدية', 'als Würfel': 'كحجر نرد', 'Lesart': 'طريقة القراءة', 'Neue Tabelle': 'جدول جديد', 'Augenzahl': 'عدد النقاط',
        'absolut': 'مطلق', 'relativ': 'نسبي',
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // rueckwaerts8
        ['Das passt nicht.', 'هذا غير صحيح.'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            'جرّب عددًا في الخانة الأولى، أو احسب إلى الخلف: كل عملية تُستبدل بعمليتها العكسية، الجمع بالطرح والضرب بالقسمة.'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', 'انقر على خانات في العجلة: إنها تكوّن الحدث $E$ (بالأصفر). ثم أدِر العجلة.'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', 'كل الخانات متساوية في الحجم: إنها <b>تجربة لابلاس</b>.'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', 'الخانات <b>مختلفة الحجم</b>: هذه <b>ليست</b> تجربة لابلاس.'],
        ['$ wäre falsch.', '$ سيكون خطأ هنا.'], ['Es zählt der Anteil am ganzen Rad: ', 'المهم هو نصيب الخانات من العجلة كلها: '],
        [' · Wahrscheinlichkeit $P(E)', ' · الاحتمال $P(E)'],
        // termbaum8
        ['Gerechnet wird von unten nach oben.', 'نحسب من الأسفل إلى الأعلى.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'انقر على عقدة: فيضيء المقدار الجزئي الخاص بها.'],
        // (end ar-5)

        // book ar-8 mathegy8-ar:
        // shared by the widgets of this block: units out of TeX (Arabic words inside a widget formula turn it round)
        ['\\,\\text{cm}^2$', '$ سم²'], ['\\,\\text{cm}$', '$ سم'], ['$ m', '$ م'],
        // schatten8: the lengths of these formulas are in metres, said in the sentence around them
        ['\\dfrac{H}{2\\,\\text{m}}', '\\dfrac{H}{2}'], ['H = 2\\,\\text{m} \\cdot', 'H = 2 \\cdot'], ['H = d + 1{,}6\\,\\text{m}', 'H = d + 1{,}6'],
        // binomformeln8
        ['Das große Quadrat besteht aus vier Teilen: $a^2$, zweimal $ab$ und $b^2$. Wer nur $a^2 + b^2$ rechnet, vergisst die beiden blauen Rechtecke.',
            'يتكوّن المربع الكبير من أربعة أجزاء: $a^2$، ومرتين $ab$، و$b^2$. ومن يحسب $a^2 + b^2$ فقط ينسى المستطيلين الأزرقين.'],
        ['Vom Quadrat $a^2$ nimmst du die beiden roten Streifen $ab$ weg. Das grüne Eckquadrat $b^2$ steckt in beiden Streifen, du hast es also zweimal weggenommen. Einmal kommt es zurück: $+\\,b^2$.',
            'من المربع $a^2$ تنزع الشريطين الأحمرين $ab$. والمربع الأخضر في الزاوية $b^2$ موجود في الشريطين كليهما، فقد نزعته إذن مرتين. فيعود مرة واحدة: $+\\,b^2$.'],
        ['Aus dem Quadrat $a^2$ wird die Ecke $b^2$ herausgeschnitten. Das blaue Stück wird gedreht und rechts angelegt: Es entsteht ein Rechteck mit den Seiten $a + b$ und $a - b$.',
            'من المربع $a^2$ تُقَصّ الزاوية $b^2$. ثم تُدار القطعة الزرقاء وتوضع على اليمين: فينتج مستطيل ضلعاه $a + b$ و$a - b$.'],
        // wegzeit8
        ['geht zu Fuß zur Haltestelle', 'تمشي إلى المحطة'], ['Der Graph steigt gleichmäßig.', 'يصعد التمثيل البياني بانتظام.'],
        ['wartet an der Haltestelle', 'تنتظر في المحطة'], ['Der Graph verläuft waagerecht: Die Zeit läuft, der Weg bleibt gleich.', 'التمثيل البياني أفقي: الزمن يمضي، والمسافة تبقى كما هي.'],
        ['fährt mit dem Bus', 'تركب الحافلة'], ['Hier steigt der Graph am steilsten.', 'هنا يصعد التمثيل البياني بأشدّ انحدار.'],
        ['geht das letzte Stück zur Schule', 'تمشي الجزء الأخير إلى المدرسة'], ['Der Graph steigt flacher als beim ersten Fußweg.', 'يصعد التمثيل البياني بانحدار أقل مما في المشي الأول.'],
        ['$ m pro Minute. ', '$ م في الدقيقة. '],
        // lgs8
        ['<b>Probe</b> in beiden Gleichungen, dann die Lösungsmenge.', '<b>التحقق</b> في المعادلتين، ثم مجموعة الحل.'],
        ['Klammer auflösen und zusammenfassen.', 'فكّ القوس واجمع الحدود المتشابهة.'],
        ['Löse beide Gleichungen nach $y$ auf.', 'حلّ المعادلتين بالنسبة إلى $y$.'],
        ['Die rechten Seiten sind beide gleich $y$, also sind sie gleich: Gleichsetzen.', 'الطرفان الأيمنان يساوي كلٌّ منهما $y$، إذن هما متساويان: المساواة.'],
        ['Alle $x$ nach links, alle Zahlen nach rechts, dann teilen.', 'كل حدود $x$ إلى اليسار، وكل الأعداد إلى اليمين، ثم اقسم.'],
        ['Multipliziere so, dass die Zahlen vor $y$ entgegengesetzt gleich werden.', 'اضرب بحيث يصبح معاملا $y$ متعاكسين.'],
        ['Addiere die beiden Gleichungen: $y$ fällt weg.', 'اجمع المعادلتين: يُحذَف $y$.'],
        // streckung8
        ['Mit $k = 0$ fallen alle Bildpunkte auf $Z$: Das Bild ist nur noch ein Punkt.', 'عندما $k = 0$ تقع كل نقاط الصورة على $Z$: الصورة نقطة واحدة فقط.'],
        ['Mit $k = 1$ bleibt jeder Punkt, wo er ist.', 'عندما $k = 1$ تبقى كل نقطة في مكانها.'],
        ['Mit $k = -1$ ist die Streckung eine Punktspiegelung an $Z$.', 'عندما $k = -1$ يكون التحاكي انعكاسًا في النقطة $Z$.'],
        ['Bei negativem $k$ liegt jeder Bildpunkt auf der anderen Seite von $Z$. Die Bildstrecken sind $|k| = ', 'عندما يكون $k$ سالبًا تقع كل نقطة صورة في الجهة الأخرى من $Z$. أطوال قطع الصورة تساوي $|k| = '],
        ['$-mal so lang.', '$ أمثال الأطوال الأصلية.'], ['Eine <b>Vergrößerung</b>', '<b>تكبير</b>'], ['<b>Eine Verkleinerung</b>', '<b>تصغير</b>'],
        [': Jede Strecke wird $', ': كل قطعة مستقيمة تصبح $'], ['$-mal so lang, die Fläche $k^2 = ', '$ أمثال طولها، والمساحة $k^2 = '], ['$-mal so groß.', '$ أمثالها.'],
        [' Alle Winkel bleiben gleich.', ' وتبقى كل الزوايا كما هي.'],
        ['Zieh an $Z$, $A$, $B$ und $C$. Die gestrichelten Strahlen beginnen in $Z$ und gehen durch Punkt und Bildpunkt.',
            'اسحب $Z$ و$A$ و$B$ و$C$. أنصاف المستقيمات المتقطّعة تبدأ من $Z$ وتمرّ بالنقطة وبصورتها.'],
        // aehnlich8
        [' Alle Winkel stimmen überein, und alle Seiten sind mit demselben Faktor $k \\approx ', ' كل الزوايا متساوية، وكل الأضلاع مضروبة في المعامل نفسه $k \\approx '],
        ['$ gestreckt.', '$.'], [' Mit $k = 1$ sind die Dreiecke sogar kongruent.', ' وعندما $k = 1$ يكون المثلثان متطابقين أيضًا.'],
        ['Noch nicht ähnlich: ', 'ليسا متشابهين بعد: '], ['Nur ein Winkel stimmt.', 'زاوية واحدة فقط متساوية.'], ['Kein Winkel stimmt.', 'لا توجد زاوية متساوية.'],
        [' Die Seitenverhältnisse sind verschieden.', ' نسب الأضلاع مختلفة.'],
        ['Zieh die gelben Ecken auf die Gitterpunkte. Schaffst du ein Dreieck, das ähnlich zum gegebenen ist, aber anders liegt?',
            'اسحب الرؤوس الصفراء إلى نقاط الشبكة. هل تستطيع أن ترسم مثلثًا يشابه المثلث المعطى، لكنه في وضع آخر؟'],
        // gulliver8
        ['Gulliver ist 12-mal so groß wie ein Liliputaner. Seine Haut hat also die $144$-fache Fläche, sein Körper das $1728$-fache Volumen. ',
            'طول غوليفر 12 مثلًا لطول أحد أقزام ليليبوت. إذن مساحة جلده $144$ مثلًا، وحجم جسمه $1728$ مثلًا. '],
        ['Bei Jonathan Swift rechnen die Mathematiker des Kaisers genau so und geben ihm jeden Tag Essen für 1724 Liliputaner, vier weniger als $12^3$.',
            'وعند جوناثان سويفت يحسب رياضيو الإمبراطور بالطريقة نفسها تمامًا، فيعطونه كل يوم طعام 1724 قزمًا، أي أقل من $12^3$ بأربعة.'],
        // schatten8
        ['Gemessen: Der Stab ist $2$ m hoch, sein Schatten ist $s \\approx ', 'القياس: طول العصا $2$ م، وطول ظلّها $s \\approx '],
        ['$ m lang. Der Schatten des Baums ist $S \\approx ', '$ م. وطول ظل الشجرة $S \\approx '], ['$ m lang.', '$ م.'],
        ['Die Sonnenstrahlen fallen parallel ein. Das blaue und das gelbe Dreieck sind deshalb ähnlich: $', 'أشعة الشمس تسقط متوازية. لذلك المثلثان الأزرق والأصفر متشابهان: $'],
        ['. Tatsächlich ist der Baum $', '. وفي الحقيقة ارتفاع الشجرة $'], ['$ m hoch.', '$ م.'],
        ['Du hältst ein gleichschenklig-rechtwinkliges Dreieck vor das Auge (Augenhöhe $1{,}6$ m) und peilst an seiner langen Seite entlang. Diese Linie steigt unter $45^\\circ$: ',
            'تمسك مثلثًا قائم الزاوية ومتساوي الساقين أمام عينك (ارتفاع العين $1{,}6$ م) وتسدّد على امتداد ضلعه الطويل. هذا الخط يصعد بزاوية $45^\\circ$: '],
        [' Du siehst genau die Spitze. ', ' ترى القمة تمامًا. '], ['Du siehst den Baum in $', 'ترى الشجرة على ارتفاع $'],
        ['$ m Höhe, unter der Spitze: Geh weiter zurück.', '$ م، تحت القمة: ارجع إلى الخلف أكثر.'],
        // sammel8
        // (the counts stand without a counted noun: «12 كيسًا» / «3 أكياس» would need the Arabic counting forms)
        ['Geöffnet: $', 'الأكياس المفتوحة: $'], ['$ Tüten · im Album: $', '$ · في الألبوم: $'], ['$ von $', '$ من $'], ['$ Bildern · doppelt: $', '$ · المكرّرة: $'],
        ['1000 Alben: Im Mittel brauchte man ', '1000 ألبوم: متوسط عدد الأكياس اللازمة '], ['$ Tüten', '$'], [' (am wenigsten $', ' (الأقل $'], ['$, am meisten $', '$، الأكثر $'],
        ['Man kann es auch ausrechnen, mit Mitteln aus der Oberstufe: $', 'ويمكن حساب ذلك أيضًا، بأدوات المرحلة الثانوية: $'],
        // mcpi8
        ['Von $', 'من $'], ['$ Punkten liegen $', '$ نقطة تقع $'], ['$ im Viertelkreis, das ist der Anteil $', '$ داخل ربع الدائرة، أي الجزء $'],
        ['Der Viertelkreis bedeckt $\\tfrac{\\pi}{4}$ des Quadrats, also ist ', 'ربع الدائرة يغطي $\\tfrac{\\pi}{4}$ من المربع، إذن '], ['(Abweichung $', '(الانحراف $'],
        ['Noch keine Punkte. Lass es regnen!', 'لا توجد نقاط بعد. دعها تمطر!'],
        // ziffern8
        ['Gerade Ziffer (0, 2, 4, 6, 8) = Wappen, ungerade = Zahl. Jede Ziffer ist ein Münzwurf.', 'الرقم الزوجي (0، 2، 4، 6، 8) = صورة، والفردي = كتابة. كل رقم رمية قطعة نقدية.'],
        ['Wappen: $', 'الصورة: $'], ['$ · Zahl: $', '$ · الكتابة: $'], ['$ · relative Häufigkeit von Wappen: $', '$ · التكرار النسبي للصورة: $'],
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // rueckwaerts8: the puzzle in words («أفكّر في عدد …»), the try, the backward solution
        [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g, (m, ops, e) => 'أفكّر في عدد وأحسب: ' +
            ops.split(', dann ').map(q => q.replace(/^plus (\d+)$/, 'أضيف $1').replace(/^minus (\d+)$/, 'أطرح $1').replace(/^mal (\d+)$/, 'أضرب في $1')
                .replace(/^geteilt durch (\d+)$/, 'أقسم على $1')).join('، ثم ') + '. فأحصل على $' + e + '$. ما هو العدد؟'],
        [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => 'إذا بدأت بالعدد $' + a + '$ تحصل على $' + b + '$. '],
        [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>([^<]*)<\/b>\./g,
            (m, e, z) => 'بالحساب إلى الخلف من $' + e + '$ بالعمليات العكسية: عدد البداية هو <b>' + z + '</b>.'],
        // gluecksrad8: the aria label (counted noun: 3–10 خانات, 11+ خانة), the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, (m, n) => 'عجلة الحظ ذات ' + n + (+n % 100 >= 3 && +n % 100 <= 10 ? ' خانات' : ' خانة')],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'آخر دورة: الخانة <b>' + f + '</b>، ' + (n ? 'لم يقع الحدث $E$.' : 'وقع الحدث $E$.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'عدد الدورات: $' + a + '$ · مرات وقوع الحدث $E$: $' + b + '$ · التكرار النسبي '],
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$.", the value, the selected node, the aria
        ...(() => {
            const NOM = { Summe: 'مجموع', Differenz: 'فرق', Produkt: 'حاصل ضرب', Quotient: 'خارج قسمة', Potenz: 'قوة' };
            const LAST = { Summe: 'الجمع', Differenz: 'الطرح', Produkt: 'الضرب', Quotient: 'القسمة', Potenz: 'الرفع إلى قوة' };
            const PART = { 'Summanden': 'حدّا الجمع', 'Minuend und Subtrahend': 'المطروح منه والمطروح', 'Faktoren': 'العاملان', 'Dividend und Divisor': 'المقسوم والمقسوم عليه' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => 'المقدار $' + t + '$ هو <b>' + NOM[k] + '</b>: آخر عملية هي ' + LAST[k] + '. '],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => PART[p] + ': $' + a + '$ و$' + b + '$.'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'الأساس $' + a + '$، الأُس $' + b + '$.'],
                [/Für \$x = ([^$]*)\$ hat er den Wert (<span class="b-res">\$[^$]*\$<\/span>)\. /g, (m, v, r) => 'عند $x = ' + v + '$ تكون قيمته ' + r + '. '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => 'المحدَّد: المقدار الجزئي $' + t + '$، وهو ' + NOM[k] + ' قيمته $' + v + '$.'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'المحدَّد: المتغيّر $x$ وقيمته $' + v + '$.'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'المحدَّد: العدد $' + v + '$.'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => 'شجرة الحساب للمقدار ' + t],
            ];
        })(),
        // (end ar-5)

        // book ar-8 mathegy8-ar:
        // labels that other dictionaries translate in another sense (gy6 "Bild", gy5 "Einheitswürfel" plural, os7 "Länge $a$" with cm)
        [/<th>Bild<\/th>/g, '<th>الصورة</th>'], [/>Einheitswürfel</g, '>مكعب الوحدة<'], [/>Länge \$([ab])\$</g, (m, v) => '>الطول $' + v + '$<'],
        // slider values with a unit (wegzeit8, schatten8)
        [/^([-−]?\d+(?:,\d+)?) min$/, '$1 دقيقة'], [/^([-−]?\d+(?:,\d+)?) m$/, '$1 م'],
        // wegzeit8: where Mia (ميا) is, what she does
        [/Nach \$t = ([^$]*)\$ min ist Mia <span class="b-res">\$([^$]*)\$ m<\/span> von zu Hause entfernt\./g,
            (m, t, v) => 'بعد $t = ' + t + '$ دقيقة تكون ميا على بعد <span class="b-res">$' + v + '$ م</span> من البيت.'],
        [/\bSie (?=geht |wartet |fährt )/g, 'هي '],
        // lgs8: the steps with a variable in them
        [/Löse Gleichung I nach \$([^$]*)\$ auf\./g, (m, v) => 'حلّ المعادلة I بالنسبة إلى $' + v + '$.'],
        [/Setze das für \$([^$]*)\$ in Gleichung II ein\./g, (m, v) => 'عوّض بذلك عن $' + v + '$ في المعادلة II.'],
        [/Nach \$([^$]*)\$ auflösen\./g, (m, v) => 'حلّ بالنسبة إلى $' + v + '$.'],
        [/Setze \$([^$]*)\$ in die umgestellte Gleichung ein\./g, (m, v) => 'عوّض بـ $' + v + '$ في المعادلة المحوَّلة.'],
        [/Setze \$([^$]*)\$ in Gleichung I \(umgestellt\) ein\./g, (m, v) => 'عوّض بـ $' + v + '$ في المعادلة I (المحوَّلة).'],
        [/Setze \$([^$]*)\$ in Gleichung I ein\./g, (m, v) => 'عوّض بـ $' + v + '$ في المعادلة I.'],
        [/Schritt (\d+) von (\d+): erst selbst überlegen, dann aufdecken\./g, 'الخطوة $1 من $2: فكّر بنفسك أولًا، ثم أظهِر الحل.'],
        // streckung8, gulliver8: aria labels and the factor sentence
        [/Zentrische Streckung des Dreiecks ABC am Zentrum Z mit dem Faktor ([-−]?\d+(?:,\d+)?)/g, 'تحاكي المثلث ABC بالمركز Z والمعامل $1'],
        [/Ein Einheitswürfel und ein Würfel aus (\d+) hoch drei Einheitswürfeln/g, 'مكعب الوحدة ومكعب مكوّن من $1 أُس ثلاثة من مكعبات الوحدة'],
        [/Alle Längen werden \$([^$]*)\$-mal so groß, jede Fläche \$([^$]*)\$-mal so groß, das Volumen \$([^$]*)\$-mal so groß\./g,
            (m, a, b, c) => 'كل الأطوال تصبح $' + a + '$ أمثالها، وكل مساحة $' + b + '$ أمثالها، والحجم $' + c + '$ أمثاله.'],
        // schatten8: the forester's triangle
        [/Auf \$d = ([^$]*)\$ m steigt sie um \$([^$]*)\$ m\./g, (m, a, b) => 'على بعد $d = ' + a + '$ م يصعد الخط بمقدار $' + b + '$ م.'],
        // sammel8: album sizes, the slots, the question
        [/^(\d+) Bilder$/, (m, n) => n + (+n <= 10 ? ' بطاقات' : ' بطاقة')], [/>(\d+) Bilder</g, (m, n) => '>' + n + (+n <= 10 ? ' بطاقات' : ' بطاقة') + '<'], [/^Bild (\d+)$/, 'البطاقة $1'],
        [/Jede Tüte enthält ein Bild\. Alle (\d+) Bilder sind gleich häufig\. Wie viele Tüten brauchst du, bis das Album voll ist\?/g,
            'في كل كيس بطاقة واحدة. والبطاقات الـ$1 كلها متساوية في التكرار. كم كيسًا تحتاج حتى يمتلئ الألبوم؟'],
        // mcpi8: the buttons "+1.000 Punkte"
        [/^\+(\d[\d\u202f]*) Punkte$/, '\u2066+$1\u2069 نقطة'], [/>\+(\d[\d\u202f]*) Punkte</g, '>\u2066+$1\u2069 نقطة<'],
        // ziffern8
        [/Ziffern 1 bis 6 sind Augenzahlen, 0, 7, 8 und 9 werden übersprungen \(grau\)\. So entstehen (\d+) Würfe\./g,
            'الأرقام من 1 إلى 6 أعداد نقاط، والأرقام 0 و7 و8 و9 تُتخطّى (رمادية). عدد الرميات الناتجة: $1.'],
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)
    ]
});
