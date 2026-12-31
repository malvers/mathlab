/* js/buch-ar/gy11.js — Arabic for the widgets of js/buch-gy11.js.
 * Loaded by the Arabic editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy11.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy11', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // kettenregel (lb1-3): Kettenregel = قاعدة السلسلة, äußere / innere Funktion = الدالة الخارجية / الداخلية, verkettet = مركّبة
        'Äußere Funktion u(z)': 'الدالة الخارجية u(z)', 'Innere Funktion v(x)': 'الدالة الداخلية v(x)',
        'Verkettete Funktion mit Tangente an einem verschiebbaren Punkt': 'دالة مركّبة مع مماس عند نقطة قابلة للتحريك',
        // matrixprodukt (lb2): Matrix = مصفوفة, Typ (m,n) = الرتبة m × n (a comma between the numbers would read as a decimal comma),
        // Zeile / Spalte = صف / عمود; drehmatrix: Drehmatrix = مصفوفة الدوران, Ursprung = نقطة الأصل
        'Typen der Matrizen': 'رتب المصفوفات', 'Reihenfolge': 'الترتيب', 'Neue Zahlen': 'أعداد جديدة', 'nicht definiert': 'غير معرّف',
        '(2,2) · (2,2)': '(2 × 2) · (2 × 2)', '(2,3) · (3,1)': '(2 × 3) · (3 × 1)', '(2,3) · (3,2)': '(2 × 3) · (3 × 2)', '(3,3) · (3,1)': '(3 × 3) · (3 × 1)',
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': 'شكل يُدار بمصفوفة دوران حول نقطة الأصل',
        'Drehwinkel $\\varphi$': 'زاوية الدوران $\\varphi$',
        // newton (wb2): Newton-Verfahren = طريقة نيوتن, Startwert = القيمة الابتدائية, Folge = متتالية
        'Nächster Schritt': 'الخطوة التالية', '5 Schritte': '5 خطوات', 'Die Folge läuft weg: anderer Startwert.': 'المتتالية تبتعد: اختر قيمة ابتدائية أخرى.',
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung',
            'صورة الغلاف: قواطع تقترب من مماس، ومماسات طريقة نيوتن في طريقها إلى صفر الدالة، ومستوًى يخترقه مستقيم، وأعمدة توزيع ذي الحدين'],
        // kettenregel (lb1-3)
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$، الخارجية $u(z) = '], ['$, innen $v(x) = ', '$، الداخلية $v(x) = '],
        ['An der Stelle $x_0 = ', 'عند النقطة $x_0 = '], ['$ ist $v(x_0) = ', '$ يكون $v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$: هناك $f$ غير معرّفة أو غير قابلة للاشتقاق. اسحب النقطة أبعد.'],
        ['$, $u\'\\bigl(v(x_0)\\bigr) = ', '$، $u\'\\bigl(v(x_0)\\bigr) = '], ['$, $v\'(x_0) = ', '$، $v\'(x_0) = '],
        ["$, also $f'(x_0) \\approx ", "$، إذن $f'(x_0) \\approx "],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0{,}0001$): $', '$. التحقق بمعدل التغيّر المتوسط ($h = 0{,}0001$): $'],
        // matrixprodukt (lb2): the sentences with a type are rules (m × n)
        ['$ ist nicht definiert.', '$ غير معرّف.'], ['$ ergibt hier zufällig dasselbe.', '$ يعطي هنا مصادفةً النتيجة نفسها.'],
        ['$ ergibt andere Zahlen.', '$ يعطي أعدادًا أخرى.'], ['Andersherum: ', 'بالترتيب المعاكس: '],
        [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', ' خاصية الإبدال لا تنطبق على المصفوفات عمومًا.'],
        // drehmatrix (lb2)
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$، والدوران حول نقطة الأصل عكس اتجاه عقارب الساعة.'],
        // newton (wb2)
        ['Newton-Verfahren: Tangenten führen zur Nullstelle', 'طريقة نيوتن: المماسات تقود إلى صفر الدالة'],
        ["$ und $f'(x) = ", "$ و$f'(x) = "],
        ["$. Iteration: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. Den Startwert verschiebst du mit dem weißen Punkt auf der $x$-Achse.",
            "$. التكرار: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. تحرّك القيمة الابتدائية بالنقطة البيضاء على محور $x$."],
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // matrixprodukt (lb2): the type (2,3) becomes 2 × 3 (between two types a plain dot \mathbin{\cdotp}: \cdot next to a digit is drawn
        // as × on Arabic pages); columns and rows with the Arabic counting forms (عمود واحد، عمودان، 3 أعمدة)
        [/<p style="margin:0">\$([AB])\$ hat den Typ \$\((\d),(\d)\)\$, \$([AB])\$ den Typ \$\((\d),(\d)\)\$\. [AB] hat (\d) Spalten, [AB] aber (\d) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\.<\/p>/g,
            (m, p, a, b, q, c, d, sp, ze) => '<p style="margin:0">$' + p + '$ من الرتبة $' + a + ' \\times ' + b + '$، و$' + q + '$ من الرتبة $' + c + ' \\times ' + d + '$. في $' + p + '$ ' +
                (sp === '1' ? 'عمود واحد' : sp === '2' ? 'عمودان' : sp + ' أعمدة') + '، أما في $' + q + '$ ف' + (ze === '1' ? 'صف واحد' : ze === '2' ? 'صفّان' : ze + ' صفوف') +
                ': المصفوفتان بهذا الترتيب غير قابلتين للضرب، ولا يوجد حاصل ضرب.</p>'],
        [/<p style="margin:0 0 6px">Typen: \$\((\d),(\d)\) \\cdot \((\d),(\d)\) = \((\d),(\d)\)\$ · Klick auf ein Feld des Ergebnisses\.<\/p>/g,
            (m, a, b, c, d, e, f) => '<p style="margin:0 0 6px">الرتب: $(' + a + ' \\times ' + b + ') \\mathbin{\\cdotp} (' + c + ' \\times ' + d + ') = ' + e + ' \\times ' + f + '$، انقر على خانة من خانات النتيجة.</p>'],
        [/<p style="margin:0">Zeile (\d) von \$([AB])\$ mal Spalte (\d) von \$([AB])\$: /g,
            (m, i, p, j, q) => '<p style="margin:0">الصف ' + i + ' من $' + p + '$ مضروبًا في العمود ' + j + ' من $' + q + '$: '],
        [/\$ hat den Typ \$\((\d),(\d)\)\$, ist also etwas ganz anderes\./g, (m, a, b) => '$ من الرتبة $' + a + ' \\times ' + b + '$، فهو شيء مختلف تمامًا.'],
        // newton (wb2): "Bei $x_{3}$ ist $f'(x) = 0$: …"
        [/Bei \$x_\{(\d+)\}\$ ist \$f'\(x\) = 0\$: Die Tangente ist waagerecht, das Verfahren bricht ab\./g,
            (m, n) => "عند $x_{" + n + "}$ يكون $f'(x) = 0$: المماس أفقي، فتتوقّف الطريقة."],
        // (end ar-13)

        // book ar-15 mathegy11lk-ar:
        // (end ar-15)

        // book ar-22 mathe12lk-ar:
        // (end ar-22)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
