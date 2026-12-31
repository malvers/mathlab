/* js/buch-ar/bgy13lk.js — Arabic for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Arabic editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/bgy13lk.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('bgy13lk', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-24 pruefung-ar:
        // module helpers LEO (leontief) and UEB (uebergang, a BGY 13 LK widget, here only because check.mjs reads the helpers):
        // the three sectors (the letters L, I, D of the table stay Latin and are explained in the legend), the beetle stages,
        // the providers. Sektor = قطاع, Endnachfrage = الطلب النهائي, Technologiematrix = مصفوفة التقنية, ME = وحدة كمية
        'Landwirtschaft': 'الزراعة', 'Industrie': 'الصناعة', 'Dienstleistung': 'الخدمات', 'Markt': 'السوق',
        'Eier': 'البيوض', 'Larven': 'اليرقات', 'Käfer': 'الخنافس', 'Anbieter A': 'المزوّد A', 'Anbieter B': 'المزوّد B', 'Anbieter C': 'المزوّد C',
        // matrixinverse (abi-leontief): Gauss-Jordan scheme (A | E); invertierbar = قابلة للعكس, Pivotelement = العنصر المحوري (ar-13);
        // the buttons with the words of gy5 / gy7 (those modules are not loaded on abi-leontief)
        'nicht invertierbar': 'غير قابلة للعكس', 'Beispielmatrix': 'مصفوفة مثال',
        'Nächster Schritt': 'الخطوة التالية', 'Alle Schritte': 'كل الخطوات', 'Von vorn': 'من البداية',
        // (end ar-24)

        // book ar-23b mathe13lk-ar:
        // uebergang (wp2-3, abi): Population = الجماعة الحيوية, Übergangsmatrix / -graph = مصفوفة / مخطط الانتقال,
        // Grenzmatrix = مصفوفة النهاية, Fixvektor = المتّجه الثابت, Klasse = الفئة, zyklisch = دوري ('1 Schritt', '10 Schritte' as lgs.js,
        // which wp2-3 does not load; 'Modell' as js/buch-ar.js)
        'Käferpopulation': 'جماعة الخنافس', 'Kundenwanderung': 'انتقال الزبائن', 'Eier je Käfer $f$': 'البيوض لكل خنفساء $f$', 'Modell': 'النموذج',
        '1 Schritt': 'خطوة واحدة', '10 Schritte': '10 خطوات', 'Zurück auf Start': 'العودة إلى البداية',
        // biquadratisch (lb7-1): Substitution = التعويض, Diskriminante = المميّز (as ar-8/ar-9)
        'Koeffizient $p$': 'المعامل $p$', 'Koeffizient $q$': 'المعامل $q$',
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-24 pruefung-ar:
        // matrixinverse (abi-leontief)
        ['Weiter mit „Nächster Schritt“.', 'تابع بزر «الخطوة التالية».'],
        ['Neben $A$ steht die Einheitsmatrix $E$. Ziel: links $E$ erzeugen, mit denselben Zeilenumformungen wie rechts.',
            'بجانب $A$ مصفوفة الوحدة $E$. الهدف: الحصول على $E$ في اليسار، بالعمليات نفسها على الصفوف كما في اليمين.'],
        ['Die dritte Zeile von $A$ ist die Summe der ersten beiden. Dann hat $A \\cdot \\vec{x} = \\vec{b}$ entweder keine oder unendlich viele Lösungen, nie genau eine.',
            'الصف الثالث من $A$ هو مجموع الصفين الأولين. عندئذٍ ليس للنظام $A \\cdot \\vec{x} = \\vec{b}$ أي حل أو له عدد لا نهائي من الحلول، ولا يكون له حل واحد أبدًا.'],
        ['Links lässt sich keine Einheitsmatrix mehr erzeugen: Eine Zeile wird links ganz null, oder in einer Spalte gibt es keine Zahl $\\neq 0$ mehr.',
            'لم يعد ممكنًا الحصول على مصفوفة الوحدة في اليسار: يصير أحد الصفوف في اليسار أصفارًا كله، أو لا يبقى في أحد الأعمدة عدد $\\neq 0$.'],
        [' <b>$A$ ist nicht invertierbar.</b>', ' <b>المصفوفة $A$ غير قابلة للعكس.</b>'],
        ['Links steht $E$, rechts steht $A^{-1}$.', 'في اليسار $E$، وفي اليمين $A^{-1}$.'],
        ['$. Probe: $A \\cdot A^{-1} = E$, zum Beispiel erste Zeile mal erste Spalte: $', '$. التحقق: $A \\cdot A^{-1} = E$، مثلًا الصف الأول في العمود الأول: $'],
        ['Das Gleichungssystem $A \\cdot \\vec{x} = ', 'نظام المعادلات $A \\cdot \\vec{x} = '],
        ['$ hat die Lösung $\\vec{x} = A^{-1} \\cdot \\vec{b} = ', '$ حلّه $\\vec{x} = A^{-1} \\cdot \\vec{b} = '],
        // leontief (abi-leontief): the slider labels, the legend and the summary
        ['Endnachfrage Landwirtschaft ', 'الطلب النهائي للزراعة '], ['Endnachfrage Industrie ', 'الطلب النهائي للصناعة '],
        ['Endnachfrage Dienstleistung ', 'الطلب النهائي للخدمات '], ['Endnachfrage ', 'الطلب النهائي '],
        ['Zeile: liefernder Sektor, Spalte: empfangender Sektor. ', 'الصف: القطاع المورِّد، العمود: القطاع المستلِم. '],
        ['L = Landwirtschaft, I = Industrie, D = Dienstleistung', 'L: الزراعة، I: الصناعة، D: الخدمات'],
        ['. Summe = Produktion, alle Angaben gerundet in ME.', '. المجموع هو الإنتاج؛ كل القيم مقرّبة بوحدات الكمية.'],
        ['Technologiematrix $A = ', 'مصفوفة التقنية $A = '], ['$, Leontief-Inverse $', '$، معكوس ليونتيف $'],
        ['$. Jede Zeile der Tabelle geht auf: Lieferungen an die drei Sektoren plus Endnachfrage ergeben die Produktion. ',
            '$. كل صف في الجدول متوازن: التوريدات إلى القطاعات الثلاثة مع الطلب النهائي تساوي الإنتاج. '],
        ['Insgesamt werden ', 'يُنتَج إجمالًا '], [' ME erzeugt, damit ', ' وحدة كمية، كي تصل '], [' ME den Markt erreichen.', ' وحدة كمية إلى السوق.'],
        // the slider values "100 ME": the short unit word, so the value fits beside the slider at 390 px
        [' ME', ' وحدة'],
        // (end ar-24)

        // book ar-23b mathe13lk-ar:
        // titelbildbgy13lk (the start page of mathe13lk-ar)
        ['Titelbild: Trapeze unter einer Kurve, eine Glockenkurve mit rotem Ablehnungsbereich, ein Kreislauf Ei, Larve, Käfer',
            'صورة الغلاف: أشباه منحرفات تحت منحنى، ومنحنى جرسي بمنطقة رفض حمراء، ودورة بيضة ويرقة وخنفساء'],
        // uebergang: the stage and provider names inside the summary sentence (the whole labels are words of block ar-24)
        ['Eier', 'البيوض'], ['Larven', 'اليرقات'], ['Käfer', 'الخنافس'],
        ['Anbieter A', 'المزوّد A'], ['Anbieter B', 'المزوّد B'], ['Anbieter C', 'المزوّد C'],
        ['Übergangsgraph mit drei Zuständen und den Übergangsanteilen an den Pfeilen', 'مخطط الانتقال بثلاث حالات ونسب الانتقال على الأسهم'],
        ['Verlauf der drei Klassen über die Schritte n', 'تطوّر الفئات الثلاث عبر الخطوات n'],
        [' \\cdot E$: Nach jeweils drei Schritten ist jede Klasse ', ' \\cdot E$: بعد كل ثلاث خطوات تكون كل فئة '],
        ['<b>genau so groß wie vorher</b>, die Population schwankt zyklisch.', '<b>بالحجم نفسه تمامًا كما كانت</b>، والجماعة تتذبذب دوريًا.'],
        ['$. Mit wachsendem $n$ werden die Spalten von $P^n$ gleich: Sie nähern sich der <b>Grenzmatrix</b>, deren Spalten alle der <b>Fixvektor</b> sind.',
            '$. ومع تزايد $n$ تتساوى أعمدة $P^n$: فهي تقترب من <b>مصفوفة النهاية</b>، التي أعمدتها كلها هي <b>المتّجه الثابت</b>.'],
        ['Fixvektor aus $P \\cdot \\vec{v} = \\vec{v}$ und $v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx ',
            'المتّجه الثابت من $P \\cdot \\vec{v} = \\vec{v}$ و$v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx '],
        ['$. Langfristig: ', '$. على المدى الطويل: '], [' der Kundschaft, egal wie es anfing.', ' من الزبائن، أيًّا كانت البداية.'],
        // biquadratisch (lb7-1)
        ['Die Parabel h(z) = z² + p·z + q mit ihren Nullstellen', 'القطع المكافئ h(z) = z² + p·z + q وأصفاره'],
        ['Der Graph von f(x) = x⁴ + p·x² + q mit seinen Nullstellen', 'التمثيل البياني للدالة f(x) = x⁴ + p·x² + q وأصفارها'],
        [' liefert nichts, denn $x^2$ ist nie negativ', ' لا يعطي شيئًا، لأن $x^2$ لا يكون سالبًا أبدًا'],
        [' liefert $x = \\pm', ' يعطي $x = \\pm'], [' liefert $x = 0$', ' يعطي $x = 0$'],
        ['keine Lösung $z$, die Diskriminante ist negativ', 'لا يوجد حلّ $z$، فالمميّز سالب'],
        [' = 0$ wird mit $z = x^2$ zu $z^2', ' = 0$ تصبح مع $z = x^2$ المعادلة $z^2'],
        [' = 0$, Diskriminante $\\tfrac{p^2}{4} - q = ', ' = 0$، والمميّز $\\tfrac{p^2}{4} - q = '],
        ['Keine Lösung', 'لا يوجد حلّ'], ['Eine Lösung', 'حلّ واحد'], [' Lösungen', ' حلول'],
        // the pieces of the growth sentence, as check.mjs reads them one by one (on the page the rules below take the whole sentence)
        ['um den Faktor ', 'بالمعامل '], [' <b>gewachsen</b>.', ' <b>نمت</b>.'], ['auf das ', 'إلى '],
        ['-Fache <b>geschrumpft</b>, die Population stirbt langfristig aus.', ' من حجمها <b>تقلّصت</b>، فتنقرض الجماعة على المدى الطويل.'],
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-24 pruefung-ar:
        // matrixinverse: the steps with the row numbers I, II, III (Latin, as in the scheme)
        [/Zeilen (I{1,3}) und (I{1,3}) tauschen, damit in Spalte (\d) oben keine Null steht\./g, 'بدّل الصفين $1 و$2، كي لا يكون في أعلى العمود $3 صفر.'],
        [/Zeile (I{1,3}) durch \$([^$]+)\$ teilen: Das Pivotelement wird 1\./g, 'اقسم الصف $1 على $$$2$$: يصبح العنصر المحوري 1.'],
        [/In Spalte (\d) Nullen erzeugen: \$/g, 'اجعل في العمود $1 أصفارًا: $$'],
        [/Schritt (\d+) von (\d+): /g, 'الخطوة $1 من $2: '],
        // (end ar-24)

        // book ar-23b mathe13lk-ar:
        // uebergang: growth and decay by the factor q after three steps (Arabic order: verb first, then the factor)
        [/um den Faktor ([\d.,]+) <b>gewachsen<\/b>\./g, 'قد <b>نمت</b> بالمعامل $1.'],
        [/auf das ([\d.,]+)-Fache <b>geschrumpft<\/b>, die Population stirbt langfristig aus\./g, 'قد <b>تقلّصت</b> إلى $1 من حجمها، فتنقرض الجماعة على المدى الطويل.'],
        // the counts after the formula and the long-run shares: the name, a colon and the number (no counting forms needed), Arabic commas
        [/\(Eier ([\d.,]+), Larven ([\d.,]+), Käfer ([\d.,]+)\)/g, '(البيوض: $1، اليرقات: $2، الخنافس: $3)'],
        [/\(Anbieter A ([\d.,]+), Anbieter B ([\d.,]+), Anbieter C ([\d.,]+)\)/g, '(A: $1، B: $2، C: $3)'],
        [/Langfristig: Anbieter A ([\d.,]+ %), Anbieter B ([\d.,]+ %), Anbieter C ([\d.,]+ %) der Kundschaft, egal wie es anfing\./g,
            'على المدى الطويل تكون حصة A من الزبائن $1، وحصة B $2، وحصة C $3، أيًّا كانت البداية.'],
        [/\$, &nbsp; \$\\vec\{x\}_\{/g, '$، &nbsp; $\\vec{x}_{'],
        // biquadratisch: the list of the values of z; two solutions in the dual
        [/\$; \$z = /g, '$؛ $z = '], [/<b>2 Lösungen<\/b>/g, '<b>حلّان</b>'],
        // the result lines of uebergang and biquadratisch start with a formula: U+200F keeps them right to left
        [/(<p style="margin:(?:0|0 0 6px)">)(?=\$(?:U |U\^3|P |P\^\{|x\^4|z = ))/g, '$1\u200f'],
        // (end ar-23b)
    ]
});
