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
        // (end prs-11)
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
        // (end prs-11)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-9 mathe9-prs:
        // (end prs-9)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    ]
});
