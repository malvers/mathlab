/* js/buch-ar/gy11lk-stoch.js — Arabic for the widgets of js/buch-gy11lk-stoch.js.
 * Loaded by the Arabic editions right after js/buch-gy11lk-stoch.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy11lk-stoch.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy11lk-stoch', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // the helpers of the module (check.mjs gy11lk-stoch/*): the three examples of umkehrbaum (PRESETS): Schnelltest = الاختبار السريع,
        // Spamfilter = مرشّح البريد المزعج, Maschine = آلة (their legend and the sentence "In Zahlen: …" are rules below)
        'Schnelltest': 'الاختبار السريع', 'Spamfilter': 'مرشّح البريد المزعج', 'Zwei Maschinen': 'آلتان', 'Spam': 'بريد مزعج',
        // geburtstag (lb4-1): Geburtstagsproblem = مسألة أعياد الميلاد
        'Personen $n$': 'عدد الأشخاص $n$', '1000 Klassen simulieren': 'محاكاة 1000 صف',
        'Wahrscheinlichkeit für mindestens zwei gleiche Geburtstage in Abhängigkeit von der Zahl der Personen': 'احتمال وجود عيدَي ميلاد متطابقين على الأقل بدلالة عدد الأشخاص',
        // umkehrbaum (lb4-2): Baumdiagramm = المخطط الشجري (§7), umgekehrter Baum = المخطط الشجري المعكوس; "von 10 000" with U+00A0
        'Dieses Bild braucht js/buch-stochastik.js.': 'تحتاج هذه الصورة إلى js/buch-stochastik.js.', 'von 10 000': 'من 10 000',
        'Baumdiagramm: erst A, dann B': 'المخطط الشجري: أولًا A ثم B', 'Umgekehrtes Baumdiagramm: erst B, dann A': 'المخطط الشجري المعكوس: أولًا B ثم A',
        // galton (lb4-3): Galtonbrett = لوح غالتون (ar-7), Nagelreihe = صف المسامير, Fach = خانة, Kugel = كرة
        'Nagelreihen $n$': 'صفوف المسامير $n$', 'nach rechts mit $p$': 'إلى اليمين باحتمال $p$',
        'Relative Häufigkeiten der Fächer im Vergleich mit der Binomialverteilung': 'التكرارات النسبية للخانات مقارنةً بتوزيع ذي الحدين',
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // the pieces of the example names (check.mjs gy11lk-stoch/*; on the page the legend rule below translates them)
        ['kein Spam', 'بريد غير مزعج'], ['enthält „Gratis“', 'فيه «مجاني»'], ['ohne „Gratis“', 'دون «مجاني»'], ['Maschine 1', 'الآلة 1'],
        ['Maschine 2', 'الآلة 2'], ['in Ordnung', 'سليمة'],
        // geburtstag ("Alle 23 Geburtstage verschieden: $" has its rule below; Arabic stays out of the formulas: P(…) in words)
        [' Geburtstage verschieden: $', ' شخصًا، أعياد ميلادهم كلها مختلفة: $'],
        ['$ günstige von $365^{', '$ ناتجًا ملائمًا من أصل $365^{'],
        ['}$ gleich wahrscheinlichen Ergebnissen, also $P(\\text{alle verschieden}) \\approx ', '}$ ناتجًا متساوي الاحتمال، أي إن احتمال أن تكون كلها مختلفة $\\approx '],
        ['$P(\\text{mindestens zwei gleich}) = 1 - ', 'احتمال وجود عيدَي ميلاد متطابقين على الأقل $= 1 - '],
        [' In 1000 simulierten Klassen hatten ', ' ومن بين 1000 صف بالمحاكاة، كان في '], [' einen doppelten Geburtstag.', ' منها عيد ميلاد مشترك.'],
        // umkehrbaum (the legend and "In Zahlen: …" have their rules below)
        ['Der erste Baum liefert Zähler und Nenner, der umgekehrte Baum zeigt das Ergebnis an seinem oberen Ast hinter $B$.',
            'المخطط الشجري الأول يعطي البسط والمقام، والمخطط الشجري المعكوس يبيّن النتيجة على غصنه العلوي بعد $B$.'],
        ['$: Unter der Bedingung $B$ lässt sich nichts ausrechnen.', '$: لا يمكن حساب شيء بشرط $B$.'],
        // galton (the count of the nail rows in the aria-label has its rule below)
        ['Galtonbrett mit ', 'لوح غالتون مع '], [' Nagelreihen', ' صفوف من المسامير'],
        [' Kugeln. Balken: relative Häufigkeit je Fach, Punkte: $P(X = k)$ für $X \\sim B(', ' كرة. الأعمدة: التكرار النسبي لكل خانة، النقاط: $P(X = k)$ عندما $X \\sim B('],
        ['Mittleres Fach $', 'متوسط رقم الخانة $'], ['$, Erwartungswert $n \\cdot p = ', '$، القيمة المتوقعة $n \\cdot p = '],
        ['Lass Kugeln fallen: Jede trifft $n$ Nägel und springt jedes Mal mit $p$ nach rechts.',
            'أسقِط الكرات: كل كرة تمر على $n$ من المسامير وتقفز في كل مرة باحتمال $p$ إلى اليمين.'],
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-15 mathegy11lk-ar:
        // geburtstag: "Alle 23 Geburtstage verschieden: $" → «23 شخصًا، أعياد ميلادهم كلها مختلفة: $» (counting form 3–10 أشخاص)
        [/Alle (\d+) Geburtstage verschieden: \$/g, (m, n) => n + ' ' + (+n <= 10 ? 'أشخاص' : 'شخصًا') + '، أعياد ميلادهم كلها مختلفة: $'],
        // umkehrbaum: the legend "$A$: krank, $\overline{A}$: gesund, $B$: positiv, $\overline{B}$: negativ." with the names of the three examples
        [/\$A\$: (.+?), \$\\overline\{A\}\$: (.+?), \$B\$: (.+?), \$\\overline\{B\}\$: (.+?)\.$/, (m, a, na, b, nb) => {
            const T = { 'krank': 'مريض', 'gesund': 'سليم', 'positiv': 'إيجابي', 'negativ': 'سلبي', 'Spam': 'بريد مزعج', 'kein Spam': 'بريد غير مزعج',
                'enthält „Gratis“': 'فيه «مجاني»', 'ohne „Gratis“': 'دون «مجاني»', 'Maschine 1': 'الآلة 1', 'Maschine 2': 'الآلة 2',
                'defekt': 'معيبة', 'in Ordnung': 'سليمة' }, t = x => T[x] || x;
            return '$A$: ' + t(a) + '، $\\overline{A}$: ' + t(na) + '، $B$: ' + t(b) + '، $\\overline{B}$: ' + t(nb) + '.';
        }],
        // umkehrbaum: "In Zahlen: Von 680 Fällen mit „positiv“ sind 190 „krank“." - an Arabic sentence for each of the three examples;
        // the widget groups thousands with a plain space (int), which a right-to-left line would swap: U+00A0
        [/In Zahlen: Von (\d[\d.\s\u00a0\u202f]*?) Fällen mit „(.+?)“ sind (\d[\d.\s\u00a0\u202f]*?) „(.+?)“\./g, (m, all, b, hit, a) => {
            const nb = x => x.replace(/[ .\u202f]/g, '\u00a0');
            const T = { 'positiv': 'حالة نتيجتها إيجابية', 'enthält „Gratis“': 'رسالة فيها «مجاني»', 'defekt': 'قطعة معيبة' }[b];
            const W = { 'krank': 'منها لأشخاص مرضى', 'Spam': 'منها بريد مزعج', 'Maschine 1': 'منها من الآلة 1' }[a];
            return T && W ? 'بالأعداد: من بين ' + nb(all) + ' ' + T + '، ' + nb(hit) + ' ' + W + '.' : 'بالأعداد: من بين ' + nb(all) + ' حالة «' + b + '»، ' + nb(hit) + ' حالة «' + a + '».';
        }],
        // galton: the count of balls at the start of the sentence, its plain-space groups → U+00A0; the nail rows with their counting form
        [/^(<p style="margin:0">)(\d{1,3}(?: \d{3})+)( Kugeln\.)/, (m, p, n, k) => p + n.replace(/ /g, '\u00a0') + k],
        [/Galtonbrett mit (\d+) Nagelreihen/g, (m, n) => 'لوح غالتون مع ' + n + ' ' + (+n <= 10 ? 'صفوف' : 'صفًا') + ' من المسامير'],
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)
    ]
});
