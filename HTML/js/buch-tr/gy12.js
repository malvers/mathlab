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
        // schaetzen (lb5-1): bottling plant, Sollwert = hedef değer
        'Neue Stichprobe': 'Yeni örneklem', '+1000 Stichproben': '+1000 örneklem', 'Anzahl': 'Adet', 'Sollwert': 'Hedef değer',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': 'Örneklemdeki dolum miktarları nokta grafiği olarak, ortalamaları ve hedef değerle',
        // summen (lb3-2): the methods as in numerik (Sol dikdörtgenler, Orta nokta dikdörtgenleri, Yamuklar)
        'Rechtecke links': 'Sol dikdörtgenler', 'Rechtecke rechts': 'Sağ dikdörtgenler', 'Rechtecke Mitte': 'Orta nokta dikdörtgenleri', 'Trapeze': 'Yamuklar',
        'Verfahren': 'Yöntem', 'Anzahl der Streifen $n$': 'Şerit sayısı $n$', 'Streifen unter einem Funktionsgraphen': 'Bir fonksiyon grafiğinin altındaki şeritler',
        'Näherung': 'Yaklaşık değer', 'Fehler': 'Hata', 'Hier ist das Verfahren schon exakt.': 'Burada yöntem zaten tam sonucu verir.',
        // book tr-8 mathegy12-tr:
        // summen (lb5-2, wb5): Untersumme / Obersumme = alt toplam $A_n$ / üst toplam $\text{Ü}_n$; the method names as in numerik.js
        'Rechtecke links': 'Sol dikdörtgenler', 'Rechtecke rechts': 'Sağ dikdörtgenler', 'Rechtecke Mitte': 'Orta nokta dikdörtgenleri', 'Trapeze': 'Yamuklar',
        'Verfahren': 'Yöntem', 'Anzahl der Streifen $n$': 'Şerit sayısı $n$', 'Streifen unter einem Funktionsgraphen': 'Bir fonksiyon grafiğinin altındaki şeritler',
        'Näherung': 'Yaklaşık değer', 'Fehler': 'Hata',
        // schaetzen (lb6): Stichprobe = örneklem, Sollwert = hedef değer, Prüferin = denetçi
        'Stichprobenumfang $n$': 'Örneklem büyüklüğü $n$', 'Neue Stichprobe': 'Yeni örneklem', '+1000 Stichproben': '+1000 örneklem', 'Anzahl': 'Adet',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': 'Örneklemin dolum miktarları, ortalaması ve hedef değeriyle nokta grafiği olarak',
        'Sollwert': 'Hedef değer',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy12/*)
        // book tr-5 mathe13lk-tr:
        // schaetzen (lb5-1)
        [' Werte)', ' değer)'], ['Stichprobe: ', 'Örneklem: '], ['(wahr: ', '(gerçek: '],
        ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '$\\tfrac{1}{n-1}$ ile $s^2$: $'], ['$, mit $\\tfrac1n$: $', '$, $\\tfrac1n$ ile: $'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', '$n$ ile bölmek ortalamada $\\tfrac{n-1}{n} = '], ['$ zu tief.', '$ çarpanı kadar düşük kalır.'],
        ['Die Anlage füllt im Mittel $\\mu = ', 'Tesis ortalamada $\\mu = '], ['$ ml mit der Standardabweichung $\\sigma = ', '$ ml ve standart sapma $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ ml ile doldurur. Ama denetçi bunu bilmez: İkisini de örneklemden tahmin eder.'],
        // summen (lb3-2)
        ['$ · Unterschied $', '$ · fark $'], ['Dazwischen liegt immer $', 'Arada her zaman şu değer bulunur: $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.', '$. Şerit sayısı arttıkça $U_n$ ile $O_n$ birbirine yaklaşır; ortak limitleri integraldir.'],
        [' mit $n = ', ', $n = '], ['$ · genauer Wert $', '$ · kesin değer $'], [' (ohne Stammfunktion, nur numerisch)', ' (ilkel fonksiyon yok, yalnızca sayısal)'],
        ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', 'İki kat şerit: Hata yaklaşık $'], ['$ kleiner.', '$ kat küçülür.'],
        ['Untersumme (grün) $U_{', 'Alt toplam (yeşil) $U_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · üst toplam (kırmızı, üstte) $O_{'],
        // book tr-8 mathegy12-tr:
        // summen
        ['Untersumme (grün) $U_{', 'Alt toplam (yeşil) $A_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · üst toplam (kırmızı, üstte) $\\text{Ü}_{'],
        ['$ · Unterschied $', '$ · fark $'], ['Dazwischen liegt immer $', 'Arada her zaman $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.',
            '$ bulunur. Şerit sayısı arttıkça $A_n$ ile $\\text{Ü}_n$ birbirine yaklaşır; ortak limitleri integraldir.'],
        ['$ · genauer Wert $', '$ · kesin değer $'], ['$ kleiner.', '$ kat küçülür.'], [' (ohne Stammfunktion, nur numerisch)', ' (ilkel fonksiyonu yok, yalnızca sayısal)'],
        ['Hier ist das Verfahren schon exakt.', 'Burada yöntem zaten kesin sonuç veriyor.'],
        ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', 'İki kat şerit: Hata yaklaşık $'],
        // schaetzen
        [' Werte)', ' değer)'], ['Stichprobe: ', 'Örneklem: '], ['Im Mittel über ', ''], [' Stichproben: $\\bar{x} \\approx ', ' örneklemin ortalaması: $\\bar{x} \\approx '],
        ['$ (wahr: ', '$ (gerçek: '], ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '$\\tfrac{1}{n-1}$ ile $s^2$: $'], ['$, mit $\\tfrac1n$: $', '$, $\\tfrac1n$ ile: $'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', '$n$ ile bölmek ortalamada $\\tfrac{n-1}{n} = '], ['$ zu tief.', '$ çarpanı kadar düşük kalır.'],
        ['Die Anlage füllt im Mittel $\\mu = ', 'Makine ortalamada $\\mu = '], ['$ ml mit der Standardabweichung $\\sigma = ', '$ ml, standart sapması $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ ml olacak biçimde doldurur. Ama denetçi bunu bilmez: İkisini de örneklemden tahmin eder.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-5 mathe13lk-tr:
        // schaetzen (lb5-1): "Im Mittel über N Stichproben" in Turkish word order
        [/Im Mittel über (\d+) Stichproben: /g, '$1 örneklemin ortalaması: '],
        // book tr-8 mathegy12-tr:
        // summen (verfahren): "Trapeze mit $n = 4$: $…$" → "$n = 4$ ile yamuklar: $…$"
        [/(<p style="margin:0 0 6px">)(Rechtecke links|Rechtecke rechts|Rechtecke Mitte|Trapeze) mit \$n = (\d+)\$: /g,
            (m, p, k, n) => p + '$n = ' + n + '$ ile ' + { 'Rechtecke links': 'sol dikdörtgenler', 'Rechtecke rechts': 'sağ dikdörtgenler', 'Rechtecke Mitte': 'orta nokta dikdörtgenleri', 'Trapeze': 'yamuklar' }[k] + ': '],
    ]
});
