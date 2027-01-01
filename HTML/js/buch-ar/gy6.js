/* js/buch-ar/gy6.js — Arabic for the widgets of js/buch-gy6.js.
 * Loaded by the Arabic editions right after js/buch-gy6.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy6.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy6', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-4 mathegy6-ar:
        // the GY 6 pages load gy6 without gy5, so the gy5 words (ar-2) used here are repeated with the same Arabic
        'Zähler': 'البسط', 'Nenner': 'المقام', 'Kreis': 'دائرة', 'Streifen': 'شريط', 'Bild': 'الشكل', 'plus': 'زائد', 'minus': 'ناقص',
        'Nächster Schritt': 'الخطوة التالية', 'Von vorn': 'من البداية', 'Schrägbild': 'الرسم المائل', 'Netz': 'الشبكة', 'Figur': 'الشكل',
        // bruchbild6: الكسر، العدد العشري، النسبة المئوية؛ منتهٍ / دوري (ar-3)
        'Der Bruch ist eine natürliche Zahl.': 'هذا الكسر عدد طبيعي.',
        // mengen6: ℕ (with 0, as in German schools – said once) and ℚ⁺ «الكسور» (gebrochene Zahlen, ar-3); the two buttons write ℕ
        // and ℚ⁺ as letters, not TeX: a button is a flex box, its KaTeX would stand left to right of the Arabic words
        'Mengendiagramm: die natürlichen Zahlen liegen innerhalb der gebrochenen Zahlen': 'مخطط المجموعات: الأعداد الطبيعية تقع داخل الكسور',
        'Richtig.': 'صحيح.', 'Noch nicht.': 'ليس بعد.', 'Noch einmal': 'مرة أخرى',
        'Rechne den Wert aus: Ist das eine ganze Zahl ohne Rest?': 'احسب القيمة: هل هي عدد كامل بلا باقٍ؟',
        'Liegt die Zahl vielleicht zwischen zwei natürlichen Zahlen?': 'ألا يقع العدد بين عددين طبيعيين؟',
        'in $\\mathbb{N}$ (und damit auch in $\\mathbb{Q}^+$)': 'في ℕ (وبذلك في \u2066ℚ⁺\u2069 أيضًا)',
        'nur in $\\mathbb{Q}^+$': 'في \u2066ℚ⁺\u2069 فقط',
        '5 ist eine natürliche Zahl, und jede natürliche Zahl ist auch eine gebrochene Zahl: $5 = \\tfrac51$.':
            'العدد 5 عدد طبيعي، وكل عدد طبيعي هو كسر أيضًا: $5 = \\tfrac51$.',
        '$\\tfrac34$ liegt zwischen 0 und 1. Das ist keine natürliche Zahl.': 'يقع $\\tfrac34$ بين 0 و1. فهو ليس عددًا طبيعيًا.',
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': 'يقع $0{,}5 = \\tfrac12$ بين 0 و1.',
        '$\\tfrac{12}{4} = 3$. Der Bruch sieht nur anders aus als die 3.': '$\\tfrac{12}{4} = 3$. هذا الكسر هو العدد 3 مكتوبًا بشكل آخر فقط.',
        'In der Schule zählt die 0 zu den natürlichen Zahlen.': 'في المدارس الألمانية يُعَدّ الصفر من الأعداد الطبيعية (في كثير من الكتب تبدأ الأعداد الطبيعية من 1).',
        '$2{,}5$ liegt zwischen 2 und 3.': 'يقع $2{,}5$ بين 2 و3.',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': 'يقع $\\tfrac13 = 0{,}\\overline{3}$ بين 0 و1.',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4{,}0 = 4$. الصفر بعد الفاصلة لا يغيّر شيئًا.',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': 'يقع $\\tfrac92 = 4{,}5$ بين 4 و5.',
        '$\\mathbb{N}$: die natürlichen Zahlen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: die gebrochenen Zahlen, also alle Zahlen, die man als Bruch $\\tfrac{p}{q}$ schreiben kann.<br>Jede natürliche Zahl ist auch eine gebrochene Zahl: $\\mathbb{N} \\subset \\mathbb{Q}^+$.':
            '$\\mathbb{N}$: الأعداد الطبيعية $0;\\ 1;\\ 2;\\ 3;\\ \\dots$<br>$\\mathbb{Q}^+$: الكسور، أي كل الأعداد التي يمكن كتابتها على صورة كسر $\\tfrac{p}{q}$.<br>كل عدد طبيعي هو كسر أيضًا: $\\mathbb{N} \\subset \\mathbb{Q}^+$.',
        // bruchop6: the four operations (زائد، ناقص as gy5; ضرب، قسمة), steppers, the two pictures
        'mal': 'ضرب', 'durch': 'قسمة', 'Rechenart': 'العملية',
        'Zähler 1': 'البسط 1', 'Nenner 1': 'المقام 1', 'Zähler 2': 'البسط 2', 'Nenner 2': 'المقام 2',
        'Das Ergebnis wäre kleiner als null.': 'الناتج سيكون أصغر من الصفر.',
        'Für das Bild sind die Zahlen zu groß.': 'الأعداد كبيرة جدًا على الشكل.',
        'Das Bild zeigt nur Brüche bis 1.': 'الشكل يعرض الكسور حتى 1 فقط.',
        'Mal null ist null.': 'الضرب في الصفر يعطي صفرًا.', 'Durch null kann man nicht teilen.': 'لا يمكن القسمة على الصفر.',
        '1. Bruch': 'الكسر الأول', '2. Bruch': 'الكسر الثاني', 'Ergebnis': 'النتيجة',
        'Streifenbild der Rechnung': 'الحساب بالأشرطة', 'Rechteckbild: ein Teil von einem Teil': 'شكل المستطيل: جزء من جزء',
        'Wie oft passt der zweite Bruch in den ersten?': 'كم مرة يحتوي الكسر الأول على الكسر الثاني؟',
        'Zähler mal Zähler, Nenner mal Nenner. Vorher kürzen spart Arbeit.': 'البسط في البسط، والمقام في المقام. والاختصار قبل الضرب يوفّر العمل.',
        'Durch einen Bruch teilt man, indem man mit seinem Kehrwert malnimmt.': 'للقسمة على كسر نضرب في مقلوبه.',
        // vorrang6: the five sums and the steps (a step after «الآن:»); أولوية العمليات، «الضرب والقسمة قبل الجمع والطرح» (§2)
        'Punkt vor Strich': 'الضرب والقسمة قبل الجمع والطرح', 'Klammern zuerst': 'الأقواس أولًا', 'Mit Komma': 'بالفاصلة',
        'Von links nach rechts': 'من اليسار إلى اليمين', 'Rechenvorteil': 'تسهيل الحساب', 'Aufgabe': 'التمرين', 'Fertig.': 'انتهى.',
        'Fertig. Mit der Klammer kommt etwas anderes heraus als ohne.': 'انتهى. مع القوس نحصل على نتيجة غير التي نحصل عليها بدونه.',
        'Fertig. Wer von links rechnet, erhält falsch $6$.': 'انتهى. من يحسب من اليسار فقط يحصل خطأً على $6$.',
        'Jetzt die Strichrechnung.': 'الآن الجمع.',
        'Distributivgesetz: $\\tfrac25$ ausklammern.': 'خاصية التوزيع: أخرج $\\tfrac25$ عاملًا مشتركًا.',
        // probieren6: التعويض (as os5), يحقّق (passen, erfüllen)
        'Einsetzen': 'التعويض', 'Alle Werte prüfen': 'افحص كل القيم',
        'Zahlenstrahl: grün erfüllt, rot nicht': 'مستقيم الأعداد: الأخضر يحقّق المتباينة، والأحمر لا',
        'Passt.': 'يحقّق.', 'Passt nicht.': 'لا يحقّق.',
        'Probe: Einsetzen ergibt eine wahre Aussage.': 'التحقق: التعويض يعطي عبارة صحيحة.',
        'Die linke Seite ist zu klein.': 'الطرف الأيسر صغير جدًا.', 'Die linke Seite ist zu groß.': 'الطرف الأيسر كبير جدًا.',
        // pfeile6: the German names in Arabic letters (notation.md 1: Lena → لينا); متعدّد القيم / وحيد القيمة / واحد لواحد (ar-3); the
        // arrow of an Arabic label points to the left (← : from the right word to the left word)
        'Schüler → Vorname': 'الطالب ← الاسم', 'Vorname → Schüler': 'الاسم ← الطالب', 'Schüler → Sitzplatz': 'الطالب ← المقعد',
        'Zahl → Teiler': 'العدد ← قواسمه', 'Zahl → Doppeltes': 'العدد ← ضعفه', 'Zahl → Rest bei : 3': 'العدد ← باقي القسمة على 3',
        'Lena Berg': 'لينا بيرغ', 'Tom Klein': 'توم كلاين', 'Lena Roth': 'لينا روت', 'Max Vogel': 'ماكس فوغل', 'Lena': 'لينا', 'Max': 'ماكس', 'Tom': 'توم',
        'Zuordnung': 'التقابل', 'Platz 1': 'المقعد 1', 'Platz 2': 'المقعد 2', 'Platz 3': 'المقعد 3', 'Platz 4': 'المقعد 4',
        'Welche Art von Zuordnung ist das?': 'ما نوع هذا التقابل؟',
        'mehrdeutig': 'متعدّد القيم', 'eindeutig': 'وحيد القيمة', 'eineindeutig': 'واحد لواحد',
        'Richtig:': 'صحيح:', 'Nicht ganz.': 'ليس تمامًا.',
        // darstellung6: بالكلمات، جدول، معادلة؛ the axis labels with the unit in brackets
        'Kerze': 'الشمعة', 'Temperatur': 'درجة الحرارة', 'Fahrradverleih': 'تأجير الدراجات', 'Zeile wählen': 'اختر قيمة',
        'Zeit in h': 'الزمن (ساعة)', 'Höhe in cm': 'الارتفاع (سم)', 'Uhrzeit': 'الساعة', 'Temperatur in °C': 'درجة الحرارة (°س)',
        'Leihzeit in h': 'مدة التأجير (ساعة)', 'Preis in €': 'السعر (يورو)',
        'Wortform:': 'بالكلمات:', 'Tabelle:': 'الجدول:', 'Gleichung:': 'المعادلة:',
        'Keine. Die Temperatur kann man nur messen, nicht ausrechnen.': 'لا توجد. درجة الحرارة تُقاس فقط ولا تُحسَب.',
        // proportional6: تناسب طردي / عكسي
        'direkt proportional': 'تناسب طردي', 'indirekt proportional': 'تناسب عكسي', 'keins von beiden': 'لا هذا ولا ذاك',
        'Äpfel': 'التفاح', 'Kuchen': 'الكعكة', 'Taxi': 'سيارة الأجرة',
        'Masse in kg': 'الكتلة (كغ)', 'Personen': 'عدد الأشخاص', 'Stück pro Person': 'القطع لكل شخص', 'Strecke in km': 'المسافة (كم)',
        // dreisatz6: القاعدة الثلاثية (the amounts with their unit, "4 Pumpen" → "4 مضخات", are a rule below)
        'Pumpen': 'المضخات', 'Hefte': 'الدفاتر', 'Futter': 'العلف', 'Antwort:': 'الجواب:',
        '3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?': 'ثمن 3 كغ من التفاح 7,50 يورو. كم ثمن 5 كغ؟',
        '4 Pumpen leeren ein Becken in 6 Stunden. Wie lange brauchen 3 Pumpen?': 'تفرغ 4 مضخات حوضًا في 6 ساعات. كم من الوقت تحتاج 3 مضخات؟',
        '5 Hefte kosten 4 €. Wie viel kosten 8 Hefte?': 'ثمن 5 دفاتر 4 يورو. كم ثمن 8 دفاتر؟',
        'Ein Futtervorrat reicht für 12 Kaninchen 10 Tage. Wie lange reicht er für 8 Kaninchen?': 'يكفي مخزون من العلف 12 أرنبًا مدة 10 أيام. كم يومًا يكفي 8 أرانب؟',
        '5 kg Äpfel kosten 12,50 €.': 'ثمن 5 كغ من التفاح 12,50 يورو.', '3 Pumpen brauchen 8 Stunden.': 'تحتاج 3 مضخات إلى 8 ساعات.',
        '8 Hefte kosten 6,40 €.': 'ثمن 8 دفاتر 6,40 يورو.', 'Für 8 Kaninchen reicht das Futter 15 Tage.': 'يكفي العلف 8 أرانب مدة 15 يومًا.',
        'Schritt 1: Schreib auf, was du weißt.': 'الخطوة 1: اكتب ما تعرفه.', 'Schritt 3: Rechne auf die gesuchte Menge hoch.': 'الخطوة 3: احسب من الواحد إلى الكمية المطلوبة.',
        // winkelsumme6: الزوايا الداخلية، شكل البرهان
        'Dreieck': 'مثلث', 'Beweisfigur': 'شكل البرهان', 'Ansicht': 'المنظر',
        'Dreieck mit seinen Innenwinkeln': 'مثلث وزواياه الداخلية',
        'Dreieck mit seinen Innenwinkeln und der Parallelen durch C': 'مثلث وزواياه الداخلية والمستقيم الموازي المار بالرأس C',
        'Zieh an den Ecken. Die Winkel ändern sich, ihre Summe bleibt. Die Werte sind auf ganze Grad gerundet.':
            'اسحب الرؤوس. تتغيّر الزوايا، ويبقى مجموعها كما هو. القيم مقرّبة إلى أقرب درجة كاملة.',
        // konstruktion6: the cases of congruence ض ض ض، ض ز ض، ز ض ز، ض ض ز، ز ز ز (ar-3; ض ضلع، ز زاوية), ض ض ز for German SsW
        // (the angle opposite the larger side)
        'sss': 'ض ض ض', 'sws': 'ض ز ض', 'wsw': 'ز ض ز', 'SsW': 'ض ض ز', 'www': 'ز ز ز', 'Gegeben': 'المعطيات',
        'Seite $a$': 'الضلع $a$', 'Seite $b$': 'الضلع $b$', 'Seite $c$': 'الضلع $c$',
        'Winkel $\\alpha$': 'الزاوية $\\alpha$', 'Winkel $\\beta$': 'الزاوية $\\beta$', 'Seite $a$ gegenüber $\\alpha$': 'الضلع $a$ المقابل للزاوية $\\alpha$',
        'Genau ein Dreieck.': 'مثلث واحد بالضبط.', 'Kein Dreieck.': 'لا يوجد مثلث.', 'Zwei Dreiecke.': 'مثلثان.',
        'Unendlich viele Dreiecke.': 'عدد لا نهائي من المثلثات.',
        'Die Kreise um $A$ mit $r = b$ und um $B$ mit $r = a$ schneiden sich oberhalb von $c$ in genau einem Punkt.':
            'الدائرة التي مركزها $A$ ونصف قطرها $r = b$ والدائرة التي مركزها $B$ ونصف قطرها $r = a$ تتقاطعان فوق $c$ في نقطة واحدة بالضبط.',
        'Auf dem Schenkel von $\\alpha$ trägt man $b$ ab. Der Endpunkt ist $C$.': 'على ضلع الزاوية $\\alpha$ نأخذ الطول $b$. نقطة النهاية هي $C$.',
        'Der Kreis um $B$ schneidet den Schenkel zweimal. Die Angaben legen das Dreieck nicht fest.':
            'الدائرة التي مركزها $B$ تقطع ضلع الزاوية مرتين. هذه المعطيات لا تحدّد المثلث.',
        'Die gegenüberliegende Seite $a$ ist die größere: $a \\geq c$.': 'الضلع المقابل $a$ هو الأكبر: $a \\geq c$.',
        'Der Kreis berührt den Schenkel nur.': 'الدائرة تمسّ ضلع الزاوية فقط.',
        'Der Kreis um $B$ erreicht den Schenkel nicht.': 'الدائرة التي مركزها $B$ لا تصل إلى ضلع الزاوية.',
        'Alle haben dieselbe Form, aber verschiedene Größen. Drei Winkel legen kein Dreieck fest.':
            'لها كلها الشكل نفسه، لكن بأحجام مختلفة. ثلاث زوايا لا تحدّد مثلثًا.',
        'Den dritten Winkel kennt man ohnehin: $\\gamma = 180^\\circ - \\alpha - \\beta$. Es fehlt eine Länge.':
            'الزاوية الثالثة معروفة على أي حال: $\\gamma = 180^\\circ - \\alpha - \\beta$. ينقصنا طول.',
        // seitenwinkel6: ثلاثة أعواد
        'Dreieck aus drei Stäben': 'مثلث من ثلاثة أعواد', 'Die Stäbe ergeben kein Dreieck': 'الأعواد لا تكوّن مثلثًا',
        // flaeche6: شبه المنحرف، الطائرة الورقية (short for شكل الطائرة الورقية: the node of vierecke6 is sized for the label and the
        // picture is only 340 wide), القاعدة g، الارتفاع h (the letters as the picture draws them)
        'Trapez': 'شبه منحرف', 'Drachenviereck': 'الطائرة الورقية',
        'Grundseite $g$': 'القاعدة $g$', 'Höhe $h$': 'الارتفاع $h$', 'Diagonale $e$': 'القطر $e$', 'Diagonale $f$': 'القطر $f$',
        'Zerlegen und verschieben': 'قصّ وانقل',
        // prisma6: منشور، الرسم المائل (ar-2)، الشبكة؛ the letters G, M, O, u of the German book stay (ar-3)
        'Dreiecksprisma': 'منشور ثلاثي', 'Quader': 'متوازي مستطيلات', 'Trapezprisma': 'منشور قاعدته شبه منحرف', 'Sechseckprisma': 'منشور سداسي',
        'Prisma': 'المنشور', 'Grundkante $a$': 'حرف القاعدة $a$', 'Höhe $h$ des Prismas': 'ارتفاع المنشور $h$',
        // zufall6: تجربة، قطعة نقدية (الصورة / الكتابة: a rule), حجر النرد (a rule: "Würfel" is also the cube), عجلة الحظ؛
        // التكرار المطلق / النسبي
        'Münze': 'قطعة نقدية', 'Glücksrad': 'عجلة الحظ', 'Versuch': 'التجربة', 'Rot': 'أحمر', 'Grün': 'أخضر',
        '1-mal': 'مرة واحدة', '10-mal': '10 مرات', '100-mal': '100 مرة', 'Löschen': 'مسح',
        'Säulendiagramm der relativen Häufigkeiten': 'الأعمدة البيانية للتكرارات النسبية',
        'absolut': 'مطلق', 'relativ': 'نسبي', 'in %': 'بالمئة',
        // kreisdiagramm6: the survey «كيف تصل إلى المدرسة؟»
        'zu Fuß': 'مشيًا', 'Fahrrad': 'دراجة', 'Bus oder Bahn': 'بالحافلة أو القطار', 'Auto': 'سيارة', 'Anteil': 'الجزء', 'Winkel': 'الزاوية', 'zusammen': 'المجموع',
        // vierecke6: بيت الأشكال الرباعية; متوازي أضلاع as os6.js (ar-3); معيّن، شكل الطائرة الورقية
        'Quadrat': 'مربع', 'Raute': 'معيّن', 'Viereck': 'شكل رباعي', 'Parallelogramm': 'متوازي أضلاع', 'Rechteck': 'مستطيل',
        'gleichschenkliges Trapez': 'شبه منحرف متساوي الساقين', 'gleichschenklige Trapez': 'شبه منحرف متساوي الساقين', 'Haus der Vierecke': 'بيت الأشكال الرباعية',
        'parallele Seiten': 'أضلاع متوازية', 'gleich lange Seiten': 'أضلاع متساوية الطول', 'rechte Winkel': 'زوايا قائمة', 'Symmetrieachsen': 'محاور التماثل',
        'Diagonalen halbieren sich': 'القطران ينصّف كلٌّ منهما الآخر', 'Diagonalen senkrecht': 'القطران متعامدان', 'Diagonalen gleich lang': 'القطران متساويان في الطول',
        '2 Paare': 'زوجان', '1 Paar': 'زوج واحد', 'alle vier': 'الأربعة كلها', 'je zwei gegenüber': 'كل ضلعين متقابلين', 'keine nötig': 'غير لازمة',
        'keins nötig': 'غير لازم', 'die beiden Schenkel': 'الساقان', 'je zwei benachbarte': 'كل ضلعين متجاورين',
        'nur eine die andere': 'أحدهما فقط ينصّف الآخر', 'mindestens 1': '1 على الأقل', 'ja': 'نعم', 'nein': 'لا',
        'Das <b>Viereck</b> steht ganz unten: Es braucht nur vier Ecken und vier Seiten, sonst nichts.':
            'يقف <b>الشكل الرباعي</b> في الأسفل تمامًا: لا يحتاج إلا إلى أربعة رؤوس وأربعة أضلاع، ولا شيء غير ذلك.',
        'Tipp auf ein Viereck im Haus. Was weiter unten steht, ist allgemeiner, was weiter oben steht, hat mehr Eigenschaften.':
            'انقر على شكل رباعي في البيت. ما يقف في الأسفل أعمّ، وما يقف في الأعلى له خصائص أكثر.',
        // sieb6 and primfaktor6: ق.م.أ = القاسم المشترك الأكبر، م.م.أ = المضاعف المشترك الأصغر (§2)
        'Nächste Primzahl': 'العدد الأولي التالي', 'Alle Schritte': 'كل الخطوات',
        '1 ist keine Primzahl: Sie hat nur einen Teiler. Tipp auf „Nächste Primzahl“.': 'العدد 1 ليس عددًا أوليًا: له قاسم واحد فقط. انقر على «العدد الأولي التالي».',
        'Vielfache von 2': 'مضاعفات 2', 'von 3': 'مضاعفات 3', 'von 5': 'مضاعفات 5', 'von 7': 'مضاعفات 7',
        'ggT': 'ق.م.أ', 'kgV': 'م.م.أ',
        // linien6: المحور (العمود المنصّف)، منصّف الزاوية، الارتفاع، المتوسط (the points keep U, I, H, S as the widget draws them)
        'Mittelsenkrechten': 'المحاور', 'Winkelhalbierende': 'منصّفات الزوايا', 'Höhen': 'الارتفاعات', 'Seitenhalbierende': 'المتوسطات', 'Linien': 'المستقيمات',
        // (end ar-4)

        // book ar-7 mathe8-ar:
        // (end ar-7)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-4 mathegy6-ar:
        // bruchbild6
        ['Bruch: $', 'الكسر: $'], ['Dezimalzahl: $', 'العدد العشري: $'], ['Prozent: $', 'النسبة المئوية: $'],
        ['Der gekürzte Nenner ', 'المقام بعد الاختصار، '],
        [' hat nur die Primfaktoren 2 und 5. Erweitern mit $', '، ليس له إلا العاملان الأوليان 2 و5. التوسيع بـ $'],
        ['. Die Dezimalzahl <b>bricht ab</b>.', '. العدد العشري <b>منتهٍ</b>.'],
        ['$ enthält den Primfaktor $', '$، فيه العامل الأولي $'],
        ['$. Auf 10, 100, 1000 … kann man nicht erweitern: Die Dezimalzahl ist <b>periodisch</b>.', '$. لا يمكن التوسيع إلى 10 أو 100 أو 1000 …: العدد العشري <b>دوري</b>.'],
        // mengen6: "$5 \\in \\mathbb{Q}^+$ و $5 \\in \\mathbb{N}$", "…، لكن $x \\notin \\mathbb{N}$"
        ['$ und $', '$ و$'], [', aber $', '، لكن $'],
        // bruchop6
        ['$: Bei den gebrochenen Zahlen geht diese Subtraktion nicht. Negative Zahlen lernst du in Klasse 7 kennen.',
            '$: هذا الطرح غير ممكن في الكسور. ستتعرّف على الأعداد السالبة في الصف 7.'],
        ['Hauptnenner: $', 'المقام المشترك الأصغر: $'], ['$ (das kleinste gemeinsame Vielfache von $', '$ (المضاعف المشترك الأصغر للعددين $'],
        ['$: Wie oft passt nichts in etwas? Diese Frage hat keine Antwort. Durch $0$ teilt man nie.',
            '$: كم مرة يحتوي شيءٌ على «لا شيء»؟ لا جواب لهذا السؤال. لا نقسم على $0$ أبدًا.'],
        // vorrang6
        ['<b>Jetzt:</b> ', '<b>الآن:</b> '], ['Punktrechnung zuerst: $', 'الضرب أولًا: $'], ['Hauptnenner 4: $', 'المقام المشترك الأصغر 4: $'],
        ['Die Klammer zuerst: $', 'القوس أولًا: $'], ['Punkt vor Strich: $', 'الضرب قبل الطرح: $'],
        ['Zwei Punktrechnungen: die linke zuerst. $', 'قسمة وضرب: نبدأ بالتي على اليسار. $'],
        ['Fertig. Ohne Ausklammern: $', 'انتهى. بدون إخراج العامل المشترك: $'], ['$, mehr Arbeit.', '$، أي عمل أكثر.'],
        // probieren6: "$x = 2$: $… = …$، و $… < …$"
        [', und $', '، و $'], ['Es passen: ', 'القيم التي تحقّق: '], ['Bisher passt keiner.', 'لا توجد قيمة تحقّق حتى الآن.'],
        // pfeile6: the picture's aria label, the reasons
        ['Pfeildarstellung: ', 'التمثيل بالأسهم: '],
        ['Schüler → Vorname', 'الطالب ← الاسم'], ['Vorname → Schüler', 'الاسم ← الطالب'], ['Schüler → Sitzplatz', 'الطالب ← المقعد'],
        ['Zahl → Teiler', 'العدد ← قواسمه'], ['Zahl → Doppeltes', 'العدد ← ضعفه'], ['Zahl → Rest bei : 3', 'العدد ← باقي القسمة على 3'],
        ['Von jedem Element links geht genau ein Pfeil aus, und rechts kommt bei jedem genau ein Pfeil an. Auch rückwärts ist die Zuordnung eindeutig.',
            'من كل عنصر على اليسار يخرج سهم واحد بالضبط، وإلى كل عنصر على اليمين يصل سهم واحد بالضبط. والتقابل وحيد القيمة في الاتجاه المعاكس أيضًا.'],
        ['Von jedem Element links geht genau ein Pfeil aus. ', 'من كل عنصر على اليسار يخرج سهم واحد بالضبط. '],
        ['<b>mehrdeutig:</b> von einem Element gehen mehrere Pfeile aus. <b>eindeutig:</b> von jedem genau einer. <b>eineindeutig:</b> eindeutig, und auch rückwärts eindeutig.',
            'التقابل <b>متعدّد القيم:</b> من عنصر واحد تخرج عدة أسهم. <b>وحيد القيمة:</b> من كل عنصر سهم واحد بالضبط. <b>واحد لواحد:</b> وحيد القيمة، ووحيد القيمة في الاتجاه المعاكس أيضًا.'],
        // darstellung6
        ['An einem Herbsttag wird alle zwei Stunden die Temperatur gemessen.', 'في يوم من أيام الخريف تُقاس درجة الحرارة كل ساعتين.'],
        ['Ein Fahrrad kostet 3 € pro Stunde Leihzeit.', 'أجرة الدراجة 3 يورو عن كل ساعة.'],
        ['Diagramm: ', 'المخطط: '], ['Gewählt: ', 'المختار: '],
        ['Die Kerze brennt gleichmäßig, auch zwischen den vollen Stunden. Darum darf man die Punkte mit einer Linie verbinden.',
            'تحترق الشمعة بانتظام، حتى بين الساعات الكاملة. لذلك يجوز أن نصل النقاط بخط.'],
        ['Die gestrichelte Linie verbindet nur die Messpunkte. Was dazwischen geschah, weiß man nicht genau.',
            'الخط المتقطّع يصل نقاط القياس فقط. أما ما حدث بينها فلا نعرفه بدقة.'],
        ['Abgerechnet wird nur nach ganzen Stunden, darum gibt es nur einzelne Punkte.', 'الحساب بالساعات الكاملة فقط، لذلك توجد نقاط منفردة فقط.'],
        // proportional6
        ['Graph der Zuordnung ', 'التمثيل البياني للتقابل '],
        ['Äpfel: 1 kg kostet 2,50 €', 'التفاح: ثمن 1 كغ هو 2,50 يورو'], ['24 Stück Kuchen werden gerecht verteilt', 'تُوزَّع 24 قطعة من الكعك بالتساوي'],
        ['Taxi: 3 € Grundgebühr und 2 € pro km', 'سيارة الأجرة: 3 يورو أجرة ثابتة و2 يورو لكل كم'], ['. Zieh den gelben Punkt.', '. اسحب النقطة الصفراء.'],
        ['Der Quotient $y : x$ ist immer $2{,}5$: <b>direkt proportional</b>. Der Graph ist eine Gerade durch den Ursprung.',
            'خارج القسمة $y \\div x$ يساوي دائمًا $2{,}5$: <b>تناسب طردي</b>. التمثيل البياني مستقيم يمر بنقطة الأصل.'],
        ['Das Produkt $x \\cdot y$ ist immer $24$: <b>indirekt proportional</b>. Doppelt so viele Personen, halb so viel Kuchen.',
            'حاصل الضرب $x \\cdot y$ يساوي دائمًا $24$: <b>تناسب عكسي</b>. ضعف عدد الأشخاص، ونصف الكعك لكل شخص.'],
        ['Je mehr Kilometer, desto teurer. Aber der Quotient ändert sich: <b>nicht proportional</b>. Die Gerade geht nicht durch den Ursprung.',
            'كلّما زادت الكيلومترات، زادت الأجرة. لكن خارج القسمة يتغيّر: <b>ليس تناسبًا</b>. المستقيم لا يمر بنقطة الأصل.'],
        // dreisatz6
        ['Schritt 2: Rechne auf eins zurück. ', 'الخطوة 2: احسب قيمة الواحد. '],
        ['direkt proportional: Beide Seiten werden mit derselben Zahl gerechnet.', 'تناسب طردي: نحسب في الطرفين بالعدد نفسه.'],
        ['indirekt proportional: Rechts wird umgekehrt gerechnet. Aus „: 4“ links wird „· 4“ rechts.',
            'تناسب عكسي: نحسب في الطرف الأيمن بالعملية المعاكسة. «÷ 4» في اليسار تصبح «× 4» في اليمين.'],
        // winkelsumme6
        ["Die gestrichelte Linie ist parallel zu $\\overline{AB}$. $\\alpha'$ und $\\alpha$ sind Wechselwinkel an Parallelen, also gleich groß. Ebenso $\\beta'$ und $\\beta$. ",
            "الخط المتقطّع يوازي $\\overline{AB}$. الزاويتان $\\alpha'$ و$\\alpha$ متبادلتان عند مستقيمين متوازيين، فهما متساويتان. وكذلك $\\beta'$ و$\\beta$. "],
        ["Zusammen mit $\\gamma$ bilden $\\alpha'$ und $\\beta'$ einen gestreckten Winkel: $180^\\circ$.", "تكوّن $\\alpha'$ و$\\beta'$ مع $\\gamma$ زاوية مستقيمة: $180^\\circ$."],
        // konstruktion6: the cases of congruence (حالة التطابق), the sentences with a computed number
        ['<b>Kongruenzsatz sss:</b> Wenn zwei Dreiecke in allen drei Seiten übereinstimmen, dann sind sie kongruent.',
            'حالة التطابق <b>ض ض ض:</b> إذا تساوت الأضلاع الثلاثة في مثلثين، فإنّ المثلثين متطابقان.'],
        ['<b>Kongruenzsatz sws:</b> Wenn zwei Dreiecke in zwei Seiten und dem eingeschlossenen Winkel übereinstimmen, dann sind sie kongruent.',
            'حالة التطابق <b>ض ز ض:</b> إذا تساوى في مثلثين ضلعان والزاوية المحصورة بينهما، فإنّ المثلثين متطابقان.'],
        ['<b>Kongruenzsatz wsw:</b> Wenn zwei Dreiecke in einer Seite und den beiden anliegenden Winkeln übereinstimmen, dann sind sie kongruent.',
            'حالة التطابق <b>ز ض ز:</b> إذا تساوى في مثلثين ضلع والزاويتان المجاورتان له، فإنّ المثلثين متطابقان.'],
        ['<b>Kongruenzsatz SsW:</b> Wenn zwei Dreiecke in zwei Seiten und dem Winkel übereinstimmen, der der <b>größeren</b> Seite gegenüberliegt, dann sind sie kongruent.',
            'حالة التطابق <b>ض ض ز:</b> إذا تساوى في مثلثين ضلعان والزاوية المقابلة للضلع <b>الأكبر</b> منهما، فإنّ المثلثين متطابقان.'],
        ['Die freien Schenkel der Winkel schneiden sich in $C$. ', 'الضلعان الحرّان للزاويتين يتقاطعان في $C$. '],
        ['. Für $\\gamma$ bleibt nichts übrig, die Schenkel laufen auseinander.', '. لا يبقى شيء للزاوية $\\gamma$، والضلعان يتباعدان.'],
        ['Die Kreise berühren sich nur auf der längsten Seite.', 'الدائرتان تتماسّان فقط على الضلع الأطول.'],
        ['Die Kreise treffen sich nicht.', 'الدائرتان لا تلتقيان.'],
        // seitenwinkel6
        ['Alle Seiten gleich lang: alle Winkel $60^\\circ$. ', 'كل الأضلاع متساوية الطول: كل الزوايا $60^\\circ$. '],
        ['Zwei Seiten sind gleich lang: Das Dreieck ist gleichschenklig, und die Basiswinkel sind gleich groß.',
            'ضلعان متساويان في الطول: المثلث متساوي الساقين، وزاويتا القاعدة متساويتان.'],
        ['Die beiden kürzeren Stäbe sind zusammen genau so lang wie der längste: Sie liegen flach auf ihm. Das ist kein Dreieck.',
            'طول العودين الأقصرين معًا يساوي طول العود الأطول تمامًا: فهما يستلقيان عليه. هذا ليس مثلثًا.'],
        ['Die beiden kürzeren Stäbe reichen nicht bis zueinander, egal wie man sie dreht.', 'العودان الأقصران لا يلتقيان، مهما أدرناهما.'],
        [' <b>Dreiecksungleichung:</b> Zwei Seiten zusammen müssen immer länger sein als die dritte.', ' <b>متباينة المثلث:</b> مجموع طولي ضلعين يجب أن يكون دائمًا أكبر من طول الضلع الثالث.'],
        // flaeche6: the picture's name and the four explanations
        ['Parallelogramm: zerlegen und verschieben', 'متوازي أضلاع: قصّ وانقل'], ['Dreieck: zerlegen und verschieben', 'مثلث: قصّ وانقل'],
        ['Trapez: zerlegen und verschieben', 'شبه منحرف: قصّ وانقل'], ['Drachenviereck: zerlegen und verschieben', 'الطائرة الورقية: قصّ وانقل'],
        ['Das abgeschnittene Dreieck rückt nach rechts. Aus dem Parallelogramm wird ein Rechteck mit derselben Grundseite und derselben Höhe.',
            'المثلث المقصوص ينتقل إلى اليمين. فيصبح متوازي الأضلاع مستطيلًا له القاعدة نفسها والارتفاع نفسه.'],
        ['Eine Kopie des Dreiecks dreht sich um die Mitte einer Seite. Zusammen ergeben beide ein Parallelogramm. Das Dreieck ist die Hälfte davon.',
            'نسخة من المثلث تدور حول منتصف أحد أضلاعه. فيكوّن المثلثان معًا متوازي أضلاع. والمثلث نصفه.'],
        ['Eine Kopie des Trapezes dreht sich um die Mitte eines Schenkels. Zusammen ergeben beide ein Parallelogramm mit der Grundseite $a + c$.',
            'نسخة من شبه المنحرف تدور حول منتصف إحدى ساقيه. فيكوّنان معًا متوازي أضلاع قاعدته $a + c$.'],
        ['Die vier Dreiecke im Drachen klappen nach außen. Sie füllen das Rechteck aus den beiden Diagonalen genau zur Hälfte.',
            'المثلثات الأربعة في شكل الطائرة الورقية تنقلب إلى الخارج. وهي تملأ بالضبط نصف المستطيل المبني على القطرين.'],
        // prisma6: the four result lines (the unit has already left the formula: rule below or gy5), the explanations
        ['Grundfläche $G ', 'مساحة القاعدة $G '], [', Umfang der Grundfläche $u ', '، محيط القاعدة $u '],
        ['Mantel $M = u \\cdot h ', 'المساحة الجانبية $M = u \\cdot h '],
        ['Oberfläche $O = 2 \\cdot G + M ', 'المساحة الكلية $O = 2 \\cdot G + M '],
        ['Volumen $V = G \\cdot h ', 'الحجم $V = G \\cdot h '],
        ['Kavalierperspektive: Die Grundfläche liegt vorn in wahrer Größe. Die Kanten nach hinten laufen unter $45^\\circ$ und sind halb so lang. Verdeckte Kanten sind gestrichelt.',
            'الرسم المائل: القاعدة في الأمام بقياسها الحقيقي. الأحرف المتجهة إلى الخلف تُرسَم بزاوية $45^\\circ$ وبنصف طولها. الأحرف المخفية متقطّعة.'],
        ['Das Netz besteht aus den beiden Grundflächen und dem Mantel. Der Mantel ist ein Rechteck: so breit wie der Umfang $u$, so hoch wie $h$.',
            'تتكوّن الشبكة من القاعدتين والسطح الجانبي. السطح الجانبي مستطيل: عرضه يساوي المحيط $u$، وارتفاعه يساوي $h$.'],
        // zufall6
        ['Relative Häufigkeit = absolute Häufigkeit : Anzahl der Versuche. Die gestrichelte Linie zeigt die Chance',
            'التكرار النسبي = التكرار المطلق ÷ عدد التجارب. الخط المتقطّع يبيّن الفرصة'],
        [' (Rot ist das halbe Rad, Blau ein Drittel, Grün ein Sechstel)', ' (الأحمر نصف العجلة، والأزرق ثلثها، والأخضر سدسها)'],
        ['. Je mehr Versuche, desto näher kommen die Säulen meistens heran.', '. كلّما زادت التجارب، اقتربت الأعمدة منه في الغالب.'],
        // kreisdiagramm6: picture, survey, the angle sentence, the aria labels of the steppers ("zu Fuß kleiner")
        ['Kreisdiagramm: Wie kommst du zur Schule?', 'القطاعات الدائرية: كيف تصل إلى المدرسة؟'],
        ['Umfrage in einer Klasse: Wie kommst du zur Schule?', 'استطلاع في أحد الصفوف: كيف تصل إلى المدرسة؟'],
        ['Winkel = Anteil · 360°. ', 'الزاوية = الجزء × 360°. '], ['Eine Person entspricht hier $', 'الشخص الواحد يقابل هنا $'],
        ['zu Fuß größer', 'زيادة «مشيًا»'], ['zu Fuß kleiner', 'إنقاص «مشيًا»'], ['Fahrrad größer', 'زيادة «بالدراجة»'], ['Fahrrad kleiner', 'إنقاص «بالدراجة»'],
        ['Bus oder Bahn größer', 'زيادة «بالحافلة أو القطار»'], ['Bus oder Bahn kleiner', 'إنقاص «بالحافلة أو القطار»'], ['Auto größer', 'زيادة «بالسيارة»'], ['Auto kleiner', 'إنقاص «بالسيارة»'],
        // titelbildgy6
        ['Titelbild: ein Kreis mit drei farbigen Achteln, die Primzahlen bis 30 als leuchtende Punkte, ein Dreieck mit seinen drei Winkeln und der Parallelen durch die Spitze, ein Dreiecksprisma im Schrägbild',
            'صورة الغلاف: دائرة فيها ثلاثة أثمان ملوّنة، والأعداد الأولية حتى 30 نقاطًا مضيئة، ومثلث بزواياه الثلاث والمستقيم الموازي المار برأسه، ومنشور ثلاثي بالرسم المائل'],
        // sieb6: the picture's name
        ['Sieb des Eratosthenes: die Zahlen von 1 bis 100', 'غربال إراتوستينس: الأعداد من 1 إلى 100'],
        // primfaktor6: the two inputs, the prime case, the explanation and the hint for a wrong input
        ['Zahl $a$ ', 'العدد $a$ '], ['Zahl $b$ ', 'العدد $b$ '],
        ['$ ist eine <b>Primzahl</b>.', '$ <b>عدد أولي</b>.'],
        ['Der ggT besteht aus den Primfaktoren, die in <b>beiden</b> Zerlegungen vorkommen. Das kgV enthält jeden Primfaktor so oft, wie er <b>höchstens</b> vorkommt. ',
            'يتكوّن ق.م.أ من العوامل الأولية الموجودة في <b>كلا</b> التحليلين. ويحتوي م.م.أ على كل عامل أولي بعدد مرات ظهوره <b>الأكبر</b>. '],
        ['Damit kürzt man: $', 'وبه نختصر: $'],
        ['Die beiden Zahlen haben keinen gemeinsamen Teiler außer 1.', 'ليس للعددين قاسم مشترك غير 1.'],
        ['Gib für $a$ eine natürliche Zahl von 2 bis 9999 ein.', 'اكتب للعدد $a$ عددًا طبيعيًا من 2 إلى 9999.'],
        ['Gib für $b$ eine natürliche Zahl von 2 bis 9999 ein.', 'اكتب للعدد $b$ عددًا طبيعيًا من 2 إلى 9999.'],
        // linien6: the aria label and the explanations
        ['Dreieck mit seinen Mittelsenkrechten', 'مثلث ومحاور أضلاعه'], ['Dreieck mit seinen Winkelhalbierende', 'مثلث ومنصّفات زواياه'],
        ['Dreieck mit seinen Höhen', 'مثلث وارتفاعاته'], ['Dreieck mit seinen Seitenhalbierende', 'مثلث ومتوسطاته'],
        ['Jeder Punkt der Mittelsenkrechten ist von den beiden Ecken gleich weit entfernt. Ihr Schnittpunkt $U$ ist von <b>allen drei Ecken</b> gleich weit entfernt: der Mittelpunkt des Umkreises.',
            'كل نقطة على محور ضلع تبعد البُعد نفسه عن طرفيه. ونقطة تقاطع المحاور $U$ تبعد البُعد نفسه عن <b>الرؤوس الثلاثة</b>: إنها مركز الدائرة المارة برؤوس المثلث.'],
        [' Bei einem stumpfwinkligen Dreieck liegt $U$ außerhalb.', ' في المثلث منفرج الزاوية تقع $U$ خارجه.'],
        [' Beim rechtwinkligen Dreieck liegt $U$ genau auf der längsten Seite.', ' في المثلث قائم الزاوية تقع $U$ على الضلع الأطول تمامًا.'],
        [' Bei einem spitzwinkligen Dreieck liegt $U$ innen.', ' في المثلث حادّ الزوايا تقع $U$ داخله.'],
        ['Jeder Punkt einer Winkelhalbierenden ist von den beiden Schenkeln gleich weit entfernt. Ihr Schnittpunkt $I$ ist von <b>allen drei Seiten</b> gleich weit entfernt: der Mittelpunkt des Inkreises. Er liegt immer innen.',
            'كل نقطة على منصّف زاوية تبعد البُعد نفسه عن ضلعيها. ونقطة تقاطع المنصّفات $I$ تبعد البُعد نفسه عن <b>الأضلاع الثلاثة</b>: إنها مركز الدائرة الداخلية. وهي تقع دائمًا داخل المثلث.'],
        ['Eine Höhe ist das Lot von einer Ecke auf die gegenüberliegende Seite. Die drei Höhen schneiden sich in einem Punkt $H$.',
            'الارتفاع هو العمود النازل من رأس على الضلع المقابل له. الارتفاعات الثلاثة تتقاطع في نقطة واحدة $H$.'],
        [' Beim stumpfwinkligen Dreieck liegt $H$ außerhalb: Man muss die Seiten verlängern (gestrichelt).', ' في المثلث منفرج الزاوية تقع $H$ خارجه: يجب أن نمدّ الأضلاع (متقطّعة).'],
        [' Beim rechtwinkligen Dreieck ist $H$ die Ecke mit dem rechten Winkel.', ' في المثلث قائم الزاوية تكون $H$ هي رأس الزاوية القائمة.'],
        ['Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der gegenüberliegenden Seite. Ihr Schnittpunkt $S$ ist der Schwerpunkt: Ein Dreieck aus Pappe kann man dort auf einer Nadelspitze balancieren.',
            'المتوسط يصل رأسًا بمنتصف الضلع المقابل له. ونقطة تقاطع المتوسطات $S$ هي مركز الثقل: يمكن موازنة مثلث من الورق المقوّى عندها على رأس إبرة.'],
        // (end ar-4)

        // book ar-7 mathe8-ar:
        // (end ar-7)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-4 mathegy6-ar:
        // the units of the widgets on the GY 6 pages (no gy5 there; on the OS pages the gy5 rules of ar-2 run as well), with the
        // Arabic abbreviations of the Mashreq books (notation.md): "4,5 cm" → "4,5 سم", and in TeX the unit leaves the formula
        // (a unit in \text{…} with digits after it turns a formula round): "$A = … = 12\,\text{cm}^2$" → "$A = … = 12$ سم²"
        ...(() => {
            const U = { 'mm': 'مم', 'cm': 'سم', 'dm': 'دسم', 'km': 'كم', 'm': 'م' };
            const pw = p => p === '²' || p === '^2' ? '²' : p === '³' || p === '^3' ? '³' : '';
            return [
                // the value of a slider ("4,5 cm", konstruktion6, flaeche6, prisma6) stays on one line: no-break space before the unit
                [/^([\d,]+) (?:(mm|cm|dm|km|m)|(مم|سم|دسم|كم|م))$/, (m, n, u, d) => n + '\u00a0' + (u ? U[u] : d)],
                [/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body, at, all) => {
                    let last = null;
                    body = body.replace(/\s*(?:\\,)?\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + pw(p); return ''; });
                    // w390b: an equation that is a whole line ("<br>$A = … = 18$ سم²", flaeche6) and its unit in one left-to-right
                    // isolate (as in ar-2): the unit right of the result; inside a sentence as before (prisma6: its phrases need the "$")
                    if (/=|\\approx/.test(body) && /(^|>)\s*$/.test(all.slice(0, at)) && /^\s*(<|$)/.test(all.slice(at + m.length))) return '\u200F\u2066$' + body + '$\u00A0' + last + '\u2069';
                    return '$' + body + '$ ' + last;
                }],
                [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß0-9²³/])(?! ?-?\d)/g, (m, d, u, p) => d + ' ' + U[u] + pw(p)],
            ];
        })(),
        // the steppers' aria labels: "Zähler kleiner" → "إنقاص البسط", "erster Nenner größer" → "زيادة المقام الأول"
        [/^(erster |zweiter )?(Zähler|Nenner)( [12])? (kleiner|größer)$/, (m, o, w, k, d) => (d === 'kleiner' ? 'إنقاص ' : 'زيادة ') +
            (w === 'Zähler' ? 'البسط' : 'المقام') + (o ? (o === 'erster ' ? ' الأول' : ' الثاني') : '') + (k || '')],
        // bruchbild6: the picture's name and the sentence for zero parts
        [/Bild des Bruches (\d+) durch (\d+)/g, (m, z, n) => 'شكل الكسر ' + z + '/' + n],
        [/Null Teile von (\d+) sind nichts: \$0\$\./g, (m, n) => 'صفر من ' + n + ' أجزاء لا شيء: $0$.'],
        // bruchbild6, the percent: the TeX "\,\%" stays (notation.md)
        // mengen6: the question and the end
        [/Zahl (\d+) von (\d+): Wohin gehört <b>(\$[^$]*\$)<\/b>\?/g, (m, i, n, x) => 'العدد ' + i + ' من ' + n + ': إلى أين ينتمي <b>' + x + '</b>؟'],
        [/Alle Zahlen sind einsortiert, (\d+) von (\d+) gleich beim ersten Versuch richtig/g, (m, k, n) => 'وُضعت كل الأعداد في أماكنها، ' + k + ' من ' + n + ' صحيحة من المحاولة الأولى'],
        [/Alle Zahlen sind einsortiert/g, 'وُضعت كل الأعداد في أماكنها'],
        // bruchop6: the steps of the sums, the green cells of the product, the division "… مرة", ÷ between two fractions
        [/Erst gleichnamig machen, dann die Zähler (addieren|subtrahieren)\. Der Nenner bleibt\./g,
            (m, v) => 'وحّد المقامات أولًا، ثم ' + (v === 'addieren' ? 'اجمع' : 'اطرح') + ' البسطين. المقام يبقى كما هو.'],
        [/<span class="g-phi">[^<]*<\/span>: \$(\d+)\$ von \$(\d+)\$ Kästchen\. Das ist \$([^$]*)\$ von \$([^$]*)\$\./g, (m, k, n, a, b) =>
            '<span class="g-phi">الأخضر</span>: $' + k + '$ من $' + n + '$ خانة. وهذا $' + a + '$ من $' + b + '$.'],
        [/\$([^$]*)\$ passt \$([^$]*)\$-mal in \$([^$]*)\$\./g, (m, a, k, b) => 'يحتوي $' + b + '$ على $' + a + '$ عدد $' + k + '$ من المرات.'],
        [/(\\tfrac\{\d+\}\{\d+\}) : (\\tfrac\{\d+\}\{\d+\})/g, '$1 \\div $2'],
        // proportional6: the head of the quotient column, ÷ as in the text (y ÷ x)
        [/<th>\$y : x\$<\/th>/g, '<th>$y \\div x$</th>'],
        // vorrang6, probieren6: ÷ in the sums of the widgets
        [/3\{,\}6 : 0\{,\}4/g, '3{,}6 \\div 0{,}4'], [/36 : 4 = 9/g, '36 \\div 4 = 9'], [/\$12 : /g, '$12 \\div '],
        // probieren6: the inequalities and the count of the values tried
        [/Gesucht sind alle Zahlen, für die die linke Seite (kleiner|größer) als (\$[^$]*\$) ist\./g, (m, r, x) =>
            'المطلوب كل الأعداد التي يكون عندها الطرف الأيسر ' + (r === 'kleiner' ? 'أصغر' : 'أكبر') + ' من ' + x + '.'],
        [/Geprüft: (\d+) von (\d+) Werten\. /g, (m, k, n) => 'تم فحص ' + k + ' من ' + n + (+n >= 3 && +n <= 10 ? ' قيم. ' : ' قيمة. ')],
        // pfeile6: the type and the reasons ("من «لينا» يخرج 2 سهمان"), Lena in Arabic letters
        [/Die Zuordnung ist (mehrdeutig|eindeutig, aber nicht eineindeutig|eineindeutig)\. /g, (m, k) => 'التقابل ' +
            ({ 'mehrdeutig': 'متعدّد القيم', 'eindeutig, aber nicht eineindeutig': 'وحيد القيمة، لكنه ليس واحدًا لواحد', 'eineindeutig': 'واحد لواحد' })[k] + '. '],
        ...(() => {
            const arrows = n => +n === 2 ? 'سهمان' : +n >= 3 && +n <= 10 ? n + ' أسهم' : n + ' سهمًا';
            const name = x => ({ 'Lena': 'لينا' }[x] || x);
            return [
                [/Von „([^“]+)“ gehen (\d+) Pfeile aus\./g, (m, x, n) => 'من «' + name(x) + '» ' + (+n === 2 ? 'يخرج' : 'تخرج') + ' ' + arrows(n) + '.'],
                [/Bei „([^“]+)“ kommen aber (\d+) Pfeile an, rückwärts ist die Zuordnung also nicht eindeutig\./g, (m, x, n) => 'لكن إلى «' + name(x) + '» ' +
                    (+n === 2 ? 'يصل' : 'تصل') + ' ' + arrows(n) + '، فالتقابل في الاتجاه المعاكس ليس وحيد القيمة.'],
            ];
        })(),
        // darstellung6: the candle (also after the gy5 unit rule), "المختار: الساعة 12 ← درجة الحرارة 14." (a Latin pair t 2 → h 15 keeps →)
        [/Eine Kerze ist 20 (?:cm|سم) hoch\. Jede Stunde brennt sie 2,5 (?:cm|سم) herunter\./g, 'ارتفاع شمعة 20 سم. وفي كل ساعة يحترق منها 2,5 سم.'],
        [/Gewählt: Uhrzeit (\S+) → Temperatur /g, 'Gewählt: الساعة $1 ← درجة الحرارة '],
        // dreisatz6: the amounts with their unit and the Arabic counting forms ("4 مضخات", "12 أرنبًا", "1 يوم", "120 يومًا"), ÷ and × in the steps
        ...(() => {
            const N = { 'Pumpen': ['مضخة', 'مضخات', 'مضخة'], 'Hefte': ['دفتر', 'دفاتر', 'دفترًا'], 'Kaninchen': ['أرنب', 'أرانب', 'أرنبًا'],
                'Tage': ['يوم', 'أيام', 'يومًا'], 'h': ['ساعة', 'ساعات', 'ساعة'] };
            const count = (n, u) => {
                if (!N[u]) return ({ 'kg': 'كغ', '€': 'يورو' })[u];
                const k = +n.replace(/\./g, '').replace(',', '.'), r = k % 100;
                return N[u][k >= 3 && k <= 10 ? 1 : r >= 11 || (k > 100 && r === 0) ? 2 : 0];
            };
            return [[/>([\d.,]+) (Pumpen|Hefte|Kaninchen|Tage|kg|h|€)</g, (m, n, u) => '>' + n + ' ' + count(n, u) + '<']];
        })(),
        [/(<span class="g6-ds-op">↓ )([:·]) /g, (m, a, o) => a + (o === '·' ? '× ' : '÷ ')],
        // konstruktion6: the sentence with the two lengths (also after the unit rule), "… هو $…$ من قبل", the picture's aria label
        [/Die beiden kürzeren Seiten sind zusammen ([\d,]+) (?:cm|سم) lang, die längste ([\d,]+) (?:cm|سم)\. /g, 'مجموع طولي الضلعين الأقصرين $1 سم، وطول الضلع الأطول $2 سم. '],
        [/\$\\alpha \+ \\beta\$ ist schon \$([^$]*)\$\./g, (m, x) => 'المجموع $\\alpha + \\beta$ يساوي من قبل $' + x + '$.'],
        [/^Konstruktion aus (sss|sws|wsw|SsW|www)$/, (m, k) => 'الإنشاء بالحالة ' + ({ sss: 'ض ض ض', sws: 'ض ز ض', wsw: 'ز ض ز', SsW: 'ض ض ز', www: 'ز ز ز' })[k]],
        // seitenwinkel6: the largest angle lies opposite the longest side
        [/Der <span class="g-lam">längsten Seite \$([abc])\$<\/span> liegt der <span class="g-lam">größte Winkel \$(\\[a-z]+)\$<\/span> gegenüber, der <span class="g-cy">kürzesten \$([abc])\$<\/span> der kleinste\. /g,
            (m, s1, w, s2) => 'تقابل <span class="g-lam">الضلعَ الأطول $' + s1 + '$</span> <span class="g-lam">الزاويةُ الكبرى $' + w + '$</span>، وتقابل <span class="g-cy">الضلعَ الأقصر $' + s2 + '$</span> الزاويةُ الصغرى. '],
        // prisma6: the names in the two pictures' labels ("Netz des Quaders" – the genitive s is part of the source)
        ...(() => {
            const P = { 'Dreiecksprisma': 'منشور ثلاثي', 'Quader': 'متوازي مستطيلات', 'Trapezprisma': 'منشور قاعدته شبه منحرف', 'Sechseckprisma': 'منشور سداسي' };
            return [
                [/(Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma) im Schrägbild: Grundfläche vorn in wahrer Größe, Tiefe unter 45 Grad und halb so lang/g, (m, k) =>
                    P[k] + ' بالرسم المائل: القاعدة في الأمام بقياسها الحقيقي، والعمق بزاوية 45 درجة وبنصف الطول'],
                [/Netz des (Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma)s: zwei Grundflächen und der Mantel aus Rechtecken/g, (m, k) =>
                    'شبكة ' + P[k] + ': قاعدتان وسطح جانبي من مستطيلات'],
            ];
        })(),
        // zufall6: heads and tails «الصورة» / «الكتابة» (ar-3; the coin only: Kopf is no word, Zahl may already be a word of
        // another module), the die «حجر النرد», the trials
        [/>Kopf<([\s\S]*?)>(?:Zahl|\u0003\d+\u0004)</g, '>الصورة<$1>الكتابة<'],
        [/(data-v="muenze">)(?:Münze|\u0003\d+\u0004)(<\/button><button type="button" data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(<\/button>)/g, '$1قطعة نقدية$2حجر النرد$3'],
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(<\/button>)/g, '$1حجر النرد$2'],
        [/>(\d+) Versuche</g, (m, n) => '>' + n + ' ' + (+n >= 3 && +n <= 10 ? 'تجارب' : 'تجربة') + '<'],
        // kreisdiagramm6: the percent in the picture and in the table as 24٪ (U+066A, no space, notation.md), the two table heads
        [/(<text class="g-val"[^>]*>)(\d+(?:,\d+)?) %(?=<\/text>)/g, '$1$2٪'], [/(<td>)(\d+(?:,\d+)?) %(?=<\/td>)/g, '$1$2٪'],
        [/<th>Anzahl<\/th>/g, '<th>العدد</th>'], [/<th>Prozent<\/th>/g, '<th>النسبة المئوية</th>'],
        // vierecke6: the node "شبه منحرف / متساوي الساقين" in two lines, and "Jedes <b>Quadrat</b> ist auch ein Rechteck, eine Raute, …"
        // → "كل <b>مربع</b> هو أيضًا مستطيل ومعيّن و… وشكل رباعي."
        [/>gleichschenkliges(<\/text><text class="g6-nodetxt"[^>]*>)(?:Trapez|\u0003\d+\u0004)(?=<\/text>)/g, '>شبه منحرف$1متساوي الساقين'],
        [/Jede[s]? <b>([^<]+)<\/b> ist auch ([^<]+)\./g, (m, s, list) => {
            const N = { 'Quadrat': 'مربع', 'Rechteck': 'مستطيل', 'Raute': 'معيّن', 'Parallelogramm': 'متوازي أضلاع', 'gleichschenklige Trapez': 'شبه منحرف متساوي الساقين',
                'gleichschenkliges Trapez': 'شبه منحرف متساوي الساقين', 'Drachenviereck': 'شكل طائرة ورقية', 'Trapez': 'شبه منحرف', 'Viereck': 'شكل رباعي' };
            const items = list.split(', ').map(x => x.replace(/^eine? /, '')).map(x => N[x] || x);
            return 'كل <b>' + (N[s] || s) + '</b> هو أيضًا ' + items.join(' و') + '.';
        }],
        // sieb6: the message after a step (the prime, the first multiple, how many, the list), the count line and the end
        [/Die \$(\d+)\$ ist nicht gestrichen, also eine Primzahl\. Gestrichen werden ihre Vielfachen ab \$(\d+) \\cdot (\d+) = (\d+)\$: (\d+) Zahlen \(([^)]*)\)\.( Kleinere Vielfache wie \$(\d+)\$ waren schon weg\.)?/g,
            (m, p, a, b, c, n, list, more, w) => 'العدد $' + p + '$ غير مشطوب، إذن هو عدد أولي. نشطب مضاعفاته بدءًا من $' + a + ' \\cdot ' + b + ' = ' + c + '$: ' +
                n + ' ' + (+n >= 3 && +n <= 10 ? 'أعداد' : 'عددًا') + ' (' + list.replace(/, /g, '، ') + ').' + (more ? ' والمضاعفات الأصغر مثل $' + w + '$ شُطبت من قبل.' : '')],
        [/Schon \$([^$]*)\$ ist größer als 100\. Alles, was noch übrig ist, ist eine Primzahl\. <b>Fertig: 25 Primzahlen bis 100\.<\/b>/g,
            (m, x) => 'حتى $' + x + '$ أكبر من 100. كل ما بقي عدد أولي. <b>انتهى: 25 عددًا أوليًا حتى 100.</b>'],
        [/Gefunden: (\d+) Primzahlen\. Gestrichen: /g, 'عدد الأعداد الأولية الموجودة: $1. المشطوب: '],
        // sieb6: the Arabic comma between the coloured labels ("مضاعفات 2، مضاعفات 3، …"; the labels are already words here)
        [/(\u0003\d+\u0004<\/span>), (?=<span)/g, '$1، '],
        // primfaktor6: the name of the tree, the pair of numbers with a semicolon (ق.م.أ(12; 18) = 6, notation.md)
        [/Faktorbaum von (\d+)/g, 'شجرة عوامل العدد $1'],
        [/(<span class="g-(?:lam|cy)">[^<]*<\/span>\$\()(\d+), (\d+)\)/g, '$1$2;\\ $3)'],
        // linien6: the line under the buttons, "· نقطة التقاطع $U$: مركز الدائرة المارة بالرؤوس" (U, I, H, S stay as the picture draws them)
        [/ · Schnittpunkt \$([UIHS])\$: (Umkreismittelpunkt|Inkreismittelpunkt|Höhenschnittpunkt|Schwerpunkt)/g, (m, p, w) => ' · نقطة التقاطع $' + p + '$: ' +
            ({ 'Umkreismittelpunkt': 'مركز الدائرة المارة بالرؤوس', 'Inkreismittelpunkt': 'مركز الدائرة الداخلية', 'Höhenschnittpunkt': 'نقطة تقاطع الارتفاعات',
                'Schwerpunkt': 'مركز الثقل' })[w]],
        // (end ar-4)

        // book ar-7 mathe8-ar:
        // (end ar-7)
    ]
});
