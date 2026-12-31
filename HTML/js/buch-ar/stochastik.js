/* js/buch-ar/stochastik.js — Arabic for the widgets of js/buch-stochastik.js.
 * Loaded by the Arabic editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/stochastik.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('stochastik', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // terms (mustalahat ar-8): Zufallsversuch = تجربة عشوائية, Ereignis = حدث, Gegenereignis = الحدث المتمّم, Würfel = حجر النرد;
        // Urne = صندوق, Kugel = كرة, Zurücklegen = الإرجاع, Pfadregel = قاعدة المسار, Baumdiagramm = المخطط الشجري
        'Baumdiagramm': 'المخطط الشجري', 'Baumdiagramm: zwei Kugeln ohne Zurücklegen': 'المخطط الشجري: كرتان دون إرجاع',
        // baum
        'Rot': 'أحمر', 'Blau': 'أزرق', 'eine rote Kugel weniger': 'كرة حمراء أقل', 'eine rote Kugel mehr': 'كرة حمراء أكثر',
        'eine blaue Kugel weniger': 'كرة زرقاء أقل', 'eine blaue Kugel mehr': 'كرة زرقاء أكثر', 'Anzahl der Züge': 'عدد السحبات',
        '2 Züge': 'سحبتان', '3 Züge': '3 سحبات', 'Ziehen': 'السحب', 'ohne Zurücklegen': 'دون إرجاع', 'mit Zurücklegen': 'مع الإرجاع',
        'Urne:': 'الصندوق:', 'Ereignis wählen:': 'اختر حدثًا:', 'Ereignis': 'الحدث', 'beide Rot': 'كلتاهما حمراء', 'alle Rot': 'كلها حمراء',
        'genau einmal Rot': 'أحمر مرة واحدة بالضبط', 'mindestens einmal Rot': 'أحمر مرة واحدة على الأقل', 'keinmal Rot': 'ولا مرة أحمر',
        'beide gleich': 'كلتاهما من اللون نفسه', 'alle gleich': 'كلها من اللون نفسه', 'leeren': 'مسح', 'Baumdiagramm der Urne': 'المخطط الشجري للصندوق',
        'unmöglich': 'مستحيل',
        // simulation
        'Münze': 'قطعة نقدية', 'Zwei Würfel': 'حجرا نرد', 'Urne': 'صندوق', 'De Méré': 'دي ميري', 'Wappen': 'صورة', 'Sechs': 'ستة',
        'Augensumme 7': 'مجموع النقاط 7', 'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'كلتاهما حمراء (3 حمراء، 2 زرقاء، دون إرجاع)',
        'mindestens eine Sechs in vier Würfen': 'ستة واحدة على الأقل في أربع رميات', 'Zufallsversuch': 'التجربة العشوائية', 'Durchführen:': 'نفّذ:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'التكرار النسبي بحسب عدد المحاولات',
        'VERSUCHE n': 'المحاولات n', 'TREFFER': 'مرات وقوع الحدث', 'REL. HÄUFIGKEIT': 'التكرار النسبي', 'WAHRSCHEINLICHKEIT': 'الاحتمال',
        'Noch kein Versuch – starte mit +1 oder +10.': 'لا توجد محاولة بعد – ابدأ بـ\u2066+1\u2069 أو \u2066+10\u2069.',
        // ziegen (Tür = باب, Auto = سيارة, Ziege = عنزة)
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            'خلف أحد الأبواب سيارة، وخلف كلٍّ من البابين الآخرين عنزة. اختر بابًا.',
        'Neues Spiel': 'لعبة جديدة', '1000 Spiele vom Rechner spielen lassen': 'دع الحاسوب يلعب 1000 مرة', 'Strategie': 'الاستراتيجية',
        'Spiele': 'الألعاب', 'Autos': 'السيارات', 'Gewinnquote': 'نسبة الفوز', 'du: bleiben': 'أنت: البقاء', 'du: wechseln': 'أنت: التبديل',
        'Rechner: bleiben': 'الحاسوب: البقاء', 'Rechner: wechseln': 'الحاسوب: التبديل',
        // venn (unvereinbar = متنافيان, Vorlage = نموذج, Verknüpfung = العملية)
        'Vorlage': 'نموذج', 'gerade · Vielfaches von 3': 'زوجي · مضاعف للعدد 3', 'Primzahl · größer als 6': 'عدد أولي · أكبر من 6', 'unvereinbar': 'متنافيان',
        '$A$ bearbeiten': 'تعديل $A$', '$B$ bearbeiten': 'تعديل $B$', 'Ereignis bearbeiten': 'تعديل الحدث', 'Verknüpfung:': 'العملية:',
        'Verknüpfung': 'العملية', 'Mengendiagramm der Ereignisse A und B': 'مخطط المجموعات للحدثين A وB',
        'Die Zahlen, die in beiden Ereignissen liegen.': 'الأعداد التي تنتمي إلى الحدثين كليهما.',
        // urne
        'Kugeln $n$': 'الكرات $n$', 'Ziehungen $k$': 'السحبات $k$', 'mit Reihenfolge': 'مع الترتيب', 'ohne Reihenfolge': 'دون ترتيب', 'Reihenfolge': 'الترتيب',
        'Zurücklegen': 'الإرجاع', 'Einmal ziehen': 'اسحب مرة واحدة', 'URNE': 'الصندوق',
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // unabhaengig, vierfeld-trainer (lb4-1): stochastisch unabhängig = مستقلّان (الاستقلال الاحتمالي), unvereinbar = متنافيان (ar-8),
        // Vierfeldertafel = جدول رباعي
        'Unabhängig machen': 'اجعلهما مستقلّين', 'Unvereinbar machen': 'اجعلهما متنافيين',
        'Anzahlen': 'الأعداد', 'Wahrscheinlichkeiten': 'الاحتمالات', 'Neue Tafel': 'جدول جديد', 'Darstellung': 'التمثيل',
        'A und B': 'A وB', 'A und nicht B': 'A وليس B', 'nicht A und B': 'ليس A وB', 'nicht A und nicht B': 'ليس A وليس B',
        'A gesamt': 'مجموع A', 'nicht A gesamt': 'مجموع ليس A', 'B gesamt': 'مجموع B', 'nicht B gesamt': 'مجموع ليس B', 'gesamt': 'المجموع',
        // histo-hero (start pages): Histogramm = مدرّج تكراري, Binomialverteilung = توزيع ذي الحدين
        'Histogramm einer Wahrscheinlichkeitsverteilung': 'مدرّج تكراري لتوزيع احتمالي', 'Histogramm einer Binomialverteilung': 'مدرّج تكراري لتوزيع ذي الحدين',
        // bernoulli-baum, binomial, pascal (lb4-2): Bernoulli-Kette = سلسلة برنولي, Treffer = نجاح (the tree letters T / N stay, named in
        // the chapter text), Trefferwahrscheinlichkeit = احتمال النجاح, Pascalsches Dreieck = مثلث باسكال, \binom stays
        'Stufen $n$:': 'المراحل $n$:', 'Anzahl der Stufen': 'عدد المراحل', 'Trefferwahrscheinlichkeit $p$': 'احتمال النجاح $p$',
        'Genau $k$ Treffer:': 'عدد النجاحات بالضبط $k$:', 'Anzahl der Treffer': 'عدد النجاحات', 'Baumdiagramm einer Bernoulli-Kette': 'المخطط الشجري لسلسلة برنولي',
        'Anzahl der Versuche $n$': 'عدد المحاولات $n$', 'Was wird berechnet?': 'ماذا يُحسب؟',
        'Histogramm der Binomialverteilung': 'المدرّج التكراري لتوزيع ذي الحدين', '$n$ (Zeile)': '$n$ (الصف)', '$k$ (Stelle)': '$k$ (الموضع)',
        // zufallsgroesse (lb4-2, GY 10 lb2-2): Zufallsgröße = المتغيّر العشوائي (ar-8), Erwartungswert = القيمة المتوقعة, Varianz = التباين,
        // Standardabweichung = الانحراف المعياري; Einsatz = الرهان, Auszahlung = المبلغ المدفوع, Gewinn = الربح; the words of spiele.js (not loaded here)
        'Augenzahl': 'عدد النقاط', 'Drei Münzen': 'ثلاث قطع نقدية', 'Anzahl Wappen': 'عدد مرات الصورة', 'Augensumme': 'مجموع النقاط',
        'Augensumme zweier Würfel': 'مجموع نقاط حجرَي نرد', 'Glücksrad': 'عجلة الحظ', 'Gewinn = Auszahlung − Einsatz': 'الربح = المبلغ المدفوع − الرهان',
        'Gewinn bei 1 € Einsatz': 'الربح برهان قدره 1 يورو', 'Zufallsgröße': 'المتغيّر العشوائي', 'Einsatz': 'الرهان',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'التوزيع الاحتمالي على شكل مخطط أعمدة', 'Spielen:': 'العب:',
        'SPIELE n': 'الألعاب n', 'MITTELWERT': 'المتوسط', 'ERWARTUNGSWERT': 'القيمة المتوقعة', 'LETZTE': 'الأخيرة',
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // schnelltest (FOS 11 lb2-2, GY 11 LK, BGY 11): krank / gesund = مريض / سليم (as ar-15), Sensitivität / Spezifität =
        // الحساسية / النوعية, positiv / negativ getestet = نتيجة الاختبار إيجابية / سلبية; Anteil = النسبة
        'Anteil der Erkrankten': 'نسبة المرضى', 'Test erkennt Kranke (Sensitivität)': 'الاختبار يكشف المرضى (الحساسية)',
        'Test erkennt Gesunde (Spezifität)': 'الاختبار يكشف الأصحّاء (النوعية)', 'Anzahlen (von 10 000)': 'الأعداد (من 10\u00a0000)',
        'positiv $T^+$': 'إيجابي $T^+$', 'negativ $T^-$': 'سلبي $T^-$', 'krank $K$': 'مريض $K$', 'gesund $\\overline{K}$': 'سليم $\\overline{K}$',
        'krank': 'مريض', 'gesund': 'سليم', 'Baumdiagramm: krank oder gesund, dann Testergebnis': 'المخطط الشجري: مريض أو سليم، ثم نتيجة الاختبار',
        // stichprobe, signifikanztest (GY 12): Stichprobe = العيّنة, Stichprobenumfang = حجم العيّنة, Grundgesamtheit = المجتمع الإحصائي,
        // Nullhypothese = فرضية العدم, Signifikanzniveau = مستوى الدلالة, Ablehnungsbereich = منطقة الرفض, Fehler 1. / 2. Art =
        // الخطأ من النوع الأول / الثاني, links- / rechts- / zweiseitig = من اليسار / من اليمين / ثنائي الطرف (ar-14)
        'Anteil in der Grundgesamtheit $p$': 'النسبة في المجتمع الإحصائي $p$', 'Stichprobenumfang $n$': 'حجم العيّنة $n$',
        'Stichproben ziehen:': 'اسحب عيّنات:', 'Verteilung der relativen Häufigkeiten vieler Stichproben': 'توزيع التكرارات النسبية لعيّنات كثيرة',
        'Noch keine Stichprobe gezogen.': 'لم تُسحب أي عيّنة بعد.',
        'Nullhypothese $p_0$': 'فرضية العدم $p_0$', 'Test:': 'الاختبار:', 'linksseitig': 'من اليسار', 'rechtsseitig': 'من اليمين', 'zweiseitig': 'ثنائي الطرف',
        'Art des Tests': 'نوع الاختبار', 'Signifikanzniveau $\\alpha$:': 'مستوى الدلالة $\\alpha$:', 'Signifikanzniveau': 'مستوى الدلالة',
        'Beobachtete Trefferzahl $k$': 'عدد النجاحات المرصود $k$', 'Fehler 2. Art zeigen: wahres $p$ =': 'أظهِر الخطأ من النوع الثاني، القيمة الحقيقية $p$ =',
        'Binomialverteilung unter der Nullhypothese mit Ablehnungsbereich': 'توزيع ذي الحدين بافتراض فرضية العدم مع منطقة الرفض',
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // baum
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'انقر على نهايات المسارات (يمين الشجرة) أو اختر حدثًا في الأعلى. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'ويحسب لك الكتاب قواعد المسار.'],
        ['1. Pfadregel', 'قاعدة المسار الأولى'], [' (multiplizieren entlang des Pfades):', ' (الضرب على طول المسار):'],
        ['2. Pfadregel', 'قاعدة المسار الثانية'], [' (Pfade addieren):', ' (جمع المسارات):'],
        // simulation
        ['Ereignis: <b>', 'الحدث: <b>'], ['Zuletzt: ', 'آخر النتائج: '],
        // ziegen
        ['Gewonnen – das Auto! ', 'ربحت – السيارة! '], ['Leider eine Ziege. ', 'للأسف عنزة. '], ['Du hast gewechselt.', 'لقد بدّلت.'],
        ['Du bist geblieben.', 'لقد بقيت على اختيارك.'],
        // venn
        ['Ein Glücksrad hat 12 gleich große Felder: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Wähle eine Vorlage oder stell $A$ und $B$ selbst zusammen: Ereignis wählen, dann Zahlen antippen.',
            'لعجلة حظ 12 خانة متساوية: $\\Omega = \\{1; 2; \\ldots; 12\\}$. اختر نموذجًا أو كوّن $A$ و$B$ بنفسك: اختر الحدث، ثم انقر على الأعداد.'],
        ['$A$ oder $B$ (oder beide)', '$A$ أو $B$ (أو كلاهما)'], ['$A$ und $B$', '$A$ و$B$'], ['weder $A$ noch $B$', 'لا $A$ ولا $B$'],
        ['nicht $A$ und nicht $B$', 'ليس $A$ وليس $B$'], ['nicht $A$ oder nicht $B$', 'ليس $A$ أو ليس $B$'], ['nicht beide', 'ليس كلاهما'], ['nicht $A$', 'ليس $A$'],
        ['Additionssatz: $', 'قاعدة الجمع: $'],
        [' · $A$ und $B$ sind <b>unvereinbar</b> ($A \\cap B = \\emptyset$), es wird nichts doppelt gezählt.', ' · $A$ و$B$ <b>متنافيان</b> ($A \\cap B = \\emptyset$)، فلا يُعَدّ شيء مرتين.'],
        ['Gegenereignis: $', 'الحدث المتمّم: $'],
        ['$: Die Ereignisse sind <b>unvereinbar</b>, sie können nicht zusammen eintreten.', '$: الحدثان <b>متنافيان</b>، لا يمكن أن يقعا معًا.'],
        ['Regel von de Morgan: $', 'قاعدة دي مورغان: $'], ['$. Wähle die andere Seite und vergleiche: Es ist dieselbe Menge.', '$. اختر الطرف الآخر وقارن: إنها المجموعة نفسها.'],
        // urne
        ['Variation mit Wiederholung', 'ترتيبة مع التكرار'], ['Variation ohne Wiederholung', 'ترتيبة دون تكرار'], ['Permutation (alle Kugeln, mit Reihenfolge)', 'تبديلة (كل الكرات، مع الترتيب)'],
        ['Kombination ohne Wiederholung', 'توفيقة دون تكرار'], ['Kombination mit Wiederholung', 'توفيقة مع التكرار'], [' · Beispiel: ', ' · مثال: '],
        ['Anzahl der Möglichkeiten: ', 'عدد الإمكانات: '], ['Gezogen: <b>', 'المسحوب: <b>'],
        ['Ergebnisse als Tupel $(\\ldots)$: Die Reihenfolge zählt.', 'النواتج على شكل أزواج مرتّبة $(\\ldots)$: الترتيب مهم.'],
        ['Ergebnisse als Mengen $\\{\\ldots\\}$: Die Reihenfolge zählt nicht.', 'النواتج على شكل مجموعات $\\{\\ldots\\}$: الترتيب غير مهم.'],
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // unabhaengig (lb4-1): the aria label of the square (an SVG attribute: a phrase)
        ['Einheitsquadrat: Anteil von A in B und in nicht B', 'مربع الوحدة: نسبة A في B وفي ليس B'], ['$ und $P(A \\cap B) = ', '$ و$P(A \\cap B) = '],
        ['<b>Unabhängig:</b> Ob $B$ eintritt oder nicht, der Anteil von $A$ bleibt gleich. Im Quadrat liegt die Grenze in beiden Spalten auf gleicher Höhe.',
            '<b>مستقلّان:</b> سواء وقع $B$ أم لم يقع، تبقى نسبة $A$ كما هي. وفي المربع يقع الحدّ في العمودين على الارتفاع نفسه.'],
        ['<b>Unvereinbar</b> ($A \\cap B = \\emptyset$) und damit <b>abhängig</b>: Wenn $B$ eintritt, kann $A$ nicht mehr eintreten.',
            '<b>متنافيان</b> ($A \\cap B = \\emptyset$)، ولذلك <b>مرتبطان</b>: إذا وقع $B$ لم يعد ممكنًا أن يقع $A$.'],
        ['<b>Abhängig:</b> $B$ verändert die Wahrscheinlichkeit von $A$ nach oben.', '<b>مرتبطان:</b> وقوع $B$ يرفع احتمال $A$.'],
        ['<b>Abhängig:</b> $B$ verändert die Wahrscheinlichkeit von $A$ nach unten.', '<b>مرتبطان:</b> وقوع $B$ يخفض احتمال $A$.'],
        // vierfeld-trainer (lb4-1)
        [' alles richtig', ' كله صحيح'],
        // bernoulli-baum (lb4-2, GY 10 lb2-1)
        ['Formel von Bernoulli: $P(X = ', 'صيغة برنولي: $P(X = '],
        // binomial (lb4-2)
        ['$X$ ist binomialverteilt mit $n = ', 'المتغيّر $X$ يتبع توزيع ذي الحدين مع $n = '], ['$ und $p = ', '$ و$p = '],
        ['Erwartungswert $\\mu = n \\cdot p = ', 'القيمة المتوقعة $\\mu = n \\cdot p = '],
        ['$ · Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$، الانحراف المعياري $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        // pascal (lb4-2): the aria label of the SVG (a phrase)
        ['Pascalsches Dreieck bis zur Zeile ', 'مثلث باسكال حتى الصف '], ['Summenregel (grün umrandet): $', 'قاعدة الجمع (بإطار أخضر): $'],
        ['Symmetrie (gestrichelt): $', 'التماثل (بخط متقطّع): $'], ['Die Mitte der Zeile: $', 'منتصف الصف: $'], ['$ ist hier sein eigenes Spiegelbild.', '$ هنا صورة نفسه في المرآة.'],
        // zufallsgroesse (lb4-2, GY 10 lb2-2): the help line "$X$ = …" with the games' rules (an Arabic word first: «ليكن $X$ …»), the result lines
        ['$X$ = Augenzahl.', 'ليكن $X$ عدد النقاط.'], ['$X$ = Anzahl Wappen.', 'ليكن $X$ عدد مرات الصورة.'], ['$X$ = Augensumme zweier Würfel.', 'ليكن $X$ مجموع نقاط حجرَي نرد.'],
        ['$X$ = Gewinn = Auszahlung − Einsatz.', 'ليكن $X$ الربح = المبلغ المدفوع − الرهان.'], ['$X$ = Gewinn bei 1 € Einsatz.', 'ليكن $X$ الربح برهان قدره 1 يورو.'],
        [' Auszahlungen 0 €, 1 €, 2 €, 10 € mit den Wahrscheinlichkeiten $\\tfrac12$, $\\tfrac14$, $\\tfrac18$, $\\tfrac18$.',
            ' المبالغ المدفوعة 0 و1 و2 و10 يورو باحتمالات $\\tfrac12$ و$\\tfrac14$ و$\\tfrac18$ و$\\tfrac18$.'],
        [' Du setzt 1 € auf eine Zahl, dann werden drei Würfel geworfen. Für jeden Würfel mit deiner Zahl bekommst du 1 € Gewinn, sonst ist der Einsatz weg.',
            ' تراهن بـ 1 يورو على عدد، ثم تُرمى ثلاثة أحجار نرد. عن كل حجر يُظهر عددك تربح 1 يورو، وإلا ضاع الرهان.'],
        ['Erwartungswert: $', 'القيمة المتوقعة: $'], ['Varianz: $V(X) = \\sum', 'التباين: $V(X) = \\sum'],
        ['$ · Standardabweichung: $\\sigma = \\sqrt{V(X)} \\approx ', '$، الانحراف المعياري: $\\sigma = \\sqrt{V(X)} \\approx '],
        ['Das Spiel ist <b>fair</b>.', 'اللعبة <b>عادلة</b>.'],
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // schnelltest: the result lines (the counts by the rule below, the share as a phrase)
        ['Anteil der Kranken unter den positiv Getesteten: ', 'نسبة المرضى بين من كانت نتيجة اختبارهم إيجابية: '],
        // stichprobe: the means of the samples, the theory line («،» after a formula: a "·" after a digit reads like ٠)
        ['Mittelwert der $h$: $', 'متوسط قيم $h$: $'], ['$ · Standardabweichung der $h$: $', '$، الانحراف المعياري لقيم $h$: $'], ['Theorie: $', 'نظريًا: $'],
        ['$. Viermal so großes $n$ halbiert die Streuung.', '$. حجم عيّنة $n$ أكبر بأربع مرات يجعل التشتّت نصف ما كان.'],
        // signifikanztest: hypotheses, the rejection region, the decision, the error of the second kind
        ['$ gegen $H_1\\colon ', '$ مقابل $H_1\\colon '], ['Ablehnungsbereich (rot): $', 'منطقة الرفض (بالأحمر): $'],
        ['$ · tatsächliche Irrtumswahrscheinlichkeit $', '$، احتمال الخطأ الفعلي $'], ['Beobachtet $k = ', 'القيمة المرصودة $k = '],
        ['<b>$H_0$ wird abgelehnt.</b> Das Ergebnis ist signifikant.', '<b>تُرفض $H_0$.</b> النتيجة دالّة إحصائيًا.'],
        ['<b>$H_0$ wird nicht abgelehnt.</b> Das beweist aber nicht, dass $H_0$ stimmt.', '<b>لا تُرفض $H_0$.</b> لكن هذا لا يثبت أن $H_0$ صحيحة.'],
        ['Ist in Wahrheit $p = ', 'إذا كانت في الحقيقة $p = '], ['$ (violett), wird $H_0$ mit $\\beta \\approx ', '$ (بالبنفسجي)، فإن $H_0$ تُبقى خطأً باحتمال $\\beta \\approx '],
        ['$ fälschlich beibehalten (Fehler 2. Art).', '$ (خطأ من النوع الثاني).'],
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        [/^Würfel$/, 'حجر النرد'], [/>Würfel</g, '>حجر النرد<'],
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // ziegen: the doors with their numbers (the sentences first, then the bare "Tür 1")
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            'يعرف مقدّم البرنامج أين السيارة، فيفتح الباب $1: عنزة. هل تبقى على اختيارك أم تبدّل؟'],
        [/Bei Tür (\d) bleiben/g, 'البقاء عند الباب $1'], [/Zu Tür (\d) wechseln/g, 'التبديل إلى الباب $1'],
        [/\bTür (\d)\b/g, 'الباب $1'], [/\bTÜR (\d)\b/g, 'الباب $1'],
        // urne: the steppers' aria labels and the examples
        [/^([nk]) kleiner$/, '$1 أصغر'], [/^([nk]) größer$/, '$1 أكبر'],
        [/ein Zahlenschloss mit (\d+) Rädern zu je (\d+) Ziffern/g, 'قفل أرقام: عدد العجلات $1، وعدد الأرقام في كل عجلة $2'],
        [/(\d+) Personen stellen sich in eine Reihe/g, 'يصطفّ أشخاص عددهم $1 في صف واحد'],
        [/ein Siegerpodest: (\d+) von (\d+) Startern auf die Plätze 1 bis (\d+)/g, 'منصة التتويج: من بين متسابقين عددهم $2 يصعد $1 إلى المراكز من 1 إلى $3'],
        [/Lotto: (\d+) aus (\d+) Zahlen, die Reihenfolge der Ziehung zählt nicht/g, 'اليانصيب: $1 من $2، وترتيب السحب غير مهم'],
        [/(\d+) Kugeln Eis aus (\d+) Sorten, eine Sorte darf mehrfach vorkommen/g, 'كرات بوظة عددها $1 من أنواع عددها $2، ويجوز أن يتكرّر النوع'],
        [/(\d{1,3}(?:\.\d{3})*) Möglichkeiten sind zu viele zum Auflisten\. Genau dafür gibt es die Formel\./g,
            (m, n) => n.replace(/\./g, '\u00a0') + ' إمكانية أكثر من أن تُكتَب في قائمة. ولهذا بالضبط توجد القاعدة.'],
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // unabhaengig (lb4-1): "$P_B(A) ≈ 0,6$ · $P_{\overline{B}}(A) ≈ 0,2$ · $P(A) = 0,4$" (a "·" after a number reads like the Arabic zero)
        [/\$ · \$P_\{\\overline\{B\}\}\(A\)|\$ · \$P\(A\) = /g, m => '$، ' + m.slice(4)],
        // vierfeld-trainer (lb4-1): "3 von 5 richtig" → "3 من 5 صحيحة"
        [/ (\d+) von (\d+) richtig$/, ' $1 من $2 صحيحة'],
        // bernoulli-baum (lb4-2, GY 10 lb2-1): "Pfade mit genau 2 Treffern: $\binom{4}{2} = 6$ · jeder hat die Wahrscheinlichkeit $…"
        [/Pfade mit genau (\d+) Treffern: (\$[^$]*\$) · jeder hat die Wahrscheinlichkeit \$/g, 'المسارات التي فيها عدد النجاحات $1 بالضبط: $2، واحتمال كل منها $'],
        // pascal (lb4-2): "So viele Möglichkeiten gibt es, $2$ aus $5$ auszuwählen." and the symmetry sentence
        [/: So viele Möglichkeiten gibt es, \$(\d+)\$ aus \$(\d+)\$ auszuwählen\./g, (m, k, n) => ': هذا هو عدد طرق اختيار $' + k + '$ من $' + n + '$.'],
        [/\$, denn \$(\d+)\$ auswählen heißt \$(\d+)\$ weglassen\./g, (m, k, r) => '$، لأن اختيار $' + k + '$ يعني ترك $' + r + '$.'],
        // zufallsgroesse (lb4-2): "Auf lange Sicht verlierst du im Mittel 0,25 € pro Spiel."
        [/ · Auf lange Sicht <b>(verlierst|gewinnst)<\/b> du im Mittel (\$[^$]*\$) € pro Spiel\./g, (m, w, x) => '، وعلى المدى البعيد <b>' +
            (w === 'verlierst' ? 'تخسر' : 'تربح') + '</b> في المتوسط ' + x + ' يورو في كل لعبة.'],
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // schnelltest: "Positiv getestet werden <b>690</b> von 10 000 Personen – aber nur <b>190</b> davon sind wirklich krank."
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10 000 Personen – aber nur <b>([^<]*)<\/b> davon sind wirklich krank\./g,
            'نتيجة الاختبار إيجابية عند <b>$1</b> من 10\u00a0000 شخص – لكن <b>$2</b> منهم فقط مرضى فعلًا.'],
        // stichprobe: "250 Stichproben vom Umfang 50 · letzte: $h = 0,32$ (gold)" (no counted noun after a changing number)
        [/([\d\u202f\u00a0]+) Stichproben? vom Umfang (\d+) · letzte: (\$[^$]*\$) \(gold\)/g, 'عدد العيّنات: $1، حجم كل منها $2، الأخيرة: $3 (بالذهبي)'],
        // signifikanztest: "$H_1\colon p > 0{,}5$ · $n = 50$" - a "·" after a digit reads like ٠, so the Arabic comma
        [/\$ · \$n = /g, '$$، $$n = '],
        // signifikanztest: the Arabic comma between the two formulas "$n = 50$, $\alpha = 5\,\%$" (only after $n = …$)
        [/(\$n = \d+\$), (\$\\alpha = )/g, '$1، $2'],
        // signifikanztest: the rejection region "\{32, \ldots, 50\}" with semicolons (a comma between Arabic-Indic digits reads as a decimal comma)
        [/\\\{(\d+), \\ldots, (\d+)\\\}/g, (m, a, b) => '\\{' + a + '; \\ldots; ' + b + '\\}'],
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
