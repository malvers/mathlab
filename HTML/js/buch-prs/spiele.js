/* js/buch-prs/spiele.js — Dari for the widgets of js/buch-spiele.js.
 * Loaded by the Dari editions right after js/buch-spiele.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-3 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('spiele', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-3 mathe6-prs:
        // (end prs-3)

        // book prs-8 mathegy8-prs:
        // verteilung (Zufallsgröße = متحول تصادفی, Augenzahl = تعداد خال, Stabdiagramm = گراف میله‌ای)
        'Zufallsgröße': 'متحول تصادفی', 'Augensumme': 'مجموع خال‌ها', 'Maximum': 'اعظمی', 'Anzahl Sechsen': 'تعداد شش‌ها',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'توزیع احتمال به شکل گراف میله‌ای',
        'Die 36 Ergebnisse zweier Würfel mit dem Wert der Zufallsgröße': '36 نتیجهٔ دو دانهٔ تاس با قیمت متحول تصادفی',
        // spielstreuung (helpers of the module)
        'Münzwette': 'شرط سکه', 'Glücksrad': 'چرخ بخت', 'Los': 'تکت لاتری',
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // verteilung: the fourth random variable (as gy8)
        'Differenz': 'حاصل تفریق',
        // spielstreuung (Spiel = بازی, Runde = دور, Kontostand = موجودی حساب, Gewinn = برد, Standardabweichung = انحراف معیاری, Risiko = خطر)
        'Spiel': 'بازی', 'Noch einmal spielen': 'دوباره بازی کنید', 'Runde': 'دور', 'Kontostand in €': 'موجودی حساب به یورو',
        'Kontostände von acht Spielern über hundert Runden': 'موجودی حساب هشت بازیکن در صد دور',
        // fairesspiel (Einsatz = شرط as prs-8, Auszahlung = جایزه, Pasch = دو خال یکسان, Erwartungswert = قیمت متوقعه, low)
        'Beim Schulfest wirft man zwei Würfel. Ein <b>Pasch</b> (zwei gleiche Augenzahlen) bringt den ersten Preis, die <b>Augensumme 7</b> den zweiten, alles andere nichts. Der Einsatz ist in jedem Fall weg.':
            'در جشن مکتب دو دانهٔ تاس انداخته می‌شود. <b>دو خال یکسان</b> (عدد یکسان روی هر دو تاس) جایزهٔ اول را می‌برد، <b>مجموع خال‌های 7</b> جایزهٔ دوم را، و باقی هیچ. شرط در هر حالت از دست می‌رود.',
        'Einsatz $e$': 'شرط $e$', 'Auszahlung bei Pasch': 'جایزه برای دو خال یکسان', 'Auszahlung bei Summe 7': 'جایزه برای مجموع 7',
        'Fairen Einsatz einstellen': 'تنظیم شرط عادلانه', '1000 Spiele': '1000 بازی',
        'Pasch': 'دو خال یکسان', 'Summe 7': 'مجموع 7', 'sonst': 'باقی', 'Gewinn $x_i$ in €': 'برد $x_i$ به یورو',
        'Lass das Spiel 1000-mal laufen und vergleiche den mittleren Gewinn mit dem Erwartungswert.': 'بازی را 1000 بار اجرا کنید و برد اوسط را با قیمت متوقعه مقایسه کنید.',
        // (end prs-11)

        // book prs-24 pruefung-prs:
        // (fairesspiel on abi-erwartungswert and blf-stochastik: every string is in the prs-11 block - nothing to add)
        // (end prs-24)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-3 mathe6-prs:
        // (end prs-3)

        // book prs-8 mathegy8-prs:
        ['die Summe der beiden Augenzahlen', 'مجموع تعداد خال‌های هر دو دانه'],
        ['der Abstand der beiden Augenzahlen, die größere minus die kleinere', 'فاصلهٔ تعداد خال‌های دو دانه، بزرگتر منفی کوچکتر'],
        ['die größere der beiden Augenzahlen', 'بزرگتر از تعداد خال‌های دو دانه'], ['wie viele der beiden Würfel eine Sechs zeigen', 'چند دانه از دو دانهٔ تاس شش نشان می‌دهد'],
        ['. Tippe auf ein Feld oder einen Wert.', '. روی یک خانه یا یک قیمت بزنید.'], ['2. Würfel →', 'دانهٔ دوم →'],
        [' der 36 gleich wahrscheinlichen Ergebnisse gehören dazu. Alle Wahrscheinlichkeiten zusammen ergeben $1$.',
            ' نتیجه از 36 نتیجهٔ هم‌احتمال به آن تعلق دارند. مجموع همهٔ احتمال‌ها $1$ می‌شود.'],
        ['Einsatz 1 €. Wappen: 2 € zurück, Zahl: nichts.', 'شرط 1 یورو. شیر: 2 یورو پس می‌گیرید، خط: هیچ.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{10}$ gibt es 10 € zurück, sonst nichts.', 'شرط 1 یورو. با احتمال $\\tfrac{1}{10}$ ده یورو پس می‌گیرید، ورنه هیچ.'],
        ['Einsatz 1 €. Mit Wahrscheinlichkeit $\\tfrac{1}{100}$ gibt es 100 € zurück, sonst nichts.', 'شرط 1 یورو. با احتمال $\\tfrac{1}{100}$ صد یورو پس می‌گیرید، ورنه هیچ.'],
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // spielstreuung (the euro amounts by the rules below; these pieces are what the rules leave)
        ['Gewinn $X$ pro Spiel: $', 'برد $X$ در هر بازی: $'], ['$ € mit $', '$ یورو با احتمال $'], [' = 0$: Das Spiel ist <b>fair</b>.', ' = 0$: بازی <b>عادلانه</b> است.'],
        ['Standardabweichung $\\sigma = \\sqrt{V(X)} \\approx ', 'انحراف معیاری $\\sigma = \\sqrt{V(X)} \\approx '],
        [' · gestrichelt: $\\pm\\sigma\\sqrt{n}$, nach 100 Runden $\\pm ', ' · نقطه‌چین: $\\pm\\sigma\\sqrt{n}$، بعد از 100 دور $\\pm '],
        ['$ € · gestrichelt: $\\pm\\sigma\\sqrt{n}$, nach 100 Runden $\\pm ', '$ یورو · نقطه‌چین: $\\pm\\sigma\\sqrt{n}$، بعد از 100 دور $\\pm '],
        ['Kontostände nach 100 Runden: ', 'موجودی حساب‌ها بعد از 100 دور: '],
        ['. Gleicher Erwartungswert, aber je größer $\\sigma$, desto weiter liegen Gewinner und Verlierer auseinander: <b>$\\sigma$ misst das Risiko.</b>',
            '. قیمت متوقعه یکسان است، اما هر قدر $\\sigma$ بزرگ‌تر باشد، به همان اندازه برنده‌ها و بازنده‌ها از هم دورتر اند: <b>$\\sigma$ خطر را اندازه می‌کند.</b>'],
        [' €. Gleicher Erwartungswert, aber je größer $\\sigma$, desto weiter liegen Gewinner und Verlierer auseinander: <b>$\\sigma$ misst das Risiko.</b>',
            ' یورو. قیمت متوقعه یکسان است، اما هر قدر $\\sigma$ بزرگ‌تر باشد، به همان اندازه برنده‌ها و بازنده‌ها از هم دورتر اند: <b>$\\sigma$ خطر را اندازه می‌کند.</b>'],
        // fairesspiel
        ['Das Spiel ist <b>fair</b>.', 'بازی <b>عادلانه</b> است.'],
        ['Für die Spielerin oder den Spieler <b>ungünstig</b>: Die Klasse verdient im Mittel ', 'برای بازیکن <b>به ضرر</b> است: سود اوسط صنف در هر بازی '],
        ['Für die Spielerin oder den Spieler <b>günstig</b>: Die Klasse verliert im Mittel ', 'برای بازیکن <b>به نفع</b> است: ضرر اوسط صنف در هر بازی '],
        [' pro Spiel.', ' است.'], [' € pro Spiel.', ' یورو است.'], [' Fair wäre der Einsatz $e = \\tfrac{', ' شرط عادلانه این می‌بود: $e = \\tfrac{'],
        ['Gespielt: ', 'بازی‌شده: '], [' Spiele, mittlerer Gewinn <b>', ' بازی، برد اوسط <b>'], [' €</b> pro Spiel (Erwartungswert ', ' یورو</b> در هر بازی (قیمت متوقعه '],
        ['</b> pro Spiel (Erwartungswert ', '</b> در هر بازی (قیمت متوقعه '], [' €).', ' یورو).'],
        // (end prs-11)

        // book prs-24 pruefung-prs:
        // (fairesspiel on abi-erwartungswert and blf-stochastik: every string is in the prs-11 block - nothing to add)
        // (end prs-24)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-3 mathe6-prs:
        // (end prs-3)

        // book prs-8 mathegy8-prs:
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // fairesspiel: the outcome row of the table (Ergebnis = نتیجه here; the word Ergebnis of gy6/os5 is a computed result, جواب)
        [/<th>Ergebnis<\/th>/g, '<th>نتیجه</th>'],
        // fairesspiel: "Gespielt: 1.000 Spiele …" (thousands with U+00A0)
        [/Gespielt: ([\d.]+) Spiele, mittlerer Gewinn <b>/g, (m, n) => 'بازی‌شده: ' + n.replace(/\./g, '\u00a0') + ' بازی، برد اوسط <b>'],
        // spielstreuung: the gains with their probabilities; the balances "+12 · −5 · 0" keep the "·" between them (js/buch-prs.js
        // makes × of it before a 0) and run left to right in an isolate (a signed number in a Dari line shows its sign on the wrong side)
        [/\$ € mit \$/g, '$$ یورو با احتمال $$'],
        [/(Kontostände nach 100 Runden: )([^€]*?) €/g, (m, a, v) => a + '\u2066' + v.replace(/ × /g, ' · ') + '\u2069 €'],
        // money: the slider values "2,00 €" and "$ €" after a formula → یورو (the other euro amounts are in the phrases: a general
        // rule would also change the euro sentences of the prs-8 phrases above before they are looked up)
        [/^(\d+(?:,\d+)?) €$/, '$1\u00a0یورو'],
        [/\$([ \u00a0])€/g, (m, s) => '$' + s + 'یورو'],
        // (end prs-11)

        // book prs-24 pruefung-prs:
        // (fairesspiel on abi-erwartungswert and blf-stochastik: every string is in the prs-11 block - nothing to add)
        // (end prs-24)
    ]
});
