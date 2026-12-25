/* js/buch-prs/os6.js — Dari for the widgets of js/buch-os6.js.
 * Loaded by the Dari editions right after js/buch-os6.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * Write only between your book's line and its end line (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('os6', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // the helpers of the module (outside every widget; check.mjs os6/*): TANS (tangramos6), the names of the seven tans
        'großes Dreieck': 'مثلث بزرگ', 'mittleres Dreieck': 'مثلث متوسط', 'kleines Dreieck': 'مثلث کوچک', 'Quadrat': 'مربع',
        'Parallelogramm': 'متوازی الاضلاع',
        // wuerfelbauos6: جسم ساخته‌شده از مکعب‌های کوچک، نقشهٔ ساختمان (نمای بالا با ارتفاع‌ها)، نمای پیش‌رو / نمای راست؛ حجم، مساحت تمام سطوح
        'Treppe': 'زینه', 'Turm': 'برج', 'Mauer': 'دیوار', 'Selbst bauen': 'خودتان بسازید', 'Körper': 'جسم', 'vorne': 'پیش‌رو',
        'Körper aus Würfeln im Schrägbild': 'جسمی از مکعب‌ها در شکل فضایی', 'Bauplan: Draufsicht mit den Höhen': 'نقشه: نمای بالا با ارتفاع‌ها',
        'Bauplan': 'نقشه', 'von vorn': 'نمای پیش‌رو', 'von rechts': 'نمای راست', 'Neu': 'از سر',
        'Tippe im Bauplan auf ein Feld: Die Zahl sagt, wie viele Würfel dort übereinander stehen (bis 3, dann wieder 0). Kantenlänge 1 cm.':
            'در نقشه روی یک خانه بزنید: عدد می‌گوید که آن‌جا چند مکعب روی هم قرار دارند (تا 3، بعد دوباره 0). طول ضلع 1 سانتی‌متر.',
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-3 mathe6-prs (also the os6 widgets of mathe7):
        // (end prs-3)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // wuerfelbauos6 on a page that also loads gy5: its unit rule takes the formula apart first, so the rule below misses
        [' · Oberfläche ', ' · مساحت تمام سطوح '],
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-3 mathe6-prs (also the os6 widgets of mathe7):
        // (end prs-3)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // wuerfelbauos6: "<b>7</b> مکعب · حجم $7$ سانتی‌متر مکعب · مساحت تمام سطوح $30$ سانتی‌متر مربع"
        [/<b>(\d+)<\/b> Würfel · Volumen \$/g, '<b>$1</b> مکعب · حجم $$'],
        [/\$ · Oberfläche \$/g, '$$ · مساحت تمام سطوح $$'],
        // a unit at the end of a formula goes behind it, outside TeX ("$7$ سانتی‌متر مکعب"), so a right-to-left sentence reads
        // number, then unit; inside a formula it stays in \text{…}
        [/\\text\{ ?cm\}\^3\$/g, '$ سانتی‌متر مکعب'], [/\\text\{ ?cm\}\^2\$/g, '$ سانتی‌متر مربع'],
        [/\\text\{ ?cm\}\^3/g, '\\,\\text{سانتی‌متر مکعب}'], [/\\text\{ ?cm\}\^2/g, '\\,\\text{سانتی‌متر مربع}'],
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)

        // book prs-3 mathe6-prs (also the os6 widgets of mathe7):
        // (end prs-3)
    ]
});
