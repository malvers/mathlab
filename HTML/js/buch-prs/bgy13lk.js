/* js/buch-prs/bgy13lk.js — Dari for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Dari editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('bgy13lk', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // module helpers LEO (leontief) and UEB (uebergang, a BGY 13 LK widget, here only because check.mjs reads the helpers):
        // the three sectors (the letters L, I, D of the table stay Latin and are explained in the legend), the beetle stages,
        // the providers. Sektor = سکتور, Endnachfrage = تقاضای نهایی, Technologiematrix = ماتریس تکنالوژی, ME = واحد مقدار
        'Landwirtschaft': 'زراعت', 'Industrie': 'صنعت', 'Dienstleistung': 'خدمات', 'Markt': 'بازار',
        'Eier': 'تخم‌ها', 'Larven': 'لاروها', 'Käfer': 'قنغوزک‌ها', 'Anbieter A': 'فراهم‌کنندهٔ A', 'Anbieter B': 'فراهم‌کنندهٔ B', 'Anbieter C': 'فراهم‌کنندهٔ C',
        // matrixinverse (abi-leontief): Gauss-Jordan scheme (A | E); invertierbar = معکوس‌پذیر, Pivotelement = عنصر محوری (prs-13);
        // the buttons with the words of gy5 / gy7 (those modules are not loaded on abi-leontief)
        'nicht invertierbar': 'معکوس‌ناپذیر', 'Beispielmatrix': 'ماتریس مثال',
        'Nächster Schritt': 'قدم بعدی', 'Alle Schritte': 'همهٔ قدم‌ها', 'Von vorn': 'از سر',
        // (end prs-24)

        // book prs-23b mathe13lk-prs:
        // uebergang (wp2-3, abi): Population = نفوس, Übergangsmatrix / -graph = ماتریس / گراف انتقال, Grenzmatrix = ماتریس لیمت,
        // Fixvektor = وکتور ثابت, Klasse = گروه, zyklisch = دوره‌ای ('1 Schritt', '10 Schritte' as lgs.js, which wp2-3 does not load)
        'Käferpopulation': 'نفوس قنغوزک‌ها', 'Kundenwanderung': 'جابه‌جایی مشتریان', 'Eier je Käfer $f$': 'تخم فی قنغوزک $f$', 'Modell': 'مدل',
        '1 Schritt': '1 قدم', '10 Schritte': '10 قدم', 'Zurück auf Start': 'برگشت به آغاز',
        // biquadratisch (lb7-1): Substitution = تعویض متحول, Diskriminante = دیسکریمینانت (the term of round 8)
        'Koeffizient $p$': 'ضریب $p$', 'Koeffizient $q$': 'ضریب $q$',
        // (end prs-23b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // matrixinverse (abi-leontief)
        ['Weiter mit „Nächster Schritt“.', 'بعد دکمهٔ «قدم بعدی» را بزنید.'],
        ['Neben $A$ steht die Einheitsmatrix $E$. Ziel: links $E$ erzeugen, mit denselben Zeilenumformungen wie rechts.',
            'کنار $A$ ماتریس واحد $E$ قرار دارد. هدف: در طرف چپ $E$ را بسازید، با همان عملیه‌های سطری که در طرف راست انجام می‌شوند.'],
        ['Die dritte Zeile von $A$ ist die Summe der ersten beiden. Dann hat $A \\cdot \\vec{x} = \\vec{b}$ entweder keine oder unendlich viele Lösungen, nie genau eine.',
            'سطر سوم $A$ مجموع دو سطر اول است. در این صورت $A \\cdot \\vec{x} = \\vec{b}$ یا هیچ حل ندارد یا بی‌نهایت حل دارد، هیچ‌گاه پوره یک حل.'],
        ['Links lässt sich keine Einheitsmatrix mehr erzeugen: Eine Zeile wird links ganz null, oder in einer Spalte gibt es keine Zahl $\\neq 0$ mehr.',
            'در طرف چپ دیگر ماتریس واحد ساخته نمی‌شود: یک سطر در طرف چپ کاملاً صفر می‌شود، یا در یک ستون دیگر هیچ عدد $\\neq 0$ وجود ندارد.'],
        [' <b>$A$ ist nicht invertierbar.</b>', ' <b>$A$ معکوس‌ناپذیر است.</b>'],
        ['Links steht $E$, rechts steht $A^{-1}$.', 'در طرف چپ $E$ و در طرف راست $A^{-1}$ قرار دارد.'],
        ['$. Probe: $A \\cdot A^{-1} = E$, zum Beispiel erste Zeile mal erste Spalte: $', '$. امتحان: $A \\cdot A^{-1} = E$، مثلاً سطر اول ضرب ستون اول: $'],
        ['Das Gleichungssystem $A \\cdot \\vec{x} = ', 'سیستم معادلات $A \\cdot \\vec{x} = '],
        ['$ hat die Lösung $\\vec{x} = A^{-1} \\cdot \\vec{b} = ', '$ این حل را دارد: $\\vec{x} = A^{-1} \\cdot \\vec{b} = '],
        // leontief (abi-leontief): the slider labels, the legend and the summary
        ['Endnachfrage Landwirtschaft ', 'تقاضای نهایی زراعت '], ['Endnachfrage Industrie ', 'تقاضای نهایی صنعت '],
        ['Endnachfrage Dienstleistung ', 'تقاضای نهایی خدمات '], ['Endnachfrage ', 'تقاضای نهایی '],
        ['Zeile: liefernder Sektor, Spalte: empfangender Sektor. ', 'سطر: سکتور دهنده، ستون: سکتور گیرنده. '],
        ['L = Landwirtschaft, I = Industrie, D = Dienstleistung', 'L: زراعت، I: صنعت، D: خدمات'],
        ['. Summe = Produktion, alle Angaben gerundet in ME.', '. مجموع یعنی تولید؛ همهٔ مقدارها گردشده و به واحد مقدار.'],
        ['Technologiematrix $A = ', 'ماتریس تکنالوژی $A = '], ['$, Leontief-Inverse $', '$، معکوس لئونتیف $'],
        ['$. Jede Zeile der Tabelle geht auf: Lieferungen an die drei Sektoren plus Endnachfrage ergeben die Produktion. ',
            '$. هر سطر جدول جور می‌آید: تحویل‌ها به سه سکتور به اضافهٔ تقاضای نهایی، تولید را می‌دهند. '],
        ['Insgesamt werden ', 'در مجموع '], [' ME erzeugt, damit ', ' واحد مقدار تولید می‌شود تا '], [' ME den Markt erreichen.', ' واحد مقدار به بازار برسد.'],
        // the slider values "100 ME": the short unit word, so the value fits beside the slider at 390 px
        [' ME', ' واحد'],
        // (end prs-24)

        // book prs-23b mathe13lk-prs:
        // titelbildbgy13lk (the start page of mathe13lk-prs)
        ['Titelbild: Trapeze unter einer Kurve, eine Glockenkurve mit rotem Ablehnungsbereich, ein Kreislauf Ei, Larve, Käfer',
            'تصویر جلد: ذوزنقه‌ها زیر یک منحنی، یک منحنی زنگوله‌ای با ساحهٔ رد سرخ، و چرخهٔ تخم، لارو و قنغوزک'],
        // uebergang: the stage and provider names inside the summary sentence (the whole labels are words of block prs-24)
        ['Eier', 'تخم‌ها'], ['Larven', 'لاروها'], ['Käfer', 'قنغوزک‌ها'],
        ['Anbieter A', 'فراهم‌کنندهٔ A'], ['Anbieter B', 'فراهم‌کنندهٔ B'], ['Anbieter C', 'فراهم‌کنندهٔ C'],
        ['Übergangsgraph mit drei Zuständen und den Übergangsanteilen an den Pfeilen', 'گراف انتقال با سه حالت و سهم‌های انتقال روی تیرها'],
        ['Verlauf der drei Klassen über die Schritte n', 'تغییر سه گروه در قدم‌های n'],
        [' \\cdot E$: Nach jeweils drei Schritten ist jede Klasse ', ' \\cdot E$: بعد از هر سه قدم، هر گروه '],
        ['<b>genau so groß wie vorher</b>, die Population schwankt zyklisch.', '<b>پوره به اندازهٔ قبل است</b>؛ نفوس به طور دوره‌ای نوسان می‌کند.'],
        ['$. Mit wachsendem $n$ werden die Spalten von $P^n$ gleich: Sie nähern sich der <b>Grenzmatrix</b>, deren Spalten alle der <b>Fixvektor</b> sind.',
            '$. با بزرگ شدن $n$ ستون‌های $P^n$ برابر می‌شوند: به <b>ماتریس لیمت</b> نزدیک می‌شوند که همهٔ ستون‌هایش <b>وکتور ثابت</b> اند.'],
        ['Fixvektor aus $P \\cdot \\vec{v} = \\vec{v}$ und $v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx ',
            'وکتور ثابت از $P \\cdot \\vec{v} = \\vec{v}$ و $v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx '],
        ['$. Langfristig: ', '$. در درازمدت: '], [' der Kundschaft, egal wie es anfing.', ' از مشتریان، صرف نظر از این‌که آغاز چگونه بود.'],
        // biquadratisch (lb7-1)
        ['Die Parabel h(z) = z² + p·z + q mit ihren Nullstellen', 'پارابول h(z) = z² + p·z + q با صفرهای آن'],
        ['Der Graph von f(x) = x⁴ + p·x² + q mit seinen Nullstellen', 'گراف f(x) = x⁴ + p·x² + q با صفرهای آن'],
        [' liefert nichts, denn $x^2$ ist nie negativ', ' هیچ حلی نمی‌دهد، زیرا $x^2$ هرگز منفی نیست'],
        [' liefert $x = \\pm', ' نتیجه می‌دهد $x = \\pm'], [' liefert $x = 0$', ' نتیجه می‌دهد $x = 0$'],
        ['keine Lösung $z$, die Diskriminante ist negativ', 'هیچ حل $z$ وجود ندارد، دیسکریمینانت منفی است'],
        [' = 0$ wird mit $z = x^2$ zu $z^2', ' = 0$ با $z = x^2$ به $z^2'],
        [' = 0$, Diskriminante $\\tfrac{p^2}{4} - q = ', ' = 0$ تبدیل می‌شود؛ دیسکریمینانت $\\tfrac{p^2}{4} - q = '],
        ['Keine Lösung', 'حل ندارد'], ['Eine Lösung', 'یک حل'], [' Lösungen', ' حل'],
        // the pieces of the growth sentence, as check.mjs reads them one by one (on the page the rules below take the whole sentence)
        ['um den Faktor ', 'با ضریب '], [' <b>gewachsen</b>.', ' <b>رشد کرده است</b>.'], ['auf das ', 'به '],
        ['-Fache <b>geschrumpft</b>, die Population stirbt langfristig aus.', ' برابر اندازهٔ قبل <b>کوچک شده است</b>؛ نفوس در درازمدت از بین می‌رود.'],
        // (end prs-23b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // matrixinverse: the steps with the row numbers I, II, III (Latin, as in the scheme)
        [/Zeilen (I{1,3}) und (I{1,3}) tauschen, damit in Spalte (\d) oben keine Null steht\./g, 'سطرهای $1 و $2 را جابه‌جا کنید تا در ستون $3 در بالا صفر نباشد.'],
        [/Zeile (I{1,3}) durch \$([^$]+)\$ teilen: Das Pivotelement wird 1\./g, 'سطر $1 را بر $$$2$$ تقسیم کنید: عنصر محوری 1 می‌شود.'],
        [/In Spalte (\d) Nullen erzeugen: \$/g, 'در ستون $1 صفرها را بسازید: $$'],
        [/Schritt (\d+) von (\d+): /g, 'قدم $1 از $2: '],
        // (end prs-24)

        // book prs-23b mathe13lk-prs:
        // uebergang: growth and decay by the factor q after three steps; Persian commas in the lists of the summary
        [/um den Faktor ([\d.,]+) <b>gewachsen<\/b>\./g, 'با ضریب $1 <b>رشد کرده است</b>.'],
        [/auf das ([\d.,]+)-Fache <b>geschrumpft<\/b>, die Population stirbt langfristig aus\./g, 'به $1 برابر اندازهٔ قبل <b>کوچک شده است</b>؛ نفوس در درازمدت از بین می‌رود.'],
        // the counts after the formula and the long-run shares: number before the word, the provider letter alone, Persian commas
        [/\(Eier ([\d.,]+), Larven ([\d.,]+), Käfer ([\d.,]+)\)/g, '($1 تخم، $2 لارو، $3 قنغوزک)'],
        [/\(Anbieter A ([\d.,]+), Anbieter B ([\d.,]+), Anbieter C ([\d.,]+)\)/g, '(A: $1، B: $2، C: $3)'],
        [/Langfristig: Anbieter A ([\d.,]+ %), Anbieter B ([\d.,]+ %), Anbieter C ([\d.,]+ %) der Kundschaft, egal wie es anfing\./g,
            'در درازمدت سهم A برابر $1، سهم B برابر $2 و سهم C برابر $3 از مشتریان است، صرف نظر از این‌که آغاز چگونه بود.'],
        [/\$, &nbsp; \$\\vec\{x\}_\{/g, '$، &nbsp; $\\vec{x}_{'],
        // biquadratisch: the list of the values of z
        [/\$; \$z = /g, '$؛ $z = '],
        // (end prs-23b)
    ]
});
