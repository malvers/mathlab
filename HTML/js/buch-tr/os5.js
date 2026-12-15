/* js/buch-tr/os5.js — Turkish for the widgets of js/buch-os5.js.
 * Loaded by the Turkish editions right after js/buch-os5.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os5', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os5/*)
        // askRow: the feedback after "Kontrol et" (" richtig" is the shared phrase of js/buch-tr.js)
        'noch nicht': 'henüz değil',
        // book tr-14 mathe5-tr:
        // titelbildos5 (the cover of OS 5)
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            'Kapak resmi: eğik görünümde bir küp ve açınımı, üçte ikisi boyalı bir daire, yansıtılmış bir kelebek, Babil çivi yazısıyla sayılar ve bir sayı doğrusu',
        // zahlenstrahlos5: bölüntü (the step from mark to mark), bir önceki / bir sonraki sayı
        'Erkunden': 'Keşfet', 'Ablesen': 'Oku', 'Einteilung': 'Bölüntü', 'Welche Zahl ist markiert?': 'İşaretlenen sayı hangisi?',
        'Neue Aufgabe': 'Yeni alıştırma',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            'Çizgileri soldaki sayıdan başlayarak say. İki çizgi arasındaki bir adım ne kadar?',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            'Noktayı sayı doğrusu üzerinde sürükle. Nokta ne kadar sağdaysa sayı o kadar büyüktür.',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os5/*)
        // book tr-14 mathe5-tr:
        // zahlenstrahlos5
        ['Richtig: ', 'Doğru: '],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-14 mathe5-tr:
        // zahlenstrahlos5: the step buttons ("Schritt 1 000" with a plain space → "Adım 1.000"), the aria label, the sentences
        [/(<button type="button" data-v="\d+">)Schritt ([\d ]+)(?=<\/button>)/g, (m, a, n) => a + 'Adım ' + n.replace(/ /g, '.')],
        [/^Zahlenstrahl von (.+) bis (.+)$/, '$1 ile $2 arasında sayı doğrusu'],
        [/Von ([\d\u202f]+) bis ([\d\u202f]+) sind es 10 Schritte, einer ist ([\d\u202f]+) groß\./, '$1 ile $2 arasında 10 adım var; bir adımın büyüklüğü $3.'],
        [/<p>Links steht ([\d\u202f]+), rechts ([\d\u202f]+)\. Dazwischen liegen 10 gleich große Schritte\.<\/p>/, '<p>Solda $1, sağda $2 var. Aralarında 10 eşit adım var.</p>'],
        [/<p>Ein Schritt von Strich zu Strich ist <b>([\d\u202f]+)<\/b>\. Der Punkt liegt (\d+) Schritte? rechts von ([\d\u202f]+)\.<\/p>/,
            '<p>İki çizgi arasındaki bir adım <b>$1</b>. Nokta, $3 sayısının $2 adım sağında.</p>'],
        [/<p class="g5-dim">Vorgänger ([^,<]+), Nachfolger ([^<]+)\.<\/p>/, '<p class="g5-dim">Bir önceki sayı $1, bir sonraki sayı $2.</p>'],
        [/<p class="g5-dim">Die Zahl liegt zwischen ([\d\u202f]+) und ([\d\u202f]+)\.<\/p>/, '<p class="g5-dim">Sayı $1 ile $2 arasında.</p>'],
    ]
});
