/* js/buch-ar/trigonometrie.js — Arabic for the widgets of js/buch-trigonometrie.js.
 * Loaded by the Arabic editions right after js/buch-trigonometrie.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/trigonometrie.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('trigonometrie', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // the helpers of the module (outside every widget; check.mjs trigonometrie/*): Geo (the canvas of the triangle widgets),
        // the four measurements of messkurve (MESS) and the cases of dreieckloeser (CASES; ض ضلع، ز زاوية as mustalahat.md ar-3)
        'Geometrische Figur': 'شكل هندسي', 'Dreieck': 'مثلث',
        'Ebbe und Flut': 'المدّ والجزر', 'Riesenrad': 'دولاب الهواء', 'Sonnenflecken': 'البقع الشمسية', 'Jahr': 'السنة', 'Jahre': 'السنوات',
        'Wasserstand in m': 'مستوى الماء بالمتر', 'Höhe in m': 'الارتفاع بالمتر', 'Spannung in mV': 'الجهد بالملّي فولت', 'Fleckenzahl': 'عدد البقع',
        'Wasserstand an einem Pegel an der Nordsee, bezogen auf das mittlere Niveau (vereinfachte Werte).':
            'مستوى الماء عند مقياس على بحر الشمال، بالنسبة إلى المستوى المتوسط (قيم مبسّطة).',
        'Höhe einer Gondel über dem Boden: Das Rad hat 50 m Durchmesser, die Achse liegt 27 m hoch, eine Umdrehung dauert 20 Minuten.':
            'ارتفاع مقصورة فوق الأرض: قطر الدولاب 50 م، ومحوره على ارتفاع 27 م، والدورة الواحدة تستغرق 20 دقيقة.',
        'Ein Elektrokardiogramm zeichnet die elektrische Spannung am Herzen auf (vereinfachte Kurve). Periodisch, aber keine Sinuskurve.':
            'يسجّل تخطيط القلب الكهربائي الجهد الكهربائي في القلب (منحنى مبسّط). إنه دوري، لكنه ليس منحنى جيبيًا.',
        'Monatsmittel der Sonnenflecken als geglättetes Modell mit dem Zyklus von etwa 11 Jahren (vereinfachte Werte, nicht die Messreihe).':
            'المتوسط الشهري للبقع الشمسية في نموذج مُنعَّم بدورة مدتها نحو 11 سنة (قيم مبسّطة، وليست سلسلة القياسات).',
        'SSS': 'ض ض ض', 'SWS': 'ض ز ض', 'WSW': 'ز ض ز', 'SSW': 'ض ض ز',
        'drei Seiten': 'ثلاثة أضلاع', 'zwei Seiten und der eingeschlossene Winkel': 'ضلعان والزاوية المحصورة بينهما',
        'eine Seite und die beiden anliegenden Winkel': 'ضلع والزاويتان المجاورتان له',
        'zwei Seiten und ein Winkel, der einer der Seiten gegenüberliegt': 'ضلعان وزاوية تقابل أحدهما',
        'Seite $a$': 'الضلع $a$', 'Seite $b$': 'الضلع $b$', 'Seite $c$': 'الضلع $c$', 'Winkel $\\alpha$': 'الزاوية $\\alpha$', 'Winkel $\\beta$': 'الزاوية $\\beta$',
        'Winkel $\\alpha$ (gegenüber von $a$)': 'الزاوية $\\alpha$ (المقابلة للضلع $a$)',
        // pyramidekegel (Seitenhöhe = الارتفاع الجانبي, Seitenkante = الحرف الجانبي, Mantellinie = الراسم, Öffnungswinkel = زاوية الرأس)
        'Quadratische Pyramide': 'هرم مربع القاعدة', 'Kegel': 'المخروط', 'Körper': 'المجسّم', 'Grundkante $a$': 'حرف القاعدة $a$', 'Höhe $h$': 'الارتفاع $h$',
        'Radius $r$': 'نصف القطر $r$', 'Höhe – Seitenhöhe': 'الارتفاع – الارتفاع الجانبي', 'Höhe – Seitenkante': 'الارتفاع – الحرف الجانبي', 'Höhe – Mantellinie': 'الارتفاع – الراسم',
        'Rechtwinkliges Dreieck': 'مثلث قائم الزاوية',
        // (end ar-9)

        // book ar-11 mathe10-ar:
        // (end ar-11)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // pyramidekegel: the aria label of the picture and the lines under it (G, M, O, V as the German book)
        ['Schrägbild einer quadratischen Pyramide', 'رسم منظوري لهرم مربع القاعدة'], ['Schrägbild eines Kegels', 'رسم منظوري لمخروط'],
        [' mit einem rechtwinkligen Dreieck', ' مع مثلث قائم الزاوية'],
        ['Seitenhöhe $h_s = \\sqrt{h^2', 'الارتفاع الجانبي $h_s = \\sqrt{h^2'], ['Neigungswinkel der Seitenfläche: $', 'زاوية ميل الوجه الجانبي: $'],
        ['Seitenkante $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$ mit der Diagonale $d = a\\sqrt2 \\approx ', 'الحرف الجانبي $s = \\sqrt{h^2 + \\left(\\tfrac{d}{2}\\right)^2}$ حيث القطر $d = a\\sqrt2 \\approx '],
        ['Neigungswinkel der Seitenkante: $', 'زاوية ميل الحرف الجانبي: $'], ['Volumen $V = \\tfrac13', 'الحجم $V = \\tfrac13'],
        ['$ · Oberfläche $O = ', '$ · المساحة الكلية $O = '], ['Mantellinie $s = \\sqrt{h^2 + r^2}', 'الراسم $s = \\sqrt{h^2 + r^2}'],
        ['halber Öffnungswinkel: $', 'نصف زاوية الرأس: $'], ['$ · Öffnungswinkel $2\\delta', '$ · زاوية الرأس $2\\delta'], ['$ · Mantel $M = ', '$ · المساحة الجانبية $M = '],
        // (end ar-9)

        // book ar-11 mathe10-ar:
        // (end ar-11)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-9 mathe9-ar:
        // (end ar-9)

        // book ar-11 mathe10-ar:
        // (end ar-11)

        // book ar-24b pruefung-ar:
        // (end ar-24b)
    ]
});
