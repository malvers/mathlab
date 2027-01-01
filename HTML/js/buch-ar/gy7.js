/* js/buch-ar/gy7.js — Arabic for the widgets of js/buch-gy7.js.
 * Loaded by the Arabic editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy7.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy7', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-6 mathegy7-ar:
        // the GY 7 pages load gy7 without gy5/gy6, so the shared words used here are repeated with the same Arabic (ar-2, ar-4)
        'Von vorn': 'من البداية', 'Nächster Schritt': 'الخطوة التالية', 'Alle Schritte': 'كل الخطوات', 'Schrägbild': 'الرسم المائل', 'Netz': 'الشبكة',
        // the solids of BODY and the 3D stage Stage7: مكعّب، متوازي مستطيلات، منشور، هرم؛ the regular solids «… الأوجه» (Polyeder = متعدّد الأوجه)
        'Würfel': 'مكعّب', 'Quader': 'متوازي مستطيلات', 'Dreiecksprisma': 'منشور ثلاثي', 'Sechseckprisma': 'منشور سداسي',
        'Quadratische Pyramide': 'هرم مربع القاعدة', 'Quadr. Pyramide': 'هرم رباعي', 'Dreieckspyramide': 'هرم ثلاثي', 'Pyramidenstumpf': 'هرم ناقص',
        'Tetraeder': 'رباعي الأوجه', 'Oktaeder': 'ثماني الأوجه', 'Dodekaeder': 'اثنا عشري الأوجه', 'Ikosaeder': 'عشريني الأوجه',
        'Körper in 3D': 'مجسّم في ثلاثة أبعاد', 'Ziehen zum Drehen': 'اسحب لتدوير المجسّم',
        // prozent7 (Grundwert = القيمة الأساسية G, Prozentwert = قيمة النسبة W, Prozentsatz = النسبة المئوية p, mustalahat §2)
        'Grundwert $G$': 'القيمة الأساسية $G$', 'Prozentsatz $p\\,\\%$': 'النسبة المئوية $p\\,\\%$', 'Änderung um': 'التغيّر بمقدار',
        'Danach um denselben Prozentsatz zurück': 'ثم الرجوع بالنسبة المئوية نفسها', 'Balken vor und nach der Änderung': 'الشريطان قبل التغيّر وبعده',
        'Die drei Grundaufgaben:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$':
            'المسائل الأساسية الثلاث:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$',
        'Neuer Wert:': 'القيمة الجديدة:',
        // diagramm7 (الأعمدة البيانية / الخط البياني / القطاعات الدائرية, mustalahat §7; the names of the class election in Arabic
        // letters, as in the chapter text of lb4)
        'Wie kommst du zur Schule? Umfrage in einer Klasse': 'كيف تأتي إلى المدرسة؟ استطلاع في أحد الصفوف', 'Antworten': 'الإجابات', 'zu Fuß': 'مشيًا',
        'Fahrrad': 'دراجة', 'Bus, Bahn': 'حافلة، قطار', 'Auto': 'سيارة', 'Klassensprecherwahl: Stimmen': 'انتخاب ممثّل الصف: الأصوات', 'Stimmen': 'الأصوات',
        'Anna': 'آنا', 'Ben': 'بن', 'Cem': 'جيم', 'Dana': 'دانا',
        'Höhe einer Sonnenblume, jede Woche gemessen': 'طول نبتة دوّار الشمس، يُقاس كل أسبوع',
        'Säulendiagramm': 'الأعمدة البيانية', 'Liniendiagramm': 'الخط البياني', 'Kreisdiagramm': 'القطاعات الدائرية', 'Diagramm': 'المخطط البياني',
        'Woche': 'الأسبوع', 'Winkel': 'الزاوية', 'Anteil': 'الجزء', 'weniger': 'أقل', 'mehr': 'أكثر', 'cm': 'سم',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'الخط البياني لا يناسب هنا: الفئات ليس لها ترتيب، ولا توجد بينها قيم وسطى.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'القطاعات الدائرية لا تناسب هنا: إنها تُظهر أجزاء من كلّ. وأطوال الأسابيع المختلفة لا تكوّن معًا كلًّا له معنى.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'الخط البياني يناسب هنا: إنه يُظهر كيف تتغيّر قيمة مع مرور الزمن.',
        // zahlengerade7 (مستقيم الأعداد، القيمة المطلقة، المعكوس الجمعي, mustalahat §2)
        'Gegenzahlen': 'المعكوسات الجمعية', 'Addieren': 'الجمع', 'Subtrahieren': 'الطرح', 'Rechenart': 'العملية',
        'erste Zahl $a$': 'العدد الأول $a$', 'zweite Zahl $b$': 'العدد الثاني $b$',
        'Zieh die Punkte $a$ und $b$ auf der Zahlengeraden. Sie rasten in halben Schritten ein.': 'اسحب النقطتين $a$ و$b$ على مستقيم الأعداد. إنهما تثبتان في خطوات من النصف.',
        'Zahlengerade mit rationalen Zahlen': 'مستقيم الأعداد مع أعداد نسبية', 'Rechnen als Bewegung auf der Zahlengeraden': 'الحساب كحركة على مستقيم الأعداد',
        'Betrag:': 'القيمة المطلقة:', ', der Abstand von der Null · Gegenzahl:': '، أي البُعد عن الصفر · المعكوس الجمعي:', ', gespiegelt an der Null': '، أي صورته بالانعكاس في الصفر',
        'Eine positive Zahl addieren: nach rechts. Eine negative Zahl addieren: nach links.': 'جمع عدد موجب: نحو اليمين. جمع عدد سالب: نحو اليسار.',
        'Start': 'البداية',
        // zahlbereiche7 (الأعداد الطبيعية، الصحيحة، الكسور، النسبية; مجموعة جزئية، التقاطع، الاتحاد as ar-3; the buttons write ℤ, ℚ⁺ as letters,
        // KaTeX in a button stands apart from its Arabic words)
        'Wohin gehört die Zahl?': 'إلى أين ينتمي العدد؟', 'Nächste Zahl': 'العدد التالي', 'DIE ZAHL': 'العدد',
        '$\\mathbb{Z}$, aber nicht $\\mathbb{N}$': 'في ℤ وليس في ℕ', '$\\mathbb{Q}^+$, aber nicht $\\mathbb{N}$': 'في \u2066ℚ⁺\u2069 وليس في ℕ',
        'nur $\\mathbb{Q}$': 'في ℚ فقط', 'Nur das Bild': 'الشكل فقط', 'Teilmengen': 'المجموعات الجزئية', 'Schnittmenge': 'التقاطع', 'Vereinigung': 'الاتحاد', 'Mengen': 'المجموعات',
        'rationale Zahlen': 'الأعداد النسبية', 'ganze Zahlen': 'الأعداد الصحيحة', 'gebrochene Zahlen': 'الكسور', 'natürliche': 'الطبيعية',
        'Mengendiagramm: natürliche, ganze, gebrochene und rationale Zahlen': 'مخطط المجموعات: الأعداد الطبيعية والصحيحة والكسور والأعداد النسبية',
        'In welchen Teil des Bildes gehört sie? Tippe auf einen Knopf oder ins Bild.': 'إلى أي جزء من الشكل ينتمي؟ انقر على زر أو داخل الشكل.',
        'Die <b>ganzen</b> Zahlen $\\mathbb{Z}$ und die <b>gebrochenen</b> Zahlen $\\mathbb{Q}^+$ überlappen sich. Im Überlapp liegen die <b>natürlichen</b> Zahlen $\\mathbb{N}$. Alles zusammen liegt in den <b>rationalen</b> Zahlen $\\mathbb{Q}$.':
            'الأعداد <b>الصحيحة</b> $\\mathbb{Z}$ و<b>الكسور</b> $\\mathbb{Q}^+$ تتداخل. وفي الجزء المشترك تقع الأعداد <b>الطبيعية</b> $\\mathbb{N}$. وكل ذلك معًا يقع في الأعداد <b>النسبية</b> $\\mathbb{Q}$.',
        // vorzeichen7 (قواعد الإشارات، القوة، الأُس الزوجي / الفردي)
        'Multiplizieren': 'الضرب', 'Potenzen': 'القوى', 'Muster': 'النمط', 'erster Faktor': 'العامل الأول', 'Nächste Zeile': 'السطر التالي',
        'positiv': 'موجب', 'negativ': 'سالب', 'Die Ergebnisse auf der Zahlengeraden': 'النواتج على مستقيم الأعداد',
        'Wie geht das Muster weiter? Überlege, bevor du die nächste Zeile aufdeckst.': 'كيف يستمر النمط؟ فكّر قبل أن تكشف السطر التالي.',
        'Plus mal minus ergibt minus.': 'موجب ضرب سالب يعطي سالبًا.', 'Minus mal minus ergibt plus. Minus mal plus ergibt minus.': 'سالب ضرب سالب يعطي موجبًا. سالب ضرب موجب يعطي سالبًا.',
        'Gerader Exponent: positiv. Ungerader Exponent: negativ. Denn je zwei Minuszeichen heben sich auf.':
            'أُس زوجي: موجب. أُس فردي: سالب. لأن كل إشارتَي سالب تلغي إحداهما الأخرى.',
        'Vorsicht: $-2^2 = -(2 \\cdot 2) = -4$, aber $(-2)^2 = 4$. Die Klammer entscheidet.': 'انتبه: $-2^2 = -(2 \\cdot 2) = -4$، لكن $(-2)^2 = 4$. القوس هو الذي يقرّر.',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'ميزان في حالة اتزان: على اليسار ثلاثة صناديق x وثقلان، وعلى اليمين صندوق x واحد وستة أثقال',
        // umstellen7 (حلّ الصيغة بالنسبة إلى …; the buttons "nach $b$" show only the letter, the label says what it is)
        'Rechteck': 'مستطيل', 'Umfang': 'المحيط', 'Geschwindigkeit': 'السرعة', 'Pyramide': 'الهرم', 'Formel': 'الصيغة', 'Dichte': 'الكثافة',
        '⇄ Seiten tauschen': '⇄ تبديل الطرفين', 'umstellen nach': 'حلّ الصيغة بالنسبة إلى',
        // schraegbild7 (الرسم المائل as ar-2 gy5; Zweitafelbild = الإسقاط على مستويين, Aufriss / Grundriss = المسقط الأمامي / المسقط الأفقي,
        // Rissachse = محور الإسقاط, Ordnungslinie = خط الربط, wahre Länge = الطول الحقيقي)
        'Zweitafelbild': 'الإسقاط على مستويين', 'Wahre Länge': 'الطول الحقيقي', 'Darstellung': 'التمثيل', 'Körper': 'المجسّم', 'Stoff': 'المادة',
        'Kante $b$': 'الحرف $b$', 'Deckkante $b$': 'حرف القاعدة العليا $b$', 'Grundkante $a$': 'حرف القاعدة $a$', 'Breite $b$': 'العرض $b$',
        'Höhe $h$': 'الارتفاع $h$', 'AUFRISS': 'المسقط الأمامي', 'GRUNDRISS': 'المسقط الأفقي', 'Fichtenholz': 'خشب التنّوب', 'Glas': 'الزجاج', 'Stahl': 'الفولاذ',
        // faltnetz7 (طيّ = falten)
        'Falten': 'الطيّ', '▶ Zusammenfalten': '▶ اطوِ', '◀ Auffalten': '◀ افرد', 'Ein Netz faltet sich zu einem Körper': 'شبكة تُطوى لتصبح مجسّمًا',
        // drittel7
        'Zusammenschieben': 'الضمّ', '▶ Zusammenschieben': '▶ اضمم', '◀ Auseinander': '◀ افصل',
        'Drei gleiche Pyramiden ergeben einen Würfel': 'ثلاثة أهرامات متطابقة تكوّن مكعّبًا',
        'Der Würfel hat die Kantenlänge $a$. Alle drei Pyramiden haben ihre Spitze in derselben Würfelecke. Jede hat ein Quadrat mit $G = a^2$ als Grundfläche und die Höhe $h = a$.':
            'طول حرف المكعّب $a$. رؤوس الأهرامات الثلاثة كلها في رأس المكعّب نفسه. قاعدة كل هرم مربع مساحته $G = a^2$، وارتفاعه $h = a$.',
        // eckenwinkel7 (regular polygons around one vertex; المجسّمات الأفلاطونية)
        'Vieleck': 'المضلّع', 'Anzahl an der Ecke': 'العدد عند الرأس', 'flach': 'مستوٍ',
        'Spalten: wie viele Vielecke an einer Ecke. Genau fünf Felder haben ein Häkchen: Es gibt genau fünf platonische Körper.':
            'الأعمدة: كم مضلّعًا عند رأس واحد. خمس خانات بالضبط فيها علامة ✓: يوجد خمسة مجسّمات أفلاطونية بالضبط.',
        // w390: «خماسيات، سداسيات» as in js/buch-ar/os7.js - the long forms made the table of eckenwinkel7 wider than a phone
        'Dreiecke': 'مثلثات', 'Quadrate': 'مربعات', 'Fünfecke': 'خماسيات', 'Sechsecke': 'سداسيات', 'Vierecke': 'أشكال رباعية',
        // kreisgerade7 (Passante = المستقيم الخارجي, Sekante = القاطع, Tangente = المماس, Sehne = وتر, Berührungspunkt = نقطة التماس)
        'Passante': 'المستقيم الخارجي', 'Sekante': 'القاطع', 'Tangente': 'المماس',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            'اسحب نقطتَي المستقيم. عندما يقترب البُعد $d$ من نصف القطر $r$، يثبت المستقيم مماسًّا.',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': 'دائرة مع مستقيم خارجي وقاطع ومماس',
        'Kreis mit einer verschiebbaren Geraden': 'دائرة مع مستقيم يمكن تحريكه',
        // kreiswinkel7 (Satz des Thales = مبرهنة طاليس, Peripheriewinkel = الزاوية المحيطية, Zentriwinkel = الزاوية المركزية, Sehnenviereck = الشكل الرباعي الدائري)
        'Thales': 'طاليس', 'Peripheriewinkel': 'الزاوية المحيطية', 'Sehnenviereck': 'الشكل الرباعي الدائري', 'Satz': 'المبرهنة', 'Zentriwinkel': 'الزاوية المركزية',
        'Beweisidee zeigen': 'إظهار فكرة البرهان',
        'Satz des Thales: Dreieck über dem Durchmesser': 'مبرهنة طاليس: مثلث مرسوم على القطر',
        'Peripheriewinkel und Zentriwinkel über einem Kreisbogen': 'زاوية محيطية وزاوية مركزية على قوس دائري',
        'Sehnenviereck mit seinen vier Winkeln': 'شكل رباعي دائري وزواياه الأربع',
        // dreieckkreise7 (Umkreis = الدائرة المحيطة, Inkreis = الدائرة الداخلية; the centres keep the widget's U and I)
        'Umkreis': 'الدائرة المحيطة', 'Inkreis': 'الدائرة الداخلية', 'Dreieck mit Umkreis': 'مثلث ودائرته المحيطة', 'Dreieck mit Inkreis': 'مثلث ودائرته الداخلية', 'Kreis': 'دائرة',
        'Zieh an den Ecken. In der Nähe von $90^\\circ$ rastet der Winkel an der gezogenen Ecke als rechter Winkel ein.':
            'اسحب الرؤوس. بالقرب من $90^\\circ$ تثبت الزاوية عند الرأس الذي تسحبه زاويةً قائمة.',
        'Das Dreieck ist <b>rechtwinklig</b>: $U$ liegt genau in der Mitte der längsten Seite. Das ist der Satz des Thales von der anderen Seite gesehen.':
            'المثلث <b>قائم الزاوية</b>: تقع $U$ في منتصف أطول ضلع تمامًا. هذه هي مبرهنة طاليس منظورًا إليها من الجهة الأخرى.',
        'Das Dreieck ist <b>stumpfwinklig</b>: $U$ liegt <b>außerhalb</b> des Dreiecks.': 'المثلث <b>منفرج الزاوية</b>: تقع $U$ <b>خارج</b> المثلث.',
        'Das Dreieck ist <b>spitzwinklig</b>: $U$ liegt <b>innerhalb</b> des Dreiecks.': 'المثلث <b>حادّ الزوايا</b>: تقع $U$ <b>داخل</b> المثلث.',
        'Der Inkreis berührt jede Seite. $I$ liegt immer innerhalb des Dreiecks.': 'الدائرة الداخلية تمسّ كل ضلع. وتقع $I$ دائمًا داخل المثلث.',
        'Die drei Ecken liegen fast auf einer Geraden. Zieh eine Ecke weiter weg.': 'الرؤوس الثلاثة تكاد تقع على مستقيم واحد. اسحب أحد الرؤوس أبعد.',
        // konstruktion7 (شكل تخطيطي = Planfigur, as ar-3; the case WSW = ز ض ز as ar-3; the steps are whole list items, the units
        // outside the formula)
        'Tangenten von P': 'المماسان من P', 'Dreieck aus c, α, β': 'مثلث من c وα وβ', 'Tangenten an zwei Kreise': 'المماسان المشتركان لدائرتين',
        'Konstruktion': 'الإنشاء', '◀ Zurück': '◀ رجوع', 'Weiter ▶': 'التالي ▶', 'c = 6 cm': 'c = 6 سم', 'Winkel $\\alpha$': 'الزاوية $\\alpha$', 'Winkel $\\beta$': 'الزاوية $\\beta$',
        'Konstruktion der Tangenten von einem Punkt an einen Kreis': 'إنشاء المماسين من نقطة إلى دائرة',
        'Konstruktion eines Dreiecks aus einer Seite und zwei Winkeln': 'إنشاء مثلث من ضلع وزاويتين',
        'Konstruktion der gemeinsamen Tangenten an zwei Kreise': 'إنشاء المماسين المشتركين لدائرتين',
        'Gegeben sind ein Kreis $k$ um $M$ mit $r = 2$ cm und ein Punkt $P$ außerhalb von $k$.': 'المعطى: دائرة $k$ مركزها $M$ ونصف قطرها $r = 2$ سم، ونقطة $P$ خارج $k$.',
        'Verbinde $M$ und $P$.': 'صِل $M$ بـ$P$.',
        'Konstruiere die Mittelsenkrechte von $\\overline{MP}$: zwei Kreisbögen um $M$ und $P$ mit demselben Radius. Sie schneidet $\\overline{MP}$ im Mittelpunkt $H$.':
            'أنشئ العمود المنصّف للقطعة $\\overline{MP}$: قوسان مركزاهما $M$ و$P$ بنصف القطر نفسه. إنه يقطع $\\overline{MP}$ في منتصفها $H$.',
        'Zeichne den Kreis um $H$ durch $M$ und $P$, den Thaleskreis über $\\overline{MP}$.': 'ارسم الدائرة التي مركزها $H$ وتمرّ بـ$M$ و$P$، أي دائرة طاليس على $\\overline{MP}$.',
        'Er schneidet $k$ in $B_1$ und $B_2$. Nach dem Satz des Thales sind die Winkel $\\angle MB_1P$ und $\\angle MB_2P$ rechte Winkel.':
            'إنها تقطع $k$ في $B_1$ و$B_2$. وحسب مبرهنة طاليس فإن الزاويتين $\\angle MB_1P$ و$\\angle MB_2P$ قائمتان.',
        'Die Geraden $PB_1$ und $PB_2$ stehen in $B_1$ und $B_2$ senkrecht auf dem Radius: Das sind die beiden Tangenten von $P$ an $k$.':
            'المستقيمان $PB_1$ و$PB_2$ عموديان على نصف القطر في $B_1$ و$B_2$: هذان هما المماسان من $P$ إلى $k$.',
        'Fertige eine Planfigur an und markiere, was gegeben ist: $c = 6$ cm, $\\alpha$ und $\\beta$. Das ist der Fall WSW.':
            'ارسم شكلًا تخطيطيًا وعلّم المعطيات: $c = 6$ سم، $\\alpha$ و$\\beta$. هذه هي حالة ز ض ز (زاوية، ضلع، زاوية).',
        'Zeichne die Strecke $\\overline{AB}$ mit $c = 6$ cm.': 'ارسم القطعة المستقيمة $\\overline{AB}$ بطول $c = 6$ سم.',
        'Trage in $A$ den Winkel $\\alpha$ an.': 'ارسم الزاوية $\\alpha$ عند $A$.', 'Trage in $B$ den Winkel $\\beta$ an.': 'ارسم الزاوية $\\beta$ عند $B$.',
        'Die freien Schenkel schneiden sich im Punkt $C$.': 'الضلعان الحرّان للزاويتين يتقاطعان في النقطة $C$.',
        'Zeichne das Dreieck $ABC$. Probe: Miss $\\gamma$ und vergleiche mit $180^\\circ - \\alpha - \\beta$.':
            'ارسم المثلث $ABC$. التحقق: قِس $\\gamma$ وقارنها بـ$180^\\circ - \\alpha - \\beta$.',
        'Gegeben sind $k_1$ um $M_1$ mit $r_1 = 2$ cm und $k_2$ um $M_2$ mit $r_2 = 1$ cm. Gesucht sind die beiden gemeinsamen äußeren Tangenten.':
            'المعطى: الدائرة $k_1$ مركزها $M_1$ ونصف قطرها $r_1 = 2$ سم، والدائرة $k_2$ مركزها $M_2$ ونصف قطرها $r_2 = 1$ سم. المطلوب: المماسان الخارجيان المشتركان.',
        'Zeichne den Hilfskreis $h$ um $M_1$ mit dem Radius $r_1 - r_2 = 1$ cm.': 'ارسم الدائرة المساعدة $h$ التي مركزها $M_1$ ونصف قطرها $r_1 - r_2 = 1$ سم.',
        'Konstruiere die Tangenten von $M_2$ an $h$ wie bei „Tangenten von P“: Der Thaleskreis über $\\overline{M_1M_2}$ schneidet $h$ in $T_1$ und $T_2$.':
            'أنشئ المماسين من $M_2$ إلى $h$ كما في «المماسان من P»: دائرة طاليس على $\\overline{M_1M_2}$ تقطع $h$ في $T_1$ و$T_2$.',
        'Verlängere $M_1T_1$ und $M_1T_2$ bis zum Kreis $k_1$: die Berührungspunkte $B_1$ und $B_2$.': 'مدّد $M_1T_1$ و$M_1T_2$ حتى الدائرة $k_1$: فتحصل على نقطتَي التماس $B_1$ و$B_2$.',
        'Verschiebe die Hilfstangenten um $r_2$ nach außen: Die Parallelen durch $B_1$ und $B_2$ sind die gemeinsamen Tangenten. Sie berühren $k_2$ dort, wo der Radius senkrecht auf ihnen steht.':
            'اسحب المماسين المساعدين بمقدار $r_2$ إلى الخارج: المستقيمان الموازيان المارّان بـ$B_1$ و$B_2$ هما المماسان المشتركان. إنهما يمسّان $k_2$ حيث يكون نصف القطر عموديًا عليهما.',
        'Du kannst $P$ verschieben, in jedem Schritt.': 'يمكنك تحريك $P$ في كل خطوة.', 'Du kannst $M_2$ verschieben, in jedem Schritt.': 'يمكنك تحريك $M_2$ في كل خطوة.',
        // (end ar-6)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-6 mathegy7-ar:
        // titelbildgy7 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl',
            'صورة الغلاف: دائرة فيها مثلث قائم الزاوية مرسوم على القطر، وهرم في الرسم المائل، ومجسّم عشريني الأوجه، وقطاعات دائرية، ومستقيم أعداد عليه عدد ومعكوسه الجمعي'],
        // prozent7: the values, the check and the way back (the units have left the formulas already, rule below); "35 % von 80" is
        // written "35 % × 80" - Arabic inside \text{} turns the formula round (notation.md 2)
        ['Probe: $', 'التحقق: $'], ['Zurückrechnen auf den Grundwert: $', 'الرجوع إلى القيمة الأساسية: $'], ['Grundwert $G = ', 'القيمة الأساسية $G = '],
        [' · Prozentsatz $p\\,\\% = ', ' · النسبة المئوية $p\\,\\% = '], ['Prozentwert ', 'قيمة النسبة '], ['\\text{ von }', ' \\cdot '],
        // diagramm7: the titles of the data sets (also inside <b> and in the label of the picture)
        ['Wie kommst du zur Schule? Umfrage in einer Klasse', 'كيف تأتي إلى المدرسة؟ استطلاع في أحد الصفوف'],
        ['Klassensprecherwahl: Stimmen', 'انتخاب ممثّل الصف: الأصوات'], ['Höhe einer Sonnenblume, jede Woche gemessen', 'طول نبتة دوّار الشمس، يُقاس كل أسبوع'],
        // zahlengerade7: distance, and adding as a move (left and right are the left and right of the number line, which runs left to right)
        ['Abstand von $a$ und $b$: $', 'البُعد بين $a$ و$b$: $'], ['Start bei $', 'البداية عند $'], ['$, dann $', '$، ثم $'],
        ['nach <b>rechts</b>', 'نحو <b>اليمين</b>'], ['nach <b>links</b>', 'نحو <b>اليسار</b>'], ['$ gar nicht.', '$، أي لا نتحرّك أبدًا.'],
        ['Eine Zahl subtrahieren heißt ihre <b>Gegenzahl addieren</b>. ', 'طرح عدد يعني <b>جمع معكوسه الجمعي</b>. '],
        ['Minus mal minus: Wer $', 'سالب ضرب سالب: من يطرح $'], ['$ abzieht, geht nach rechts.', '$ يتحرّك نحو اليمين.'],
        // zahlbereiche7: why a number belongs to its set, the hint and the set operations
        ['<b>Richtig!</b> $', '<b>صحيح!</b> $'], ['eine natürliche Zahl', 'عدد طبيعي'], [', also natürlich', '، إذن طبيعي'],
        ['der Betrag von $-4$ ist $4$', 'القيمة المطلقة للعدد $-4$ هي $4$'], ['ganz und negativ', 'صحيح وسالب'], ['ein Bruch ohne Minuszeichen', 'كسر بلا إشارة سالب'],
        ['zwischen 2 und 3, nicht ganz', 'بين 2 و3، ليس صحيحًا'], ['negativ und nicht ganz', 'سالب وليس صحيحًا'],
        ['Noch nicht. Tipp: ', 'ليس بعد. تلميح: '], ['Hat die Zahl ein Minuszeichen, wenn du sie ausrechnest?', 'هل للعدد إشارة سالب عندما تحسبه؟'],
        ['Rechne die Zahl zuerst aus. Ist sie ganz?', 'احسب العدد أولًا. هل هو عدد صحيح؟'],
        ['<b>Teilmenge:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ und $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Jede natürliche Zahl ist auch eine ganze Zahl, aber nicht umgekehrt: $-3 \\in \\mathbb{Z}$, aber $-3 \\notin \\mathbb{N}$.',
            '<b>المجموعة الجزئية:</b> $\\mathbb{N} \\subset \\mathbb{Z}$، $\\mathbb{N} \\subset \\mathbb{Q}^+$، $\\mathbb{Z} \\subset \\mathbb{Q}$ و$\\mathbb{Q}^+ \\subset \\mathbb{Q}$. كل عدد طبيعي هو أيضًا عدد صحيح، لكن العكس غير صحيح: $-3 \\in \\mathbb{Z}$، لكن $-3 \\notin \\mathbb{N}$.'],
        ['<b>Schnittmenge:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Das sind die Zahlen, die in beiden Mengen liegen: ganz <b>und</b> ohne Minuszeichen.',
            '<b>التقاطع:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. هذه هي الأعداد التي تقع في المجموعتين كلتيهما: صحيحة <b>و</b>بلا إشارة سالب.'],
        ['<b>Vereinigungsmenge:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ enthält alle Zahlen, die in mindestens einer der beiden Mengen liegen. Das ist noch nicht ganz $\\mathbb{Q}$: $-\\tfrac12$ liegt in keiner von beiden.',
            '<b>الاتحاد:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ يحوي كل الأعداد التي تقع في إحدى المجموعتين على الأقل. وهذا ليس $\\mathbb{Q}$ كلها بعد: فالعدد $-\\tfrac12$ لا يقع في أيٍّ منهما.'],
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', 'انتهينا. بالأعداد: '], ['. Probe: ', '. التحقق: '],
        // schraegbild7: the counts under the name of the solid, the representations, the true length
        [' · Ecken $', ' · الرؤوس $'], ['$ · Kanten $', '$ · الأحرف $'], ['$ · Flächen $', '$ · الأوجه $'],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>الرسم المائل:</b> الأحرف المتجهة إلى الخلف ترسمها بزاوية $45^\\circ$ ومقصّرة إلى <b>النصف</b>. وكل الأحرف الأخرى بطولها الحقيقي. والأحرف المخفية تُرسم متقطّعة.'],
        ['<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. ',
            '<b>المسقط الأمامي</b> (في الأعلى): المجسّم من الأمام. <b>المسقط الأفقي</b> (في الأسفل): المجسّم من الأعلى. النقاط المتناظرة تقع على <b>خط ربط</b> عمودي على محور الإسقاط $x_{12}$. '],
        ["Bezeichnung: $A'$ im Grundriss, $A''$ im Aufriss.", "الترميز: $A'$ في المسقط الأفقي، و$A''$ في المسقط الأمامي."],
        ['Gemessen: $', 'بالقياس: $'],
        // schraegbild7 with data-calc: the height of a lateral face h_s, the frustum as a big minus a small pyramid (G, M, O, ϱ of the German book kept)
        ['$h_s$ ist die Höhe einer Seitenfläche, hier gemessen: $h_s \\approx ', '$h_s$ هو ارتفاع وجه جانبي، وهنا بالقياس: $h_s \\approx '],
        ['$V = V_{\\text{groß}} - V_{\\text{klein}}$: Ergänze den Stumpf zur ganzen Pyramide (Höhe $', 'حجم الهرم الناقص = حجم الهرم الكبير − حجم الهرم الصغير: أكمل الهرم الناقص إلى هرم كامل (ارتفاعه $'],
        ['$ cm) und ziehe die kleine Spitze ab.', '$ سم) ثم اطرح الهرم الصغير في الأعلى.'],
        ['Die vier Seitenflächen sind Trapeze mit der Höhe $h_s \\approx ', 'الأوجه الجانبية الأربعة أشباه منحرفات ارتفاعها $h_s \\approx '],
        // faltnetz7: Euler with the letters e, k, f of the German book
        ['Ecken $e = ', 'الرؤوس $e = '], ['$ · Kanten $k = ', '$ · الأحرف $k = '], ['$ · Flächen $f = ', '$ · الأوجه $f = '],
        // drittel7 and the frustum: no Arabic inside a formula, not even in an index (it turns the formula round) - the volumes said in words
        ['Drei gleiche Pyramiden füllen den Würfel: $3 \\cdot V_{\\text{Pyramide}} = a^3$, also ', 'ثلاثة أهرامات متطابقة تملأ المكعّب: ثلاثة أضعاف حجم الهرم $= a^3$، إذن '],
        ['$V_{\\text{Pyramide}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$', 'حجم الهرم $= \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$'],
        // eckenwinkel7
        ['Jeder Innenwinkel: $', 'كل زاوية داخلية: $'], ['^\\circ$ · an der Ecke: $', '^\\circ$ · عند الرأس: $'],
        ['Weniger als $360^\\circ$: Klappt man die Lücke zu, entsteht eine räumliche Ecke. ', 'أقل من $360^\\circ$: إذا أغلقنا الفجوة نشأ رأس في الفضاء. '],
        ['Genau $360^\\circ$: Die Vielecke liegen flach in der Ebene, ein Parkett. Eine Ecke eines Körpers entsteht nicht.',
            '$360^\\circ$ بالضبط: المضلّعات تقع مستوية في المستوى، فتكوّن تبليطًا. ولا ينشأ رأس لمجسّم.'],
        ['Mehr als $360^\\circ$: Die Vielecke überlappen sich. Daraus lässt sich keine Ecke falten.', 'أكثر من $360^\\circ$: المضلّعات تتداخل. ولا يمكن أن نطوي منها رأسًا.'],
        // kreisgerade7
        [' · Abstand der Geraden vom Mittelpunkt: $d \\approx ', ' · بُعد المستقيم عن المركز: $d \\approx '],
        [' Die Sekante geht durch $M$: Die Sehne ist ein Durchmesser.', ' القاطع يمرّ بـ$M$: الوتر قطر.'],
        // kreiswinkel7 (Zentri-Peripheriewinkelsatz = مبرهنة الزاوية المركزية والزاوية المحيطية; Beweisidee = فكرة البرهان)
        ['<b>Satz des Thales:</b> Liegt $C$ auf dem Kreis über dem Durchmesser $\\overline{AB}$, so ist der Winkel bei $C$ ein rechter Winkel.',
            '<b>مبرهنة طاليس:</b> إذا وقعت $C$ على الدائرة التي قطرها $\\overline{AB}$، فإن الزاوية عند $C$ قائمة.'],
        ['Die Strecke $\\overline{MC}$ teilt das Dreieck in zwei <b>gleichschenklige</b> Dreiecke, denn $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. ',
            'القطعة $\\overline{MC}$ تقسم المثلث إلى مثلثين <b>متساويَي الساقين</b>، لأن $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. '],
        ['Ihre Basiswinkel sind gleich: ', 'زاويتا القاعدة في كل منهما متساويتان: '], ['$\\alpha$ bei $A$ und bei $C$', '$\\alpha$ عند $A$ وعند $C$'], ['$\\beta$ bei $B$ und bei $C$', '$\\beta$ عند $B$ وعند $C$'],
        ['Winkelsumme: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, also $\\gamma = \\alpha + \\beta = 90^\\circ$.',
            'مجموع الزوايا: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$، إذن $\\gamma = \\alpha + \\beta = 90^\\circ$.'],
        ['<b>Zentri-Peripheriewinkelsatz:</b> Der Zentriwinkel ist doppelt so groß wie jeder Peripheriewinkel über demselben Bogen. ',
            '<b>مبرهنة الزاوية المركزية والزاوية المحيطية:</b> الزاوية المركزية ضعف أي زاوية محيطية مرسومة على القوس نفسه. '],
        ['<b>Peripheriewinkelsatz:</b> Alle Peripheriewinkel über demselben Bogen sind gleich groß. Zieh $P$ auf seinem Bogen hin und her.',
            '<b>مبرهنة الزاوية المحيطية:</b> كل الزوايا المحيطية المرسومة على القوس نفسه متساوية. اسحب $P$ على قوسه ذهابًا وإيابًا.'],
        ['Beweisidee: Der Durchmesser durch $P$ zerlegt die Figur in gleichschenklige Dreiecke mit der Spitze $M$. ',
            'فكرة البرهان: القطر المارّ بـ$P$ يقسم الشكل إلى مثلثات متساوية الساقين رأسها $M$. '],
        ['An jedem ist der Außenwinkel bei $M$ doppelt so groß wie ein Basiswinkel. Liegt $M$ nicht zwischen den Schenkeln, braucht der Beweis eine Fallunterscheidung.',
            'في كل منها تكون الزاوية الخارجية عند $M$ ضعف زاوية القاعدة. وإذا لم تقع $M$ بين ضلعَي الزاوية، احتاج البرهان إلى دراسة الحالات.'],
        ['<b>Satz über die Gegenwinkel im Sehnenviereck:</b> In einem Viereck, dessen Ecken auf einem Kreis liegen, ergänzen sich gegenüberliegende Winkel zu $180^\\circ$.',
            '<b>مبرهنة الزاويتين المتقابلتين في الشكل الرباعي الدائري:</b> في شكل رباعي تقع رؤوسه على دائرة، مجموع كل زاويتين متقابلتين $180^\\circ$.'],
        ['Beweisidee: Die vier Radien zerlegen das Viereck in vier gleichschenklige Dreiecke. Jeder Winkel des Vierecks besteht aus zwei Basiswinkeln. ',
            'فكرة البرهان: أنصاف الأقطار الأربعة تقسم الشكل الرباعي إلى أربعة مثلثات متساوية الساقين. وكل زاوية من زوايا الشكل الرباعي تتكوّن من زاويتَي قاعدة. '],
        ['$\\alpha + \\gamma$ enthält jeden der vier verschiedenen Basiswinkel genau einmal, ebenso $\\beta + \\delta$. Beide Summen sind also gleich, zusammen $360^\\circ$, jede $180^\\circ$. ',
            '$\\alpha + \\gamma$ يحوي كل زاوية من زوايا القاعدة الأربع المختلفة مرة واحدة بالضبط، وكذلك $\\beta + \\delta$. إذن المجموعان متساويان، ومعًا $360^\\circ$، فكل منهما $180^\\circ$. '],
        ['(So einfach geht es, wenn $M$ im Viereck liegt.)', '(بهذه البساطة يكون البرهان عندما تقع $M$ داخل الشكل الرباعي.)'],
        // konstruktion7: the warning after "$\alpha + \beta = 190^\circ$"
        [': Die freien Schenkel schneiden sich nicht. Ein solches Dreieck gibt es nicht, denn die Winkelsumme im Dreieck beträgt $180^\\circ$.',
            ': الضلعان الحرّان لا يتقاطعان. لا يوجد مثلث كهذا، لأن مجموع زوايا المثلث $180^\\circ$.'],
        // (end ar-6)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-6 mathegy7-ar:
        // the units of the gy7 widgets (GY 7 loads no gy5/gy6): the unit leaves the formula and follows it with the Arabic
        // abbreviation of the Mashreq books (notation.md 2) - "$b = \dfrac{24}{4}\,\text{cm} = 6\,\text{cm}$" → "$b = \dfrac{24}{4} = 6$ سم",
        // "\tfrac{\text{km}}{\text{h}}" → «كم/ساعة», "\text{€}" → «يورو» (Arabic inside a formula of a widget comes out right
        // to left); a slider value keeps its unit on the same line (U+00A0)
        ...(() => {
            const U = { 'mm': 'مم', 'cm': 'سم', 'dm': 'دسم', 'm': 'م', 'km': 'كم', 'g': 'غ', 'kg': 'كغ',
                'h': 'ساعة', 'min': 'دقيقة', 's': 'ثانية', '€': 'يورو' };
            const pw = p => p ? (p.slice(-1) === '2' ? '²' : '³') : '';
            const UN = '(mm|cm|dm|km|kg|min|m|g|h|s|€)';
            const IN = new RegExp(String.raw`\s*(?:\\,)?\s*(?:\\[td]?frac\{\\text\{ ?` + UN + String.raw`\}\}\{\\text\{ ?` + UN + String.raw`\}(\^[23])?\}|\\text\{ ?` + UN + String.raw`\}(\^[23])?)`, 'g');
            const OUT = new RegExp(String.raw`\$([^$]*?\\text\{ ?` + UN + String.raw`\}[^$]*)\$`, 'g');
            return [
                [OUT, (m, body) => {
                    let last = '';
                    body = body.replace(IN, (x, a, b, p1, c, p2) => { last = a ? U[a] + '/' + U[b] + pw(p1) : U[c] + pw(p2); return ''; });
                    return '$' + body + '$ ' + last;
                }],
                [/^([\d,.]+) (mm|cm|dm|km|m|€)$/, (m, n, u) => n + '\u00a0' + U[u]],
                [/(\d) €(?=<)/g, (m, d) => d + ' يورو'],
            ];
        })(),
        // after a unit the German " · " between two values becomes «،» (a middle dot beside Arabic-Indic digits reads like their zero:
        // «$c \approx 7$ سم · $b$» looked like «٧٠»)
        [/\$ (مم|سم|دسم|م|كم|غ|كغ|يورو)([²³]?) · (?=\$|<span[^>]*>\$)/g, '$ $1$2، '],
        // prozent7: the hundred square, the bars, increase and decrease «بمقدار» / «إلى», the way back with ÷
        [/(\d+) von 100 Feldern/g, '$1 خانة من 100'],   // (no isolate: SVG text is unicode-bidi: plaintext, an RLI there scrambles the digits in Chrome)
        [/^Hunderterfeld mit (\d+) gefärbten Feldern( und Prozentstreifen)?$/, (m, n, s) => 'لوحة المئة وفيها ' + n + ' خانة ملوّنة' + (s ? ' مع شريط النسبة المئوية' : '')],
        // (a «،» instead of the German "·" between two numbers: next to Arabic-Indic digits the middle dot looks like the zero «٠»;
        // the label in a right-to-left isolate, the unit after the value)
        [/>(vorher|nachher|zurück) (\d+) % · ([^<]*)</g, (m, w, p, v) => '>\u2067' + ({ 'vorher': 'قبل', 'nachher': 'بعد', 'zurück': 'رجوعًا' })[w] + ' ' + p + ' %، ' +
            v.replace(/ €$/, ' يورو') + '\u2069<'],
        [/(Steigerung|Senkung) um \$(\d+)\\,\\%\$ heißt (?:Steigerung|Senkung) <b>auf<\/b> \$(\d+)\\,\\%\$\. Der Faktor ist \$([^$]+)\$\./g, (m, k, a, b, q) => {
            const w = k === 'Steigerung' ? 'الزيادة' : 'التخفيض';
            return w + ' بمقدار $' + a + '\\,\\%$ يعني ' + w + ' <b>إلى</b> $' + b + '\\,\\%$. معامل التغيّر هو $' + q + '$.';
        }],
        [/(Zurückrechnen auf den Grundwert: \$[^$]*?) : /g, (m, a) => a + ' \\div '],
        [/Danach um \$(\d+)\\,\\%\$ (senken|erhöhen): /g, (m, p, v) => 'ثم ' + (v === 'senken' ? 'التخفيض' : 'الزيادة') + ' بمقدار $' + p + '\\,\\%$: '],
        [/<b class="g-warn">Nicht<\/b> der alte Wert! Die zweiten \$(\d+)\\,\\%\$ beziehen sich auf einen anderen Grundwert\./g,
            (m, p) => 'هذه <b class="g-warn">ليست</b> القيمة القديمة! النسبة الثانية $' + p + '\\,\\%$ تُحسب من قيمة أساسية أخرى.'],
        // diagramm7: the aria "<title> als Säulendiagramm" and the line under the table (the sum in its own left-to-right isolate,
        // the count with the Arabic counting forms: 1 / 2 / 3–10 / 11+)
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, c) => ({ 'Wie kommst du zur Schule? Umfrage in einer Klasse': 'كيف تأتي إلى المدرسة؟ استطلاع في أحد الصفوف',
            'Klassensprecherwahl: Stimmen': 'انتخاب ممثّل الصف: الأصوات', 'Höhe einer Sonnenblume, jede Woche gemessen': 'طول نبتة دوّار الشمس، يُقاس كل أسبوع' }[t] || t) +
            ' – ' + ({ 'Säulendiagramm': 'الأعمدة البيانية', 'Liniendiagramm': 'الخط البياني', 'Kreisdiagramm': 'القطاعات الدائرية' })[c]],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 % = 360°\. Im Kreisdiagramm gehören zu 1 % genau 3,6°\./g, (m, n, u) => {
            const F = u === 'Antworten' ? ['إجابة واحدة', 'إجابتان', 'إجابات', 'إجابةً'] : ['صوت واحد', 'صوتان', 'أصوات', 'صوتًا'];
            const k = +n, c = k === 1 ? F[0] : k === 2 ? F[1] : k >= 3 && k <= 10 ? n + ' ' + F[2] : n + ' ' + F[3];
            return 'المجموع: ' + c + '، أي \u2066100 % = 360°\u2069. في القطاعات الدائرية يقابل كلَّ 1 % بالضبط 3,6°.';
        }],
        // zahlengerade7: "$a < b$، لأن $a$ يقع أكثر نحو اليسار."
        [/\$, denn \$([ab])\$ liegt weiter <b>links<\/b>\./g, (m, v) => '$، لأن $' + v + '$ يقع أكثر نحو <b>اليسار</b>.'],
        // zahlbereiche7: "Richtig: 3 von 5"
        [/Richtig: (\d+) von (\d+)/g, 'الإجابات الصحيحة: $1 من $2'],
        // vorzeichen7: the pattern sentence
        [/Von Zeile zu Zeile wird das Ergebnis um 3 (kleiner|größer)\. Damit das Muster weitergeht, muss \$([^$]+)\$ sein\./g, (m, w, f) =>
            'من سطر إلى السطر الذي يليه ' + (w === 'kleiner' ? 'يصغر' : 'يكبر') + ' الناتج بمقدار 3. ولكي يستمر النمط، يجب أن يكون $' + f + '$.'],
        // umstellen7: the instruction, the buttons "nach $b$" → "$b$", ÷ in the step "| :a", the Arabic comma between the given values
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g, (m, f, x, y) =>
            'حلّ الصيغة $' + f + '$ بالنسبة إلى $' + x + '$: افعل الشيء نفسه في <b>الطرفين</b>، حتى يبقى $' + y + '$ وحده.'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(?=<\/button>)/g, (m, b, x) => b + x],
        [/\\big\|\\; :(?:\\,)?/g, '\\big|\\; \\div '],
        [/^[\s\S]*Fertig\. Mit Zahlen: [\s\S]*$/, s => s.replace(/Stahl, (?=\$)/, () => 'الفولاذ، ').replace(/Wasser, (?=\$)/, () => 'الماء، ').replace(/, (?=\$)/g, '، ')],
        // schraegbild7: the true length of the lateral edge (the coloured spans are tags), the aria "Quader im Schrägbild", the material of the mass
        [/Die Seitenkante (<span class="g-cy">)\$\\overline\{SB\}\$(<\/span>) liegt schräg im Raum\. In beiden Rissen erscheint sie <b>verkürzt<\/b>\. Drehe sie im Grundriss um \$S'\$, bis sie parallel zur Rissachse liegt: \$B_0'\$\. /g,
            (m, a, b) => 'الحرف الجانبي ' + a + '$\\overline{SB}$' + b + ' مائل في الفضاء. ويظهر في المسقطين كليهما <b>مقصّرًا</b>. دوّره في المسقط الأفقي حول $S\'$ حتى يصبح موازيًا لمحور الإسقاط: $B_0\'$. '],
        [/Die Ordnungslinie führt zu \$B_0''\$\. Die Strecke (<span class="g-lam">)\$\\overline\{S''B_0''\}\$(<\/span>) zeigt die <b>wahre Länge<\/b>\./g,
            (m, a, b) => 'خط الربط يوصل إلى $B_0\'\'$. والقطعة ' + a + '$\\overline{S\'\'B_0\'\'}$' + b + ' تُظهر <b>الطول الحقيقي</b>.'],
        ...(() => {
            const B = { 'Würfel': 'مكعّب', 'Quader': 'متوازي مستطيلات', 'Dreiecksprisma': 'منشور ثلاثي', 'Sechseckprisma': 'منشور سداسي',
                'Quadratische Pyramide': 'هرم مربع القاعدة', 'Dreieckspyramide': 'هرم ثلاثي', 'Pyramidenstumpf': 'هرم ناقص',
                'Tetraeder': 'رباعي الأوجه', 'Oktaeder': 'ثماني الأوجه', 'Dodekaeder': 'اثنا عشري الأوجه', 'Ikosaeder': 'عشريني الأوجه' };
            // the faces with the Arabic counting forms: 1 / 2 / 3–10 (plural) / 11+ (singular, accusative)
            const N = { 'Dreieck': ['مثلث واحد', 'مثلثان', 'مثلثات', 'مثلثًا'], 'Viereck': ['شكل رباعي واحد', 'شكلان رباعيان', 'أشكال رباعية', 'شكلًا رباعيًا'],
                'Fünfeck': ['شكل خماسي واحد', 'شكلان خماسيان', 'أشكال خماسية', 'شكلًا خماسيًا'], 'Sechseck': ['شكل سداسي واحد', 'شكلان سداسيان', 'أشكال سداسية', 'شكلًا سداسيًا'] };
            const count = (n, k) => { const F = N[k], v = +n; return v === 1 ? F[0] : v === 2 ? F[1] : v <= 10 ? n + ' ' + F[2] : n + ' ' + F[3]; };
            const NP = { 'Dreieck': 'مثلثات', 'Viereck': 'أشكال رباعية', 'Fünfeck': 'أشكال خماسية', 'Sechseck': 'أشكال سداسية' };
            return [
                [/^(.+) im (Schrägbild|Zweitafelbild)$/, (m, b, v) => (B[b] || b) + (v === 'Schrägbild' ? ' في الرسم المائل' : ' في الإسقاط على مستويين')],
                [/Masse aus (Fichtenholz|Glas|Stahl) \(/g, (m, k) => 'كتلة المجسّم من ' + ({ 'Fichtenholz': 'خشب التنّوب', 'Glas': 'الزجاج', 'Stahl': 'الفولاذ' })[k] + ' ('],
                // faltnetz7: "6 أشكال رباعية", "4 مثلثات، شكل رباعي واحد" after the name, the regular solids
                [/(\d+) (Dreieck|Viereck|Fünfeck|Sechseck)e?(?=, |<\/p>)/g, (m, n, k) => count(n, k)],
                [/(مثلثات|مثلثًا|مثلثان|مثلث واحد|رباعية|رباعيًا|رباعيان|رباعي واحد|خماسية|خماسيًا|خماسيان|خماسي واحد|سداسية|سداسيًا|سداسيان|سداسي واحد), (?=\d|[^\x00-\x7F])/g, '$1، '],
                [/Alle Flächen sind gleiche regelmäßige (Dreieck|Viereck|Fünfeck|Sechseck)e, an jeder Ecke stoßen (\d+) zusammen\./g, (m, k, n) =>
                    'كل الأوجه ' + NP[k] + ' منتظمة متطابقة، ويلتقي عند كل رأس ' + n + ' منها.'],
                // eckenwinkel7: "So ist das <b>Ikosaeder</b> gebaut.", the gap, the aria "5 regelmäßige 3-Ecke an einer Ecke"
                [/So ist (?:der|das) <b>([^<]+)<\/b> gebaut\./g, (m, k) => 'هكذا يُبنى <b>' + (B[k] || k) + '</b>.'],
                [/>Lücke (\d+)°</g, '>\u2067الفجوة $1°\u2069<'],
                [/^(\d+) regelmäßige (\d)-Ecke an einer Ecke$/, (m, n, k) => n + ' ' + ({ 3: 'مثلثات', 4: 'مربعات', 5: 'أشكال خماسية', 6: 'أشكال سداسية' }[k] || 'مضلّعات') + ' منتظمة عند رأس واحد'],
            ];
        })(),
        // kreisgerade7: the three cases with the coloured name of the line (a rule: the coloured <b> is a parked tag for the phrases)
        [/\$d > r\$: Die Gerade hat <b>keinen<\/b> Punkt mit dem Kreis gemeinsam\. Sie ist eine (<b class="g-lam"[^>]*>)Passante<\/b>\./g,
            (m, b) => 'عندما $d > r$: ليس للمستقيم <b>أي</b> نقطة مشتركة مع الدائرة. إنه ' + b + 'مستقيم خارجي</b>.'],
        [/\$d = r\$: Die Gerade hat <b>genau einen<\/b> Punkt \$B\$ mit dem Kreis gemeinsam, den Berührungspunkt\. Sie ist eine (<b class="g-lam">)Tangente<\/b>\. Der Radius (\$\\overline\{MB\}\$) steht senkrecht auf ihr\./g,
            (m, b, r) => 'عندما $d = r$: للمستقيم مع الدائرة <b>نقطة واحدة فقط</b> مشتركة $B$ هي نقطة التماس. إنه ' + b + 'مماس</b>. ونصف القطر ' + r + ' عمودي عليه.'],
        [/\$d < r\$: Die Gerade schneidet den Kreis in <b>zwei<\/b> Punkten \$S_1\$ und \$S_2\$\. Sie ist eine (<b class="g-cy">)Sekante<\/b>\. Die Strecke (\$\\overline\{S_1S_2\}\$) ist eine <b>Sehne<\/b>, hier etwa (\$[^$]*\$)((?: [\u0600-\u06FF\u200c²³]+)*) lang\./g,
            (m, b, s, l, u) => 'عندما $d < r$: يقطع المستقيم الدائرة في <b>نقطتين</b> $S_1$ و$S_2$. إنه ' + b + 'قاطع</b>. والقطعة ' + s + ' <b>وتر</b> طوله هنا نحو ' + l + u + '.'],
        // dreieckkreise7: the sentences with the coloured lines
        [/Die drei (<span class="g-cy">)(?:Mittelsenkrechten|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$U\$\. Er ist von allen drei Ecken gleich weit entfernt:/g,
            (m, a, b) => 'تتقاطع ' + a + 'الأعمدة المنصّفة' + b + ' الثلاثة في نقطة واحدة $U$. وهي على البُعد نفسه من الرؤوس الثلاثة:'],
        [/Die drei (<span class="g-cy">)(?:Winkelhalbierenden|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$I\$\. Er hat von allen drei <b>Seiten<\/b> denselben Abstand:/g,
            (m, a, b) => 'تتقاطع ' + a + 'منصّفات الزوايا' + b + ' الثلاثة في نقطة واحدة $I$. وهي على البُعد نفسه من <b>الأضلاع</b> الثلاثة:'],
        // konstruktion7: "SCHRITT 2 VON 5"
        [/SCHRITT (\d+) VON (\d+)/g, 'الخطوة $1 من $2'],
        // (end ar-6)
    ]
});
