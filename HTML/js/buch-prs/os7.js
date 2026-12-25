/* js/buch-prs/os7.js — Dari for the widgets of js/buch-os7.js.
 * Loaded by the Dari editions right after js/buch-os7.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-5 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('os7', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // the helpers of the module (outside every widget; check.mjs os7/*): the materials of dichteos7 (STOFF; Dichte = کثافت,
        // Masse = کتله) and the tilings of parkettos7 (PARK; Parkett = کاشی‌کاری, Kachel = کاشی, as the tile work of Herat)
        'Holz': 'چوب', 'Fichtenholz': 'چوب ناجو', 'Eis': 'یخ', 'Aluminium': 'المونیم', 'Eisen': 'آهن', 'Gold': 'طلا',
        'Dreiecke': 'مثلث‌ها', 'Quadrate': 'مربع‌ها', 'Sechsecke': 'شش‌ضلعی‌ها', 'Fünfecke': 'پنج‌ضلعی‌ها',
        'Achtecke und Quadrate': 'هشت‌ضلعی‌ها و مربع‌ها', 'Sechsecke und Dreiecke': 'شش‌ضلعی‌ها و مثلث‌ها',
        // titelbildos7
        'Titelbild: ein Hunderterfeld mit 25 hellen Feldern, ein Parkett aus Sechsecken, ein Zahlenstrahl von minus 3 bis 3, ein Prisma und ein Kreisdiagramm':
            'تصویر جلد: یک جدول صدخانه با 25 خانهٔ روشن، یک کاشی‌کاری از شش‌ضلعی‌ها، یک محور اعداد از منفی 3 تا 3، یک منشور و یک گراف دایروی',
        // tageszinsos7: K سرمایه، Z ربح، p نرخ ربح (Zinsen = ربح); the days are rules below
        'Kapital $K$': 'سرمایه $K$', 'Zinssatz $p\\,\\%$': 'نرخ ربح $p\\,\\%$', 'Tage $t$': 'روزها $t$', 'Jahr': 'سال',
        // dichteos7
        'Stoff': 'ماده', 'Länge $a$': 'طول $a$ (سانتی‌متر)', 'Breite $b$': 'عرض $b$ (سانتی‌متر)', 'Höhe $c$': 'ارتفاع $c$ (سانتی‌متر)',
        // quadrantos7 (Quadrant = ناحیه, as IS8 ch.8)
        'nur P': 'فقط P', 'an der x-Achse': 'نسبت به محور x', 'an der y-Achse': 'نسبت به محور y', 'am Ursprung': 'نسبت به مبدأ',
        'Spiegeln': 'انعکاس',
        // parkettos7
        'Parkett': 'کاشی‌کاری',
        // (end prs-5)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // parkettos7: the angles at one vertex (PARK); after a number the noun stays singular, as Dari writes it
        ['6 Dreiecke: $6 \\cdot 60^\\circ = 360^\\circ$', '6 مثلث: $6 \\cdot 60^\\circ = 360^\\circ$'],
        ['4 Quadrate: $4 \\cdot 90^\\circ = 360^\\circ$', '4 مربع: $4 \\cdot 90^\\circ = 360^\\circ$'],
        ['3 Sechsecke: $3 \\cdot 120^\\circ = 360^\\circ$', '3 شش‌ضلعی: $3 \\cdot 120^\\circ = 360^\\circ$'],
        ['3 Fünfecke: $3 \\cdot 108^\\circ = 324^\\circ$ – es bleibt eine Lücke von $36^\\circ$. 4 Fünfecke: $432^\\circ$, das ist zu viel.',
            '3 پنج‌ضلعی: $3 \\cdot 108^\\circ = 324^\\circ$ – یک خالیگاه $36^\\circ$ باقی می‌ماند. 4 پنج‌ضلعی: $432^\\circ$، این زیاد است.'],
        ['2 Achtecke und 1 Quadrat: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$', '2 هشت‌ضلعی و 1 مربع: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$'],
        ['2 Sechsecke und 2 Dreiecke: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$', '2 شش‌ضلعی و 2 مثلث: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$'],
        ['Parkett: Dreiecke', 'کاشی‌کاری: مثلث‌ها'], ['Parkett: Quadrate', 'کاشی‌کاری: مربع‌ها'], ['Parkett: Sechsecke', 'کاشی‌کاری: شش‌ضلعی‌ها'],
        ['Parkett: Fünfecke', 'کاشی‌کاری: پنج‌ضلعی‌ها'], ['Parkett: Achtecke und Quadrate', 'کاشی‌کاری: هشت‌ضلعی‌ها و مربع‌ها'],
        ['Parkett: Sechsecke und Dreiecke', 'کاشی‌کاری: شش‌ضلعی‌ها و مثلث‌ها'], ['An einer Ecke: ', 'در یک رأس: '],
        ['Ein Parkett bedeckt die Ebene ohne Lücken und ohne Überlappung. Das geht nur, wenn die Winkel an jeder Ecke zusammen genau $360^\\circ$ ergeben. ',
            'کاشی‌کاری سطح مستوی را بدون خالیگاه و بدون روی هم افتادن می‌پوشاند. این تنها وقتی ممکن است که زاویه‌های هر رأس روی هم پوره $360^\\circ$ شوند. '],
        ['Mit nur einer Sorte regelmäßiger Vielecke klappt das bei Dreiecken, Quadraten und Sechsecken.',
            'با تنها یک نوع مضلع منتظم، این کار فقط با مثلث‌ها، مربع‌ها و شش‌ضلعی‌ها ممکن است.'],
        // tageszinsos7 (the aria label with the days and "für $90$ Tage: $Z" are rules below)
        ['Jahreszinsen: $Z', 'ربح سالانه: $Z'],
        ['Bei Banken hat ein Zinsjahr meist 360 Tage und jeder Monat 30 Tage. Gerundet wird erst am Ende auf ganze Cent.',
            'در بانک‌ها یک سال ربح معمولاً 360 روز و هر ماه 30 روز حساب می‌شود. تقریب به سنت‌های پوره تنها در آخر انجام می‌شود.'],
        // dichteos7: the density ρ (کثافت); the units are Dari by the rules below, so the pieces stop before them
        ['Quader aus Holz, ', 'مکعب مستطیل از چوب، '], ['Quader aus Eis, ', 'مکعب مستطیل از یخ، '],
        ['Quader aus Aluminium, ', 'مکعب مستطیل از المونیم، '], ['Quader aus Eisen, ', 'مکعب مستطیل از آهن، '],
        ['Quader aus Gold, ', 'مکعب مستطیل از طلا، '],
        ['Volumen: $V', 'حجم: $V'], ['Masse: $m = \\varrho \\cdot V', 'کتله: $m = \\varrho \\cdot V'],
        ['Dichte von Fichtenholz: $\\varrho', 'کثافت چوب ناجو: $\\varrho'], ['Dichte von Eis: $\\varrho', 'کثافت یخ: $\\varrho'],
        ['Dichte von Aluminium: $\\varrho', 'کثافت المونیم: $\\varrho'], ['Dichte von Eisen: $\\varrho', 'کثافت آهن: $\\varrho'],
        ['Dichte von Gold: $\\varrho', 'کثافت طلا: $\\varrho'],
        ['Die Dichte ist kleiner als die von Wasser (', 'کثافت آن از کثافت آب کمتر است ('], ['): Der Körper schwimmt.', '): جسم روی آب می‌ماند.'],
        ['Die Dichte ist größer als die von Wasser (', 'کثافت آن از کثافت آب بیشتر است ('], ['): Der Körper geht unter.', '): جسم در آب غرق می‌شود.'],
        // quadrantos7 ($P(3 \mid 2)$ → $P(3; 2)$ by js/buch-prs.js; "liegt im I. Quadranten" → «در ناحیهٔ اول قرار دارد» at the end)
        [')$ liegt ', ')$ '], ['Spiegelpunkt: $P', 'نقطهٔ منعکس: $P'],
        ['auf einer Achse', 'روی یک محور قرار دارد'], ['im I. Quadranten', 'در ناحیهٔ اول قرار دارد'], ['im II. Quadranten', 'در ناحیهٔ دوم قرار دارد'],
        ['im III. Quadranten', 'در ناحیهٔ سوم قرار دارد'], ['im IV. Quadranten', 'در ناحیهٔ چهارم قرار دارد'],
        ['An der x-Achse ändert die y-Koordinate ihr Vorzeichen.', 'در انعکاس نسبت به محور x، مختص y علامهٔ خود را تغییر می‌دهد.'],
        ['An der y-Achse ändert die x-Koordinate ihr Vorzeichen.', 'در انعکاس نسبت به محور y، مختص x علامهٔ خود را تغییر می‌دهد.'],
        ['Am Ursprung ändern beide Koordinaten ihr Vorzeichen.', 'در انعکاس نسبت به مبدأ، هر دو مختص علامهٔ خود را تغییر می‌دهند.'],
        ['Ziehe P. Zuerst kommt die x-Koordinate (nach rechts oder links), dann die y-Koordinate (nach oben oder unten).',
            'نقطهٔ P را بکشید. اول مختص x می‌آید (به راست یا چپ)، بعد مختص y (به بالا یا پایین).'],
        ['Koordinatensystem mit vier Quadranten, Punkt P', 'سیستم مختصات با چهار ناحیه، نقطهٔ P'],
        // escheros7
        ['Parkett aus einer verformten Quadratkachel', 'کاشی‌کاری با یک کاشی مربعی تغییرشکل‌یافته'],
        ['Ziehe den <b>roten</b> Punkt: Die linke Kante biegt sich, die rechte Kante macht genau dieselbe Form. Ziehe den <b>lila</b> Punkt: Unten und oben ändern sich gemeinsam.',
            'نقطهٔ <b>سرخ</b> را بکشید: ضلع چپ خم می‌شود و ضلع راست پوره همان شکل را می‌گیرد. نقطهٔ <b>بنفش</b> را بکشید: پایین و بالا با هم تغییر می‌کنند.'],
        ['Was auf einer Seite weggenommen wird, kommt auf der gegenüberliegenden Seite dazu. Darum hat die Kachel immer denselben Flächeninhalt wie das Quadrat – und sie füllt die Ebene lückenlos.',
            'آنچه از یک طرف برداشته می‌شود، به طرف مقابل اضافه می‌شود. به همین دلیل کاشی همیشه همان مساحت مربع را دارد – و سطح مستوی را بدون خالیگاه پر می‌کند.'],
        ['So arbeitete M. C. Escher: Er veränderte Kanten eines Vielecks, verschob oder drehte die Änderung auf eine andere Kante und malte in die Kachel ein Tier.',
            'ام. سی. اِشر (M. C. Escher) همین‌طور کار می‌کرد: او ضلع‌های یک مضلع را تغییر می‌داد، این تغییر را به ضلع دیگری انتقال می‌داد یا دوران می‌داد و در کاشی یک حیوان رسم می‌کرد.'],
        // (end prs-5)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // tageszinsos7: the days (روز, after a number singular) on the strip, the slider, in the aria label and in "برای 90 روز: Z"
        [/Zinsjahr mit 360 Tagen, davon (\d+) Tage?; Jahreszinsen und Tageszinsen als Säulen/g, (m, n) => 'سال ربح با 360 روز، از آن ' + n + ' روز؛ ربح سالانه و ربح روزانه به شکل ستون'],
        [/>(\d+) Tage?</g, '>$1 روز<'],
        [/^(\d+) Tage?$/, '$1 روز'],
        [/für \$(\d+)\$ Tage?: \$Z/g, (m, n) => 'برای $' + n + '$ روز: $Z'],
        // money after a formula: یورو (notation.md); a bare "72,00 €" without letters is never seen by the engine and keeps €
        [/\$ €(?=<\/p>| ·)/g, '$$ یورو'],
        // dichteos7: the edge lengths in the picture and on the sliders without the unit (the slider labels say «(سانتی‌متر)»; a long
        // Dari unit word at the left edge of the picture is cut off), the aria label of the cuboid, the units after the formula
        [/<svg[^>]*aria-label="Quader aus [\s\S]*?<\/svg>/g, s => s.replace(/(<text[^>]*>)(\d+) cm(<\/text>)/g, '$1$2$3')],
        [/(\d+) cm mal (\d+) cm mal (\d+) cm/g, '$1 سانتی‌متر در $2 سانتی‌متر در $3 سانتی‌متر'],
        [/^(\d+) cm$/, '$1'],
        [/\\tfrac\{\\text\{g\}\}\{\\text\{cm\}\^3\}/g, '\\tfrac{\\text{گرام}}{\\text{سانتی‌متر مکعب}}'],
        [/\\text\{g\}(?=\}\{)/g, '\\text{گرام}'],
        [/\\text\{ ?cm\}\^3\$/g, '$ سانتی‌متر مکعب'], [/\\text\{ ?kg\}\$/g, '$ کیلوگرام'], [/\\text\{ ?g\}\$/g, '$ گرام'],
        [/\\text\{ ?g\}(?= =)/g, '\\,\\text{گرام}'],
        // (end prs-5)
    ]
});
