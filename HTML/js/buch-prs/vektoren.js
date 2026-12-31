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
        // skalarprodukt, kreuzprodukt (lb7-1): Skalarprodukt = ضرب سکالری (the German ∘ stays), Vektorprodukt = ضرب وکتوری,
        // spitzer / stumpfer Winkel = زاویهٔ حاده / منفرجه (gy5), Flächeneinheit = واحد مساحت
        'spitzer Winkel': 'زاویهٔ حاده', 'orthogonal': 'عمود', 'stumpfer Winkel': 'زاویهٔ منفرجه',
        'Mit dem Nullvektor gibt es keinen Winkel.': 'با وکتور صفر هیچ زاویه‌ای وجود ندارد.',
        'zwei Vektoren': 'دو وکتور', 'Dachfläche': 'مساحت بام', 'in der x-y-Ebene': 'در مستوی x-y', 'Dreieck': 'مثلث', 'Welche Fläche?': 'کدام سطح؟',
        // pyramide (lb7-2): Grundfläche G, Mantel M, Oberfläche O = مساحت قاعده، سطح جانبی، مساحت تمام سطوح (os8; the German letters stay)
        'Pyramide': 'هرم', 'Prisma (schief möglich)': 'منشور (مایل هم ممکن است)', 'Körper': 'جسم', 'Grundkante $a$': 'ضلع قاعده $a$', 'Höhe $h$': 'ارتفاع $h$',
        'Verschiebung der Spitze in $x$': 'انتقال رأس در جهت $x$',
        // winkel3d (lb7-2): Schnittwinkel = زاویهٔ تقاطع, Nebenwinkel = زاویهٔ مجاور, Projektion = تصویر
        'Gerade – Gerade': 'خط مستقیم – خط مستقیم', 'Gerade – Ebene': 'خط مستقیم – مستوی', 'Ebene – Ebene': 'مستوی – مستوی', 'spitz': 'حاده',
        'stumpfe Vektoren': 'وکتورها با زاویهٔ منفرجه', 'senkrecht': 'عمود', 'schräg': 'مایل', 'Dach und Boden': 'بام و زمین', 'Welcher Winkel?': 'کدام زاویه؟',
        'Der Nullvektor hat keine Richtung, er liefert keinen Winkel.': 'وکتور صفر جهت ندارد و هیچ زاویه‌ای نمی‌دهد.',
        // lot3d (lb7-3, lb8-1): Lotgerade = خط عمود, Lotfußpunkt = پای عمود, Spiegelpunkt = نقطهٔ انعکاس
        'Punkt über E': 'نقطه بالای E', 'Ursprung': 'مبدأ', 'Punkt unter E': 'نقطه زیر E', 'Punkt in E': 'نقطه در E', 'Spiegelpunkt P′ zeigen': 'نشان دادن نقطهٔ انعکاس P′',
        'Konstante $d$ in $\\vec{n} \\circ \\vec{x} = d$': 'ثابت $d$ در $\\vec{n} \\circ \\vec{x} = d$',
        'Der Normalenvektor darf nicht der Nullvektor sein.': 'وکتور نورمال نباید وکتور صفر باشد.',
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // zentralprojektion (mathe12, mathefos12): Zentralprojektion = تصویر مرکزی, Fluchtpunkt = نقطهٔ گریز, Horizont = افق, Bildebene = مستوی تصویر
        'Abstand des Auges $a$': 'فاصلهٔ چشم $a$', 'Horizont': 'افق',
        'Zieh den Fluchtpunkt V. Er liegt auf dem Horizont in Augenhöhe.': 'نقطهٔ گریز V را بکشید. این نقطه روی افق در ارتفاع چشم قرار دارد.',
        // (end prs-18)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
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
        // commas between two formulas of one line (also "$, also $")
        ['$, $', '$، $'], ['$, also $', '$، پس $'],
        // skalarprodukt (lb7-1)
        [' (stumpf: das Skalarprodukt ist negativ)', ' (منفرجه: ضرب سکالری منفی است)'], [' (spitz: das Skalarprodukt ist positiv)', ' (حاده: ضرب سکالری مثبت است)'],
        [' (parallel, gleiche Richtung)', ' (موازی، هم‌جهت)'],
        // kreuzprodukt (lb7-1): the area keeps the German A
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel: Das Vektorprodukt ist der Nullvektor, sie spannen keine Fläche auf.',
            '$\\vec{u}$ و $\\vec{v}$ موازی اند: ضرب وکتوری وکتور صفر است و آن‌ها هیچ سطحی نمی‌سازند.'],
        ['Probe: $(\\vec{u} \\times \\vec{v})', 'امتحان: $(\\vec{u} \\times \\vec{v})'], ['$ und $(\\vec{u} \\times \\vec{v}) \\circ \\vec{v} = ', '$ و $(\\vec{u} \\times \\vec{v}) \\circ \\vec{v} = '],
        ['$: Das Vektorprodukt steht senkrecht auf beiden Vektoren', '$: ضرب وکتوری بر هر دو وکتور عمود است'], [' (im Bild verkürzt gezeichnet)', ' (در تصویر کوتاه‌تر رسم شده است)'],
        ['Dreieck: $A = \\tfrac12\\,|', 'مثلث: $A = \\tfrac12\\,|'], ['Parallelogramm: $A = |', 'متوازی الاضلاع: $A = |'], [' Flächeneinheiten', ' واحد مساحت'],
        // pyramide (lb7-2)
        ['Grundfläche $G = ', 'مساحت قاعده $G = '], ['$, Spitze $S(', '$، رأس $S('], ['$, Höhe $h = ', '$، ارتفاع $h = '], ['$ (rot)', '$ (سرخ)'], ['Volumen $V = ', 'حجم $V = '],
        ['$ · Mantel (4 Dreiecke, je $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx ', '$ · سطح جانبی (4 مثلث، هر کدام $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx '],
        ['Oberfläche $O = ', 'مساحت تمام سطوح $O = '],
        ['$ · Verschiebst du die Spitze waagerecht, bleibt das Volumen gleich, der Mantel nicht.', '$ · اگر رأس را به طور افقی انتقال دهید، حجم ثابت می‌ماند، ولی سطح جانبی نه.'],
        ['$, Verschiebung der Deckfläche $\\vec{w} = ', '$، انتقال سطح بالایی $\\vec{w} = '],
        ['$ (Prinzip von Cavalieri: auch schief) · Mantel (4 Parallelogramme, je $|\\vec{a} \\times \\vec{w}|$) $\\approx ',
            '$ (اصل کاوالیری: برای منشور مایل هم) · سطح جانبی (4 متوازی الاضلاع، هر کدام $|\\vec{a} \\times \\vec{w}|$) $\\approx '],
        // winkel3d (lb7-2)
        ['Die Richtungsvektoren sind parallel: Die Geraden sind parallel oder identisch, sie schneiden sich nicht unter einem Winkel.',
            'وکتورهای جهت موازی اند: خط‌ها موازی یا منطبق اند و یک‌دیگر را زیر هیچ زاویه‌ای قطع نمی‌کنند.'],
        ['Die Vektoren selbst schließen $', 'خود وکتورها زاویهٔ $'],
        ['$ ein, also einen stumpfen Winkel. Die Geraden bilden den spitzen Nebenwinkel $180^\\circ - ', '$ را می‌سازند، یعنی یک زاویهٔ منفرجه. خط‌ها زاویهٔ مجاور حادهٔ $180^\\circ - '],
        ['$; dafür steht der Betrag im Zähler.', '$ را می‌سازند؛ به همین دلیل قیمت مطلقه در صورت است.'],
        ['Das Skalarprodukt ist $0$: Die Geraden schneiden sich senkrecht.', 'ضرب سکالری $0$ است: خط‌ها یک‌دیگر را به طور عمود قطع می‌کنند.'],
        ['Das Skalarprodukt ist positiv, der Winkel zwischen den Vektoren ist schon spitz.', 'ضرب سکالری مثبت است و زاویهٔ میان وکتورها همین حالا حاده است.'],
        ['Winkel zwischen $\\vec{u}$ und dem Normalenvektor: $\\cos\\alpha = ', 'زاویه میان $\\vec{u}$ و وکتور نورمال: $\\cos\\alpha = '],
        ['Der Winkel zur Ebene ergänzt ihn zu $90^\\circ$: $\\sin\\varphi = ', 'زاویه با مستوی آن را تا $90^\\circ$ تکمیل می‌کند: $\\sin\\varphi = '],
        ['. Das Skalarprodukt ist $0$: $g$ ist parallel zu $E$ oder liegt in $E$.', '. ضرب سکالری $0$ است: $g$ با $E$ موازی است یا در $E$ قرار دارد.'],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$.', '. $\\vec{u}$ مضربی از $\\vec{n}$ است: $g$ بر $E$ عمود است.'],
        ['. Gelb gestrichelt: die Projektion von $g$ in die Ebene.', '. خط‌چین زرد: تصویر $g$ روی مستوی.'],
        ['Die Normalenvektoren sind parallel: Die Ebenen sind parallel oder identisch.', 'وکتورهای نورمال موازی اند: مستوی‌ها موازی یا منطبق اند.'],
        ['Weiß: die Schnittgerade $s$ mit dem Richtungsvektor $\\vec{n}_1 \\times \\vec{n}_2 = ', 'سفید: خط تقاطع $s$ با وکتور جهت $\\vec{n}_1 \\times \\vec{n}_2 = '],
        ['$. Gemessen wird der Winkel senkrecht zu ihr, zwischen den beiden farbigen Linien in den Ebenen.', '$. زاویه عمود بر آن، میان دو خط رنگی در مستوی‌ها، اندازه می‌شود.'],
        // lot3d (lb7-3, lb8-1)
        ['$ · Lotgerade $l\\colon \\vec{x} = ', '$ · خط عمود $l\\colon \\vec{x} = '], ['$l$ in $E$ einsetzen: $', 'قرار دادن $l$ در $E$: $'], ['$ · Lotfußpunkt $F(', '$ · پای عمود $F('],
        ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$.', '$t = 0$: نقطهٔ $P$ خودش در مستوی قرار دارد و فاصلهٔ آن $0$ است.'],
        ['Abstand: $|\\vec{PF}| = |t| \\cdot |\\vec{n}| = ', 'فاصله: $|\\vec{PF}| = |t| \\cdot |\\vec{n}| = '], ['$ · ohne Lotfußpunkt: $\\dfrac{|', '$ · بدون پای عمود: $\\dfrac{|'],
        ['Spiegelpunkt: $t$ verdoppeln, $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$, also $P\'(', 'نقطهٔ انعکاس: $t$ را دو برابر کنید، $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$، پس $P\'('],
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // zentralprojektion (mathe12, mathefos12)
        [' Fluchtlinien zeigen', ' نمایش خط‌های گریز'],
        ['Zentralprojektion eines Quaders und einer Pfostenreihe mit Fluchtpunkt', 'تصویر مرکزی یک مکعب مستطیل و یک قطار پایه‌ها با نقطهٔ گریز'],
        ['Fluchtpunkt $V(', 'نقطهٔ گریز $V('], [')$ · Bildebene vor dem Quader, Auge im Abstand $a = ', ')$ · مستوی تصویر پیش روی مکعب مستطیل، چشم به فاصلهٔ $a = '], ['$ davor', '$ پیش روی آن'],
        ['Alle Kanten, die in die Tiefe laufen, treffen sich in $V$. Kanten parallel zur Bildebene bleiben parallel und behalten ihr Verhältnis.',
        'همهٔ ضلع‌هایی که به عمق می‌روند در $V$ به هم می‌رسند. ضلع‌های موازی با مستوی تصویر موازی می‌مانند و نسبت خود را نگه می‌دارند.'],
        ['Ein Pfosten in der Tiefe $z$ erscheint mit dem Faktor $\\dfrac{a}{a + z}$: bei $z = 8$ also $\\dfrac{', 'یک پایه در عمق $z$ با ضریب $\\dfrac{a}{a + z}$ دیده می‌شود: برای $z = 8$ یعنی $\\dfrac{'],
        ['$ so hoch wie vorn.', '$ برابر بلندی پایهٔ پیشین.'],
        // (end prs-18)

        // book prs-21 mathe13-prs:
        // lot3d: the rule turns "2t \cdot \vec{n}" into \mathbin{\cdotp} before the phrases run
        ['Spiegelpunkt: $t$ verdoppeln, $\\vec{OP\'} = \\vec{OP} + 2t \\mathbin{\\cdotp} \\vec{n}$, also $P\'(', 'نقطهٔ انعکاس: $t$ را دو برابر کنید، $\\vec{OP\'} = \\vec{OP} + 2t \\mathbin{\\cdotp} \\vec{n}$، پس $P\'('],
        // (end prs-21)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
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

        // book prs-18 mathegy12lk-prs:
        // (end prs-18)

        // book prs-21 mathe13-prs:
        // a number times a vector (and the dot notation of the scalar product) in the widget TeX: \mathbin{\cdotp}, because the
        // Dari pages draw \cdot as × (KaTeX macro), which reads as a cross product (gerade3d, geradenlage, ebene3d, lot3d …)
        // only after a number or t, r, s (matrices times vectors of gy11lk/bgy13lk keep their \cdot and their phrases)
        [/((?:[$=+] |\$)(?:-?[\d{},]+|\d*[trs])) \\cdot (?=\\begin\{pmatrix\}|\\vec)/g, '$1 \\mathbin{\\cdotp} '],
        // (end prs-21)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ]
});
