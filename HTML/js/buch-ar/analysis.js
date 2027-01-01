/* js/buch-ar/analysis.js — Arabic for the widgets of js/buch-analysis.js.
 * Loaded by the Arabic editions right after js/buch-analysis.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/analysis.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('analysis', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // grenzwert (lb1-1): Grenzwert = النهاية, waagerechte / senkrechte / schiefe Asymptote = خط مقارب أفقي / رأسي / مائل,
        // Loch (hebbare Lücke) = ثغرة (قابلة للإزالة), Annäherung = الاقتراب
        'Annäherung, Schritt $k$': 'الاقتراب، الخطوة $k$', 'Graph mit Annäherung an einen Grenzwert': 'تمثيل بياني يقترب من نهاية',
        'Annäherung:': 'الاقتراب:', 'Richtung': 'الاتجاه',
        // sekante, ableitungsgraph (lb1-2): Sekante = القاطع, Tangente = المماس, Steigung = الميل, Ableitung = المشتقة, f′ = «f شرطة»
        'Abstand $h$ von $P$ zu $Q$': 'المسافة $h$ من $P$ إلى $Q$', 'Tangente zeigen': 'إظهار المماس', 'Tangente ausblenden': 'إخفاء المماس',
        'Sekante durch P und Q nähert sich der Tangente': 'القاطع المارّ بـ P وQ يقترب من المماس',
        'Ganzen Graphen von f′ zeigen': 'إظهار التمثيل البياني الكامل لـ f′', 'Spur löschen': 'مسح الأثر',
        'Oben: f mit Tangente. Ziehe den Punkt P. Unten: Jede Tangentensteigung wird zu einem Punkt des Graphen von f′.':
            'في الأعلى: f مع المماس. اسحب النقطة P. في الأسفل: يصبح كل ميل للمماس نقطة على التمثيل البياني لـ f′.',
        'Graph von f mit Tangente': 'التمثيل البياني لـ f مع المماس', 'Graph der Ableitung f Strich': 'التمثيل البياني للمشتقة f شرطة',
        // ableiten (lb1-3): ableiten = اشتق («اشتق»), Potenz = القوة, Wurzel = الجذر, Produkt = حاصل الضرب
        'Potenzen': 'القوى', 'Summen': 'المجاميع', 'Wurzeln und Brüche': 'الجذور والكسور', 'eˣ und sin x': 'eˣ وsin x', 'Produkte': 'حواصل الضرب',
        'Gemischt': 'مختلط', 'Aufgabenart': 'نوع التمرين', 'z. B. 6x^2 - 2 oder cos x': 'مثلًا 6x^2 - 2 أو cos x', 'Lösung': 'الحل',
        'Neue Aufgabe': 'تمرين جديد',
        // tangente (lb1-3): Normale = الناظم, Berührpunkt = نقطة التماس
        'Tangente und Normale an einen Graphen': 'المماس والناظم لتمثيل بياني',
        // kurve (lb1-4): Hochpunkt / Tiefpunkt = نقطة عظمى / صغرى (ar-8), Wendepunkt = نقطة انعطاف, Sattelpunkt = نقطة سرج,
        // Intervall = الفترة; the letters H, T, W on the canvas stay (German initials, named once in lb1-4)
        '$a$ (vor $x^3$)': '$a$ (معامل $x^3$)', '$b$ (vor $x^2$)': '$b$ (معامل $x^2$)', '$c$ (vor $x$)': '$c$ (معامل $x$)',
        'Zeige auch:': 'أظهر أيضًا:', 'nur f': 'f فقط', 'f′ und f″': 'f′ وf″', 'Ableitungen zeigen': 'إظهار المشتقات',
        'Graph einer Funktion dritten Grades mit Extrem- und Wendepunkten': 'التمثيل البياني لدالة من الدرجة الثالثة مع نقاط قصوى ونقاط انعطاف',
        'Intervall': 'الفترة', 'konstant': 'ثابتة', 'steigt ↗': 'متزايدة ↗', 'fällt ↘': 'متناقصة ↘',
        // bruchfunktion (lb1-4): Polstelle = قطب, (hebbare) Lücke = ثغرة (قابلة للإزالة), Zählergrad = درجة البسط, Vorzeichenwechsel = تغيّر الإشارة
        'Polstelle': 'القطب', 'Lücke': 'ثغرة', 'ohne Vorzeichenwechsel': 'دون تغيّر الإشارة', 'schiefe Asymptote': 'خط مقارب مائل',
        'Beispiele:': 'أمثلة:', 'Zähler:': 'البسط:', 'Nenner:': 'المقام:', 'Grad 0': 'الدرجة 0', 'Grad 1': 'الدرجة 1', 'Grad 2': 'الدرجة 2',
        'Grad des Zählers': 'درجة البسط', 'Grad des Nenners': 'درجة المقام', 'Faktor $k$': 'العامل $k$',
        'Graph einer gebrochenrationalen Funktion mit Polstellen, Lücken und Asymptoten': 'التمثيل البياني لدالة نسبية مع أقطاب وثغرات وخطوط مقاربة',
        // steckbrief (lb1-5): Funktion aus Bedingungen = دالة من شروط, Ansatz = الصيغة المفترضة, Probe = التحقق
        'Parabel durch 3 Punkte': 'قطع مكافئ يمرّ بـ 3 نقاط', 'Kubisch: Extrempunkt + 2 Punkte': 'تكعيبية: نقطة قصوى + نقطتان',
        'Kubisch: Wendepunkt mit Tangente + Punkt': 'تكعيبية: نقطة انعطاف مع المماس + نقطة', 'Bedingungen': 'الشروط',
        'Steigung im Wendepunkt $m$': 'الميل عند نقطة الانعطاف $m$', 'Funktion aus Bedingungen': 'دالة من شروط',
        // optimieren (lb1-5): Zielfunktion = دالة الهدف, Schachtel = علبة, Dose = علبة معدنية, Blech = الصفيح; the letters V, O, A stay;
        // units as the Mashreq books (سم، م; the axis labels short: «x (سم)») ('Zaun an der Mauer' and 'A in m²' are in funktionen.js, loaded on lb1-5)
        'Schachtel': 'علبة', 'Dose': 'علبة معدنية', 'Problem': 'المسألة', 'Zielfunktion': 'دالة الهدف', 'Lösung mit der Ableitung': 'الحل بالمشتقة',
        'x in cm': 'x (سم)', 'V in cm³': 'V (سم³)', 'r in cm': 'r (سم)', 'O in cm²': 'O (سم²)', 'x in m': 'x (م)',
        'Karton mit ausgeschnittenen Ecken': 'لوح كرتون مقصوص الزوايا', 'Zylindrische Dose': 'علبة أسطوانية', 'Gehege an einer Mauer': 'حظيرة بجانب جدار',
        'Mauer': 'جدار', '30 cm': '30 سم', '20 cm': '20 سم',
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // integrieren (lb5-1): Stammfunktion = الدالة الأصلية, lineare Verkettung = التركيب مع دالة خطية; the other kinds are ar-13's
        'Lineare Verkettung': 'تركيب مع دالة خطية', 'z. B. x^3/3 - 2x oder -cos(2x)/2': 'مثلًا x^3/3 - 2x',
        // abstandmin (lb8-1): Abstandsfunktion = دالة المسافة, Lotfußpunkt = موقع العمود, Schieber = المنزلق
        'Gerade': 'مستقيم', 'Wurzelkurve': 'منحنى الجذر', 'Kurve:': 'المنحنى:', '$x$-Koordinate von $Q$': 'الإحداثي $x$ للنقطة $Q$',
        'Zieh den Punkt P. Der Schieber bewegt Q auf der Kurve, unten wächst und schrumpft der Abstand d(x).':
            'اسحب النقطة P. المنزلق يحرّك Q على المنحنى، وفي الأسفل تكبر المسافة d(x) وتصغر.',
        'Kurve, Punkt P und der Punkt Q auf der Kurve mit ihrem Abstand': 'منحنى ونقطة P ونقطة Q على المنحنى مع المسافة بينهما',
        'Abstandsfunktion d(x) mit ihrem Minimum': 'دالة المسافة d(x) مع قيمتها الصغرى',
        // schar, geradenschar (lb8-2): Funktionenschar = عائلة دوال, Geradenschar = عائلة مستقيمات, Ortskurve = منحنى المحل الهندسي,
        // Geradenbüschel = حزمة مستقيمات; the letters H, T on the canvas stay (named in lb1-4 of GY 11)
        'Funktionenschar mit Ortskurve': 'عائلة دوال مع منحنى المحل الهندسي', 'Parameter $a$': 'المعلَمة $a$', 'Ortskurve der Extrempunkte zeigen': 'إظهار منحنى المحل الهندسي للنقاط القصوى',
        'Büschel': 'حزمة مستقيمات', 'Parallelen': 'مستقيمات متوازية', 'Gerade und Parabel': 'مستقيم وقطع مكافئ', 'Geradenschar': 'عائلة مستقيمات',
        'Geradenschar mit der hervorgehobenen Geraden für den gewählten Parameter': 'عائلة مستقيمات مع إبراز المستقيم الخاص بالمعلَمة المختارة',
        'Funktionenschar': 'عائلة دوال',
        // (end ar-14)

        // book ar-19 mathe12-ar:
        // efunktion (FOS 12 lb2-1, lb4-2): Basis (of a power) = الأساس, Zinseszins = الفائدة المركّبة (finanz), verzinsen = حساب الفائدة
        'Welche Basis?': 'أي أساس؟', 'Zinseszins': 'الفائدة المركّبة', 'Was wird gezeigt?': 'ماذا يُعرض؟',
        'Exponentialfunktionen und die Eulersche Zahl e': 'الدوال الأسّية وعدد أويلر e', 'a = e setzen': 'ضع a = e',
        'im Exponenten $b$': 'في الأُس $b$', 'Verschiebung $c$': 'الإزاحة $c$', 'Verzinsung': 'حساب الفائدة',
        'jährlich': 'سنويًا', 'halbjährlich': 'كل نصف سنة', 'vierteljährlich': 'كل ربع سنة', 'monatlich': 'شهريًا',
        'wöchentlich': 'أسبوعيًا', 'täglich': 'يوميًا', 'stündlich': 'كل ساعة', 'minütlich': 'كل دقيقة',
        // gewinn (FOS 12 wb3): Kosten / Erlös / Gewinn = التكاليف / الإيراد / الربح, Gewinnschwelle / -grenze = عتبة الربح / حدّ الربح, Stück = قطعة
        'Verkaufspreis $p$ (€ pro Stück)': 'سعر البيع $p$ (يورو للقطعة)', 'x in Stück': 'x بالقطع', '€': 'يورو',
        'Kosten, Erlös und Gewinn': 'التكاليف والإيراد والربح',
        // (end ar-19)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // grenzwert (lb1-1)
        ['$x$ links', '$x$ من اليسار'], ['$x$ rechts', '$x$ من اليمين'],
        ['links gegen $-\\infty$, rechts gegen $+\\infty$: kein Grenzwert, senkrechte Asymptote $x = 1$',
            'من اليسار نحو $-\\infty$، ومن اليمين نحو $+\\infty$: لا توجد نهاية، خط مقارب رأسي $x = 1$'],
        ['wächst über alle Grenzen: $f(x) \\to \\infty$, kein Grenzwert', 'تكبر بلا حدود: $f(x) \\to \\infty$، لا توجد نهاية'],
        ['An der Stelle $x = 1$ ist $f$ nicht definiert, der Graph hat dort ein Loch. Der Grenzwert existiert trotzdem: Kürzen gibt $',
            'الدالة $f$ غير معرّفة عند النقطة $x = 1$، وللتمثيل البياني هناك ثغرة. ومع ذلك توجد النهاية: الاختصار يعطي $'],
        ['Bei $x = 0$ ist $f$ nicht definiert. Die Werte kommen trotzdem beliebig nah an 1 heran.', 'الدالة $f$ غير معرّفة عند $x = 0$. ومع ذلك تقترب القيم من 1 كما نشاء.'],
        ['Der Graph pendelt um die $x$-Achse, die Ausschläge werden immer kleiner.', 'يتأرجح التمثيل البياني حول محور $x$، والتأرجحات تصغر باستمرار.'],
        ['Waagerechte Asymptote: $y = ', 'خط مقارب أفقي: $y = '],
        // sekante, ableitungsgraph (lb1-2)
        ['$ mit $h = ', '$ مع $h = '], ['$, $Q', '$، $Q'], ['Sekantensteigung (Differenzenquotient): $', 'ميل القاطع (معدل التغيّر المتوسط): $'],
        ['Tangentensteigung: $f', 'ميل المماس: $f'], ['· Für $h \\to 0$ wird aus der Sekante die Tangente.', '، وعندما $h \\to 0$ يصبح القاطع مماسًا.'],
        ['· Mach $h$ kleiner.', '، صغّر $h$.'], ['$ · Steigung in $P', '$، الميل عند $P'],
        // ableiten (lb1-3): the tips of the derivative tasks (module helpers TASKS; Potenz- / Faktor- / Summen- / Produktregel =
        // قاعدة القوة / قاعدة العامل الثابت / قاعدة المجموع / قاعدة الضرب)
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', 'قاعدة القوة $(x^n)\' = n\\,x^{n-1}$ وقاعدة العامل الثابت: العامل يبقى كما هو.'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', 'قاعدة المجموع: يُشتق كل حدّ على حدة. والحدّ الثابت يختفي.'],
        ['$\\sqrt{x} = x^{\\frac12}$, also $(\\sqrt{x})\' = \\tfrac12 x^{-\\frac12} = \\dfrac{1}{2\\sqrt{x}}$.', '$\\sqrt{x} = x^{\\frac12}$، إذن $(\\sqrt{x})\' = \\tfrac12 x^{-\\frac12} = \\dfrac{1}{2\\sqrt{x}}$.'],
        ['$\\tfrac{1}{x} = x^{-1}$, also $(x^{-1})\' = -x^{-2} = -\\dfrac{1}{x^2}$.', '$\\tfrac{1}{x} = x^{-1}$، إذن $(x^{-1})\' = -x^{-2} = -\\dfrac{1}{x^2}$.'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', 'قاعدة القوة صحيحة أيضًا للأُسس النسبية: '],
        ['$\\tfrac{1}{x^2} = x^{-2}$, also $(x^{-2})\' = -2x^{-3}$.', '$\\tfrac{1}{x^2} = x^{-2}$، إذن $(x^{-2})\' = -2x^{-3}$.'],
        ['$(\\mathrm{e}^x)\' = \\mathrm{e}^x$ und $(\\sin x)\' = \\cos x$.', '$(\\mathrm{e}^x)\' = \\mathrm{e}^x$ و$(\\sin x)\' = \\cos x$.'],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', 'قاعدة المجموع؛ مشتقة $\\mathrm{e}^x$ هي $\\mathrm{e}^x$ نفسها.'],
        ['$(\\sin x)\' = \\cos x$, und $(c \\cdot x)\' = c$.', '$(\\sin x)\' = \\cos x$، و$(c \\cdot x)\' = c$.'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit ', 'قاعدة الضرب $(u \\cdot v)\' = u\'v + uv\'$ مع '], ['Produktregel mit $u = ', 'قاعدة الضرب مع $u = '],
        ['$, $v = ', '$، $v = '], ['$, $u\' = ', '$، $u\' = '], ['$, $v\' = ', '$، $v\' = '],
        // ableiten (lb1-3): the widget
        ['Leite ab: $f(x) = ', 'اشتق: $f(x) = '], ['Das kann ich nicht lesen. Schreibe zum Beispiel ', 'لا أستطيع قراءة هذا. اكتب مثلًا '],
        ['<b>Richtig!</b>', '<b>صحيح!</b>'], ['Noch nicht. Tipp: ', 'ليس بعد. تلميح: '],
        // tangente (lb1-3)
        ['$ · Berührpunkt $P', '$، نقطة التماس $P'], ['$, $m_t = ', '$، $m_t = '], ['$, $f\'(x) = ', '$، $f\'(x) = '], ['$, $f\'\'(x) = ', '$، $f\'\'(x) = '],
        ['Tangente: $', 'المماس: $'], ['Normale (senkrecht zur Tangente, $m_n = -\\tfrac{1}{m_t}$): $', 'الناظم (عمودي على المماس، $m_n = -\\tfrac{1}{m_t}$): $'],
        // kurve (lb1-4)
        ['Hochpunkt $H', 'نقطة عظمى $H'], ['Tiefpunkt $T', 'نقطة صغرى $T'], ['keine Extrempunkte', 'لا توجد نقاط قصوى'],
        [' · Sattelpunkt bei $x = ', '، نقطة سرج عند $x = '], ['Wendepunkt $W', 'نقطة انعطاف $W'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$: هناك $f\'\'(x) = 0$ والميل أصغر ما يكون.'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$: هناك $f\'\'(x) = 0$ والميل أكبر ما يكون.'],
        ['Für $a = 0$ ist $f$ eine Parabel (oder Gerade) ohne Wendepunkt.', 'عندما $a = 0$ تكون $f$ قطعًا مكافئًا (أو مستقيمًا) دون نقطة انعطاف.'],
        // bruchfunktion (lb1-4)
        ['Nullstelle des Zählers $z_', 'صفر البسط $z_'], ['Nullstelle des Nenners $p_', 'صفر المقام $p_'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist ', 'بعد الاختصار لا يبقى $x$ في المقام: التمثيل البياني '],
        // qa: in the widget's <p> the funktionen rule "Der Graph ist … .</p>" takes the end of the sentence first, so the start needs its own piece
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: ', 'بعد الاختصار لا يبقى $x$ في المقام: '],
        ['eine waagerechte Gerade', 'مستقيم أفقي'], ['eine Gerade', 'مستقيم'],
        ['Zählergrad kleiner als Nennergrad: waagerechte Asymptote $y = 0$, die $x$-Achse.', 'درجة البسط أصغر من درجة المقام: خط مقارب أفقي $y = 0$، وهو محور $x$.'],
        ['Zählergrad gleich Nennergrad: waagerechte Asymptote $y = ', 'درجة البسط تساوي درجة المقام: خط مقارب أفقي $y = '],
        ['$ (Quotient der Leitkoeffizienten).', '$ (خارج قسمة المعاملين الرئيسيين).'],
        ['Zählergrad um 1 größer: Polynomdivision ergibt $f(x) = ', 'درجة البسط أكبر بواحد: قسمة كثيرات الحدود تعطي $f(x) = '],
        ['}$, schiefe Asymptote $y = ', '}$، خط مقارب مائل $y = '], ['Kürzen: $f(x) = ', 'الاختصار: $f(x) = '], ['$ für $x \\neq ', '$ عندما $x \\neq '],
        ['$ · hebbare Lücken', '$، ثغرات قابلة للإزالة'], ['$ · hebbare Lücke', '$، ثغرة قابلة للإزالة'],
        ['Nullstellen: ', 'الأصفار: '], [' · Polstellen: ', '، الأقطاب: '],
        ['$ mit Vorzeichenwechsel', '$ مع تغيّر الإشارة'], ['$ ohne Vorzeichenwechsel', '$ دون تغيّر الإشارة'], [' (senkrechte Asymptote)', ' (خط مقارب رأسي)'],
        // steckbrief (lb1-5)
        ['Lösung: $f(x) = ', 'الحل: $f(x) = '], ['Ansatz: $f(x) = ', 'الصيغة المفترضة: $f(x) = '],
        ['Achtung: Bei $E$ ist $f\'\'(x) = 0$, das ist ein Sattelpunkt, kein Extrempunkt.', 'انتبه: عند $E$ يكون $f\'\'(x) = 0$، وهذه نقطة سرج، لا نقطة قصوى.'],
        ['Probe: $f\'\'(', 'التحقق: $f\'\'('], ['< 0$, also ein Hochpunkt.', '< 0$، إذن نقطة عظمى.'], ['> 0$, also ein Tiefpunkt.', '> 0$، إذن نقطة صغرى.'],
        ['Mit diesen Bedingungen hat das Gleichungssystem keine eindeutige Lösung. Zwei Punkte mit gleichem $x$?',
            'بهذه الشروط ليس لنظام المعادلات حلّ وحيد. هل لنقطتين القيمة $x$ نفسها؟'],
        // optimieren (lb1-5): the three tasks and the sentences after the result (the result sentences themselves are rules)
        ['Aus einem Karton von 30 cm × 20 cm werden an den Ecken Quadrate mit der Seite $x$ ausgeschnitten und die Ränder hochgeklappt. Für welches $x$ wird das Volumen der offenen Schachtel am größten?',
            'من لوح كرتون أبعاده 30 سم × 20 سم تُقصّ عند الزوايا مربعات طول ضلعها $x$، ثم تُثنى الحواف إلى الأعلى. لأي قيمة لـ $x$ يكون حجم العلبة المفتوحة أكبر ما يمكن؟'],
        ['Eine zylindrische Dose soll 1 Liter fassen ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Für welchen Radius $r$ braucht man am wenigsten Blech?',
            'يجب أن تتّسع علبة معدنية أسطوانية للتر واحد ($V = \\pi r^2 h = 1000$ سم³). لأي نصف قطر $r$ نحتاج أقل كمية من الصفيح؟'],
        ['Mit 60 m Zaun soll an einer Mauer ein rechteckiges Gehege abgesteckt werden. Die Mauer bildet eine Seite. Wie groß wird die Fläche höchstens?',
            'يُراد بسياج طوله 60 م إحاطة حظيرة مستطيلة بجانب جدار، والجدار يشكّل أحد أضلاعها. ما أكبر مساحة ممكنة للحظيرة؟'],
        [' Die zweite Lösung $x \\approx ', ' الحل الثاني $x \\approx '], ['$ liegt außerhalb von $0 < x < 10$.', '$ يقع خارج $0 < x < 10$.'],
        [' Dann ist $h = ', ' عندئذ $h = '], ['\\,\\text{cm} = 2r$: Die beste Dose ist so hoch wie breit.', '$ سم، أي $h = 2r$: ارتفاع أفضل علبة يساوي قطرها.'],
        [' Die Seite parallel zur Mauer ist dann $60 - 2 \\cdot 15 = 30\\,\\text{m}$ lang.', ' وعندئذ يكون طول الضلع الموازي للجدار $60 - 2 \\cdot 15 = 30$ م.'],
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // titelbildgy12 (start page): an aria-label of an SVG only matches as a phrase
        ['Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor',
            'صورة الغلاف: مساحة تحت منحنًى بأشباه منحرف، ومدرّج تكراري بمنطقة رفض حمراء، ومستقيم يخترق مستوًى مع زاوية التقاطع والمتّجه العمودي'],
        // commas between two formulas of one line
        ['$, $', '$، $'], ['$, also $', '$، إذن $'],
        // integrieren (lb5-1): the tips of the integration tasks (module helpers ITASKS)
        ['Potenzregel rückwärts: Exponent um 1 erhöhen, durch den neuen Exponenten teilen, ', 'قاعدة القوة بالعكس: زِد الأُس بمقدار 1، واقسم على الأُس الجديد، '],
        ['Summen- und Faktorregel: Jeder Summand wird einzeln integriert, ein Faktor bleibt stehen. Eine Konstante $a$ hat die Stammfunktion $ax$.',
            'قاعدة المجموع وقاعدة العامل الثابت: يُكامَل كل حدّ جمع وحده، ويبقى العامل الثابت كما هو. والدالة الأصلية للثابت $a$ هي $ax$.'],
        [': Exponent $', ': الأُس $'], ['$, durch $\\tfrac32$ teilen heißt mit $\\tfrac23$ malnehmen.', '$؛ والقسمة على $\\tfrac32$ تعني الضرب في $\\tfrac23$.'],
        ['$, durch $-1$ teilen, also $', '$، اقسم على $-1$، إذن $'], ['$, durch $\\tfrac12$ teilen heißt verdoppeln.', '$؛ والقسمة على $\\tfrac12$ تعني المضاعفة.'],
        ['Die Potenzregel gilt für jeden Exponenten $r \\neq -1$: ', 'قاعدة القوة صالحة لكل أُس $r \\neq -1$: '],
        ['$ ist seine eigene Ableitung, also auch seine eigene Stammfunktion.', '$ هي مشتقة نفسها، إذن هي أيضًا الدالة الأصلية لنفسها.'],
        ['Die Lücke der Potenzregel: $', 'الثغرة في قاعدة القوة: $'], ['$. Für $x > 0$ reicht $\\ln x$.', '$. ومن أجل $x > 0$ يكفي $\\ln x$.'],
        ['Lineare Verkettung: $', 'تركيب مع دالة خطية: $'],
        ['$. Probe: Die Kettenregel liefert den Faktor $a$, $\\tfrac1a$ hebt ihn auf.', '$. التحقق: قاعدة السلسلة تعطي العامل $a$، و$\\tfrac1a$ يلغيه.'],
        ['$: erst die Stammfunktion von $\\sin$, dann durch die innere Ableitung $a$ teilen.', '$: أولًا الدالة الأصلية لـ $\\sin$، ثم القسمة على مشتقة الدالة الداخلية $a$.'],
        ['$: Potenzregel für die Klammer, dann durch die innere Ableitung teilen.', '$: قاعدة القوة للقوس، ثم القسمة على مشتقة الدالة الداخلية.'],
        // integrieren (lb5-1): the widget ("Richtig!", "Das kann ich nicht lesen …" and "· 3 von 4 gelöst" are ar-13's)
        ['Bestimme eine Stammfunktion: $f(x) = ', 'أوجد دالة أصلية: $f(x) = '],
        ['Noch nicht. Leite deine Lösung zur Probe ab. Tipp: ', 'ليس بعد. اشتقّ حلّك للتحقق. تلميح: '],
        // abstandmin (lb8-1): "Winkel $\\approx 90^\\circ$" → «الزاوية تساوي تقريبًا $90^\\circ$» (a formula that starts with ≈ reads backwards in a right-to-left line)
        ['Jetzt: $x = ', 'الآن: $x = '], ['$ · am kleinsten bei $x \\approx ', '$ · أصغر ما تكون عند $x \\approx '],
        ['$P$ liegt auf der Kurve, der Abstand ist $0$.', 'النقطة $P$ تقع على المنحنى، والمسافة تساوي $0$.'],
        ['Die kürzeste Strecke (grün) steht senkrecht auf der Tangente: Winkel $\\approx ', 'أقصر قطعة مستقيمة (بالأخضر) عمودية على المماس: الزاوية تساوي تقريبًا $'],
        ['^\\circ$. Deshalb heißt der Punkt auch Lotfußpunkt.', '^\\circ$. لذلك تُسمّى هذه النقطة أيضًا موقع العمود.'],
        ['Das Minimum liegt am Rand des Bereichs, dort muss die Strecke nicht senkrecht auf der Tangente stehen.',
            'القيمة الصغرى تقع على طرف المجال، وهناك لا يلزم أن تكون القطعة المستقيمة عمودية على المماس.'],
        // schar (lb8-2): "Hochpunkt $(…)$" with the point rule's semicolon
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            'من أجل $a \\le 0$ لا توجد نقاط قصوى: فعندئذٍ ليس للدالة $f_a\'(x) = 3x^2 - a$ صفر مع تغيّر في الإشارة.'],
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.', 'كل قطع مكافئ في العائلة يمرّ بنقطة الأصل، لأن $f_a(0) = 0$ لكل $a$.'],
        ['Hochpunkt $(', 'نقطة عظمى $('], ['Tiefpunkt $(', 'نقطة صغرى $('],
        ['Ortskurve aller Extrempunkte (violett): $', 'منحنى المحل الهندسي لكل النقاط القصوى (بالبنفسجي): $'],
        // geradenschar (lb8-2): the point rule has already made (2 \mid 1) into (2; 1)
        ['Alle Geraden gehen durch $(2; 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'كل المستقيمات تمرّ بالنقطة $(2; 1)$: عند $x = 2$ يختفي $a$. المعلَمة هي الميل، لكن مستقيمًا واحدًا ينقص: المستقيم الرأسي $x = 2$.'],
        ['Alle Geraden gehen durch $(2 \\mid 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'كل المستقيمات تمرّ بالنقطة $(2; 1)$: عند $x = 2$ يختفي $a$. المعلَمة هي الميل، لكن مستقيمًا واحدًا ينقص: المستقيم الرأسي $x = 2$.'],
        ['Die Steigung ist immer $0{,}5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.',
            'الميل دائمًا $0{,}5$: المستقيمات متوازية وليس لها نقطة مشتركة. والمعلَمة تزيحها.'],
        ['Schnitt mit $y = x^2 + 2$: $x^2 - ', 'التقاطع مع $y = x^2 + 2$: $x^2 - '], ['x + 1 = 0$, Diskriminante $a^2 - 4 = ', 'x + 1 = 0$، المميّز $a^2 - 4 = '],
        ['zwei Schnittpunkte.', 'نقطتا تقاطع.'], ['kein gemeinsamer Punkt.', 'لا توجد نقطة مشتركة.'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', 'نقطة واحدة بالضبط: المستقيم <b>يمسّ</b> القطع المكافئ عند $x = '],
        ['$. Das passiert für $a = \\pm 2$.', '$. ويحدث ذلك عند $a = \\pm 2$.'],
        // (end ar-14)

        // book ar-19 mathe12-ar:
        // titelbild12, titelbildfos12 (start pages of BGY 12 and FOS 12): an aria-label of an SVG only matches as a phrase
        ['Titelbild: Kurve mit Wendetangente und Ableitung, Binomialverteilung und ein Vektor im Raum',
            'صورة الغلاف: منحنى مع مماس الانعطاف ومشتقته، وتوزيع ذي الحدين، ومتّجه في الفضاء'],
        ['Titelbild: Exponentialkurve mit Hochpunkt, Wendetangente und Rechtecken darunter, eine Hyperbel mit Asymptoten und ein Parallelogramm im Raum mit seinem Vektorprodukt',
            'صورة الغلاف: منحنى أسّي مع نقطة عظمى ومماس الانعطاف ومستطيلات تحته، وقطع زائد مع خطوطه المقاربة، ومتوازي أضلاع في الفضاء مع ضربه المتّجهي'],
        // efunktion (FOS 12 lb2-1, lb4-2): the sentences of the three modes ("$, also $" is ar-14's); the monotony sentence and the
        // interest sentence are rules; a "·" after a formula becomes «؛»
        ['Steigung in $(0; 1)$', 'الميل عند $(0; 1)$'],
        ['<b>Treffer:</b> Bei $a = \\mathrm{e} \\approx 2{,}71828$ ist die Steigung genau $1$ und $f\'(x) = f(x)$: Die Graphen von $f$ und $f\'$ liegen aufeinander.',
            '<b>أصبت:</b> عند $a = \\mathrm{e} \\approx 2{,}71828$ يكون الميل $1$ بالضبط و$f\'(x) = f(x)$: التمثيلان البيانيان للدالتين $f$ و$f\'$ منطبقان.'],
        ['Die Ableitung ist $f\'(x) = ', 'المشتقة هي $f\'(x) = '],
        [' \\cdot f(x)$, ein Vielfaches von $f$. Für welche Basis ist der Faktor genau $1$?', ' \\cdot f(x)$، أي مضاعف للدالة $f$. عند أي أساس يكون هذا العامل $1$ بالضبط؟'],
        [' · Mit $a = 0$ oder $b = 0$ ist $f$ konstant.', '؛ عند $a = 0$ أو $b = 0$ تكون $f$ ثابتة.'],
        ['Schnittpunkt mit der $y$-Achse: ', 'نقطة التقاطع مع محور $y$: '], [' · Nullstelle: ', '؛ صفر الدالة: '],
        ['keine, denn $\\mathrm{e}^{bx} > 0$ kann nicht $', 'لا يوجد، لأن $\\mathrm{e}^{bx} > 0$ لا يمكن أن يساوي $'], ['$ sein', '$'],
        ['$ geht $f(x) \\to ', '$ فإن $f(x) \\to '], ['$: waagerechte Asymptote $y = ', '$: خط مقارب أفقي $y = '],
        ['Für $', 'عندما $'], ['$. Für $', '$. وعندما $'],
        ['Je öfter verzinst wird, desto näher kommt das Guthaben an $\\mathrm{e} = 2{,}718281\\ldots$ heran, aber nie darüber: $\\lim\\limits_{n \\to \\infty} \\left(1 + \\tfrac1n\\right)^n = \\mathrm{e}$.',
            'كلما زاد عدد مرات حساب الفائدة، اقترب الرصيد أكثر من $\\mathrm{e} = 2{,}718281\\ldots$، لكنه لا يتجاوزه أبدًا: $\\lim\\limits_{n \\to \\infty} \\left(1 + \\tfrac1n\\right)^n = \\mathrm{e}$.'],
        // gewinn (FOS 12 wb3)
        ['Gewinnschwelle bei $x \\approx ', 'عتبة الربح عند $x \\approx '], ['$, Gewinngrenze bei $x \\approx ', '$، وحدّ الربح عند $x \\approx '],
        ['$ Stück.', '$ قطعة.'], ['Gewinn ab $x \\approx ', 'ربح ابتداءً من $x \\approx '], ['Bei diesem Preis wird nie Gewinn gemacht.', 'بهذا السعر لا يتحقّق أي ربح أبدًا.'],
        ['Gewinnmaximum: $G\'(x) = 0$ bei $x \\approx ', 'الربح الأقصى: $G\'(x) = 0$ عند $x \\approx '], ['$ Stück, $G \\approx ', '$ قطعة، $G \\approx '],
        ['$ €', '$ يورو'], ['Kein positives Gewinnmaximum.', 'لا يوجد ربح أقصى موجب.'],
        // (end ar-19)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // schar (lb7-1, mathe13-ar lb6): the notes start right after the locus formula ("…$. Für $a"): a shorter phrase that
        // starts at that "$" took "Für $" away from the whole note, so the notes are keyed from the "$. " on
        ['$. Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            '$. من أجل $a \\le 0$ لا توجد نقاط قصوى: فعندئذٍ ليس للدالة $f_a\'(x) = 3x^2 - a$ صفر مع تغيّر في الإشارة.'],
        ['$. Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.',
            '$. كل قطع مكافئ في العائلة يمرّ بنقطة الأصل، لأن $f_a(0) = 0$ لكل $a$.'],
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // grenzwert (lb1-1): "$f(x) = …$ für $x \to 1$" → "$f(x) = …$ عندما $x \to 1$"
        [/(<p style="margin:0 0 8px">)(\$[^$]*\$) für (\$[^$]*\$)(<\/p>)/g, '$1$2 عندما $3$4'],
        // sekante (lb1-2): the comma goes right after the formula ("$f'(1) = …$ · Mach $h$ kleiner.")
        [/\$ · Für \$h \\to 0\$ wird aus der Sekante die Tangente\./g, '$، وعندما $h \\to 0$ يصبح القاطع مماسًا.'],
        [/\$ · Mach \$h\$ kleiner\./g, '$، صغّر $h$.'],
        // ableiten (lb1-3): "$…$ · 3 von 5 gelöst" → "$…$، حللت 3 من 5" (a "·" after a formula would read like the Arabic zero)
        [/ · (\d+) von (\d+) gelöst/g, '، حللت $1 من $2'],
        // kurve, bruchfunktion (lb1-4): a "·" after a formula reads like the Arabic zero: "$f(x) = …$ · $f'(x) = …$", "…$) · Tiefpunkt $T…", "$ · $D = …"
        [/\$ · \$(f'|D = )/g, (m, g) => '$، $' + g], [/\$\) · (Hochpunkt|Tiefpunkt) \$/g, (m, w) => '$)، ' + w + ' $'],
        // bruchfunktion (lb1-4): "… Der Graph ist eine Gerade mit einem Loch." → "التمثيل البياني مستقيم فيه ثغرة.", "Nullstellen: keine", "Polstellen: keine"
        [/ mit (Löchern|einem Loch)\./g, (m, w) => w === 'Löchern' ? ' فيه ثغرات.' : ' فيه ثغرة.'],
        [/Nullstellen: keine(?![a-zäöüß])/g, 'الأصفار: لا توجد'], [/ · Polstellen: keine(?![a-zäöüß])/g, '، الأقطاب: لا توجد'],
        [/Polstellen: keine(?![a-zäöüß])/g, 'الأقطاب: لا توجد'],
        // steckbrief (lb1-5): the three formulas of the cubic Ansatz each on a line of its own (a formula broken over two lines of a
        // right-to-left paragraph comes out in pieces)
        [/\$, \$f'\(x\) = 3ax\^2 \+ 2bx \+ c\$, \$f''\(x\) = 6ax \+ 2b\$/g, "$<br>$f'(x) = 3ax^2 + 2bx + c$<br>$f''(x) = 6ax + 2b$"],
        // optimieren (lb1-5): the units leave the formulas ("Bei $x = 2{,}5\,\text{cm}$: $V \approx …$", "… ergibt … mit … (Maximum).")
        [/>Bei \$([a-z]) = ([^$]*)\\,\\text\{(cm|m)\}\$: \$([VOA]) \\approx /g,
            (m, v, x, u, q) => '>عند $' + v + ' = ' + x + '$ ' + (u === 'cm' ? 'سم' : 'م') + ': $' + q + ' \\approx '],
        [/(<p style="margin:8px 0 0">\$[^$]*\$) ergibt \$([a-z]) \\approx ([^$]*)\\,\\text\{(cm|m)\}\$ mit \$([VOA]) \\approx ([^$]*)\$ \((Maximum|Minimum)\)\./g,
            (m, a, v, x, u, q, y, k) => a + ' يعطي $' + v + ' \\approx ' + x + '$ ' + (u === 'cm' ? 'سم' : 'م') + '، و$' + q + ' \\approx ' + y +
                '$ (' + (k === 'Maximum' ? 'قيمة عظمى' : 'قيمة صغرى') + ').'],
        // the value of the slider ("2,5 cm") and the labels of the sketch ("r = 3 cm, h = 35,37 cm", "44 m", "x = 8 m")
        [/^(\d+(?:,\d+)?) (cm|m)$/, (m, n, u) => n + ' ' + (u === 'cm' ? 'سم' : 'م')],
        // the label beside the box and beside the fence runs out of the sketch on the right: 60 more units of width
        [/(<svg viewBox="0 0 )(\d+)( \d+(?:\.\d+)?" role="img" aria-label="(?:Karton mit ausgeschnittenen Ecken|Gehege an einer Mauer)">)/, (m, a, w, b) => a + (+w + 60) + b],
        [/>r = (\d+(?:,\d+)?) cm, h = (\d+(?:,\d+)?) cm</g, '>r = $1 سم، h = $2 سم<'], [/>(x = )?(\d+(?:,\d+)?) m</g, '>$1$2 م<'],
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // schar, abstandmin, geradenschar: a line that starts with a formula gets U+200F, so it runs right to left (plaintext)
        [/(<p style="margin:0 0 6px">)(?=\$(?:f\(x\) = |f_a|\\begin|y = ))/g, '$1\u200f'],
        // (end ar-14)

        // book ar-19 mathe12-ar:
        // efunktion: "$f$ ist überall streng monoton steigend, weil $f'(x)$ immer positiv ist." (Arabic word order), and the
        // interest sentence "Ein Euro, 100 % Zinsen im Jahr, monatlich verzinst: 12-mal …" (the frequency word, Arabic counting forms)
        [/\$f\$ ist überall streng monoton (steigend|fallend), weil \$f'\(x\)\$ immer (positiv|negativ) ist\./g,
            (m, a, b) => '$f$ ' + (a === 'steigend' ? 'متزايدة' : 'متناقصة') + ' تمامًا في كل مكان، لأن $f\'(x)$ ' + (b === 'positiv' ? 'موجبة' : 'سالبة') + ' دائمًا.'],
        [/Ein Euro, 100\s?[%٪] Zinsen im Jahr, (\S+) verzinst: ([\d\u00a0\u202f.]+)-mal /g, (m, t, n) => {
            const k = +n.replace(/\D/g, ''), N = n.replace(/\./g, '\u00a0');
            return 'يورو واحد بفائدة 100٪ في السنة، تُحسب الفائدة ' + ({ 'jährlich': 'سنويًا', 'halbjährlich': 'كل نصف سنة',
                'vierteljährlich': 'كل ربع سنة', 'monatlich': 'شهريًا', 'wöchentlich': 'أسبوعيًا', 'täglich': 'يوميًا', 'stündlich': 'كل ساعة',
                'minütlich': 'كل دقيقة' }[t] || t) + ': ' + (k === 1 ? 'مرة واحدة' : k === 2 ? 'مرتين' : k <= 10 ? N + ' مرات' : N + ' مرة') + ' ';
        }],
        // gewinn: the value of the price slider ("30 €")
        [/^(\d+) €$/, '$1\u00a0يورو'],
        // (end ar-19)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
