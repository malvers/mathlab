/* js/buch-ar/gy11lk.js — Arabic for the widgets of js/buch-gy11lk.js.
 * Loaded by the Arabic editions right after js/buch-gy11lk.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy11lk.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy11lk', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // the helpers of the module (outside every widget; check.mjs gy11lk/*): the examples of epsdelta, stetigkeit, linapprox
        // ("x² bei 1" = «x² عند 1»: the formula in a left-to-right isolate U+2066 … U+2069 first, so the Arabic word decides
        // the direction of the button), the products of verflechtung ("Classic" and "Mix" stay as product names; Zartbitter /
        // Vollmilch = داكنة / بالحليب, the chocolate)
        'x² bei 1': '\u2066x²\u2069 عند 1', '(x² − 4)/(x − 2) bei 2': '\u2066(x² − 4)/(x − 2)\u2069 عند 2', 'sin x / x bei 0': '\u2066sin x / x\u2069 عند 0', '√x bei 4': '\u2066√x\u2069 عند 4',
        'Sprung bei 0': 'قفزة عند 0', 'zwei Parabel- und Geradenstücke': 'قطعتان من قطع مكافئ ومستقيم', 'Parameter $a$': 'المعلَمة $a$',
        'Gerade und Wurzel': 'مستقيم وجذر', 'Lücke füllen': 'سدّ الثغرة', 'Funktionswert $b$ an der Stelle 1': 'قيمة الدالة $b$ عند 1',
        'eˣ bei 0': '\u2066eˣ\u2069 عند 0', 'sin x bei 0': '\u2066sin x\u2069 عند 0', 'ln x bei 1': '\u2066ln x\u2069 عند 1',
        'Kakao': 'الكاكاو', 'Zucker': 'السكر', 'Milch': 'الحليب', 'Zartbitter': 'داكنة', 'Vollmilch': 'بالحليب', 'Classic': 'Classic', 'Mix': 'Mix',
        // epsdelta (lb1-1): Streifen = شريط, Behauptung = الادعاء
        'Streifenbreite $\\varepsilon$': 'عرض الشريط $\\varepsilon$',
        'Graph mit einem waagerechten Streifen der Breite Epsilon um den Grenzwert und einem senkrechten Streifen der Breite Delta um die Stelle': 'تمثيل بياني مع شريط أفقي عرضه إبسيلون حول النهاية وشريط رأسي عرضه دلتا حول النقطة',
        // stetigkeit (lb1-1): abschnittsweise definiert = معرّفة على فترات, Übergangsstelle = نقطة الانتقال, hebbar = قابل للإزالة
        'Abschnittsweise definierte Funktion mit Übergangsstelle': 'دالة معرّفة على فترات مع نقطة انتقال',
        // linapprox (lb1-2): lineare Approximation = التقريب الخطي, Ausschnitt = النافذة
        'Ausschnitt: halbe Breite $r$': 'النافذة: نصف العرض $r$',
        'Funktionsgraph und Tangente in einem Ausschnitt, der sich verkleinern lässt': 'التمثيل البياني للدالة والمماس في نافذة يمكن تصغيرها',
        // ablnachdef (lb1-2): Schrittweite = طول الخطوة, Tangente = المماس (gy7)
        'Schrittweite $h = 10^{-k}$': 'طول الخطوة $h = 10^{-k}$', 'Tangente': 'المماس', '$a = e$ setzen': 'ضع $a = e$',
        'Graph von a hoch x mit Sekante durch (0|1) und Tangente': 'التمثيل البياني لـ a أس x مع قاطع يمر بالنقطة (0; 1) ومماس',
        // produktregel (lb1-3): Zuwachs = الزيادة, Streifen = شريط, Ecke = الركن
        'Zuwachs $h$ von $x$': 'الزيادة $h$ في $x$',
        // randextrema (lb1-4): lokal / global = محلية / مطلقة, Rand (of an interval) = الطرف, Art = النوع (os8)
        'Funktionsgraph mit einem Intervall, seinen lokalen und globalen Extrema': 'التمثيل البياني لدالة مع فترة وقيمها القصوى المحلية والمطلقة',
        'linker Rand $a$': 'الطرف الأيسر $a$', 'rechter Rand $b$': 'الطرف الأيمن $b$', 'lokales Maximum': 'قيمة عظمى محلية',
        'lokales Minimum': 'قيمة صغرى محلية', 'Rand': 'الطرف', 'Art': 'النوع', 'Globales Maximum': 'القيمة العظمى المطلقة', 'globales Minimum': 'القيمة الصغرى المطلقة',
        // drehraum (lb2): Drehachse = محور الدوران, Drehmatrix = مصفوفة الدوران
        'Dieses Bild braucht js/buch-vektoren.js.': 'تحتاج هذه الصورة إلى js/buch-vektoren.js.', 'Drehachse:': 'محور الدوران:', 'Drehachse': 'محور الدوران',
        'x-Achse': 'محور x', 'y-Achse': 'محور y', 'z-Achse': 'محور z',
        'Ein Haus wird im Raum um eine Koordinatenachse gedreht': 'بيت يدور في الفضاء حول أحد محاور الإحداثيات',
        // verflechtung (lb2): Verflechtung = التشابك الإنتاجي, ME (Mengeneinheit) = وحدة, Rohstoff / Zwischen- / Endprodukt = مادة خام /
        // منتج وسيط / منتج نهائي, Tafel (chocolate) = لوح, Box = علبة
        'Tafeln „Classic“ $e_1$': 'ألواح «Classic» $e_1$', 'Boxen „Mix“ $e_2$': 'علب «Mix» $e_2$',
        // rettung (lb1-5): Rettungsschwimmerin = المنقذة, Lot = العمود, Brechungsgesetz = قانون الانكسار; m/s = م/ث
        'Tempo im Sand $v_1$ (m/s)': 'السرعة في الرمل $v_1$ (م/ث)', 'Tempo im Wasser $v_2$ (m/s)': 'السرعة في الماء $v_2$ (م/ث)',
        'Strand und Wasser: der Weg der Rettungsschwimmerin von A über den Punkt P an der Wasserlinie zum Schwimmer B':
            'الشاطئ والماء: طريق المنقذة من A عبر النقطة P على خط الماء إلى السبّاح B',
        'Die Zeit T in Abhängigkeit vom Punkt x, an dem sie ins Wasser geht': 'الزمن T بدلالة النقطة x التي تدخل عندها الماء',
        'Sand': 'الرمل', 'Wasser': 'الماء', 'T in s': 'T بالثواني',
        // fixpunkt (wb2): Fixpunkt = النقطة الثابتة, anziehend / abstoßend = جاذبة / طاردة, Spinnennetz = شبكة العنكبوت, Zyklus = دورة
        'Funktion φ': 'الدالة φ', 'Fixpunktiteration: Spinnennetz zwischen dem Graphen von φ und der Geraden y = x': 'تكرار النقطة الثابتة: شبكة عنكبوت بين التمثيل البياني للدالة φ والمستقيم y = x',
        '10 Schritte': '10 خطوات',
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // titelbildgy11lk (start page): an SVG aria-label only matches as a phrase
        ['Titelbild: eine Kurve mit Tangente, der Epsilon-Delta-Streifen um einen Punkt und eine Fixpunktiteration als Spinnennetz', 'صورة الغلاف: منحنى مع مماس، وشريط إبسيلون–دلتا حول نقطة، وتكرار النقطة الثابتة على شكل شبكة عنكبوت'],
        // epsdelta (the two \text{} of the exact δ close the formula: Arabic stays out of KaTeX)
        ['$, Behauptung: $', '$، الادعاء: $'], ['$. Orange: alle $y$ mit $|y - ', '$. بالبرتقالي: كل قيم $y$ التي فيها $|y - '],
        ['Blau: Für alle $x \\neq ', 'بالأزرق: لكل $x \\neq '], ['$ mit $|x - ', '$ مع $|x - '],
        ['| < \\delta$ liegt $f(x)$ im orangen Streifen. Das größte passende $\\delta$ ist hier etwa <b>$', '| < \\delta$ تقع $f(x)$ في الشريط البرتقالي. أكبر $\\delta$ مناسبة هنا تساوي تقريبًا <b>$'],
        [' (exakt: $', ' (بالضبط: $'],
        ['. Mach $\\varepsilon$ kleiner: Es gibt immer noch ein $\\delta > 0$. Genau das heißt „Grenzwert“.', '. صغّر $\\varepsilon$: ستجد دائمًا $\\delta > 0$. وهذا بالضبط معنى «النهاية».'],
        ['Kein $\\delta$ passt:', 'لا توجد $\\delta$ مناسبة:'],
        ['So nah man der 0 von links auch kommt, dort ist $f(x) = -1$, also mindestens 2 vom behaupteten Grenzwert entfernt. Für $\\varepsilon < 2$ scheitert jede Wahl. Die Funktion hat bei 0 keinen Grenzwert, nur einseitige.',
            'مهما اقتربنا من 0 من اليسار، تكون هناك $f(x) = -1$، أي على بعد 2 على الأقل من النهاية المدّعاة. وعندما $\\varepsilon < 2$ يفشل كل اختيار. ليس للدالة نهاية عند 0، بل نهايتان من جهة واحدة فقط.'],
        ['\\text{ rechts, }', '$ من اليمين، $'], ['\\text{ links, also }', '$ من اليسار، أي $'],
        // stetigkeit ("<b>Stetig an der Stelle 1:</b>" and the end of the jump sentence have their rules below)
        [':</b> linksseitiger Grenzwert, rechtsseitiger Grenzwert und Funktionswert stimmen überein. Der Graph lässt sich ohne Absetzen zeichnen.',
            ':</b> النهاية من اليسار والنهاية من اليمين وقيمة الدالة متساوية. يمكن رسم التمثيل البياني دون رفع القلم.'],
        ['<b>Sprungstelle:</b> Die einseitigen Grenzwerte sind verschieden, der Graph springt um ', '<b>نقطة قفز:</b> النهايتان من جهة واحدة مختلفتان، والتمثيل البياني يقفز بمقدار '],
        ['. Stetig wird $f$ nur für $', '. تصبح $f$ متصلة فقط عندما $'], ['<b>Hebbare Unstetigkeit:</b> Der Grenzwert ', '<b>عدم اتصال قابل للإزالة:</b> النهاية '],
        [' existiert, aber der Funktionswert ist ', ' موجودة، لكن قيمة الدالة '], ['. Mit $b = ', '. عندما $b = '], ['$ wird die Lücke geschlossen.', '$ تُسدّ الثغرة.'],
        // linapprox (the separable verb "weicht … ab" as three pieces)
        ['$, Tangente in $x_0 = ', '$، المماس عند $x_0 = '], ['$, also $f(x_0 + h)', '$، أي $f(x_0 + h)'],
        ['Am Rand des Ausschnitts ($h = \\pm', 'عند طرف النافذة ($h = \\pm'], ['$) weicht die Tangente höchstens um ', '$) يبتعد المماس عن المنحنى بمقدار '],
        [' ab, das sind ', ' على الأكثر، أي '],
        [' pro Einheit von $h$. Verkleinere $r$: Der Fehler schrumpft schneller als $h$, die Kurve sieht im Kleinen aus wie ihre Tangente.',
            ' لكل وحدة من $h$. صغّر $r$: يصغر الخطأ أسرع من $h$، ويبدو المنحنى عن قرب مثل مماسه.'],
        // ablnachdef ("Für $a = 2$ geht der Quotient gegen …" has its rule below; the engine has made (0 \mid 1) into (0; 1) before)
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0; 1)$.', ': يكفي أن نعرف نهاية $\\dfrac{a^h - 1}{h}$ عندما $h \\to 0$، أي الميل عند $(0;\\ 1)$.'],
        [': Es genügt, den Grenzwert von $\\dfrac{a^h - 1}{h}$ für $h \\to 0$ zu kennen, den Anstieg in $(0 \\mid 1)$.', ': يكفي أن نعرف نهاية $\\dfrac{a^h - 1}{h}$ عندما $h \\to 0$، أي الميل عند $(0;\\ 1)$.'],
        ['$ geht der Quotient gegen $\\ln a \\approx ', '$ يقترب خارج القسمة من $\\ln a \\approx '],
        ['$, also $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. ', '$، أي $\\left(a^x\\right)\' = \\ln a \\cdot a^x$. '],
        ['Für $a = e$ ist der Grenzwert genau 1: $\\left(e^x\\right)\' = e^x$.', 'عندما $a = e$ تساوي النهاية 1 بالضبط: $\\left(e^x\\right)\' = e^x$.'],
        ['Bei welcher Basis ist der Grenzwert genau 1?', 'عند أي أساس تساوي النهاية 1 بالضبط؟'],
        // produktregel: the SVG aria-label (only as a phrase) and the sentences
        ['Rechteck mit den Seiten u und v und seinem Zuwachs aus zwei Streifen und einer Ecke', 'مستطيل ضلعاه u وv، وزيادته من شريطين وركن'],
        ['$, $v(x) = \\tfrac12 x^2 + 1$ bei $x = 1{,}5$. Wächst $x$ um $h$, wächst die Fläche $u \\cdot v$ um zwei Streifen und eine Ecke:',
            '$، $v(x) = \\tfrac12 x^2 + 1$ عند $x = 1{,}5$. إذا زادت $x$ بمقدار $h$، تزداد المساحة $u \\cdot v$ بشريطين وركن:'],
        ['Für $h \\to 0$ geht die Ecke $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ gegen $0 \\cdot v\'$, übrig bleibt $u\\,v\' + u\'\\,v = ',
            'عندما $h \\to 0$ يقترب الركن $\\Delta u \\cdot \\tfrac{\\Delta v}{h}$ من $0 \\cdot v\'$، ويبقى $u\\,v\' + u\'\\,v = '],
        ['$: die <b>Produktregel</b>.', '$: <b>قاعدة الضرب</b>.'],
        // randextrema
        ['$ auf $[', '$ على $['],
        [']$. Kandidaten: die Stellen mit $f\'(x) = 0$ und Vorzeichenwechsel im Inneren, dazu die beiden Ränder.',
            ']$. النقاط المرشّحة: النقاط الداخلية التي فيها $f\'(x) = 0$ مع تغيّر الإشارة، ومعها طرفا الفترة.'],
        [' auf dem Intervall. ', ' على الفترة. '],
        ['Ein globales Extremum liegt am <b>Rand</b>: Dort ist $f\'$ nicht null.', 'توجد قيمة قصوى مطلقة عند <b>الطرف</b>: هناك لا تساوي $f\'$ صفرًا.'],
        ['Hier liegen beide globalen Extrema im Inneren.', 'هنا تقع القيمتان القصويان المطلقتان كلتاهما داخل الفترة.'],
        // drehraum ("Drehung um die z-Achse um 90°:" has its rule below)
        ['$. Die Koordinate längs der Drehachse bleibt gleich, ', '$. الإحداثي على امتداد محور الدوران يبقى كما هو، '], ['die beiden anderen werden wie in der Ebene gedreht.', 'والإحداثيان الآخران يدوران كما في المستوى.'],
        // verflechtung (the order sentence and the quantities under the boxes have their rules below; the node letters R, Z, E stay as on the page)
        ['Gozinto-Graph: drei Rohstoffe, zwei Zwischenprodukte, zwei Endprodukte, an den Pfeilen die benötigten Mengen', 'مخطط غوزينتو: ثلاث مواد خام، ومنتجان وسيطان، ومنتجان نهائيان، وعلى الأسهم الكميات اللازمة'],
        ['Zwischenprodukte: $\\vec{z} = B \\cdot \\vec{e} = ', 'المنتجات الوسيطة: $\\vec{z} = B \\cdot \\vec{e} = '], ['Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', 'المواد الخام: $\\vec{r} = A \\cdot \\vec{z} = '],
        ['$, Rohstoffe: $\\vec{r} = A \\cdot \\vec{z} = ', '$، المواد الخام: $\\vec{r} = A \\cdot \\vec{z} = '],
        ['In einem Schritt: $C = A \\cdot B = ', 'في خطوة واحدة: $C = A \\cdot B = '], ['$ gibt den Rohstoffbedarf je Endprodukt an, und $C \\cdot \\vec{e} = ', '$ تعطي حاجة كل منتج نهائي من المواد الخام، و$C \\cdot \\vec{e} = '],
        // verflechtung: fallbacks of the order rule below for the source pieces (the rule sees the whole sentence first)
        [' Tafeln und ', ' لوحًا و'], [' Boxen braucht man <b>', ' علبة يلزم <b>'], [' ME Kakao, ', ' وحدة كاكاو، و'], [' ME Zucker und ', ' وحدة سكر و'], [' ME Milch</b>.', ' وحدة حليب</b>.'],
        // rettung (m and s as م and ث)
        ['Bei $x = ', 'عند $x = '], ['$ m braucht sie ', '$ م تحتاج إلى '], [' s, am schnellsten ist sie bei <b>$x \\approx ', ' ث، وتكون أسرع ما يمكن عند <b>$x \\approx '],
        ['$ m</b> mit ', '$ م</b> بزمن '], [' s (grün).', ' ث (بالأخضر).'],
        ['Winkel zum Lot: im Sand $\\alpha = ', 'الزاويتان مع العمود: في الرمل $\\alpha = '], ['$, im Wasser $\\beta = ', '$، في الماء $\\beta = '],
        ['$. Im Optimum ist $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: ', '$. في الحالة المثلى $\\dfrac{\\sin\\alpha}{v_1} = \\dfrac{\\sin\\beta}{v_2}$: '],
        ['$ und $\\dfrac{\\sin ', '$ و$\\dfrac{\\sin '], ['$, das Brechungsgesetz.', '$ – قانون الانكسار.'],
        // fixpunkt
        ['Hier ist $\\varphi\'(x^*) = 0$: Die Folge konvergiert extrem schnell, die Zahl der richtigen Stellen verdoppelt sich etwa bei jedem Schritt (das ist das Newton-Verfahren für $x^2 - 2 = 0$).',
            'هنا $\\varphi\'(x^*) = 0$: تتقارب المتتالية بسرعة كبيرة جدًا، ويتضاعف عدد الأرقام الصحيحة تقريبًا في كل خطوة (هذه هي طريقة نيوتن للمعادلة $x^2 - 2 = 0$).'],
        ['Wegen $|\\varphi\'(x^*)| < 1$ ist der Fixpunkt <b>anziehend</b>: Nahe bei $x^*$ schrumpft der Fehler bei jedem Schritt etwa um diesen Faktor.',
            'بما أن $|\\varphi\'(x^*)| < 1$ فإن النقطة الثابتة <b>جاذبة</b>: بالقرب من $x^*$ يصغر الخطأ في كل خطوة بهذا العامل تقريبًا.'],
        [' Weil $\\varphi\' < 0$ ist, springt die Folge um den Fixpunkt herum (Spirale).', ' وبما أن $\\varphi\' < 0$، تقفز المتتالية من جهة إلى أخرى حول النقطة الثابتة (حلزون).'],
        [' Weil $\\varphi\' > 0$ ist, nähert sie sich von einer Seite (Treppe).', ' وبما أن $\\varphi\' > 0$، تقترب المتتالية من جهة واحدة (درج).'],
        ['Hier ist $|\\varphi\'(x^*)| = 1$: Der Satz sagt nichts. Bei $\\varphi(x) = \\tfrac2x$ springt die Folge ewig zwischen zwei Werten hin und her, ein Zyklus.',
            'هنا $|\\varphi\'(x^*)| = 1$: المبرهنة لا تقول شيئًا. عند $\\varphi(x) = \\tfrac2x$ تقفز المتتالية بلا نهاية ذهابًا وإيابًا بين قيمتين – دورة.'],
        ['Wegen $|\\varphi\'(x^*)| > 1$ ist der Fixpunkt <b>abstoßend</b>: Selbst ganz nahe bei $x^*$ wächst der Fehler, die Folge läuft weg.',
            'بما أن $|\\varphi\'(x^*)| > 1$ فإن النقطة الثابتة <b>طاردة</b>: حتى بالقرب الشديد من $x^*$ يكبر الخطأ، وتبتعد المتتالية.'],
        ['$ mit $\\varphi(x) = ', '$ مع $\\varphi(x) = '], ['$, Fixpunkt $x^* \\approx ', '$، النقطة الثابتة $x^* \\approx '], ['$ (grün), $|\\varphi\'(x^*)| \\approx ', '$ (بالأخضر)، $|\\varphi\'(x^*)| \\approx '],
        // "$x_{5} = \text{sehr groß}$": the Arabic word after the formula (Arabic inside KaTeX turns it round)
        [' = \\text{sehr groß}$', ' =$ كبير جدًا'], ['\\text{sehr groß}', '\\gg 1'],
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // stetigkeit: "<b>Stetig an der Stelle 1:</b>" → «<b>متصلة عند 1:</b>»; the jump sentence ends «تصبح $f$ متصلة فقط عندما $a = 1$.»
        [/<b>Stetig an der Stelle ([^:<]+):/g, (m, x) => '<b>متصلة عند ' + x + ':'],
        [/\. Stetig wird \$f\$ nur für \$([ab]) = ([^$]*)\$\./g, (m, k, v) => '. تصبح $f$ متصلة فقط عندما $' + k + ' = ' + v + '$.'],
        // ablnachdef: "Für $a = 2$ geht der Quotient gegen $\ln a \approx …$" → «عندما $a = 2$ يقترب خارج القسمة من $\ln a \approx …$»
        [/Für \$a = ([^$]*)\$ geht der Quotient gegen \$\\ln a \\approx ([^$]*)\$, also /g, (m, a, l) => 'عندما $a = ' + a + '$ يقترب خارج القسمة من $\\ln a \\approx ' + l + '$، أي '],
        // randextrema: the Arabic comma between the two global extrema
        [/(\d), (<span style="color:rgb\(160,200,90\)">)/g, (m, d, t) => d + '، ' + t],
        // … and a negative extremum («القيمة الصغرى المطلقة −2») in a left-to-right isolate (U+2066 … U+2069): U+2212 is a neutral
        // in a right-to-left line
        [/(<\/span> )(−[\d,]+)/g, (m, t, n) => t + '\u2066' + n + '\u2069'],
        // drehraum: "Drehung um die z-Achse um 90°:" → «الدوران حول محور z بزاوية 90°:»
        [/Drehung um die ([xyz])-Achse um (\d+)°:/g, (m, a, w) => 'الدوران حول محور ' + a + ' بزاوية ' + w + '°:'],
        // verflechtung: the order sentence in Arabic word order with the counting forms (لوح، علبة، وحدة: 1 / 2 / 3–10 / 11+),
        // the quantities under the boxes ("12 ME" → «12 وحدة», an SVG label: it starts with U+200F, no isolates)
        [/Für ([\d.]+) Tafeln und ([\d.]+) Boxen braucht man <b>([\d.]+) ME Kakao, ([\d.]+) ME Zucker und ([\d.]+) ME Milch<\/b>\./g, (m, a, b, c, d, e) => {
            const cnt = (s, one, two, few, many) => { const n = +s.replace(/\./g, ''); return n === 1 ? one + ' واحد' : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? s + ' ' + few : s + ' ' + many; };
            return 'لإنتاج ' + cnt(a, 'لوح', 'لوحين', 'ألواح', 'لوحًا') + ' و' + cnt(b, 'علبة', 'علبتين', 'علب', 'علبة').replace('علبة واحد', 'علبة واحدة') + ' يلزم <b>' +
                c + ' وحدة كاكاو، و' + d + ' وحدة سكر، و' + e + ' وحدة حليب</b>.';
        }],
        [/(<text class="lk-gz-qty"[^>]*>)([\d.]+) ME<\/text>/g, (m, t, q) => t + '\u200f' + q + ' وحدة</text>'],
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
