/* js/buch-prs/gy8.js — Dari for the widgets of js/buch-gy8.js.
 * Loaded by the Dari editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-5 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy8', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // the names of termbaum8 (TNAME): حاصل جمع، حاصل تفریق، حاصل ضرب، خارج قسمت، طاقت and their parts (the sentences are rules below)
        'Differenz': 'حاصل تفریق', 'Produkt': 'حاصل ضرب', 'Quotient': 'خارج قسمت', 'Potenz': 'طاقت', 'Summanden': 'اجزای جمع', 'Faktoren': 'اجزای ضربی',
        'Minuend und Subtrahend': 'مفروق منه و مفروق', 'Dividend und Divisor': 'مقسوم و مقسوم علیه', 'Basis und Exponent': 'قاعده و طاقت‌نما',
        // rueckwaerts8 (mathe6; 'Neues Rätsel' is the gy5 word, here too for pages without gy5): از آخر به اول حساب کردن، عملیهٔ معکوس
        'Rückwärts: ein Schritt': 'برگشت: یک قدم', 'Alle Schritte': 'همهٔ قدم‌ها', 'Startzahl': 'عدد شروع', 'Richtig!': 'درست است!',
        'Neues Rätsel': 'معمای نو',
        // gluecksrad8 (Glücksrad = چرخ بخت, Feld = خانه, Ereignis = حادثه, Laplace-Versuch = تجربهٔ لاپلاس; the counts are rules below)
        'Felder': 'خانه‌ها', 'ein Feld weniger': 'یک خانه کمتر', 'ein Feld mehr': 'یک خانه بیشتر', 'gleich groß': 'هم‌اندازه',
        'verschieden groß': 'با اندازه‌های مختلف', 'Größe der Felder': 'اندازهٔ خانه‌ها', 'Drehen': 'بچرخانید',
        // termbaum8 (Term = افاده, Teilterm = جزء افاده, Knoten = گره, Rechenbaum = درخت محاسبه; the sentences with the term in them are rules below)
        'Term': 'افاده', 'Wert für $x$': 'قیمت $x$',
        // (end prs-5)

        // book prs-8 mathegy8-prs:
        // (end prs-8)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // rueckwaerts8
        ['Das passt nicht.', 'این درست نمی‌آید.'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            'در خانهٔ اول یک عدد را امتحان کنید، یا از آخر به اول حساب کنید: هر عملیه با عملیهٔ معکوس آن عوض می‌شود، جمع با تفریق و ضرب با تقسیم.'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', 'روی خانه‌های چرخ بزنید: آن‌ها حادثهٔ $E$ را می‌سازند (زرد). بعد چرخ را بچرخانید.'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', 'همهٔ خانه‌ها هم‌اندازه‌اند: یک <b>تجربهٔ لاپلاس</b>.'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', 'اندازهٔ خانه‌ها <b>مختلف</b> است: این تجربه <b>تجربهٔ لاپلاس نیست</b>.'],
        ['$ wäre falsch.', '$ نادرست می‌بود.'], ['Es zählt der Anteil am ganzen Rad: ', 'حصهٔ خانه‌ها از تمام چرخ مهم است: '],
        [' · Wahrscheinlichkeit $P(E)', ' · احتمال $P(E)'],
        // termbaum8
        ['Gerechnet wird von unten nach oben.', 'محاسبه از پایین به بالا انجام می‌شود.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'روی یک گره بزنید: آن وقت جزء افادهٔ آن روشن می‌شود.'],
        // (end prs-5)

        // book prs-8 mathegy8-prs:
        // (end prs-8)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // rueckwaerts8: the puzzle in words («یک عدد را در ذهن می‌گیرم …»), the try, the backward solution
        [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g, (m, ops, e) => 'یک عدد را در ذهن می‌گیرم و حساب می‌کنم: ' +
            ops.split(', dann ').map(q => q.replace(/^plus (\d+)$/, '$1 را جمع می‌کنم').replace(/^minus (\d+)$/, '$1 را تفریق می‌کنم').replace(/^mal (\d+)$/, 'در $1 ضرب می‌کنم')
                .replace(/^geteilt durch (\d+)$/, 'بر $1 تقسیم می‌کنم')).join('، بعد ') + '. نتیجه $' + e + '$ می‌شود. آن عدد کدام بود؟'],
        [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => 'با $' + a + '$ نتیجه $' + b + '$ می‌شود. '],
        [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>([^<]*)<\/b>\./g,
            (m, e, z) => 'از $' + e + '$ به عقب، با عملیه‌های معکوس: عدد شروع <b>' + z + '</b> است.'],
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, 'چرخ بخت با $1 خانه'],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'آخرین بار: خانهٔ <b>' + f + '</b>، حادثهٔ $E$ ' + (n ? 'واقع نشد.' : 'واقع شد.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'چرخانده شد: $' + a + '$ بار · حادثهٔ $E$ واقع شد: $' + b + '$ بار · فریکونسی نسبی '],
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$.", the value, the selected node, the aria
        ...(() => {
            const NOM = { Summe: 'حاصل جمع', Differenz: 'حاصل تفریق', Produkt: 'حاصل ضرب', Quotient: 'خارج قسمت', Potenz: 'طاقت' };
            const LAST = { Summe: 'جمع', Differenz: 'تفریق', Produkt: 'ضرب', Quotient: 'تقسیم', Potenz: 'به طاقت رساندن' };
            const PART = { 'Summanden': 'اجزای جمع', 'Minuend und Subtrahend': 'مفروق منه و مفروق', 'Faktoren': 'اجزای ضربی', 'Dividend und Divisor': 'مقسوم و مقسوم علیه' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => 'افادهٔ $' + t + '$ یک <b>' + NOM[k] + '</b> است: آخرین عملیه ' + LAST[k] + ' است. '],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => PART[p] + ': $' + a + '$ و $' + b + '$.'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'قاعده $' + a + '$، طاقت‌نما $' + b + '$.'],
                [/Für \$x = ([^$]*)\$ hat er den Wert (<span class="b-res">\$[^$]*\$<\/span>)\. /g, (m, v, r) => 'برای $x = ' + v + '$ قیمت آن ' + r + ' است. '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => 'انتخاب شده: جزء افادهٔ $' + t + '$، یک ' + NOM[k] + ' با قیمت $' + v + '$.'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'انتخاب شده: متحول $x$ با قیمت $' + v + '$.'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'انتخاب شده: عدد $' + v + '$.'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => 'درخت محاسبهٔ افادهٔ ' + t],
            ];
        })(),
        // (end prs-5)

        // book prs-8 mathegy8-prs:
        // (end prs-8)
    ]
});
