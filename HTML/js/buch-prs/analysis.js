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
        // integrieren (lb5-1): Stammfunktion = تابع اولیه, lineare Verkettung = تابع درونی خطی (ترکیب با تابع درونی خطی); the other kinds are prs-13's
        'Lineare Verkettung': 'تابع درونی خطی', 'z. B. x^3/3 - 2x oder -cos(2x)/2': 'مثلاً: x^3/3 - 2x',
        // abstandmin (lb8-1): Abstandsfunktion = تابع فاصله, Lotfußpunkt = پای عمود, Schieber = لغزنده
        'Gerade': 'خط مستقیم', 'Wurzelkurve': 'منحنی جذر', 'Kurve:': 'منحنی:', '$x$-Koordinate von $Q$': 'مختصهٔ $x$ نقطهٔ $Q$',
        'Zieh den Punkt P. Der Schieber bewegt Q auf der Kurve, unten wächst und schrumpft der Abstand d(x).':
            'نقطهٔ P را بکشید. لغزنده Q را روی منحنی حرکت می‌دهد و پایین فاصلهٔ d(x) بزرگ و کوچک می‌شود.',
        'Kurve, Punkt P und der Punkt Q auf der Kurve mit ihrem Abstand': 'منحنی، نقطهٔ P و نقطهٔ Q روی منحنی با فاصلهٔ آن‌ها',
        'Abstandsfunktion d(x) mit ihrem Minimum': 'تابع فاصلهٔ d(x) با کمترین قیمت آن',
        // schar, geradenschar (lb8-2): Funktionenschar = خانوادهٔ توابع (funktionen.js), Geradenschar = خانوادهٔ خط‌های مستقیم,
        // Ortskurve = منحنی مکان, Geradenbüschel = دستهٔ خط‌ها; the letters H, T on the canvas stay (named in lb1-4 of GY 11)
        'Funktionenschar mit Ortskurve': 'خانوادهٔ توابع با منحنی مکان', 'Parameter $a$': 'پارامتر $a$', 'Ortskurve der Extrempunkte zeigen': 'نشان دادن منحنی مکان نقطه‌های اکستریمم',
        'Büschel': 'دستهٔ خط‌ها', 'Parallelen': 'خط‌های موازی', 'Gerade und Parabel': 'خط مستقیم و پارابول', 'Geradenschar': 'خانوادهٔ خط‌های مستقیم',
        'Geradenschar mit der hervorgehobenen Geraden für den gewählten Parameter': 'خانوادهٔ خط‌های مستقیم با خط برجسته برای پارامتر انتخاب‌شده',
        'Funktionenschar': 'خانوادهٔ توابع',
        // (end prs-14)

        // book prs-19 mathe12-prs:
        // efunktion (FOS 12 lb2-1, lb4-2): Basis (of a power) = قاعده, Zinseszins = ربح مرکب (finanz), verzinsen = ربح حساب کردن
        'Welche Basis?': 'کدام قاعده؟', 'Zinseszins': 'ربح مرکب', 'Was wird gezeigt?': 'چه چیزی نشان داده شود؟',
        'Exponentialfunktionen und die Eulersche Zahl e': 'تابع‌های نمایی و عدد اویلر e', 'a = e setzen': 'گذاشتن a = e',
        'im Exponenten $b$': 'در طاقت‌نما $b$', 'Verschiebung $c$': 'انتقال $c$', 'Verzinsung': 'ربح‌گذاری',
        'jährlich': 'سالانه', 'halbjährlich': 'هر شش ماه', 'vierteljährlich': 'هر سه ماه', 'monatlich': 'ماهانه',
        'wöchentlich': 'هفته‌وار', 'täglich': 'روزانه', 'stündlich': 'هر ساعت', 'minütlich': 'هر دقیقه',
        // gewinn (FOS 12 wb3): Kosten / Erlös / Gewinn = مصارف / عاید / فایده, Gewinnschwelle / -grenze = آستانهٔ فایده / سرحد فایده, Stück = دانه
        'Verkaufspreis $p$ (€ pro Stück)': 'قیمت فروش $p$ (یورو فی دانه)', 'x in Stück': 'x به دانه', '€': 'یورو',
        'Kosten, Erlös und Gewinn': 'مصارف، عاید و فایده',
        // (end prs-19)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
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
        // titelbildgy12 (start page): an aria-label of an SVG only matches as a phrase
        ['Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor',
            'تصویر جلد: مساحت زیر یک منحنی با ذوزنقه‌ها، یک هستوگرام با ساحهٔ رد سرخ، یک خط مستقیم که از یک مستوی می‌گذرد با زاویهٔ تقاطع آن و وکتور نورمال'],
        // commas between two formulas of one line
        ['$, $', '$، $'], ['$, also $', '$، پس $'],
        // integrieren (lb5-1): the tips of the integration tasks (module helpers ITASKS)
        ['Potenzregel rückwärts: Exponent um 1 erhöhen, durch den neuen Exponenten teilen, ', 'قاعدهٔ طاقت برعکس: طاقت‌نما را 1 واحد زیاد کنید و بر طاقت‌نمای نو تقسیم کنید، '],
        ['Summen- und Faktorregel: Jeder Summand wird einzeln integriert, ein Faktor bleibt stehen. Eine Konstante $a$ hat die Stammfunktion $ax$.',
            'قاعدهٔ جمع و قاعدهٔ ضریب ثابت: از هر جزء جمع جداگانه انتگرال گرفته می‌شود و ضریب به جای خود می‌ماند. تابع اولیهٔ عدد ثابت $a$ همان $ax$ است.'],
        [': Exponent $', ': طاقت‌نما $'], ['$, durch $\\tfrac32$ teilen heißt mit $\\tfrac23$ malnehmen.', '$؛ تقسیم بر $\\tfrac32$ یعنی ضرب در $\\tfrac23$.'],
        ['$, durch $-1$ teilen, also $', '$، تقسیم بر $-1$، پس $'], ['$, durch $\\tfrac12$ teilen heißt verdoppeln.', '$؛ تقسیم بر $\\tfrac12$ یعنی دو برابر کردن.'],
        ['Die Potenzregel gilt für jeden Exponenten $r \\neq -1$: ', 'قاعدهٔ طاقت برای هر طاقت‌نمای $r \\neq -1$ صدق می‌کند: '],
        ['$ ist seine eigene Ableitung, also auch seine eigene Stammfunktion.', '$ مشتق خودش است، پس تابع اولیهٔ خودش هم است.'],
        ['Die Lücke der Potenzregel: $', 'خلای قاعدهٔ طاقت: $'], ['$. Für $x > 0$ reicht $\\ln x$.', '$. برای $x > 0$ همان $\\ln x$ کافی است.'],
        ['Lineare Verkettung: $', 'تابع درونی خطی: $'],
        ['$. Probe: Die Kettenregel liefert den Faktor $a$, $\\tfrac1a$ hebt ihn auf.', '$. امتحان: قاعدهٔ زنجیری ضریب $a$ را می‌دهد و $\\tfrac1a$ آن را خنثی می‌کند.'],
        ['$: erst die Stammfunktion von $\\sin$, dann durch die innere Ableitung $a$ teilen.', '$: اول تابع اولیهٔ $\\sin$، بعد تقسیم بر مشتق تابع درونی، یعنی $a$.'],
        ['$: Potenzregel für die Klammer, dann durch die innere Ableitung teilen.', '$: قاعدهٔ طاقت برای قوس، بعد تقسیم بر مشتق تابع درونی.'],
        // integrieren (lb5-1): the widget ("Richtig!", "Das kann ich nicht lesen …" and "· 3 von 4 gelöst" are prs-13's)
        ['Bestimme eine Stammfunktion: $f(x) = ', 'یک تابع اولیه معلوم کنید: $f(x) = '],
        ['Noch nicht. Leite deine Lösung zur Probe ab. Tipp: ', 'هنوز نه. برای امتحان از جواب خود مشتق بگیرید. رهنمایی: '],
        // abstandmin (lb8-1): "Winkel $\\approx 90^\\circ$" → «زاویه تقریباً $90^\\circ$ است» (a formula that starts with ≈ reads backwards in a right-to-left line)
        ['Jetzt: $x = ', 'حالا: $x = '], ['$ · am kleinsten bei $x \\approx ', '$ · کمترین در $x \\approx '],
        ['$P$ liegt auf der Kurve, der Abstand ist $0$.', '$P$ روی منحنی قرار دارد، فاصله $0$ است.'],
        ['Die kürzeste Strecke (grün) steht senkrecht auf der Tangente: Winkel $\\approx ', 'کوتاه‌ترین قطعه خط (سبز) بر مماس عمود است: زاویه تقریباً $'],
        ['^\\circ$. Deshalb heißt der Punkt auch Lotfußpunkt.', '^\\circ$ است. به همین دلیل این نقطه را پای عمود هم می‌گویند.'],
        ['Das Minimum liegt am Rand des Bereichs, dort muss die Strecke nicht senkrecht auf der Tangente stehen.',
            'کمترین قیمت در کنارهٔ ساحه است؛ آن‌جا لازم نیست قطعه خط بر مماس عمود باشد.'],
        // schar (lb8-2): "Hochpunkt $(…)$" with the point rule's semicolon
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            'برای $a \\le 0$ نقطهٔ اکستریمم وجود ندارد: در این صورت $f_a\'(x) = 3x^2 - a$ هیچ صفری با تغییر علامه ندارد.'],
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.', 'هر پارابول این خانواده از مبدأ می‌گذرد، زیرا برای همهٔ $a$ داریم $f_a(0) = 0$.'],
        ['Hochpunkt $(', 'نقطهٔ اعظمی $('], ['Tiefpunkt $(', 'نقطهٔ اصغری $('],
        ['Ortskurve aller Extrempunkte (violett): $', 'منحنی مکان همهٔ نقطه‌های اکستریمم (بنفش): $'],
        // geradenschar (lb8-2): the point rule has already made (2 \mid 1) into (2; 1)
        ['Alle Geraden gehen durch $(2; 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'همهٔ خط‌ها از $(2; 1)$ می‌گذرند: برای $x = 2$ پارامتر $a$ حذف می‌شود. پارامتر همان میل است، ولی یک خط کم است: خط عمودی $x = 2$.'],
        ['Alle Geraden gehen durch $(2 \\mid 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'همهٔ خط‌ها از $(2; 1)$ می‌گذرند: برای $x = 2$ پارامتر $a$ حذف می‌شود. پارامتر همان میل است، ولی یک خط کم است: خط عمودی $x = 2$.'],
        ['Die Steigung ist immer $0{,}5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.',
            'میل همیشه $0{,}5$ است: خط‌ها موازی اند و نقطهٔ مشترک ندارند. پارامتر آن‌ها را انتقال می‌دهد.'],
        ['Schnitt mit $y = x^2 + 2$: $x^2 - ', 'تقاطع با $y = x^2 + 2$: $x^2 - '], ['x + 1 = 0$, Diskriminante $a^2 - 4 = ', 'x + 1 = 0$، دیسکریمینانت $a^2 - 4 = '],
        ['zwei Schnittpunkte.', 'دو نقطهٔ تقاطع.'], ['kein gemeinsamer Punkt.', 'نقطهٔ مشترک ندارد.'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', 'پوره یک نقطه: خط مستقیم در $x = '],
        ['$. Das passiert für $a = \\pm 2$.', '$ بر پارابول <b>مماس</b> است. این برای $a = \\pm 2$ رخ می‌دهد.'],
        // (end prs-14)

        // book prs-19 mathe12-prs:
        // titelbild12, titelbildfos12 (start pages of BGY 12 and FOS 12): an aria-label of an SVG only matches as a phrase
        ['Titelbild: Kurve mit Wendetangente und Ableitung, Binomialverteilung und ein Vektor im Raum',
            'تصویر جلد: یک منحنی با مماس در نقطهٔ انعطاف و مشتق آن، یک توزیع دوحده‌ای و یک وکتور در فضا'],
        ['Titelbild: Exponentialkurve mit Hochpunkt, Wendetangente und Rechtecken darunter, eine Hyperbel mit Asymptoten und ein Parallelogramm im Raum mit seinem Vektorprodukt',
            'تصویر جلد: یک منحنی نمایی با نقطهٔ اعظمی، مماس در نقطهٔ انعطاف و مستطیل‌هایی زیر آن، یک هایپربول با مجانب‌ها و یک متوازی الاضلاع در فضا با ضرب وکتوری آن'],
        // efunktion (FOS 12 lb2-1, lb4-2): the sentences of the three modes ("$, also $" is prs-14's); the monotony sentence and the
        // interest sentence are rules
        ['Steigung in $(0; 1)$', 'میل در $(0; 1)$'],
        ['<b>Treffer:</b> Bei $a = \\mathrm{e} \\approx 2{,}71828$ ist die Steigung genau $1$ und $f\'(x) = f(x)$: Die Graphen von $f$ und $f\'$ liegen aufeinander.',
            '<b>یافتید:</b> برای $a = \\mathrm{e} \\approx 2{,}71828$ میل پوره $1$ است و $f\'(x) = f(x)$: گراف‌های $f$ و $f\'$ روی هم قرار دارند.'],
        ['Die Ableitung ist $f\'(x) = ', 'مشتق این است: $f\'(x) = '],
        [' \\cdot f(x)$, ein Vielfaches von $f$. Für welche Basis ist der Faktor genau $1$?', ' \\cdot f(x)$، یعنی یک مضرب $f$. برای کدام قاعده این ضریب پوره $1$ است؟'],
        [' · Mit $a = 0$ oder $b = 0$ ist $f$ konstant.', ' · با $a = 0$ یا $b = 0$ تابع $f$ ثابت است.'],
        ['Schnittpunkt mit der $y$-Achse: ', 'نقطهٔ تقاطع با محور $y$: '], [' · Nullstelle: ', ' · صفر: '],
        ['keine, denn $\\mathrm{e}^{bx} > 0$ kann nicht $', 'ندارد، زیرا $\\mathrm{e}^{bx} > 0$ نمی‌تواند مساوی به $'], ['$ sein', '$ باشد'],
        ['$ geht $f(x) \\to ', '$ داریم $f(x) \\to '], ['$: waagerechte Asymptote $y = ', '$: مجانب افقی $y = '],
        ['Für $', 'برای $'], ['$. Für $', '$. برای $'],
        ['Je öfter verzinst wird, desto näher kommt das Guthaben an $\\mathrm{e} = 2{,}718281\\ldots$ heran, aber nie darüber: $\\lim\\limits_{n \\to \\infty} \\left(1 + \\tfrac1n\\right)^n = \\mathrm{e}$.',
            'هر قدر ربح بیشتر حساب شود، پول به $\\mathrm{e} = 2{,}718281\\ldots$ نزدیک‌تر می‌شود، ولی هرگز از آن بیشتر نمی‌شود: $\\lim\\limits_{n \\to \\infty} \\left(1 + \\tfrac1n\\right)^n = \\mathrm{e}$.'],
        // gewinn (FOS 12 wb3)
        ['Gewinnschwelle bei $x \\approx ', 'آستانهٔ فایده در $x \\approx '], ['$, Gewinngrenze bei $x \\approx ', '$، سرحد فایده در $x \\approx '],
        ['$ Stück.', '$ دانه.'], ['Gewinn ab $x \\approx ', 'فایده از $x \\approx '], ['Bei diesem Preis wird nie Gewinn gemacht.', 'با این قیمت هیچ وقت فایده به دست نمی‌آید.'],
        ['Gewinnmaximum: $G\'(x) = 0$ bei $x \\approx ', 'بیشترین فایده: $G\'(x) = 0$ در $x \\approx '], ['$ Stück, $G \\approx ', '$ دانه، $G \\approx '],
        ['$ €', '$ یورو'], ['Kein positives Gewinnmaximum.', 'بیشترین فایدهٔ مثبت وجود ندارد.'],
        // (end prs-19)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // schar (lb7-1, mathe13-prs lb6): the notes start right after the locus formula ("…$. Für $a"): a shorter phrase that
        // starts at that "$" took "Für $" away from the whole note, so the notes are keyed from the "$. " on
        ['$. Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            '$. برای $a \\le 0$ نقطهٔ اکستریمم وجود ندارد: در این صورت $f_a\'(x) = 3x^2 - a$ هیچ صفری با تغییر علامه ندارد.'],
        ['$. Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.',
            '$. هر پارابول این خانواده از مبدأ می‌گذرد، زیرا برای همهٔ $a$ داریم $f_a(0) = 0$.'],
        // (end prs-23b)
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

        // book prs-19 mathe12-prs:
        // efunktion: "$f$ ist überall streng monoton steigend, weil $f'(x)$ immer positiv ist." (the verb goes to the end), and the
        // interest sentence "Ein Euro, 100 % Zinsen im Jahr, monatlich verzinst: 12-mal …" (frequency and count change places)
        [/\$f\$ ist überall streng monoton (steigend|fallend), weil \$f'\(x\)\$ immer (positiv|negativ) ist\./g,
            (m, a, b) => '$f$ در همه جا اکیداً ' + (a === 'steigend' ? 'صعودی' : 'نزولی') + ' است، زیرا $f\'(x)$ همیشه ' + (b === 'positiv' ? 'مثبت' : 'منفی') + ' است.'],
        [/Ein Euro, 100\s?[%٪] Zinsen im Jahr, (\S+) verzinst: ([\d\u00a0\u202f.]+)-mal /g, (m, t, n) => 'یک یورو با 100٪ ربح در سال، ربح ' +
            ({ 'jährlich': 'سالانه', 'halbjährlich': 'هر شش ماه', 'vierteljährlich': 'هر سه ماه', 'monatlich': 'ماهانه', 'wöchentlich': 'هفته‌وار',
               'täglich': 'روزانه', 'stündlich': 'هر ساعت', 'minütlich': 'هر دقیقه' }[t] || t) + ': ' + n.replace(/\./g, '\u00a0') + ' بار '],
        // gewinn: the value of the price slider ("30 €")
        [/^(\d+) €$/, '$1\u00a0یورو'],
        // (end prs-19)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ]
});
