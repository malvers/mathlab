/* js/buch-ar/os6.js — Arabic for the widgets of js/buch-os6.js.
 * Loaded by the Arabic editions right after js/buch-os6.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/os6.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('os6', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // the helpers of the module (outside every widget; check.mjs os6/*): TANS (tangramos6), the names of the seven tans
        'großes Dreieck': 'مثلث كبير', 'mittleres Dreieck': 'مثلث متوسط', 'kleines Dreieck': 'مثلث صغير', 'Quadrat': 'مربع',
        'Parallelogramm': 'متوازي أضلاع',
        // wuerfelbauos6: مجسّم من مكعبات صغيرة، مخطط البناء (منظر علوي مع الارتفاعات)، من الأمام / من اليمين؛ الحجم، المساحة الكلية
        'Treppe': 'درج', 'Turm': 'برج', 'Mauer': 'جدار', 'Selbst bauen': 'ابنِ بنفسك', 'Körper': 'المجسّم', 'vorne': 'الأمام',
        'Körper aus Würfeln im Schrägbild': 'مجسّم من مكعبات في رسم منظوري', 'Bauplan: Draufsicht mit den Höhen': 'مخطط البناء: منظر علوي مع الارتفاعات',
        'Bauplan': 'مخطط البناء', 'von vorn': 'من الأمام', 'von rechts': 'من اليمين', 'Neu': 'من جديد',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'انقر على خانة في مخطط البناء: يبيّن العدد كم مكعبًا يقف هناك بعضها فوق بعض (حتى 3، ثم يعود إلى 0). طول الحرف 1 سم.',
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-3 mathe6-ar (also the os6 widgets of mathe7):
        // all os6 strings OS 6 (and OS 7: tangramos6) needs besides the ar-1 tans and wuerfelbauos6; "Neu" is the ar-1 word
        // buttons as verbal nouns (مسح، خلط، ترتيب، إظهار الحل), as Arabic interfaces write them; the moves of a game: «خذ 1»
        // tangramos6: التانغرام، قطعة (piece)
        'Tangram: sieben Teile in einem Quadrat': 'التانغرام: سبع قطع في مربع',
        // hanoios6: برج هانوي، قرص (disc)، عمود (peg)، نقلة (move)
        '3 Scheiben': '3 أقراص', '4 Scheiben': '4 أقراص', '5 Scheiben': '5 أقراص', '6 Scheiben': '6 أقراص', 'Anzahl der Scheiben': 'عدد الأقراص',
        'Lösung zeigen': 'إظهار الحل', 'Mit der kleinstmöglichen Zahl von Zügen.': 'بأقل عدد ممكن من النقلات.',
        'Nicht erlaubt: Eine größere Scheibe darf nie auf einer kleineren liegen.': 'غير مسموح: لا يجوز أبدًا أن يوضع قرص أكبر فوق قرص أصغر.',
        'Bringe alle Scheiben von A nach C. Tippe erst auf den Stab, von dem du nimmst, dann auf den Ziel-Stab. Immer nur eine Scheibe, nie eine größere auf eine kleinere.':
            'انقل كل الأقراص من A إلى C. انقر أولًا على العمود الذي تأخذ منه، ثم على العمود الهدف. قرص واحد فقط في كل مرة، ولا تضع أبدًا قرصًا أكبر فوق قرص أصغر.',
        // nimos6: عود ثقاب (match)، الحاسوب (computer)
        '15 Hölzer': '15 عود ثقاب', '21 Hölzer': '21 عود ثقاب', '30 Hölzer': '30 عود ثقاب', 'Anzahl der Hölzer': 'عدد أعواد الثقاب', 'ohne Hilfe': 'بلا مساعدة',
        'Vierer zeigen': 'إظهار مجموعات الأربعة', 'Hilfe': 'مساعدة', 'Nimm 1': 'خذ 1', 'Nimm 2': 'خذ 2', 'Nimm 3': 'خذ 3',
        'Der Computer überlegt …': 'الحاسوب يفكّر …', 'Du bist dran: Nimm 1, 2 oder 3 Hölzer.': 'دورك: خذ 1 أو 2 أو 3 أعواد.',
        // schiebeos6: لغز الانزلاق، قطعة (tile)، الفراغ (gap); "Größe" (aria label only) keeps the gy5 word
        '3 × 3 · 8 Steine': '3 × 3 · 8 قطع', '4 × 4 · 15 Steine': '4 × 4 · 15 قطعة', 'Mischen': 'خلط', 'Ordnen': 'ترتيب',
        'Geordnet. Tippe auf „Mischen“.': 'مرتّبة. انقر على «خلط».',
        'Tippe auf einen Stein neben der Lücke, er rutscht hinein. Ordne die Zahlen der Reihe nach, die Lücke unten rechts.':
            'انقر على قطعة بجانب الفراغ، فتنزلق إليه. رتّب الأعداد بالتسلسل، والفراغ في الأسفل على اليمين.',
        'Grün: Der Stein steht schon richtig. Gemischt wird nur mit erlaubten Zügen, darum ist jedes Puzzle lösbar. Vertauscht man dagegen zwei Steine, geht es nie mehr auf.':
            'الأخضر: القطعة في مكانها الصحيح. لا نخلط إلا بنقلات مسموحة، لذلك يمكن حل كل لغز. أما إذا بدّلت مكانَي قطعتين، فلن يُحَلّ اللغز أبدًا.',
        // augensummeos6: حجر النرد، النقاط (pips)، مجموع النقاط، رمية (throw)، الأعمدة البيانية، التكرار النسبي
        'Die 36 Ergebnisse zweier Würfel mit ihrer Augensumme': 'النواتج الـ36 لحجرَي نرد مع مجموع نقاطهما',
        'Säulendiagramm: relative Häufigkeiten der Augensummen': 'الأعمدة البيانية: التكرارات النسبية لمجاميع النقاط',
        '1-mal': 'مرة واحدة', '10-mal': '10 مرات', '100-mal': '100 مرة', 'Löschen': 'مسح',
        // (end ar-3)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // wuerfelbauos6 on a page that also loads gy5: its unit rule takes the formula apart first, so the rule below misses
        [' · Oberfläche ', ' · المساحة الكلية '],
        // book ar-1 mathe5-ar:
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-3 mathe6-ar (also the os6 widgets of mathe7):
        // titelbildos6 (the cover)
        ['Titelbild: ein Tangram-Quadrat aus sieben Teilen, ein Kreis mit drei farbigen Vierteln, ein Zahlenstrahl, der Turm von Hanoi und ein Körper aus Würfeln',
            'صورة الغلاف: مربع تانغرام من سبع قطع، ودائرة ثلاثة أرباعها ملوّنة، ومستقيم أعداد، وبرج هانوي، ومجسّم من مكعّبات'],
        // tangramos6: the lines under the piece's name (the bold name is the ar-1 word, the list of the twins and the 4 cm sentence are rules)
        ['Anteil am Quadrat: $', 'نسبتها من المربع: $'],
        ['Tippe auf ein Teil. Alle sieben zusammen ergeben das ganze Quadrat: $', 'انقر على قطعة. القطع السبع معًا تكوّن المربع كله: $'],
        // hanoios6 and schiebeos6: the count of the moves
        ['Züge: <b>', 'النقلات: <b>'], ['Mindestens nötig: $', 'أقل عدد لازم: $'], ['<b>Geschafft!</b>', '<b>أحسنت!</b>'],
        // nimos6: the end of the game and the help line
        ['Du hast das letzte Holz genommen und gewonnen!', 'أخذت آخر عود وفزت!'], ['Der Computer hat das letzte Holz genommen.', 'أخذ الحاسوب آخر عود.'],
        [' Probier es noch einmal.', ' حاول مرة أخرى.'], ['Wer das letzte Holz nimmt, gewinnt.', 'مَن يأخذ آخر عود يفوز.'],
        [' Die Farben zeigen Vierergruppen vom Ende her: Lass dem Computer immer ein Vielfaches von 4 übrig.',
            ' تُظهر الألوان مجموعات من أربعة بدءًا من النهاية: اترك للحاسوب دائمًا عددًا من مضاعفات 4.'],
        // augensummeos6: the help line around the list of the six ways to make 7
        ['Tippe auf ein Feld oder eine Säule. Die gestrichelte Linie zeigt den Anteil der Felder. Die 7 hat die meisten Felder (',
            'انقر على خانة أو على عمود. الخط المتقطّع يبيّن نسبة الخانات. للعدد 7 أكثر الخانات ('],
        ['), die 2 und die 12 nur eins.', ')، وللعددين 2 و12 خانة واحدة فقط.'],
        // (end ar-3)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-1 mathe5-ar:
        // wuerfelbauos6: "<b>7</b> مكعبات · الحجم $7$ سم³ · المساحة الكلية $30$ سم²"
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, (m, n) => '<b>' + n + '</b> ' + (+n === 1 ? 'مكعب' : +n === 2 ? 'مكعبان' :
            +n % 100 >= 3 && +n % 100 <= 10 ? 'مكعبات' : 'مكعبًا') + ' · الحجم $'],
        [/\$ · Oberfläche \$/g, '$$ · المساحة الكلية $$'],
        // a unit at the end of a formula goes behind it, outside TeX ("$7$ سم³"), so a right-to-left sentence reads
        // number, then unit; inside a formula it stays in \text{…}
        [/\\text\{ ?cm\}\^3\$/g, '$ سم³'], [/\\text\{ ?cm\}\^2\$/g, '$ سم²'],
        [/\\text\{ ?cm\}\^3/g, '\\,\\text{سم}^3'], [/\\text\{ ?cm\}\^2/g, '\\,\\text{سم}^2'],
        // (end ar-1)

        // book ar-2 mathegy5-ar:
        // (end ar-2)

        // book ar-3 mathe6-ar (also the os6 widgets of mathe7):
        // the counted noun after a number: 3 to 10 take the plural, 11 and more the singular (Arabic grammar)
        // tangramos6: the pieces of the same size, the area for a 4 cm square (the unit of the formula: the ar-1 unit rules)
        [/Genauso groß: ([^<]*) \(hell markiert\)\./g, (m, l) => 'بالحجم نفسه: ' + l.split(', ').map(n => ({ 'großes Dreieck': 'مثلث كبير',
            'mittleres Dreieck': 'مثلث متوسط', 'kleines Dreieck': 'مثلث صغير', 'Quadrat': 'مربع', 'Parallelogramm': 'متوازي أضلاع' })[n] || n).join('، ') +
            ' (مظلّلة بلون فاتح).'],
        [/Ist das Quadrat 4 (?:cm|سم) × 4 (?:cm|سم) groß, hat das Teil /g, () => 'إذا كان المربع 4 سم × 4 سم، فمساحة هذه القطعة '],
        // (the Dari rule that puts a verb at the end of the area sentence is not needed in Arabic)
        // hanoios6
        [/^Turm von Hanoi mit (\d+) Scheiben$/, (m, n) => 'برج هانوي من ' + n + (n > 10 ? ' قرصًا' : ' أقراص')],
        [/Es geht auch mit (\d+) Zügen\./g, (m, n) => 'ويمكن أيضًا بـ' + n + (n > 10 ? ' نقلة.' : ' نقلات.')],
        // nimos6: the log "أنت: 1 · الحاسوب: 3", the picture, "بقي 17 عود."
        [/\bDu: (?=\d)/g, 'أنت: '], [/\bComputer: (?=\d)/g, 'الحاسوب: '],
        [/^(\d+) Hölzer liegen noch$/, (m, n) => 'بقي ' + n + (n >= 3 && n <= 10 ? ' أعواد' : ' عود')],
        [/<p style="margin:0">Noch <b>(\d+)<\/b> Hölzer\.<\/p>/g, (m, n) => '<p style="margin:0">بقي <b>' + n + '</b>' + (n >= 3 && n <= 10 ? ' أعواد' : ' عود') + '.</p>'],
        // schiebeos6
        [/^Schiebepuzzle mit (\d+) Steinen$/, (m, n) => 'لغز الانزلاق من ' + n + (n >= 3 && n <= 10 ? ' قطع' : ' قطعة')],
        [/<b>Geschafft in (\d+) Zügen!<\/b>/g, (m, n) => '<b>نجحت في ' + n + (n >= 3 && n <= 10 ? ' نقلات' : ' نقلة') + '!</b>'],
        // augensummeos6: "100 رمية · الأخيرة: 3 + 4 = 7", "مجموع النقاط 7: 17 مرة، التكرار النسبي $…$", " · في الشبكة 6 من 36 خانة، أي $…$";
        // the six sums of the help line each in a left-to-right isolate, joined by the Arabic comma
        [/<p style="margin:0">(\d+) Würfe/g, (m, n) => '<p style="margin:0">' + n + (n >= 3 && n <= 10 ? ' رميات' : ' رمية')], [/ · zuletzt (?=\d)/g, ' · الأخيرة: '],
        [/Augensumme <b>(\d+)<\/b>: (\d+)-mal(, relativ \$)?/g, (m, s, k, r) => 'مجموع النقاط <b>' + s + '</b>: ' + k + (k >= 3 && k <= 10 ? ' مرات' : ' مرة') +
            (r ? '، التكرار النسبي $' : '')],
        [/ · im Gitter (\d+) von 36 Feldern, also \$/g, (m, w) => ' · في الشبكة ' + w + ' من 36 خانة، أي $'],
        [/\((\d&nbsp;\+&nbsp;\d(?:, \d&nbsp;\+&nbsp;\d)*)\)/g, (m, l) => '(' + l.split(', ').map(q => '\u2066' + q + '\u2069').join('، ') + ')'],
        // (end ar-3)
    ]
});
