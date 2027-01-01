/* js/buch-ar/geometrie.js — Arabic for the widgets of js/buch-geometrie.js.
 * Loaded by the Arabic editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/geometrie.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('geometrie', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-9 mathe9-ar:
        // pythagoras (Hypotenuse = الوتر, Kathete = الضلع القائم as mustalahat.md §4; Kathetensatz / Höhensatz = مبرهنة الضلع
        // القائم / مبرهنة الارتفاع, the two theorems of Euclid; Thaleskreis = دائرة طاليس)
        'Pythagoras': 'فيثاغورس', 'Kathetensatz': 'مبرهنة الضلع القائم', 'Höhensatz': 'مبرهنة الارتفاع', 'Satz': 'المبرهنة',
        'gleichschenklig': 'متساوي الساقين', '3 · 4 · 5': '3، 4، 5',
        'Rechtwinkliges Dreieck mit Quadraten über den Seiten': 'مثلث قائم الزاوية مع مربعات على أضلاعه',
        'Zieh am Punkt $C$. Er bleibt auf dem Thaleskreis über $\\overline{AB}$, deshalb ist der Winkel bei $C$ immer ein rechter.':
            'اسحب النقطة $C$. إنها تبقى على دائرة طاليس المرسومة على $\\overline{AB}$، لذلك تكون الزاوية عند $C$ قائمة دائمًا.',
        'Die beiden Kathetenquadrate haben zusammen genau den Flächeninhalt des Hypotenusenquadrats.':
            'مساحة المربعين المرسومين على الضلعين القائمين معًا تساوي تمامًا مساحة المربع المرسوم على الوتر.',
        'Jedes Kathetenquadrat ist so groß wie das Rechteck darunter.': 'مساحة كل مربع مرسوم على ضلع قائم تساوي مساحة المستطيل الذي تحته.',
        'Das Höhenquadrat ist so groß wie das Rechteck aus den beiden Hypotenusenabschnitten.':
            'مساحة المربع المرسوم على الارتفاع تساوي مساحة المستطيل المكوَّن من جزأي الوتر.',
        // trigo (Sinus, Kosinus, Tangens = الجيب، جيب التمام، الظل; Gegenkathete / Ankathete = الضلع المقابل / الضلع المجاور, mustalahat.md §4)
        'Sinus': 'الجيب', 'Kosinus': 'جيب التمام', 'Tangens': 'الظل', 'Verhältnis': 'النسبة',
        'Winkel $\\alpha$': 'الزاوية $\\alpha$', 'Hypotenuse $c$': 'الوتر $c$',
        // SVG text runs left to right: the letter first, so that an Arabic reader meets the word first («الضلع المقابل a» from the right)
        'Gegenkathete a': 'a الضلع المقابل', 'Ankathete b': 'b الضلع المجاور', 'Hypotenuse c': 'c الوتر',
        'Rechtwinkliges Dreieck mit Winkel alpha': 'مثلث قائم الزاوية مع الزاوية ألفا',
        'Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.':
            'غيّر $c$: يكبر المثلث أو يصغر، لكن النسب الثلاث تبقى كما هي. إنها تتعلّق بالزاوية فقط.',
        // spitzkoerper (Pyramide = هرم, Kreiskegel = مخروط دائري, Seitenhöhe = الارتفاع الجانبي, Seitenkante = الحرف الجانبي,
        // Hilfsdreieck = مثلث مساعد; the letters G, M, O, V of the German book stay)
        'Quadratische Pyramide': 'هرم مربع القاعدة', 'Kreiskegel': 'مخروط دائري', 'Körper': 'المجسّم',
        'Seitenhöhe': 'الارتفاع الجانبي', 'Seitenkante': 'الحرف الجانبي', 'Hilfsdreieck': 'المثلث المساعد',
        'Grundkante $a$': 'حرف القاعدة $a$', 'Höhe $h$': 'الارتفاع $h$', 'Radius $r$': 'نصف القطر $r$',
        'Quadratische Pyramide im Schrägbild mit Hilfsdreieck': 'رسم مائل لهرم مربع القاعدة مع المثلث المساعد',
        'Kreiskegel im Schrägbild mit Hilfsdreieck': 'رسم مائل لمخروط دائري مع المثلث المساعد',
        // goldenerschnitt (Goldener Schnitt = النسبة الذهبية, Pentagramm = النجمة الخماسية, Spirale = الحلزون; buttons as verbal nouns)
        'Strecke teilen': 'تقسيم القطعة', 'Goldenes Rechteck': 'المستطيل الذهبي', 'Pentagramm': 'النجمة الخماسية', 'Ansicht': 'المنظر',
        'Golden teilen': 'التقسيم الذهبي', 'Quadrate abschneiden': 'قطع المربعات', 'Seite': 'الضلع',
        'Strecke AB mit Teilungspunkt T': 'القطعة المستقيمة AB مع نقطة التقسيم T', 'Goldenes Rechteck, in Quadrate zerlegt, mit Spirale': 'مستطيل ذهبي مجزّأ إلى مربعات، مع حلزون',
        'Regelmäßiges Fünfeck mit Pentagramm': 'خماسي منتظم مع نجمة خماسية',
        'Ganzes : größerer Teil': 'الكل : الجزء الأكبر', 'größerer : kleinerer Teil': 'الجزء الأكبر : الجزء الأصغر',
        'größerer Teil': 'الجزء الأكبر', 'kleinerer Teil': 'الجزء الأصغر',
        'Zieh den Punkt $T$, bis beide Verhältnisse gleich sind.': 'اسحب النقطة $T$ حتى تتساوى النسبتان.',
        // vieleck (mathe8: Archimedes' polygons inside and outside the circle; مضلّع مرسوم داخل الدائرة / خارجها)
        'Ecken verdoppeln': 'مضاعفة عدد الرؤوس', 'Zurück auf 6': 'العودة إلى 6', 'Anzahl der Ecken $n$': 'عدد الرؤوس $n$',
        'Kreis mit einbeschriebenem und umbeschriebenem Vieleck': 'دائرة مع مضلّع مرسوم داخلها ومضلّع مرسوم خارجها', 'innen': 'في الداخل', 'außen': 'في الخارج',
        // (end ar-9)

        // book ar-10 mathegy9-ar:
        // kreisteil (lb2): Kreisbogen = القوس الدائري, Kreisausschnitt = القطاع الدائري (mustalahat §4 قوس · قطاع دائري),
        // Mittelpunktswinkel = الزاوية المركزية (as ar-9)
        'Mittelpunktswinkel $\\alpha$': 'الزاوية المركزية $\\alpha$', 'Kreisbogen': 'القوس الدائري', 'Kreisausschnitt': 'القطاع الدائري',
        'Kreis mit Kreisausschnitt und Kreisbogen': 'دائرة مع قطاع دائري وقوس دائري',
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-9 mathe9-ar:
        // pythagoras («و» joined to the formula, as the pilot books)
        ['$ und $c \\cdot p', '$ و$c \\cdot p'], ['$ und $c \\cdot q', '$ و$c \\cdot q'], ['$ und $p \\cdot q', '$ و$p \\cdot q'],
        // trigo (an Arabic word in \text of a widget formula: one term per \text, so its letters stay in order)
        ['\\text{Gegenkathete}', '\\text{الضلع المقابل}'], ['\\text{Ankathete}', '\\text{الضلع المجاور}'], ['\\text{Hypotenuse}', '\\text{الوتر}'],
        // goldenerschnitt (the first line starts with a formula: U+200F gives it the right-to-left direction; the Arabic comma
        // instead of " · ": right to left the dot stands beside the digits of a formula and reads like the Arabic zero ٠)
        ['$\\overline{AB} = 10$ · größerer Teil $', '\u200f$\\overline{AB} = 10$، الجزء الأكبر $'], ['$ · kleinerer Teil $', '$، الجزء الأصغر $'],
        // the two ratios with «و» between them: an Arabic letter outside the formulas makes the line right to left, so the first ratio stands on the right
        ['$ &nbsp; $\\tfrac{\\text{größerer Teil}}{\\text{kleinerer Teil}} \\approx ', '$ &nbsp;و&nbsp; $\\tfrac{\\text{الجزء الأكبر}}{\\text{الجزء الأصغر}} \\approx '],
        ['\\text{Ganzes}', '\\text{الكل}'], ['\\text{größerer Teil}', '\\text{الجزء الأكبر}'], ['\\text{kleinerer Teil}', '\\text{الجزء الأصغر}'],
        ['Beide Verhältnisse sind gleich: goldener Schnitt, $', 'النسبتان متساويتان: هذه هي النسبة الذهبية، $'],
        [' $s$ und Diagonale $d$ des regelmäßigen Fünfecks: $', ' $s$ والقطر $d$ للخماسي المنتظم: $'],
        ['Jede Diagonale wird von einer anderen im goldenen Schnitt geteilt: ', 'كل قطر يقسمه قطر آخر بالنسبة الذهبية: '],
        [' $= \\Phi$, und der größere Teil ist genau so lang wie die Seite.', ' $= \\Phi$، والجزء الأكبر طوله يساوي تمامًا طول الضلع.'],
        // vieleck
        ['Kreis mit $r = 1$, also $u = 2\\pi$. Umfang durch $2$:', 'دائرة فيها $r = 1$، إذن $u = 2\\pi$. المحيط مقسومًا على $2$:'],
        // (end ar-9)

        // book ar-10 mathegy9-ar:
        // titelbildgy9: the aria-label of the cover
        ['Titelbild: rechtwinkliges Dreieck mit den Quadraten über seinen Seiten, ein goldenes Rechteck mit Spirale, ein Kreis zwischen zwei Sechsecken und eine Parabel',
            'صورة الغلاف: مثلث قائم الزاوية مع المربعات المرسومة على أضلاعه، ومستطيل ذهبي مع حلزون، ودائرة بين سداسيين، وقطع مكافئ'],
        // kreisteil
        ['Anteil am Vollkreis: ', 'الجزء من الدائرة الكاملة: '],
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // vieleck: "Also $3{,}10583 < \pi < 3{,}21539$, Abstand $0{,}10956$."
        [/Also \$([^$]*)\$, Abstand \$([^$]*)\$\./g, (m, a, b) => 'إذن $' + a + '$، والفرق $' + b + '$.'],
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-9 mathe9-ar:
        // goldenerschnitt: the golden rectangle and the number of cuts (1 مرة واحدة · 2 مرتين · 3–10 مرات · 11+ مرة)
        [/Seiten \$([^$]*) : 1\$\. Schneidet man das Quadrat über der kurzen Seite ab, bleibt wieder ein goldenes Rechteck übrig, um den Faktor \$\\Phi\$ verkleinert\./,
            (m, x) => 'نسبة الضلعين $' + x + ' : 1$. إذا قطعنا المربع المرسوم على الضلع القصير، يبقى مستطيل ذهبي من جديد، مصغَّر بالعامل $\\Phi$.'],
        [/Nach (\d+) Schnitt(?:en)? ist die lange Seite nur noch (\$[^$]*\$) so lang\. Die Viertelkreise bilden die <b>goldene Spirale<\/b>\./,
            (m, n, v) => 'بعد القطع ' + (n === '1' ? 'مرة واحدة' : n === '2' ? 'مرتين' : +n <= 10 ? n + ' مرات' : n + ' مرة') +
                ' لا يبقى من طول الضلع الطويل إلا ' + v + '. وأرباع الدوائر تكوّن <b>الحلزون الذهبي</b>.'],
        // vieleck: "Also $3{,}10583 < \pi < 3{,}21539$, Abstand $0{,}10956$." (the same as the ar0 rule above)
        [/Also \$([^$]*)\$, Abstand \$([^$]*)\$\./g, (m, a, b) => 'إذن $' + a + '$، والفرق $' + b + '$.'],
        // (end ar-9)

        // book ar-10 mathegy9-ar:
        // kreisteil: the note under the formulas, with its units out of the formulas
        [/Zieh am Ende des Bogens\. Zum Vergleich der ganze Kreis: \$u \\approx ([^$]*)\\,\\text\{cm\}\$, \$A \\approx ([^$]*)\\,\\text\{cm\}\^2\$\./g,
            (m, u, a) => 'اسحب طرف القوس. وللمقارنة الدائرة كلها: $u \\approx ' + u + '$ سم، $A \\approx ' + a + '$ سم².'],
        // the units of pythagoras, kreisteil and spitzkoerper on the pages of GY 9 (no os9.js there; on OS 9 its last rule does the same):
        // the Arabic abbreviations after the formula ("$a \approx 3{,}5\,\text{cm}$" → "$a \approx 3{,}5$ سم"), only in the output of
        // these three widgets (each anchored on its own opening, so that no rule of a later module loses its "\text{cm}"); " · " between
        // two formulas becomes «،» (right to left the dot stands beside the digits and reads like ٠), every line starts with U+200F
        // (a line that starts with a formula would run left to right); the slider values "4,5 cm" (a whole string)
        ...(() => {
            const U = { 'mm': 'مم', 'cm': 'سم', 'dm': 'دسم', 'km': 'كم', 'm': 'م' };
            const pw = p => p === '^2' ? '²' : p === '^3' ? '³' : '';
            const units = s => s.replace(/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body, at, all) => {
                let last = null;
                body = body.replace(/\s*(?:\\,)?\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + pw(p); return ''; });
                // w390b: an equation that is a whole line ("<br>$h_s = … \approx 8{,}54$ سم<br>", spitzkoerper) and its unit in one
                // left-to-right isolate after an RLM (as in ar-2): the unit right of the result, not left of "h_s"; a " · " list as before
                if (/=|\\approx/.test(body) && /(^|>)\s*$/.test(all.slice(0, at)) && /^\s*(<|$)/.test(all.slice(at + m.length))) return '\u200F\u2066$' + body + '$\u00A0' + last + '\u2069';
                return '$' + body + '$ ' + last;
            }).replace(/\$ (مم|سم|دسم|كم|م)([²³]?) · \$/g, '$ $1$2، $').replace(/(^<p [^>]*>|<br>)(?=\$)/g, '$1\u200f');
            return [
                [/^<p style="margin:0">\$c = 5\\,\\text\{cm\}\$ · [\s\S]*$/, units],
                [/^<p style="margin:0">Anteil am Vollkreis: [\s\S]*$/, units],
                [/^<p style="margin:0;line-height:2">\$(?:h_s|s) = \\sqrt[\s\S]*$/, units],
                [/^(\d+(?:,\d+)?) cm$/, '$1\u00a0سم'],
            ];
        })(),
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ]
});
