/* js/buch-ar/zahlen.js — Arabic for the widgets of js/buch-zahlen.js.
 * Loaded by the Arabic editions right after js/buch-zahlen.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/zahlen.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('zahlen', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-10 mathegy9-ar:
        // the helpers of the module (CIRCUITS of schaltung, shown by none of the books of this round, but check.mjs reads them for
        // every widget of zahlen): Schalter = المفتاح, Lampe = المصباح, Reihe / parallel = على التوالي / على التوازي, Treppenhaus = الدرج
        'Reihe (UND)': 'على التوالي (و)', 'Parallel (ODER)': 'على التوازي (أو)', 'Wechselschaltung': 'دارة التبديل',
        'Die Lampe leuchtet nur, wenn <b>beide</b> Schalter geschlossen sind.': 'يضيء المصباح فقط عندما يكون <b>المفتاحان كلاهما</b> مغلقين.',
        'Die Lampe leuchtet, wenn <b>mindestens einer</b> der Schalter geschlossen ist.': 'يضيء المصباح عندما يكون <b>واحد على الأقل</b> من المفتاحين مغلقًا.',
        'Treppenhaus: Jeder der beiden Schalter kann die Lampe ein- und ausschalten. Sie leuchtet, wenn beide Schalter <b>gleich</b> stehen.':
            'الدرج: كل واحد من المفتاحين يستطيع أن يشعل المصباح ويطفئه. يضيء المصباح عندما يكون المفتاحان في الوضع <b>نفسه</b>.',
        // zahlenbereiche (lb1-1): Zahlenbereich = مجموعة الأعداد (as ar-4/ar-6), reelle Zahlen = الأعداد الحقيقية, irrational = غير نسبي (§2)
        'Kleinster Bereich:': 'أصغر مجموعة:', 'Nächste Zahl': 'العدد التالي', 'DIE ZAHL': 'العدد', 'Richtig!': 'صحيح!',
        'In welchen <b>kleinsten</b> Zahlenbereich gehört sie? Tippe auf einen Knopf oder ins Bild.':
            'ما <b>أصغر</b> مجموعة أعداد ينتمي إليها هذا العدد؟ اضغط على زر أو على الصورة.',
        // komplex (mathegy10 wb): komplexe Zahl = عدد مركّب (§3), Gaußsche Zahlenebene = مستوى غاوس, Betrag = القيمة المطلقة
        'Rechenart': 'العملية', 'Gaußsche Zahlenebene mit zwei komplexen Zahlen als Pfeile': 'مستوى غاوس مع عددين مركّبين على شكل سهمين', 'Ergebnis': 'النتيجة',
        // (end ar-10)

        // book ar-17 mathefos11-ar:
        // schaltung (exkurse): Schaltung = الدارة (as ar-10 'Wechselschaltung'), Schalter = المفتاح, Schalter umlegen = حرّك المفتاح, Quelle = المصدر
        // (the battery), Lampe = المصباح (as ar-10)
        'Schaltung': 'الدارة', 'Schalter $a$ umlegen': 'حرّك المفتاح $a$', 'Schalter $b$ umlegen': 'حرّك المفتاح $b$',
        'Schalter a': 'المفتاح a', 'Schalter b': 'المفتاح b', 'Quelle': 'المصدر',
        // (end ar-17)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-10 mathegy9-ar:
        // zahlenbereiche: why a number belongs to its set (helpers NUMS, SET_NAME), the aria-label, the pieces of the answers
        ['eine natürliche Zahl', 'عدد طبيعي'], ['eine negative ganze Zahl', 'عدد صحيح سالب'],
        ['ein Bruch, der keine ganze Zahl ist', 'كسر ليس عددًا صحيحًا'], ['periodisch: ', 'دوري: '],
        ['$ ist irrational: nicht abbrechend und nicht periodisch', '$ عدد غير نسبي: غير منتهٍ وغير دوري'],
        ['$ ist irrational', '$ عدد غير نسبي'],
        ['nicht abbrechend und nicht periodisch, also irrational', 'غير منتهٍ وغير دوري، إذن هو عدد غير نسبي'],
        ['$5$ ist keine Quadratzahl, also ist $\\sqrt{5}$ irrational', '$5$ ليس عددًا مربعًا، إذن $\\sqrt{5}$ عدد غير نسبي'],
        ['der Betrag: ', 'القيمة المطلقة: '],
        ['natürliche Zahlen', 'الأعداد الطبيعية'], ['ganze Zahlen', 'الأعداد الصحيحة'], ['rationale Zahlen', 'الأعداد النسبية'], ['reelle Zahlen', 'الأعداد الحقيقية'],
        ['Zahlenbereiche als ineinander liegende Mengen: N in Z in Q in R', 'مجموعات الأعداد بعضها داخل بعض: N داخل Z داخل Q داخل R'],
        ['<b>Richtig!</b> $', '<b>صحيح!</b> $'],
        ['. Damit liegt sie auch in jedem größeren Bereich.', '. لذلك ينتمي أيضًا إلى كل مجموعة أكبر.'],
        ['. Tipp: ', '. تلميح: '], ['Lässt sie sich als Bruch schreiben?', 'هل يمكن كتابته على شكل كسر؟'], ['Rechne sie zuerst aus.', 'احسبه أولًا.'],
        // komplex: the note of the conjugate leaves the formula (no Arabic inside a widget formula), the modulus, the note under the product
        ['\\quad\\text{(an der reellen Achse gespiegelt)}$', '$ (انعكاس في المحور الحقيقي)'], ['$ · Betrag $|z_1| = \\sqrt{', '$، القيمة المطلقة $|z_1| = \\sqrt{'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird aus dem letzten Summanden eine reelle Zahl. Die Beträge multiplizieren sich, die Winkel addieren sich.',
            'لأن $\\mathrm{i}^2 = -1$ يصبح حدّ الجمع الأخير عددًا حقيقيًا. القيم المطلقة تُضرب، والزوايا تُجمع.'],
        // (end ar-10)

        // book ar-17 mathefos11-ar:
        // schaltung: the aria-label of the svg (a phrase) and the line under the circuit (L is the lamp; the state by the rules)
        ['Stromkreis mit zwei Schaltern und einer Lampe', 'دارة كهربائية فيها مفتاحان ومصباح'], ['Term: $L = ', 'العبارة المنطقية: $L = '],
        ['$ · jetzt: $a = ', '$، الآن: $a = '],
        // titelbildfos11: the aria-label of the cover (a phrase, it sits inside the svg tag)
        ['Titelbild: zwei Geraden mit Schnittpunkt, eine Parabel, eine Funktion dritten Grades mit drei Nullstellen und ein Säulendiagramm',
            'صورة الغلاف: مستقيمان ونقطة تقاطعهما، وقطع مكافئ، ودالة من الدرجة الثالثة لها ثلاثة أصفار، ومخطط أعمدة'],
        // (end ar-17)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-10 mathegy9-ar:
        // zahlenbereiche: "Richtig: 3 von 5" (as gy7) and the Arabic word order of the answers (العدد is masculine: ينتمي)
        [/Richtig: (\d+) von (\d+)/g, 'الإجابات الصحيحة: $1 من $2'],
        [/\$ liegt in \$(\\mathbb\{[NZQR]\})\$: /g, (m, k) => '$ ينتمي إلى $' + k + '$: '],
        [/Sie liegt zwar in \$(\\mathbb\{[NZQR]\})\$, aber es gibt einen <b>kleineren<\/b> Bereich\./g, (m, k) => 'العدد ينتمي فعلًا إلى $' + k + '$، لكن توجد مجموعة <b>أصغر</b>.'],
        [/^Nein, \$(.+?)\$ gehört nicht zu den (natürliche|ganze|rationale|reelle) Zahlen\./, (m, x, k) => 'لا، $' + x + '$ لا ينتمي إلى ' +
            { 'natürliche': 'الأعداد الطبيعية', 'ganze': 'الأعداد الصحيحة', 'rationale': 'الأعداد النسبية', 'reelle': 'الأعداد الحقيقية' }[k] + '.'],
        // (end ar-10)

        // book ar-17 mathefos11-ar:
        // schaltung: "· jetzt: $a = 1$, $b = 0$ → Lampe <b>aus</b>" → the Arabic comma, the arrow to the left, the lamp on / off
        [/(\$ · jetzt: \$a = \d\$), (\$b = )/g, '$1، $2'],
        [/\$ → Lampe <b>an<\/b>/g, '$$ ← المصباح <b>مضاء</b>'], [/\$ → Lampe <b>aus<\/b>/g, '$$ ← المصباح <b>مطفأ</b>'],
        // (end ar-17)
    ]
});
