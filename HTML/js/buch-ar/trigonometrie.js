/* js/buch-ar/trigonometrie.js — Arabic for the widgets of js/buch-trigonometrie.js.
 * Loaded by the Arabic editions right after js/buch-trigonometrie.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/trigonometrie.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('trigonometrie', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // the helpers of the module (outside every widget; check.mjs trigonometrie/*): Geo (the canvas of the triangle widgets),
        // the four measurements of messkurve (MESS) and the cases of dreieckloeser (CASES; ض ضلع، ز زاوية as mustalahat.md ar-3)
        'Geometrische Figur': 'شكل هندسي', 'Dreieck': 'مثلث',
        'Ebbe und Flut': 'المدّ والجزر', 'Riesenrad': 'دولاب الهواء', 'Sonnenflecken': 'البقع الشمسية', 'Jahr': 'السنة', 'Jahre': 'السنوات',
        'Wasserstand in m': 'مستوى الماء بالمتر', 'Höhe in m': 'الارتفاع بالمتر', 'Spannung in mV': 'الجهد بالملّي فولت', 'Fleckenzahl': 'عدد البقع',
        'Wasserstand an einem Pegel an der Nordsee, bezogen auf das mittlere Niveau (vereinfachte Werte).':
            'مستوى الماء عند مقياس على بحر الشمال، بالنسبة إلى المستوى المتوسط (قيم مبسّطة).',
        'Höhe einer Gondel über dem Boden: Das Rad hat 50 m Durchmesser, die Achse liegt 27 m hoch, eine Umdrehung dauert 20 Minuten.':
            'ارتفاع مقصورة فوق الأرض: قطر الدولاب 50 م، ومحوره على ارتفاع 27 م، والدورة الواحدة تستغرق 20 دقيقة.',
        'Ein Elektrokardiogramm zeichnet die elektrische Spannung am Herzen auf (vereinfachte Kurve). Periodisch, aber keine Sinuskurve.':
            'يسجّل تخطيط القلب الكهربائي الجهد الكهربائي في القلب (منحنى مبسّط). إنه دوري، لكنه ليس منحنى جيبيًا.',
        'Monatsmittel der Sonnenflecken als geglättetes Modell mit dem Zyklus von etwa 11 Jahren (vereinfachte Werte, nicht die Messreihe).':
            'المتوسط الشهري للبقع الشمسية في نموذج مُنعَّم بدورة مدتها نحو 11 سنة (قيم مبسّطة، وليست سلسلة القياسات).',
        'SSS': 'ض ض ض', 'SWS': 'ض ز ض', 'WSW': 'ز ض ز', 'SSW': 'ض ض ز',
        'drei Seiten': 'ثلاثة أضلاع', 'zwei Seiten und der eingeschlossene Winkel': 'ضلعان والزاوية المحصورة بينهما',
        'eine Seite und die beiden anliegenden Winkel': 'ضلع والزاويتان المجاورتان له',
        'zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt': 'ضلعان وزاوية تقابل أحدهما',
        'Seite $a$': 'الضلع $a$', 'Seite $b$': 'الضلع $b$', 'Seite $c$': 'الضلع $c$', 'Winkel $\\alpha$': 'الزاوية $\\alpha$', 'Winkel $\\beta$': 'الزاوية $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': 'الزاوية $\\alpha$ (المقابلة للضلع $a$)',
        // pyramidekegel (Seitenhöhe = الارتفاع الجانبي, Seitenkante = الحرف الجانبي, Mantellinie = الراسم, Öffnungswinkel = زاوية الرأس)
        'Quadratische Pyramide': 'هرم مربع القاعدة', 'Kegel': 'المخروط', 'Körper': 'المجسّم', 'Grundkante $a$': 'حرف القاعدة $a$', 'Höhe $h$': 'الارتفاع $h$',
        'Radius $r$': 'نصف القطر $r$', 'Höhe – Seitenhöhe': 'الارتفاع – الارتفاع الجانبي', 'Höhe – Seitenkante': 'الارتفاع – الحرف الجانبي', 'Höhe – Mantellinie': 'الارتفاع – الراسم',
        'Rechtwinkliges Dreieck': 'مثلث قائم الزاوية',
        // (end ar-9)

        // book ar-11 mathe10-ar:
        // sinussatz, kosinussatz (Sinussatz / Kosinussatz = قانون الجيوب / قانون جيوب التمام; Umkreis = الدائرة المحيطة as ar-6, the radius stays r)
        'Höhe $h_c$': 'الارتفاع $h_c$', 'Umkreis': 'الدائرة المحيطة', 'Hilfslinie': 'خط مساعد', 'Dreieck mit verschiebbaren Ecken': 'مثلث برؤوس قابلة للسحب',
        'Dreieck mit Quadraten über den drei Seiten': 'مثلث مع مربعات على أضلاعه الثلاثة',
        // dreieckloeser ('Gegeben' = 'المعطيات' as gy6 / os9); the step tags as text and in capitals (k.toUpperCase())
        'Gegeben': 'المعطيات', 'Das berechnete Dreieck': 'المثلث المحسوب',
        'Kosinussatz': 'قانون جيوب التمام', 'Sinussatz': 'قانون الجيوب', 'Winkelsumme': 'مجموع الزوايا',
        'KOSINUSSATZ': 'قانون جيوب التمام', 'SINUSSATZ': 'قانون الجيوب', 'WINKELSUMME': 'مجموع الزوايا',
        'Kein Dreieck: Jede Seite muss kürzer sein als die beiden anderen zusammen (Dreiecksungleichung).':
            'لا يوجد مثلث: يجب أن يكون كل ضلع أقصر من مجموع الضلعين الآخرين (متباينة المثلث).',
        '$\\sin\\beta > 1$ ist unmöglich: Die Seite $a$ ist zu kurz, sie erreicht die andere Schenkellinie gar nicht. <b>Kein Dreieck.</b>':
            '$\\sin\\beta > 1$ مستحيل: الضلع $a$ قصير جدًا، فلا يصل إلى ضلع الزاوية الآخر أبدًا. <b>لا يوجد مثلث.</b>',
        'Genau <b>ein</b> Dreieck: Der Winkel liegt der <b>längeren</b> (oder gleich langen) Seite gegenüber, dann ist SSW eindeutig.':
            'مثلث <b>واحد</b> بالضبط: الزاوية تقابل الضلع <b>الأطول</b> (أو المساوي له)، وعندئذ يكون للحالة ض ض ز حل واحد.',
        'Genau <b>ein</b> Dreieck: Hier berührt $a$ die Schenkellinie nur, das Dreieck ist rechtwinklig.':
            'مثلث <b>واحد</b> بالضبط: هنا يمسّ $a$ ضلع الزاوية فقط، والمثلث قائم الزاوية.',
        // dreiecksflaeche
        'eingeschlossener Winkel $\\gamma$': 'الزاوية المحصورة $\\gamma$', 'Dreieck aus zwei Seiten und dem eingeschlossenen Winkel': 'مثلث من ضلعين والزاوية المحصورة بينهما',
        // messkurve (Marker = المؤشّر, Hochpunkt = نقطة عظمى as ar-8/ar-9, Mittellage = خط المنتصف, EKG = تخطيط القلب)
        'Messreihe': 'سلسلة القياسات', 'Marker auf zwei Hochpunkte': 'المؤشّران على نقطتين عظميين', 'Messkurve mit zwei verschiebbaren Markern': 'منحنى القياس مع مؤشّرين قابلين للسحب',
        'Mittellage': 'خط المنتصف', 'EKG': 'تخطيط القلب', 't in h': 't بالساعات', 't in min': 't بالدقائق', 't in s': 't بالثواني',
        // book ar-11 for mathegy10-ar (ar-12): tangensfunktion (Polstelle = قطب), titelbildgy10
        'Einheitskreis mit Tangente an der Stelle 1': 'دائرة الوحدة مع المماس عند 1', 'Graph der Tangensfunktion mit Polstellen': 'التمثيل البياني لدالة الظل مع الأقطاب',
        // (end ar-11)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // pyramidekegel: the aria label of the picture and the lines under it (G, M, O, V as the German book)
        ['Schrägbild einer quadratischen Pyramide', 'رسم منظوري لهرم مربع القاعدة'], ['Schrägbild eines Kegels', 'رسم منظوري لمخروط'],
        [' mit einem rechtwinkligen Dreieck', ' مع مثلث قائم الزاوية'],
        ['Seitenhöhe $h_s = \\sqrt{h^2', 'الارتفاع الجانبي $h_s = \\sqrt{h^2'], ['Neigungswinkel der Seitenfläche: $', 'زاوية ميل الوجه الجانبي: $'],
        ['Seitenkante $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$ mit der Diagonale $d = a\\sqrt2 \\approx ', 'الحرف الجانبي $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$ حيث القطر $d = a\\sqrt2 \\approx '],
        ['Neigungswinkel der Seitenkante: $', 'زاوية ميل الحرف الجانبي: $'], ['Volumen $V = \\tfrac13', 'الحجم $V = \\tfrac13'],
        ['$ · Oberfläche $O = ', '$ · المساحة الكلية $O = '], ['Mantellinie $s = \\sqrt{h^2 + r^2}', 'الراسم $s = \\sqrt{h^2 + r^2}'],
        ['halber Öffnungswinkel: $', 'نصف زاوية الرأس: $'], ['$ · Öffnungswinkel $2\\delta', '$ · زاوية الرأس $2\\delta'], ['$ · Mantel $M = ', '$ · المساحة الجانبية $M = '],
        // (end ar-9)

        // book ar-11 mathe10-ar:
        // sinussatz
        ['Die Höhe aus zwei Richtungen: ', 'الارتفاع من جهتين: '], ['$ und $h_c = ', '$ و$h_c = '],
        ['$. Gleichsetzen und teilen ergibt $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.', '$. بالمساواة والقسمة نحصل على $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.'],
        ['Alle drei Quotienten sind so groß wie der <b>Durchmesser des Umkreises</b>: $2r = ', 'خوارج القسمة الثلاثة كلها تساوي <b>قطر الدائرة المحيطة</b>: $2r = '],
        // kosinussatz (Korrekturterm = حدّ التصحيح)
        ['$: Der Korrekturterm ist null, es bleibt der <b>Satz des Pythagoras</b> $c^2 = a^2 + b^2$.', '$: حدّ التصحيح يساوي صفرًا، فتبقى <b>مبرهنة فيثاغورس</b> $c^2 = a^2 + b^2$.'],
        [', das Quadrat über $c$ ist <b>kleiner</b> als die beiden anderen zusammen.', '، والمربع على $c$ <b>أصغر</b> من مجموع المربعين الآخرين.'],
        [', das Quadrat über $c$ ist <b>größer</b> als die beiden anderen zusammen.', '، والمربع على $c$ <b>أكبر</b> من مجموع المربعين الآخرين.'],
        [' Zieh $C$, bis der Winkel genau $90^\\circ$ hat.', ' اسحب $C$ حتى تصبح الزاوية $90^\\circ$ بالضبط.'],
        // dreieckloeser
        ['Gegeben: ', 'المعطيات: '],
        // the four cases after "Gegeben: " (whole labels as words of ar-9 above; inside the sentence they are pieces)
        ['drei Seiten', 'ثلاثة أضلاع'], ['zwei Seiten und der eingeschlossene Winkel', 'ضلعان والزاوية المحصورة بينهما'],
        ['eine Seite und die beiden anliegenden Winkel', 'ضلع والزاويتان المجاورتان له'],
        ['zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt', 'ضلعان وزاوية تقابل أحدهما'],
        // the message that starts with <b> (a word cannot start with a tag)
        ['<b>Zwei Dreiecke</b> passen zu den Angaben: Die Seite $a$ schneidet die Schenkellinie zweimal. Das ist der mehrdeutige Fall von SSW (der gegebene Winkel liegt der <b>kürzeren</b> Seite gegenüber).',
            '<b>مثلثان</b> يوافقان المعطيات: الضلع $a$ يقطع ضلع الزاوية مرتين. هذه هي الحالة ذات الحلين من ض ض ز (الزاوية المعطاة تقابل الضلع <b>الأقصر</b>).'],
        ['. Die Bezeichnungen sind die üblichen: $a$ liegt $A$ gegenüber, $\\alpha$ liegt bei $A$.', '. الرموز هي المعتادة: $a$ يقابل $A$، و$\\alpha$ عند $A$.'],
        ['Kein Dreieck: Die beiden Winkel sind zusammen schon $', 'لا يوجد مثلث: مجموع الزاويتين وحده $'], ['^\\circ$, für $\\gamma$ bleibt nichts übrig.', '^\\circ$، فلا يبقى شيء للزاوية $\\gamma$.'],
        // dreiecksflaeche (the area A as the German book, in وحدات مساحة)
        ['Höhe $h = ', 'الارتفاع $h = '], ['$ Flächeneinheiten', '$ وحدة مساحة'],
        [' · Bei $90^\\circ$ ist die Fläche am größten.', ' · عند $90^\\circ$ تكون المساحة أكبر ما يمكن.'], [' · Derselbe Flächeninhalt bei $', ' · المساحة نفسها عند $'],
        ['^\\circ$, denn $\\sin(180^\\circ - \\gamma) = \\sin\\gamma$.', '^\\circ$، لأن $\\sin(180^\\circ - \\gamma) = \\sin\\gamma$.'],
        // messkurve
        ['Abstand der Marker: <b>$', 'المسافة بين المؤشّرين: <b>$'],
        ['</b> · Liegen beide Marker auf benachbarten Hochpunkten, ist das die <b>Periode</b>.', '</b> · إذا كان المؤشّران على نقطتين عظميين متجاورتين، فهذه هي <b>الدورة</b>.'],
        ['Größter Wert $', 'أكبر قيمة $'], ['$, kleinster Wert $', '$، أصغر قيمة $'], [' · Amplitude $', ' · السعة $'],
        // book ar-11 for mathegy10-ar (ar-12): titelbildgy10 (start page), tangensfunktion
        ['Titelbild: eine Sinuswelle, eine Exponentialkurve, ein allgemeines Dreieck mit Umkreis und eine Zahlenfolge, die sich ihrem Grenzwert nähert',
            'صورة الغلاف: موجة جيبية، ومنحنى أسّي، ومثلث عام مع دائرته المحيطة، ومتتالية عددية تقترب من نهايتها'],
        ['^\\circ$: Hier ist $\\cos\\alpha = 0$. Der Radius läuft parallel zur Tangente, $\\tan\\alpha$ ist <b>nicht definiert</b>. Der Graph hat eine <b>Polstelle</b>.',
            '^\\circ$: هنا $\\cos\\alpha = 0$. نصف القطر يوازي المماس، و$\\tan\\alpha$ <b>غير معرّف</b>. وللتمثيل البياني <b>قطب</b>.'],
        ['$ · Am Kreis: die Länge des Abschnitts auf der Tangente bei $x = 1$', '$ · على الدائرة: طول القطعة على المماس عند $x = 1$'], [' (nach unten, also negativ)', ' (إلى الأسفل، إذن سالب)'],
        // (end ar-11)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // (end ar-9)

        // book ar-11 mathe10-ar:
        // dreieckloeser: no Arabic inside the TeX of a step ("\text{ zu groß, }" → the words after the formula)
        [/: \\text\{ zu groß, \} (\\alpha \+ \\beta_2 \\geq 180\^\\circ)(\$?)/g, (m, f, d) => '$ كبيرة جدًا، لأن $' + f + d],
        // messkurve: the unit after the distance of the markers (h, min, s, Jahre) and after the amplitude (m, mV)
        [/\$ (h|min|s|Jahre)<\/b>/g, (m, u) => '$ ' + ({ h: 'ساعة', min: 'دقيقة', s: 'ثانية', Jahre: 'سنة' })[u] + '</b>'],
        [/\$ (m|mV)<\/p>/g, (m, u) => '$ ' + ({ m: 'م', mV: 'ملّي فولت' })[u] + '</p>'],
        // dreieck-hero (motif vermessung): the canvas label "50 m" (U+200F first: the canvas draws left to right, «م ٥٠» otherwise)
        [/^(\d+) m$/, '\u200f$1\u00a0م'],
        // (end ar-11)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ]
});
