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
        // the 3D stage and the coordinate inputs (module helpers, needed by every page with a 3D widget): points with semicolons, also the
        // bars between the inputs "( 2 | -1 | 1 )"; Vektor = متّجه, räumliches Koordinatensystem = نظام الإحداثيات في الفضاء
        'Räumliches Koordinatensystem': 'نظام الإحداثيات في الفضاء', 'Ziehen zum Drehen': 'اسحب لتدوير المجسّم', 'Beispiele:': 'أمثلة:', '|': ';',
        // raum-hero, raum3d (lb3-1): Ortsvektor = متّجه الموضع, Verbindungsvektor = متّجه الوصل, Betrag = الطول, Mittelpunkt = نقطة المنتصف,
        // Nullvektor = المتّجه الصفري, Vielfaches = المضاعف, Gegenvektor = المتّجه المعاكس
        'Räumliches Koordinatensystem mit einem Punkt und seinem Ortsvektor': 'نظام الإحداثيات في الفضاء مع نقطة ومتّجه موضعها',
        'Punkte und Verbindungsvektor': 'النقاط ومتّجه الوصل', 'Summe und Differenz': 'المجموع والفرق', 'Vielfaches': 'المضاعف',
        'Was wird gezeigt?': 'ماذا يُعرض؟', 'Mittelpunkt M zeigen': 'إظهار نقطة المنتصف M', 'Summe oder Differenz': 'المجموع أو الفرق', 'Faktor $r$': 'العامل $r$',
        // viereck3d (lb3-1): the words of gy5/gy6
        'Parallelogramm': 'متوازي أضلاع', 'Rechteck': 'مستطيل', 'Raute': 'معيّن', 'Quadrat': 'مربع', 'Trapez': 'شبه منحرف',
        // gerade3d, geradenlage (lb3-2): Stützvektor = متّجه الارتكاز, Richtungsvektor = متّجه الاتجاه, Punktprobe = اختبار الانتماء,
        // Spurpunkt = نقطة الأثر (S_xy stays), identisch / parallel / schneidend / windschief = منطبقان / متوازيان / متقاطعان / متخالفان (ar-8)
        'Parameter $t$': 'الوسيط $t$',
        'identisch': 'منطبقان', 'parallel': 'متوازيان', 'schneidend': 'متقاطعان', 'windschief': 'متخالفان',
        // ebene3d (lb3-3): Ebene = مستوى, Spannvektoren = المتّجهان المولّدان, Koordinatenform = الصيغة الإحداثية, Normalenvektor = المتّجه العمودي
        'Ebene und Normalenvektor': 'المستوى والمتّجه العمودي', 'Liegt der Punkt in E?': 'هل تقع النقطة في E؟', 'Gerade schneidet Ebene': 'مستقيم يقطع مستوى',
        // (end ar-13)

        // book ar-14 mathegy12-ar:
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
        // commas between two formulas of one line
        ['$, $\\vec{', '$، $\\vec{'], ['$, $s = ', '$، $s = '],
        // raum3d (lb3-1)
        ['Ortsvektoren $\\vec{OA} = ', 'متّجها الموضع $\\vec{OA} = '], ['$ · Verbindungsvektor $\\vec{AB}', '$، متّجه الوصل $\\vec{AB}'],
        ['Länge: $|\\vec{AB}|', 'الطول: $|\\vec{AB}|'],
        ['Mittelpunkt: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$, also $', 'نقطة المنتصف: $\\vec{OM} = \\tfrac12\\,(\\vec{OA} + \\vec{OB})$، إذن $'],
        ['Subtrahieren heißt: den Gegenvektor $-\\vec{b}$ anhängen.', 'الطرح يعني: أن نُلحق المتّجه المعاكس $-\\vec{b}$.'],
        ['Addieren heißt: $\\vec{b}$ an die Spitze von $\\vec{a}$ hängen. Die Summe ist die Diagonale des Parallelogramms.',
            'الجمع يعني: أن نضع $\\vec{b}$ عند رأس $\\vec{a}$. والمجموع هو قطر متوازي الأضلاع.'],
        ['Ein negativer Faktor dreht die Richtung um.', 'العامل السالب يعكس الاتجاه.'], ['Mit $r = 0$ entsteht der Nullvektor.', 'مع $r = 0$ ينشأ المتّجه الصفري.'],
        [' Die Länge wird mit $|r| = ', ' يُضرب الطول في $|r| = '], ['$ multipliziert: $|r', '$: $|r'],
        // viereck3d (lb3-1): "$ABCD$ ist ein <b>Quadrat</b>." → "الشكل $ABCD$ <b>مربع</b>." (an Arabic word first, so that the line runs right to left)
        ['$ und $|\\vec{AD}| \\approx ', '$ و$|\\vec{AD}| \\approx '], ['$: benachbarte Seiten gleich lang', '$: الضلعان المتجاوران متساويان في الطول'],
        ['$: rechter Winkel bei $A$', '$: زاوية قائمة عند $A$'], ['$: Diagonalen senkrecht zueinander', '$: القطران متعامدان'],
        ['$: gegenüberliegende Seiten parallel und gleich lang', '$: الضلعان المتقابلان متوازيان ومتساويان في الطول'],
        ['kein ebenes Viereck: Die vier Punkte liegen nicht in einer Ebene.', 'ليس شكلًا رباعيًا مستويًا: النقاط الأربع لا تقع في مستوى واحد.'],
        ['ein <b>Quadrat</b>', '<b>مربع</b>'], ['ein <b>Rechteck</b>', '<b>مستطيل</b>'], ['eine <b>Raute</b>', '<b>معيّن</b>'],
        ['ein <b>Parallelogramm</b>', '<b>متوازي أضلاع</b>'], ['ein <b>Trapez</b> (ein Paar paralleler Seiten)', '<b>شبه منحرف</b> (فيه زوج من الأضلاع المتوازية)'],
        ['ein allgemeines Viereck', 'شكل رباعي عام'], ['$ABCD$ ist ', 'الشكل $ABCD$ '],
        // gerade3d (lb3-2)
        ['Der Richtungsvektor darf nicht der Nullvektor sein.', 'لا يجوز أن يكون متّجه الاتجاه هو المتّجه الصفري.'],
        ['Punktprobe für $Q(', 'اختبار انتماء النقطة $Q('], ['Alle Zeilen liefern $t = ', 'كل المعادلات تعطي $t = '], ['$, also <b>$Q \\in g$</b>.', '$، إذن <b>$Q \\in g$</b>.'],
        ['Die Zeilen liefern verschiedene Werte für $t$, also <b>$Q \\notin g$</b>.', 'المعادلات تعطي قيمًا مختلفة لـ $t$، إذن <b>$Q \\notin g$</b>.'],
        ['Spurpunkte: ', 'نقاط الأثر: '],
        // geradenlage (lb3-2)
        ['Richtungsvektoren dürfen nicht der Nullvektor sein.', 'لا يجوز أن تكون متّجهات الاتجاه هي المتّجه الصفري.'],
        ['Die Richtungsvektoren sind parallel ($\\vec{v} = ', 'متّجها الاتجاه متوازيان ($\\vec{v} = '],
        ['Der Stützpunkt $Q$ liegt auf $g$: <b>identisch</b>.', 'نقطة الارتكاز $Q$ تقع على $g$: <b>منطبقان</b>.'],
        ['Der Stützpunkt $Q$ liegt nicht auf $g$: <b>echt parallel</b>.', 'نقطة الارتكاز $Q$ لا تقع على $g$: <b>متوازيان غير منطبقين</b>.'],
        ['Nicht parallel. Gleichsetzen ergibt $t = ', 'غير متوازيين. المساواة تعطي $t = '],
        ['$: <b>schneidend</b> im Punkt $S(', '$: <b>متقاطعان</b> في النقطة $S('],
        ['Nicht parallel und das Gleichungssystem hat keine Lösung: <b>windschief</b>. Kürzester Abstand (rot gestrichelt) $\\approx ',
            'غير متوازيين، ونظام المعادلات بلا حل: <b>متخالفان</b>. أقصر بعد (الخط الأحمر المتقطّع) $\\approx '],
        // ebene3d (lb3-3)
        ['$\\vec{u}$ und $\\vec{v}$ sind parallel, sie spannen keine Ebene auf.', 'المتّجهان $\\vec{u}$ و$\\vec{v}$ متوازيان، فلا يولّدان مستوى.'],
        ['Normalenvektor $\\vec{n} = ', 'المتّجه العمودي $\\vec{n} = '], ['$ · Koordinatenform: $', '$، الصيغة الإحداثية: $'],
        ['Spurpunkte mit den Achsen: ', 'نقاط الأثر مع المحاور: '], ['Punktprobe: $', 'اختبار الانتماء: $'], ['$: <b>$Q$ liegt in $E$</b>.', '$: <b>$Q$ تقع في $E$</b>.'],
        ['$: <b>$Q$ liegt nicht in $E$</b>. Abstand $\\approx ', '$: <b>$Q$ لا تقع في $E$</b>. البعد $\\approx '],
        [': Die Gerade ist parallel zur Ebene ', ': المستقيم موازٍ للمستوى '], ['und liegt in ihr.', 'ويقع فيه.'], ['und schneidet sie nicht.', 'ولا يقطعه.'],
        ['Einsetzen von $g$ in $E$: $t = ', 'تعويض $g$ في $E$: $t = '], ['$, Schnittpunkt $S(', '$، نقطة التقاطع $S('], [' · Schnittwinkel: $', '، زاوية التقاطع: $'],
        // (end ar-13)

        // book ar-14 mathegy12-ar:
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
        // the coordinate inputs: aria-label "Vektor a, x-Koordinate" / "Punkt A, y-Koordinate"
        [/^(Vektor|Punkt) (\S+), ([xyz])-Koordinate$/, (m, w, n, ax) => (w === 'Vektor' ? 'المتّجه ' : 'النقطة ') + n + '، الإحداثي ' + ax],
        // the scalar product keeps the German ∘ (\circ): \cdot next to a digit is drawn as × on Arabic pages, which would read as a cross product
        // gerade3d (lb3-2): "Spurpunkte: keine" (the rules run before the phrases)
        [/Spurpunkte: keine(?![a-zäöüß])/g, 'نقاط الأثر: لا توجد'],
        // (end ar-13)

        // book ar-14 mathegy12-ar:
        // (end ar-14)

        // book ar-18 mathegy12lk-ar:
        // (end ar-18)

        // book ar-21 mathe13-ar:
        // (end ar-21)

        // book ar-23b mathe13lk-ar:
        // (end ar-23b)
    ]
});
