/* js/buch-prs/analysis.js — Dari for the widgets of js/buch-analysis.js.
 * Loaded by the Dari editions right after js/buch-analysis.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('analysis', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // grenzwert (lb1-1): Grenzwert = لیمت, waagerechte / senkrechte / schiefe Asymptote = مجانب افقی / عمودی / مایل,
        // Loch (hebbare Lücke) = سوراخ (قابل رفع), Annäherung = نزدیک شدن
        'Annäherung, Schritt $k$': 'نزدیک شدن، قدم $k$', 'Graph mit Annäherung an einen Grenzwert': 'گراف با نزدیک شدن به یک لیمت',
        'Annäherung:': 'نزدیک شدن:', 'Richtung': 'جهت',
        // sekante, ableitungsgraph (lb1-2): Sekante = خط قاطع (prs-7), Tangente = مماس, Steigung = میل, Ableitung = مشتق, f′ = «f پریم»
        'Abstand $h$ von $P$ zu $Q$': 'فاصلهٔ $h$ از $P$ تا $Q$', 'Tangente zeigen': 'نشان دادن مماس', 'Tangente ausblenden': 'پنهان کردن مماس',
        'Sekante durch P und Q nähert sich der Tangente': 'خط قاطع از P و Q به مماس نزدیک می‌شود',
        'Ganzen Graphen von f′ zeigen': 'نشان دادن تمام گراف f′', 'Spur löschen': 'پاک کردن رد',
        'Oben: f mit Tangente. Ziehe den Punkt P. Unten: Jede Tangentensteigung wird zu einem Punkt des Graphen von f′.':
            'بالا: f با مماس. نقطهٔ P را بکشید. پایین: میل هر مماس یک نقطهٔ گراف f′ می‌شود.',
        'Graph von f mit Tangente': 'گراف f با مماس', 'Graph der Ableitung f Strich': 'گراف مشتق f پریم',
        // ableiten (lb1-3): ableiten = مشتق گرفتن («مشتق بگیرید»), Potenz = طاقت, Wurzel = جذر, Produkt = حاصل ضرب
        'Potenzen': 'طاقت‌ها', 'Summen': 'مجموع‌ها', 'Wurzeln und Brüche': 'جذرها و کسرها', 'eˣ und sin x': 'eˣ و sin x', 'Produkte': 'حاصل ضرب‌ها',
        'Gemischt': 'مختلط', 'Aufgabenart': 'نوع سؤال', 'z. B. 6x^2 - 2 oder cos x': 'مثلاً: 6x^2 - 2', 'Lösung': 'حل',
        'Neue Aufgabe': 'سؤال نو',
        // tangente (lb1-3): Normale = خط نورمال, Berührpunkt = نقطهٔ تماس (prs-7)
        'Tangente und Normale an einen Graphen': 'مماس و خط نورمال یک گراف',
        // kurve (lb1-4): Hochpunkt / Tiefpunkt = نقطهٔ اعظمی / اصغری (prs-8), Wendepunkt = نقطهٔ انعطاف, Sattelpunkt = نقطهٔ زینی,
        // Intervall = انتروال; the letters H, T, W on the canvas stay (German initials, named once in lb1-4)
        '$a$ (vor $x^3$)': '$a$ (ضریب $x^3$)', '$b$ (vor $x^2$)': '$b$ (ضریب $x^2$)', '$c$ (vor $x$)': '$c$ (ضریب $x$)',
        'Zeige auch:': 'همچنین نشان دهید:', 'nur f': 'فقط f', 'f′ und f″': 'f′ و f″', 'Ableitungen zeigen': 'نشان دادن مشتق‌ها',
        'Graph einer Funktion dritten Grades mit Extrem- und Wendepunkten': 'گراف یک تابع درجهٔ سوم با نقطه‌های اکستریمم و انعطاف',
        'Intervall': 'انتروال', 'konstant': 'ثابت', 'steigt ↗': 'صعودی ↗', 'fällt ↘': 'نزولی ↘',
        // bruchfunktion (lb1-4): Polstelle = قطب, (hebbare) Lücke = سوراخ (قابل رفع), Zählergrad = درجهٔ صورت, Vorzeichenwechsel = تغییر علامه
        'Polstelle': 'قطب', 'Lücke': 'سوراخ', 'ohne Vorzeichenwechsel': 'بدون تغییر علامه', 'schiefe Asymptote': 'مجانب مایل',
        'Beispiele:': 'مثال‌ها:', 'Zähler:': 'صورت:', 'Nenner:': 'مخرج:', 'Grad 0': 'درجهٔ 0', 'Grad 1': 'درجهٔ 1', 'Grad 2': 'درجهٔ 2',
        'Grad des Zählers': 'درجهٔ صورت', 'Grad des Nenners': 'درجهٔ مخرج', 'Faktor $k$': 'ضریب $k$',
        'Graph einer gebrochenrationalen Funktion mit Polstellen, Lücken und Asymptoten': 'گراف یک تابع ناطق کسری با قطب‌ها، سوراخ‌ها و مجانب‌ها',
        // steckbrief (lb1-5): Funktion aus Bedingungen = تابع از روی شرط‌ها, Ansatz = شکل فرضی, Probe = امتحان
        'Parabel durch 3 Punkte': 'پارابول از 3 نقطه', 'Kubisch: Extrempunkt + 2 Punkte': 'درجهٔ سوم: نقطهٔ اکستریمم + 2 نقطه',
        'Kubisch: Wendepunkt mit Tangente + Punkt': 'درجهٔ سوم: نقطهٔ انعطاف با مماس + نقطه', 'Bedingungen': 'شرط‌ها',
        'Steigung im Wendepunkt $m$': 'میل در نقطهٔ انعطاف $m$', 'Funktion aus Bedingungen': 'تابع از روی شرط‌ها',
        // optimieren (lb1-5): Zielfunktion = تابع هدف, Schachtel = جعبه, Dose = قوطی, Blech = ورق فلزی; the letters V, O, A stay; units spelled out
        // ('Zaun an der Mauer' and 'A in m²' are in funktionen.js, loaded on lb1-5)
        'Schachtel': 'جعبه', 'Dose': 'قوطی', 'Problem': 'مسئله', 'Zielfunktion': 'تابع هدف', 'Lösung mit der Ableitung': 'حل با مشتق',
        'x in cm': 'x به سانتی‌متر', 'V in cm³': 'V به سانتی‌متر مکعب', 'r in cm': 'r به سانتی‌متر', 'O in cm²': 'O به سانتی‌متر مربع', 'x in m': 'x به متر',
        'Karton mit ausgeschnittenen Ecken': 'کارتن با گوشه‌های بریده‌شده', 'Zylindrische Dose': 'قوطی استوانه‌ای', 'Gehege an einer Mauer': 'محوطه کنار یک دیوار',
        'Mauer': 'دیوار', '30 cm': '30 سانتی‌متر', '20 cm': '20 سانتی‌متر',
        // (end prs-13)

        // book prs-14 mathegy12-prs:
        // (end prs-14)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // grenzwert (lb1-1)
        ['$x$ links', '$x$ از چپ'], ['$x$ rechts', '$x$ از راست'],
        ['links gegen $-\\infty$, rechts gegen $+\\infty$: kein Grenzwert, senkrechte Asymptote $x = 1$',
            'از چپ به طرف $-\\infty$ و از راست به طرف $+\\infty$ می‌رود: لیمت ندارد، مجانب عمودی $x = 1$'],
        ['wächst über alle Grenzen: $f(x) \\to \\infty$, kein Grenzwert', 'بی‌حد بزرگ می‌شود: $f(x) \\to \\infty$، لیمت ندارد'],
        ['An der Stelle $x = 1$ ist $f$ nicht definiert, der Graph hat dort ein Loch. Der Grenzwert existiert trotzdem: Kürzen gibt $',
            'در نقطهٔ $x = 1$ تابع $f$ تعریف نشده است و گراف آن‌جا یک سوراخ دارد. با وجود این لیمت وجود دارد: اختصار می‌دهد $'],
        ['Bei $x = 0$ ist $f$ nicht definiert. Die Werte kommen trotzdem beliebig nah an 1 heran.', 'در $x = 0$ تابع $f$ تعریف نشده است. با وجود این، قیمت‌ها هر قدر بخواهید به 1 نزدیک می‌شوند.'],
        ['Der Graph pendelt um die $x$-Achse, die Ausschläge werden immer kleiner.', 'گراف دور محور $x$ نوسان می‌کند و نوسان‌ها پیوسته کوچک‌تر می‌شوند.'],
        ['Waagerechte Asymptote: $y = ', 'مجانب افقی: $y = '],
        // sekante, ableitungsgraph (lb1-2)
        ['$ mit $h = ', '$ با $h = '], ['$, $Q', '$، $Q'], ['Sekantensteigung (Differenzenquotient): $', 'میل خط قاطع (خارج قسمت تفاضل‌ها): $'],
        ['Tangentensteigung: $f', 'میل مماس: $f'], ['· Für $h \\to 0$ wird aus der Sekante die Tangente.', '· برای $h \\to 0$ خط قاطع به مماس تبدیل می‌شود.'],
        ['· Mach $h$ kleiner.', '· $h$ را کوچک‌تر کنید.'], ['$ · Steigung in $P', '$ · میل در $P'],
        // ableiten (lb1-3): the tips of the derivative tasks (module helpers TASKS; Potenz- / Faktor- / Summen- / Produktregel =
        // قاعدهٔ طاقت / قاعدهٔ ضریب ثابت / قاعدهٔ جمع / قاعدهٔ ضرب)
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', 'قاعدهٔ طاقت $(x^n)\' = n\\,x^{n-1}$ و قاعدهٔ ضریب ثابت: ضریب به جای خود می‌ماند.'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', 'قاعدهٔ جمع: از هر جزء جمع جداگانه مشتق گرفته می‌شود. جزء جمع ثابت حذف می‌شود.'],
        ['$\\sqrt{x} = x^{\\frac12}$, also $(\\sqrt{x})\' = \\tfrac12 x^{-\\frac12} = \\dfrac{1}{2\\sqrt{x}}$.', '$\\sqrt{x} = x^{\\frac12}$، پس $(\\sqrt{x})\' = \\tfrac12 x^{-\\frac12} = \\dfrac{1}{2\\sqrt{x}}$.'],
        ['$\\tfrac{1}{x} = x^{-1}$, also $(x^{-1})\' = -x^{-2} = -\\dfrac{1}{x^2}$.', '$\\tfrac{1}{x} = x^{-1}$، پس $(x^{-1})\' = -x^{-2} = -\\dfrac{1}{x^2}$.'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', 'قاعدهٔ طاقت برای طاقت‌نماهای ناطق هم صدق می‌کند: '],
        ['$\\tfrac{1}{x^2} = x^{-2}$, also $(x^{-2})\' = -2x^{-3}$.', '$\\tfrac{1}{x^2} = x^{-2}$، پس $(x^{-2})\' = -2x^{-3}$.'],
        ['$(\\mathrm{e}^x)\' = \\mathrm{e}^x$ und $(\\sin x)\' = \\cos x$.', '$(\\mathrm{e}^x)\' = \\mathrm{e}^x$ و $(\\sin x)\' = \\cos x$.'],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', 'قاعدهٔ جمع؛ مشتق $\\mathrm{e}^x$ همان $\\mathrm{e}^x$ است.'],
        ['$(\\sin x)\' = \\cos x$, und $(c \\cdot x)\' = c$.', '$(\\sin x)\' = \\cos x$ و $(c \\cdot x)\' = c$.'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit ', 'قاعدهٔ ضرب $(u \\cdot v)\' = u\'v + uv\'$ با '], ['Produktregel mit $u = ', 'قاعدهٔ ضرب با $u = '],
        ['$, $v = ', '$، $v = '], ['$, $u\' = ', '$، $u\' = '], ['$, $v\' = ', '$، $v\' = '],
        // ableiten (lb1-3): the widget
        ['Leite ab: $f(x) = ', 'مشتق بگیرید: $f(x) = '], ['Das kann ich nicht lesen. Schreibe zum Beispiel ', 'این را خوانده نمی‌توانم. مثلاً بنویسید '],
        ['<b>Richtig!</b>', '<b>درست است!</b>'], ['Noch nicht. Tipp: ', 'هنوز نه. رهنمایی: '],
        // tangente (lb1-3)
        ['$ · Berührpunkt $P', '$ · نقطهٔ تماس $P'], ['$, $m_t = ', '$، $m_t = '], ['$, $f\'(x) = ', '$، $f\'(x) = '], ['$, $f\'\'(x) = ', '$، $f\'\'(x) = '],
        ['Tangente: $', 'مماس: $'], ['Normale (senkrecht zur Tangente, $m_n = -\\tfrac{1}{m_t}$): $', 'خط نورمال (عمود بر مماس، $m_n = -\\tfrac{1}{m_t}$): $'],
        // kurve (lb1-4)
        ['Hochpunkt $H', 'نقطهٔ اعظمی $H'], ['Tiefpunkt $T', 'نقطهٔ اصغری $T'], ['keine Extrempunkte', 'نقطهٔ اکستریمم ندارد'],
        [' · Sattelpunkt bei $x = ', ' · نقطهٔ زینی در $x = '], ['Wendepunkt $W', 'نقطهٔ انعطاف $W'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$: آن‌جا $f\'\'(x) = 0$ است و میل از همه کمتر است.'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$: آن‌جا $f\'\'(x) = 0$ است و میل از همه بیشتر است.'],
        ['Für $a = 0$ ist $f$ eine Parabel (oder Gerade) ohne Wendepunkt.', 'برای $a = 0$ تابع $f$ یک پارابول (یا خط مستقیم) بدون نقطهٔ انعطاف است.'],
        // bruchfunktion (lb1-4)
        ['Nullstelle des Zählers $z_', 'صفر صورت $z_'], ['Nullstelle des Nenners $p_', 'صفر مخرج $p_'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist ', 'پس از اختصار دیگر $x$ در مخرج نیست: گراف '],
        ['eine waagerechte Gerade', 'یک خط مستقیم افقی'], ['eine Gerade', 'یک خط مستقیم'],
        ['Zählergrad kleiner als Nennergrad: waagerechte Asymptote $y = 0$, die $x$-Achse.', 'درجهٔ صورت کوچک‌تر از درجهٔ مخرج: مجانب افقی $y = 0$، یعنی محور $x$.'],
        ['Zählergrad gleich Nennergrad: waagerechte Asymptote $y = ', 'درجهٔ صورت مساوی درجهٔ مخرج: مجانب افقی $y = '],
        ['$ (Quotient der Leitkoeffizienten).', '$ (خارج قسمت ضریب‌های پیشرو).'],
        ['Zählergrad um 1 größer: Polynomdivision ergibt $f(x) = ', 'درجهٔ صورت 1 واحد بیشتر: تقسیم کثیرالحدها می‌دهد $f(x) = '],
        ['}$, schiefe Asymptote $y = ', '}$، مجانب مایل $y = '], ['Kürzen: $f(x) = ', 'اختصار: $f(x) = '], ['$ für $x \\neq ', '$ برای $x \\neq '],
        ['$ · hebbare Lücken', '$ · سوراخ‌های قابل رفع'], ['$ · hebbare Lücke', '$ · سوراخ قابل رفع'],
        ['Nullstellen: ', 'صفرها: '], [' · Polstellen: ', ' · قطب‌ها: '],
        ['$ mit Vorzeichenwechsel', '$ با تغییر علامه'], ['$ ohne Vorzeichenwechsel', '$ بدون تغییر علامه'], [' (senkrechte Asymptote)', ' (مجانب عمودی)'],
        // steckbrief (lb1-5)
        ['Lösung: $f(x) = ', 'حل: $f(x) = '], ['Ansatz: $f(x) = ', 'شکل فرضی: $f(x) = '],
        ['Achtung: Bei $E$ ist $f\'\'(x) = 0$, das ist ein Sattelpunkt, kein Extrempunkt.', 'دقت کنید: در $E$ داریم $f\'\'(x) = 0$؛ این یک نقطهٔ زینی است، نه نقطهٔ اکستریمم.'],
        ['Probe: $f\'\'(', 'امتحان: $f\'\'('], ['< 0$, also ein Hochpunkt.', '< 0$، پس نقطهٔ اعظمی است.'], ['> 0$, also ein Tiefpunkt.', '> 0$، پس نقطهٔ اصغری است.'],
        ['Mit diesen Bedingungen hat das Gleichungssystem keine eindeutige Lösung. Zwei Punkte mit gleichem $x$?',
            'با این شرط‌ها سیستم معادلات حل یگانه ندارد. دو نقطه با $x$ یکسان؟'],
        // optimieren (lb1-5): the three tasks and the sentences after the result (the result sentences themselves are rules)
        ['Aus einem Karton von 30 cm × 20 cm werden an den Ecken Quadrate mit der Seite $x$ ausgeschnitten und die Ränder hochgeklappt. Für welches $x$ wird das Volumen der offenen Schachtel am größten?',
            'از یک کارتن 30 سانتی‌متر × 20 سانتی‌متر در گوشه‌ها مربع‌هایی با ضلع $x$ بریده می‌شود و کناره‌ها به بالا قات می‌شوند. برای کدام $x$ حجم جعبهٔ سرباز از همه بیشتر است؟'],
        ['Eine zylindrische Dose soll 1 Liter fassen ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Für welchen Radius $r$ braucht man am wenigsten Blech?',
            'یک قوطی استوانه‌ای باید 1 لیتر گنجایش داشته باشد ($V = \\pi r^2 h = 1000$ سانتی‌متر مکعب). برای کدام شعاع $r$ کمترین ورق فلزی لازم است؟'],
        ['Mit 60 m Zaun soll an einer Mauer ein rechteckiges Gehege abgesteckt werden. Die Mauer bildet eine Seite. Wie groß wird die Fläche höchstens?',
            'با 60 متر کتاره باید کنار یک دیوار یک محوطهٔ مستطیل‌شکل ساخته شود. دیوار یک ضلع آن است. مساحت آن حد اکثر چقدر شده می‌تواند؟'],
        [' Die zweite Lösung $x \\approx ', ' حل دوم $x \\approx '], ['$ liegt außerhalb von $0 < x < 10$.', '$ بیرون از $0 < x < 10$ است.'],
        [' Dann ist $h = ', ' در این صورت $h = '], ['\\,\\text{cm} = 2r$: Die beste Dose ist so hoch wie breit.', '$ سانتی‌متر $= 2r$: بلندی بهترین قوطی مساوی پهنای آن است.'],
        [' Die Seite parallel zur Mauer ist dann $60 - 2 \\cdot 15 = 30\\,\\text{m}$ lang.', ' در این صورت طول ضلع موازی با دیوار $60 - 2 \\cdot 15 = 30$ متر است.'],
        // (end prs-13)

        // book prs-14 mathegy12-prs:
        // (end prs-14)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // grenzwert (lb1-1): "$f(x) = …$ für $x \to 1$" → "$f(x) = …$ برای $x \to 1$"
        [/(<p style="margin:0 0 8px">)(\$[^$]*\$) für (\$[^$]*\$)(<\/p>)/g, '$1$2 برای $3$4'],
        // ableiten (lb1-3): "· 3 von 5 gelöst" → "· 3 از 5 حل شد"
        [/ · (\d+) von (\d+) gelöst/g, ' · $1 از $2 حل شد'],
        // bruchfunktion (lb1-4): "… Der Graph ist eine Gerade mit einem Loch." (the verb goes to the end), "Nullstellen: keine", "Polstellen: keine"
        [/ mit (Löchern|einem Loch)\./g, (m, w) => w === 'Löchern' ? ' با چند سوراخ است.' : ' با یک سوراخ است.'],
        [/Nullstellen: keine(?![a-zäöüß])/g, 'صفرها: ندارد'], [/Polstellen: keine(?![a-zäöüß])/g, 'قطب‌ها: ندارد'],
        // optimieren (lb1-5): the units leave the formulas ("Bei $x = 2{,}5\,\text{cm}$: $V \approx …$", "… ergibt … mit … (Maximum).")
        [/>Bei \$([a-z]) = ([^$]*)\\,\\text\{(cm|m)\}\$: \$([VOA]) \\approx /g,
            (m, v, x, u, q) => '>برای $' + v + ' = ' + x + '$ ' + (u === 'cm' ? 'سانتی‌متر' : 'متر') + ': $' + q + ' \\approx '],
        [/(<p style="margin:8px 0 0">\$[^$]*\$) ergibt \$([a-z]) \\approx ([^$]*)\\,\\text\{(cm|m)\}\$ mit \$([VOA]) \\approx ([^$]*)\$ \((Maximum|Minimum)\)\./g,
            (m, a, v, x, u, q, y, k) => a + ' نتیجه می‌دهد: $' + v + ' \\approx ' + x + '$ ' + (u === 'cm' ? 'سانتی‌متر' : 'متر') + ' و $' + q + ' \\approx ' + y +
                '$ (' + (k === 'Maximum' ? 'اعظمی' : 'اصغری') + ').'],
        // the value of the slider ("2,5 cm") and the labels of the sketch ("r = 3 cm, h = 35,37 cm", "44 m", "x = 8 m")
        [/^(\d+(?:,\d+)?) (cm|m)$/, (m, n, u) => n + ' ' + (u === 'cm' ? 'سانتی‌متر' : 'متر')],
        [/>r = (\d+(?:,\d+)?) cm, h = (\d+(?:,\d+)?) cm</g, '>r = $1 سانتی‌متر، h = $2 سانتی‌متر<'], [/>(x = )?(\d+(?:,\d+)?) m</g, '>$1$2 متر<'],
        // the spelled-out units are longer than "cm" / "m": the three sketches get more room on the right (and the tin on both sides)
        [/(<svg viewBox="0 0 )(\d+)( \d+" role="img" aria-label="(?:Karton mit ausgeschnittenen Ecken|Gehege an einer Mauer)">)/, (m, a, w, b) => a + (+w + 60) + b],
        [/<svg viewBox="0 0 260 (\d+(?:\.\d+)?)" role="img" aria-label="Zylindrische Dose">/, '<svg viewBox="-50 0 360 $1" role="img" aria-label="Zylindrische Dose">'],
        // (end prs-13)

        // book prs-14 mathegy12-prs:
        // (end prs-14)
    ]
});
