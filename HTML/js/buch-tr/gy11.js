/* js/buch-tr/gy11.js — Turkish for the widgets of js/buch-gy11.js.
 * Loaded by the Turkish editions right after js/buch-gy11.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr1-prep (13.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('gy11', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book tr-4 mathe12lk-tr:
        // kettenregel (lb2-4): Kettenregel = zincir kuralı, äußere / innere Funktion = dış / iç fonksiyon
        'Äußere Funktion u(z)': 'Dış fonksiyon u(z)', 'Innere Funktion v(x)': 'İç fonksiyon v(x)',
        'Verkettete Funktion mit Tangente an einem verschiebbaren Punkt': 'Sürüklenebilir bir noktada teğetiyle bileşke fonksiyon',
        // book tr-5 mathe13lk-tr:
        // drehmatrix (lb7-2): Drehmatrix = dönme matrisi, Drehwinkel = dönme açısı
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': 'Bir şekil bir dönme matrisiyle orijin etrafında döndürülüyor', 'Drehwinkel $\\varphi$': 'Dönme açısı $\\varphi$',
        // matrixprodukt (wp2-1): Reihenfolge = sıra (as in stochastik.js)
        'Typen der Matrizen': 'Matrislerin tipleri', 'Reihenfolge': 'Sıra', 'Neue Zahlen': 'Yeni sayılar', 'nicht definiert': 'tanımsız',
        // book tr-9 mathegy11-tr:
        // matrixprodukt (lb2): Typ (m,n) = m × n boyutu, verkettet = uyumlu; drehmatrix: Drehmatrix = döndürme matrisi
        'Typen der Matrizen': 'Matrislerin boyutları', 'Reihenfolge': 'Sıra', 'Neue Zahlen': 'Yeni sayılar', 'nicht definiert': 'tanımsız',
        '(2,2) · (2,2)': '(2 × 2) · (2 × 2)', '(2,3) · (3,1)': '(2 × 3) · (3 × 1)', '(2,3) · (3,2)': '(2 × 3) · (3 × 2)', '(3,3) · (3,1)': '(3 × 3) · (3 × 1)',
        'Eine Figur wird mit einer Drehmatrix um den Ursprung gedreht': 'Bir şekil, bir döndürme matrisiyle orijin etrafında döndürülüyor',
        'Drehwinkel $\\varphi$': 'Dönme açısı $\\varphi$',
        // newton (wb2): Newton-Verfahren = Newton yöntemi, Startwert = başlangıç değeri
        'Nächster Schritt': 'Sonraki adım', 'Die Folge läuft weg: anderer Startwert.': 'Dizi uzaklaşıyor: başka bir başlangıç değeri seç.',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy11/*)
        // book tr-4 mathe12lk-tr:
        // kettenregel
        ['$ &nbsp;·&nbsp; außen $u(z) = ', '$ &nbsp;·&nbsp; dış $u(z) = '], ['$, innen $v(x) = ', '$, iç $v(x) = '],
        ['An der Stelle $x_0 = ', '$x_0 = '], ['$ ist $v(x_0) = ', '$ noktasında $v(x_0) = '], ['$: $v(x_0) = ', '$ noktasında: $v(x_0) = '],
        ['$: Dort ist $f$ nicht definiert oder nicht differenzierbar. Zieh den Punkt weiter.', '$: Orada $f$ tanımlı değil ya da türevlenebilir değil. Noktayı başka yere sürükle.'],
        ['$. Kontrolle mit dem Differenzenquotienten ($h = 0{,}0001$): $', '$. Fark oranıyla kontrol ($h = 0{,}0001$): $'],
        // book tr-5 mathe13lk-tr:
        // drehmatrix (lb7-2)
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · Dönme, orijin etrafında saat yönünün tersinedir.'],
        // matrixprodukt (wp2-1): Typ = tip, verkettet = uyumlu
        ['Typen: $', 'Tipler: $'], ['$ · Klick auf ein Feld des Ergebnisses.', '$ · Sonucun bir hücresine tıkla.'], ['$ ist nicht definiert.', '$ tanımsızdır.'],
        ['Andersherum: ', 'Ters sırada: '], [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', ' Matrislerde değişme özelliği genel olarak geçerli değildir.'],
        // book tr-9 mathegy11-tr:
        // matrixprodukt (lb2): the sentences with a type are rules (m × n)
        ['$ ist nicht definiert.', '$ tanımsızdır.'], ['$ ergibt hier zufällig dasselbe.', '$ burada rastlantıyla aynı sonucu verir.'],
        ['$ ergibt andere Zahlen.', '$ başka sayılar verir.'], ['Andersherum: ', 'Ters sırada: '],
        [' Das Kommutativgesetz gilt für Matrizen im Allgemeinen nicht.', ' Değişme özelliği matrisler için genel olarak geçerli değildir.'],
        // drehmatrix (lb2)
        ['$ · Gedreht wird um den Ursprung gegen den Uhrzeigersinn.', '$ · Döndürme, orijin etrafında saat yönünün tersine yapılır.'],
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung', 'Kapak resmi: bir teğete yaklaşan kesenler, bir köke doğru ilerleyen Newton yöntemi teğetleri, bir doğrunun delip geçtiği bir düzlem ve bir binom dağılımının çubukları'],
        // newton (wb2)
        ['Newton-Verfahren: Tangenten führen zur Nullstelle', 'Newton yöntemi: teğetler köke götürür'],
        ["$ und $f'(x) = ", "$ ve $f'(x) = "],
        ["$. Iteration: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. Den Startwert verschiebst du mit dem weißen Punkt auf der $x$-Achse.",
            "$. Yineleme: $x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$. Başlangıç değerini $x$ eksenindeki beyaz noktayla kaydırırsın."],
        ['Die Folge läuft weg: anderer Startwert.', 'Dizi uzaklaşıyor: başka bir başlangıç değeri seç.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // matrixprodukt (wp2-1): the sentences with the matrix names in Turkish word order (A'nın, B'nin)
        [/\$([AB])\$ hat den Typ \$([^$]*)\$, \$([AB])\$ den Typ \$([^$]*)\$\. ([AB]) hat (\d+) Spalten, ([AB]) aber (\d+) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\./g,
        (m, p, tp, q, tq, p2, s, q2, z) => '$' + p + '$, $' + tp + '$; $' + q + '$, $' + tq + '$ tipindedir. ' + p2 + (p2 === 'A' ? "'nın " : "'nin ") + s + ' sütunu, ' + q2 + (q2 === 'A' ? "'nın" : "'nin") + ' ise ' + z + ' satırı var: Matrisler bu sırayla uyumlu değil, çarpım yok.'],
        [/Zeile (\d+) von \$([AB])\$ mal Spalte (\d+) von \$([AB])\$: /g, (m, i, p, j, q) => '$' + p + (p === 'A' ? "$'nın " : "$'nin ") + i + '. satırı çarpı $' + q + (q === 'A' ? "$'nın " : "$'nin ") + j + '. sütunu: '],
        [/\$ hat den Typ \$([^$]*)\$, ist also etwas ganz anderes\./g, (m, t) => '$, $' + t + '$ tipindedir, yani bambaşka bir şeydir.'],
        [/\$ ergibt (hier zufällig dasselbe|andere Zahlen)\./g, (m, x) => '$ ' + (x === 'andere Zahlen' ? 'başka sayılar verir.' : 'burada rastlantı sonucu aynı sonucu verir.')],
        // book tr-9 mathegy11-tr:
        // matrixprodukt (lb2): the type (2,3) becomes 2 × 3, rows and columns with the Turkish genitive of A and B
        [/<p style="margin:0">\$([AB])\$ hat den Typ \$\((\d),(\d)\)\$, \$([AB])\$ den Typ \$\((\d),(\d)\)\$\. [AB] hat (\d) Spalten, [AB] aber (\d) Zeilen: Die Matrizen sind in dieser Reihenfolge nicht verkettet, das Produkt gibt es nicht\.<\/p>/g,
            (m, p, a, b, q, c, d, sp, ze) => '<p style="margin:0">$' + p + '$ matrisi $' + a + ' \\times ' + b + '$, $' + q + '$ matrisi $' + c + ' \\times ' + d + '$ boyutunda. $' + p + '$' + (p === 'A' ? "'nın " : "'nin ") +
                sp + ' sütunu, $' + q + '$' + (q === 'A' ? "'nın" : "'nin") + ' ise ' + ze + ' satırı var: Matrisler bu sırayla uyumlu değil, çarpım tanımsız.</p>'],
        [/<p style="margin:0 0 6px">Typen: \$\((\d),(\d)\) \\cdot \((\d),(\d)\) = \((\d),(\d)\)\$ · Klick auf ein Feld des Ergebnisses\.<\/p>/g,
            (m, a, b, c, d, e, f) => '<p style="margin:0 0 6px">Boyutlar: $(' + a + ' \\times ' + b + ') \\cdot (' + c + ' \\times ' + d + ') = ' + e + ' \\times ' + f + '$ · Sonucun bir hücresine tıkla.</p>'],
        [/<p style="margin:0">Zeile (\d) von \$([AB])\$ mal Spalte (\d) von \$([AB])\$: /g,
            (m, i, p, j, q) => '<p style="margin:0">$' + p + '$' + (p === 'A' ? "'nın " : "'nin ") + i + '. satırı çarpı $' + q + '$' + (q === 'A' ? "'nın " : "'nin ") + j + '. sütunu: '],
        [/\$ hat den Typ \$\((\d),(\d)\)\$, ist also etwas ganz anderes\./g, (m, a, b) => '$ çarpımı $' + a + ' \\times ' + b + '$ boyutundadır, yani bambaşka bir şeydir.'],
        // newton (wb2): "Bei $x_{3}$ ist $f'(x) = 0$: …"
        [/Bei \$x_\{(\d+)\}\$ ist \$f'\(x\) = 0\$: Die Tangente ist waagerecht, das Verfahren bricht ab\./g,
            (m, n) => "$x_{" + n + "}$ noktasında $f'(x) = 0$: Teğet yatay, yöntem durur."],
    ]
});
