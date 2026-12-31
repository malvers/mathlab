/* js/buch-ar/gy8.js — Arabic for the widgets of js/buch-gy8.js.
 * Loaded by the Arabic editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy8.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy8', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // the names of termbaum8 (TNAME): المجموع، الفرق، حاصل الضرب، خارج القسمة، القوة and their parts (the sentences are rules below)
        'Differenz': 'الفرق', 'Produkt': 'حاصل الضرب', 'Quotient': 'خارج القسمة', 'Potenz': 'القوة', 'Summanden': 'حدّا الجمع', 'Faktoren': 'العاملان',
        'Minuend und Subtrahend': 'المطروح منه والمطروح', 'Dividend und Divisor': 'المقسوم والمقسوم عليه', 'Basis und Exponent': 'الأساس والأُس',
        // rueckwaerts8 ('Neues Rätsel' and 'Alle Schritte' as the gy5 and os5 words)
        'Rückwärts: ein Schritt': 'إلى الخلف: خطوة واحدة', 'Alle Schritte': 'كل الخطوات', 'Startzahl': 'عدد البداية', 'Richtig!': 'صحيح!',
        'Neues Rätsel': 'لغز جديد',
        // gluecksrad8 (Glücksrad = عجلة الحظ, Feld = خانة, Ereignis = حدث, Laplace-Versuch = تجربة لابلاس; the counts are rules below)
        'Felder': 'الخانات', 'ein Feld weniger': 'خانة أقل', 'ein Feld mehr': 'خانة أكثر', 'gleich groß': 'متساوية',
        'verschieden groß': 'مختلفة', 'Größe der Felder': 'حجم الخانات', 'Drehen': 'أدِر العجلة',
        // termbaum8 (Term = المقدار الجبري, Teilterm = المقدار الجزئي, Knoten = عقدة, Rechenbaum = شجرة الحساب)
        'Term': 'المقدار الجبري', 'Wert für $x$': 'قيمة $x$',
        // (end ar-5)

        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // rueckwaerts8
        ['Das passt nicht.', 'هذا غير صحيح.'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            'جرّب عددًا في الخانة الأولى، أو احسب إلى الخلف: كل عملية تُستبدل بعمليتها العكسية، الجمع بالطرح والضرب بالقسمة.'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', 'انقر على خانات في العجلة: إنها تكوّن الحدث $E$ (بالأصفر). ثم أدِر العجلة.'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', 'كل الخانات متساوية في الحجم: إنها <b>تجربة لابلاس</b>.'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', 'الخانات <b>مختلفة الحجم</b>: هذه <b>ليست</b> تجربة لابلاس.'],
        ['$ wäre falsch.', '$ سيكون خطأ هنا.'], ['Es zählt der Anteil am ganzen Rad: ', 'المهم هو نصيب الخانات من العجلة كلها: '],
        [' · Wahrscheinlichkeit $P(E)', ' · الاحتمال $P(E)'],
        // termbaum8
        ['Gerechnet wird von unten nach oben.', 'نحسب من الأسفل إلى الأعلى.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'انقر على عقدة: فيضيء المقدار الجزئي الخاص بها.'],
        // (end ar-5)

        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // rueckwaerts8: the puzzle in words («أفكّر في عدد …»), the try, the backward solution
        [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g, (m, ops, e) => 'أفكّر في عدد وأحسب: ' +
            ops.split(', dann ').map(q => q.replace(/^plus (\d+)$/, 'أضيف $1').replace(/^minus (\d+)$/, 'أطرح $1').replace(/^mal (\d+)$/, 'أضرب في $1')
                .replace(/^geteilt durch (\d+)$/, 'أقسم على $1')).join('، ثم ') + '. فأحصل على $' + e + '$. ما هو العدد؟'],
        [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => 'إذا بدأت بالعدد $' + a + '$ تحصل على $' + b + '$. '],
        [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>([^<]*)<\/b>\./g,
            (m, e, z) => 'بالحساب إلى الخلف من $' + e + '$ بالعمليات العكسية: عدد البداية هو <b>' + z + '</b>.'],
        // gluecksrad8: the aria label (counted noun: 3–10 خانات, 11+ خانة), the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, (m, n) => 'عجلة الحظ ذات ' + n + (+n % 100 >= 3 && +n % 100 <= 10 ? ' خانات' : ' خانة')],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'آخر دورة: الخانة <b>' + f + '</b>، ' + (n ? 'لم يقع الحدث $E$.' : 'وقع الحدث $E$.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'عدد الدورات: $' + a + '$ · مرات وقوع الحدث $E$: $' + b + '$ · التكرار النسبي '],
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$.", the value, the selected node, the aria
        ...(() => {
            const NOM = { Summe: 'مجموع', Differenz: 'فرق', Produkt: 'حاصل ضرب', Quotient: 'خارج قسمة', Potenz: 'قوة' };
            const LAST = { Summe: 'الجمع', Differenz: 'الطرح', Produkt: 'الضرب', Quotient: 'القسمة', Potenz: 'الرفع إلى قوة' };
            const PART = { 'Summanden': 'حدّا الجمع', 'Minuend und Subtrahend': 'المطروح منه والمطروح', 'Faktoren': 'العاملان', 'Dividend und Divisor': 'المقسوم والمقسوم عليه' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => 'المقدار $' + t + '$ هو <b>' + NOM[k] + '</b>: آخر عملية هي ' + LAST[k] + '. '],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => PART[p] + ': $' + a + '$ و$' + b + '$.'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'الأساس $' + a + '$، الأُس $' + b + '$.'],
                [/Für \$x = ([^$]*)\$ hat er den Wert (<span class="b-res">\$[^$]*\$<\/span>)\. /g, (m, v, r) => 'عند $x = ' + v + '$ تكون قيمته ' + r + '. '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => 'المحدَّد: المقدار الجزئي $' + t + '$، وهو ' + NOM[k] + ' قيمته $' + v + '$.'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'المحدَّد: المتغيّر $x$ وقيمته $' + v + '$.'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'المحدَّد: العدد $' + v + '$.'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => 'شجرة الحساب للمقدار ' + t],
            ];
        })(),
        // (end ar-5)

        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // (end ar-11)
    ]
});
