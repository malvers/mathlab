/* js/buch-ar/spiele.js — Arabic for the widgets of js/buch-spiele.js.
 * Loaded by the Arabic editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/spiele.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('spiele', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-3 mathe6-ar:
        // (end ar-3)

        // book ar-8 mathegy8-ar:
        // verteilung (Zufallsgröße = متغيّر عشوائي, Augenzahl = عدد النقاط, Stabdiagramm = مخطط الأعمدة)
        'Zufallsgröße': 'المتغيّر العشوائي', 'Augensumme': 'مجموع النقاط', 'Maximum': 'القيمة العظمى', 'Anzahl Sechsen': 'عدد الستّات',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'التوزيع الاحتمالي على شكل مخطط أعمدة',
        'Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße': 'النواتج الـ36 لحجرَي نرد مع قيمة المتغيّر العشوائي',
        // spielstreuung (helpers of the module)
        'Münzwette': 'رهان القطعة النقدية', 'Glücksrad': 'عجلة الحظ', 'Los': 'ورقة اليانصيب',
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // verteilung: the fourth random variable (as gy8)
        'Differenz': 'الفرق',
        // spielstreuung (Spiel = اللعبة, Runde = الجولة, Kontostand = الرصيد, Gewinn = الربح, Standardabweichung = الانحراف المعياري,
        // Risiko = المخاطرة)
        'Spiel': 'اللعبة', 'Noch einmal spielen': 'العب مرة أخرى', 'Runde': 'الجولة', 'Kontostand in €': 'الرصيد باليورو',
        'Kontostände von acht Spielern über hundert Runden': 'أرصدة ثمانية لاعبين على مدى مئة جولة',
        // fairesspiel (Einsatz = الرهان as ar-8, Auszahlung = المبلغ المدفوع (الجائزة), Pasch = رمية مزدوجة, Erwartungswert = القيمة المتوقعة)
        'Beim Schulfest wirft man zwei Würfel. Ein <b>Pasch</b> (zwei gleiche Augenzahlen) bringt den ersten Preis, die <b>Augensumme 7</b> den zweiten, alles andere nichts. Der Einsatz ist in jedem Fall weg.':
            'في حفل المدرسة يُرمى حجرا نرد. <b>الرمية المزدوجة</b> (العدد نفسه على الحجرين) تربح الجائزة الأولى، و<b>مجموع النقاط 7</b> الجائزة الثانية، وكل ما عدا ذلك لا شيء. والرهان يضيع في كل الأحوال.',
        'Einsatz $e$': 'الرهان $e$', 'Auszahlung bei Pasch': 'الجائزة عند الرمية المزدوجة', 'Auszahlung bei Summe 7': 'الجائزة عند المجموع 7',
        'Fairen Einsatz einstellen': 'ضبط الرهان العادل', '1000 Spiele': '1000 لعبة',
        'Pasch': 'رمية مزدوجة', 'Summe 7': 'المجموع 7', 'sonst': 'غير ذلك', 'Gewinn $x_i$ in €': 'الربح $x_i$ باليورو',
        'Lass das Spiel 1000-mal laufen und vergleiche den mittleren Gewinn mit dem Erwartungswert.': 'شغّل اللعبة 1000 مرة وقارن متوسط الربح بالقيمة المتوقعة.',
        // (end ar-11)

        // book ar-24 pruefung-ar:
        // (fairesspiel on abi-erwartungswert and blf-stochastik: every string is in the ar-11 block - nothing to add)
        // (end ar-24)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-3 mathe6-ar:
        // (end ar-3)

        // book ar-8 mathegy8-ar:
        ['die Summe der beiden Augenzahlen', 'مجموع عددَي النقاط'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', 'الفرق بين عددَي النقاط، الأكبر ناقص الأصغر'],
        ['die größere der beiden Augenzahlen', 'الأكبر من عددَي النقاط'], ['wie viele der beiden Würfel eine Sechs zeigen', 'كم حجرًا من الحجرين يُظهر ستة'],
        ['. Tippe auf ein Feld oder einen Wert.', '. انقر على خانة أو على قيمة.'], ['2. Würfel →', 'الحجر الثاني →'],
        [' der 36 gleich wahrscheinlichen Ergebnisse gehören dazu. Alle Wahrscheinlichkeiten zusammen ergeben $1$.',
            ' من النواتج الـ36 المتساوية الاحتمال تنتمي إليه. ومجموع كل الاحتمالات $1$.'],
        ['Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.', 'الرهان 1 يورو. الصورة: يعود إليك 2 يورو، الكتابة: لا شيء.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.', 'الرهان 1 يورو. باحتمال $\\tfrac{1}{10}$ يعود إليك 10 يورو، وإلا فلا شيء.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.', 'الرهان 1 يورو. باحتمال $\\tfrac{1}{100}$ يعود إليك 100 يورو، وإلا فلا شيء.'],
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // spielstreuung (the euro amounts by the rules below; these pieces are what the rules leave)
        ['Gewinn $X$ pro Spiel: $', 'الربح $X$ في كل لعبة: $'], ['$ € mit $', '$ يورو باحتمال $'], [' = 0$: Das Spiel ist <b>fair</b>.', ' = 0$: اللعبة <b>عادلة</b>.'],
        ['Standardabweichung $\\sigma = \\sqrt{V(X)} \\approx ', 'الانحراف المعياري $\\sigma = \\sqrt{V(X)} \\approx '],
        [' · gestrichelt: $\\pm\\sigma\\sqrt{n}$, nach 100 Runden $\\pm ', ' · المتقطّع: $\\pm\\sigma\\sqrt{n}$، بعد 100 جولة $\\pm '],
        ['$ € · gestrichelt: $\\pm\\sigma\\sqrt{n}$, nach 100 Runden $\\pm ', '$ يورو · المتقطّع: $\\pm\\sigma\\sqrt{n}$، بعد 100 جولة $\\pm '],
        ['Kontostände nach 100 Runden: ', 'الأرصدة بعد 100 جولة: '],
        ['. Gleicher Erwartungswert, aber je größer $\\sigma$, desto weiter liegen Gewinner und Verlierer auseinander: <b>$\\sigma$ misst das Risiko.</b>',
            '. القيمة المتوقعة نفسها، لكن كلما كبرت $\\sigma$ تباعد الرابحون والخاسرون أكثر: <b>$\\sigma$ تقيس المخاطرة.</b>'],
        [' €. Gleicher Erwartungswert, aber je größer $\\sigma$, desto weiter liegen Gewinner und Verlierer auseinander: <b>$\\sigma$ misst das Risiko.</b>',
            ' يورو. القيمة المتوقعة نفسها، لكن كلما كبرت $\\sigma$ تباعد الرابحون والخاسرون أكثر: <b>$\\sigma$ تقيس المخاطرة.</b>'],
        // fairesspiel
        ['Das Spiel ist <b>fair</b>.', 'اللعبة <b>عادلة</b>.'],
        ['Für die Spielerin oder den Spieler <b>ungünstig</b>: Die Klasse verdient im Mittel ', 'اللعبة <b>في غير صالح</b> اللاعبة أو اللاعب: يربح الصف في المتوسط '],
        ['Für die Spielerin oder den Spieler <b>günstig</b>: Die Klasse verliert im Mittel ', 'اللعبة <b>في صالح</b> اللاعبة أو اللاعب: يخسر الصف في المتوسط '],
        [' pro Spiel.', ' في كل لعبة.'], [' € pro Spiel.', ' يورو في كل لعبة.'], [' Fair wäre der Einsatz $e = \\tfrac{', ' والرهان العادل هو $e = \\tfrac{'],
        ['Gespielt: ', 'عدد الألعاب: '], [' Spiele, mittlerer Gewinn <b>', ' لعبة، متوسط الربح <b>'], [' €</b> pro Spiel (Erwartungswert ', ' يورو</b> في كل لعبة (القيمة المتوقعة '],
        ['</b> pro Spiel (Erwartungswert ', '</b> في كل لعبة (القيمة المتوقعة '], [' €).', ' يورو).'],
        // (end ar-11)

        // book ar-24 pruefung-ar:
        // (fairesspiel on abi-erwartungswert and blf-stochastik: every string is in the ar-11 block - nothing to add)
        // (end ar-24)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-3 mathe6-ar:
        // (end ar-3)

        // book ar-8 mathegy8-ar:
        // (end ar-8)

        // book ar-11 mathe10-ar:
        // fairesspiel: the outcome row of the table (Ergebnis = الناتج of a random experiment, mustalahat §7; the word Ergebnis of
        // gy6/os5 is a computed result, النتيجة)
        [/<th>Ergebnis<\/th>/g, '<th>الناتج</th>'],
        // fairesspiel: "Gespielt: 1.000 Spiele …" (thousands with U+00A0)
        [/Gespielt: ([\d.]+) Spiele, mittlerer Gewinn <b>/g, (m, n) => 'عدد الألعاب: ' + n.replace(/\./g, '\u00a0') + ' لعبة، متوسط الربح <b>'],
        // spielstreuung: the gains with their probabilities; the balances "+12 · −5 · 0" keep the "·" between them (js/buch-ar.js
        // makes × of it before a 0) and run left to right in an isolate (a signed number in an Arabic line shows its sign on the wrong side)
        [/\$ € mit \$/g, '$$ يورو باحتمال $$'],
        [/(Kontostände nach 100 Runden: )([^€]*?) €/g, (m, a, v) => a + '\u2066' + v.replace(/ × /g, ' · ') + '\u2069 €'],
        // money: the slider values "2,00 €" and "$ €" after a formula → يورو (the other euro amounts are in the phrases: a general
        // rule would also change the euro sentences of the ar-8 phrases above before they are looked up)
        [/^(\d+(?:,\d+)?) €$/, '$1\u00a0يورو'],
        [/\$([ \u00a0])€/g, (m, s) => '$' + s + 'يورو'],
        // (end ar-11)

        // book ar-24 pruefung-ar:
        // (fairesspiel on abi-erwartungswert and blf-stochastik: every string is in the ar-11 block - nothing to add)
        // (end ar-24)
    ]
});
