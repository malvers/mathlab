/* js/buch-ar/gy12lk.js — Arabic for the widgets of js/buch-gy12lk.js.
 * Loaded by the Arabic editions right after js/buch-gy12lk.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy12lk.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy12lk', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-18 mathegy12lk-ar:
        // the helpers of the module (outside every widget; check.mjs gy12lk/*): the solids of rotation, the improper integrals
        'Kegel': 'المخروط', 'Kugel': 'الكرة', 'Paraboloid': 'المجسّم المكافئ', 'Fass': 'البرميل', '1/√x bei 0': 'قرب 0: \u200e1/√x',
        // normalverteilung and moivre (lb6): Normalverteilung = التوزيع الطبيعي, Dichte(funktion) = (دالة) الكثافة, Verteilungsfunktion = دالة التوزيع,
        // standardisieren = التوحيد المعياري, Glockenkurve = منحنى الجرس, Säule = عمود, Histogramm = المدرّج التكراري (ar-13)
        'ml': 'مل', 'Erwartungswert $\\mu$': 'القيمة المتوقعة $\\mu$', 'Standardabweichung $\\sigma$': 'الانحراف المعياري $\\sigma$', '$\\sigma$-Regeln': 'قواعد $\\sigma$',
        'Dichte': 'الكثافة', 'Verteilungsfunktion': 'دالة التوزيع', 'Ansicht': 'المنظر', 'Histogramm': 'المدرّج التكراري', 'standardisiert': 'معياري',
        'Dichtefunktion der Normalverteilung mit markierter Fläche': 'دالة الكثافة للتوزيع الطبيعي مع مساحة محدّدة',
        'erfüllt': 'محقَّق', 'nicht erfüllt': 'غير محقَّق',
        'Histogramm der Binomialverteilung mit der Glockenkurve gleichen Erwartungswerts und gleicher Standardabweichung': 'المدرّج التكراري لتوزيع ذي الحدين مع منحنى الجرس الذي له القيمة المتوقعة نفسها والانحراف المعياري نفسه',
        // hesse2d (lb8-1): Hessesche Normalform = صيغة هسه العمودية, Normaleneinheitsvektor = متّجه الوحدة العمودي, Lot = العمود
        'Richtung des Normalenvektors': 'اتجاه المتّجه العمودي',
        'Gerade mit Normaleneinheitsvektor, ein Punkt P und sein Lot auf die Gerade': 'مستقيم مع متّجه الوحدة العمودي، ونقطة P والعمود النازل منها على المستقيم',
        // rotation (lb5-3): Rotationskörper = مجسّم دوراني, Kreisscheibe = قرص دائري
        'Ziehen zum Drehen': 'اسحب لتدوير المجسّم', 'Welcher Körper?': 'أيّ مجسّم؟', 'Kreisscheiben $n$': 'الأقراص الدائرية $n$', 'aus': 'بدون',
        'Rotationskörper im räumlichen Koordinatensystem, durch Ziehen drehbar': 'مجسّم دوراني في نظام الإحداثيات في الفضاء، يمكن تدويره بالسحب',
        // abstand3d (lb8-3): Lotfußpunkt = موقع العمود, windschief = متخالفان
        'Das 3D-Modul fehlt.': 'وحدة العرض ثلاثي الأبعاد غير محمّلة.', 'Beispiel 3': 'المثال 3', 'Ursprungsgerade': 'مستقيم يمر بنقطة الأصل', 'P auf g': 'P على g',
        // integralfunktion (lb5-2): Integralfunktion = دالة التكامل, untere / obere Grenze = الحد الأدنى / الحد الأعلى (ar-14)
        'Welche Funktion?': 'أيّ دالة؟', 'untere Grenze $a$': 'الحد الأدنى $a$', 'Graph von f mit der Fläche von a bis x': 'التمثيل البياني للدالة f مع المساحة من a إلى x',
        'Graph der Integralfunktion mit Tangente': 'التمثيل البياني لدالة التكامل مع المماس',
        // simpson (wb5): Simpsonregel = قاعدة سيمبسون, Abbruchregel = قاعدة التوقّف, Parabelbogen = قوس القطع المكافئ, Streifen = شريط (ar-14)
        'Anzahl der Streifen $n$ (gerade)': 'عدد الشرائط $n$ (زوجي)', 'Graph mit Parabelbögen über je zwei Streifen': 'تمثيل بياني مع أقواس قطوع مكافئة فوق كل شريطين',
        'Trapez': 'شبه منحرف', 'Simpson': 'سيمبسون',
        // uneigentlich (lb9-2): unbegrenzte Fläche = منطقة غير محدودة, Grenze = الحد, Grenzwert = النهاية
        'Grenze': 'الحد', 'obere Grenze $b$': 'الحد الأعلى $b$',
        'Fläche unter einer Kurve bis zu einer verschiebbaren Grenze': 'المساحة تحت منحنًى حتى حدّ يمكن تحريكه',
        // (end ar-18)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-18 mathegy12lk-ar:
        // the cover (an aria-label: a phrase, not a word)
        ['Titelbild: ein Rotationskörper mit Kreisscheiben, ein Binomialhistogramm unter der Glockenkurve, zwei windschiefe Geraden mit ihrem kürzesten Verbindungsstück',
        'صورة الغلاف: مجسّم دوراني مع أقراص دائرية، ومدرّج تكراري لتوزيع ذي الحدين تحت منحنى الجرس، ومستقيمان متخالفان مع أقصر قطعة تصل بينهما'],
        // normalverteilung and moivre (lb6); " und $\sigma = " after the unit rule (the unit leaves the TeX, see the rules)
        [' mit $\\mu = ', ' مع $\\mu = '], ['$ und $\\sigma = ', '$ و$\\sigma = '], [' und $\\sigma = ', ' و$\\sigma = '],
        ['Standardisieren: $Z = \\dfrac{X - \\mu}{\\sigma}$ ist standardnormalverteilt.', 'التوحيد المعياري: $Z = \\dfrac{X - \\mu}{\\sigma}$ يتبع التوزيع الطبيعي المعياري.'],
        ['. Das ist die gelbe Fläche.', '. وهذه هي المساحة الصفراء.'], ['. Das ist der gelbe Anstieg der Verteilungsfunktion.', '. وهذه هي الزيادة الصفراء في دالة التوزيع.'],
        ['Standardisiert: Jede Säule wird um $\\mu$ verschoben, in der Breite durch $\\sigma$ geteilt und in der Höhe mit $\\sigma$ multipliziert. Für großes $n$ legen sich alle Histogramme auf dieselbe Kurve $\\varphi$.',
        'بعد التوحيد المعياري: يُزاح كل عمود بمقدار $\\mu$، ويُقسَم عرضه على $\\sigma$ ويُضرَب ارتفاعه في $\\sigma$. ومن أجل $n$ كبير تنطبق كل المدرّجات التكرارية على المنحنى نفسه $\\varphi$.'],
        ['Größte Abweichung zwischen $P(X = k)$ und der Glockenkurve an der Stelle $k$: $', 'أكبر فرق بين $P(X = k)$ ومنحنى الجرس عند الموضع $k$: $'],
        ['Erwartungswert $\\mu = n \\cdot p = ', 'القيمة المتوقعة $\\mu = n \\cdot p = '],
        ['$, Standardabweichung $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx ', '$، الانحراف المعياري $\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)} \\approx '],
        ['Laplace-Bedingung $\\sigma > 3$: ', 'شرط لابلاس $\\sigma > 3$: '],
        // hesse2d
        ['Hessesche Normalform: $', 'صيغة هسه العمودية: $'], ['mit $|\\vec n_0| = 1$.', 'مع $|\\vec n_0| = 1$.'], ['Punkt einsetzen: $', 'التعويض بالنقطة: $'],
        ['Abstand $d(P, g) \\approx ', 'البُعد $d(P, g) \\approx '],
        ['P liegt auf der Geraden.', 'تقع P على المستقيم.'], ['Positiv: P liegt auf der Seite, in die $\\vec n_0$ zeigt.', 'موجب: تقع P في الجهة التي يشير إليها $\\vec n_0$.'],
        ['Negativ: P liegt auf der anderen Seite.', 'سالب: تقع P في الجهة الأخرى.'],
        // rotation
        ['$, Abweichung $', '$، الفرق $'],
        ['Schalte Kreisscheiben zu: Jede Scheibe hat das Volumen $\\pi \\, r^2 \\, \\Delta x$ mit $r = f(x)$.', 'أضِف أقراصًا دائرية: حجم كل قرص $\\pi \\, r^2 \\, \\Delta x$ مع $r = f(x)$.'],
        // abstand3d
        ['Lotfußpunkt: $', 'موقع العمود: $'], ['$ gibt $t = ', '$ يعطي $t = '], ['$, also $F(', '$، إذن $F('], [')$ und $d(P, g) = ', ')$ و$d(P, g) = '],
        ['Kontrolle mit dem Vektorprodukt: $', 'التحقق بالضرب المتّجهي: $'],
        ['. $P$ liegt auf $g$.', '. تقع $P$ على $g$.'],
        ['$: Die Geraden sind parallel. Dann ist ihr Abstand der Abstand des Punktes $Q$ von $g$: $d ', '$: المستقيمان متوازيان. فالبُعد بينهما هو بُعد النقطة $Q$ عن $g$: $d '],
        [', sie sind identisch.', '، فهما منطبقان.'], ['$ steht auf beiden Geraden senkrecht, $', '$ عمودي على المستقيمين كليهما، $'],
        // integralfunktion
        ['An der Stelle $x = ', 'عند الموضع $x = '],
        [' (x links von a: das Integral zählt rückwärts)', ' (x على يسار a: التكامل يُحسَب بالاتجاه المعاكس)'],
        ['Die pinke Tangente an $I$ hat die Steigung $', 'ميل المماس الوردي للتمثيل البياني لـ$I$ يساوي $'], ['$, und das ist genau $f(', '$، وهذا بالضبط $f('],
        [')$. Das ist der Hauptsatz: $I_a\'(x) = f(x)$.', ')$. هذه هي المبرهنة الأساسية: $I_a\'(x) = f(x)$.'],
        // simpson (wb5)
        ['$. Simpson mit $n = ', '$. سيمبسون مع $n = '], ['<th>Trapez</th>', '<th>شبه منحرف</th>'], ['<th>Simpson</th>', '<th>سيمبسون</th>'],
        ['Abbruchregel „zwei Simpson-Werte unterscheiden sich um weniger als $10^{-6}$“: ', 'قاعدة التوقّف «تختلف قيمتا سيمبسون بأقل من $10^{-6}$»: '],
        ['erst sehr spät erfüllt.', 'لا تتحقّق إلا متأخرة جدًا.'],
        // uneigentlich (lb9-2)
        [' (die Grenze liegt weit rechts außerhalb des Bildes)', ' (الحد بعيد جدًا إلى اليمين خارج الصورة)'], ['Grenzwert: $', 'النهاية: $'],
        [': Die Fläche ist unbegrenzt, obwohl der Graph sich der Achse nähert.', ': المساحة غير محدودة، مع أن التمثيل البياني يقترب من المحور.'],
        [': Die unbegrenzte Fläche hat einen endlichen Inhalt.', ': لهذه المنطقة غير المحدودة مساحة منتهية.'],
        // (end ar-18)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-18 mathegy12lk-ar:
        // all widgets of the module: a line that starts with a formula gets U+200F, so it runs right to left (plaintext)
        [/(<p style="margin:(?:0|0 0 6px|6px 0 0)">)(?=\$)/g, '$1\u200f'],
        // normalverteilung: the unit of the filling machine (data-unit="ml") leaves the TeX ("$500\,\text{ml}$" → "$500$ مل")
        [/\\,\\text\{ml\}\$/g, '$$ مل'],
        // rotation: "$f(x) = …$ auf $[-2;\ 2]$ dreht sich um die $x$-Achse: "
        [/\$ auf \$\[([^\]$]*)\]\$ dreht sich um die \$x\$-Achse: /g, '$$ على الفترة $$[$1]$$ يدور حول محور $$x$$: '],
        // rotation: "Summe der 12 Kreisscheiben (Radius in der Mitte jedes Streifens): " with the Arabic counting forms
        [/Summe der (\d+) Kreisscheiben \(Radius in der Mitte jedes Streifens\): /g, (m, n) => 'مجموع ' + (+n === 1 ? 'القرص الدائري الواحد' : +n === 2 ? 'القرصين الدائريين' :
            n + ' ' + (+n <= 10 ? 'أقراص دائرية' : 'قرصًا دائريًا')) + ' (نصف القطر في منتصف كل شريط): '],
        // abstand3d: intersection point S, skew lines with the feet F and G
        [/\. Abstand \$0\$: Die Geraden <b>schneiden<\/b> sich in \$S\(([^)]*)\)\$\./g, '. البُعد $$0$$: المستقيمان <b>يتقاطعان</b> في $$S($1)$$.'],
        [/\. <b>Windschief<\/b>; das kürzeste Verbindungsstück \(pink\) verbindet \$F\(([^)]*)\)\$ und \$G\(([^)]*)\)\$\./g, '. المستقيمان <b>متخالفان</b>؛ وأقصر قطعة تصل بينهما (بالوردي) تصل $$F($1)$$ بـ$$G($2)$$.'],
        // simpson (wb5): the error ratios and the stopping rule
        [/Doppelt so viele Streifen: Trapezfehler etwa durch \$([^$]*)\$, Simpsonfehler etwa durch \$([^$]*)\$ geteilt\. /g,
        'عند مضاعفة عدد الشرائط: يُقسَم خطأ طريقة أشباه المنحرف على $$$1$$ تقريبًا، ويُقسَم خطأ سيمبسون على $$$2$$ تقريبًا. '],
        [/erfüllt ab \$n = (\d+)\$\./g, 'تتحقّق ابتداءً من $$n = $1$$.'],
        // (end ar-18)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
