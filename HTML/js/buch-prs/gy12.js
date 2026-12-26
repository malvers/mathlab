/* js/buch-prs/gy12.js — Dari for the widgets of js/buch-gy12.js.
 * Loaded by the Dari editions right after js/buch-gy12.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy12', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-14 mathegy12-prs:
        // summen (lb5-2, wb5): Untersumme / Obersumme = مجموع پایینی / مجموع بالایی (letters U, O kept), Streifen = نوار,
        // Rechteck- / Trapezverfahren = روش مستطیل‌ها / روش ذوزنقه‌ها, Näherung = قیمت تقریبی
        'Rechtecke links': 'مستطیل‌های چپ', 'Rechtecke rechts': 'مستطیل‌های راست', 'Rechtecke Mitte': 'مستطیل‌های وسط', 'Trapeze': 'ذوزنقه‌ها',
        'Verfahren': 'روش', 'Näherung': 'قیمت تقریبی', 'Anzahl der Streifen $n$': 'تعداد نوارها $n$', 'Streifen unter einem Funktionsgraphen': 'نوارهای زیر گراف یک تابع',
        // schaetzen (lb6): Stichprobe = نمونه, Stichprobenumfang = اندازهٔ نمونه, Sollwert = قیمت مطلوب, Abfüllanlage = ماشین پُرکننده
        'Stichprobenumfang $n$': 'اندازهٔ نمونه $n$', 'Neue Stichprobe': 'نمونهٔ نو', '+1000 Stichproben': '1000 نمونهٔ دیگر', 'Anzahl': 'تعداد',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': 'مقدارهای پُرشدهٔ نمونه به شکل دیاگرام نقطه‌ای با اوسط آن‌ها و قیمت مطلوب',
        'Sollwert': 'قیمت مطلوب', 'ml': 'ملی‌لیتر',
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // (end prs-18)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-14 mathegy12-prs:
        // summen (lb5-2, wb5)
        ['Untersumme (grün) $U_{', 'مجموع پایینی (سبز) $U_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · مجموع بالایی (سرخ، بالای آن) $O_{'], ['$ · Unterschied $', '$ · تفاوت $'],
        ['Dazwischen liegt immer $', 'میان این دو همیشه $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.',
            '$ قرار دارد. هر قدر نوارها بیشتر باشند، $U_n$ و $O_n$ به هم نزدیک‌تر می‌شوند؛ لیمت مشترک آن‌ها انتگرال است.'],
        ['$ · genauer Wert $', '$ · قیمت دقیق $'], [' (ohne Stammfunktion, nur numerisch)', ' (بدون تابع اولیه، فقط به طور عددی)'],
        ['Hier ist das Verfahren schon exakt.', 'این‌جا روش همین حالا دقیق است.'],
        ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', 'نوارها دو برابر: خطا تقریباً $'], ['$ kleiner.', '$ برابر کوچک‌تر می‌شود.'],
        // schaetzen (lb6)
        ['$ ml · $s^2 = ', '$ ملی‌لیتر · $s^2 = '], ['$ (wahr: ', '$ (قیمت واقعی: '], ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '$s^2$ با $\\tfrac{1}{n-1}$: $'], ['), $s^2$ mit $\\tfrac{1}{n-1}$: $', ')، $s^2$ با $\\tfrac{1}{n-1}$: $'], ['$, mit $\\tfrac1n$: $', '$، با $\\tfrac1n$: $'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', 'تقسیم بر $n$ به طور اوسط قیمتی می‌دهد که با ضریب $\\tfrac{n-1}{n} = '], ['$ zu tief.', '$ کوچک‌تر از قیمت واقعی است.'],
        ['Die Anlage füllt im Mittel $\\mu = ', 'ماشین پُرکننده به طور اوسط $\\mu = '], ['$ ml mit der Standardabweichung $\\sigma = ', '$ ملی‌لیتر با انحراف معیاری $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ ملی‌لیتر پُر می‌کند. ولی بررسی‌کننده این را نمی‌داند: او هر دو را از روی نمونه تخمین می‌کند.'],
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // (end prs-18)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-14 mathegy12-prs:
        // summen: the table head (never a bare word for "Fehler"), the method name at the start of the sentence ("Trapeze mit $n = 4$: …")
        [/<th>Fehler<\/th>/g, '<th>خطا</th>'],
        [/(Rechtecke links|Rechtecke rechts|Rechtecke Mitte|Trapeze) mit \$n = /g, (m, k) => ({ 'Rechtecke links': 'مستطیل‌های چپ', 'Rechtecke rechts': 'مستطیل‌های راست',
            'Rechtecke Mitte': 'مستطیل‌های وسط', 'Trapeze': 'ذوزنقه‌ها' })[k] + ' با $n = '],
        // schaetzen: the list of the sample with «؛» and its unit, the number of values, the runs, the unit after s
        [/Stichprobe: ([^<]*?) ml(?=<\/p>|$)/g, (m, l) => 'نمونه: ' + l.replace(/; /g, '؛ ') + ' ملی‌لیتر'], [/ \((\d+) Werte\)/g, ' ($1 قیمت)'],
        [/(\$s \\approx [^$]*\$) ml/g, '$1 ملی‌لیتر'], [/Im Mittel über (\d+) Stichproben: /g, 'به طور اوسط در $1 نمونه: '],
        // (end prs-14)

        // book prs-18 mathegy12lk-prs:
        // (end prs-18)

        // book prs-23 mathe13lk-prs:
        // (end prs-23)
    ]
});
