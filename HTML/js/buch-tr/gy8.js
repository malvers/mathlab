/* js/buch-tr/gy8.js — Turkish for the widgets of js/buch-gy8.js.
 * Loaded by the Turkish editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr3-prep (15.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('gy8', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book tr-12 mathegy8-tr:
        // titelbildgy8
        'Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm':
            'Kapak resmi: bir merkezden büyütülen bir üçgen, a², iki kez ab ve b² parçalarından bir kare, kesişim noktalarıyla iki doğru ve bir ağaç diyagramı',
        // termbaum8 (Term = cebirsel ifade, Teilterm = alt ifade, Knoten = düğüm; sözlük mathegy8-tr)
        'Term': 'İfade', 'Wert für $x$': '$x$ için değer',
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy8/*)
        // book tr-12 mathegy8-tr:
        // termbaum8 (the sentences with the term in them are rules below)
        ['Gerechnet wird von unten nach oben.', 'Hesap aşağıdan yukarıya doğru yapılır.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'Bir düğüme dokun: alt ifadesi parlar.'],
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // ortaokul notation (MEB, as gy6.js and gy7.js): the division sign ÷ in what the gy8 widgets write. Tied to their markup, so a
        // ratio or a map scale (1 : 1000) of another widget on a page that loads gy8 keeps its colon.
        // termbaum8: the node ":" of the tree, the term buttons and the aria label of the tree ("(x + 6) : 2"), the TeX of its sentences
        [/(<text class="tb8-op"[^>]*>):(?=<)/g, '$1÷'],
        [/(<button type="button" data-v="[a-z]">[^<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/(Rechenbaum des Terms [^"<$]*\)) : (?=\d)/g, '$1 ÷ '],
        [/^[\s\S]*(?:Der Term \$|der Teilterm \$)[\s\S]*$/, s => s.replace(/\$[^$]*\$/g, t => t.replace(/(\d|\}|\)) : (?=\d|\(|\\tfrac|[a-z](?![a-z]))/g, '$1 \\div '))],
        // rueckwaerts8: the operation sign in the chain and in its inverse ("← : 2")
        [/(class="rw8-op[^"]*">(?:← )?):/g, '$1÷'],
        // book tr-12 mathegy8-tr:
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$." and the selected node
        // (toplam, fark, çarpım, bölüm, üslü ifade; the parts toplanan, eksilen / çıkan, çarpan, bölünen / bölen, taban / üs)
        ...(() => {
            const K = { Summe: 'toplam', Differenz: 'fark', Produkt: 'çarpım', Quotient: 'bölüm', Potenz: 'üslü ifade' };
            const IS = { Summe: 'toplamdır', Differenz: 'farktır', Produkt: 'çarpımdır', Quotient: 'bölümdür', Potenz: 'üslü ifadedir' };
            const LAST = { Summe: 'toplama', Differenz: 'çıkarma', Produkt: 'çarpma', Quotient: 'bölme', Potenz: 'üs alma' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => '$' + t + '$ ifadesi bir <b>' + IS[k] + '</b>: en son ' + LAST[k] + ' yapılır. '],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => ({ 'Summanden': 'Toplananlar', 'Minuend und Subtrahend': 'Eksilen ve çıkan', 'Faktoren': 'Çarpanlar', 'Dividend und Divisor': 'Bölünen ve bölen' })[p] + ': $' + a + '$ ve $' + b + '$.'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'Taban $' + a + '$, üs $' + b + '$.'],
                [/Für \$x = ([^$]*)\$ hat er den Wert /g, (m, v) => '$x = ' + v + '$ için değeri: '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => 'Seçilen: $' + t + '$ alt ifadesi, değeri $' + v + '$ olan bir ' + K[k] + '.'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'Seçilen: değeri $' + v + '$ olan $x$ değişkeni.'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'Seçilen: $' + v + '$ sayısı.'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => t + ' ifadesinin işlem ağacı'],
            ];
        })(),
        // book tr-15 mathe6-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
        // book tr-19 mathe10-tr:
    ]
});
