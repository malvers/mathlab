/* js/buch-prs/zahlen.js — Dari for the widgets of js/buch-zahlen.js.
 * Loaded by the Dari editions right after js/buch-zahlen.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('zahlen', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-10 mathegy9-prs:
        // the helpers of the module (CIRCUITS of schaltung, shown by none of the books of round 4, but check.mjs reads them for every
        // widget of zahlen): Schalter = سویچ, Lampe = گروپ (Afghan everyday words), Treppenhaus = راه‌زینه (low)
        'Reihe (UND)': 'سلسله‌وار (و)', 'Parallel (ODER)': 'موازی (یا)', 'Wechselschaltung': 'سویچ دوطرفه',
        'Die Lampe leuchtet nur, wenn <b>beide</b> Schalter geschlossen sind.': 'گروپ فقط وقتی روشن است که <b>هر دو</b> سویچ بسته باشند.',
        'Die Lampe leuchtet, wenn <b>mindestens einer</b> der Schalter geschlossen ist.': 'گروپ وقتی روشن است که <b>دست کم یکی</b> از سویچ‌ها بسته باشد.',
        'Treppenhaus: Jeder der beiden Schalter kann die Lampe ein- und ausschalten. Sie leuchtet, wenn beide Schalter <b>gleich</b> stehen.':
            'راه‌زینه: هر کدام از دو سویچ می‌تواند گروپ را روشن و خاموش کند. گروپ وقتی روشن است که هر دو سویچ <b>یک‌سان</b> باشند.',
        // zahlenbereiche (lb1-1): Zahlenbereich = ساحهٔ اعداد (as gy7), reelle Zahlen = اعداد حقیقی, irrational = غیر ناطق (prs-6)
        'Kleinster Bereich:': 'کوچک‌ترین ساحه:', 'Nächste Zahl': 'عدد بعدی', 'DIE ZAHL': 'عدد', 'Richtig!': 'درست است!',
        'In welchen <b>kleinsten</b> Zahlenbereich gehört sie? Tippe auf einen Knopf oder ins Bild.':
            'این عدد به کدام <b>کوچک‌ترین</b> ساحهٔ اعداد تعلق دارد؟ روی یک دکمه یا روی شکل بزنید.',
        // komplex (mathegy10 wb): komplexe Zahl = عدد مختلط, Gaußsche Zahlenebene = مستوی اعداد گاوس, Betrag = قیمت مطلقه (low)
        'Rechenart': 'عملیه', 'Gaußsche Zahlenebene mit zwei komplexen Zahlen als Pfeile': 'مستوی اعداد گاوس با دو عدد مختلط به شکل تیر', 'Ergebnis': 'جواب',
        // (end prs-10)

        // book prs-17 mathefos11-prs:
        // schaltung (exkurse): Schaltung = مدار, Schalter umlegen = سویچ را تغییر دادن, Quelle = منبع (the battery), Lampe = گروپ (prs-10)
        'Schaltung': 'مدار', 'Schalter $a$ umlegen': 'تغییر دادن سویچ $a$', 'Schalter $b$ umlegen': 'تغییر دادن سویچ $b$',
        'Schalter a': 'سویچ a', 'Schalter b': 'سویچ b', 'Quelle': 'منبع',
        // (end prs-17)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-10 mathegy9-prs:
        // zahlenbereiche: why a number belongs to its set (helpers NUMS, SET_NAME), the aria-label, the pieces of the answers
        ['eine natürliche Zahl', 'یک عدد طبیعی'], ['eine negative ganze Zahl', 'یک عدد تام منفی'],
        ['ein Bruch, der keine ganze Zahl ist', 'کسری که عدد تام نیست'], ['periodisch: ', 'اعشاری متوالی: '],
        ['$ ist irrational: nicht abbrechend und nicht periodisch', '$ غیر ناطق است: اعشاری نامختوم و غیر متوالی'],
        ['$ ist irrational', '$ غیر ناطق است'],
        ['nicht abbrechend und nicht periodisch, also irrational', 'اعشاری نامختوم و غیر متوالی، پس غیر ناطق'],
        ['$5$ ist keine Quadratzahl, also ist $\\sqrt{5}$ irrational', '$5$ مربع تام نیست، پس $\\sqrt{5}$ غیر ناطق است'],
        ['der Betrag: ', 'قیمت مطلقه: '],
        ['natürliche Zahlen', 'اعداد طبیعی'], ['ganze Zahlen', 'اعداد تام'], ['rationale Zahlen', 'اعداد ناطق'], ['reelle Zahlen', 'اعداد حقیقی'],
        ['Zahlenbereiche als ineinander liegende Mengen: N in Z in Q in R', 'ساحه‌های اعداد به شکل ست‌های درون یکدیگر: N در Z، Z در Q و Q در R'],
        ['<b>Richtig!</b> $', '<b>درست است!</b> $'],
        ['. Damit liegt sie auch in jedem größeren Bereich.', '. پس در هر ساحهٔ بزرگ‌تر هم قرار دارد.'],
        ['. Tipp: ', '. رهنمایی: '], ['Lässt sie sich als Bruch schreiben?', 'آیا می‌شود آن را به شکل کسر نوشت؟'], ['Rechne sie zuerst aus.', 'اول آن را حساب کنید.'],
        // komplex: the note of the conjugate leaves the formula (no Dari inside a widget formula), the modulus, the note under the product
        ['\\quad\\text{(an der reellen Achse gespiegelt)}$', '$ (منعکس نسبت به محور حقیقی)'], ['$ · Betrag $|z_1| = \\sqrt{', '$ · قیمت مطلقه $|z_1| = \\sqrt{'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird aus dem letzten Summanden eine reelle Zahl. Die Beträge multiplizieren sich, die Winkel addieren sich.',
            'چون $\\mathrm{i}^2 = -1$ است، آخرین جزء جمع یک عدد حقیقی می‌شود. قیمت‌های مطلقه ضرب می‌شوند و زاویه‌ها جمع می‌شوند.'],
        // (end prs-10)

        // book prs-17 mathefos11-prs:
        // schaltung: the aria-label of the svg (a phrase) and the line under the circuit (L is the lamp; the state by the rules)
        ['Stromkreis mit zwei Schaltern und einer Lampe', 'مدار برقی با دو سویچ و یک گروپ'], ['Term: $L = ', 'افاده: $L = '],
        ['$ · jetzt: $a = ', '$ · حالا: $a = '],
        // titelbildfos11: the aria-label of the cover (a phrase, it sits inside the svg tag)
        ['Titelbild: zwei Geraden mit Schnittpunkt, eine Parabel, eine Funktion dritten Grades mit drei Nullstellen und ein Säulendiagramm',
            'تصویر جلد: دو خط مستقیم با نقطهٔ تقاطع، یک پارابول، یک تابع درجهٔ سوم با سه صفر و یک گراف ستونی'],
        // (end prs-17)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-10 mathegy9-prs:
        // zahlenbereiche: "Richtig: 3 von 5" (as gy7) and the Dari word order of the answers
        [/Richtig: (\d+) von (\d+)/g, 'درست: $1 از $2'],
        [/\$ liegt in \$(\\mathbb\{[NZQR]\})\$: /g, (m, k) => '$ در $' + k + '$ قرار دارد: '],
        [/Sie liegt zwar in \$(\\mathbb\{[NZQR]\})\$, aber es gibt einen <b>kleineren<\/b> Bereich\./g, (m, k) => 'این عدد در $' + k + '$ قرار دارد، اما یک ساحهٔ <b>کوچک‌تر</b> هم است.'],
        [/^Nein, \$(.+?)\$ gehört nicht zu den (natürliche|ganze|rationale|reelle) Zahlen\./, (m, x, k) => 'نخیر، $' + x + '$ عدد ' +
            { 'natürliche': 'طبیعی', 'ganze': 'تام', 'rationale': 'ناطق', 'reelle': 'حقیقی' }[k] + ' نیست.'],
        // (end prs-10)

        // book prs-17 mathefos11-prs:
        // schaltung: "· jetzt: $a = 1$, $b = 0$ → Lampe <b>aus</b>" → the Persian comma, the arrow to the left, the lamp on / off
        [/(\$ · jetzt: \$a = \d\$), (\$b = )/g, '$1، $2'],
        [/\$ → Lampe <b>an<\/b>/g, '$$ ← گروپ <b>روشن</b>'], [/\$ → Lampe <b>aus<\/b>/g, '$$ ← گروپ <b>خاموش</b>'],
        // (end prs-17)
    ]
});
