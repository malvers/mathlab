/* js/buch-prs/daten.js — Dari for the widgets of js/buch-daten.js.
 * Loaded by the Dari editions right after js/buch-daten.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-6 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('daten', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // achsentrick (گراف ستونی as gy7; the trick = فریب)
        'Abgeschnittene Achse': 'محور بریده‌شده', 'Bild statt Balken': 'تصویر به جای ستون', 'Achse beginnt bei': 'محور شروع می‌شود از', 'Trick': 'فریب',
        'Säulendiagramm Mitglieder eines Sportvereins': 'گراف ستونی: اعضای یک باشگاه ورزشی',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': 'دو نشانهٔ پول، دومی دو برابر بلندتر و دو برابر پهن‌تر',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
            'محور از صفر شروع نمی‌شود. در ستون‌ها این همیشه فریب می‌دهد، زیرا چشم ارتفاع آن‌ها را مقایسه می‌کند. در گراف‌های خطی شروع محور از یک عدد بزرگتر معمول است، اما آن وقت با یک نشانهٔ قطع واضح.',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': 'محور از صفر: ارتفاع‌ها به طور درست قابل مقایسه اند.',
        // mittelwerte (Mittelwert = اوسط, as prs-1/prs-2; Median = میانه, Modalwert = مُد, Ausreißer = قیمت پرت)
        'Ausreißer dazu (75 min)': 'افزودن قیمت پرت (75 دقیقه)', 'Ausreißer weg': 'برداشتن قیمت پرت', 'Fahrzeit in min': 'وقت راه به دقیقه',
        'Median': 'میانه', 'Mittelwert': 'اوسط', 'Modalwert': 'مُد',
        'Punktdiagramm der Fahrzeiten mit Median und Mittelwert': 'گراف نقطه‌ای وقت‌های راه با میانه و اوسط',
        'Zieh die Punkte. Ein einzelner weiter Weg verschiebt den Mittelwert deutlich, den Median kaum.':
            'نقطه‌ها را بکشید. یک راه دور به تنهایی اوسط را به طور واضح جابه‌جا می‌کند، اما میانه را تقریباً نه.',
        // (end prs-6)

        // book prs-10 mathegy9-prs:
        // (end prs-10)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        [' und ', ' و '],
        // book prs-6 mathegy7-prs:
        // achsentrick
        ['Tatsächlich: $', 'در حقیقت: $'], ['Mitglieder eines Sportvereins. Die letzte Säule <b>wirkt</b> ', 'اعضای یک باشگاه ورزشی. ستون آخر '],
        ['Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.',
            'فروش <b>دو برابر</b> شده است. تصویر راست دو برابر بلندتر است، اما دو برابر پهن‌تر هم.'],
        ['Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.',
            'چشم مساحت‌ها را مقایسه می‌کند: $2 \\cdot 2 = 4$، تصویر <b>چهار برابر</b> بزرگتر به نظر می‌رسد. اگر به شکل جسم رسم شود، حتی $2^3 = 8$ برابر.'],
        // mittelwerte
        ['Geordnet ($n = ', 'مرتب‌شده ($n = '], ['keiner (jeder Wert kommt nur einmal vor)', 'ندارد (هر قیمت فقط یک بار آمده است)'],
        // (end prs-6)

        // book prs-10 mathegy9-prs:
        // (end prs-10)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // achsentrick: "… <b>به نظر می‌رسد</b> که 2,9 برابر بلندتر از ستون اول است", "یعنی 6,1٪ زیادتر", the money labels in the picture
        [/(\d+(?:,\d+)?)-mal so hoch wie die erste\./g, (m, n) => '<b>به نظر می‌رسد</b> که ' + n + ' برابر بلندتر از ستون اول است.'],
        [/\$, also ein Plus von (\d+(?:,\d+)?) %\./g, (m, n) => '$، یعنی فقط ' + n + ' % زیادتر.'],
        [/>(\d{4}): (\d+) Mio\. €</g, (m, y, n) => '>' + y + ': ' + n + ' ملیون یورو<'],
        // mittelwerte: the units after the values (min → دقیقه), "8 و 15" for two modes
        // the ordered list is a list, not a product: the engine has made "8 · 12" a "8 × 12" already - a Dari list takes «،» (notation.md)
        [/(Geordnet \(\$n = \d+\$\): )(.*?)(?=<\/p>)/g, (m, a, l) => a + l.replace(/ [×·] /g, '، ')],
        [/\$ min(?= ·|<)/g, () => '$ دقیقه'],
        [/(<\/span> )(\d+(?: und \d+)*) min(?= ·)/g, (m, a, v) => a + v.replace(/ und /g, ' و ') + ' دقیقه'],
        // (end prs-6)

        // book prs-10 mathegy9-prs:
        // (end prs-10)
    ]
});
