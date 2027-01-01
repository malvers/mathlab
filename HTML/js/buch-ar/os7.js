/* js/buch-ar/os7.js — Arabic for the widgets of js/buch-os7.js.
 * Loaded by the Arabic editions right after js/buch-os7.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/os7.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('os7', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // the helpers of the module (outside every widget; check.mjs os7/*): the materials of dichteos7 (STOFF; Dichte = الكثافة,
        // Masse = الكتلة) and the tilings of parkettos7 (PARK; Parkett = التبليط, Kachel = بلاطة, Sechseck = سداسي)
        'Holz': 'الخشب', 'Fichtenholz': 'خشب التنّوب', 'Eis': 'الجليد', 'Aluminium': 'الألومنيوم', 'Eisen': 'الحديد', 'Gold': 'الذهب',
        // w390: the short plurals of mustalahat.md (سداسيات، خماسيات, as the tilings beside them) - the long «أشكال سداسية»
        // made the table of eckenwinkel7 wider than a phone (its last column under the edge)
        'Dreiecke': 'مثلثات', 'Quadrate': 'مربعات', 'Sechsecke': 'سداسيات', 'Fünfecke': 'خماسيات',
        'Achtecke und Quadrate': 'ثمانيات ومربعات', 'Sechsecke und Dreiecke': 'سداسيات ومثلثات',
        // titelbildos7
        'Titelbild: ein Hunderterfeld mit 25 hellen Feldern, ein Parkett aus Sechsecken, ein Zahlenstrahl von minus 3 bis 3, ein Prisma und ein Kreisdiagramm':
            'صورة الغلاف: لوحة المئة فيها 25 خانة مضيئة، وتبليط من السداسيات، ومستقيم أعداد من سالب 3 إلى 3، ومنشور، وقطاعات دائرية',
        // tageszinsos7: K رأس المال، Z الفائدة، p معدل الفائدة; the days are rules below
        'Kapital $K$': 'رأس المال $K$', 'Zinssatz $p\\,\\%$': 'معدل الفائدة $p\\,\\%$', 'Tage $t$': 'الأيام $t$', 'Jahr': 'السنة',
        // dichteos7
        'Stoff': 'المادة', 'Länge $a$': 'الطول $a$', 'Breite $b$': 'العرض $b$', 'Höhe $c$': 'الارتفاع $c$',
        // quadrantos7 (Quadrant = الربع)
        'nur P': 'P فقط', 'an der x-Achse': 'في محور x', 'an der y-Achse': 'في محور y', 'am Ursprung': 'في نقطة الأصل',
        'Spiegeln': 'الانعكاس',
        // parkettos7
        'Parkett': 'التبليط',
        // (end ar-5)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // parkettos7: the angles at one vertex (PARK); the counted noun in Arabic grammar (2: dual, 3–10: plural)
        ['6 Dreiecke: $6 \\cdot 60^\\circ = 360^\\circ$', '6 مثلثات: $6 \\cdot 60^\\circ = 360^\\circ$'],
        ['4 Quadrate: $4 \\cdot 90^\\circ = 360^\\circ$', '4 مربعات: $4 \\cdot 90^\\circ = 360^\\circ$'],
        ['3 Sechsecke: $3 \\cdot 120^\\circ = 360^\\circ$', '3 سداسيات: $3 \\cdot 120^\\circ = 360^\\circ$'],
        ['3 Fünfecke: $3 \\cdot 108^\\circ = 324^\\circ$ – es bleibt eine Lücke von $36^\\circ$. 4 Fünfecke: $432^\\circ$, das ist zu viel.',
            '3 خماسيات: $3 \\cdot 108^\\circ = 324^\\circ$ – يبقى فراغ قدره $36^\\circ$. و4 خماسيات: $432^\\circ$، وهذا أكثر من اللازم.'],
        ['2 Achtecke und 1 Quadrat: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$', 'ثمانيان ومربع واحد: $2 \\cdot 135^\\circ + 90^\\circ = 360^\\circ$'],
        ['2 Sechsecke und 2 Dreiecke: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$', 'سداسيان ومثلثان: $2 \\cdot 120^\\circ + 2 \\cdot 60^\\circ = 360^\\circ$'],
        ['Parkett: Dreiecke', 'التبليط: مثلثات'], ['Parkett: Quadrate', 'التبليط: مربعات'], ['Parkett: Sechsecke', 'التبليط: سداسيات'],
        ['Parkett: Fünfecke', 'التبليط: خماسيات'], ['Parkett: Achtecke und Quadrate', 'التبليط: ثمانيات ومربعات'],
        ['Parkett: Sechsecke und Dreiecke', 'التبليط: سداسيات ومثلثات'], ['An einer Ecke: ', 'عند رأس واحد: '],
        ['Ein Parkett bedeckt die Ebene ohne Lücken und ohne Überlappung. Das geht nur, wenn die Winkel an jeder Ecke zusammen genau $360^\\circ$ ergeben. ',
            'التبليط يغطّي المستوى دون فراغات ودون تداخل. وهذا ممكن فقط إذا كان مجموع الزوايا عند كل رأس $360^\\circ$ تمامًا. '],
        ['Mit nur einer Sorte regelmäßiger Vielecke klappt das bei Dreiecken, Quadraten und Sechsecken.',
            'وبنوع واحد فقط من المضلّعات المنتظمة ينجح ذلك مع المثلثات والمربعات والسداسيات.'],
        // tageszinsos7 (the aria label with the days and "für $90$ Tage: $Z" are rules below)
        ['Jahreszinsen: $Z', 'الفائدة السنوية: $Z'],
        ['Bei Banken hat ein Zinsjahr meist 360 Tage und jeder Monat 30 Tage. Gerundet wird erst am Ende auf ganze Cent.',
            'في البنوك تُحسب سنة الفائدة غالبًا 360 يومًا وكل شهر 30 يومًا. ولا يكون التقريب إلى سنتات كاملة إلا في النهاية.'],
        // dichteos7: the density ρ (الكثافة); the units are Arabic by the rules below, so the pieces stop before them
        ['Quader aus Holz, ', 'متوازي مستطيلات من الخشب، '], ['Quader aus Eis, ', 'متوازي مستطيلات من الجليد، '],
        ['Quader aus Aluminium, ', 'متوازي مستطيلات من الألومنيوم، '], ['Quader aus Eisen, ', 'متوازي مستطيلات من الحديد، '],
        ['Quader aus Gold, ', 'متوازي مستطيلات من الذهب، '],
        ['Volumen: $V', 'الحجم: $V'], ['Masse: $m = \\varrho \\cdot V', 'الكتلة: $m = \\varrho \\cdot V'],
        ['Dichte von Fichtenholz: $\\varrho', 'كثافة خشب التنّوب: $\\varrho'], ['Dichte von Eis: $\\varrho', 'كثافة الجليد: $\\varrho'],
        ['Dichte von Aluminium: $\\varrho', 'كثافة الألومنيوم: $\\varrho'], ['Dichte von Eisen: $\\varrho', 'كثافة الحديد: $\\varrho'],
        ['Dichte von Gold: $\\varrho', 'كثافة الذهب: $\\varrho'],
        ['Die Dichte ist kleiner als die von Wasser (', 'الكثافة أصغر من كثافة الماء ('], ['): Der Körper schwimmt.', '): الجسم يطفو.'],
        ['Die Dichte ist größer als die von Wasser (', 'الكثافة أكبر من كثافة الماء ('], ['): Der Körper geht unter.', '): الجسم يغرق.'],
        // quadrantos7 ($P(3 \mid 2)$ → $P(3; 2)$ by js/buch-ar.js; the sentence starts with «النقطة» by the rule below)
        [')$ liegt ', ')$ تقع '], ['Spiegelpunkt: $P', 'النقطة المنعكسة: $P'],
        ['auf einer Achse', 'على أحد المحورين'], ['im I. Quadranten', 'في الربع الأول'], ['im II. Quadranten', 'في الربع الثاني'],
        ['im III. Quadranten', 'في الربع الثالث'], ['im IV. Quadranten', 'في الربع الرابع'],
        ['An der x-Achse ändert die y-Koordinate ihr Vorzeichen.', 'عند الانعكاس في محور x تتغيّر إشارة الإحداثي y.'],
        ['An der y-Achse ändert die x-Koordinate ihr Vorzeichen.', 'عند الانعكاس في محور y تتغيّر إشارة الإحداثي x.'],
        ['Am Ursprung ändern beide Koordinaten ihr Vorzeichen.', 'عند الانعكاس في نقطة الأصل تتغيّر إشارتا الإحداثيين كليهما.'],
        ['Ziehe P. Zuerst kommt die x-Koordinate (nach rechts oder links), dann die y-Koordinate (nach oben oder unten).',
            'اسحب النقطة P. يأتي أولًا الإحداثي x (إلى اليمين أو اليسار)، ثم الإحداثي y (إلى الأعلى أو الأسفل).'],
        ['Koordinatensystem mit vier Quadranten, Punkt P', 'المستوى الإحداثي بأرباعه الأربعة، النقطة P'],
        // escheros7
        ['Parkett aus einer verformten Quadratkachel', 'تبليط ببلاطة مربعة مشوّهة'],
        ['Ziehe den <b>roten</b> Punkt: Die linke Kante biegt sich, die rechte Kante macht genau dieselbe Form. Ziehe den <b>lila</b> Punkt: Unten und oben ändern sich gemeinsam.',
            'اسحب النقطة <b>الحمراء</b>: ينثني الضلع الأيسر، ويأخذ الضلع الأيمن الشكل نفسه تمامًا. اسحب النقطة <b>البنفسجية</b>: يتغيّر الأسفل والأعلى معًا.'],
        ['Was auf einer Seite weggenommen wird, kommt auf der gegenüberliegenden Seite dazu. Darum hat die Kachel immer denselben Flächeninhalt wie das Quadrat – und sie füllt die Ebene lückenlos.',
            'ما يُقتطع من جهة يُضاف إلى الجهة المقابلة. لذلك تبقى مساحة البلاطة دائمًا مساوية لمساحة المربع – وهي تملأ المستوى دون فراغات.'],
        ['So arbeitete M. C. Escher: Er veränderte Kanten eines Vielecks, verschob oder drehte die Änderung auf eine andere Kante und malte in die Kachel ein Tier.',
            'هكذا كان يعمل م. ك. إشر (M. C. Escher): كان يغيّر أضلاع مضلّع، ثم ينقل التغيير بالانسحاب أو بالدوران إلى ضلع آخر، ويرسم في البلاطة حيوانًا.'],
        // (end ar-5)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-5 mathe7-ar:
        // the counted noun after a number (Arabic grammar): 1 / 2 dual / 3–10 plural / 11–99 singular accusative / 100, 200 … singular
        ...(() => {
            const days = n => +n === 1 ? 'يوم واحد' : +n === 2 ? 'يومان' : n + (+n % 100 >= 3 && +n % 100 <= 10 ? ' أيام' : +n % 100 >= 11 ? ' يومًا' : ' يوم');
            return [
                // tageszinsos7: the days on the strip, the slider, in the aria label and in «لمدة 90 يومًا: Z»
                [/Zinsjahr mit 360 Tagen, davon (\d+) Tage?; Jahreszinsen und Tageszinsen als Säulen/g, (m, n) => 'سنة الفائدة 360 يومًا، منها ' + days(n) + '؛ الفائدة السنوية والفائدة اليومية على شكل أعمدة'],
                [/>(\d+) Tage?</g, (m, n) => '>' + days(n) + '<'],
                [/^(\d+) Tage?$/, (m, n) => days(n)],
                [/für \$(\d+)\$ Tage?: \$Z/g, (m, n) => 'لمدة ' + days(n) + ': $Z'],
            ];
        })(),
        // money after a formula: يورو (notation.md); a bare "72,00 €" without letters is never seen by the engine and keeps €
        [/\$ €(?=<\/p>| ·)/g, '$$ يورو'],
        // quadrantos7: the sentence starts with an Arabic word («النقطة $P(3; 2)$ تقع في الربع الأول.»)
        [/(<p style="margin:0">)(\$P\([^$]*\)\$ liegt )/g, '$1النقطة $2'],
        // dichteos7: the aria label of the cuboid; the units after the formula (the ar-1 rules of os6.js have already moved
        // "\text{ cm}^3$" behind the formula and written "\,\text{سم}^3" inside the fraction); the mass in g and kg as two
        // formulas («… = 1234,5$ غ، أي $1,2345$ كغ»): an Arabic \text{…} with digits after it turns a formula round
        [/<svg[^>]*aria-label="Quader aus [\s\S]*?<\/svg>/g, s => s.replace(/(<text[^>]*>)(\d+) cm(<\/text>)/g, '$1$2 سم$3')],
        [/(\d+) cm mal (\d+) cm mal (\d+) cm/g, '$1 سم × $2 سم × $3 سم'],
        [/\\tfrac\{\\text\{g\}\}\{\\,\\text\{سم\}\^3\}/g, '\\tfrac{\\text{غ}}{\\text{سم}^3}'],
        [/\\tfrac\{\\text\{g\}\}\{\\text\{cm\}\^3\}/g, '\\tfrac{\\text{غ}}{\\text{سم}^3}'],
        [/\\text\{ ?g\} = ([^$]*)\\text\{ ?kg\}\$/g, '$$ غ، أي $$$1$$ كغ'],
        [/\\text\{ ?cm\}\^3\$/g, '$$ سم³'], [/\\text\{ ?kg\}\$/g, '$$ كغ'], [/\\text\{ ?g\}\$/g, '$$ غ'],
        // the edge lengths on the sliders: «5 سم»
        [/^(\d+) cm$/, '$1 سم'],
        // (end ar-5)
    ]
});
