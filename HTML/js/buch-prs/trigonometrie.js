/* js/buch-prs/trigonometrie.js — Dari for the widgets of js/buch-trigonometrie.js.
 * Loaded by the Dari editions right after js/buch-trigonometrie.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('trigonometrie', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-9 mathe9-prs:
        // the helpers of the module (outside every widget; check.mjs trigonometrie/*): Geo (the canvas of the triangle widgets),
        // the four measurements of messkurve (MESS) and the cases of dreieckloeser (CASES; ض ضلع، ز زاویه as gy6 of prs-4)
        'Geometrische Figur': 'شکل هندسی', 'Dreieck': 'مثلث',
        'Ebbe und Flut': 'مد و جزر', 'Riesenrad': 'چرخ و فلک', 'Sonnenflecken': 'لکه‌های آفتاب', 'Jahr': 'سال', 'Jahre': 'سال‌ها',
        'Wasserstand in m': 'سطح آب به متر', 'Höhe in m': 'ارتفاع به متر', 'Spannung in mV': 'ولتاژ به ملی‌ولت', 'Fleckenzahl': 'تعداد لکه‌ها',
        'Wasserstand an einem Pegel an der Nordsee, bezogen auf das mittlere Niveau (vereinfachte Werte).':
            'سطح آب در یک ایستگاه اندازه‌گیری در بحیرهٔ شمال، نسبت به سطح اوسط (قیمت‌های ساده‌شده).',
        'Höhe einer Gondel über dem Boden: Das Rad hat 50 m Durchmesser, die Achse liegt 27 m hoch, eine Umdrehung dauert 20 Minuten.':
            'ارتفاع یک کابین از زمین: قطر چرخ 50 متر است، محور آن در ارتفاع 27 متر قرار دارد و یک دور 20 دقیقه طول می‌کشد.',
        'Ein Elektrokardiogramm zeichnet die elektrische Spannung am Herzen auf (vereinfachte Kurve). Periodisch, aber keine Sinuskurve.':
            'الکتروکاردیوگرام ولتاژ برقی قلب را ثبت می‌کند (منحنی ساده‌شده). دوره‌ای است، اما منحنی ساین نیست.',
        'Monatsmittel der Sonnenflecken als geglättetes Modell mit dem Zyklus von etwa 11 Jahren (vereinfachte Werte, nicht die Messreihe).':
            'اوسط ماهانهٔ لکه‌های آفتاب به شکل یک مدل هموار با دورهٔ تقریباً 11 ساله (قیمت‌های ساده‌شده، نه سلسلهٔ اندازه‌گیری‌ها).',
        'SSS': 'ض ض ض', 'SWS': 'ض ز ض', 'WSW': 'ز ض ز', 'SSW': 'ض ض ز',
        'drei Seiten': 'سه ضلع', 'zwei Seiten und der eingeschlossene Winkel': 'دو ضلع و زاویهٔ بین آن‌ها',
        'eine Seite und die beiden anliegenden Winkel': 'یک ضلع و دو زاویهٔ مجاور آن',
        'zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt': 'دو ضلع و زاویه‌ای که مقابل یکی از این دو ضلع است',
        'Seite $a$': 'ضلع $a$', 'Seite $b$': 'ضلع $b$', 'Seite $c$': 'ضلع $c$', 'Winkel $\\alpha$': 'زاویهٔ $\\alpha$', 'Winkel $\\beta$': 'زاویهٔ $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': 'زاویهٔ $\\alpha$ (مقابل $a$)',
        // pyramidekegel (Seitenhöhe = ارتفاع سطح جانبی (low), Seitenkante = ضلع جانبی, Mantellinie = مولد, Öffnungswinkel = زاویهٔ رأس (low))
        'Quadratische Pyramide': 'هرم مربع‌القاعده', 'Kegel': 'مخروط', 'Körper': 'جسم', 'Grundkante $a$': 'ضلع قاعده $a$', 'Höhe $h$': 'ارتفاع $h$',
        'Radius $r$': 'شعاع $r$', 'Höhe – Seitenhöhe': 'ارتفاع – ارتفاع سطح جانبی', 'Höhe – Seitenkante': 'ارتفاع – ضلع جانبی', 'Höhe – Mantellinie': 'ارتفاع – مولد',
        'Rechtwinkliges Dreieck': 'مثلث قایم‌الزاویه',
        // (end prs-9)

        // book prs-11 mathe10-prs:
        // sinussatz, kosinussatz (Sinussatz / Kosinussatz = قضیهٔ ساین / قضیهٔ کوساین, low; Umkreis = دایرهٔ محیطی as gy7, the radius stays r)
        'Höhe $h_c$': 'ارتفاع $h_c$', 'Umkreis': 'دایرهٔ محیطی', 'Hilfslinie': 'خط کمکی', 'Dreieck mit verschiebbaren Ecken': 'مثلث با رأس‌های قابل حرکت',
        'Dreieck mit Quadraten über den drei Seiten': 'مثلث با مربع‌ها روی سه ضلع آن',
        // dreieckloeser ('Gegeben' = 'معلوم' as gy6 / os9); the step tags as text and in capitals (k.toUpperCase())
        'Gegeben': 'معلوم', 'Das berechnete Dreieck': 'مثلث محاسبه‌شده',
        'Kosinussatz': 'قضیهٔ کوساین', 'Sinussatz': 'قضیهٔ ساین', 'Winkelsumme': 'مجموع زاویه‌ها',
        'KOSINUSSATZ': 'قضیهٔ کوساین', 'SINUSSATZ': 'قضیهٔ ساین', 'WINKELSUMME': 'مجموع زاویه‌ها',
        'Kein Dreieck: Jede Seite muss kürzer sein als die beiden anderen zusammen (Dreiecksungleichung).':
            'مثلث ساخته نمی‌شود: هر ضلع باید از مجموع دو ضلع دیگر کوتاه‌تر باشد (نامساوات مثلث).',
        '$\\sin\\beta > 1$ ist unmöglich: Die Seite $a$ ist zu kurz, sie erreicht die andere Schenkellinie gar nicht. <b>Kein Dreieck.</b>':
            '$\\sin\\beta > 1$ ناممکن است: ضلع $a$ زیاد کوتاه است و به ضلع دیگر زاویه اصلاً نمی‌رسد. <b>مثلث ساخته نمی‌شود.</b>',
        'Genau <b>ein</b> Dreieck: Der Winkel liegt der <b>längeren</b> (oder gleich langen) Seite gegenüber, dann ist SSW eindeutig.':
            'پوره <b>یک</b> مثلث: زاویه مقابل ضلع <b>درازتر</b> (یا هم‌طول) قرار دارد، پس ض ض ز فقط یک جواب دارد.',
        'Genau <b>ein</b> Dreieck: Hier berührt $a$ die Schenkellinie nur, das Dreieck ist rechtwinklig.':
            'پوره <b>یک</b> مثلث: این‌جا $a$ ضلع دیگر زاویه را فقط لمس می‌کند و مثلث قایم‌الزاویه است.',
        // dreiecksflaeche
        'eingeschlossener Winkel $\\gamma$': 'زاویهٔ بین دو ضلع $\\gamma$', 'Dreieck aus zwei Seiten und dem eingeschlossenen Winkel': 'مثلث از دو ضلع و زاویهٔ بین آن‌ها',
        // messkurve (Marker = نشانگر, low; Hochpunkt = نقطهٔ اعظمی as prs-8/prs-9; Mittellage = خط وسط; EKG = نوار قلب)
        'Messreihe': 'سلسلهٔ اندازه‌گیری', 'Marker auf zwei Hochpunkte': 'نشانگرها روی دو نقطهٔ اعظمی', 'Messkurve mit zwei verschiebbaren Markern': 'منحنی اندازه‌گیری با دو نشانگر قابل حرکت',
        'Mittellage': 'خط وسط', 'EKG': 'نوار قلب', 't in h': 't به ساعت', 't in min': 't به دقیقه', 't in s': 't به ثانیه',
        // book prs-11 for mathegy10-prs (prs-12): tangensfunktion (Polstelle = قطب, low), titelbildgy10
        'Einheitskreis mit Tangente an der Stelle 1': 'دایرهٔ واحد با مماس در نقطهٔ 1', 'Graph der Tangensfunktion mit Polstellen': 'گراف تابع تانجانت با قطب‌ها',
        // (end prs-11)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-9 mathe9-prs:
        // pyramidekegel: the aria label of the picture and the lines under it (G, M, O, V as the German book)
        ['Schrägbild einer quadratischen Pyramide', 'شکل فضایی یک هرم مربع‌القاعده'], ['Schrägbild eines Kegels', 'شکل فضایی یک مخروط'],
        [' mit einem rechtwinkligen Dreieck', ' با یک مثلث قایم‌الزاویه'],
        ['Seitenhöhe $h_s = \\sqrt{h^2', 'ارتفاع سطح جانبی $h_s = \\sqrt{h^2'], ['Neigungswinkel der Seitenfläche: $', 'زاویهٔ میلان سطح جانبی: $'],
        ['Seitenkante $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$ mit der Diagonale $d = a\\sqrt2 \\approx ', 'ضلع جانبی $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$ با قطر $d = a\\sqrt2 \\approx '],
        ['Neigungswinkel der Seitenkante: $', 'زاویهٔ میلان ضلع جانبی: $'], ['Volumen $V = \\tfrac13', 'حجم $V = \\tfrac13'],
        ['$ · Oberfläche $O = ', '$ · مساحت تمام سطوح $O = '], ['Mantellinie $s = \\sqrt{h^2 + r^2}', 'مولد $s = \\sqrt{h^2 + r^2}'],
        ['halber Öffnungswinkel: $', 'نصف زاویهٔ رأس: $'], ['$ · Öffnungswinkel $2\\delta', '$ · زاویهٔ رأس $2\\delta'], ['$ · Mantel $M = ', '$ · سطح جانبی $M = '],
        // (end prs-9)

        // book prs-11 mathe10-prs:
        // sinussatz
        ['Die Höhe aus zwei Richtungen: ', 'ارتفاع از دو طرف: '], ['$ und $h_c = ', '$ و $h_c = '],
        ['$. Gleichsetzen und teilen ergibt $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.', '$. با مساوی قرار دادن و تقسیم کردن به دست می‌آید: $\\tfrac{a}{\\sin\\alpha} = \\tfrac{b}{\\sin\\beta}$.'],
        ['Alle drei Quotienten sind so groß wie der <b>Durchmesser des Umkreises</b>: $2r = ', 'هر سه خارج قسمت با <b>قطر دایرهٔ محیطی</b> مساوی اند: $2r = '],
        // kosinussatz (Korrekturterm = حد اصلاحی, low)
        ['$: Der Korrekturterm ist null, es bleibt der <b>Satz des Pythagoras</b> $c^2 = a^2 + b^2$.', '$: حد اصلاحی صفر است و <b>قضیهٔ فیثاغورث</b> $c^2 = a^2 + b^2$ باقی می‌ماند.'],
        [', das Quadrat über $c$ ist <b>kleiner</b> als die beiden anderen zusammen.', '، مربع روی $c$ از مجموع دو مربع دیگر <b>کوچک‌تر</b> است.'],
        [', das Quadrat über $c$ ist <b>größer</b> als die beiden anderen zusammen.', '، مربع روی $c$ از مجموع دو مربع دیگر <b>بزرگ‌تر</b> است.'],
        [' Zieh $C$, bis der Winkel genau $90^\\circ$ hat.', ' $C$ را آن‌قدر بکشید تا زاویه پوره $90^\\circ$ شود.'],
        // dreieckloeser
        ['Gegeben: ', 'معلوم: '],
        // the four cases after "Gegeben: " (whole labels as words of prs-9 above; inside the sentence they are pieces)
        ['drei Seiten', 'سه ضلع'], ['zwei Seiten und der eingeschlossene Winkel', 'دو ضلع و زاویهٔ بین آن‌ها'],
        ['eine Seite und die beiden anliegenden Winkel', 'یک ضلع و دو زاویهٔ مجاور آن'],
        ['zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt', 'دو ضلع و زاویه‌ای که مقابل یکی از این دو ضلع است'],
        // the message that starts with <b> (a word cannot start with a tag)
        ['<b>Zwei Dreiecke</b> passen zu den Angaben: Die Seite $a$ schneidet die Schenkellinie zweimal. Das ist der mehrdeutige Fall von SSW (der gegebene Winkel liegt der <b>kürzeren</b> Seite gegenüber).',
            '<b>دو مثلث</b> با معلومات مطابقت دارند: ضلع $a$ ضلع دیگر زاویه را دو بار قطع می‌کند. این حالت دوجوابی ض ض ز است (زاویهٔ معلوم مقابل ضلع <b>کوتاه‌تر</b> قرار دارد).'],
        ['. Die Bezeichnungen sind die üblichen: $a$ liegt $A$ gegenüber, $\\alpha$ liegt bei $A$.', '. نام‌گذاری‌ها معمولی اند: $a$ مقابل $A$ قرار دارد و $\\alpha$ در رأس $A$.'],
        ['Kein Dreieck: Die beiden Winkel sind zusammen schon $', 'مثلث ساخته نمی‌شود: مجموع دو زاویه همین حالا $'], ['^\\circ$, für $\\gamma$ bleibt nichts übrig.', '^\\circ$ است و برای $\\gamma$ چیزی باقی نمی‌ماند.'],
        // dreiecksflaeche (the area A as the German book, in واحد مساحت)
        ['Höhe $h = ', 'ارتفاع $h = '], ['$ Flächeneinheiten', '$ واحد مساحت'],
        [' · Bei $90^\\circ$ ist die Fläche am größten.', ' · در $90^\\circ$ مساحت از همه بزرگ‌تر است.'], [' · Derselbe Flächeninhalt bei $', ' · همین مساحت در $'],
        ['^\\circ$, denn $\\sin(180^\\circ - \\gamma) = \\sin\\gamma$.', '^\\circ$ هم به دست می‌آید، زیرا $\\sin(180^\\circ - \\gamma) = \\sin\\gamma$.'],
        // messkurve
        ['Abstand der Marker: <b>$', 'فاصلهٔ نشانگرها: <b>$'],
        ['</b> · Liegen beide Marker auf benachbarten Hochpunkten, ist das die <b>Periode</b>.', '</b> · اگر هر دو نشانگر روی دو نقطهٔ اعظمی پهلوی هم باشند، این <b>دوره</b> است.'],
        ['Größter Wert $', 'بزرگ‌ترین قیمت $'], ['$, kleinster Wert $', '$، کوچک‌ترین قیمت $'], [' · Amplitude $', ' · امپلیتود $'],
        // book prs-11 for mathegy10-prs (prs-12): titelbildgy10 (start page), tangensfunktion
        ['Titelbild: eine Sinuswelle, eine Exponentialkurve, ein allgemeines Dreieck mit Umkreis und eine Zahlenfolge, die sich ihrem Grenzwert nähert',
            'تصویر جلد: یک موج ساین، یک منحنی نمایی، یک مثلث عمومی با دایرهٔ محیطی و یک ترادف عددی که به لیمت خود نزدیک می‌شود'],
        ['^\\circ$: Hier ist $\\cos\\alpha = 0$. Der Radius läuft parallel zur Tangente, $\\tan\\alpha$ ist <b>nicht definiert</b>. Der Graph hat eine <b>Polstelle</b>.',
            '^\\circ$: این‌جا $\\cos\\alpha = 0$ است. شعاع با مماس موازی است و $\\tan\\alpha$ <b>تعریف نشده</b> است. گراف یک <b>قطب</b> دارد.'],
        ['$ · Am Kreis: die Länge des Abschnitts auf der Tangente bei $x = 1$', '$ · روی دایره: طول قطعه روی مماس در $x = 1$'], [' (nach unten, also negativ)', ' (به طرف پایین، پس منفی)'],
        // (end prs-11)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-9 mathe9-prs:
        // (end prs-9)

        // book prs-11 mathe10-prs:
        // dreieckloeser: no Dari inside the TeX of a step ("\text{ zu groß, }" → the words after the formula)
        [/: \\text\{ zu groß, \} (\\alpha \+ \\beta_2 \\geq 180\^\\circ)(\$?)/g, (m, f, d) => '$ زیاد بزرگ است، زیرا $' + f + d],
        // messkurve: the unit after the distance of the markers (h, min, s, Jahre) and after the amplitude (m, mV)
        [/\$ (h|min|s|Jahre)<\/b>/g, (m, u) => '$ ' + ({ h: 'ساعت', min: 'دقیقه', s: 'ثانیه', Jahre: 'سال' })[u] + '</b>'],
        [/\$ (m|mV)<\/p>/g, (m, u) => '$ ' + ({ m: 'متر', mV: 'ملی‌ولت' })[u] + '</p>'],
        // dreieck-hero (motif vermessung): the canvas label "50 m"
        [/^(\d+) m$/, '$1\u00a0متر'],
        // (end prs-11)

        // book prs-24b pruefung-prs:
        // (end prs-24b)
    ]
});
