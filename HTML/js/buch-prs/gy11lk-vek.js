/* js/buch-prs/gy11lk-vek.js — Dari for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Dari editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy11lk-vek', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // the helpers of the module (check.mjs gy11lk-vek/*): eqRow, the aria labels of the four number fields «E₁، ضریب x» (phrases
        // below); rechte Seite = طرف راست (as funktionen)
        'Koeffizient von x': 'ضریب x', 'Koeffizient von y': 'ضریب y', 'Koeffizient von z': 'ضریب z', 'rechte Seite': 'طرف راست',
        // koordsys3d (lb3-1): Zylinder- / Kugelkoordinaten = مختصات استوانه‌ای / کروی, Länge / Breite = طول / عرض جغرافیایی,
        // Koordinatensystem = سیستم کمیات وضعیه (prs-13)
        'Welches Koordinatensystem?': 'کدام سیستم کمیات وضعیه؟', 'Ein Punkt im Raum mit seinen Zylinder- oder Kugelkoordinaten': 'یک نقطه در فضا با مختصات استوانه‌ای یا کروی آن',
        'Abstand $r$ zur $z$-Achse': 'فاصلهٔ $r$ تا محور $z$', 'Winkel $\\varphi$': 'زاویهٔ $\\varphi$', 'Höhe $z$': 'ارتفاع $z$',
        'Abstand $r$ zum Ursprung': 'فاصلهٔ $r$ تا مبدأ', 'Länge $\\varphi$': 'طول جغرافیایی $\\varphi$', 'Breite $\\vartheta$': 'عرض جغرافیایی $\\vartheta$',
        // linabh3d (lb3-2): linear (un)abhängig = وابستهٔ / مستقل خطی, komplanar / kollinear = هم‌مستوی / هم‌خط (prs-13)
        'unabhängig': 'مستقل', 'komplanar': 'هم‌مستوی', 'zwei parallel': 'دو تا موازی',
        'Drei Vektoren vom Ursprung aus und die Ebene, die zwei von ihnen aufspannen': 'سه وکتور از مبدأ و مستوی‌ای که دو تای آن‌ها می‌سازند',
        // varignon3d (lb3-2): Mittenviereck = چهارضلعی نقطه‌های وسط, räumliches Viereck = چهارضلعی فضایی, konvex = محدب
        'eben': 'مستوی', 'räumlich': 'فضایی', 'nicht konvex': 'غیر محدب',
        'Ein Viereck im Raum mit dem Parallelogramm seiner Seitenmitten': 'یک چهارضلعی در فضا با متوازی الاضلاع نقطه‌های وسط ضلع‌های آن',
        // ebenenlage (lb3-3): Schnittgerade = خط تقاطع, Spurgerade = خط اثر, Dach = بام (the saddle roof of the page)
        'Dach': 'بام', 'Spurgerade': 'خط اثر', 'Zwei Ebenen im Raum und ihre Schnittgerade': 'دو مستوی در فضا و خط تقاطع آن‌ها',
        // ebenelim (lb3-3): Koordinatenform = شکل مختصاتی, Spurdreieck = مثلث اثر, Durchstoßpunkt = نقطهٔ عبور (prs-13)
        'Koordinatenform': 'شکل مختصاتی', 'Gerade und Ebene': 'خط مستقیم و مستوی',
        'Eine Ebene im Raum mit ihrem Spurdreieck': 'یک مستوی در فضا با مثلث اثر آن',
        // (end prs-15)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // eqRow: the aria labels «E₁، ضریب x»
        [', Koeffizient von x', '، ضریب x'], [', Koeffizient von y', '، ضریب y'], [', Koeffizient von z', '، ضریب z'], [', rechte Seite', '، طرف راست'],
        // koordsys3d (the coordinate tuples keep their semicolons, as on the pages)
        ['Zylinderkoordinaten', 'مختصات استوانه‌ای'], ['Kugelkoordinaten', 'مختصات کروی'], ['Kartesisch: $', 'مختصات دیکارتی: $'],
        ['$ mit der Länge $\\varphi$ und der Breite $\\vartheta$', '$ با طول جغرافیایی $\\varphi$ و عرض جغرافیایی $\\vartheta$'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einem Zylindermantel um die $z$-Achse.', '$. همهٔ نقطه‌ها با $r$ یکسان روی سطح جانبی یک استوانه دور محور $z$ قرار دارند.'],
        ['$. Alle Punkte mit demselben $r$ liegen auf einer Kugel um den Ursprung; auf der Erde sind $\\varphi$ und $\\vartheta$ die geografische Länge und Breite.',
            '$. همهٔ نقطه‌ها با $r$ یکسان روی یک کره دور مبدأ قرار دارند؛ روی زمین $\\varphi$ و $\\vartheta$ طول و عرض جغرافیایی اند.'],
        // linabh3d (the zero vector as on the pages, $\vec{o}$)
        ['$ als Gleichungssystem: $', '$ به شکل سیستم معادلات: $'],
        ['Das Gauß-Verfahren führt auf die Einheitsmatrix: Nur $r = s = t = 0$ löst das System. Die Vektoren sind <b>linear unabhängig</b>, sie liegen nicht in einer Ebene.',
            'روش گاوس به ماتریس واحد می‌رسد: فقط $r = s = t = 0$ سیستم را حل می‌کند. وکتورها <b>مستقل خطی</b> اند و در یک مستوی قرار ندارند.'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind, denn $', 'سیستم حل‌هایی هم دارد که همهٔ عددهای آن صفر نیستند، زیرا $'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind', 'سیستم حل‌هایی هم دارد که همهٔ عددهای آن صفر نیستند'],
        ['. Die Vektoren sind <b>linear abhängig</b>: ', '. وکتورها <b>وابستهٔ خطی</b> اند: '],
        ['$\\vec{c}$ liegt in der Ebene von $\\vec{a}$ und $\\vec{b}$ (komplanar).', '$\\vec{c}$ در مستوی $\\vec{a}$ و $\\vec{b}$ قرار دارد (هم‌مستوی).'],
        ['$\\vec{a}$ und $\\vec{b}$ sind parallel (kollinear).', '$\\vec{a}$ و $\\vec{b}$ موازی اند (هم‌خط).'],
        // varignon3d (the word «Parallelogramm» inside <b> may be turned by the word of vektoren.js first, so both forms)
        ['Gleiche Vektoren: Zwei Gegenseiten des Mittenvierecks sind parallel und gleich lang, beide halb so lang wie die Diagonale $AC$. Ebenso $',
            'وکتورهای مساوی: دو ضلع مقابل چهارضلعی نقطه‌های وسط موازی و هم‌طول اند و هر دو نصف قطر $AC$ اند. همچنان $'],
        ['Die Ecken $A$, $B$, $C$, $D$ liegen in einer Ebene.', 'رأس‌های $A$، $B$، $C$ و $D$ در یک مستوی قرار دارند.'],
        ['Die Ecken liegen <b>nicht</b> in einer Ebene: ein räumliches Viereck.', 'رأس‌ها در یک مستوی قرار <b>ندارند</b>: یک چهارضلعی فضایی.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>Parallelogramm</b>.', ' با این هم چهارضلعی نقطه‌های وسط همیشه یک <b>متوازی الاضلاع</b> مستوی است.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>متوازی الاضلاع</b>.', ' با این هم چهارضلعی نقطه‌های وسط همیشه یک <b>متوازی الاضلاع</b> مستوی است.'],
        // ebenelim (the sentences with numbers have their rules below; the rules run before the phrases)
        ['$\\vec{u}$ und $\\vec{v}$ sind linear abhängig. Sie spannen keine Ebene auf.', '$\\vec{u}$ و $\\vec{v}$ وابستهٔ خطی اند و یک مستوی نمی‌سازند.'],
        ['$s$-Glieder $', 'جمله‌های $s$: $'], ['Koordinatenform: <b>$', 'شکل مختصاتی: <b>$'], ['Koordinatenform $', 'شکل مختصاتی $'],
        ['$: <b>$Q$ liegt nicht in $E$</b>.', '$: <b>$Q$ در $E$ قرار ندارد</b>.'],
        ['Der Richtungsvektor $\\vec{w}$ darf nicht der Nullvektor sein.', 'وکتور جهت $\\vec{w}$ نباید وکتور صفر باشد.'],
        ['Immer wahr: <b>$g$ liegt in $E$</b>.', 'همیشه درست: <b>$g$ در $E$ قرار دارد</b>.'],
        ['Ein Widerspruch: <b>$g$ ist parallel zu $E$</b> und hat keinen Punkt mit ihr gemeinsam.', 'یک تناقض: <b>$g$ با $E$ موازی است</b> و هیچ نقطهٔ مشترک با آن ندارد.'],
        // ebenelim: fallbacks of the rules below for the source pieces (the rules see the whole sentence first)
        [' multiplizieren und addieren. Dann fallen die Parameter weg: $r$-Glieder $', ' ضرب و جمع کنید. آن‌گاه پارامترها حذف می‌شوند: جمله‌های $r$: $'],
        ['$. Einsetzen von $Q(', '$. قرار دادن $Q('], ['In der Parameterform gehört $Q$ zu $r = ', 'در شکل پارامتری، $Q$ مربوط است به $r = '],
        ['Genau eine Lösung $t = ', 'پوره یک حل $t = '], ['$: <b>Durchstoßpunkt $S(', '$: <b>نقطهٔ عبور $S('],
        // ebenenlage ("identisch" / "parallel" inside <b> may be turned by the words of vektoren.js first, so the converted keys too)
        ['Mindestens ein Koeffizient von $x$, $y$, $z$ muss ungleich null sein, sonst ist es keine Ebene.', 'حد اقل یکی از ضریب‌های $x$، $y$ و $z$ باید مخالف صفر باشد، ورنه مستوی نیست.'],
        ['Beide Gleichungen sind gleichwertig: <b>identisch</b>.', 'هر دو معادله معادل اند: <b>منطبق</b>.'], ['Beide Gleichungen sind gleichwertig: <b>منطبق</b>.', 'هر دو معادله معادل اند: <b>منطبق</b>.'],
        ['Das System hat keine Lösung: <b>parallel</b> und verschieden.', 'سیستم حل ندارد: <b>موازی</b> و جدا.'], ['Das System hat keine Lösung: <b>موازی</b> und verschieden.', 'سیستم حل ندارد: <b>موازی</b> و جدا.'],
        ['Die linken Seiten sind keine Vielfachen: Die Ebenen <b>schneiden</b> sich in einer Geraden. ', 'طرف‌های چپ مضرب یک‌دیگر نیستند: مستوی‌ها یک‌دیگر را در یک خط مستقیم <b>قطع می‌کنند</b>. '],
        ['Gelöst: $', 'حل شد: $'], ['Schnittgerade: ', 'خط تقاطع: '], ['. Ganzzahliger Richtungsvektor: $', '. وکتور جهت با مختصه‌های تام: $'],
        ['Koordinatenweise: $', 'به تفکیک مختصه‌ها: $'], ['$, also $', '$، پس $'],
        // ebenenlage: fallbacks of the rules below
        ['Die linke Seite von $E_2$ ist das ', 'طرف چپ $E_2$ برابر است با '], ['-Fache der linken Seite von $E_1$. Rechts: $', ' ضرب طرف چپ $E_1$. طرف راست: $'],
        ['Freie Variable $', 'متحول آزاد $'], [' = t$, übrig bleibt für $', ' = t$؛ برای $'], ['$ und $', '$ و $'],
        // (end prs-15)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-15 mathegy11lk-prs:
        // ebenelim: the sentences with numbers in Dari word order (a Persian comma between the factors)
        [/Die Zeilen mit (.+?) und (\S+) multiplizieren und addieren\. Dann fallen die Parameter weg: \$r\$-Glieder \$/g, (m, a, b) =>
            'سطرها را با ' + a.replace(/, /g, '، ') + ' و ' + b + ' ضرب و جمع کنید. آن‌گاه پارامترها حذف می‌شوند: جمله‌های $r$: $'],
        [/\$\. Einsetzen von (\$Q\([^$]*\)\$): /g, (m, q) => '$. قرار دادن ' + q + ': '],
        [/In der Parameterform gehört \$Q\$ zu (\$r = [^$]*\$) und (\$s = [^$]*\$)\./g, (m, r, t) => 'در شکل پارامتری، $Q$ مربوط است به ' + r + ' و ' + t + '.'],
        [/(\$g\\colon \\vec\{x\} = [^$]*\$) in (\$[^$]*\$) einsetzen: \$/g, (m, g, e) => 'قرار دادن ' + g + ' در ' + e + ': $'],
        [/Genau eine Lösung (\$t = [^$]*\$): <b>Durchstoßpunkt \$S\(/g, (m, t) => 'پوره یک حل ' + t + ': <b>نقطهٔ عبور $S('],
        // ebenenlage: the factor sentence and the free variable in Dari word order
        [/Die linke Seite von \$E_2\$ ist das ([^ ]+)-Fache der linken Seite von \$E_1\$\. Rechts: /g, (m, q) => 'طرف چپ $E_2$ برابر است با ' + q + ' ضرب طرف چپ $E_1$. طرف راست: '],
        // ebenenlage: the solved line "Gelöst: $x = …$, $\;y = …$, $\;z = t$" with Persian commas between the formulas
        [/Gelöst: \$([^$]*)\$, \$\\;([^$]*)\$, \$\\;/g, (m, x, y) => 'حل شد: $' + x + '$، $\\;' + y + '$، $\\;'],
        [/Freie Variable \$([xyz]) = t\$, übrig bleibt für \$([xyz])\$ und \$([xyz])\$: /g, (m, k, i, j) => 'متحول آزاد $' + k + ' = t$؛ برای $' + i + '$ و $' + j + '$ باقی می‌ماند: '],
        // (end prs-15)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ]
});
