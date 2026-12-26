/* js/buch-prs/gy11.js — Dari for the widgets of js/buch-gy11.js.
 * Loaded by the Dari editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy11', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // kettenregel (lb1-3): Kettenregel = قاعدهٔ زنجیری, äußere / innere Funktion = تابع بیرونی / درونی, verkettet = مرکب
        'Äußere Funktion u(z)': 'تابع بیرونی u(z)', 'Innere Funktion v(x)': 'تابع درونی v(x)',
        'Verkettete Funktion mit Tangente an einem verschiebbaren Punkt': 'تابع مرکب با مماس در یک نقطهٔ قابل حرکت',
        // matrixprodukt (lb2): Matrix = ماتریس, Typ (m,n) = نوع m × n (a comma between the numbers would read as a decimal comma),
        // Zeile / Spalte = سطر / ستون; drehmatrix: Drehmatrix = ماتریس دوران, Ursprung = مبدأ
        'Typen der Matrizen': 'نوع ماتریس‌ها', 'Reihenfolge': 'ترتیب', 'Neue Zahlen': 'عددهای نو', 'nicht definiert': 'تعریف نشده',
        '(2,2) · (2,2)': '(2 × 2) · (2 × 2)', '(2,3) · (3,1)': '(2 × 3) · (3 × 1)', '(2,3) · (3,2)': '(2 × 3) · (3 × 2)', '(3,3) · (3,1)': '(3 × 3) · (3 × 1)',
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': 'یک شکل با یک ماتریس دوران به دور مبدأ دوران داده می‌شود',
        'Drehwinkel $\\varphi$': 'زاویهٔ دوران $\\varphi$',
        // newton (wb2): Newton-Verfahren = روش نیوتن, Startwert = قیمت آغازین, Folge = ترادف (prs-12, unified by prs-k)
        'Nächster Schritt': 'قدم بعدی', '5 Schritte': '5 قدم', 'Die Folge läuft weg: anderer Startwert.': 'ترادف دور می‌رود: قیمت آغازین دیگری انتخاب کنید.',
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung',
            'تصویر جلد: خط‌های قاطع که به یک مماس نزدیک می‌شوند، مماس‌های روش نیوتن در راه یک صفر تابع، یک مستوی که یک خط مستقیم از آن می‌گذرد، و ستون‌های یک توزیع دوحده‌ای'],
        // kettenregel (lb1-3)
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$ &nbsp;·&nbsp; بیرونی $u(z) = '], ['$, innen $v(x) = ', '$، درونی $v(x) = '],
        ['An der Stelle $x_0 = ', 'در نقطهٔ $x_0 = '], ['$ ist $v(x_0) = ', '$ داریم $v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$: آن‌جا $f$ تعریف نشده یا مشتق‌پذیر نیست. نقطه را بیشتر بکشید.'],
        ['$, $u\'\\bigl(v(x_0)\\bigr) = ', '$، $u\'\\bigl(v(x_0)\\bigr) = '], ['$, $v\'(x_0) = ', '$، $v\'(x_0) = '],
        ["$, also $f'(x_0) \\approx ", "$، پس $f'(x_0) \\approx "],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0{,}0001$): $', '$. کنترول با خارج قسمت تفاضل‌ها ($h = 0{,}0001$): $'],
        // matrixprodukt (lb2): the sentences with a type are rules (m × n)
        ['$ ist nicht definiert.', '$ تعریف نشده است.'], ['$ ergibt hier zufällig dasselbe.', '$ این‌جا تصادفاً همان نتیجه را می‌دهد.'],
        ['$ ergibt andere Zahlen.', '$ عددهای دیگری می‌دهد.'], ['Andersherum: ', 'برعکس: '],
        [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', ' خاصیت تبدیلی برای ماتریس‌ها به طور عموم صدق نمی‌کند.'],
        // drehmatrix (lb2)
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · دوران به دور مبدأ و خلاف جهت عقربهٔ ساعت است.'],
        // newton (wb2)
        ['Newton-Verfahren: Tangenten führen zur Nullstelle', 'روش نیوتن: مماس‌ها به صفر تابع می‌رسانند'],
        ["$ und $f'(x) = ", "$ و $f'(x) = "],
        ["$. Iteration: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. Den Startwert verschiebst du mit dem weißen Punkt auf der $x$-Achse.",
            "$. تکرار: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. قیمت آغازین را با نقطهٔ سفید روی محور $x$ حرکت دهید."],
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-13 mathegy11-prs:
        // matrixprodukt (lb2): the type (2,3) becomes 2 × 3 (between two types a plain dot \mathbin{\cdotp}: \cdot is drawn as × on Dari pages); columns and rows
        [/<p style="margin:0">\$([AB])\$ hat den Typ \$\((\d),(\d)\)\$, \$([AB])\$ den Typ \$\((\d),(\d)\)\$\. [AB] hat (\d) Spalten, [AB] aber (\d) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\.<\/p>/g,
            (m, p, a, b, q, c, d, sp, ze) => '<p style="margin:0">$' + p + '$ از نوع $' + a + ' \\times ' + b + '$ و $' + q + '$ از نوع $' + c + ' \\times ' + d + '$ است. $' + p + '$ ' +
                sp + ' ستون دارد، اما $' + q + '$ ' + ze + ' سطر: ماتریس‌ها به این ترتیب ضرب شده نمی‌توانند و حاصل ضرب وجود ندارد.</p>'],
        [/<p style="margin:0 0 6px">Typen: \$\((\d),(\d)\) \\cdot \((\d),(\d)\) = \((\d),(\d)\)\$ · Klick auf ein Feld des Ergebnisses\.<\/p>/g,
            (m, a, b, c, d, e, f) => '<p style="margin:0 0 6px">نوع‌ها: $(' + a + ' \\times ' + b + ') \\mathbin{\\cdotp} (' + c + ' \\times ' + d + ') = ' + e + ' \\times ' + f + '$ · روی یک خانهٔ نتیجه کلیک کنید.</p>'],
        [/<p style="margin:0">Zeile (\d) von \$([AB])\$ mal Spalte (\d) von \$([AB])\$: /g,
            (m, i, p, j, q) => '<p style="margin:0">سطر ' + i + ' ماتریس $' + p + '$ ضرب ستون ' + j + ' ماتریس $' + q + '$: '],
        [/\$ hat den Typ \$\((\d),(\d)\)\$, ist also etwas ganz anderes\./g, (m, a, b) => '$ از نوع $' + a + ' \\times ' + b + '$ است، پس چیز کاملاً دیگری است.'],
        // newton (wb2): "Bei $x_{3}$ ist $f'(x) = 0$: …"
        [/Bei \$x_\{(\d+)\}\$ ist \$f'\(x\) = 0\$: Die Tangente ist waagerecht, das Verfahren bricht ab\./g,
            (m, n) => "در $x_{" + n + "}$ داریم $f'(x) = 0$: مماس افقی است و روش متوقف می‌شود."],
        // (end prs-13)

        // book prs-15 mathegy11lk-prs:
        // (end prs-15)

        // book prs-22 mathe12lk-prs:
        // (end prs-22)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ]
});
