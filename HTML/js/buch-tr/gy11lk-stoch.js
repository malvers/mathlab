/* js/buch-tr/gy11lk-stoch.js — Turkish for the widgets of js/buch-gy11lk-stoch.js.
 * Loaded by the Turkish editions right after js/buch-gy11lk-stoch.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('gy11lk-stoch', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // the three examples of umkehrbaum (PRESETS)
        'Schnelltest': 'Hızlı test', 'Spamfilter': 'Spam filtresi', 'Zwei Maschinen': 'İki makine', 'Spam': 'spam',
        // book tr-4 mathe12lk-tr:
        // umkehrbaum (lb1-1): the tree and the inverted tree (ağaç diyagramı, ters ağaç)
        'von 10 000': '10.000 durumda', 'Beispiel': 'Örnek', 'Baumdiagramm: erst A, dann B': 'Ağaç diyagramı: önce A, sonra B',
        'Umgekehrtes Baumdiagramm: erst B, dann A': 'Ters ağaç diyagramı: önce B, sonra A',
        'Dieses Bild braucht js/buch-stochastik.js.': 'Bu şekil için js/buch-stochastik.js gerekir.',
        // galton (lb1-3): Galtonbrett = Galton tahtası, Nagelreihe = çivi sırası, Fach = göz, Kugel = bilye
        'Nagelreihen $n$': 'Çivi sırası $n$', 'nach rechts mit $p$': '$p$ olasılıkla sağa', 'Leeren': 'Boşalt',
        'Relative Häufigkeiten der Fächer im Vergleich mit der Binomialverteilung': 'Gözlerin göreli sıklıkları ve binom dağılımı karşılaştırması',
        // book tr-22 mathegy11lk-tr:
        // geburtstag (lb4-1): Geburtstagsproblem = doğum günü problemi
        'Personen $n$': 'Kişi sayısı $n$', '1000 Klassen simulieren': '1000 sınıf simüle et',
        'Wahrscheinlichkeit für mindestens zwei gleiche Geburtstage in Abhängigkeit von der Zahl der Personen': 'Kişi sayısına bağlı olarak en az iki ortak doğum günü olasılığı',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gy11lk-stoch/*)
        // the pieces of the example names that the legend rule below translates as a whole (so check.mjs sees them, too)
        ['kein Spam', 'spam değil'], ['enthält „Gratis“', '“Ücretsiz” içerir'], ['ohne „Gratis“', '“Ücretsiz” içermez'], ['Maschine 1', 'makine 1'],
        ['Maschine 2', 'makine 2'], ['in Ordnung', 'sağlam'],
        // book tr-4 mathe12lk-tr:
        // umkehrbaum
        ['Der erste Baum liefert Zähler und Nenner, der umgekehrte Baum zeigt das Ergebnis an seinem oberen Ast hinter $B$.',
            'Birinci ağaç payı ve paydayı verir, ters ağaç ise sonucu üst dalında, $B$\'nin ardında gösterir.'],
        ['$: Unter der Bedingung $B$ lässt sich nichts ausrechnen.', '$: $B$ koşulu altında hiçbir şey hesaplanamaz.'],
        ['In Zahlen: Von ', 'Sayılarla: '], [' Fällen mit „', ' durumda “'], ['“ sind ', '” olanların '],
        // galton
        ['$ für $X \\sim B(', '$, burada $X \\sim B('], ['Mittleres Fach $', 'Ortalama göz $'], ['$, Erwartungswert $n \\cdot p = ', '$, beklenen değer $n \\cdot p = '],
        ['Lass Kugeln fallen: Jede trifft $n$ Nägel und springt jedes Mal mit $p$ nach rechts.',
            'Bilyeleri düşür: Her bilye $n$ çiviye çarpar ve her seferinde $p$ olasılıkla sağa sıçrar.'],
        ['Galtonbrett mit ', 'Galton tahtası, '], [' Nagelreihen', ' çivi sırası'],
        [' Kugeln. Balken: relative Häufigkeit je Fach, Punkte: $P(X = k)$ für $X \\sim B(', ' bilye. Çubuklar: her gözün göreli sıklığı, noktalar: $P(X = k)$, burada $X \\sim B('],
        // book tr-22 mathegy11lk-tr:
        // geburtstag ("Alle 23 Geburtstage verschieden …" and the simulation sentence have their rules below)
        ['$P(\\text{mindestens zwei gleich}) = 1 - ', '$P(\\text{en az ikisi aynı}) = 1 - '],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-4 mathe12lk-tr:
        // umkehrbaum: the legend "$A$: krank, $A'$: gesund, $B$: positiv, $B'$: negativ." (the complement rule of stochastik
        // has already written A', B') with the names of the three examples
        [/\$A\$: (.+?), \$A'\$: (.+?), \$B\$: (.+?), \$B'\$: (.+?)\.$/, (m, a, na, b, nb) => {
            const T = { 'krank': 'hasta', 'gesund': 'sağlıklı', 'positiv': 'pozitif', 'negativ': 'negatif', 'Spam': 'spam', 'kein Spam': 'spam değil',
                'enthält „Gratis“': '“Ücretsiz” içerir', 'ohne „Gratis“': '“Ücretsiz” içermez', 'Maschine 1': 'makine 1', 'Maschine 2': 'makine 2',
                'defekt': 'kusurlu', 'in Ordnung': 'sağlam' }, t = x => T[x] || x;
            return '$A$: ' + t(a) + ', $A\'$: ' + t(na) + ', $B$: ' + t(b) + ', $B\'$: ' + t(nb) + '.';
        }],
        // umkehrbaum: "In Zahlen: Von 680 Fällen mit „positiv“ sind 190 „krank“." - a Turkish sentence for each of the three examples
        [/In Zahlen: Von (\d[\d .]*?) Fällen mit „(.+?)“ sind (\d[\d .]*?) „(.+?)“\./g, (m, all, b, hit, a) => {
            const T = { 'positiv': ['testi pozitif olan', 'hasta'], 'enthält „Gratis“': ['“ücretsiz” kelimesini içeren', 'spam'],
                'defekt': ['kusurlu', 'makine 1\'den'] }[b];
            return T ? 'Sayılarla: ' + T[0] + ' ' + all + ' durumun ' + hit + ' tanesi ' + T[1] + '.'
                : 'Sayılarla: “' + b + '” olan ' + all + ' durumun ' + hit + ' tanesi “' + a + '”.';
        }],
        // umkehrbaum: the leaves of both trees write the complement with a combining overline (A̅ ∩ B) → A' ∩ B, as in TeX
        [/([AB])\u0305/g, "$1'"],
        // galton: the board in the aria label and the count of balls
        [/Galtonbrett mit (\d+) Nagelreihen/g, 'Galton tahtası, $1 çivi sırası'],
        [/(\d[\d .]*?) Kugeln\. Balken: relative Häufigkeit je Fach, Punkte: \$P\(X = k\)\$ für \$/g, '$1 bilye. Çubuklar: her gözün göreli sıklığı, noktalar: $P(X = k)$, burada $'],
        // book tr-22 mathegy11lk-tr:
        // geburtstag: "Alle 23 Geburtstage verschieden: $365 · … · 343$ günstige von $365^{23}$ gleich wahrscheinlichen Ergebnissen, also $P(\text{alle verschieden})"
        [/Alle (\d+) Geburtstage verschieden: (\$[^$]*\$) günstige von (\$365\^\{\d+\}\$) gleich wahrscheinlichen Ergebnissen, also \$P\(\\text\{alle verschieden\}\)/g,
    (m, n, a, b) => n + ' doğum gününün hepsi farklı: ' + b + ' eşit olasılıklı çıktıdan ' + a + ' tanesi uygun, yani $P(\\text{hepsi farklı})'],
        [/ In 1000 simulierten Klassen hatten (\S+) einen doppelten Geburtstag\./g, ' Simüle edilen 1000 sınıfın $1 tanesinde ortak bir doğum günü vardı.'],
    ]
});
