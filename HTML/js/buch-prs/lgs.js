/* js/buch-prs/lgs.js — Dari for the widgets of js/buch-lgs.js.
 * Loaded by the Dari editions right after js/buch-lgs.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('lgs', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // geraden (LGS = سیستم معادلات خطی, Lösung = حل, Gleichung = معادله)
        'eine Lösung': 'یک حل', 'keine Lösung': 'حل ندارد', 'unendlich viele': 'بی‌نهایت زیاد', 'Zwei Geraden': 'دو خط مستقیم',
        'Gleichung I ist fest: $x + y = 4$. Verändere Gleichung II: $a\\,x + b\\,y = c$.': 'معادلهٔ I ثابت است: $x + y = 4$. معادلهٔ II را تغییر دهید: $a\\,x + b\\,y = c$.',
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // gauss (lb2): LGS = سیستم معادلات خطی (prs-8), Zeilenumformung = عملیهٔ سطری, Zeile / Spalte = سطر / ستون,
        // Stufenform = شکل زینه‌ای, Pivot = عنصر محوری (پیوت); the rows I, II, III stay
        'Ausführen': 'اجرا', 'Nächster Schritt': 'قدم بعدی', 'Neues LGS': 'سیستم نو',
        'Zeile + k · Zeile': 'سطر + k · سطر', 'Zeile · k': 'سطر · k', 'tauschen': 'تبادله', 'Zielzeile': 'سطر هدف', 'zweite Zeile': 'سطر دوم', 'Faktor k': 'ضریب k',
        'Ziel I': 'هدف I', 'Ziel II': 'هدف II', 'Ziel III': 'هدف III', 'mit I': 'با I', 'mit II': 'با II', 'mit III': 'با III',
        // (end prs-13)

        // book prs-16 mathe11-prs:
        // matrizen (BGY 11 lb4): Matrix = ماتریس (prs-13), Element / Eintrag = عنصر, transponieren = ترانسپوز
        'mit $r =$': 'با $r =$', 'Neue Matrizen': 'ماتریس‌های نو', 'Wähle eine Rechnung.': 'یک محاسبه را انتخاب کنید.',
        // pagerank (BGY 11 lb4): Schritt = قدم (numerik.js), Webseite = صفحهٔ ویب
        '1 Schritt': '1 قدم', '10 Schritte': '10 قدم', 'Vier Webseiten und ihre Links': 'چهار صفحهٔ ویب و لینک‌های آن‌ها',
        // (end prs-16)

        // book prs-20 mathefos12-prs:
        // (end prs-20)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        ['Gleichung II lautet $0 = 0$, sie schränkt nichts ein.', 'معادلهٔ II می‌شود $0 = 0$، هیچ محدودیتی نمی‌گذارد.'],
        ['Gleichung II lautet $', 'معادلهٔ II می‌شود $'], ['$: ein Widerspruch, keine Lösung.', '$: یک تناقض، حل ندارد.'],
        ['<b>Unendlich viele Lösungen</b>: Beide Gleichungen beschreiben dieselbe Gerade.', '<b>بی‌نهایت حل</b>: هر دو معادله همان یک خط مستقیم را نشان می‌دهند.'],
        ['<b>Keine Lösung</b>: Die Geraden sind parallel und verschieden.', '<b>حل ندارد</b>: خط‌ها موازی و از هم جدا اند.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // gauss (lb2)
        ['Fertig: $x = ', 'تمام شد: $x = '], ['$, $y = ', '$، $y = '], ['$, $z = ', '$، $z = '],
        ['Stufenform erreicht. Jetzt kannst du von unten nach oben einsetzen oder mit „Nächster Schritt“ weiter umformen (Gauß-Jordan).',
            'شکل زینه‌ای به دست آمد. حالا می‌توانید از پایین به بالا قیمت‌ها را قرار دهید یا با «قدم بعدی» تبدیل را ادامه دهید (گاوس–جوردن).'],
        ['Wähle eine Umformung und führe sie aus, oder lass dir mit „Nächster Schritt“ helfen.', 'یک تبدیل را انتخاب و اجرا کنید، یا از «قدم بعدی» کمک بگیرید.'],
        ['Wähle zwei verschiedene Zeilen.', 'دو سطر مختلف را انتخاب کنید.'], ['Gib für $k$ eine Zahl ein, z. B. -2 oder 1/3.', 'برای $k$ یک عدد بنویسید، مثلاً \u2066-2\u2069 یا 1/3.'],
        ['Mit $0$ multiplizieren ist keine Äquivalenzumformung.', 'ضرب در $0$ تبدیل معادل نیست.'],
        ['Eine Zeile zu sich selbst zu addieren ändert die Lösungsmenge. Wähle eine andere Zeile.', 'جمع کردن یک سطر با خودش ست حل را تغییر می‌دهد. سطر دیگری را انتخاب کنید.'],
        // (end prs-13)

        // book prs-16 mathe11-prs:
        // matrizen: the sentence after the result
        ['Gleiche Stellen werden addiert.', 'عنصرهای هم‌جای با هم جمع می‌شوند.'],
        ['Gleiche Stellen werden subtrahiert.', 'عنصرهای هم‌جای از هم تفریق می‌شوند.'],
        ['Jeder Eintrag wird mit $r$ multipliziert.', 'هر عنصر در $r$ ضرب می‌شود.'],
        ['Aus Zeilen werden Spalten: aus einer $2 \\times 3$- wird eine $3 \\times 2$-Matrix.',
            'سطرها ستون می‌شوند: از یک ماتریس $2 \\times 3$ یک ماتریس $3 \\times 2$ ساخته می‌شود.'],
        // pagerank: the sum under the vector
        ['Summe: $', 'مجموع: $'],
        // (end prs-16)

        // book prs-20 mathefos12-prs:
        // (end prs-20)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // geraden: the verb goes behind the point
        [/<b>Genau eine Lösung<\/b>: Die Geraden schneiden sich in (\$S\([^$]*\)\$)\./g, '<b>پوره یک حل</b>: خط‌ها یک‌دیگر را در نقطهٔ $1 قطع می‌کنند.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // gauss (lb2): "In Spalte 2 gibt es keinen Pivot mehr: …"
        [/In Spalte (\d) gibt es keinen Pivot mehr: Das LGS hat keine oder unendlich viele Lösungen\./g,
            'در ستون $1 دیگر عنصر محوری نیست: سیستم یا حل ندارد یا بی‌نهایت حل دارد.'],
        // (end prs-13)

        // book prs-16 mathe11-prs:
        // pagerank: "Schritt 3:" above the vector
        [/>Schritt (\d+):</g, '>قدم $1:<'],
        // (end prs-16)

        // book prs-20 mathefos12-prs:
        // (end prs-20)

        // book prs-21 mathe13-prs:
        // (end prs-21)

        // book prs-23b mathe13lk-prs:
        // (end prs-23b)
    ]
});
