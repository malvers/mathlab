/* js/buch-prs/geometrie.js — Dari for the widgets of js/buch-geometrie.js.
 * Loaded by the Dari editions right after js/buch-geometrie.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * Write only between your book's line and its end line (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('geometrie', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (no widget of js/buch-geometrie.js on the pages of grade 5 - GY 5 and OS 5 load the module, but its widgets start in grade 8)
        // (end prs-2)

        // book prs-9 mathe9-prs:
        // pythagoras (Hypotenuse = وتر, Kathete = ضلع قایم as the Afghan grade 9 book; Kathetensatz / Höhensatz = قضیهٔ ضلع قایم /
        // قضیهٔ ارتفاع, low; Thaleskreis = دایرهٔ تالس)
        'Pythagoras': 'فیثاغورث', 'Kathetensatz': 'قضیهٔ ضلع قایم', 'Höhensatz': 'قضیهٔ ارتفاع', 'Satz': 'قضیه',
        'gleichschenklig': 'متساوی‌الساقین', '3 · 4 · 5': '3، 4، 5',
        'Rechtwinkliges Dreieck mit Quadraten über den Seiten': 'مثلث قایم‌الزاویه با مربع‌ها روی ضلع‌ها',
        'Zieh am Punkt $C$. Er bleibt auf dem Thaleskreis über $\\overline{AB}$, deshalb ist der Winkel bei $C$ immer ein rechter.':
            'نقطهٔ $C$ را بکشید. این نقطه روی دایرهٔ تالس بالای $\\overline{AB}$ می‌ماند، به همین دلیل زاویه در رأس $C$ همیشه قایمه است.',
        'Die beiden Kathetenquadrate haben zusammen genau den Flächeninhalt des Hypotenusenquadrats.':
            'دو مربع روی ضلع‌های قایم روی هم پوره همان مساحت مربع روی وتر را دارند.',
        'Jedes Kathetenquadrat ist so groß wie das Rechteck darunter.': 'هر مربع روی ضلع قایم همان مساحت مستطیل زیر خود را دارد.',
        'Das Höhenquadrat ist so groß wie das Rechteck aus den beiden Hypotenusenabschnitten.':
            'مربع روی ارتفاع همان مساحت مستطیلی را دارد که ضلع‌های آن دو قطعهٔ وتر هستند.',
        // trigo (Sinus, Kosinus, Tangens = ساین، کوساین، تانجانت; Gegenkathete / Ankathete = ضلع مقابل / ضلع مجاور - the Afghan grade 9 book)
        'Sinus': 'ساین', 'Kosinus': 'کوساین', 'Tangens': 'تانجانت', 'Verhältnis': 'نسبت',
        'Winkel $\\alpha$': 'زاویهٔ $\\alpha$', 'Hypotenuse $c$': 'وتر $c$',
        // SVG text runs left to right: the letter first, so that a Dari reader meets the word first («ضلع مقابل a» from the right)
        'Gegenkathete a': 'a ضلع مقابل', 'Ankathete b': 'b ضلع مجاور', 'Hypotenuse c': 'c وتر',
        'Rechtwinkliges Dreieck mit Winkel alpha': 'مثلث قایم‌الزاویه با زاویهٔ آلفا',
        'Ändere $c$: Das Dreieck wird größer oder kleiner, die drei Verhältnisse bleiben gleich. Sie hängen nur vom Winkel ab.':
            '$c$ را تغییر دهید: مثلث بزرگ‌تر یا کوچک‌تر می‌شود، اما سه نسبت همان می‌مانند. آن‌ها فقط به زاویه وابسته اند.',
        // spitzkoerper (Pyramide = هرم, Kreiskegel = مخروط دایروی, Seitenhöhe = ارتفاع سطح جانبی (low), Seitenkante = ضلع جانبی,
        // Hilfsdreieck = مثلث کمکی; the letters G, M, O, V of the German book stay)
        'Quadratische Pyramide': 'هرم مربع‌القاعده', 'Kreiskegel': 'مخروط دایروی', 'Körper': 'جسم',
        'Seitenhöhe': 'ارتفاع سطح جانبی', 'Seitenkante': 'ضلع جانبی', 'Hilfsdreieck': 'مثلث کمکی',
        'Grundkante $a$': 'ضلع قاعده $a$', 'Höhe $h$': 'ارتفاع $h$', 'Radius $r$': 'شعاع $r$',
        'Quadratische Pyramide im Schrägbild mit Hilfsdreieck': 'شکل فضایی هرم مربع‌القاعده با مثلث کمکی',
        'Kreiskegel im Schrägbild mit Hilfsdreieck': 'شکل فضایی مخروط دایروی با مثلث کمکی',
        // goldenerschnitt (Goldener Schnitt = نسبت طلایی, Pentagramm = ستارهٔ پنج‌پر, Spirale = مارپیچ)
        'Strecke teilen': 'تقسیم قطعه خط', 'Goldenes Rechteck': 'مستطیل طلایی', 'Pentagramm': 'ستارهٔ پنج‌پر', 'Ansicht': 'نما',
        'Golden teilen': 'تقسیم طلایی', 'Quadrate abschneiden': 'بریدن مربع‌ها', 'Seite': 'ضلع',
        'Strecke AB mit Teilungspunkt T': 'قطعه خط AB با نقطهٔ تقسیم T', 'Goldenes Rechteck, in Quadrate zerlegt, mit Spirale': 'مستطیل طلایی، تقسیم‌شده به مربع‌ها، با مارپیچ',
        'Regelmäßiges Fünfeck mit Pentagramm': 'پنج‌ضلعی منتظم با ستارهٔ پنج‌پر',
        'Ganzes : größerer Teil': 'کل : قسمت بزرگ‌تر', 'größerer : kleinerer Teil': 'قسمت بزرگ‌تر : قسمت کوچک‌تر',
        'größerer Teil': 'قسمت بزرگ‌تر', 'kleinerer Teil': 'قسمت کوچک‌تر',
        'Zieh den Punkt $T$, bis beide Verhältnisse gleich sind.': 'نقطهٔ $T$ را بکشید تا هر دو نسبت مساوی شوند.',
        // vieleck (mathe8: Archimedes' polygons inside and outside the circle; محاطی / محیطی)
        'Ecken verdoppeln': 'دو برابر کردن رأس‌ها', 'Zurück auf 6': 'برگشت به 6', 'Anzahl der Ecken $n$': 'تعداد رأس‌ها $n$',
        'Kreis mit einbeschriebenem und umbeschriebenem Vieleck': 'دایره با مضلع محاطی و مضلع محیطی', 'innen': 'داخل', 'außen': 'بیرون',
        // (end prs-9)

        // book prs-10 mathegy9-prs:
        // kreisteil (lb2): Kreisbogen = قوس دایره, Kreisausschnitt = قطاع دایره, Mittelpunktswinkel = زاویهٔ مرکزی (prs-9)
        'Mittelpunktswinkel $\\alpha$': 'زاویهٔ مرکزی $\\alpha$', 'Kreisbogen': 'قوس دایره', 'Kreisausschnitt': 'قطاع دایره',
        'Kreis mit Kreisausschnitt und Kreisbogen': 'دایره با قطاع دایره و قوس دایره',
        // (end prs-10)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-9 mathe9-prs:
        // pythagoras
        ['$ und $c \\cdot p', '$ و $c \\cdot p'], ['$ und $c \\cdot q', '$ و $c \\cdot q'], ['$ und $p \\cdot q', '$ و $p \\cdot q'],
        // trigo (a Dari word in \text of a widget formula: one word per \text, so its letters stay in order)
        ['\\text{Gegenkathete}', '\\text{ضلع مقابل}'], ['\\text{Ankathete}', '\\text{ضلع مجاور}'], ['\\text{Hypotenuse}', '\\text{وتر}'],
        // goldenerschnitt
        ['$\\overline{AB} = 10$ · größerer Teil $', '$\\overline{AB} = 10$ · قسمت بزرگ‌تر $'], ['$ · kleinerer Teil $', '$ · قسمت کوچک‌تر $'],
        // the two ratios with «و» between them: a Dari letter outside the formulas makes the line right to left, so the first ratio stands on the right
        ['$ &nbsp; $\\tfrac{\\text{größerer Teil}}{\\text{kleinerer Teil}} \\approx ', '$ &nbsp;و&nbsp; $\\tfrac{\\text{قسمت بزرگ‌تر}}{\\text{قسمت کوچک‌تر}} \\approx '],
        ['\\text{Ganzes}', '\\text{کل}'], ['\\text{größerer Teil}', '\\text{قسمت بزرگ‌تر}'], ['\\text{kleinerer Teil}', '\\text{قسمت کوچک‌تر}'],
        ['Beide Verhältnisse sind gleich: goldener Schnitt, $', 'هر دو نسبت مساوی اند: نسبت طلایی، $'],
        [' $s$ und Diagonale $d$ des regelmäßigen Fünfecks: $', ' $s$ و قطر $d$ پنج‌ضلعی منتظم: $'],
        ['Jede Diagonale wird von einer anderen im goldenen Schnitt geteilt: ', 'هر قطر را قطر دیگر به نسبت طلایی تقسیم می‌کند: '],
        [' $= \\Phi$, und der größere Teil ist genau so lang wie die Seite.', ' $= \\Phi$، و قسمت بزرگ‌تر پوره به اندازهٔ ضلع است.'],
        // vieleck
        ['Kreis mit $r = 1$, also $u = 2\\pi$. Umfang durch $2$:', 'دایره با $r = 1$، پس $u = 2\\pi$. محیط تقسیم بر $2$:'],
        // (end prs-9)

        // book prs-10 mathegy9-prs:
        // titelbildgy9: the aria-label of the cover
        ['Titelbild: rechtwinkliges Dreieck mit den Quadraten über seinen Seiten, ein goldenes Rechteck mit Spirale, ein Kreis zwischen zwei Sechsecken und eine Parabel',
            'تصویر جلد: مثلث قایم‌الزاویه با مربع‌ها روی ضلع‌های آن، یک مستطیل طلایی با مارپیچ، یک دایره بین دو شش‌ضلعی و یک پارابول'],
        // kreisteil
        ['Anteil am Vollkreis: ', 'حصه از دایرهٔ کامل: '],
        // (end prs-10)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // vieleck: "Also $3{,}10583 < \pi < 3{,}21539$, Abstand $0{,}10956$."
        [/Also \$([^$]*)\$, Abstand \$([^$]*)\$\./g, (m, a, b) => 'پس $' + a + '$، فاصله $' + b + '$.'],
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-9 mathe9-prs:
        // goldenerschnitt: the golden rectangle and the number of cuts
        [/Seiten \$([^$]*) : 1\$\. Schneidet man das Quadrat über der kurzen Seite ab, bleibt wieder ein goldenes Rechteck übrig, um den Faktor \$\\Phi\$ verkleinert\./,
            (m, x) => 'ضلع‌ها $' + x + ' : 1$. اگر مربع روی ضلع کوتاه را ببرید، باز یک مستطیل طلایی باقی می‌ماند که $\\Phi$ بار کوچک‌تر است.'],
        [/Nach (\d+) Schnitt(?:en)? ist die lange Seite nur noch (\$[^$]*\$) so lang\. Die Viertelkreise bilden die <b>goldene Spirale<\/b>\./,
            (m, n, v) => 'بعد از ' + n + ' بار بریدن، ضلع دراز فقط ' + v + ' طول اول را دارد. ربع دایره‌ها <b>مارپیچ طلایی</b> را می‌سازند.'],
        // vieleck: "Also $3{,}10583 < \pi < 3{,}21539$, Abstand $0{,}10956$."
        [/Also \$([^$]*)\$, Abstand \$([^$]*)\$\./g, (m, a, b) => 'پس $' + a + '$، تفاوت $' + b + '$.'],
        // (end prs-9)

        // book prs-10 mathegy9-prs:
        // kreisteil: the note under the formulas, with its units out of the formulas
        [/Zieh am Ende des Bogens\. Zum Vergleich der ganze Kreis: \$u \\approx ([^$]*)\\,\\text\{cm\}\$, \$A \\approx ([^$]*)\\,\\text\{cm\}\^2\$\./g,
            (m, u, a) => 'انتهای قوس را بکشید. برای مقایسه، تمام دایره: $u \\approx ' + u + '$ سانتی‌متر، $A \\approx ' + a + '$ سانتی‌متر مربع.'],
        // the units of pythagoras, kreisteil and spitzkoerper on the pages of GY 9 (no os9.js there; on OS 9 its last rule does the same):
        // spelled out after the formula ("$a \approx 3{,}5\,\text{cm}$" → "$a \approx 3{,}5$ سانتی‌متر"), only in the output of these
        // three widgets (each anchored on its own opening, so that no rule of a later module loses its "\text{cm}"), and the
        // slider values "4,5 cm" (a whole string)
        ...(() => {
            const U = { 'mm': 'ملی‌متر', 'cm': 'سانتی‌متر', 'dm': 'دسی‌متر', 'km': 'کیلومتر', 'm': 'متر' };
            const pw = p => p === '^2' ? ' مربع' : p === '^3' ? ' مکعب' : '';
            const units = s => s.replace(/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body) => {
                let last = null;
                body = body.replace(/\s*(?:\\,)?\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + pw(p); return ''; });
                return '$' + body + '$ ' + last;
            });
            return [
                [/^<p style="margin:0">\$c = 5\\,\\text\{cm\}\$ · [\s\S]*$/, units],
                [/^<p style="margin:0">Anteil am Vollkreis: [\s\S]*$/, units],
                [/^<p style="margin:0;line-height:2">\$(?:h_s|s) = \\sqrt[\s\S]*$/, units],
                [/^(\d+(?:,\d+)?) cm$/, '$1\u00a0سانتی‌متر'],
            ];
        })(),
        // (end prs-10)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    ]
});
