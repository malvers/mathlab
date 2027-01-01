/* js/buch-ar/gy5.js — Arabic for the widgets of js/buch-gy5.js.
 * Loaded by the Arabic editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy5.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy5', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // stellenwert5: جدول المنازل with the classes المليارات، الملايين، الآلاف، الآحاد (the column letters م ع آ are a rule);
        // ▲ ▼ as زائد / ناقص (the same word "plus" is the label of the second number of linien5)
        'MRD.': 'مليار', 'MILLIONEN': 'الملايين', 'TAUSENDER': 'الآلاف', 'EINER': 'الآحاد',
        'Zufallszahl': 'عدد عشوائي', 'Alles auf 0': 'الكل إلى 0', 'plus': 'زائد', 'minus': 'ناقص',
        'Tippe auf ▲ oder ▼, um eine Ziffer zu ändern. Jede Stelle ist zehnmal so viel wert wie die Stelle rechts daneben.':
            'انقر على ▲ أو ▼ لتغيّر رقمًا. قيمة كل منزلة عشرة أمثال قيمة المنزلة التي على يمينها.',
        'Eine natürliche Zahl, keine Stelle nach dem Komma.': 'عدد طبيعي: لا منازل بعد الفاصلة.',
        // zahlenstrahl5: التقريب إلى الأعلى / إلى الأدنى
        'Zehner': 'العشرات', 'Hunderter': 'المئات', 'Tausender': 'الآلاف', 'Zehntausender': 'عشرات الآلاف',
        'Hunderttausender': 'مئات الآلاف', 'Millionen': 'الملايين', 'Runden auf': 'التقريب إلى', 'Neue Zahl': 'عدد جديد',
        'Mitte': 'المنتصف',
        'Zieh den Punkt. Liegt er genau in der Mitte oder rechts davon, wird aufgerundet, sonst abgerundet.':
            'اسحب النقطة. إذا وقعت في المنتصف تمامًا أو على يمينه، نقرّب إلى الأعلى، وإلا نقرّب إلى الأدنى.',
        // sieb5: غربال إراتوستينس، الشطب، التحليل إلى عوامل أولية
        'Nächster Schritt': 'الخطوة التالية', 'Von vorn': 'من البداية',
        'Tippe auf eine Zahl: Du siehst alle ihre Teiler und ihre Zerlegung in Primfaktoren.':
            'انقر على عدد: ترى كل قواسمه وتحليله إلى عوامل أولية.',
        'Starte das Sieb mit „Nächster Schritt“.': 'ابدأ الغربال بزر «الخطوة التالية».',
        'Die 1 ist <b>keine Primzahl</b>: Sie hat nur einen einzigen Teiler.': 'العدد 1 <b>ليس عددًا أوليًا</b>: له قاسم واحد فقط.',
        'Die 2 ist die erste Primzahl. Alle ihre Vielfachen 4, 6, 8, … sind gestrichen.': 'العدد 2 هو أول عدد أولي. كل مضاعفاته 4، 6، 8، … مشطوبة.',
        'Die 3 ist die nächste Primzahl. Ihre Vielfachen 6, 9, 12, … sind gestrichen.': 'العدد 3 هو العدد الأولي التالي. مضاعفاته 6، 9، 12، … مشطوبة.',
        'Die 5 ist die nächste Primzahl. Gestrichen: 10, 15, 20, …': 'العدد 5 هو العدد الأولي التالي. المشطوب: 10، 15، 20، …',
        'Die 7 ist die nächste Primzahl. Neu gestrichen: 49, 77, 91 und die anderen Vielfachen.':
            'العدد 7 هو العدد الأولي التالي. شُطب الآن: 49، 77، 91 وبقية مضاعفاته.',
        'Fertig! Die nächste Zahl wäre 11, aber 11 · 11 = 121 liegt schon über 100. Alle übrigen Zahlen sind <b>Primzahlen</b>: Es sind 25 Stück.':
            'انتهينا! العدد التالي هو 11، لكن \u206611 × 11 = 121\u2069 أكبر من 100. كل الأعداد الباقية <b>أعداد أولية</b>، وعددها 25.',
        'Die 1 hat nur sich selbst als Teiler.': 'للعدد 1 قاسم واحد فقط: هو نفسه.',
        'Zerlegung in Primfaktoren': 'التحليل إلى عوامل أولية',
        // bruch5: دائرة، مستطيل، شريط؛ التوسيع (ضرب البسط والمقام)، الاختصار؛ كسر حقيقي / غير حقيقي، عدد كسري
        'Kreis': 'دائرة', 'Rechteck': 'مستطيل', 'Streifen': 'شريط', 'Bild': 'الشكل', 'weniger': 'أقل', 'mehr': 'أكثر',
        'Zähler': 'البسط', 'Nenner': 'المقام', 'Erweitern mit 2': 'وسّع بـ 2', 'mit 3': 'بـ 3', 'Kürzen': 'اختصر',
        'Null Teile: der Bruch hat den Wert 0.': 'لا أجزاء: قيمة الكسر 0.',
        'Ein <b>echter Bruch</b>: weniger als ein Ganzes.': '<b>كسر حقيقي</b>: أقل من الواحد الصحيح.',
        'Genau <b>ein Ganzes</b>.': '<b>واحد صحيح</b> تمامًا.', 'Der Bruch lässt sich nicht weiter kürzen.': 'لا يمكن اختصار الكسر أكثر من ذلك.',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            'اكتب كسورًا مثل 3/4 أو أعدادًا عشرية مثل 0,7، وأعدادًا أكبر من 1 أيضًا حتى 3.',
        'Zahlenstrahl mit zwei Zahlen': 'مستقيم الأعداد مع عددين',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': 'من فضلك اكتب عددين بين 0 و3، مثلًا 3/4 أو 0,7.',
        // einheiten5: درج الوحدات (الطول، الكتلة، الزمن، المساحة، الحجم); the unit words are a rule
        'Länge': 'الطول', 'Masse': 'الكتلة', 'Zeit': 'الزمن', 'Fläche': 'المساحة', 'Volumen': 'الحجم', 'Größe': 'الكمية', 'Wert': 'القيمة',
        'von Einheit': 'من الوحدة', 'in Einheit': 'إلى الوحدة', 'in': 'إلى',
        'Bitte eine Zahl eingeben, zum Beispiel 3,5.': 'من فضلك اكتب عددًا، مثلًا 3,5.',
        'Gleiche Einheit, nichts zu tun.': 'الوحدة نفسها، لا شيء يتغيّر.',
        'Bei Flächen ist die Umrechnungszahl immer 100.': 'في وحدات المساحة يكون عدد التحويل دائمًا 100.',
        'Bei Volumen ist die Umrechnungszahl immer 1000.': 'في وحدات الحجم يكون عدد التحويل دائمًا 1000.',
        'Achtung: Bei der Zeit gibt es keine Zehnerschritte.': 'انتبه: في وحدات الزمن لا تكون الخطوات عشرية.',
        // komma5: الفاصلة تنتقل
        'Neu': 'من جديد',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            'عند الضرب في 10 ينتقل كل رقم منزلة واحدة إلى اليسار، وعند القسمة على 10 إلى اليمين. ونقول باختصار: الفاصلة تنتقل.',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': 'غير ممكن: ستخرج الأرقام من الجدول.',
        // mittel5: الوسط الحسابي as توزيع الأعمدة بالتساوي
        'Ausgleichen': 'وزّع بالتساوي', 'Neue Werte': 'قيم جديدة', 'Mittelwert': 'الوسط الحسابي', 'Säulen mit dem Mittelwert': 'أعمدة مع وسطها الحسابي',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            'اسحب الأعمدة إلى الأعلى أو إلى الأسفل. زر «وزّع بالتساوي» يقسم كل شيء بعدل: يحصل كل عمود على المقدار نفسه.',
        'Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).': 'ما كان فوق الخط (رمادي متقطّع) يملأ الفراغات (الصفراء) تمامًا.',
        // winkel5: قياس الزاوية وتقديرها، ضلعا الزاوية، عكس اتجاه عقارب الساعة; the kinds of angle are a rule
        'Messen': 'القياس', 'Schätzen': 'التقدير', 'Modus': 'الوضع', 'Deine Schätzung': 'تقديرك', 'Schätzung in Grad': 'التقدير بالدرجات',
        'Neuer Winkel': 'زاوية جديدة', 'Ausgezeichnet': 'ممتاز', 'Bitte eine Zahl eingeben.': 'من فضلك اكتب عددًا.',
        'Zieh am Ende des zweiten Schenkels. Gemessen wird gegen den Uhrzeigersinn, vom liegenden Schenkel aus.':
            'اسحب طرف الضلع الثاني. نقيس عكس اتجاه عقارب الساعة، بدءًا من الضلع الأفقي.',
        'Wie groß ist dieser Winkel? Schätze, ohne zu messen, und tippe auf „Prüfen“.': 'كم قياس هذه الزاوية؟ قدّر دون أن تقيس، ثم انقر على «تحقّق».',
        // koord5: المستوى الإحداثي، نقاط الشبكة، المستقيمات المتوازية والمتعامدة (every Arabic sentence starts with an Arabic word,
        // so it runs right to left)
        'Geraden ein/aus': 'المستقيمات: إظهار / إخفاء', 'Finde den Punkt': 'جد النقطة',
        'Zieh die Punkte. Sie rasten auf den Gitterpunkten ein. Erst nach rechts (x), dann nach oben (y).':
            'اسحب النقاط. إنها تثبت على نقاط الشبكة. أولًا إلى اليمين (x)، ثم إلى الأعلى (y).',
        'Koordinatensystem mit vier Punkten': 'مستوى إحداثي فيه أربع نقاط',
        'g ∥ h: Die Geraden sind <b>parallel</b>, sie schneiden sich nie.': 'المستقيمان g ∥ h <b>متوازيان</b>: لا يتقاطعان أبدًا.',
        'g ⊥ h: Die Geraden stehen <b>senkrecht</b> aufeinander.': 'المستقيمان g ⊥ h <b>متعامدان</b>.',
        'g und h sind weder parallel noch senkrecht. Versuche, sie parallel oder senkrecht zu stellen.':
            'المستقيمان g وh ليسا متوازيين ولا متعامدين. حاول أن تجعلهما متوازيين أو متعامدين.',
        // quader5: متوازي المستطيلات، الرسم المائل، الشبكة، مكعبات الوحدة; Kante = حرف, Fläche = وجه (as the Mashreq grade 5 books)
        'Schrägbild': 'الرسم المائل', 'Netz': 'الشبكة', 'Einheitswürfel': 'مكعبات الوحدة', 'Ansicht': 'المنظر',
        'Länge a (cm)': 'الطول a (سم)', 'Breite b (cm)': 'العرض b (سم)', 'Höhe c (cm)': 'الارتفاع c (سم)',
        'hinten': 'الخلف', 'oben': 'الأعلى', 'vorn': 'الأمام', 'unten': 'الأسفل', 'links': 'اليسار', 'rechts': 'اليمين',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': 'الأوجه المتقابلة لها اللون نفسه: فهي متساوية المساحة.',
        'Alle Kanten gleich lang: ein Würfel.': 'كل الأحرف متساوية الطول: إنه مكعّب.',
        // rechteck5: المساحة A والمحيط u (the letters of the German book stay)، التجزئة أو الإكمال
        'Zusammengesetzte Figur': 'شكل مركّب', 'Figur': 'الشكل', 'Zerlegen': 'التجزئة', 'Ergänzen': 'الإكمال', 'Weg': 'الطريقة',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.':
            'اسحب الزاوية. طول كل خانة 1 سم وعرضها 1 سم، فمساحتها 1 سم².',
        'Ein Quadrat: alle vier Seiten gleich lang.': 'مربع: أضلاعه الأربعة متساوية الطول.', 'Zerlegen in zwei Rechtecke:': 'التجزئة إلى مستطيلين:',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': 'أكمل الشكل إلى المستطيل الكبير واطرح القطعة الناقصة:',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            'أمر مدهش: المحيط يساوي محيط المستطيل الكامل، لأن طول الدرجة يساوي تمامًا طول الأضلاع الناقصة.',
        // spiegel5: الانعكاس، الانسحاب، الدوران حول النقطة Z، لغز؛ صورة النقطة، صورة الشكل
        'Spiegelung': 'الانعكاس', 'Verschiebung': 'الانسحاب', 'Drehung': 'الدوران', 'Rätsel': 'لغز', 'Bewegung': 'الحركة',
        'Achse senkrecht': 'محور رأسي', 'waagerecht': 'أفقي', 'schräg': 'مائل', 'Achse': 'المحور', 'Drehwinkel': 'زاوية الدوران',
        'Neues Rätsel': 'لغز جديد', 'Figur und Bildfigur im Koordinatensystem': 'الشكل وصورته في المستوى الإحداثي',
        'Zieh an der Spiegelachse. Jeder Bildpunkt liegt auf der Senkrechten zur Achse, gleich weit von ihr entfernt.':
            'اسحب محور التماثل. كل نقطة من الصورة تقع على العمود على المحور، وعلى البُعد نفسه منه.',
        'Zieh an der Pfeilspitze: Jeder Punkt wird um denselben Pfeil verschoben.': 'اسحب رأس السهم: كل نقطة تنسحب بالسهم نفسه.',
        'Stell den Drehwinkel ein. Gedreht wird gegen den Uhrzeigersinn um den Punkt Z.': 'اضبط زاوية الدوران. يكون الدوران عكس اتجاه عقارب الساعة حول النقطة Z.',
        'Welche Bewegung bringt die gelbe Figur auf die grüne?': 'أي حركة تنقل الشكل الأصفر إلى الشكل الأخضر؟',
        'Die Bildfigur ist gleich groß, aber <b>umgeklappt</b>: Der Umlaufsinn A → B → C → D dreht sich um.':
            'الصورة بالحجم نفسه، لكنها <b>مقلوبة</b>: اتجاه الدوران A → B → C → D ينعكس.',
        'Jeder Punkt bleibt gleich weit von Z entfernt. Die Figur wird nicht umgeklappt.': 'تبقى كل نقطة على البُعد نفسه من Z، ولا ينقلب الشكل.',
        'Tippe auf deine Antwort.': 'انقر على إجابتك.',
        'Tipp: Ist die Figur umgeklappt, ist es eine Spiegelung. Zeigen alle Seiten in dieselbe Richtung wie vorher, ist es eine Verschiebung.':
            'تلميح: إذا كان الشكل مقلوبًا، فهو انعكاس. وإذا بقيت كل الأضلاع في الاتجاه نفسه كما كانت، فهو انسحاب.',
        // symmetrie5: ورشة الأنماط (التماثل المحوري والمركزي)
        'Achse waagerecht': 'محور أفقي', 'zwei Achsen': 'محوران', 'Punkt': 'نقطة', 'Symmetrie': 'التماثل', 'Leeren': 'مسح',
        'Beispiel': 'مثال', 'Muster-Werkstatt': 'ورشة الأنماط',
        'Tippe auf Kästchen, um sie zu färben. Die gespiegelten Kästchen färben sich von selbst mit.':
            'انقر على الخانات لتلوّنها. الخانات المنعكسة تتلوّن معها تلقائيًا.',
        // zahlschrift5: الرموز المصرية، الأرقام الرومانية، أرقام المايا، النظام الثنائي
        'Ägypten': 'مصر', 'Rom': 'روما', 'Maya': 'المايا', 'Zweiersystem': 'النظام الثنائي', 'Zahlschrift': 'كتابة الأعداد',
        'eins weniger': 'واحد أقل', 'eins mehr': 'واحد أكثر',
        'Jedes Zeichen wird so oft hingeschrieben, wie es gebraucht wird. Die Reihenfolge ist egal, eine Null braucht man nicht. Strich 1, Fessel 10, Seil 100, Lotus 1000.':
            'يُكتب كل رمز بعدد المرات التي نحتاجها. الترتيب لا يهم، ولا حاجة إلى الصفر. الخط 1، والقيد 10، والحبل 100، وزهرة اللوتس 1000.',
        'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, XC = 90, CM = 900.':
            'في الأرقام الرومانية: \u2066I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000\u2069. إذا كُتب رمز أصغر على يسار رمز أكبر، يُطرح: \u2066IV = 4, XC = 90, CM = 900\u2069.',
        'Die Maya zählten mit Zwanzigern. Punkt = 1, Strich = 5. Von unten nach oben ist jede Stufe zwanzigmal so viel wert. Für eine leere Stufe hatten sie ein Zeichen für die Null, die Muschel.':
            'كان المايا يعدّون بالعشرينات. النقطة = 1، والخط = 5. من الأسفل إلى الأعلى تزيد قيمة كل طبقة عشرين ضعفًا. وللطبقة الفارغة كان عندهم رمز للصفر: الصدفة.',
        'Im Zweiersystem gibt es nur die Ziffern 0 und 1. Jede Stelle ist doppelt so viel wert wie die rechts daneben. So rechnen Computer.':
            'في النظام الثنائي لا يوجد إلا الرقمان 0 و1. قيمة كل منزلة ضعف قيمة المنزلة التي على يمينها. هكذا تحسب الحواسيب.',
        // linien5: لوح الخطوط لآدم ريس مع قطع العدّ؛ ضع، أضف، جمّع
        'erste Zahl': 'العدد الأول', 'zweite Zahl': 'العدد الثاني', 'Legen': 'ضع', 'Dazulegen': 'أضف', 'Bündeln': 'جمّع',
        'Alles bündeln': 'جمّع الكل', 'Linienbrett mit Rechenpfennigen': 'لوح الخطوط مع قطع العدّ',
        'Fertig gebündelt. Jetzt kann man das Ergebnis ablesen.': 'انتهى التجميع. الآن يمكنك أن تقرأ النتيجة.',
        'Rot markiert: Hier muss noch gebündelt werden.': 'المعلَّم بالأحمر: هنا يجب التجميع بعد.',
        'Fünf Pfennige auf einer Linie werden zu einem Pfennig im Feld darüber, zwei Pfennige in einem Feld zu einem auf der nächsten Linie. So rechnete man vor 500 Jahren.':
            'خمس قطع على خط تصبح قطعة واحدة في الحقل الذي فوقه، وقطعتان في حقل تصبحان قطعة واحدة على الخط التالي. هكذا كان الناس يحسبون قبل 500 سنة.',
        // winkelpaare5 (mathegy5 lb3-1, mathe6 lb3-1): زاويتان متقابلتان بالرأس، متجاورتان على مستقيم، متناظرتان، متبادلتان
        'Scheitelwinkel': 'متقابلتان بالرأس', 'Nebenwinkel': 'متجاورتان على مستقيم', 'Stufenwinkel': 'متناظرتان', 'Wechselwinkel': 'متبادلتان',
        'Winkelpaar': 'زوج الزوايا', 'Anderes Paar': 'زوج آخر', 'h kippen': 'أمِل h',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            'اسحب النقطة على المستقيم s لتديره. بزر «أمِل h» لا يعود المستقيمان g وh متوازيين.',
        'Zwei Geraden g und h, geschnitten von s': 'مستقيمان g وh يقطعهما المستقيم s',
        // titelbildgy5 (start page)
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            'صورة الغلاف: متوازي مستطيلات من مكعبات الوحدة، ودائرة فيها ثلاثة أثمان، وزاوية مع تدريج، وطائرة ورقية منعكسة، ومستقيم أعداد، وأرقام المايا',
        // zahlschrift5, linien5: the label of the number slider
        'Zahl': 'العدد',
        // (end ar-2)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // stellenwert5 (the number in words is a rule below)
        ['Als Zehnerbruch: ', 'ككسر عشري: '],
        // zahlenstrahl5
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'إذا كان 5 أو 6 أو 7 أو 8 أو 9، <b>نقرّب إلى الأعلى</b>.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'إذا كان 0 أو 1 أو 2 أو 3 أو 4، <b>نقرّب إلى الأدنى</b>.'],
        // bruch5
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', '<b>كسر غير حقيقي</b>: أكبر من الواحد الصحيح'], [', als gemischte Zahl $', '، وكعدد كسري $'],
        ['Als Dezimalzahl: ', 'كعدد عشري: '], [' · in Prozent: ', ' · بالنسبة المئوية: '], ['Als Dezimalzahl ungefähr ', 'كعدد عشري تقريبًا '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '. للمقام عامل أولي غير 2 و5، لذلك لا ينتهي العدد العشري.'],
        // bruchstrahl5
        ['$ und $', '$ و$'], ['Als Dezimalzahlen: ', 'كأعداد عشرية: '],
        ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '. كلما كان العدد أبعد إلى اليمين على مستقيم الأعداد، كان أكبر.'],
        // einheiten5
        ['Treppe hinunter zur kleineren Einheit: Die Maßzahl wird größer, man <b>multipliziert</b>.',
            'نزولًا على الدرج إلى الوحدة الأصغر: تصبح القيمة العددية أكبر، لذلك <b>نضرب</b>.'],
        ['Treppe hinauf zur größeren Einheit: Die Maßzahl wird kleiner, man <b>dividiert</b>.',
            'صعودًا على الدرج إلى الوحدة الأكبر: تصبح القيمة العددية أصغر، لذلك <b>نقسم</b>.'],
        // mittel5
        ['Mittelwert ', 'الوسط الحسابي '],
        // winkel5
        ['Deine Schätzung: ', 'تقديرك: '],
        // spiegel5
        ['Spiegelachse ', 'محور التماثل: '],
        // winkelpaare5: the rule under the picture
        ['Scheitelwinkel liegen sich am selben Schnittpunkt gegenüber. Sie sind <b>immer gleich groß</b>.',
            'الزاويتان المتقابلتان بالرأس تقعان متقابلتين عند نقطة التقاطع نفسها. وهما <b>متساويتان دائمًا</b>.'],
        ['Nebenwinkel liegen am selben Schnittpunkt nebeneinander und bilden zusammen einen gestreckten Winkel: Sie ergänzen sich <b>immer zu 180°</b>.',
            'الزاويتان المتجاورتان على مستقيم تقعان متجاورتين عند نقطة التقاطع نفسها، وتكوّنان معًا زاوية مستقيمة: مجموعهما <b>دائمًا 180°</b>.'],
        ['Stufenwinkel liegen an verschiedenen Schnittpunkten auf derselben Seite von s und derselben Seite der Geraden. ',
            'الزاويتان المتناظرتان تقعان عند نقطتي تقاطع مختلفتين، في الجهة نفسها من s وفي الجهة نفسها من المستقيمين. '],
        ['Wechselwinkel liegen an verschiedenen Schnittpunkten auf verschiedenen Seiten von s und zwischen den Geraden. ',
            'الزاويتان المتبادلتان تقعان عند نقطتي تقاطع مختلفتين، في جهتين مختلفتين من s وبين المستقيمين. '],
        ['An <b>parallelen</b> Geraden sind sie <b>gleich groß</b>.', 'وإذا كان المستقيمان <b>متوازيين</b> فهما <b>متساويتان</b>.'],
        ['Weil g und h <b>nicht parallel</b> sind, sind sie verschieden groß.', 'ولأن المستقيمين g وh <b>غير متوازيين</b>، فهما غير متساويتين.'],
        // (end ar-2)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // stellenwert5: the numbers in words in Modern Standard Arabic (counted masculine, units before tens: ستة عشر، ثمانية
        // وثلاثون; the counted noun after 3-10 in the plural, after 11-99 in the accusative singular: ثلاثة آلاف، ثمانية وثلاثون
        // ألفًا; the parts joined with «و»): أربعة ملايين وسبعمئة وثمانية وثلاثون ألفًا ومئتان وستة عشر.
        // A decimal is read «ثلاثة صحيح وسبعة وأربعون من ألف» for 3,047, as the Mashreq books read it
        ...(() => {
            const ONES = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر',
                'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
            const TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
            const HUND = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'];
            const u100 = r => r < 20 ? ONES[r] : (r % 10 ? ONES[r % 10] + ' و' : '') + TENS[Math.floor(r / 10)];
            // c: before a counted noun «مئتا ألف» (construct state)
            const u1000 = (n, c) => {
                const h = Math.floor(n / 100), r = n % 100, w = [];
                if (h) w.push(h === 2 && !r && c ? 'مئتا' : HUND[h]);
                if (r) w.push(u100(r));
                return w.join(' و');
            };
            // one group with its noun: [singular, dual, plural, accusative]
            const big = (n, [one, two, pl, acc]) => {
                if (n === 1) return one;
                if (n === 2) return two;
                const r = n % 100;
                if (!r) return u1000(n, true) + ' ' + one;
                if (r <= 2) return u1000(n - r, true) + ' ' + one + ' و' + (r === 1 ? one : two);
                return u1000(n) + ' ' + (r <= 10 ? pl : acc);
            };
            const words = n => {
                if (!n) return 'صفر';
                const g = [0, 1, 2, 3].map(k => Math.floor(n / Math.pow(1000, k)) % 1000), p = [];
                if (g[3]) p.push(big(g[3], ['مليار', 'ملياران', 'مليارات', 'مليارًا']));
                if (g[2]) p.push(big(g[2], ['مليون', 'مليونان', 'ملايين', 'مليونًا']));
                if (g[1]) p.push(big(g[1], ['ألف', 'ألفان', 'آلاف', 'ألفًا']));
                if (g[0]) p.push(u1000(g[0]));
                return p.join(' و');
            };
            const num = s => +s.replace(/[\s.\u202f\u00a0]/g, '');
            const G = '\\d[\\d\\u202f\\u00a0 ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + words(num(n))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:,\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split(','), ip = num(i), fp = +f, U = ['من عشرة', 'من مئة', 'من ألف'][f.length - 1];
                    return a + n + b + 'تُقرأ: ' + (f && fp ? (ip ? words(ip) + ' صحيح و' : '') + words(fp) + ' ' + U : words(ip));
                }],
            ];
        })(),
        // stellenwert5: the column letters م ع آ (مئات، عشرات، آحاد) in every class, as the Arabic place-value tables write them;
        // the tables with a comma (stellenwert5 dezimal, komma5) get آلاف مئات عشرات آحاد | أعشار أجزاء من مئة أجزاء من ألف and a
        // row of heads الجزء الصحيح | الجزء العشري - only inside these tables
        [/<table class="g5-sw">[\s\S]*?<\/table>/g, t => {
            const P = { Mrd: 'آ', HM: 'م', ZM: 'ع', M: 'آ', HT: 'م', ZT: 'ع', T: 'آ', H: 'م', Z: 'ع', E: 'آ' };
            return t.replace(/(<th[^>]*>)(Mrd|HM|ZM|M|HT|ZT|T|H|Z|E)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/<table class="g5-sw g5-sw-dez">([\s\S]*?)<\/table>/g, (m, body) => {
            const P = { ZT: 'عشرات<br>الآلاف', T: 'آلاف', H: 'مئات', Z: 'عشرات', E: 'آحاد', z: 'أعشار', h: 'أجزاء<br>من مئة', t: 'أجزاء<br>من ألف' };
            const n = [0, 0];
            body = body.replace(/(<th[^>]*>)(ZT|T|H|Z|E|z|h|t)(<\/th>)/g, (x, a, k, b) => { n[/^(ZT|[THZE])$/.test(k) ? 0 : 1]++; return a + P[k] + b; });
            const g = (c, w) => c ? '<th colspan="' + c + '">' + w + '</th>' : '';
            return '<table class="g5-sw g5-sw-dez"><tr class="g5-sw-g">' + g(n[0], 'الجزء الصحيح') + g(n[1], 'الجزء العشري') + '</tr>' + body + '</table>';
        }],
        [/Das sind (\d+) Stellen\./, 'عدد منازل هذا العدد: $1.'], [/Das ist 1 Stelle\./, 'لهذا العدد منزلة واحدة.'],
        // zahlenstrahl5: التقريب إلى العشرات، المئات …
        [/Gerundet auf (Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)\. Entscheidend ist die Ziffer rechts davon: /, (m, p) => 'التقريب إلى ' +
            ({ 'Zehner': 'العشرات', 'Hunderter': 'المئات', 'Tausender': 'الآلاف', 'Zehntausender': 'عشرات الآلاف',
                'Hunderttausender': 'مئات الآلاف', 'Millionen': 'الملايين' })[p] + '. الرقم الحاسم هو الرقم الذي على يمين هذه المنزلة: '],
        [/^Zahlenstrahl mit der Zahl (.+) zwischen (.+) und (.+)$/, 'مستقيم الأعداد مع العدد $1 بين $2 و$3'],
        // sieb5: the divisors of the tapped number in an Arabic list (Arabic comma), "13 عدد أولي"
        [/<b>Teiler von (\d+):<\/b> (.*?) \((\d+) Stück\)/, (m, n, l, k) => '<b>قواسم العدد ' + n + ':</b> ' + l.replace(/, /g, '، ') + ' (عددها ' + k + ')'],
        [/(\d+) ist eine Primzahl<\/span>: genau zwei Teiler, 1 und (\d+)\./, '$1 عدد أولي</span>: له قاسمان فقط، هما 1 و$2.'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction, the percent sign ٪
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => 'تمثيل الكسر ' + z + '/' + n + ' ب' +
            ({ 'Kreis': 'دائرة', 'Streifen': 'شريط', 'Rechteck': 'مستطيل' })[f]],
        [/, genau (\d+) Ganze\./, '، أي يساوي $1 تمامًا.'],
        [/Kürzen mit (\d+) ergibt (\$[^$]*\$)\./, 'بالاختصار على $1 نحصل على $2.'],
        [/(in Prozent: <b>[\d,]+) %<\/b>/, '$1٪</b>'],
        // bruchstrahl5: the comparison of the numerators stays left to right (U+2066 … U+2069)
        [/^Zahl ([AB])$/, 'العدد $1'],
        [/(A ≈ [\d,]+), (B ≈ )/, '$1، $2'],
        [/Auf denselben Nenner (\d+) gebracht: /, 'بعد التوحيد إلى المقام $1: '],
        [/Jetzt vergleicht man nur die Zähler: (\d+) ([<>=]) (\d+)\./, 'الآن نقارن البسطين فقط: \u2066$1 $2 $3\u2069.'],
        // einheiten5 and komma5: × and ÷ for the steps (the engine does "3 · 4" only between numbers), the units with the
        // Arabic abbreviations of the Mashreq books (notation.md) in the options, on the staircase and after the numbers of the
        // result; the calculation left to right
        ...(() => {
            const U = { 'km': 'كم', 'm': 'م', 'dm': 'دسم', 'cm': 'سم', 'mm': 'مم', 't': 'طن', 'kg': 'كغ', 'g': 'غ',
                'mg': 'ملغ', 'd': 'يوم', 'h': 'ساعة', 'min': 'دقيقة', 's': 'ثانية', 'km²': 'كم²', 'ha': 'هكتار', 'a': 'آر',
                'm²': 'م²', 'dm²': 'دسم²', 'cm²': 'سم²', 'mm²': 'مم²', 'm³': 'م³', 'dm³': 'دسم³',
                'cm³': 'سم³', 'mm³': 'مم³' };
            const K = '(' + Object.keys(U).sort((a, b) => b.length - a.length).join('|') + ')';
            const R = new RegExp('(\\d) ' + K + '(?= [=≈]|</p>)', 'g');
            return [
                [new RegExp('(<option value="\\d+">)' + K + '(</option>)', 'g'), (m, a, u, b) => a + U[u] + b],
                [/<svg[^>]*aria-label="Einheitentreppe [^"]*"[\s\S]*?<\/svg>/g, s => s
                    .replace(new RegExp('(<text class="g-pt"[^>]*>)' + K + '(</text>)', 'g'), (m, a, u, b) => a + U[u] + b)
                    .replace(/(<text class="g-small"[^>]*>)([·:]) (\d+)/g, (m, a, o, k) => a + (o === '·' ? '× ' : '÷ ') + k)],
                [/^Einheitentreppe (Länge|Masse|Zeit|Fläche|Volumen)$/, (m, k) => 'درج وحدات ' +
                    ({ 'Länge': 'الطول', 'Masse': 'الكتلة', 'Zeit': 'الزمن', 'Fläche': 'المساحة', 'Volumen': 'الحجم' })[k]],
                [/<p class="g5-big">[^<$]*<\/p>/g, s => s.replace(R, (m, d, u) => d + ' ' + U[u])],
                [/<p>Rechnung: ([^<]*)<\/p>/, (m, c) => '<p>الحساب: \u2066' + c.replace(/ : /g, ' ÷ ').replace(/ · /g, ' × ') + '\u2069</p>'],
                [/(data-o="[md]" data-k="\d+">)([·:]) /g, (m, a, o) => a + (o === '·' ? '× ' : '÷ ')],
                [/<p>([\d\u202f,]+) : (\d+) =<\/p>/, '<p>$1 ÷ $2 =</p>'],
            ];
        })(),
        // mittel5: the sum and the division left to right inside the Arabic line
        [/<p>Summe: ([^<]*)<\/p>/, '<p>المجموع: \u2066$1\u2069</p>'],
        [/<p>Geteilt durch die Anzahl: ([^<]*)<\/p>/, (m, c) => '<p>القسمة على عدد القيم: \u2066' + c.replace(/ : /g, ' ÷ ') + '\u2069</p>'],
        // winkel5: the kinds of angle (حادة، قائمة، منفرجة، مستقيمة، منعكسة، كاملة؛ زاوية صفرية), the range of α left to right,
        // the tip for big angles, the feedback on the estimate, the aria label
        // (the line starts with «إنها», not with the bold kind: a sentence of only <b>, an isolate and signs would find no
        // Arabic letter for its direction and run left to right)
        ...(() => {
            const K = { 'Nullwinkel': 'زاوية صفرية', 'spitzer Winkel': 'زاوية حادة', 'rechter Winkel': 'زاوية قائمة', 'stumpfer Winkel': 'زاوية منفرجة',
                'gestreckter Winkel': 'زاوية مستقيمة', 'überstumpfer Winkel': 'زاوية منعكسة', 'Vollwinkel': 'زاوية كاملة' };
            const A = '(' + Object.keys(K).join('|') + ')';
            return [
                [new RegExp('<p>Ein <b>' + A + '</b>(?:: (.*?))?\\.</p>', 'g'), (m, k, r) => '<p>إنها <b>' + K[k] + '</b>' + (r ? ': \u2066' + r + '\u2069' : '') + '.</p>'],
                [new RegExp('Es ist ein ' + A + '\\.', 'g'), (m, k) => 'إنها ' + K[k] + '.'],
                [/Tipp zum Messen: Miss den Rest bis zum Vollwinkel, (\d+)°, und rechne 360° − (\d+)°\./,
                    'تلميح للقياس: قِس الباقي حتى الزاوية الكاملة، أي $1°، ثم احسب \u2066360° − $2°\u2069.'],
                [/(<span class="g-ok">[^<]*<\/span>), nur (\d+)° daneben!/, '$1، الفرق $2° فقط!'],
                [/Gut, (\d+)° daneben\./, 'جيد، الفرق $1°.'],
                [/(\d+)° daneben\. Vergleiche mit 90° und 180°: Wo liegt der Winkel dazwischen\?/, 'الفرق $1°. قارن بالزاويتين 90° و180°: أين تقع الزاوية بالنسبة إليهما؟'],
                [/^Winkel von (\d+) Grad$/, 'زاوية قياسها $1 درجة'],
            ];
        })(),
        // koord5: the lines g and h, the goal point (left to right inside the Arabic sentence)
        [/<p class="g5-dim"><span class="g-lam">g<\/span> geht durch A und B, <span class="g-cy">h<\/span> durch C und D\.<\/p>/,
            '<p class="g5-dim">المستقيم <span class="g-lam">g</span> يمر بالنقطتين A وB، والمستقيم <span class="g-cy">h</span> بالنقطتين C وD.</p>'],
        [/Getroffen! A liegt auf (\([^)]*\))\./, 'أصبت! النقطة A تقع على \u2066$1\u2069.'],
        [/<b>Aufgabe:<\/b> Zieh A auf den Punkt (\([^)]*\))\./, '<b>التمرين:</b> اسحب A إلى النقطة \u2066$1\u2069.'],
        // rechteck5 and quader5 (the letters A, u, V, O of the German book stay): the lines with units left to right, the
        // sentences in Arabic (with a number in front of the noun: «عدد الصفوف 3» - no number agreement needed)
        ...(() => {
            const U = { 'mm': 'مم', 'cm': 'سم', 'dm': 'دسم', 'km': 'كم', 'm': 'م' };
            const unit = s => s.replace(/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß²³])/g, (m, d, u, p) => d + ' ' + U[u] + p);
            return [
                [/^Rechteck aus (\d+) Einheitsquadraten$/, 'مستطيل من $1 مربع وحدة'],
                // the side lengths in the picture of rechteck5 without the unit (the grid says 1 خانة = 1 سم), as in Dari
                [/<svg[^>]*aria-label="(?:Zusammengesetzte Figur|Rechteck aus \d+ Einheitsquadraten)"[\s\S]*?<\/svg>/g, s => s.replace(/(<text[^>]*>)(\d+) cm(<\/text>)/g, '$1$2$3')],
                [/<p>Das ist 1 Reihe mit (\d+) Kästchen\.<\/p>/, '<p>هذا صف واحد، عدد خاناته $1.</p>'],
                [/<p>Das sind (\d+) Reihen mit je (\d+) Kästchen\.<\/p>/, '<p>عدد الصفوف $1، وعدد الخانات في كل صف $2.</p>'],
                [/<p>Zusammen (\d+) cm²<\/p>/, '<p>المجموع $1 سم²</p>'],
                // the calculation with Arabic units runs right to left like the Arabic books write it («5 سم × 5 سم = 25 سم²»):
                // inside a left-to-right isolate a number after an Arabic unit turns into an Arabic number and the line comes out
                // jumbled
                [/<p>([①②] )?(\d+ cm · [^<]*)<\/p>/g, (m, n, c) => '<p>' + (n || '') + unit(c.replace(/ · /g, ' × ')) + '</p>'],
                [/^Quader (\d+) mal (\d+) mal (\d+)$/, 'متوازي مستطيلات $1 × $2 × $3'],
                [/<p>(\d+) Schicht(?:en)? mit je (\d+) [·×] (\d+) = (\d+) Würfeln\.<\/p>/, '<p>عدد الطبقات $1، وفي كل طبقة \u2066$2 × $3 = $4\u2069 من المكعبات.</p>'],
                [/Alle 12 Kanten zusammen: 4 [·×] \(a \+ b \+ c\) = (\d+) cm/, 'الأحرف الاثنا عشر معًا: \u20664 × (a + b + c) = $1\u2069 سم'],
                // every other length, area, volume of the widgets: "24 cm²" → "24 سم²" (never before a number: an SVG path
                // "M62 222 l16 -6" stays)
                [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß0-9²³/])(?! ?-?\d)/g, (m, d, u, p) => d + ' ' + U[u] + p],
                // a formula with units (rechteck5, quader5): the units leave the formula and the last one follows it -
                // "$A = a \\cdot b = 4 \\text{ cm} \\cdot 3 \\text{ cm} = 12 \\text{ cm}^2$" → "$A = a \\cdot b = 4 \\cdot 3 = 12$ سم²"
                // (Arabic inside a formula of a widget comes out right to left there)
                [/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body, at, all) => {
                    let last = null;
                    body = body.replace(/\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + (p === '^2' ? '²' : p === '^3' ? '³' : ''); return ''; });
                    // w390b: an equation that is a whole line ("<p>$A = … = 24$ سم²</p>") and its unit in one left-to-right isolate
                    // after an RLM - the line stays right to left, the unit stands right of the result («= 24 سم²»), not left
                    // of "A"; a no-break space keeps them together. A lone number ("الحجم $7$ سم³", wuerfelbauos6: no = or ≈)
                    // keeps the Arabic order (the unit is already beside it), and so does a formula inside a sentence or a list (its
                    // phrases and the rules after it need the "$ سم")
                    if (/=|\\approx/.test(body) && /(^|>)\s*$/.test(all.slice(0, at)) && /^\s*(<|$)/.test(all.slice(at + m.length))) return '\u200F\u2066$' + body + '$\u00A0' + last + '\u2069';
                    return '$' + body + '$ ' + last;
                }],
            ];
        })(),
        // spiegel5: the shift (بمقدار 2 إلى اليمين وبمقدار 1 إلى الأعلى), the slanted axis and the turn about Z (points left to
        // right), the answer of the quiz; the colour swatches of symmetrie5
        [/<p>Spiegelachse schräg durch (\([^)]*\))<\/p>/, '<p>محور التماثل: مائل يمر بالنقطة \u2066$1\u2069</p>'],
        [/Jeder Punkt wandert (\d+) nach (links|rechts) und (\d+) nach (unten|oben)\./, (m, x, h, y, v) => 'تنتقل كل نقطة بمقدار ' + x + ' إلى ' +
            (h === 'links' ? 'اليسار' : 'اليمين') + ' وبمقدار ' + y + ' إلى ' + (v === 'unten' ? 'الأسفل' : 'الأعلى') + '.'],
        [/Drehung um Z(\([^)]*\)) um (\d+)°\./, 'دوران حول النقطة \u2066Z$1\u2069 بزاوية $2°.'],
        [/(Richtig|Nicht ganz\.), es ist (eine Spiegelung|eine Verschiebung|eine Drehung)\.|Es ist (eine Spiegelung|eine Verschiebung|eine Drehung)\./g,
            (m, a, x, y) => {
                const NM = { 'eine Spiegelung': 'انعكاس', 'eine Verschiebung': 'انسحاب', 'eine Drehung': 'دوران' };
                return x ? 'صحيح، إنه ' + NM[x] + '.' : 'إنه ' + NM[y] + '.';
            }],
        [/Nicht ganz\. (?=إنه )/, 'ليس تمامًا. '],
        [/^Farbe (\d)$/, 'اللون $1'],
        // zahlschrift5: the aria label; linien5: the messages of the board
        [/^Die Zahl (\d+) in (aegypten|rom|maya|binaer)$/, (m, v, k) => 'العدد ' + v + ' ' +
            ({ 'aegypten': 'بالرموز المصرية', 'rom': 'بالأرقام الرومانية', 'maya': 'بأرقام المايا', 'binaer': 'في النظام الثنائي' })[k]],
        [/Fünf Pfennige auf der Linie ([\d\u202f ]+) werden zu einem im Feld ([\d\u202f ]+)\./, 'خمس قطع على الخط $1 تصبح قطعة واحدة في الحقل $2.'],
        [/Zwei Pfennige im Feld ([\d\u202f ]+) werden zu einem auf der Linie ([\d\u202f ]+)\./, 'قطعتان في الحقل $1 تصبحان قطعة واحدة على الخط $2.'],
        [/<p>([\d\u202f ]+) ist gelegt\.<\/p>/, '<p>وُضع العدد $1.</p>'],
        [/<p>([\d\u202f ]+) dazugelegt\. Jetzt muss gebündelt werden\.<\/p>/, '<p>أُضيف العدد $1. الآن يجب التجميع.</p>'],
        // winkelpaare5: "g und h sind (nicht) parallel."
        [/g und h sind (nicht )?parallel\./g, (m, n) => 'المستقيمان g وh ' + (n ? 'غير متوازيين.' : 'متوازيان.')],
        // (end ar-2)
    ]
});
