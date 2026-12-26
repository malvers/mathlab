/* js/buch-prs/gy11lk-stoch.js — Dari for the widgets of js/buch-gy11lk-stoch.js.
 * Loaded by the Dari editions right after js/buch-gy11lk-stoch.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy11lk-stoch', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // the helpers of the module (check.mjs gy11lk-stoch/*): the three examples of umkehrbaum (PRESETS): Schnelltest = تست سریع,
        // Spamfilter = فلتر سپم, Maschine = ماشین (their legend and the sentence "In Zahlen: …" are rules below)
        'Schnelltest': 'تست سریع', 'Spamfilter': 'فلتر سپم', 'Zwei Maschinen': 'دو ماشین', 'Spam': 'سپم',
        // geburtstag (lb4-1): Geburtstagsproblem = مسئلهٔ روز تولد
        'Personen $n$': 'تعداد اشخاص $n$', '1000 Klassen simulieren': 'شبیه‌سازی 1000 صنف',
        'Wahrscheinlichkeit für mindestens zwei gleiche Geburtstage in Abhängigkeit von der Zahl der Personen': 'احتمال دست کم دو روز تولد یکسان وابسته به تعداد اشخاص',
        // umkehrbaum (lb4-2): Baumdiagramm = دیاگرام درختی (prs-8), umgekehrter Baum = دیاگرام درختی برعکس; "von 10 000" with U+00A0
        'Dieses Bild braucht js/buch-stochastik.js.': 'این تصویر به js/buch-stochastik.js ضرورت دارد.', 'von 10 000': 'از 10 000',
        'Baumdiagramm: erst A, dann B': 'دیاگرام درختی: اول A، بعد B', 'Umgekehrtes Baumdiagramm: erst B, dann A': 'دیاگرام درختی برعکس: اول B، بعد A',
        // galton (lb4-3): Galtonbrett = تختهٔ گالتن (prs-13), Nagelreihe = ردیف میخ, Fach = خانه, Kugel = مهره (prs-8)
        'Nagelreihen $n$': 'ردیف‌های میخ $n$', 'nach rechts mit $p$': 'به راست با احتمال $p$',
        'Relative Häufigkeiten der Fächer im Vergleich mit der Binomialverteilung': 'فریکونسی‌های نسبی خانه‌ها در مقایسه با توزیع دوحده‌ای',
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // the pieces of the example names (check.mjs gy11lk-stoch/*; on the page the legend rule below translates them)
        ['kein Spam', 'غیر سپم'], ['enthält „Gratis“', 'دارای «مجانی»'], ['ohne „Gratis“', 'بدون «مجانی»'], ['Maschine 1', 'ماشین 1'],
        ['Maschine 2', 'ماشین 2'], ['in Ordnung', 'سالم'],
        // geburtstag ("Alle 23 Geburtstage verschieden: $" has its rule below)
        [' Geburtstage verschieden: $', ' روز تولد مختلف اند: $'],
        ['$ günstige von $365^{', '$ حالت مساعد از $365^{'],
        ['}$ gleich wahrscheinlichen Ergebnissen, also $P(\\text{alle verschieden}) \\approx ', '}$ نتیجهٔ هم‌احتمال، پس $P(\\text{همه مختلف}) \\approx '],
        ['$P(\\text{mindestens zwei gleich}) = 1 - ', '$P(\\text{دست کم دو یکسان}) = 1 - '],
        [' In 1000 simulierten Klassen hatten ', ' در 1000 صنف شبیه‌سازی‌شده، '], [' einen doppelten Geburtstag.', ' صنف یک روز تولد مشترک داشتند.'],
        // umkehrbaum (the legend and "In Zahlen: …" have their rules below)
        ['Der erste Baum liefert Zähler und Nenner, der umgekehrte Baum zeigt das Ergebnis an seinem oberen Ast hinter $B$.',
            'دیاگرام درختی اول صورت و مخرج را می‌دهد، و دیاگرام درختی برعکس جواب را روی شاخهٔ بالایی خود بعد از $B$ نشان می‌دهد.'],
        ['$: Unter der Bedingung $B$ lässt sich nichts ausrechnen.', '$: به شرط $B$ نمی‌توان چیزی محاسبه کرد.'],
        // galton (Dari keeps the German order: "تختهٔ گالتن با 8 ردیف میخ", "1000 مهره. …")
        ['Galtonbrett mit ', 'تختهٔ گالتن با '], [' Nagelreihen', ' ردیف میخ'],
        [' Kugeln. Balken: relative Häufigkeit je Fach, Punkte: $P(X = k)$ für $X \\sim B(', ' مهره. میله‌ها: فریکونسی نسبی هر خانه، نقطه‌ها: $P(X = k)$ برای $X \\sim B('],
        ['Mittleres Fach $', 'اوسط شمارهٔ خانه‌ها $'], ['$, Erwartungswert $n \\cdot p = ', '$، قیمت متوقعه $n \\cdot p = '],
        ['Lass Kugeln fallen: Jede trifft $n$ Nägel und springt jedes Mal mit $p$ nach rechts.',
            'مهره‌ها را رها کنید: هر مهره به $n$ میخ می‌خورد و هر بار با احتمال $p$ به راست می‌جهد.'],
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // geburtstag: "Alle 23 Geburtstage verschieden: $" → «همهٔ 23 روز تولد مختلف اند: $»
        [/Alle (\d+) Geburtstage verschieden: \$/g, (m, n) => 'همهٔ ' + n + ' روز تولد مختلف اند: $'],
        // umkehrbaum: the legend "$A$: krank, $\overline{A}$: gesund, $B$: positiv, $\overline{B}$: negativ." with the names of the three examples
        [/\$A\$: (.+?), \$\\overline\{A\}\$: (.+?), \$B\$: (.+?), \$\\overline\{B\}\$: (.+?)\.$/, (m, a, na, b, nb) => {
            const T = { 'krank': 'مریض', 'gesund': 'صحت‌مند', 'positiv': 'مثبت', 'negativ': 'منفی', 'Spam': 'سپم', 'kein Spam': 'غیر سپم',
                'enthält „Gratis“': 'دارای «مجانی»', 'ohne „Gratis“': 'بدون «مجانی»', 'Maschine 1': 'ماشین 1', 'Maschine 2': 'ماشین 2',
                'defekt': 'خراب', 'in Ordnung': 'سالم' }, t = x => T[x] || x;
            return '$A$: ' + t(a) + '، $\\overline{A}$: ' + t(na) + '، $B$: ' + t(b) + '، $\\overline{B}$: ' + t(nb) + '.';
        }],
        // umkehrbaum: "In Zahlen: Von 680 Fällen mit „positiv“ sind 190 „krank“." - a Dari sentence for each of the three examples;
        // the widget groups thousands with a plain space (int), which a right-to-left line would swap: U+00A0
        [/In Zahlen: Von (\d[\d.\s\u00a0\u202f]*?) Fällen mit „(.+?)“ sind (\d[\d.\s\u00a0\u202f]*?) „(.+?)“\./g, (m, all, b, hit, a) => {
            const nb = x => x.replace(/[ .\u202f]/g, '\u00a0');
            const T = { 'positiv': 'نتیجهٔ مثبت', 'enthält „Gratis“': 'ایمیل دارای «مجانی»', 'defekt': 'پرزهٔ خراب' }[b];
            const W = { 'krank': 'مریض اند', 'Spam': 'سپم اند', 'Maschine 1': 'از ماشین 1 اند' }[a];
            return T && W ? 'به عدد: از ' + nb(all) + ' ' + T + '، ' + nb(hit) + ' ' + W + '.' : 'به عدد: از ' + nb(all) + ' حالت «' + b + '»، ' + nb(hit) + ' حالت «' + a + '» اند.';
        }],
        // galton: the count of balls at the start of the sentence, its plain-space groups → U+00A0
        [/^(<p style="margin:0">)(\d{1,3}(?: \d{3})+)( Kugeln\.)/, (m, p, n, k) => p + n.replace(/ /g, '\u00a0') + k],
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)
    ]
});
