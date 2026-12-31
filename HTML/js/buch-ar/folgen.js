/* js/buch-ar/folgen.js — Arabic for the widgets of js/buch-folgen.js.
 * Loaded by the Arabic editions right after js/buch-folgen.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/folgen.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('folgen', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-12 mathegy10-ar:
        // Folge = المتتالية, Glied = الحدّ, Grenzwert = النهاية, explizit / rekursiv = صريحة / تكرارية, beschränkt = محدودة,
        // Schranken = المحدودية (label; «الحدود» would read as "the terms"), streng monoton steigend / fallend = متزايدة / متناقصة تمامًا
        // (tools/buch-ar/mustalahat.md ar-12)
        // folge (lb4-5): the seg buttons and the plot
        'Folge': 'المتتالية', 'Anzahl der Glieder': 'عدد الحدود', 'Glieder einer Zahlenfolge als Punkte': 'حدود متتالية عددية على شكل نقاط',
        'arithmetisch': 'حسابية', 'geometrisch': 'هندسية', 'alternierend': 'متناوبة الإشارة', 'Fibonacci': 'فيبوناتشي', 'Heron (√2)': 'هيرون (\u2066√2\u2069)',
        // epsilonschlauch (lb4-5)
        'Breite $\\varepsilon$ des Schlauchs': 'عرض الشريط $\\varepsilon$', 'Folgenglieder und ein Streifen um den Grenzwert': 'حدود المتتالية وشريط حول النهاية',
        // kreisparameter (lb4-5)
        'Kreis': 'دائرة', 'Ellipse (Ausblick)': 'قطع ناقص (نظرة مسبقة)', 'Kurve': 'منحنى', 'Abspielen': 'تشغيل', 'Anhalten': 'إيقاف',
        'Ein Punkt läuft auf einem Kreis, gesteuert vom Parameter t': 'نقطة تتحرّك على دائرة، وتتحكّم فيها المعلَمة t',
        'Parameter $t$ (Winkel)': 'المعلَمة $t$ (الزاوية)', 'Radius $r$': 'نصف القطر $r$', 'Halbachse $a$': 'نصف المحور $a$', 'Halbachse $b$': 'نصف المحور $b$',
        // (end ar-12)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-12 mathegy10-ar:
        // folge (lb4-5): the lines under the table and the properties of the six sequences
        ['explizit: keine einfache Formel, die Folge ist <b>rekursiv</b> festgelegt.', 'صريحة: لا توجد صيغة بسيطة، فالمتتالية معرّفة <b>تكراريًا</b>.'],
        ['explizit: $', 'صراحةً: $'], ['rekursiv: $', 'تكرارية: $'],
        ['<b>Monotonie:</b>', '<b>الاطّراد:</b>'], ['<b>Schranken:</b>', '<b>المحدودية:</b>'], ['<b>Grenzwert:</b>', '<b>النهاية:</b>'],
        ['ab dem zweiten Glied ', 'من الحدّ الثاني فصاعدًا '], ['streng monoton <b>steigend</b>', '<b>متزايدة</b> تمامًا'], ['streng monoton <b>fallend</b>', '<b>متناقصة</b> تمامًا'],
        ['nach unten beschränkt ($a_n \\geq 2$), nach oben <b>nicht</b> beschränkt', 'محدودة من الأسفل ($a_n \\geq 2$)، و<b>غير</b> محدودة من الأعلى'],
        ['nach oben <b>nicht</b> beschränkt', '<b>غير</b> محدودة من الأعلى'],
        ['kein Grenzwert: Die Glieder wachsen über jede Grenze.', 'ليس لها نهاية: حدودها تكبر بلا حدّ.'],
        ['beschränkt: $', 'محدودة: $'], ['$, von beiden Seiten abwechselnd', '$، من الجهتين بالتناوب'], ['Grenzwert $', 'النهاية $'],
        ['$ wird immer kleiner', '$ يصغر باستمرار'],
        ['<b>nicht</b> monoton: Das Vorzeichen wechselt bei jedem Glied', '<b>غير</b> مطّردة: الإشارة تتغيّر عند كل حدّ'],
        ['kein Grenzwert. Aber die Quotienten $\\tfrac{a_{n+1}}{a_n}$ nähern sich dem goldenen Schnitt $1{,}618\\ldots$',
            'ليس لها نهاية. لكن خوارج القسمة $\\tfrac{a_{n+1}}{a_n}$ تقترب من النسبة الذهبية $1{,}618\\ldots$'],
        ['$, schon $a_5$ stimmt auf elf Nachkommastellen', '$، والحدّ $a_5$ وحده صحيح حتى إحدى عشرة منزلة عشرية'],
        // epsilonschlauch (lb4-5): the end of the last line (its start is a rule)
        ['Mach $\\varepsilon$ kleiner: $n_0$ wird größer, aber es gibt <b>immer</b> eins. Genau das bedeutet „Grenzwert“.',
            'صغّر $\\varepsilon$: يكبر $n_0$، لكن يوجد <b>دائمًا</b> عدد كهذا. وهذا بالضبط معنى «النهاية».'],
        // kreisparameter (lb4-5)
        ['$ im Bogenmaß · ', '$ بالقياس الدائري، '], ['Probe: $', 'التحقق: $'],
        ['$. Jeder Wert von $t$ liefert einen Punkt, der genau $r$ vom Mittelpunkt entfernt ist.', '$. كل قيمة لـ$t$ تعطي نقطة تبعد عن المركز $r$ بالضبط.'],
        ['Mit zwei verschiedenen Halbachsen wird der Kreis in einer Richtung gestreckt: eine <b>Ellipse</b>, $', 'بنصفي محورين مختلفين تتمدّد الدائرة في اتجاه واحد: <b>قطع ناقص</b>، $'],
        ['$. So laufen Planeten um die Sonne.', '$. وهكذا تدور الكواكب حول الشمس.'],
        // (end ar-12)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-12 mathegy10-ar:
        // epsilonschlauch (lb4-5): "$a_n = …$ hat den Grenzwert $g = 1$. Schlauch: $…$" and "Ab $n_0 = 6$ liegen alle … davor liegen 5 außerhalb."
        [/\$a_n = ([^$]*)\$ hat den Grenzwert \$g = ([^$]*)\$\. Schlauch: \$/g, (m, a, g) => 'المتتالية $a_n = ' + a + '$ نهايتها $g = ' + g + '$. الشريط: $'],
        [/Ab \$n_0 = (\d+)\$ liegen <b>alle<\/b> weiteren Glieder im Schlauch, davor (?:liegen (\d+) außerhalb|keines außerhalb)\. /g,
            (m, n, k) => 'من $n_0 = ' + n + '$ فصاعدًا تقع <b>كل</b> الحدود التالية داخل الشريط، وقبله ' + (k ? 'يقع ' +
                (+k === 1 ? 'حدّ واحد' : +k === 2 ? 'حدّان' : +k <= 10 ? k + ' حدود' : k + ' حدًّا') + ' خارجه' : 'لا يقع أي حدّ خارجه') + '. '],
        // kreisparameter (lb4-5): «،» instead of the "·" between the two coordinates (a "·" after a digit reads like ٠)
        [/\$<\/span> · <span style="color:rgb\(160,200,90\)">\$y = r\\sin t = /g, '$</span>، <span style="color:rgb(160,200,90)">$y = r\\sin t = '],
        [/\$ · \$y = b\\sin t = /g, '$، $y = b\\sin t = '],
        // (end ar-12)
    ]
});
