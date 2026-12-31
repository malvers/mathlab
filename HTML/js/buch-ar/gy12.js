/* js/buch-ar/gy12.js — Arabic for the widgets of js/buch-gy12.js.
 * Loaded by the Arabic editions right after js/buch-gy12.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/gy12.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('gy12', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-14 mathegy12-ar:
        // summen (lb5-2, wb5): Untersumme / Obersumme = المجموع السفلي / المجموع العلوي (letters U, O kept), Streifen = شريط (pl. شرائط),
        // Rechteck- / Trapezverfahren = طريقة المستطيلات / طريقة أشباه المنحرف, Näherung = القيمة التقريبية
        'Rechtecke links': 'مستطيلات بالطرف الأيسر', 'Rechtecke rechts': 'مستطيلات بالطرف الأيمن', 'Rechtecke Mitte': 'مستطيلات بنقطة المنتصف', 'Trapeze': 'أشباه منحرف',
        'Verfahren': 'الطريقة', 'Näherung': 'القيمة التقريبية', 'Anzahl der Streifen $n$': 'عدد الشرائط $n$', 'Streifen unter einem Funktionsgraphen': 'شرائط تحت التمثيل البياني لدالة',
        // schaetzen (lb6): Stichprobe = عيّنة, Stichprobenumfang = حجم العيّنة, Sollwert = القيمة المستهدفة, Abfüllanlage = آلة التعبئة
        'Stichprobenumfang $n$': 'حجم العيّنة $n$', 'Neue Stichprobe': 'عيّنة جديدة', '+1000 Stichproben': '1000 عيّنة إضافية', 'Anzahl': 'العدد',
        'Füllmengen der Stichprobe als Punktdiagramm mit ihrem Mittelwert und dem Sollwert': 'كميات التعبئة في العيّنة في مخطط نقطي مع وسطها الحسابي والقيمة المستهدفة',
        'Sollwert': 'القيمة المستهدفة', 'ml': 'مل',
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-14 mathegy12-ar:
        // summen (lb5-2, wb5)
        ['Untersumme (grün) $U_{', 'المجموع السفلي (بالأخضر) $U_{'], ['$ · Obersumme (rot, darüber) $O_{', '$ · المجموع العلوي (بالأحمر، فوقه) $O_{'], ['$ · Unterschied $', '$ · الفرق $'],
        ['Dazwischen liegt immer $', 'وبينهما يقع دائمًا $'],
        ['$. Je mehr Streifen, desto näher rücken $U_n$ und $O_n$ zusammen; ihr gemeinsamer Grenzwert ist das Integral.',
            '$. كلما زاد عدد الشرائط اقترب $U_n$ و$O_n$ أحدهما من الآخر؛ ونهايتهما المشتركة هي التكامل.'],
        ['$ · genauer Wert $', '$ · القيمة الدقيقة $'], [' (ohne Stammfunktion, nur numerisch)', ' (بلا دالة أصلية، عدديًا فقط)'],
        ['Hier ist das Verfahren schon exakt.', 'هنا الطريقة دقيقة تمامًا من البداية.'],
        ['Doppelt so viele Streifen: Der Fehler wird etwa um den Faktor $', 'ضعف عدد الشرائط: يصغر الخطأ تقريبًا بعامل $'], ['$ kleiner.', '$.'],
        // schaetzen (lb6)
        ['$ ml · $s^2 = ', '$ مل · $s^2 = '], ['$ (wahr: ', '$ (القيمة الحقيقية: '], ['$s^2$ mit $\\tfrac{1}{n-1}$: $', '$s^2$ مع $\\tfrac{1}{n-1}$: $'], ['), $s^2$ mit $\\tfrac{1}{n-1}$: $', ')، $s^2$ مع $\\tfrac{1}{n-1}$: $'], ['$, mit $\\tfrac1n$: $', '$، مع $\\tfrac1n$: $'],
        ['Die Division durch $n$ liegt im Mittel um den Faktor $\\tfrac{n-1}{n} = ', 'القسمة على $n$ تعطي في المتوسط قيمة أصغر من الحقيقية بعامل $\\tfrac{n-1}{n} = '], ['$ zu tief.', '$.'],
        ['Die Anlage füllt im Mittel $\\mu = ', 'تملأ آلة التعبئة في المتوسط $\\mu = '], ['$ ml mit der Standardabweichung $\\sigma = ', '$ مل بانحراف معياري $\\sigma = '],
        ['$ ml ab. Das weiß die Prüferin aber nicht: Sie schätzt beides aus der Stichprobe.', '$ مل. لكن المفتّشة لا تعرف ذلك: فهي تقدّر القيمتين كلتيهما من العيّنة.'],
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-14 mathegy12-ar:
        // summen: the table head (never a bare word for "Fehler"), the method name at the start of the sentence ("Trapeze mit $n = 4$: …")
        [/<th>Fehler<\/th>/g, '<th>الخطأ</th>'],
        [/(Rechtecke links|Rechtecke rechts|Rechtecke Mitte|Trapeze) mit \$n = /g, (m, k) => ({ 'Rechtecke links': 'مستطيلات بالطرف الأيسر', 'Rechtecke rechts': 'مستطيلات بالطرف الأيمن',
            'Rechtecke Mitte': 'مستطيلات بنقطة المنتصف', 'Trapeze': 'أشباه منحرف' })[k] + ' مع $n = '],
        // schaetzen: the list of the sample with «؛» and its unit, the number of values, the runs, the unit after s
        [/Stichprobe: ([^<]*?) ml(?=<\/p>|$)/g, (m, l) => 'العيّنة: ' + l.replace(/; /g, '؛ ') + ' مل'], [/ \((\d+) Werte\)/g, ' ($1 قيمة)'],
        [/(\$s \\approx [^$]*\$) ml/g, '$1 مل'], [/Im Mittel über (\d+) Stichproben: /g, 'في المتوسط على $1 عيّنة: '],
        // schaetzen: the line that starts with a formula gets U+200F, so it runs right to left (plaintext)
        [/(<p style="margin:0 0 6px">)(?=\$\\bar\{x\} = )/g, '$1\u200f'],
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
