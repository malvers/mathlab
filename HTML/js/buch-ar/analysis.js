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
        'Funktionenschar mit Ortskurve': 'عائلة دوال مع منحنى المحل الهندسي', 'Parameter $a$': 'الوسيط $a$', 'Ortskurve der Extrempunkte zeigen': 'إظهار منحنى المحل الهندسي للنقاط القصوى',
        'Büschel': 'حزمة مستقيمات', 'Parallelen': 'مستقيمات متوازية', 'Gerade und Parabel': 'مستقيم وقطع مكافئ', 'Geradenschar': 'عائلة مستقيمات',
        'Geradenschar mit der hervorgehobenen Geraden für den gewählten Parameter': 'عائلة مستقيمات مع إبراز المستقيم الخاص بالوسيط المختار',
        'Funktionenschar': 'عائلة دوال',
        // (end ar-14)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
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
            'كل المستقيمات تمرّ بالنقطة $(2; 1)$: عند $x = 2$ يختفي $a$. الوسيط هو الميل، لكن مستقيمًا واحدًا ينقص: المستقيم الرأسي $x = 2$.'],
        ['Alle Geraden gehen durch $(2 \\mid 1)$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.',
            'كل المستقيمات تمرّ بالنقطة $(2; 1)$: عند $x = 2$ يختفي $a$. الوسيط هو الميل، لكن مستقيمًا واحدًا ينقص: المستقيم الرأسي $x = 2$.'],
        ['Die Steigung ist immer $0{,}5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.',
            'الميل دائمًا $0{,}5$: المستقيمات متوازية وليس لها نقطة مشتركة. والوسيط يزيحها.'],
        ['Schnitt mit $y = x^2 + 2$: $x^2 - ', 'التقاطع مع $y = x^2 + 2$: $x^2 - '], ['x + 1 = 0$, Diskriminante $a^2 - 4 = ', 'x + 1 = 0$، المميّز $a^2 - 4 = '],
        ['zwei Schnittpunkte.', 'نقطتا تقاطع.'], ['kein gemeinsamer Punkt.', 'لا توجد نقطة مشتركة.'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', 'نقطة واحدة بالضبط: المستقيم <b>يمسّ</b> القطع المكافئ عند $x = '],
        ['$. Das passiert für $a = \\pm 2$.', '$. ويحدث ذلك عند $a = \\pm 2$.'],
        // (end ar-14)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // schar, abstandmin, geradenschar: a line that starts with a formula gets U+200F, so it runs right to left (plaintext)
        [/(<p style="margin:0 0 6px">)(?=\$(?:f\(x\) = |f_a|\\begin|y = ))/g, '$1\u200f'],
        // (end ar-14)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
