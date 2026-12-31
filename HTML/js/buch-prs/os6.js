/* js/buch-prs/os6.js — Dari for the widgets of js/buch-os6.js.
 * Loaded by the Dari editions right after js/buch-os6.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * Write only between your book's line and its end line (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('os6', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // the helpers of the module (outside every widget; check.mjs os6/*): TANS (tangramos6), the names of the seven tans
        'großes Dreieck': 'مثلث بزرگ', 'mittleres Dreieck': 'مثلث متوسط', 'kleines Dreieck': 'مثلث کوچک', 'Quadrat': 'مربع',
        'Parallelogramm': 'متوازی الاضلاع',
        // wuerfelbauos6: جسم ساخته‌شده از مکعب‌های کوچک، نقشهٔ ساختمان (نمای بالا با ارتفاع‌ها)، نمای پیش‌رو / نمای راست؛ حجم، مساحت تمام سطوح
        'Treppe': 'زینه', 'Turm': 'برج', 'Mauer': 'دیوار', 'Selbst bauen': 'خودتان بسازید', 'Körper': 'جسم', 'vorne': 'پیش‌رو',
        'Körper aus Würfeln im Schrägbild': 'جسمی از مکعب‌ها در شکل فضایی', 'Bauplan: Draufsicht mit den Höhen': 'نقشه: نمای بالا با ارتفاع‌ها',
        'Bauplan': 'نقشه', 'von vorn': 'نمای پیش‌رو', 'von rechts': 'نمای راست', 'Neu': 'از سر',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'در نقشه روی یک خانه بزنید: عدد می‌گوید که آن‌جا چند مکعب روی هم قرار دارند (تا 3، بعد دوباره 0). طول ضلع 1 سانتی‌متر.',
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-3 mathe6-prs (also the os6 widgets of mathe7):
        // all os6 strings OS 6 (and OS 7: tangramos6) needs besides the prs-1 tans and wuerfelbauos6; "Neu" is the prs-1 word
        // tangramos6: تنگرام، توته (piece)
        'Tangram: sieben Teile in einem Quadrat': 'تنگرام: هفت توته در یک مربع',
        // hanoios6: برج هانوی، حلقه (disc)، میله (peg)، حرکت (move)
        '3 Scheiben': '3 حلقه', '4 Scheiben': '4 حلقه', '5 Scheiben': '5 حلقه', '6 Scheiben': '6 حلقه', 'Anzahl der Scheiben': 'تعداد حلقه‌ها',
        'Lösung zeigen': 'نمایش حل', 'Mit der kleinstmöglichen Zahl von Zügen.': 'با کمترین تعداد ممکن حرکت.',
        'Nicht erlaubt: Eine größere Scheibe darf nie auf einer kleineren liegen.': 'اجازه نیست: حلقهٔ بزرگتر هیچ وقت نباید روی حلقهٔ کوچکتر قرار بگیرد.',
        'Bringe alle Scheiben von A nach C. Tippe erst auf den Stab, von dem du nimmst, dann auf den Ziel-Stab. Immer nur eine Scheibe, nie eine größere auf eine kleinere.':
            'همهٔ حلقه‌ها را از A به C ببرید. اول روی میله‌ای بزنید که از آن برمی‌دارید، بعد روی میلهٔ مقصد. هر بار فقط یک حلقه، و هیچ وقت حلقهٔ بزرگتر روی حلقهٔ کوچکتر.',
        // nimos6: چوب گوگرد (match, Afghan; Iranian کبریت)، کمپیوتر
        '15 Hölzer': '15 چوب گوگرد', '21 Hölzer': '21 چوب گوگرد', '30 Hölzer': '30 چوب گوگرد', 'Anzahl der Hölzer': 'تعداد چوب گوگردها', 'ohne Hilfe': 'بدون کمک',
        'Vierer zeigen': 'نشان دادن چهارتایی‌ها', 'Hilfe': 'کمک', 'Nimm 1': '1 بردارید', 'Nimm 2': '2 بردارید', 'Nimm 3': '3 بردارید',
        'Der Computer überlegt …': 'کمپیوتر فکر می‌کند …', 'Du bist dran: Nimm 1, 2 oder 3 Hölzer.': 'نوبت شماست: 1، 2 یا 3 چوب گوگرد بردارید.',
        // schiebeos6: پازل لغزنده، مهره (tile)، خانهٔ خالی (gap); "Größe" (aria label only) keeps the gy5 word
        '3 × 3 · 8 Steine': '3 × 3 · 8 مهره', '4 × 4 · 15 Steine': '4 × 4 · 15 مهره', 'Mischen': 'برهم زدن', 'Ordnen': 'مرتب کردن',
        'Geordnet. Tippe auf „Mischen“.': 'مرتب است. روی «برهم زدن» بزنید.',
        'Tippe auf einen Stein neben der Lücke, er rutscht hinein. Ordne die Zahlen der Reihe nach, die Lücke unten rechts.':
            'روی مهره‌ای در کنار خانهٔ خالی بزنید، آن مهره به خانهٔ خالی می‌لغزد. عددها را به ترتیب بچینید، خانهٔ خالی در پایین طرف راست.',
        'Grün: Der Stein steht schon richtig. Gemischt wird nur mit erlaubten Zügen, darum ist jedes Puzzle lösbar. Vertauscht man dagegen zwei Steine, geht es nie mehr auf.':
            'سبز: مهره در جای درست خود است. فقط با حرکت‌های مجاز برهم زده می‌شود، به همین دلیل هر پازل حل‌شدنی است. اما اگر جای دو مهره را با هم عوض کنید، دیگر هیچ وقت حل نمی‌شود.',
        // augensummeos6: دانهٔ تاس، خال (pip)، مجموع خال‌ها، پرتاب، گراف ستونی، فریکونسی نسبی (the buttons as the gy6 words in js/buch-uk/gy6.js)
        'Die 36 Ergebnisse zweier Würfel mit ihrer Augensumme': '36 نتیجهٔ دو دانهٔ تاس با مجموع خال‌های آن‌ها',
        'Säulendiagramm: relative Häufigkeiten der Augensummen': 'گراف ستونی: فریکونسی نسبی مجموع خال‌ها',
        '1-mal': '1 بار', '10-mal': '10 بار', '100-mal': '100 بار', 'Löschen': 'پاک کردن',
        // (end prs-3)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // wuerfelbauos6 on a page that also loads gy5: its unit rule takes the formula apart first, so the rule below misses
        [' · Oberfläche ', ' · مساحت تمام سطوح '],
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-3 mathe6-prs (also the os6 widgets of mathe7):
        // titelbildos6 (the cover)
        ['Titelbild: ein Tangram-Quadrat aus sieben Teilen, ein Kreis mit drei farbigen Vierteln, ein Zahlenstrahl, der Turm von Hanoi und ein Körper aus Würfeln',
            'تصویر جلد: یک مربع تنگرام از هفت توته، یک دایره با سه ربع رنگه، یک محور اعداد، برج هانوی و یک جسم از مکعب‌ها'],
        // tangramos6: the lines under the piece's name (the bold name is the prs-1 word, the list of the twins and the 4 cm sentence are rules)
        ['Anteil am Quadrat: $', 'حصه از مربع: $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'روی یک توته بزنید. هر هفت توته با هم تمام مربع را می‌سازند: $'],
        // hanoios6 and schiebeos6: the count of the moves
        ['Züge: <b>', 'حرکت‌ها: <b>'], ['Mindestens nötig: $', 'دست کم لازم است: $'], ['<b>Geschafft!</b>', '<b>موفق شدید!</b>'],
        // nimos6: the end of the game and the help line
        ['Du hast das letzte Holz genommen und gewonnen!', 'شما آخرین چوب گوگرد را برداشتید و بردید!'], ['Der Computer hat das letzte Holz genommen.', 'کمپیوتر آخرین چوب گوگرد را برداشت.'],
        [' Probier es noch einmal.', ' یک بار دیگر کوشش کنید.'], ['Wer das letzte Holz nimmt, gewinnt.', 'کسی که آخرین چوب گوگرد را بردارد، برنده است.'],
        [' Die Farben zeigen Vierergruppen vom Ende her: Lass dem Computer immer ein Vielfaches von 4 übrig.',
            ' رنگ‌ها گروه‌های چهارتایی را از آخر نشان می‌دهند: همیشه برای کمپیوتر مضربی از 4 باقی بگذارید.'],
        // augensummeos6: the help line around the list of the six ways to make 7
        ['Tippe auf ein Feld oder eine Säule. Die gestrichelte Linie zeigt den Anteil der Felder. Die 7 hat die meisten Felder (',
            'روی یک خانه یا یک ستون بزنید. خط نقطه‌چین حصهٔ خانه‌ها را نشان می‌دهد. عدد 7 بیشترین خانه‌ها را دارد ('],
        ['), die 2 und die 12 nur eins.', ')، اما 2 و 12 هر کدام فقط یک خانه.'],
        // (end prs-3)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // wuerfelbauos6: "<b>7</b> مکعب · حجم $7$ سانتی‌متر مکعب · مساحت تمام سطوح $30$ سانتی‌متر مربع"
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, '<b>$1</b> مکعب · حجم $$'],
        [/\$ · Oberfläche \$/g, '$$ · مساحت تمام سطوح $$'],
        // a unit at the end of a formula goes behind it, outside TeX ("$7$ سانتی‌متر مکعب"), so a right-to-left sentence reads
        // number, then unit; inside a formula it stays in \text{…}
        [/\\text\{ ?cm\}\^3\$/g, '$ سانتی‌متر مکعب'], [/\\text\{ ?cm\}\^2\$/g, '$ سانتی‌متر مربع'],
        [/\\text\{ ?cm\}\^3/g, '\\,\\text{سانتی‌متر مکعب}'], [/\\text\{ ?cm\}\^2/g, '\\,\\text{سانتی‌متر مربع}'],
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-3 mathe6-prs (also the os6 widgets of mathe7):
        // tangramos6: the pieces of the same size, the area for a 4 cm square (after the prs-1 unit rules: "$2$ سانتی‌متر مربع")
        [/Genauso groß: ([^<]*) \(hell markiert\)\./g, (m, l) => 'هم‌اندازه: ' + l.split(', ').map(n => ({ 'großes Dreieck': 'مثلث بزرگ',
            'mittleres Dreieck': 'مثلث متوسط', 'kleines Dreieck': 'مثلث کوچک', 'Quadrat': 'مربع', 'Parallelogramm': 'متوازی الاضلاع' })[n] || n).join('، ') +
            ' (با رنگ روشن نشانی شده).'],
        [/Ist das Quadrat 4 (?:cm|سانتی‌متر) × 4 (?:cm|سانتی‌متر) groß, hat das Teil /g, () => 'اگر اندازهٔ مربع 4 سانتی‌متر × 4 سانتی‌متر باشد، مساحت این توته '],
        [/(مساحت این توته \$[^$]*\$ سانتی‌متر مربع)\./g, (m, a) => a + ' است.'],
        // hanoios6
        [/^Turm von Hanoi mit (\d+) Scheiben$/, (m, n) => 'برج هانوی با ' + n + ' حلقه'],
        [/Es geht auch mit (\d+) Zügen\./g, (m, n) => 'با ' + n + ' حرکت هم می‌شود.'],
        // nimos6: the log "شما: 1 · کمپیوتر: 3", the picture, "هنوز 17 چوب گوگرد باقی است."
        [/\bDu: (?=\d)/g, 'شما: '], [/\bComputer: (?=\d)/g, 'کمپیوتر: '],
        [/^(\d+) Hölzer liegen noch$/, (m, n) => n + ' چوب گوگرد باقی مانده است'],
        [/<p style="margin:0">Noch <b>(\d+)<\/b> Hölzer\.<\/p>/g, (m, n) => '<p style="margin:0">هنوز <b>' + n + '</b> چوب گوگرد باقی است.</p>'],
        // schiebeos6
        [/^Schiebepuzzle mit (\d+) Steinen$/, (m, n) => 'پازل لغزنده با ' + n + ' مهره'],
        [/<b>Geschafft in (\d+) Zügen!<\/b>/g, (m, n) => '<b>با ' + n + ' حرکت حل شد!</b>'],
        // augensummeos6: "100 پرتاب · آخرین: 3 + 4 = 7", "مجموع خال‌ها 7: 17 بار، فریکونسی نسبی $…$", " · در جدول 6 خانه از 36، یعنی $…$";
        // the six sums of the help line each in a left-to-right isolate, joined by the Persian comma
        [/<p style="margin:0">(\d+) Würfe/g, (m, n) => '<p style="margin:0">' + n + ' پرتاب'], [/ · zuletzt (?=\d)/g, ' · آخرین: '],
        [/Augensumme <b>(\d+)<\/b>: (\d+)-mal(, relativ \$)?/g, (m, s, k, r) => 'مجموع خال‌ها <b>' + s + '</b>: ' + k + ' بار' +
            (r ? '، فریکونسی نسبی $' : '')],
        [/ · im Gitter (\d+) von 36 Feldern, also \$/g, (m, w) => ' · در جدول ' + w + ' خانه از 36، یعنی $'],
        [/\((\d&nbsp;\+&nbsp;\d(?:, \d&nbsp;\+&nbsp;\d)*)\)/g, (m, l) => '(' + l.split(', ').map(q => '\u2066' + q + '\u2069').join('، ') + ')'],
        // (end prs-3)
    ]
});
