/* js/buch-prs/gy12lk.js — Dari for the widgets of js/buch-gy12lk.js.
 * Loaded by the Dari editions right after js/buch-gy12lk.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy12lk', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-18 mathegy12lk-prs:
        // the helpers of the module (outside every widget; check.mjs gy12lk/*): the solids of rotation, the improper integrals
        'Kegel': 'مخروط', 'Kugel': 'کره', 'Paraboloid': 'پارابولوئید', 'Fass': 'بشکه', '1/√x bei 0': '1/√x در نزدیکی 0',
        // normalverteilung and moivre (lb6): Normalverteilung = توزیع نورمال, Dichte(funktion) = (تابع) کثافت, Verteilungsfunktion = تابع توزیع,
        // standardisieren = معیاری ساختن, Glockenkurve = منحنی زنگوله‌ای, Säule = ستون
        'ml': 'ملی‌لیتر', 'Erwartungswert $\\mu$': 'قیمت متوقعه $\\mu$', 'Standardabweichung $\\sigma$': 'انحراف معیاری $\\sigma$', '$\\sigma$-Regeln': 'قاعده‌های $\\sigma$',
        'Dichte': 'کثافت', 'Verteilungsfunktion': 'تابع توزیع', 'Ansicht': 'نما', 'Histogramm': 'هستوگرام', 'standardisiert': 'معیاری‌شده',
        'Dichtefunktion der Normalverteilung mit markierter Fläche': 'تابع کثافت توزیع نورمال با مساحت نشانی‌شده',
        'erfüllt': 'برقرار است', 'nicht erfüllt': 'برقرار نیست',
        'Histogramm der Binomialverteilung mit der Glockenkurve gleichen Erwartungswerts und gleicher Standardabweichung': 'هستوگرام توزیع دوحده‌ای با منحنی زنگوله‌ای که همان قیمت متوقعه و همان انحراف معیاری را دارد',
        // hesse2d (lb8-1): Hessesche Normalform = شکل نورمال هسه, Normaleneinheitsvektor = وکتور واحد نورمال, Lot = عمود
        'Richtung des Normalenvektors': 'جهت وکتور نورمال',
        'Gerade mit Normaleneinheitsvektor, ein Punkt P und sein Lot auf die Gerade': 'خط مستقیم با وکتور واحد نورمال، یک نقطهٔ P و عمود آن بر خط مستقیم',
        // rotation (lb5-3): Rotationskörper = جسم دورانی, Kreisscheibe = قرص دایره‌ای
        'Ziehen zum Drehen': 'برای چرخاندن بکشید', 'Welcher Körper?': 'کدام جسم؟', 'Kreisscheiben $n$': 'قرص‌های دایره‌ای $n$', 'aus': 'خاموش',
        'Rotationskörper im räumlichen Koordinatensystem, durch Ziehen drehbar': 'جسم دورانی در سیستم کمیات وضعیهٔ فضایی، با کشیدن چرخانده می‌شود',
        // abstand3d (lb8-3): Lotfußpunkt = پای عمود, windschief = متنافر
        'Das 3D-Modul fehlt.': 'ماژول سه‌بعدی بار نشده است.', 'Beispiel 3': 'مثال 3', 'Ursprungsgerade': 'خط مستقیم از مبدأ', 'P auf g': 'P روی g',
        // integralfunktion (lb5-2): Integralfunktion = تابع انتگرالی, untere / obere Grenze = حد پایین / حد بالا
        'Welche Funktion?': 'کدام تابع؟', 'untere Grenze $a$': 'حد پایین $a$', 'Graph von f mit der Fläche von a bis x': 'گراف f با مساحت از a تا x',
        'Graph der Integralfunktion mit Tangente': 'گراف تابع انتگرالی با مماس',
        // simpson (wb5): Simpsonregel = قاعدهٔ سیمپسون, Abbruchregel = قاعدهٔ توقف, Parabelbogen = کمان پارابول
        'Anzahl der Streifen $n$ (gerade)': 'تعداد نوارها $n$ (جفت)', 'Graph mit Parabelbögen über je zwei Streifen': 'گراف با کمان‌های پارابول بالای هر دو نوار',
        'Trapez': 'ذوزنقه', 'Simpson': 'سیمپسون',
        // uneigentlich (lb9-2): unbegrenzte Fläche = مساحت نامحدود (an unbounded region: ساحهٔ نامحدود), Grenze = حد, Grenzwert = لیمت
        'Grenze': 'حد', 'obere Grenze $b$': 'حد بالا $b$',
        'Fläche unter einer Kurve bis zu einer verschiebbaren Grenze': 'مساحت زیر یک منحنی تا یک حد قابل حرکت',
        // (end prs-18)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-18 mathegy12lk-prs:
        // the cover (an aria-label: a phrase, not a word)
        ['Titelbild: ein Rotationskörper mit Kreisscheiben, ein Binomialhistogramm unter der Glockenkurve, zwei windschiefe Geraden mit ihrem kürzesten Verbindungsstück',
        'تصویر جلد: یک جسم دورانی با قرص‌های دایره‌ای، یک هستوگرام توزیع دوحده‌ای زیر منحنی زنگوله‌ای، دو خط مستقیم متنافر با کوتاه‌ترین قطعه خط وصل‌کنندهٔ آن‌ها'],
        // normalverteilung and moivre (lb6)
        [' mit $\\mu = ', ' با $\\mu = '], ['$ und $\\sigma = ', '$ و $\\sigma = '],
        ['Standardisieren: $Z = \\dfrac{X - \\mu}{\\sigma}$ ist standardnormalverteilt.', 'معیاری ساختن: $Z = \\dfrac{X - \\mu}{\\sigma}$ توزیع نورمال معیاری دارد.'],
        ['. Das ist die gelbe Fläche.', '. این همان مساحت زرد است.'], ['. Das ist der gelbe Anstieg der Verteilungsfunktion.', '. این همان افزایش زرد تابع توزیع است.'],
        ['Standardisiert: Jede Säule wird um $\\mu$ verschoben, in der Breite durch $\\sigma$ geteilt und in der Höhe mit $\\sigma$ multipliziert. Für großes $n$ legen sich alle Histogramme auf dieselbe Kurve $\\varphi$.',
        'معیاری‌شده: هر ستون به اندازهٔ $\\mu$ انتقال داده می‌شود، عرض آن بر $\\sigma$ تقسیم و ارتفاع آن در $\\sigma$ ضرب می‌شود. برای $n$ بزرگ همهٔ هستوگرام‌ها روی همان یک منحنی $\\varphi$ قرار می‌گیرند.'],
        ['Größte Abweichung zwischen $P(X = k)$ und der Glockenkurve an der Stelle $k$: $', 'بزرگ‌ترین تفاوت میان $P(X = k)$ و منحنی زنگوله‌ای در نقطهٔ $k$: $'],
        ['Erwartungswert $\\mu = n \\cdot p = ', 'قیمت متوقعه $\\mu = n \\cdot p = '],
        ['$, Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$، انحراف معیاری $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        ['Laplace-Bedingung $\\sigma > 3$: ', 'شرط لاپلاس $\\sigma > 3$: '],
        // hesse2d
        ['Hessesche Normalform: $', 'شکل نورمال هسه: $'], ['mit $|\\vec n_0| = 1$.', 'با $|\\vec n_0| = 1$.'], ['Punkt einsetzen: $', 'قرار دادن نقطه: $'],
        ['Abstand $d(P, g) \\approx ', 'فاصله $d(P, g) \\approx '],
        ['P liegt auf der Geraden.', 'P روی خط مستقیم قرار دارد.'], ['Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.', 'مثبت: P در طرفی قرار دارد که $\\vec n_0$ به آن اشاره می‌کند.'],
        ['Negativ: P liegt auf der anderen Seite.', 'منفی: P در طرف دیگر قرار دارد.'],
        // rotation
        ['$, Abweichung $', '$، تفاوت $'],
        ['Schalte Kreisscheiben zu: Jede Scheibe hat das Volumen $\\pi \\, r^2 \\, \\Delta x$ mit $r = f(x)$.', 'قرص‌های دایره‌ای را روشن کنید: حجم هر قرص $\\pi \\, r^2 \\, \\Delta x$ است، با $r = f(x)$.'],
        // abstand3d
        ['Lotfußpunkt: $', 'پای عمود: $'], ['$ gibt $t = ', '$ قیمت $t = '], ['$, also $F(', '$ را می‌دهد، پس $F('], [')$ und $d(P, g) = ', ')$ و $d(P, g) = '],
        ['Kontrolle mit dem Vektorprodukt: $', 'کنترول با ضرب وکتوری: $'],
        ['. $P$ liegt auf $g$.', '. $P$ روی $g$ قرار دارد.'],
        ['$: Die Geraden sind parallel. Dann ist ihr Abstand der Abstand des Punktes $Q$ von $g$: $d ', '$: خط‌های مستقیم موازی‌اند. پس فاصلهٔ آن‌ها همان فاصلهٔ نقطهٔ $Q$ از $g$ است: $d '],
        [', sie sind identisch.', '، آن‌ها منطبق‌اند.'], ['$ steht auf beiden Geraden senkrecht, $', '$ بر هر دو خط مستقیم عمود است، $'],
        // integralfunktion
        ['An der Stelle $x = ', 'در نقطهٔ $x = '],
        [' (x links von a: das Integral zählt rückwärts)', ' (x در طرف چپ a است: انتگرال به طرف معکوس حساب می‌شود)'],
        ['Die pinke Tangente an $I$ hat die Steigung $', 'مماس گلابی بر $I$ میل $'], ['$, und das ist genau $f(', '$ دارد، و این پوره $f('],
        [')$. Das ist der Hauptsatz: $I_a\'(x) = f(x)$.', ')$ است. این همان قضیهٔ اساسی است: $I_a\'(x) = f(x)$.'],
        // simpson (wb5)
        ['$. Simpson mit $n = ', '$. سیمپسون با $n = '], ['<th>Trapez</th>', '<th>ذوزنقه</th>'], ['<th>Simpson</th>', '<th>سیمپسون</th>'],
        ['Abbruchregel „zwei Simpson-Werte unterscheiden sich um weniger als $10^{-6}$“: ', 'قاعدهٔ توقف «دو قیمت سیمپسون کمتر از $10^{-6}$ با هم فرق دارند»: '],
        ['erst sehr spät erfüllt.', 'فقط خیلی دیر برقرار می‌شود.'],
        // uneigentlich (lb9-2)
        [' (die Grenze liegt weit rechts außerhalb des Bildes)', ' (حد خیلی دور در طرف راست، بیرون از شکل است)'], ['Grenzwert: $', 'لیمت: $'],
        [': Die Fläche ist unbegrenzt, obwohl der Graph sich der Achse nähert.', ': مساحت نامحدود است، با آن که گراف به محور نزدیک می‌شود.'],
        [': Die unbegrenzte Fläche hat einen endlichen Inhalt.', ': این ساحهٔ نامحدود یک مساحت محدود دارد.'],
        // (end prs-18)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-18 mathegy12lk-prs:
        // normalverteilung: the unit of the filling machine (data-unit="ml") only inside \text{…}
        [/\\text\{ml\}/g, '\\text{ملی‌لیتر}'],
        // rotation: "$f(x) = …$ auf $[-2;\ 2]$ dreht sich um die $x$-Achse: "
        [/\$ auf \$\[([^\]$]*)\]\$ dreht sich um die \$x\$-Achse: /g, '$$ در $$[$1]$$ به دور محور $$x$$ می‌چرخد: '],
        // rotation: "Summe der 12 Kreisscheiben (Radius in der Mitte jedes Streifens): "
        [/Summe der (\d+) Kreisscheiben \(Radius in der Mitte jedes Streifens\): /g, 'مجموع $1 قرص دایره‌ای (شعاع در وسط هر نوار): '],
        // abstand3d: intersection point S, skew lines with the feet F and G
        [/\. Abstand \$0\$: Die Geraden <b>schneiden<\/b> sich in \$S\(([^)]*)\)\$\./g, '. فاصله $$0$$: خط‌های مستقیم یکدیگر را در $$S($1)$$ <b>قطع می‌کنند</b>.'],
        [/\. <b>Windschief<\/b>; das kürzeste Verbindungsstück \(pink\) verbindet \$F\(([^)]*)\)\$ und \$G\(([^)]*)\)\$\./g, '. <b>متنافر</b>؛ کوتاه‌ترین قطعه خط وصل‌کننده (گلابی) $$F($1)$$ و $$G($2)$$ را وصل می‌کند.'],
        // simpson (wb5): the error ratios and the stopping rule
        [/Doppelt so viele Streifen: Trapezfehler etwa durch \$([^$]*)\$, Simpsonfehler etwa durch \$([^$]*)\$ geteilt\. /g,
        'نوارها دو برابر: خطای روش ذوزنقه‌ها تقریباً بر $$$1$$ و خطای سیمپسون تقریباً بر $$$2$$ تقسیم می‌شود. '],
        [/erfüllt ab \$n = (\d+)\$\./g, 'از $$n = $1$$ به بعد برقرار است.'],
        // (end prs-18)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ]
});
