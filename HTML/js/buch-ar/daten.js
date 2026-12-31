/* js/buch-ar/daten.js — Arabic for the widgets of js/buch-daten.js.
 * Loaded by the Arabic editions right after js/buch-daten.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/daten.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('daten', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-6 mathegy7-ar:
        // achsentrick (الأعمدة البيانية as gy7; the trick = الخدعة)
        'Abgeschnittene Achse': 'محور مقطوع', 'Bild statt Balken': 'صورة بدل العمود', 'Achse beginnt bei': 'يبدأ المحور عند', 'Trick': 'الخدعة',
        'Säulendiagramm Mitglieder eines Sportvereins': 'أعمدة بيانية: أعضاء نادٍ رياضي',
        'Zwei Geldsymbole, das zweite doppelt so hoch und doppelt so breit': 'رمزان للمال، الثاني ضعف الأول ارتفاعًا وضعفه عرضًا',
        'Die Achse beginnt nicht bei null. Bei Säulen täuscht das immer, denn das Auge vergleicht ihre Höhen. In Liniendiagrammen ist ein späterer Achsenbeginn üblich, dann aber mit deutlichem Bruchzeichen.':
            'المحور لا يبدأ من الصفر. في الأعمدة يخدع هذا دائمًا، لأن العين تقارن ارتفاعاتها. أما في الخط البياني فبدء المحور من قيمة أكبر أمر معتاد، لكن مع علامة قطع واضحة.',
        'Achse ab null: Die Höhen sind ehrlich vergleichbar.': 'المحور يبدأ من الصفر: يمكن مقارنة الارتفاعات بأمانة.',
        // mittelwerte (Mittelwert = الوسط الحسابي, Median = الوسيط, Modalwert = المنوال, mustalahat §7; Ausreißer = قيمة شاذة)
        'Ausreißer dazu (75 min)': 'إضافة قيمة شاذة (75 دقيقة)', 'Ausreißer weg': 'حذف القيمة الشاذة', 'Fahrzeit in min': 'مدة الطريق بالدقائق',
        'Median': 'الوسيط', 'Mittelwert': 'الوسط الحسابي', 'Modalwert': 'المنوال',
        'Punktdiagramm der Fahrzeiten mit Median und Mittelwert': 'مخطط نقطي لمدد الطريق مع الوسيط والوسط الحسابي',
        'Zieh die Punkte. Ein einzelner weiter Weg verschiebt den Mittelwert deutlich, den Median kaum.':
            'اسحب النقاط. طريق واحد طويل يحرّك الوسط الحسابي كثيرًا، أما الوسيط فبالكاد يتحرّك.',
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        [' und ', ' و '],
        // book ar-6 mathegy7-ar:
        // achsentrick
        ['Tatsächlich: $', 'في الحقيقة: $'], ['Mitglieder eines Sportvereins. Die letzte Säule <b>wirkt</b> ', 'أعضاء نادٍ رياضي. '],
        ['Der Umsatz hat sich <b>verdoppelt</b>. Das rechte Bild ist doppelt so hoch, aber auch doppelt so breit.',
            'المبيعات <b>تضاعفت</b>. الصورة اليمنى ضعف الأولى ارتفاعًا، لكنها أيضًا ضعفها عرضًا.'],
        ['Das Auge vergleicht Flächen: $2 \\cdot 2 = 4$, das Bild wirkt <b>viermal</b> so groß. Als Körper gezeichnet sogar $2^3 = 8$-mal.',
            'العين تقارن المساحات: $2 \\cdot 2 = 4$، فتبدو الصورة أكبر <b>بأربع مرات</b>. وإذا رُسمت مجسّمًا فأكبر حتى بـ$2^3 = 8$ مرات.'],
        // mittelwerte
        ['Geordnet ($n = ', 'مرتّبة ($n = '], ['keiner (jeder Wert kommt nur einmal vor)', 'لا يوجد (كل قيمة تظهر مرة واحدة فقط)'],
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-6 mathegy7-ar:
        // achsentrick: "يبدو العمود الأخير أعلى من الأول بـ 2,9 مرة", "أي زيادة بنسبة 6,1٪ فقط", the money labels in the picture
        [/(\d+(?:,\d+)?)-mal so hoch wie die erste\./g, (m, n) => 'يبدو العمود الأخير <b>أعلى</b> من الأول بـ ' + n + ' مرة.'],
        [/\$, also ein Plus von (\d+(?:,\d+)?) %\./g, (m, n) => '$، أي زيادة بنسبة ' + n + ' % فقط.'],
        [/>(\d{4}): (\d+) Mio\. €</g, (m, y, n) => '>' + n + ' مليون يورو عام ' + y + '<'],   // «100 مليون يورو عام 2020»: number, words, number - an RLI or a colon after the year scramble an SVG text in Chrome
        // mittelwerte: the units after the values (min → دقيقة), "8 و15" for two modes
        // the ordered list is a list, not a product: an Arabic list takes «،» (notation.md)
        [/(Geordnet \(\$n = \d+\$\): )(.*?)(?=<\/p>)/g, (m, a, l) => a + l.replace(/ [×·] /g, '، ')],
        [/\$ min(?= ·|<)/g, () => '$ دقيقة'],
        [/(<\/span> )(\d+(?: und \d+)*) min(?= ·)/g, (m, a, v) => a + v.replace(/ und /g, ' و') + ' دقيقة'],
        // (end ar-6)

        // book ar-10 mathegy9-ar:
        // (end ar-10)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ]
});
