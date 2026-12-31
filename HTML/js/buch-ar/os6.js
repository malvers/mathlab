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
        // (end ar-3)
    ]
});
