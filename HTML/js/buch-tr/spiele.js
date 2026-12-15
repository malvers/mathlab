/* js/buch-tr/spiele.js — Turkish for the widgets of js/buch-spiele.js.
 * Loaded by the Turkish editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('spiele', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // the random variables on two dice (RV, the keys of verteilung, also read by other widgets); 'Augensumme' and 'Zufallsgröße'
        // as js/buch-tr/stochastik.js says them (that module is not loaded on every page with these widgets)
        'Augensumme': 'Zarların toplamı', 'Zufallsgröße': 'Rastgele değişken', 'Differenz': 'Fark', 'Maximum': 'En büyük', 'Anzahl Sechsen': 'Altıların sayısı',
        // the games of spielstreuung (GAMES): Münzwette = yazı tura bahsi, Los = piyango bileti, Einsatz = oyun bedeli (sözlük tr-2);
        // 'Glücksrad' as js/buch-tr/stochastik.js, Wappen = tura, Zahl = yazı
        'Glücksrad': 'Çarkıfelek', 'Münzwette': 'Yazı tura bahsi', 'Los': 'Piyango bileti',
        'Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.': 'Oyun bedeli 1 €. Tura: 2 € geri ödenir, yazı: hiçbir şey ödenmez.',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.': 'Oyun bedeli 1 €. $\\tfrac{1}{10}$ olasılıkla 10 € geri ödenir, yoksa hiçbir şey ödenmez.',
        'Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.': 'Oyun bedeli 1 €. $\\tfrac{1}{100}$ olasılıkla 100 € geri ödenir, yoksa hiçbir şey ödenmez.',
        // book tr-12 mathegy8-tr:
        // verteilung (chapter 2.1: two dice, 36 sıralı ikili)
        'Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße': 'İki zarın 36 çıktısı ve rastgele değişkenin değeri', '2. Würfel →': '2. zar →',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'Çubuk grafik olarak olasılık dağılımı',
        // book tr-15 mathe6-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // spielstreuung (chapter 2.2): the eight players and their balances
        'Spiel': 'Oyun', 'Noch einmal spielen': 'Yeniden oyna', 'Runde': 'Tur', 'Kontostand in €': 'Hesap bakiyesi (€)',
        'Kontostände von acht Spielern über hundert Runden': 'Sekiz oyuncunun yüz tur boyunca hesap bakiyeleri',
        // fairesspiel (chapter 2.2): Pasch = çift (sözlük tr-6), Einsatz = oyun bedeli, Auszahlung = ödeme; 'Ergebnis' = 'Sonuç' as js/buch-tr/zahlen.js
        'Beim Schulfest wirft man zwei Würfel. Ein <b>Pasch</b> (zwei gleiche Augenzahlen) bringt den ersten Preis, die <b>Augensumme 7</b> den zweiten, alles andere nichts. Der Einsatz ist in jedem Fall weg.':
            'Okul şenliğinde iki zar atılır. Bir <b>çift</b> (iki zarda aynı sayı) birinci ödülü, <b>7 toplamı</b> ikinci ödülü getirir; geri kalan her şey hiçbir şey getirmez. Oyun bedeli her durumda gider.',
        'Einsatz $e$': 'Oyun bedeli $e$', 'Auszahlung bei Pasch': 'Çift gelirse ödeme', 'Auszahlung bei Summe 7': '7 toplamında ödeme',
        'Fairen Einsatz einstellen': 'Adil oyun bedelini ayarla', '1000 Spiele': '1000 oyun', 'Ergebnis': 'Sonuç', 'Pasch': 'Çift', 'Summe 7': '7 toplamı', 'sonst': 'diğer',
        'Gewinn $x_i$ in €': 'Kazanç $x_i$ (€)', 'Das Spiel ist <b>fair</b>.': 'Oyun <b>adildir</b>.',
        'Lass das Spiel 1000-mal laufen und vergleiche den mittleren Gewinn mit dem Erwartungswert.': 'Oyunu 1000 kez çalıştır ve ortalama kazancı beklenen değerle karşılaştır.',
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs spiele/*)
        // the sentences of the random variables (RV.say): "$X$ = die Summe der beiden Augenzahlen."
        ['die Summe der beiden Augenzahlen', 'iki zarın üst yüzlerindeki sayıların toplamı'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', 'iki zarın üst yüzlerindeki sayıların farkı, büyük eksi küçük'],
        ['die größere der beiden Augenzahlen', 'iki zarın üst yüzlerindeki sayılardan büyük olanı'],
        ['wie viele der beiden Würfel eine Sechs zeigen', 'iki zardan kaçının 6 gösterdiği'],
        // book tr-12 mathegy8-tr:
        // verteilung
        ['. Tippe auf ein Feld oder einen Wert.', '. Bir kareye ya da bir değere dokun.'],
        ['Alle Wahrscheinlichkeiten zusammen ergeben $1$.', 'Bütün olasılıkların toplamı $1$ eder.'],
        // book tr-15 mathe6-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // spielstreuung
        [' = 0$: Das Spiel ist <b>fair</b>.', ' = 0$: Oyun <b>adildir</b>.'],
        ['Standardabweichung $\\sigma = \\sqrt{V(X)} \\approx ', 'Standart sapma $\\sigma = \\sqrt{V(X)} \\approx '],
        ['$ € · gestrichelt: $\\pm\\sigma\\sqrt{n}$, nach 100 Runden $\\pm ', '$ € · kesikli çizgi: $\\pm\\sigma\\sqrt{n}$, 100 tur sonra $\\pm '],
        ['Kontostände nach 100 Runden: ', '100 tur sonra hesap bakiyeleri: '],
        [' €. Gleicher Erwartungswert, aber je größer $\\sigma$, desto weiter liegen Gewinner und Verlierer auseinander: <b>$\\sigma$ misst das Risiko.</b>',
            ' €. Beklenen değer aynı, ama $\\sigma$ ne kadar büyükse kazananlarla kaybedenler birbirinden o kadar uzaklaşır: <b>$\\sigma$ riski ölçer.</b>'],
        // fairesspiel: the verdict before " Fair wäre der Einsatz …"
        ['Das Spiel ist <b>fair</b>.', 'Oyun <b>adildir</b>.'],
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-12 mathegy8-tr:
        // verteilung: "· 6 der 36 gleich wahrscheinlichen Ergebnisse gehören dazu." ("tanesi" needs no case suffix after the number)
        [/ · (\d+) der 36 gleich wahrscheinlichen Ergebnisse gehören dazu\./g, ' · Eş olasılıklı 36 çıktıdan $1 tanesi buna aittir.'],
        // book tr-15 mathe6-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // spielstreuung: "Gewinn $X$ pro Spiel: $1$ € mit $\tfrac12$, $-1$ € mit $\tfrac12$ · " (the probability goes first in Turkish)
        [/Gewinn \$X\$ pro Spiel: \$([^$]*)\$ € mit \$([^$]*)\$, \$([^$]*)\$ € mit \$([^$]*)\$ · /g,
            (m, v1, p1, v2, p2) => 'Oyun başına $X$ kazancı: $' + p1 + '$ olasılıkla $' + v1 + '$ €, $' + p2 + '$ olasılıkla $' + v2 + '$ € · '],
        // fairesspiel: the verdict, the fair stake and the simulation
        [/Für die Spielerin oder den Spieler <b>(un)?günstig<\/b>: Die Klasse (verdient|verliert) im Mittel ([-\d,]+) € pro Spiel\./g,
            (m, un, v, x) => 'Oyuncu için <b>' + (un ? 'dezavantajlı' : 'avantajlı') + '</b>: Sınıf oyun başına ortalama ' + x + ' € ' + (v === 'verdient' ? 'kazanır' : 'kaybeder') + '.'],
        [/ Fair wäre der Einsatz \$e = ([^$]*)\$ €\./g, ' Adil oyun bedeli $e = $1$ € olurdu.'],
        [/Gespielt: ([\d.]+) Spiele, mittlerer Gewinn <b>([^<]*) €<\/b> pro Spiel \(Erwartungswert ([^)]*) €\)\./g,
            'Oynanan: $1 oyun, oyun başına ortalama kazanç <b>$2 €</b> (beklenen değer $3 €).'],
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
