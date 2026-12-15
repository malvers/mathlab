/* js/buch-tr/os6.js — Turkish for the widgets of js/buch-os6.js.
 * Loaded by the Turkish editions right after js/buch-os6.js; the engine and the shared words are in js/buch-tr.js.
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
window.BuchTR && BuchTR.add('os6', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os6/*)
        // TANS (tangramos6): the names of the seven tans (as gy6 says Kare, Paralelkenar)
        'großes Dreieck': 'büyük üçgen', 'mittleres Dreieck': 'orta üçgen', 'kleines Dreieck': 'küçük üçgen', 'Quadrat': 'Kare', 'Parallelogramm': 'Paralelkenar',
        // book tr-14 mathe5-tr:
        // wuerfelbauos6: a solid of unit cubes (yapı planı, önden / sağdan görünüm; hacim, yüzey alanı)
        'Treppe': 'Merdiven', 'Turm': 'Kule', 'Mauer': 'Duvar', 'Selbst bauen': 'Kendin yap', 'Körper': 'Cisim', 'vorne': 'ön',
        'Körper aus Würfeln im Schrägbild': 'Küplerden oluşan cismin eğik görünümü', 'Bauplan: Draufsicht mit den Höhen': 'Yapı planı: yükseklikleriyle üstten görünüm',
        'Bauplan': 'Yapı planı', 'von vorn': 'önden', 'von rechts': 'sağdan',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            "Yapı planında bir kareye dokun: Sayı, orada üst üste kaç küp durduğunu söyler (3'e kadar, sonra yine 0). Ayrıt uzunluğu 1 cm.",
        // book tr-15 mathe6-tr:
        // all os6 strings OS 6 needs (os6 tr0 belongs to mathe5-tr); the tangram helpers "Quadrat", "Parallelogramm" as the gy6 words
        'Quadrat': 'Kare', 'Parallelogramm': 'Paralelkenar',
        // titelbildos6, wuerfelbauos6 (lb4): a solid of unit cubes ("Körper" is the geometrie word Cisim)
        'Treppe': 'Merdiven', 'Turm': 'Kule', 'Mauer': 'Duvar', 'Selbst bauen': 'Kendin kur', 'vorne': 'ön',
        'Körper aus Würfeln im Schrägbild': 'Küplerden oluşan cisim, eğik görünümde',
        'Bauplan: Draufsicht mit den Höhen': 'Yapı planı: yükseklikleriyle üstten görünüm', 'Bauplan': 'Yapı planı',
        'von vorn': 'önden', 'von rechts': 'sağdan',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'Yapı planında bir kareye dokun: Sayı, orada üst üste kaç küp durduğunu söyler (3\'e kadar, sonra yine 0). Ayrıt uzunluğu 1 cm.',
        // tangramos6 (chapter S)
        'Tangram: sieben Teile in einem Quadrat': 'Tangram: bir karede yedi parça',
        // hanoios6 (chapter S): disk, çubuk, hamle ("Neu" is the gy5 word Baştan)
        '3 Scheiben': '3 disk', '4 Scheiben': '4 disk', '5 Scheiben': '5 disk', '6 Scheiben': '6 disk', 'Anzahl der Scheiben': 'Disk sayısı',
        'Lösung zeigen': 'Çözümü göster', 'Mit der kleinstmöglichen Zahl von Zügen.': 'Mümkün olan en az hamleyle.',
        'Nicht erlaubt: Eine größere Scheibe darf nie auf einer kleineren liegen.': 'İzin verilmez: Büyük bir disk hiçbir zaman daha küçük bir diskin üstünde duramaz.',
        'Bringe alle Scheiben von A nach C. Tippe erst auf den Stab, von dem du nimmst, dann auf den Ziel-Stab. Immer nur eine Scheibe, nie eine größere auf eine kleinere.':
            'Bütün diskleri A\'dan C\'ye taşı. Önce diski aldığın çubuğa, sonra hedef çubuğa dokun. Her seferinde yalnızca bir disk; büyük bir disk hiçbir zaman küçüğünün üstüne konmaz.',
        // nimos6 (chapter S): kibrit, almak
        '15 Hölzer': '15 kibrit', '21 Hölzer': '21 kibrit', '30 Hölzer': '30 kibrit', 'Anzahl der Hölzer': 'Kibrit sayısı', 'ohne Hilfe': 'yardımsız',
        'Vierer zeigen': 'Dörtlüleri göster', 'Hilfe': 'Yardım', 'Nimm 1': '1 al', 'Nimm 2': '2 al', 'Nimm 3': '3 al',
        'Der Computer überlegt …': 'Bilgisayar düşünüyor …', 'Du bist dran: Nimm 1, 2 oder 3 Hölzer.': 'Sıra sende: 1, 2 ya da 3 kibrit al.',
        // schiebeos6 (chapter S): kaydırmalı bulmaca, taş, boşluk ("Größe" is only the aria label of the size buttons: the gy5 word Büyüklük)
        '3 × 3 · 8 Steine': '3 × 3 · 8 taş', '4 × 4 · 15 Steine': '4 × 4 · 15 taş', 'Mischen': 'Karıştır', 'Ordnen': 'Sırala',
        'Geordnet. Tippe auf „Mischen“.': 'Sıralı. “Karıştır” düğmesine dokun.',
        'Tippe auf einen Stein neben der Lücke, er rutscht hinein. Ordne die Zahlen der Reihe nach, die Lücke unten rechts.':
            'Boşluğun yanındaki bir taşa dokun, taş boşluğa kayar. Sayıları sırayla diz; boşluk sağ altta kalsın.',
        'Grün: Der Stein steht schon richtig. Gemischt wird nur mit erlaubten Zügen, darum ist jedes Puzzle lösbar. Vertauscht man dagegen zwei Steine, geht es nie mehr auf.':
            'Yeşil: Taş zaten doğru yerde. Yalnızca izin verilen hamlelerle karıştırılır, bu yüzden her bulmaca çözülebilir. Ama iki taşın yeri değiştirilirse bulmaca bir daha hiç çözülmez.',
        // augensummeos6 (chapter S): two dice ("1-mal" … "Löschen" are the gy6 words, "Augensumme" is the spiele word Zarların toplamı)
        'Die 36 Ergebnisse zweier Würfel mit ihrer Augensumme': 'İki zarın 36 çıktısı ve zarların toplamı',
        'Säulendiagramm: relative Häufigkeiten der Augensummen': 'Sütun grafiği: zarların toplamlarının göreli sıklıkları',
        // book tr-16 mathe7-tr:
        // tangramos6 (os6 tr0 belongs to mathe5-tr; what OS 7 needs stands here): the pieces (TANS, lower case as in German;
        // "Quadrat", "Parallelogramm" are words of gy6.js)
        'großes Dreieck': 'büyük üçgen', 'mittleres Dreieck': 'orta üçgen', 'kleines Dreieck': 'küçük üçgen',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os6/*)
        // book tr-14 mathe5-tr:
        // wuerfelbauos6
        ['</b> Würfel · Volumen $', '</b> küp · hacim $'], ['$ · Oberfläche $', '$ · yüzey alanı $'],
        // book tr-15 mathe6-tr:
        // titelbildos6 (the cover)
        ['Titelbild: ein Tangram-Quadrat aus sieben Teilen, ein Kreis mit drei farbigen Vierteln, ein Zahlenstrahl, der Turm von Hanoi und ein Körper aus Würfeln',
            'Kapak resmi: yedi parçalı bir tangram karesi, üç çeyreği renkli bir daire, bir sayı doğrusu, Hanoi kulesi ve küplerden bir cisim'],
        // tangramos6: the pieces and the lines under the piece's name (the bold name on its own line is a rule below)
        ['großes Dreieck', 'büyük üçgen'], ['mittleres Dreieck', 'orta üçgen'], ['kleines Dreieck', 'küçük üçgen'],
        ['Anteil am Quadrat: $', 'Karedeki payı: $'], ['Ist das Quadrat 4 cm × 4 cm groß, hat das Teil $', 'Kare 4 cm × 4 cm ise parçanın alanı $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'Bir parçaya dokun. Yedi parça birlikte bütün kareyi oluşturur: $'],
        // hanoios6 and schiebeos6: the count of the moves
        ['Züge: <b>', 'Hamle: <b>'], ['Mindestens nötig: $', 'En az gereken: $'], ['<b>Geschafft!</b>', '<b>Başardın!</b>'],
        // nimos6: the end of the game and the help line
        ['Du hast das letzte Holz genommen und gewonnen!', 'Son kibriti sen aldın ve kazandın!'], ['Der Computer hat das letzte Holz genommen.', 'Son kibriti bilgisayar aldı.'],
        [' Probier es noch einmal.', ' Bir daha dene.'], ['Wer das letzte Holz nimmt, gewinnt.', 'Son kibriti alan kazanır.'],
        [' Die Farben zeigen Vierergruppen vom Ende her: Lass dem Computer immer ein Vielfaches von 4 übrig.', ' Renkler, sondan sayılan dörtlü grupları gösterir: Bilgisayara her zaman 4\'ün bir katı kadar kibrit bırak.'],
        // augensummeos6: the help line around the list of the six ways to make 7
        ['Tippe auf ein Feld oder eine Säule. Die gestrichelte Linie zeigt den Anteil der Felder. Die 7 hat die meisten Felder (', 'Bir kareye ya da bir sütuna dokun. Kesikli çizgi, karelerin payını gösterir. En çok karesi olan 7\'dir ('],
        ['), die 2 und die 12 nur eins.', '), 2\'nin ve 12\'nin yalnızca birer karesi var.'],
        // book tr-16 mathe7-tr:
        // tangramos6 (the list of the pieces of the same size is a rule below)
        ['Tangram: sieben Teile in einem Quadrat', 'Tangram: bir karenin içinde yedi parça'], ['Anteil am Quadrat: $', 'Karedeki payı: $'],
        ['Ist das Quadrat 4 cm × 4 cm groß, hat das Teil $', 'Kare 4 cm × 4 cm ise parçanın alanı: $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'Bir parçaya dokun. Yedi parçanın hepsi birlikte karenin tamamını oluşturur: $'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-14 mathe5-tr:
        // book tr-15 mathe6-tr:
        // wuerfelbauos6: "<b>7</b> Würfel · Volumen $7 cm³$ · Oberfläche $30 cm²$" (küp · hacim · yüzey alanı, as the page says)
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, '<b>$1</b> küp · hacim $$'], [/\$ · Oberfläche \$/g, '$$ · yüzey alanı $$'],
        // tangramos6: the bold name of the piece on its own line, with a capital letter
        [/(<p style="margin:0"><b>)(Quadrat|Parallelogramm|großes Dreieck|mittleres Dreieck|kleines Dreieck)(<\/b><\/p>)/g, (m, a, t, b) => a +
            ({ 'Quadrat': 'Kare', 'Parallelogramm': 'Paralelkenar', 'großes Dreieck': 'Büyük üçgen', 'mittleres Dreieck': 'Orta üçgen', 'kleines Dreieck': 'Küçük üçgen' })[t] + b],
        [/Genauso groß: ([^<]*?) \(hell markiert\)\./g, (m, l) => 'Aynı büyüklükte: ' + l.replace(/großes Dreieck/g, 'büyük üçgen').replace(/mittleres Dreieck/g, 'orta üçgen')
            .replace(/kleines Dreieck/g, 'küçük üçgen').replace(/Quadrat/g, 'kare').replace(/Parallelogramm/g, 'paralelkenar') + ' (açık renkle işaretli).'],
        // hanoios6
        [/^Turm von Hanoi mit (\d+) Scheiben$/, '$1 diskli Hanoi kulesi'], [/Es geht auch mit (\d+) Zügen\./g, '$1 hamlede de bitirilebilir.'],
        // nimos6: the log "Du: 1 · Computer: 3", the picture, "Noch 17 Hölzer."
        [/\bDu: (?=\d)/g, 'Sen: '], [/\bComputer: (?=\d)/g, 'Bilgisayar: '],
        [/^(\d+) Hölzer liegen noch$/, '$1 kibrit kaldı'],
        [/<p style="margin:0">Noch <b>(\d+)<\/b> Hölzer\.<\/p>/g, '<p style="margin:0"><b>$1</b> kibrit kaldı.</p>'],
        // schiebeos6
        [/^Schiebepuzzle mit (\d+) Steinen$/, '$1 taşlı kaydırmalı bulmaca'],
        [/<b>Geschafft in (\d+) Zügen!<\/b>/g, '<b>$1 hamlede başardın!</b>'],
        // augensummeos6: "100 Würfe · zuletzt 3 + 4 = 7", "Augensumme 7: 17-mal, relativ $…$", " · im Gitter 6 von 36 Feldern, also $…$"
        [/<p style="margin:0">(\d+) Würfe/g, '<p style="margin:0">$1 atış'], [/ · zuletzt (?=\d)/g, ' · son atış: '],
        [/Augensumme <b>(\d+)<\/b>: (\d+)-mal(, relativ \$)?/g, (m, s, k, r) => 'Zarların toplamı <b>' + s + '</b>: ' + k + ' kez' + (r ? ', göreli sıklık $' : '')],
        [/ · im Gitter (\d+) von 36 Feldern, also \$/g, (m, w) => ' · tabloda 36 karenin ' + w + ({ 1: '\'i', 2: '\'si', 3: '\'ü', 4: '\'ü', 5: '\'i', 6: '\'sı' }[w] || '\'i') + ', yani $'],
        // book tr-16 mathe7-tr:
        // tangramos6: the pieces of the same size, tied to their sentence
        [/Genauso groß: ([^<]*) \(hell markiert\)\./g, (m, l) => 'Aynı büyüklükte: ' + l.split(', ').map(n => ({ 'großes Dreieck': 'büyük üçgen',
            'mittleres Dreieck': 'orta üçgen', 'kleines Dreieck': 'küçük üçgen', 'Quadrat': 'kare', 'Parallelogramm': 'paralelkenar' })[n] || n).join(', ') +
            ' (açık renkle işaretli).'],
    ]
});
