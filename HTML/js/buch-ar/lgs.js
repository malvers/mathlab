/* js/buch-ar/lgs.js — Arabic for the widgets of js/buch-lgs.js.
 * Loaded by the Arabic editions right after js/buch-lgs.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/lgs.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('lgs', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // geraden (LGS = نظام معادلات خطية, Lösung = حل, Gleichung = معادلة)
        'eine Lösung': 'حل واحد', 'keine Lösung': 'لا يوجد حل', 'unendlich viele': 'عدد لا نهائي', 'Zwei Geraden': 'مستقيمان',
        'Gleichung I ist fest: $x + y = 4$. Verändere Gleichung II: $a\\,x + b\\,y = c$.': 'المعادلة I ثابتة: $x + y = 4$. غيّر المعادلة II: $a\\,x + b\\,y = c$.',
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // gauss (lb2): LGS = نظام معادلات خطية (ar-8), Zeilenumformung = عملية على الصفوف, Zeile / Spalte = صف / عمود,
        // Stufenform = الشكل الدرجي, Pivot = العنصر المحوري; the rows I, II, III stay
        'Ausführen': 'تنفيذ', 'Nächster Schritt': 'الخطوة التالية', 'Neues LGS': 'نظام جديد',
        'Zeile + k · Zeile': 'صف + k × صف', 'Zeile · k': 'صف × k', 'tauschen': 'تبديل', 'Zielzeile': 'الصف الهدف', 'zweite Zeile': 'الصف الثاني', 'Faktor k': 'العامل k',
        'Ziel I': 'الهدف I', 'Ziel II': 'الهدف II', 'Ziel III': 'الهدف III', 'mit I': 'مع I', 'mit II': 'مع II', 'mit III': 'مع III',
        // (end ar-13)

        // book ar-16 mathe11-ar:
        // matrizen (BGY 11 lb4): Matrix = مصفوفة (ar-13), Element / Eintrag = عنصر, transponieren = المنقول
        'mit $r =$': 'حيث $r =$', 'Neue Matrizen': 'مصفوفات جديدة', 'Wähle eine Rechnung.': 'اختر عملية حسابية.',
        // pagerank (BGY 11 lb4): Schritt = الخطوة (as numerik.js), Webseite = صفحة ويب
        '1 Schritt': 'خطوة واحدة', '10 Schritte': '10 خطوات', 'Vier Webseiten und ihre Links': 'أربع صفحات ويب وروابطها',
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        ['Gleichung II lautet $0 = 0$, sie schränkt nichts ein.', 'المعادلة II تصبح $0 = 0$، فهي لا تقيّد شيئًا.'],
        ['Gleichung II lautet $', 'المعادلة II تصبح $'], ['$: ein Widerspruch, keine Lösung.', '$: تناقض، لا يوجد حل.'],
        ['<b>Unendlich viele Lösungen</b>: Beide Gleichungen beschreiben dieselbe Gerade.', '<b>عدد لا نهائي من الحلول</b>: المعادلتان تصفان المستقيم نفسه.'],
        ['<b>Keine Lösung</b>: Die Geraden sind parallel und verschieden.', '<b>لا يوجد حل</b>: المستقيمان متوازيان ومختلفان.'],
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // gauss (lb2)
        ['Fertig: $x = ', 'انتهى: $x = '], ['$, $y = ', '$، $y = '], ['$, $z = ', '$، $z = '],
        ['Stufenform erreicht. Jetzt kannst du von unten nach oben einsetzen oder mit „Nächster Schritt“ weiter umformen (Gauß-Jordan).',
            'تمّ الوصول إلى الشكل الدرجي. يمكنك الآن التعويض من الأسفل إلى الأعلى، أو متابعة التحويل بـ«الخطوة التالية» (غاوس–جوردان).'],
        ['Wähle eine Umformung und führe sie aus, oder lass dir mit „Nächster Schritt“ helfen.', 'اختر عملية ونفّذها، أو استعن بـ«الخطوة التالية».'],
        ['Wähle zwei verschiedene Zeilen.', 'اختر صفّين مختلفين.'], ['Gib für $k$ eine Zahl ein, z. B. -2 oder 1/3.', 'اكتب عددًا مكان $k$، مثلًا $-2$ أو $1/3$.'],
        ['Mit $0$ multiplizieren ist keine Äquivalenzumformung.', 'الضرب في $0$ ليس تحويلًا متكافئًا.'],
        ['Eine Zeile zu sich selbst zu addieren ändert die Lösungsmenge. Wähle eine andere Zeile.', 'إضافة صف إلى نفسه تغيّر مجموعة الحل. اختر صفًّا آخر.'],
        // (end ar-13)

        // book ar-16 mathe11-ar:
        // matrizen: the sentence after the result
        ['Gleiche Stellen werden addiert.', 'تُجمع العناصر التي في المواضع نفسها.'],
        ['Gleiche Stellen werden subtrahiert.', 'تُطرح العناصر التي في المواضع نفسها.'],
        ['Jeder Eintrag wird mit $r$ multipliziert.', 'يُضرب كل عنصر في $r$.'],
        ['Aus Zeilen werden Spalten: aus einer $2 \\times 3$- wird eine $3 \\times 2$-Matrix.',
            'الصفوف تصبح أعمدة: المصفوفة من الرتبة $2 \\times 3$ تصبح مصفوفة من الرتبة $3 \\times 2$.'],
        // pagerank: the sum under the vector
        ['Summe: $', 'المجموع: $'],
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // geraden: the point at the end of the sentence
        [/<b>Genau eine Lösung<\/b>: Die Geraden schneiden sich in (\$S\([^$]*\)\$)\./g, '<b>حل واحد بالضبط</b>: يتقاطع المستقيمان في $1.'],
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // gauss (lb2): "In Spalte 2 gibt es keinen Pivot mehr: …"
        [/In Spalte (\d) gibt es keinen Pivot mehr: Das LGS hat keine oder unendlich viele Lösungen\./g,
            'في العمود $1 لم يعد هناك عنصر محوري: النظام إما بلا حل وإما له عدد لا نهائي من الحلول.'],
        // (end ar-13)

        // book ar-16 mathe11-ar:
        // pagerank: "Schritt 3:" above the vector
        [/>Schritt (\d+):</g, '>الخطوة $1:<'],
        // matrizen: the result line starts with a formula - U+200F gives it the right-to-left direction (plaintext)
        [/^(?=\$(?:A [+-] B|[^$]*\\cdot A|A\^T) = )/, '\u200f'],
        // (end ar-16)

        // book ar-20 mathefos12-ar:
        // (end ar-20)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
