/* js/buch-prs/bgy13lk.js — Dari for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Dari editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('bgy13lk', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // module helpers LEO (leontief) and UEB (uebergang, a BGY 13 LK widget, here only because check.mjs reads the helpers):
        // the three sectors (the letters L, I, D of the table stay Latin and are explained in the legend), the beetle stages,
        // the providers. Sektor = سکتور, Endnachfrage = تقاضای نهایی, Technologiematrix = ماتریس تکنالوژی, ME = واحد مقدار
        'Landwirtschaft': 'زراعت', 'Industrie': 'صنعت', 'Dienstleistung': 'خدمات', 'Markt': 'بازار',
        'Eier': 'تخم‌ها', 'Larven': 'لاروها', 'Käfer': 'قنغوزک‌ها', 'Anbieter A': 'فراهم‌کنندهٔ A', 'Anbieter B': 'فراهم‌کنندهٔ B', 'Anbieter C': 'فراهم‌کنندهٔ C',
        // matrixinverse (abi-leontief): Gauss-Jordan scheme (A | E); invertierbar = معکوس‌پذیر, Pivotelement = عنصر محوری (prs-13);
        // the buttons with the words of gy5 / gy7 (those modules are not loaded on abi-leontief)
        'nicht invertierbar': 'معکوس‌ناپذیر', 'Beispielmatrix': 'ماتریس مثال',
        'Nächster Schritt': 'قدم بعدی', 'Alle Schritte': 'همهٔ قدم‌ها', 'Von vorn': 'از سر',
        // (end prs-24)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // matrixinverse (abi-leontief)
        ['Weiter mit „Nächster Schritt“.', 'بعد دکمهٔ «قدم بعدی» را بزنید.'],
        ['Neben $A$ steht die Einheitsmatrix $E$. Ziel: links $E$ erzeugen, mit denselben Zeilenumformungen wie rechts.',
            'کنار $A$ ماتریس واحد $E$ قرار دارد. هدف: در طرف چپ $E$ را بسازید، با همان عملیه‌های سطری که در طرف راست انجام می‌شوند.'],
        ['Die dritte Zeile von $A$ ist die Summe der ersten beiden. Dann hat $A \\cdot \\vec{x} = \\vec{b}$ entweder keine oder unendlich viele Lösungen, nie genau eine.',
            'سطر سوم $A$ مجموع دو سطر اول است. در این صورت $A \\cdot \\vec{x} = \\vec{b}$ یا هیچ حل ندارد یا بی‌نهایت حل دارد، هیچ‌گاه پوره یک حل.'],
        ['Links lässt sich keine Einheitsmatrix mehr erzeugen: Eine Zeile wird links ganz null, oder in einer Spalte gibt es keine Zahl $\\neq 0$ mehr.',
            'در طرف چپ دیگر ماتریس واحد ساخته نمی‌شود: یک سطر در طرف چپ کاملاً صفر می‌شود، یا در یک ستون دیگر هیچ عدد $\\neq 0$ وجود ندارد.'],
        [' <b>$A$ ist nicht invertierbar.</b>', ' <b>$A$ معکوس‌ناپذیر است.</b>'],
        ['Links steht $E$, rechts steht $A^{-1}$.', 'در طرف چپ $E$ و در طرف راست $A^{-1}$ قرار دارد.'],
        ['$. Probe: $A \\cdot A^{-1} = E$, zum Beispiel erste Zeile mal erste Spalte: $', '$. امتحان: $A \\cdot A^{-1} = E$، مثلاً سطر اول ضرب ستون اول: $'],
        ['Das Gleichungssystem $A \\cdot \\vec{x} = ', 'سیستم معادلات $A \\cdot \\vec{x} = '],
        ['$ hat die Lösung $\\vec{x} = A^{-1} \\cdot \\vec{b} = ', '$ این حل را دارد: $\\vec{x} = A^{-1} \\cdot \\vec{b} = '],
        // leontief (abi-leontief): the slider labels, the legend and the summary
        ['Endnachfrage Landwirtschaft ', 'تقاضای نهایی زراعت '], ['Endnachfrage Industrie ', 'تقاضای نهایی صنعت '],
        ['Endnachfrage Dienstleistung ', 'تقاضای نهایی خدمات '], ['Endnachfrage ', 'تقاضای نهایی '],
        ['Zeile: liefernder Sektor, Spalte: empfangender Sektor. ', 'سطر: سکتور دهنده، ستون: سکتور گیرنده. '],
        ['L = Landwirtschaft, I = Industrie, D = Dienstleistung', 'L: زراعت، I: صنعت، D: خدمات'],
        ['. Summe = Produktion, alle Angaben gerundet in ME.', '. مجموع یعنی تولید؛ همهٔ مقدارها گردشده و به واحد مقدار.'],
        ['Technologiematrix $A = ', 'ماتریس تکنالوژی $A = '], ['$, Leontief-Inverse $', '$، معکوس لئونتیف $'],
        ['$. Jede Zeile der Tabelle geht auf: Lieferungen an die drei Sektoren plus Endnachfrage ergeben die Produktion. ',
            '$. هر سطر جدول جور می‌آید: تحویل‌ها به سه سکتور به اضافهٔ تقاضای نهایی، تولید را می‌دهند. '],
        ['Insgesamt werden ', 'در مجموع '], [' ME erzeugt, damit ', ' واحد مقدار تولید می‌شود تا '], [' ME den Markt erreichen.', ' واحد مقدار به بازار برسد.'],
        // the slider values "100 ME": the short unit word, so the value fits beside the slider at 390 px
        [' ME', ' واحد'],
        // (end prs-24)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-24 pruefung-prs:
        // matrixinverse: the steps with the row numbers I, II, III (Latin, as in the scheme)
        [/Zeilen (I{1,3}) und (I{1,3}) tauschen, damit in Spalte (\d) oben keine Null steht\./g, 'سطرهای $1 و $2 را جابه‌جا کنید تا در ستون $3 در بالا صفر نباشد.'],
        [/Zeile (I{1,3}) durch \$([^$]+)\$ teilen: Das Pivotelement wird 1\./g, 'سطر $1 را بر $$$2$$ تقسیم کنید: عنصر محوری 1 می‌شود.'],
        [/In Spalte (\d) Nullen erzeugen: \$/g, 'در ستون $1 صفرها را بسازید: $$'],
        [/Schritt (\d+) von (\d+): /g, 'قدم $1 از $2: '],
        // (end prs-24)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ]
});
