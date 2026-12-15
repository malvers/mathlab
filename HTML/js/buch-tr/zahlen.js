/* js/buch-tr/zahlen.js — Turkish for the widgets of js/buch-zahlen.js.
 * Loaded by the Turkish editions right after js/buch-zahlen.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('zahlen', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        // schaltung (the circuits are helpers of the module: CIRCUITS); Wechselschaltung = vavien (staircase) circuit
        'Reihe (UND)': 'Seri (VE)', 'Parallel (ODER)': 'Paralel (VEYA)', 'Wechselschaltung': 'Vavien devresi',
        'Die Lampe leuchtet nur, wenn <b>beide</b> Schalter geschlossen sind.': 'Lamba yalnızca <b>iki</b> anahtar da kapalıysa yanar.',
        'Die Lampe leuchtet, wenn <b>mindestens einer</b> der Schalter geschlossen ist.': 'Anahtarlardan <b>en az biri</b> kapalıysa lamba yanar.',
        'Treppenhaus: Jeder der beiden Schalter kann die Lampe ein- und ausschalten. Sie leuchtet, wenn beide Schalter <b>gleich</b> stehen.': 'Merdiven boşluğu: İki anahtardan her biri lambayı açıp kapatabilir. Lamba, iki anahtar <b>aynı</b> konumdaysa yanar.',
        // book tr-6 mathefos11-tr:
        // zahlenbereiche
        'Kleinster Bereich:': 'En küçük küme:', 'Nächste Zahl': 'Sonraki sayı', 'DIE ZAHL': 'SAYI', 'Richtig!': 'Doğru!',
        'In welchen <b>kleinsten</b> Zahlenbereich gehört sie? Tippe auf einen Knopf oder ins Bild.': 'Bu sayı <b>en küçük</b> hangi sayı kümesine ait? Bir düğmeye ya da şekle dokun.',
        'Zahlenbereiche als ineinander liegende Mengen: N in Z in Q in R': 'İç içe kümeler olarak sayı kümeleri: N, Z içinde, Z, Q içinde, Q, R içinde',
        // komplex
        'Rechenart': 'İşlem', 'Gaußsche Zahlenebene mit zwei komplexen Zahlen als Pfeile': 'Oklar olarak iki karmaşık sayının gösterildiği karmaşık düzlem',
        'Ergebnis': 'Sonuç',
        // schaltung
        'Schaltung': 'Devre', 'Schalter $a$ umlegen': '$a$ anahtarını çevir', 'Schalter $b$ umlegen': '$b$ anahtarını çevir',
        'Schalter a': 'Anahtar a', 'Schalter b': 'Anahtar b', 'Quelle': 'Kaynak',
        'Stromkreis mit zwei Schaltern und einer Lampe': 'İki anahtarlı ve bir lambalı elektrik devresi',
        // book tr-13 mathegy9-tr:
        // book tr-20 mathegy10-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs zahlen/*)
        ['Titelbild: zwei Geraden mit Schnittpunkt, eine Parabel, eine Funktion dritten Grades mit drei Nullstellen und ein Säulendiagramm',
            'Kapak resmi: kesişen iki doğru, bir parabol, üç kökü olan üçüncü dereceden bir fonksiyon ve bir sütun grafiği'],
        // zahlenbereiche: why a number belongs to its set (helpers NUMS, SET_NAME)
        ['eine natürliche Zahl', 'bir doğal sayı'], ['eine negative ganze Zahl', 'negatif bir tam sayı'],
        ['ein Bruch, der keine ganze Zahl ist', 'tam sayı olmayan bir kesir'], ['periodisch: ', 'devirli: '],
        ['$ ist irrational: nicht abbrechend und nicht periodisch', '$ irrasyoneldir: ne sonlu ne de devirli'],
        ['$ ist irrational', '$ irrasyoneldir'], [' ist irrational', ' irrasyoneldir'],
        ['nicht abbrechend und nicht periodisch, also irrational', 'ne sonlu ne de devirli, yani irrasyonel'],
        ['$5$ ist keine Quadratzahl, also ist $\\sqrt{5}$ irrational', '$5$ bir tam kare değil, bu yüzden $\\sqrt{5}$ irrasyoneldir'],
        ['der Betrag: ', 'mutlak değer: '],
        ['natürliche Zahlen', 'doğal sayılar'], ['ganze Zahlen', 'tam sayılar'], ['rationale Zahlen', 'rasyonel sayılar'], ['reelle Zahlen', 'gerçek sayılar'],
        // book tr-6 mathefos11-tr:
        // zahlenbereiche: the answers (the word order is in the rules below)
        ['. Damit liegt sie auch in jedem größeren Bereich.', '. Böylece daha büyük her kümede de bulunur.'],
        ['. Tipp: ', '. İpucu: '], ['Lässt sie sich als Bruch schreiben?', 'Kesir olarak yazılabilir mi?'], ['Rechne sie zuerst aus.', 'Önce sonucu hesapla.'],
        // komplex
        ['\\text{(an der reellen Achse gespiegelt)}', '\\text{(gerçek eksene göre yansıtılmış)}'], [' · Betrag $', ' · mutlak değer $'],
        ['Wegen $\\mathrm{i}^2 = -1$ wird aus dem letzten Summanden eine reelle Zahl. Die Beträge multiplizieren sich, die Winkel addieren sich.', '$\\mathrm{i}^2 = -1$ olduğundan son terim gerçek bir sayı olur. Mutlak değerler çarpılır, açılar toplanır.'],
        // schaltung: L is the lamp (lamba)
        ['Term: $L = ', 'İfade: $L = '], ['$ · jetzt: $a = ', '$ · şu an: $a = '],
        // book tr-13 mathegy9-tr:
        // book tr-20 mathegy10-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-6 mathefos11-tr:
        // zahlenbereiche: "Richtig: 3 von 5" and the Turkish word order of the answers
        [/Richtig: (\d+) von (\d+)/g, 'Doğru: $2 denemeden $1'],
        [/\$ liegt in \$(\\mathbb\{[NZQR]\})\$: /g, (m, k) => '$, $' + k + '$ kümesindedir: '],
        [/Sie liegt zwar in \$(\\mathbb\{[NZQR]\})\$, aber es gibt einen <b>kleineren<\/b> Bereich\./g, (m, k) => 'Sayı $' + k + '$ kümesinde, ama <b>daha küçük</b> bir küme var.'],
        [/^Nein, \$(.+?)\$ gehört nicht zu den (natürliche|ganze|rationale|reelle) Zahlen\./, (m, x, k) => 'Hayır, $' + x + '$ bir ' + { 'natürliche': 'doğal', 'ganze': 'tam', 'rationale': 'rasyonel', 'reelle': 'gerçek' }[k] + ' sayı değil.'],
        // schaltung: "→ Lampe <b>an</b>" / "<b>aus</b>" (the rules run before the pieces)
        [/→ Lampe <b>an<\/b>/g, '→ lamba <b>yanıyor</b>'], [/→ Lampe <b>aus<\/b>/g, '→ lamba <b>sönük</b>'],
        // schaltung: the negation the Turkish school way, \overline{a} → a' (as on the page; the conjugate \overline{z_1} keeps its bar)
        [/\\overline\{([a-z])\}/g, "$1'"],
        // book tr-13 mathegy9-tr:
        // book tr-20 mathegy10-tr:
    ]
});
