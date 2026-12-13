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
    ]
});
