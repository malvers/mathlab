/* js/buch-tr/gy12.js — Turkish for the widgets of js/buch-gy12.js.
 * Loaded by the Turkish editions right after js/buch-gy12.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy12', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book tr-5 mathe13lk-tr:
        // book tr-8 mathegy12-tr:
        // summen (lb5-2, wb5): Untersumme / Obersumme = alt toplam $A_n$ / üst toplam $\text{Ü}_n$; the method names as in numerik.js
        'Rechtecke links': 'Sol dikdörtgenler', 'Rechtecke rechts': 'Sağ dikdörtgenler', 'Rechtecke Mitte': 'Orta nokta dikdörtgenleri', 'Trapeze': 'Yamuklar',
        'Verfahren': 'Yöntem', 'Anzahl der Streifen $n$': 'Şerit sayısı $n$', 'Streifen unter einem Funktionsgraphen': 'Bir fonksiyon grafiğinin altındaki şeritler',
        'Näherung': 'Yaklaşık değer', 'Fehler': 'Hata',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book tr-5 mathe13lk-tr:
        // book tr-8 mathegy12-tr:
        // summen
        ['Untersumme (grün) $U_{', 'Alt toplam (yeşil) $A_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · üst toplam (kırmızı, üstte) $\\text{Ü}_{'],
        ['$ · Unterschied $', '$ · fark $'], ['Dazwischen liegt immer $', 'Arada her zaman $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.',
            '$ bulunur. Şerit sayısı arttıkça $A_n$ ile $\\text{Ü}_n$ birbirine yaklaşır; ortak limitleri integraldir.'],
        ['$ · genauer Wert $', '$ · kesin değer $'], ['$ kleiner.', '$ kat küçülür.'], [' (ohne Stammfunktion, nur numerisch)', ' (ilkel fonksiyonu yok, yalnızca sayısal)'],
        ['Hier ist das Verfahren schon exakt.', 'Burada yöntem zaten kesin sonuç veriyor.'],
        ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', 'İki kat şerit: Hata yaklaşık $'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-5 mathe13lk-tr:
        // book tr-8 mathegy12-tr:
        // summen (verfahren): "Trapeze mit $n = 4$: $…$" → "$n = 4$ ile yamuklar: $…$"
        [/(<p style="margin:0 0 6px">)(Rechtecke links|Rechtecke rechts|Rechtecke Mitte|Trapeze) mit \$n = (\d+)\$: /g,
            (m, p, k, n) => p + '$n = ' + n + '$ ile ' + { 'Rechtecke links': 'sol dikdörtgenler', 'Rechtecke rechts': 'sağ dikdörtgenler', 'Rechtecke Mitte': 'orta nokta dikdörtgenleri', 'Trapeze': 'yamuklar' }[k] + ': '],
    ]
});
