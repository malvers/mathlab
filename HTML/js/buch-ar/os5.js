/* js/buch-ar/os5.js — Arabic for the widgets of js/buch-os5.js.
 * Loaded by the Arabic editions right after js/buch-os5.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/os5.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('os5', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // the helpers of the module (outside every widget; check.mjs os5/*) - the ar0 block was empty, so they are here
        // PLACE (schriftlichos5): the places (المنازل) as the bold step heads "<b>العشرات:</b>" (a rule below)
        'Tausendstel': 'الأجزاء من ألف', 'Hundertstel': 'الأجزاء من مئة', 'Zehntel': 'الأجزاء من عشرة', 'Einer': 'الآحاد',
        'Zehnmillionen': 'عشرات الملايين', 'Hundertmillionen': 'مئات الملايين', 'Milliarden': 'المليارات',
        // buildAdd … buildDiv, vorrangSteps: the errors
        'Die zweite Zahl ist größer als die erste. In den natürlichen Zahlen geht diese Subtraktion nicht.':
            'العدد الثاني أكبر من الأول. هذا الطرح غير ممكن في الأعداد الطبيعية.',
        'Der zweite Faktor muss hier eine natürliche Zahl sein. Tausche die Faktoren, wenn nötig.':
            'يجب أن يكون العامل الثاني هنا عددًا طبيعيًا. بدّل العاملين إذا لزم الأمر.',
        'Bitte höchstens sieben Ziffern im ersten und drei im zweiten Faktor.': 'من فضلك: سبعة أرقام على الأكثر في العامل الأول، وثلاثة في العامل الثاني.',
        'Hier teilst du durch eine einstellige Zahl von 1 bis 9.': 'هنا تقسم على عدد من رقم واحد، من 1 إلى 9.',
        'Bitte höchstens acht Ziffern.': 'من فضلك: ثمانية أرقام على الأكثر.',
        'Durch 0 kann man nicht teilen.': 'لا يمكن القسمة على 0.', 'Ergebnis': 'النتيجة',
        'Zehner': 'العشرات', 'Hunderter': 'المئات', 'Tausender': 'الآلاف', 'Zehntausender': 'عشرات الآلاف', 'Hunderttausender': 'مئات الآلاف',
        'Millionen': 'الملايين',
        // stepper (bruchteilos5, halbesos5): البسط، المقام، الكل (the whole)
        'Zähler': 'البسط', 'Nenner': 'المقام', 'Ganzes': 'الكل',
        // MOTIF (bandos5): the three motifs
        'Fahne': 'العلم', 'Schlüssel': 'المفتاح', 'Blume': 'الزهرة',
        // titelbildos5 (the cover of OS 5)
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            'صورة الغلاف: مكعب في رسم منظوري وشبكته، ودائرة فيها ثلثان ملوّنان، وفراشة منعكسة، وأعداد بابلية بالخط المسماري، ومستقيم أعداد',
        // zahlenstrahlos5: مستقيم الأعداد، التدريج (the step from mark to mark)، العدد السابق / العدد التالي
        'Erkunden': 'استكشاف', 'Ablesen': 'القراءة', 'Modus': 'الوضع', 'Einteilung': 'التدريج',
        'Welche Zahl ist markiert?': 'ما العدد المحدَّد؟', 'Zahl': 'العدد', 'Neue Aufgabe': 'تمرين جديد',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            'عُدّ العلامات بدءًا من العدد الذي على اليسار. كم طول الخطوة من علامة إلى العلامة التالية؟',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            'اسحب النقطة على مستقيم الأعداد. كلما اتجهت إلى اليمين كبر العدد.',
        // schriftlichos5: الجمع، الطرح (الإكمال / الاستلاف)، الضرب، القسمة عموديًا
        'Addieren': 'الجمع', 'Subtrahieren': 'الطرح', 'Multiplizieren': 'الضرب', 'Dividieren': 'القسمة', 'Rechenart': 'العملية',
        'Ergänzen': 'الإكمال', 'Entbündeln': 'الاستلاف', 'Verfahren': 'الطريقة', 'erste Zahl': 'العدد الأول', 'zweite Zahl': 'العدد الثاني',
        'Nächster Schritt': 'الخطوة التالية', 'Alles zeigen': 'إظهار الكل', 'Von vorn': 'من البداية',
        'Bitte zwei Zahlen eingeben, zum Beispiel 4738 und 1296.': 'من فضلك أدخل عددين، مثلًا 4738 و1296.',
        'Bitte höchstens drei Stellen nach dem Komma.': 'من فضلك: ثلاث منازل على الأكثر بعد الفاصلة.',
        'Bitte Zahlen mit höchstens neun Stellen vor dem Komma.': 'من فضلك: أعداد فيها تسع منازل على الأكثر قبل الفاصلة.',
        // vorrangos5: العبارة العددية (Term)، أولوية العمليات
        'Eigener Term': 'عبارة من اختيارك', 'Alle Schritte': 'كل الخطوات',
        'Erlaubt sind natürliche Zahlen, + − · : und Klammern. Für · darfst du auch * tippen, für : auch /.':
            'المسموح: الأعداد الطبيعية و+ − × ÷ والأقواس. بدل × يمكنك أن تكتب * أيضًا، وبدل ÷ يمكنك أن تكتب / أيضًا.',
        'Das ist kein vollständiger Term. Prüfe Zahlen, Rechenzeichen und Klammern.': 'هذه ليست عبارة كاملة. افحص الأعداد وإشارات العمليات والأقواس.',
        'Unterstrichen ist, was als Nächstes gerechnet wird.': 'ما تحته خط هو ما يُحسب في الخطوة التالية.',
        // zehnerpotenzos5: قوى العدد 10، الأس، فصل الأصفار; the screen of a calculator
        'Zehnerpotenzen': 'قوى العدد 10', 'Nullen abtrennen': 'فصل الأصفار', 'Ansicht': 'المنظر', 'Hochzahl': 'الأس',
        'Bitte eine natürliche Zahl mit höchstens 15 Stellen eingeben, zum Beispiel 4 700 000.':
            'من فضلك أدخل عددًا طبيعيًا من 15 منزلة على الأكثر، مثلًا 4\u00a0700\u00a0000.',
        'Die Zahl hat keine Endnull. Hier kann man keine Zehnerpotenz abtrennen.': 'لا ينتهي هذا العدد بصفر. لا يمكن هنا فصل أي قوة للعدد 10.',
        'Vor dem Malpunkt steht keine Endnull mehr: Das ist die kürzeste Schreibweise.': 'لم يعد قبل إشارة الضرب صفر في النهاية: هذه أقصر طريقة للكتابة.',
        'So zeigt ein Taschenrechner mit 10 Stellen die Zahl:': 'هكذا تعرض آلة حاسبة من 10 منازل هذا العدد:',
        'Anzeige des Taschenrechners': 'شاشة الآلة الحاسبة', 'Die Zahl passt in die Anzeige.': 'العدد يتّسع في الشاشة.',
        // quadratos5: التربيع، استخراج الجذر، البلاطات
        'Quadrieren': 'التربيع', 'Wurzel ziehen': 'استخراج الجذر', 'Richtung': 'الاتجاه', 'Seitenlänge n': 'طول الضلع n',
        'Anzahl Plättchen': 'عدد البلاطات', 'Bitte eine Zahl von 1 bis 440 eingeben.': 'من فضلك أدخل عددًا من 1 إلى 440.',
        '1 Reihe mit 1 Plättchen ergibt ein Quadrat aus 1 Plättchen.': 'صف واحد فيه بلاطة واحدة يكوّن مربعًا من بلاطة واحدة.',
        // probierenos5: التعويض، حل المعادلة، حلول المتباينة
        'Aufgabe': 'التمرين', 'Einsetzen': 'التعويض', 'Alle Zahlen prüfen': 'افحص كل الأعداد',
        'Zahlenstrahl mit den eingesetzten Zahlen': 'مستقيم الأعداد مع الأعداد المعوَّضة', 'stimmt!': 'صحيح!',
        'Nimm eine größere Zahl.': 'خذ عددًا أكبر.', 'Nimm eine kleinere Zahl.': 'خذ عددًا أصغر.',
        'erfüllt die Ungleichung.': 'يحقّق المتباينة.', 'erfüllt sie nicht.': 'لا يحقّقها.',
        // teilbarkeitos5: قواعد قابلية القسمة، مجموع الأرقام، القواسم، عدد أولي / غير أولي
        'Zufallszahl': 'عدد عشوائي', 'Bitte eine natürliche Zahl von 1 bis 999 999 999 eingeben.': 'من فضلك أدخل عددًا طبيعيًا من 1 إلى 999\u00a0999\u00a0999.',
        'Die 1 hat nur einen Teiler. Sie ist keine Primzahl.': 'للعدد 1 قاسم واحد فقط. إنه ليس عددًا أوليًا.',
        // bruchteilos5: جزء من الكل، المجموعات
        'Das Ganze lässt sich nur in gleich große Gruppen teilen, wenn es ein Vielfaches des Nenners ist. Darum springt es in Schritten.':
            'لا يمكن تقسيم الكل إلى مجموعات متساوية إلا إذا كان مضاعفًا للمقام. لذلك يقفز بخطوات.',
        'Alle Gruppen: Das ist das Ganze.': 'كل المجموعات: هذا هو الكل.', 'Genau die Hälfte.': 'النصف بالضبط.',
        // halbesos5: مقارنة الكسور من دون حساب
        'Zwei Bruchstreifen untereinander, mit der Marke für ein Halbes': 'شريطا كسرين أحدهما تحت الآخر، مع علامة النصف',
        'Die gefärbten Längen sind genau gleich: zwei Namen für dieselbe Zahl.': 'الطولان الملوّنان متساويان تمامًا: اسمان للعدد نفسه.',
        'Hier hilft das Bild: Der längere gefärbte Streifen gehört zum größeren Bruch. Genau nachrechnen kannst du das in Klasse 6, wenn du Brüche erweiterst.':
            'هنا تساعدك الصورة: الشريط الملوّن الأطول يعود إلى الكسر الأكبر. وستستطيع أن تحسب ذلك بدقة في الصف 6، عندما تتعلّم توسيع الكسور.',
        // rundenos5: تقريب الكسور العشرية لأقرب عدد كلي، جزء من عشرة، جزء من مئة (عدسة مكبّرة)
        'auf Ganze': 'لأقرب عدد كلي', 'auf Zehntel': 'لأقرب جزء من عشرة', 'auf Hundertstel': 'لأقرب جزء من مئة', 'Runden': 'التقريب', 'Neue Zahl': 'عدد جديد',
        'Der Zahlenstrahl zeigt nur den Ausschnitt zwischen den beiden möglichen Ergebnissen, wie unter einer Lupe. Zieh den Punkt.':
            'يعرض مستقيم الأعداد الجزء الواقع بين النتيجتين الممكنتين فقط، كأنه تحت عدسة مكبّرة. اسحب النقطة.',
        // wuerfelnetzos5: شبكة المكعب، الأوجه، حجر النرد (Spielwürfel)
        'Zufälliges Netz': 'شبكة عشوائية', 'Alles löschen': 'امسح الكل',
        'Tippe Quadrate an, um sie hinzuzufügen oder wegzunehmen. Sechs zusammenhängende Quadrate werden sofort geprüft.':
            'انقر على المربعات لتضيفها أو تزيلها. ستة مربعات متصلة تُفحص فورًا.',
        'Ein Würfel hat 6 Flächen, also besteht jedes Würfelnetz aus 6 Quadraten.': 'للمكعب 6 أوجه، لذلك تتكوّن كل شبكة مكعب من 6 مربعات.',
        'Die Quadrate hängen nicht alle zusammen.': 'المربعات ليست كلها متصلة.',
        'Jedes Quadrat muss mit einer ganzen Kante an ein anderes stoßen.': 'يجب أن يلتصق كل مربع بمربع آخر بضلع كامل.',
        'Beim Falten würden die rot markierten Quadrate aufeinanderliegen, und eine Fläche des Würfels bliebe offen.':
            'عند الطي ستقع المربعات المعلَّمة بالأحمر بعضها فوق بعض، ويبقى وجه من أوجه المكعب مفتوحًا.',
        'Die Zahlen zeigen, wie ein Spielwürfel beschriftet wäre: Gegenüberliegende Flächen haben dieselbe Farbe und ergeben zusammen 7.':
            'تبيّن الأعداد كيف يُرقَّم حجر النرد: الوجهان المتقابلان لهما اللون نفسه، ومجموعهما 7.',
        // bandos5: الزخرفة الشريطية، الانسحاب، الانعكاس في محاور; الأشكال المتطابقة
        'Motiv': 'الوحدة الزخرفية', 'Bewegung': 'الحركة', 'Verschieben': 'الانسحاب', 'Spiegeln, senkrechte Achsen': 'الانعكاس، محاور رأسية',
        'Spiegeln, waagerechte Achse': 'الانعكاس، محور أفقي', 'Verschiebungspfeil': 'سهم الانسحاب',
        'Alle Motive sind deckungsgleich: gleiche Form, gleiche Größe.': 'كل الوحدات الزخرفية متطابقة: الشكل نفسه والحجم نفسه.',
        // zahlzeichenos5: عصا الحزوز وجدول الإشارات، الخط المسماري البابلي
        'Kerbholz und Strichliste': 'عصا الحزوز وجدول الإشارات', 'Babylonische Keilschrift': 'الخط المسماري البابلي', 'Zahlzeichen': 'رمز العدد',
        'Auf 0': 'إلى 0', 'eins weniger': 'واحد أقل', 'eins mehr': 'واحد أكثر',
        'Auf dem Kerbholz ist jede fünfte Kerbe länger. So muss man nicht jede einzelne Kerbe zählen, sondern nur die Bündel.':
            'على عصا الحزوز كل حزّ خامس أطول. وهكذا لا نحتاج إلى عدّ كل حزّ وحده، بل الحزم فقط.',
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // the helpers of the module: askRow, the feedback after «تحقّق» ("richtig" is the shared phrase of js/buch-ar.js)
        [' noch nicht', ' ليس بعد'],
        // buildAdd … buildDiv: the first step (الحساب العمودي: الحمل، «اكتب 4 واحفظ 1 في ذهنك»، الاستلاف = Entbündeln،
        // الإكمال = Ergänzen، نواتج الضرب الجزئية)، التقدير التقريبي والتحقق
        [' (Übertrag)', ' (الحمل)'], [' (gemerkt)', ' (المحفوظ)'], ['Überschlag: ', 'التقدير التقريبي: '], ['Probe: ', 'التحقق: '],
        ['Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer', 'اكتب العددين أحدهما تحت الآخر منزلةً تحت منزلة: الآحاد تحت الآحاد'],
        [', Komma unter Komma. Fehlende Stellen hinter dem Komma füllst du mit Nullen auf', '، والفاصلة تحت الفاصلة. والمنازل الناقصة بعد الفاصلة تملؤها بأصفار'],
        ['. Gerechnet wird von rechts nach links.', '. نحسب من اليمين إلى اليسار.'],
        ['Schreibe die Zahlen stellengerecht untereinander', 'اكتب العددين أحدهما تحت الآخر منزلةً تحت منزلة'], [', Komma unter Komma', '، والفاصلة تحت الفاصلة'],
        ['. Gerechnet wird von rechts nach links', '. نحسب من اليمين إلى اليسار'],
        [', beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.', '؛ وعند الاستلاف تحوّل 1 من المنزلة التالية إلى 10.'],
        [', beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?', '؛ وعند الإكمال تسأل: كم ينقص من العدد السفلي حتى العدد العلوي؟'],
        ['Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal',
            'اكتب التمرين في سطر واحد (على الطريقة الألمانية). اضرب العامل الأول في كل رقم من أرقام العامل الثاني على التوالي'],
        [', zuerst ohne auf das Komma zu achten.', '، أولًا من دون الانتباه إلى الفاصلة.'],
        // vorrangSteps: the rule of every step (أولوية العمليات)
        ['Klammer zuerst', 'القوس أولًا'], [', darin ', '، وداخله '], ['Punkt vor Strich', 'الضرب والقسمة قبل الجمع والطرح'], ['von links nach rechts', 'من اليسار إلى اليمين'],
        ['die letzte Rechnung', 'العملية الأخيرة'],
        // zahlenstrahlos5
        ['Richtig: ', 'صحيح: '],
        // zehnerpotenzos5
        ['Alle Schreibweisen: ', 'كل طرق الكتابة: '], ['Die Zahl ist zu lang. Der Rechner zeigt ', 'العدد طويل جدًا. تعرض الآلة الحاسبة '],
        // quadratos5
        ['Umgekehrt: ', 'وبالعكس: '], ['$, denn $', '$، لأن $'], ['$ ist zu klein, $', '$ صغير جدًا، و$'], ['$ ist zu groß. ', '$ كبير جدًا. '],
        // probierenos5
        ['Einsetzen: ', 'التعويض: '], [' ist zu klein.', ' صغير جدًا.'], [' ist zu groß.', ' كبير جدًا.'],
        ['. Mit der Umkehraufgabe geht es direkt: ', '. وبالعملية العكسية تصل إليه مباشرة: '], ['Alle Lösungen: ', 'كل الحلول: '],
        [', … und jede größere Zahl.', '، … وكل عدد أكبر.'], ['Bisher gefundene Lösungen: ', 'الحلول التي وجدتها حتى الآن: '],
        ['Noch keine Lösung gefunden.', 'لم تجد حلًّا بعد.'], [' Eine Ungleichung hat oft viele Lösungen.', ' للمتباينة غالبًا حلول كثيرة.'],
        // teilbarkeitos5
        ['Quersumme ', 'مجموع الأرقام '], ['Durch 2 und durch 3 teilbar.', 'يقبل القسمة على 2 وعلى 3.'],
        ['Durch 2, aber nicht durch 3 teilbar.', 'يقبل القسمة على 2، ولكن ليس على 3.'], ['Durch 3, aber nicht durch 2 teilbar.', 'يقبل القسمة على 3، ولكن ليس على 2.'],
        ['Weder durch 2 noch durch 3 teilbar.', 'لا يقبل القسمة على 2 ولا على 3.'], ['<b>Alle Teiler</b> (', '<b>كل القواسم</b> ('],
        // rundenos5 (the same pieces as zahlenstrahl5 in gy5.js)
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'إذا كان 5 أو 6 أو 7 أو 8 أو 9، <b>نقرّب إلى الأعلى</b>.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'إذا كان 0 أو 1 أو 2 أو 3 أو 4، <b>نقرّب إلى الأدنى</b>.'],
        // wuerfelnetzos5
        ['<b>Kein Würfelnetz.</b>', '<b>ليست شبكة مكعب.</b>'], ['<b>Ein Würfelnetz!</b>', '<b>إنها شبكة مكعب!</b>'],
        // bandos5
        ['<b>Verschiebung:</b> Jedes Motiv entsteht aus dem vorigen durch dieselbe Verschiebung nach rechts, um eine Kästchenbreite. Alle Motive zeigen in dieselbe Richtung.',
            '<b>الانسحاب:</b> تنشأ كل وحدة زخرفية من الوحدة التي قبلها بالانسحاب نفسه إلى اليمين، بمقدار عرض مربع واحد من الشبكة. كل الوحدات تتّجه في الاتجاه نفسه.'],
        ['<b>Spiegelung an senkrechten Achsen:</b> Jedes Motiv ist das Spiegelbild seines Nachbarn. Die grünen Linien sind die Spiegelachsen. Jedes zweite Motiv ist umgeklappt.',
            '<b>الانعكاس في محاور رأسية:</b> كل وحدة زخرفية هي صورة جارتها في المرآة. الخطوط الخضراء هي محاور الانعكاس. وكل وحدة ثانية مقلوبة.'],
        ['<b>Spiegelung an einer waagerechten Achse:</b> Die untere Reihe ist das Spiegelbild der oberen. Oben und unten ist vertauscht, links und rechts nicht.',
            '<b>الانعكاس في محور أفقي:</b> الصف السفلي هو صورة الصف العلوي في المرآة. الأعلى والأسفل متبادلان، أما اليسار واليمين فلا.'],
        // zahlzeichenos5
        ['Ein senkrechter Keil zählt 1, ein Winkelhaken 10. Jede Stelle nach links ist 60-mal so viel wert.',
            'المسمار الرأسي يساوي 1، والمسمار الزاوي يساوي 10. وكل منزلة إلى اليسار قيمتها 60 ضعفًا.'],
        [' Eine leere Stelle hatte lange kein eigenes Zeichen: Man sah nur eine Lücke.', ' ولم يكن للمنزلة الفارغة رمز خاص بها مدة طويلة: كانت تُرى فجوة فقط.'],
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // division: ÷ for a division between numbers (as the Arabic books write it); a scale or ratio "1 : n" stays
        [/(\d[\d\u202f]*(?:,\d+)?|\)) : (?=[\d(])/g, (m, a) => a === '1' ? m : a + ' ÷ '],
        // probierenos5: "x : 6 = 9" → "x ÷ 6 = 9" (a letter before the sign), and the plain-text labels "7 · x = 84" → "7 × x = 84"
        // (× next to a digit, as the TeX \cdot of js/buch.js)
        [/(^|[\s$(>])([a-z]) : (?=\d)/g, '$1$2 ÷ '], [/(\d) · (?=[a-z]\b)/g, '$1 × '],
        // the written division (buildDiv): the cell after the dividend's digits starts with the sign, ": 7 = 142" → "÷ 7 = 142"
        [/(<td class="os5-r">): (?=\d)/g, '$1÷ '],
        // buildAdd … buildDiv (schriftlichos5): the bold place before every step, the steps, "(الباقي 2)" for the remainder
        ...(() => {
            const NOM = { Tausendstel: 'الأجزاء من ألف', Hundertstel: 'الأجزاء من مئة', Zehntel: 'الأجزاء من عشرة', Einer: 'الآحاد', Zehner: 'العشرات',
                Hunderter: 'المئات', Tausender: 'الآلاف', Zehntausender: 'عشرات الألوف', Hunderttausender: 'مئات الألوف', Millionen: 'الملايين',
                Zehnmillionen: 'عشرات الملايين', Hundertmillionen: 'مئات الملايين', Milliarden: 'المليارات' };
            // "1 عشرة ← 10 آحاد": the place after 1 (singular) and after 10 (plural)
            const ONE = { Einer: 'وحدة', Zehner: 'عشرة', Hunderter: 'مئة', Tausender: 'ألف', Zehntausender: 'عشرة آلاف',
                Hunderttausender: 'مئة ألف', Million: 'مليون', Zehnmillionen: 'عشرة ملايين', Hundertmillionen: 'مئة مليون',
                Milliarden: 'مليار', Zehntel: 'جزء من عشرة', Hundertstel: 'جزء من مئة' };
            const TEN = { Einer: 'آحاد', Zehner: 'عشرات', Hunderter: 'مئات', Tausender: 'آلاف', Zehntausender: 'عشرات آلاف',
                Hunderttausender: 'مئات آلاف', Millionen: 'ملايين', Zehnmillionen: 'عشرات ملايين', Hundertmillionen: 'مئات ملايين',
                Zehntel: 'أجزاء من عشرة', Hundertstel: 'أجزاء من مئة', Tausendstel: 'أجزاء من ألف' };
            const alt = o => Object.keys(o).sort((a, b) => b.length - a.length).join('|');
            // "منزلة واحدة، منزلتان، 3 منازل، 12 منزلة"
            const places = n => +n === 1 ? 'منزلة واحدة' : +n === 2 ? 'منزلتين' : +n <= 10 ? n + ' منازل' : n + ' منزلة';
            return [
                // U+200F first: the bold place is an isolate (unicode-bidi: plaintext on b), the calculation after it as well,
                // so without a strong letter outside them the line would run left to right ("الآلاف: 4 − 1 = 3" on the left)
                [new RegExp('<b>(' + alt(NOM) + '):</b>', 'g'), (m, p) => '\u200f<b>' + NOM[p] + ':</b>'],
                [new RegExp('(\\d+) ist kleiner als (\\d+)\\. Entbündle: (.*?)\\. (?=\\d)', 'g'), (m, x, y, ch) => x + ' أصغر من ' + y + '. استلف: ' +
                    ch.replace(new RegExp('1 (' + alt(ONE) + ') → 10 (' + alt(TEN) + ')', 'g'), (z, a, b) => '1 ' + ONE[a] + ' ← 10 ' + TEN[b])
                        .replace(/, dann /g, '، ثم ') + '. '],
                [/\. Schreibe (\d+) und übertrage (\d+) in die nächste Spalte\./g, '. اكتب $1 واحمل $2 إلى العمود التالي.'],
                [/Der letzte Übertrag (\d+) kommt vorn ins Ergebnis\./g, 'الحمل الأخير $1 يُكتب في أول النتيجة، على اليسار.'],
                [/(:<\/b> )?Von (\d+) bis (\d+) sind (\d+)\./g, (m, c, x, y, r) => (c || '') + 'من ' + x + ' إلى ' + y + ' الفرق ' + r + '.'],
                [/\. Übertrag 1 in die nächste Spalte\./g, '. احمل 1 إلى العمود التالي.'],
                [/ Eine Null ganz vorn schreibt man nicht\./g, ' لا نكتب صفرًا في أول العدد.'],
                [/\. Schreibe (\d+), merke (\d+)\./g, '. اكتب $1، واحفظ $2 في ذهنك.'],
                [/\. Das ist die letzte Ziffer: Schreibe (\d+) ganz hin\./g, '. هذا آخر رقم: اكتب $1 كاملًا.'],
                [/\. Die letzte Ziffer steht genau unter der (\d) des zweiten Faktors\./g, '. يقع الرقم الأخير تمامًا تحت الرقم $1 من العامل الثاني.'],
                [/Addiere die Teilprodukte stellengerecht, so wie sie stehen\. Das ergibt ([^<]+)\./g,
                    'اجمع نواتج الضرب الجزئية منزلةً منزلةً كما هي مكتوبة. الناتج $1.'],
                [/Der erste Faktor hat (\d+) Stellen? nach dem Komma, also auch das Ergebnis: ([^<]+)\./g, (m, n, r) => 'في العامل الأول ' + places(n) +
                    ' بعد الفاصلة، وكذلك في النتيجة: ' + r + '.'],
                [/\. Schreibe (\d+)\./g, '. اكتب $1.'],
                [/<p>Teile von links nach rechts\. Frage bei jeder Stelle: Wie oft passt die (\d) hinein\?/g,
                    '<p>اقسم من اليسار إلى اليمين. واسأل عند كل منزلة: كم مرة يدخل $1 فيها؟'],
                [/ Hinten hängst du Nullen an, das ändert den Wert nicht\./g, ' وتضيف أصفارًا في النهاية، وهذا لا يغيّر القيمة.'],
                [/Hole die (\d) herunter: (\d+)\. /g, 'أنزل الرقم $1: $2. '],
                [/In die (\d) passt die (\d) nicht, nimm die ersten (\d+) Ziffern: (\d+)\. /g, (m, a, b, n, c) => b + ' لا يدخل في ' + a +
                    '، فخذ ' + (+n === 2 ? 'الرقمين الأولين' : 'أول ' + n + ' أرقام') + ': ' + c + '. '],
                [/, denn (\d+) [·×] (\d) = (\d+)\. /g, '، لأن $1 × $2 = $3. '],
                [/Es bleibt (\d+)\./g, 'الباقي $1.'], [/Es bleibt nichts übrig\./g, 'لا يبقى شيء.'],
                [/ Hier kommt das Komma: Setze es auch im Ergebnis\./g, ' هنا تأتي الفاصلة: ضعها في النتيجة أيضًا.'],
                // an isolate (RLI … PDI): the Arabic word must not turn the left-to-right row of the written division around
                [/(<td class="os5-r">)([^<]*?) Rest (\d+)/g, '$1\u200e$2 \u2067(الباقي $3)\u2069'],
                [/ Rest (\d+)/g, ' \u2067(الباقي $1)\u2069'],
                [/Die Division geht nicht auf\. Nach (\d+) Stellen hinter dem Komma wird abgebrochen\./g, (m, n) =>
                    'القسمة لا تنتهي. نتوقّف بعد ' + places(n) + ' بعد الفاصلة.'],
                // vorrangSteps: the errors
                [/([\d\u202f ]+) − ([\d\u202f ]+) geht in den natürlichen Zahlen nicht\./g, '$1 − $2 غير ممكن في الأعداد الطبيعية.'],
                [/([\d\u202f ]+) [:÷] ([\d\u202f ]+) geht nicht ohne Rest auf\. Wähle andere Zahlen\./g, '$1 ÷ $2 لا تنتهي من دون باقٍ. اختر أعدادًا أخرى.'],
            ];
        })(),
        // stepper: the aria labels of − and + ("Zähler A kleiner" → "تصغير البسط A")
        [/^(Zähler|Nenner|Ganzes)( [AB])? (kleiner|größer)$/, (m, w, ab, d) => (d === 'kleiner' ? 'تصغير ' : 'تكبير ') +
            ({ 'Zähler': 'البسط', 'Nenner': 'المقام', 'Ganzes': 'الكل' })[w] + (ab || '')],
        // NTH (halbesos5): the names of the parts (أثلاث، أرباع، أخماس …) and the denominator they stand for
        ...(() => {
            const NAME = { 'Ganze': 'وحدات كاملة', 'Halbe': 'أنصاف', 'Drittel': 'أثلاث', 'Viertel': 'أرباع', 'Fünftel': 'أخماس', 'Sechstel': 'أسداس',
                'Siebtel': 'أسباع', 'Achtel': 'أثمان', 'Neuntel': 'أتساع', 'Zehntel': 'أعشار', 'Elftel': 'أجزاء من أحد عشر', 'Zwölftel': 'أجزاء من اثني عشر' };
            const DEF = { 'Ganze': 'الوحدات الكاملة', 'Halbe': 'الأنصاف', 'Drittel': 'الأثلاث', 'Viertel': 'الأرباع', 'Fünftel': 'الأخماس', 'Sechstel': 'الأسداس',
                'Siebtel': 'الأسباع', 'Achtel': 'الأثمان', 'Neuntel': 'الأتساع', 'Zehntel': 'الأعشار', 'Elftel': 'الأجزاء من أحد عشر', 'Zwölftel': 'الأجزاء من اثني عشر' };
            const DEN = { 'Ganze': 1, 'Halbe': 2, 'Drittel': 3, 'Viertel': 4, 'Fünftel': 5, 'Sechstel': 6, 'Siebtel': 7, 'Achtel': 8, 'Neuntel': 9, 'Zehntel': 10,
                'Elftel': 11, 'Zwölftel': 12 };
            const N = '(' + Object.keys(NAME).join('|') + ')';
            return [
                [new RegExp('<b>Gleicher Nenner:</b> Beide Male sind es ' + N + ', also gleich große Stücke\\. Es kommt nur darauf an, wie viele: '), (m, x) =>
                    '<b>المقام نفسه:</b> في الحالتين هي ' + NAME[x] + '، أي قطع متساوية الحجم. المهم فقط هو عددها: '],
                [new RegExp('<b>Gleicher Zähler:</b> Beide Male sind es (\\d+) Stücke?\\. ' + N + ' sind größer als ' + N + ': Je größer der Nenner, desto kleiner die Stücke\\.'),
                    (m, k, x, y) => '<b>البسط نفسه:</b> في الحالتين ' + (+k === 1 ? 'قطعة واحدة' : +k === 2 ? 'قطعتان' : k + ' قطع') + '. ' + DEF[x] + ' أكبر من ' + DEF[y] +
                        ': كلما كبر المقام صغرت القطع.'],
                [/<b>Vergleich mit 1:<\/b> /, '<b>المقارنة مع 1:</b> '],
                [/\$ ist (weniger als|mehr als|genau) ein Ganzes/g, (m, c) => '$ ' + ({ 'weniger als': 'أقل من 1', 'mehr als': 'أكبر من 1', 'genau': 'يساوي 1 تمامًا' })[c]],
                [/<b>Vergleich mit einem Halben:<\/b> /, '<b>المقارنة مع النصف:</b> '],
                [/\$ ist (weniger als|mehr als|genau) ein Halbes/g, (m, c) => '$ ' + ({ 'weniger als': 'أقل من النصف', 'mehr als': 'أكبر من النصف', 'genau': 'يساوي النصف تمامًا' })[c]],
                [/, denn (\d+) ist (weniger als|mehr als|genau) die Hälfte von (\d+)\./, (m, a, c, n) => '، لأن ' + a + ' ' +
                    ({ 'weniger als': 'أقل من نصف ' + n, 'mehr als': 'أكبر من نصف ' + n, 'genau': 'يساوي نصف ' + n + ' تمامًا' })[c] + '.'],
                [new RegExp('<b>Was fehlt zum Ganzen\\?</b> Bei A (?:fehlt|fehlen) (\\d+) ' + N + ', bei B (\\d+) ' + N + '\\. ' + N + ' sind kleiner, also fehlt bei ([AB]) weniger\\.'),
                    (m, a, x, b, y, z, w) => '<b>كم ينقص حتى الواحد الكامل؟</b> ينقص في A $\\tfrac{' + a + '}{' + DEN[x] + '}$ وفي B $\\tfrac{' + b + '}{' + DEN[y] + '}$. ' +
                        DEF[z] + ' أصغر، إذن ما ينقص في ' + w + ' أقل.'],
            ];
        })(),
        // zahlenstrahlos5: the step buttons ("Schritt 1 000" → "خطوة 1 000"), the aria label, the sentences
        [/(<button type="button" data-v="\d+">)Schritt ([\d\u202f ]+)(?=<\/button>)/g, '$1خطوة $2'],
        [/^Zahlenstrahl von (.+) bis (.+)$/, 'مستقيم الأعداد من $1 إلى $2'],
        [/Von ([\d\u202f ]+) bis ([\d\u202f ]+) sind es 10 Schritte, einer ist ([\d\u202f ]+) groß\./, 'من $1 إلى $2 عشر خطوات، طول الواحدة منها $3.'],
        [/<p>Links steht ([\d\u202f ]+), rechts ([\d\u202f ]+)\. Dazwischen liegen 10 gleich große Schritte\.<\/p>/,
            '<p>على اليسار $1، وعلى اليمين $2. وبينهما 10 خطوات متساوية.</p>'],
        [/<p>Ein Schritt von Strich zu Strich ist <b>([\d\u202f ]+)<\/b>\. Der Punkt liegt (\d+) Schritte? rechts von ([\d\u202f ]+)\.<\/p>/, (m, s, n, a) =>
            '<p>الخطوة من علامة إلى العلامة التالية <b>' + s + '</b>. تقع النقطة على بعد ' +
            (+n === 1 ? 'خطوة واحدة' : +n === 2 ? 'خطوتين' : n + ' خطوات') + ' يمين ' + a + '.</p>'],
        [/<p class="g5-dim">Vorgänger ([^,<]+), Nachfolger ([^<]+)\.<\/p>/, '<p class="g5-dim">العدد السابق: $1، العدد التالي: $2.</p>'],
        [/<p class="g5-dim">Die Zahl liegt zwischen ([\d\u202f ]+) und ([\d\u202f ]+)\.<\/p>/, '<p class="g5-dim">يقع العدد بين $1 و$2.</p>'],
        // schriftlichos5: the step counter
        [/<p class="g5-dim">Schritt (\d+) von (\d+)<\/p>/g, '<p class="g5-dim">الخطوة $1 من $2</p>'],
        // zehnerpotenzos5: "الأس 6 يعني: 6 عوامل كلها 10، أي 6 أصفار. هذا <b>مليون</b>."; the zeros still to split off
        ...(() => {
            const TEN = { 'eins': 'واحد', 'zehn': 'عشرة', 'hundert': 'مئة', 'tausend': 'ألف', 'zehntausend': 'عشرة آلاف', 'hunderttausend': 'مئة ألف',
                'eine Million': 'مليون', 'zehn Millionen': 'عشرة ملايين', 'hundert Millionen': 'مئة مليون', 'eine Milliarde': 'مليار',
                'zehn Milliarden': 'عشرة مليارات', 'hundert Milliarden': 'مئة مليار', 'eine Billion': 'تريليون (ألف مليار)' };
            // Arabic counting: 1, 2, 3–10 (plural), 11 and more (singular)
            const cnt = (n, one, two, few, many) => +n === 1 ? one : +n === 2 ? two : (+n % 100 >= 3 && +n % 100 <= 10) ? n + ' ' + few : n + ' ' + many;
            return [
                [/Die Hochzahl (\d+) sagt: \d+ Faktor(?:en)? 10, also (eine Null|\d+ Nullen)\. Das ist <b>([^<]+)<\/b>\./, (m, n, z, w) =>
                    'الأس ' + n + ' يعني: ' + (+n === 0 ? 'لا يوجد أي عامل 10، أي لا أصفار' : cnt(n, 'عامل واحد هو 10، أي صفر واحد', 'عاملان كلاهما 10، أي صفران',
                        'عوامل كلها 10، أي ' + n + ' أصفار', 'عاملًا كلها 10، أي ' + n + ' صفرًا')) + '. هذا <b>' + (TEN[w] || w) + '</b>.'],
                [/Du kannst noch (\d+) Nullen? mehr abtrennen\./, (m, n) => 'تستطيع أن تفصل ' + cnt(n, 'صفرًا واحدًا آخر', 'صفرين آخرين', 'أصفار أخرى', 'صفرًا آخر') + '.'],
                [/: Rücke das Komma um (\d+) Stellen nach rechts, dann hast du die Zahl\./, (m, n) => ': انقل الفاصلة ' +
                    cnt(n, 'منزلة واحدة', 'منزلتين', 'منازل', 'منزلة') + ' إلى اليمين، فتحصل على العدد.'],
                // quadratos5: rows and tiles (صفوف، بلاطات), the aria label of the picture
                [/^(\d+) mal \d+ Plättchen(?: und (\d+) weitere)?$/, (m, n, e) => 'مربع من ' + n + ' × ' + n + ' بلاطة' +
                    (e ? '، و' + cnt(e, 'بلاطة أخرى', 'بلاطتان أخريان', 'بلاطات أخرى', 'بلاطة أخرى') : '')],
                [/(\d+) Reihen mit je \d+ Plättchen ergeben ein Quadrat aus (\d+) Plättchen\./, (m, n, v) => cnt(n, 'صف واحد', 'صفان', 'صفوف', 'صفًا') +
                    '، في كل منها ' + cnt(n, 'بلاطة واحدة', 'بلاطتان', 'بلاطات', 'بلاطة') + '، تكوّن مربعًا من ' + cnt(v, 'بلاطة واحدة', 'بلاطتين', 'بلاطات', 'بلاطة') + '.'],
                [/(\d+) ist eine Quadratzahl: Die Plättchen bilden ein Quadrat mit der Seite (\d+)\./, '$1 عدد مربع: البلاطات تكوّن مربعًا طول ضلعه $2.'],
                [/(\d+) ist keine Quadratzahl\./, '$1 ليس عددًا مربعًا.'],
                [/Es bleiben (\d+) Plättchen übrig, zum nächsten Quadrat fehlen (\d+)\./, (m, a, b) => 'تبقى ' +
                    cnt(a, 'بلاطة واحدة', 'بلاطتان', 'بلاطات', 'بلاطة') + '، وينقص ' + cnt(b, 'بلاطة واحدة', 'بلاطتان', 'بلاطات', 'بلاطة') + ' حتى المربع التالي.'],
                [/(\\sqrt\{[^}]*\}\$) liegt zwischen (\d+) und (\d+)\./, '$1 يقع بين $2 و$3.'],
                // probierenos5: the solution of an equation, the number of solutions of an inequality
                [/<p>Lösung: \$/g, () => '<p>الحل: $'],
                [/ \((\d+) Zahlen\)\./, ' (عددها $1).'],
                // teilbarkeitos5: the rule heads and the reasons
                [/<b>durch (\d+)( nicht)?:<\/b>/g, (m, d, no) => '<b>' + (no ? 'لا يقبل القسمة على ' + d : 'يقبل القسمة على ' + d) + ':</b>'],
                [/Die letzte Ziffer (\d) ist (un)?gerade\./, (m, d, un) => 'الرقم الأخير ' + d + (un ? ' فردي.' : ' زوجي.')],
                [/Die letzten zwei Ziffern bilden (\d+), das ist (nicht )?durch 4 teilbar\./, (m, z, no) => 'الرقمان الأخيران يكوّنان ' + z +
                    '، وهو ' + (no ? 'لا يقبل القسمة على 4.' : 'يقبل القسمة على 4.')],
                [/Die letzte Ziffer ist (\d)(\.|, nicht 0 oder 5\.|, nicht 0\.)/g, (m, d, e) => 'الرقم الأخير ' + d +
                    (e === '.' ? '.' : e.indexOf('5') > 0 ? '، وليس 0 أو 5.' : '، وليس 0.')],
                [/ ist (nicht )?durch (\d+) teilbar\./g, (m, no, d) => (no ? ' لا يقبل القسمة على ' + d + '.' : ' يقبل القسمة على ' + d + '.')],
                // the list of all divisors with the Arabic comma
                [/(<b>Alle Teiler<\/b> \(\d+\): )([^<]*)/, (m, a, l) => a + l.replace(/, /g, '، ')],
                [/([\d\u202f ]+) ist eine Primzahl: genau zwei Teiler\./, '$1 عدد أولي: له قاسمان بالضبط.'],
                [/<p class="g5-dim">([\d\u202f ]+) ist keine Primzahl\.<\/p>/, '<p class="g5-dim">$1 ليس عددًا أوليًا.</p>'],
                // bruchteilos5: "$\tfrac23$ من 24 يساوي 16"، قسّم الكل إلى 3 مجموعات متساوية، خذ مجموعتين
                [/^(\d+) von (\d+) Gruppen zu je (\d+) (?:ist|sind) gefärbt$/, 'المجموعات الملوّنة: $1 من $2، في كل مجموعة $3'],
                [/(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+) sind (\d+)\./g, '$1 من $2 يساوي $3.'],
                [/(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+)/g, '$1 من $2'],
                [/1\. Teile das Ganze in (\d+) gleich große Gruppen: /, (m, n) => '1. قسّم الكل إلى ' +
                    cnt(n, 'مجموعة واحدة', 'مجموعتين متساويتين', 'مجموعات متساوية', 'مجموعة متساوية') + ': '],
                [/2\. Nimm (\d+) Gruppen?: /, (m, n) => '2. خذ ' + cnt(n, 'مجموعة واحدة', 'مجموعتين', 'مجموعات', 'مجموعة') + ': '],
                // wuerfelnetzos5 and zahlzeichenos5 below count with cnt too
                ...[
                    [/<p>Wähle 6 Quadrate aus(?:, es fehlen noch (\d+))?\.<\/p>/, (m, k) => '<p>اختر 6 مربعات' + (k ? '؛ ما زال ينقص ' +
                        cnt(k, 'مربع واحد', 'مربعان', 'مربعات', 'مربعًا') : '') + '.</p>'],
                    [/(\d+) Fünferbündel/g, (m, n) => cnt(n, 'حزمة خماسية واحدة', 'حزمتان خماسيتان', 'حزم خماسية', 'حزمة خماسية')],
                    [/ und (\d+) (?:einzelner Strich|einzelne Striche)/g, (m, n) => ' و' + cnt(n, 'خط منفرد واحد', 'خطان منفردان', 'خطوط منفردة', 'خطًا منفردًا')],
                    [/<p>(\d+) (?:einzelner Strich|einzelne Striche)/g, (m, n) => '<p>' + cnt(n, 'خط منفرد واحد', 'خطان منفردان', 'خطوط منفردة', 'خطًا منفردًا')],
                ],
            ];
        })(),
        // rundenos5: التقريب لأقرب جزء من عشرة، رقم الأجزاء من مئة هو الحاسم; the middle mark and the aria label
        [/Gerundet auf (Ganze|Zehntel|Hundertstel)\. Entscheidend ist die Ziffer der (Zehntel|Hundertstel|Tausendstel): /, (m, a, b) => 'التقريب ' +
            ({ 'Ganze': 'لأقرب عدد كلي', 'Zehntel': 'لأقرب جزء من عشرة', 'Hundertstel': 'لأقرب جزء من مئة' })[a] + '. الحاسم هو رقم ' +
            ({ 'Zehntel': 'الأجزاء من عشرة', 'Hundertstel': 'الأجزاء من مئة', 'Tausendstel': 'الأجزاء من ألف' })[b] + ': '],
        [/Die Null am Ende bleibt stehen: Sie zeigt, dass auf (Ganze|Zehntel|Hundertstel) gerundet wurde\./, (m, a) => 'يبقى الصفر في النهاية: فهو يبيّن أن التقريب كان ' +
            ({ 'Ganze': 'لأقرب عدد كلي', 'Zehntel': 'لأقرب جزء من عشرة', 'Hundertstel': 'لأقرب جزء من مئة' })[a] + '.'],
        [/>Mitte ([\d\u202f ,]+)</g, '>المنتصف $1<'],
        [/^Zahlenstrahl zwischen (.+) und (.+)$/, 'مستقيم الأعداد بين $1 و$2'],
        // wuerfelnetzos5: the count of squares, the aria label, the nets found
        [/Das sind (\d+) Quadrate\. Ein Würfel hat nur 6 Flächen\./, 'عدد المربعات $1. للمكعب 6 أوجه فقط.'],
        [/^Gitter mit (\d+) ausgewählten Quadraten$/, 'شبكة فيها $1 من المربعات المختارة'],
        [/Gefunden: (\d+) von 11 verschiedenen Würfelnetzen\./, 'وجدت: $1 من 11 شبكة مكعب مختلفة.'],
        // bandos5: the aria label with the motif
        [/^Bandornament aus dem Motiv (Fahne|Schlüssel|Blume)$/, (m, k) => 'زخرفة شريطية من الوحدة الزخرفية «' + ({ 'Fahne': 'العلم', 'Schlüssel': 'المفتاح', 'Blume': 'الزهرة' })[k] + '»'],
        // zahlzeichenos5: the aria labels (the bundles and single strokes are counted above)
        [/^Kerbholz und Strichliste mit (\d+) Strichen$/, 'عصا الحزوز وجدول الإشارات، عدد الخطوط: $1'],
        [/^Die Zahl (\d+) in babylonischer Keilschrift$/, 'العدد $1 بالخط المسماري البابلي'],
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)
    ]
});
