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
        // book tr-9 mathegy11-tr:
        // titelbildgy11 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: Sekanten, die sich einer Tangente nähern, Tangenten des Newton-Verfahrens auf dem Weg zu einer Nullstelle, eine Ebene, die von einer Geraden durchstoßen wird, und die Balken einer Binomialverteilung', 'Kapak resmi: bir teğete yaklaşan kesenler, bir köke doğru ilerleyen Newton yöntemi teğetleri, bir doğrunun delip geçtiği bir düzlem ve bir binom dağılımının çubukları'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // book tr-9 mathegy11-tr:
    ]
});
