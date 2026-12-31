/* js/buch-ar/vektoren.js — Arabic for the widgets of js/buch-vektoren.js.
 * Loaded by the Arabic editions right after js/buch-vektoren.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/vektoren.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('vektoren', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // skalarprodukt, kreuzprodukt (lb7-1): Skalarprodukt = الضرب القياسي (the German ∘ stays), Vektorprodukt = الضرب المتّجهي,
        // spitzer / stumpfer Winkel = زاوية حادة / منفرجة (gy5), Flächeneinheit = وحدة مساحة, Nullvektor = المتّجه الصفري
        'spitzer Winkel': 'زاوية حادة', 'orthogonal': 'متعامدان', 'stumpfer Winkel': 'زاوية منفرجة',
        'Mit dem Nullvektor gibt es keinen Winkel.': 'مع المتّجه الصفري لا توجد زاوية.',
        'zwei Vektoren': 'متّجهان', 'Dachfläche': 'مساحة السقف', 'in der x-y-Ebene': 'في المستوى x-y', 'Dreieck': 'مثلث', 'Welche Fläche?': 'أيّ مساحة؟',
        // pyramide (lb7-2): Grundfläche G, Mantel M, Oberfläche O = مساحة القاعدة، المساحة الجانبية، المساحة الكلية (§4; the German letters stay)
        'Pyramide': 'الهرم', 'Prisma (schief möglich)': 'منشور (يمكن أن يكون مائلًا)', 'Körper': 'المجسّم', 'Grundkante $a$': 'حرف القاعدة $a$', 'Höhe $h$': 'الارتفاع $h$',
        'Verschiebung der Spitze in $x$': 'إزاحة الرأس في اتجاه $x$',
        // winkel3d (lb7-2): Schnittwinkel = زاوية التقاطع, Nebenwinkel = الزاوية المكمّلة (180° − α), Projektion = الإسقاط
        'Gerade – Gerade': 'مستقيم – مستقيم', 'Gerade – Ebene': 'مستقيم – مستوى', 'Ebene – Ebene': 'مستوى – مستوى', 'spitz': 'حادة',
        'stumpfe Vektoren': 'متّجهان بزاوية منفرجة', 'senkrecht': 'متعامدان', 'schräg': 'مائل', 'Dach und Boden': 'السقف والأرضية', 'Welcher Winkel?': 'أيّ زاوية؟',
        'Der Nullvektor hat keine Richtung, er liefert keinen Winkel.': 'المتّجه الصفري ليس له اتجاه، فلا يعطي زاوية.',
        // lot3d (lb7-3, lb8-1): Lotgerade = المستقيم العمودي, Lotfußpunkt = موقع العمود, Spiegelpunkt = النقطة المنعكسة
        'Punkt über E': 'نقطة فوق E', 'Ursprung': 'نقطة الأصل', 'Punkt unter E': 'نقطة تحت E', 'Punkt in E': 'نقطة في E', 'Spiegelpunkt P′ zeigen': 'إظهار النقطة المنعكسة P′',
        'Konstante $d$ in $\\vec{n} \\circ \\vec{x} = d$': 'الثابت $d$ في $\\vec{n} \\circ \\vec{x} = d$',
        'Der Normalenvektor darf nicht der Nullvektor sein.': 'لا يجوز أن يكون المتّجه العمودي هو المتّجه الصفري.',
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // commas between two formulas of one line (also "$, also $")
        ['$, $', '$، $'], ['$, also $', '$، إذن $'],
        // skalarprodukt (lb7-1)
        [' (stumpf: das Skalarprodukt ist negativ)', ' (منفرجة: الضرب القياسي سالب)'], [' (spitz: das Skalarprodukt ist positiv)', ' (حادة: الضرب القياسي موجب)'],
        [' (parallel, gleiche Richtung)', ' (متوازيان، بالاتجاه نفسه)'],
        // kreuzprodukt (lb7-1): the area keeps the German A
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel: Das Vektorprodukt ist der Nullvektor, sie spannen keine Fläche auf.',
            'المتّجهان $\\vec{u}$ و$\\vec{v}$ متوازيان: الضرب المتّجهي هو المتّجه الصفري، ولا يحدّدان أيّ مساحة.'],
        ['Probe: $(\\vec{u} \\times \\vec{v})', 'التحقق: $(\\vec{u} \\times \\vec{v})'], ['$ und $(\\vec{u} \\times \\vec{v}) \\circ \\vec{v} = ', '$ و$(\\vec{u} \\times \\vec{v}) \\circ \\vec{v} = '],
        ['$: Das Vektorprodukt steht senkrecht auf beiden Vektoren', '$: الضرب المتّجهي عمودي على كلا المتّجهين'], [' (im Bild verkürzt gezeichnet)', ' (مرسوم في الصورة مقصّرًا)'],
        ['Dreieck: $A = \\tfrac12\\,|', 'المثلث: $A = \\tfrac12\\,|'], ['Parallelogramm: $A = |', 'متوازي الأضلاع: $A = |'], [' Flächeneinheiten', ' وحدة مساحة'],
        // pyramide (lb7-2)
        ['Grundfläche $G = ', 'مساحة القاعدة $G = '], ['$, Spitze $S(', '$، الرأس $S('], ['$, Höhe $h = ', '$، الارتفاع $h = '], ['$ (rot)', '$ (بالأحمر)'], ['Volumen $V = ', 'الحجم $V = '],
        ['$ · Mantel (4 Dreiecke, je $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx ', '$ · المساحة الجانبية (4 مثلثات، مساحة كلٍّ منها $\\tfrac12 |\\vec{a} \\times \\vec{b}|$) $\\approx '],
        ['Oberfläche $O = ', 'المساحة الكلية $O = '],
        ['$ · Verschiebst du die Spitze waagerecht, bleibt das Volumen gleich, der Mantel nicht.', '$ · إذا أزحت الرأس أفقيًا بقي الحجم كما هو، أما المساحة الجانبية فلا.'],
        ['$, Verschiebung der Deckfläche $\\vec{w} = ', '$، إزاحة القاعدة العليا $\\vec{w} = '],
        ['$ (Prinzip von Cavalieri: auch schief) · Mantel (4 Parallelogramme, je $|\\vec{a} \\times \\vec{w}|$) $\\approx ',
            '$ (مبدأ كافالييري: للمنشور المائل أيضًا) · المساحة الجانبية (4 متوازيات أضلاع، مساحة كلٍّ منها $|\\vec{a} \\times \\vec{w}|$) $\\approx '],
        // winkel3d (lb7-2)
        ['Die Richtungsvektoren sind parallel: Die Geraden sind parallel oder identisch, sie schneiden sich nicht unter einem Winkel.',
            'متّجها الاتجاه متوازيان: المستقيمان متوازيان أو منطبقان، ولا يتقاطعان بزاوية.'],
        ['Die Vektoren selbst schließen $', 'المتّجهان نفساهما يصنعان الزاوية $'],
        ['$ ein, also einen stumpfen Winkel. Die Geraden bilden den spitzen Nebenwinkel $180^\\circ - ', '$، أي زاوية منفرجة. أما المستقيمان فيصنعان الزاوية الحادة المكمّلة لها $180^\\circ - '],
        ['$; dafür steht der Betrag im Zähler.', '$؛ ولهذا توضع القيمة المطلقة في البسط.'],
        ['Das Skalarprodukt ist $0$: Die Geraden schneiden sich senkrecht.', 'الضرب القياسي يساوي $0$: المستقيمان متعامدان.'],
        ['Das Skalarprodukt ist positiv, der Winkel zwischen den Vektoren ist schon spitz.', 'الضرب القياسي موجب، والزاوية بين المتّجهين حادة أصلًا.'],
        ['Winkel zwischen $\\vec{u}$ und dem Normalenvektor: $\\cos\\alpha = ', 'الزاوية بين $\\vec{u}$ والمتّجه العمودي: $\\cos\\alpha = '],
        ['Der Winkel zur Ebene ergänzt ihn zu $90^\\circ$: $\\sin\\varphi = ', 'الزاوية مع المستوى تُتمّها إلى $90^\\circ$: $\\sin\\varphi = '],
        ['. Das Skalarprodukt ist $0$: $g$ ist parallel zu $E$ oder liegt in $E$.', '. الضرب القياسي يساوي $0$: المستقيم $g$ يوازي $E$ أو يقع في $E$.'],
        ['. $\\vec{u}$ ist ein Vielfaches von $\\vec{n}$: $g$ steht senkrecht auf $E$.', '. المتّجه $\\vec{u}$ مضاعف للمتّجه $\\vec{n}$: المستقيم $g$ عمودي على $E$.'],
        ['. Gelb gestrichelt: die Projektion von $g$ in die Ebene.', '. بالأصفر المتقطّع: إسقاط $g$ على المستوى.'],
        ['Die Normalenvektoren sind parallel: Die Ebenen sind parallel oder identisch.', 'المتّجهان العموديان متوازيان: المستويان متوازيان أو منطبقان.'],
        ['Weiß: die Schnittgerade $s$ mit dem Richtungsvektor $\\vec{n}_1 \\times \\vec{n}_2 = ', 'بالأبيض: مستقيم التقاطع $s$ بمتّجه الاتجاه $\\vec{n}_1 \\times \\vec{n}_2 = '],
        ['$. Gemessen wird der Winkel senkrecht zu ihr, zwischen den beiden farbigen Linien in den Ebenen.', '$. تُقاس الزاوية عموديًا عليه، بين الخطين الملوّنين في المستويين.'],
        // lot3d (lb7-3, lb8-1)
        ['$ · Lotgerade $l\\colon \\vec{x} = ', '$ · المستقيم العمودي $l\\colon \\vec{x} = '], ['$l$ in $E$ einsetzen: $', 'نعوّض $l$ في $E$: $'], ['$ · Lotfußpunkt $F(', '$ · موقع العمود $F('],
        ['$t = 0$: Der Punkt $P$ liegt selbst in der Ebene, sein Abstand ist $0$.', 'عند $t = 0$: النقطة $P$ نفسها تقع في المستوى، وبُعدها يساوي $0$.'],
        ['Abstand: $|\\vec{PF}| = |t| \\cdot |\\vec{n}| = ', 'البُعد: $|\\vec{PF}| = |t| \\cdot |\\vec{n}| = '], ['$ · ohne Lotfußpunkt: $\\dfrac{|', '$ · بلا موقع العمود: $\\dfrac{|'],
        ['Spiegelpunkt: $t$ verdoppeln, $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$, also $P\'(', 'النقطة المنعكسة: ضاعِف $t$، $\\vec{OP\'} = \\vec{OP} + 2t \\cdot \\vec{n}$، إذن $P\'('],
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // skalarprodukt, kreuzprodukt, lot3d, winkel3d: a line that starts with a formula gets U+200F, so it runs right to left (plaintext)
        [/(<p style="margin:0(?: 0 6px)?">)(?=\$(?:\\vec\{a\} \\circ \\vec\{b\} = |\|\\vec\{a\}\| = |\\cos ?\\varphi = |\\vec\{u\} \\times \\vec\{v\} = \\|E\\colon ))/g, '$1\u200f'],
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
