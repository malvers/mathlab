/* js/buch-prs/vektoren.js — Dari for the widgets of js/buch-vektoren.js.
 * Loaded by the Dari editions right after js/buch-vektoren.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('vektoren', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // the 3D stage and the coordinate inputs (module helpers, needed by every page with a 3D widget): points with semicolons, also the
        // bars between the inputs "( 2 | -1 | 1 )"; Vektor = وکتور (Afghan, not بردار), räumliches Koordinatensystem = سیستم کمیات وضعیهٔ فضایی
        'Räumliches Koordinatensystem': 'سیستم کمیات وضعیهٔ فضایی', 'Ziehen zum Drehen': 'برای چرخاندن بکشید', 'Beispiele:': 'مثال‌ها:', '|': ';',
        // raum-hero, raum3d (lb3-1): Ortsvektor = وکتور موقعیت, Verbindungsvektor = وکتور وصل‌کننده, Betrag = طول, Mittelpunkt = نقطهٔ وسط,
        // Nullvektor = وکتور صفر, Vielfaches = مضرب, Gegenvektor = وکتور مخالف
        'Räumliches Koordinatensystem mit einem Punkt und seinem Ortsvektor': 'سیستم کمیات وضعیهٔ فضایی با یک نقطه و وکتور موقعیت آن',
        'Punkte und Verbindungsvektor': 'نقطه‌ها و وکتور وصل‌کننده', 'Summe und Differenz': 'مجموع و تفاضل', 'Vielfaches': 'مضرب',
        'Was wird gezeigt?': 'چه چیزی نشان داده شود؟', 'Mittelpunkt M zeigen': 'نشان دادن نقطهٔ وسط M', 'Summe oder Differenz': 'مجموع یا تفاضل', 'Faktor $r$': 'ضریب $r$',
        // viereck3d (lb3-1): the words of gy5/gy6 (Raute = معین)
        'Parallelogramm': 'متوازی الاضلاع', 'Rechteck': 'مستطیل', 'Raute': 'معین', 'Quadrat': 'مربع', 'Trapez': 'ذوزنقه',
        // gerade3d, geradenlage (lb3-2): Stützvektor = وکتور تکیه, Richtungsvektor = وکتور جهت, Punktprobe = امتحان نقطه (prs-7),
        // Spurpunkt = نقطهٔ اثر (S_xy stays), identisch / parallel / schneidend / windschief = منطبق / موازی / متقاطع / متنافر
        'Parameter $t$': 'پارامتر $t$',
        'identisch': 'منطبق', 'parallel': 'موازی', 'schneidend': 'متقاطع', 'windschief': 'متنافر',
        // ebene3d (lb3-3): Ebene = مستوی, Spannvektoren = وکتورهای سازنده, Koordinatenform = شکل مختصاتی, Normalenvektor = وکتور نورمال
        'Ebene und Normalenvektor': 'مستوی و وکتور نورمال', 'Liegt der Punkt in E?': 'آیا نقطه در E قرار دارد؟', 'Gerade schneidet Ebene': 'خط مستقیم مستوی را قطع می‌کند',
        // (end prs-13)

        // book prs-14 mathegy12-prs:
        // (end prs-14)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // commas between two formulas of one line
        ['$, $\\vec{', '$، $\\vec{'], ['$, $s = ', '$، $s = '],
        // raum3d (lb3-1)
        ['Ortsvektoren $\\vec{OA} = ', 'وکتورهای موقعیت $\\vec{OA} = '], ['$ · Verbindungsvektor $\\vec{AB}', '$ · وکتور وصل‌کننده $\\vec{AB}'],
        ['Länge: $|\\vec{AB}|', 'طول: $|\\vec{AB}|'],
        ['Mittelpunkt: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, also $', 'نقطهٔ وسط: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$، پس $'],
        ['Subtrahieren heißt: den Gegenvektor $-\\vec{b}$ anhängen.', 'تفریق یعنی: وکتور مخالف $-\\vec{b}$ را وصل کنید.'],
        ['Addieren heißt: $\\vec{b}$ an die Spitze von $\\vec{a}$ hängen. Die Summe ist die Diagonale des Parallelogramms.',
            'جمع یعنی: $\\vec{b}$ را به نوک $\\vec{a}$ وصل کنید. مجموع، قطر متوازی الاضلاع است.'],
        ['Ein negativer Faktor dreht die Richtung um.', 'یک ضریب منفی جهت را برعکس می‌کند.'], ['Mit $r = 0$ entsteht der Nullvektor.', 'با $r = 0$ وکتور صفر به دست می‌آید.'],
        [' Die Länge wird mit $|r| = ', ' طول در $|r| = '], ['$ multipliziert: $|r', '$ ضرب می‌شود: $|r'],
        // viereck3d (lb3-1): "$ABCD$ ist ein <b>Quadrat</b>." → "$ABCD$ یک <b>مربع</b> است."
        ['$ und $|\\vec{AD}| \\approx ', '$ و $|\\vec{AD}| \\approx '], ['$: benachbarte Seiten gleich lang', '$: ضلع‌های مجاور هم‌طول اند'],
        ['$: rechter Winkel bei $A$', '$: زاویهٔ قایمه در $A$'], ['$: Diagonalen senkrecht zueinander', '$: قطرها بر یک‌دیگر عمود اند'],
        ['$: gegenüberliegende Seiten parallel und gleich lang', '$: ضلع‌های مقابل موازی و هم‌طول اند'],
        ['kein ebenes Viereck: Die vier Punkte liegen nicht in einer Ebene.', 'چهارضلعی مستوی نیست: چهار نقطه در یک مستوی قرار ندارند.'],
        ['ein <b>Quadrat</b>', 'یک <b>مربع</b> است'], ['ein <b>Rechteck</b>', 'یک <b>مستطیل</b> است'], ['eine <b>Raute</b>', 'یک <b>معین</b> است'],
        ['ein <b>Parallelogramm</b>', 'یک <b>متوازی الاضلاع</b> است'], ['ein <b>Trapez</b> (ein Paar paralleler Seiten)', 'یک <b>ذوزنقه</b> است (یک جوره ضلع موازی)'],
        ['ein allgemeines Viereck', 'یک چهارضلعی عمومی است'], ['$ABCD$ ist ', '$ABCD$ '],
        // gerade3d (lb3-2)
        ['Der Richtungsvektor darf nicht der Nullvektor sein.', 'وکتور جهت نباید وکتور صفر باشد.'],
        ['Punktprobe für $Q(', 'امتحان نقطه برای $Q('], ['Alle Zeilen liefern $t = ', 'همهٔ سطرها می‌دهند $t = '], ['$, also <b>$Q \\in g$</b>.', '$، پس <b>$Q \\in g$</b>.'],
        ['Die Zeilen liefern verschiedene Werte für $t$, also <b>$Q \\notin g$</b>.', 'سطرها قیمت‌های مختلف برای $t$ می‌دهند، پس <b>$Q \\notin g$</b>.'],
        ['Spurpunkte: ', 'نقطه‌های اثر: '],
        // geradenlage (lb3-2)
        ['Richtungsvektoren dürfen nicht der Nullvektor sein.', 'وکتورهای جهت نباید وکتور صفر باشند.'],
        ['Die Richtungsvektoren sind parallel ($\\vec{v} = ', 'وکتورهای جهت موازی اند ($\\vec{v} = '],
        ['Der Stützpunkt $Q$ liegt auf $g$: <b>identisch</b>.', 'نقطهٔ تکیهٔ $Q$ روی $g$ است: <b>منطبق</b>.'],
        ['Der Stützpunkt $Q$ liegt nicht auf $g$: <b>echt parallel</b>.', 'نقطهٔ تکیهٔ $Q$ روی $g$ نیست: <b>موازی و جدا</b>.'],
        ['Nicht parallel. Gleichsetzen ergibt $t = ', 'موازی نیستند. مساوی قرار دادن می‌دهد $t = '],
        ['$: <b>schneidend</b> im Punkt $S(', '$: <b>متقاطع</b> در نقطهٔ $S('],
        ['Nicht parallel und das Gleichungssystem hat keine Lösung: <b>windschief</b>. Kürzester Abstand (rot gestrichelt) $\\approx ',
            'موازی نیستند و سیستم معادلات حل ندارد: <b>متنافر</b>. کوتاه‌ترین فاصله (خط‌چین سرخ) $\\approx '],
        // ebene3d (lb3-3)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel, sie spannen keine Ebene auf.', '$\\vec{u}$ و $\\vec{v}$ موازی اند و یک مستوی نمی‌سازند.'],
        ['Normalenvektor $\\vec{n} = ', 'وکتور نورمال $\\vec{n} = '], ['$ · Koordinatenform: $', '$ · شکل مختصاتی: $'],
        ['Spurpunkte mit den Achsen: ', 'نقطه‌های اثر با محورها: '], ['Punktprobe: $', 'امتحان نقطه: $'], ['$: <b>$Q$ liegt in $E$</b>.', '$: <b>$Q$ در $E$ قرار دارد</b>.'],
        ['$: <b>$Q$ liegt nicht in $E$</b>. Abstand $\\approx ', '$: <b>$Q$ در $E$ قرار ندارد</b>. فاصله $\\approx '],
        [': Die Gerade ist parallel zur Ebene ', ': خط مستقیم با مستوی موازی است '], ['und liegt in ihr.', 'و در آن قرار دارد.'], ['und schneidet sie nicht.', 'و آن را قطع نمی‌کند.'],
        ['Einsetzen von $g$ in $E$: $t = ', 'قرار دادن $g$ در $E$: $t = '], ['$, Schnittpunkt $S(', '$، نقطهٔ تقاطع $S('], [' · Schnittwinkel: $', ' · زاویهٔ تقاطع: $'],
        // (end prs-13)

        // book prs-14 mathegy12-prs:
        // (end prs-14)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // the coordinate inputs: aria-label "Vektor a, x-Koordinate" / "Punkt A, y-Koordinate"
        [/^(Vektor|Punkt) (\S+), ([xyz])-Koordinate$/, (m, w, n, ax) => (w === 'Vektor' ? 'وکتور ' : 'نقطهٔ ') + n + '، مختصهٔ ' + ax],
        // the scalar product keeps the German ∘ (\circ): the Dari pages draw \cdot as ×, which would read as a cross product
        // gerade3d (lb3-2): "Spurpunkte: keine" (the rules run before the phrases)
        [/Spurpunkte: keine(?![a-zäöüß])/g, 'نقطه‌های اثر: ندارد'],
        // (end prs-13)

        // book prs-14 mathegy12-prs:
        // (end prs-14)
    ]
});
