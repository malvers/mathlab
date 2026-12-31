/* js/buch-ar/stochastik.js — Arabic for the widgets of js/buch-stochastik.js.
 * Loaded by the Arabic editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-ar.js.
 *   word    a whole label → its Arabic
 *   phrase  German sentence pieces exactly as the widget source writes them → Arabic
 *   rule    word order and notation (after the point rules of js/buch-ar.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Arabic-Indic digits; never write a
 * rule that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * The blocks are those of js/buch-prs/stochastik.js (book prs-N → book ar-N): the German keys of block ar-N are the keys of
 * block prs-N there. Write only between your book's line and its end line (tools/buch-ar/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang ar
 */
window.BuchAR && BuchAR.add('stochastik', {
    word: {
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // terms (mustalahat ar-8): Zufallsversuch = تجربة عشوائية, Ereignis = حدث, Gegenereignis = الحدث المتمّم, Würfel = حجر النرد;
        // Urne = صندوق, Kugel = كرة, Zurücklegen = الإرجاع, Pfadregel = قاعدة المسار, Baumdiagramm = المخطط الشجري
        'Baumdiagramm': 'المخطط الشجري', 'Baumdiagramm: zwei Kugeln ohne Zurücklegen': 'المخطط الشجري: كرتان دون إرجاع',
        // baum
        'Rot': 'أحمر', 'Blau': 'أزرق', 'eine rote Kugel weniger': 'كرة حمراء أقل', 'eine rote Kugel mehr': 'كرة حمراء أكثر',
        'eine blaue Kugel weniger': 'كرة زرقاء أقل', 'eine blaue Kugel mehr': 'كرة زرقاء أكثر', 'Anzahl der Züge': 'عدد السحبات',
        '2 Züge': 'سحبتان', '3 Züge': '3 سحبات', 'Ziehen': 'السحب', 'ohne Zurücklegen': 'دون إرجاع', 'mit Zurücklegen': 'مع الإرجاع',
        'Urne:': 'الصندوق:', 'Ereignis wählen:': 'اختر حدثًا:', 'Ereignis': 'الحدث', 'beide Rot': 'كلتاهما حمراء', 'alle Rot': 'كلها حمراء',
        'genau einmal Rot': 'أحمر مرة واحدة بالضبط', 'mindestens einmal Rot': 'أحمر مرة واحدة على الأقل', 'keinmal Rot': 'ولا مرة أحمر',
        'beide gleich': 'كلتاهما من اللون نفسه', 'alle gleich': 'كلها من اللون نفسه', 'leeren': 'مسح', 'Baumdiagramm der Urne': 'المخطط الشجري للصندوق',
        'unmöglich': 'مستحيل',
        // simulation
        'Münze': 'قطعة نقدية', 'Zwei Würfel': 'حجرا نرد', 'Urne': 'صندوق', 'De Méré': 'دي ميري', 'Wappen': 'صورة', 'Sechs': 'ستة',
        'Augensumme 7': 'مجموع النقاط 7', 'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'كلتاهما حمراء (3 حمراء، 2 زرقاء، دون إرجاع)',
        'mindestens eine Sechs in vier Würfen': 'ستة واحدة على الأقل في أربع رميات', 'Zufallsversuch': 'التجربة العشوائية', 'Durchführen:': 'نفّذ:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'التكرار النسبي بحسب عدد المحاولات',
        'VERSUCHE n': 'المحاولات n', 'TREFFER': 'مرات وقوع الحدث', 'REL. HÄUFIGKEIT': 'التكرار النسبي', 'WAHRSCHEINLICHKEIT': 'الاحتمال',
        'Noch kein Versuch – starte mit +1 oder +10.': 'لا توجد محاولة بعد – ابدأ بـ\u2066+1\u2069 أو \u2066+10\u2069.',
        // ziegen (Tür = باب, Auto = سيارة, Ziege = عنزة)
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            'خلف أحد الأبواب سيارة، وخلف كلٍّ من البابين الآخرين عنزة. اختر بابًا.',
        'Neues Spiel': 'لعبة جديدة', '1000 Spiele vom Rechner spielen lassen': 'دع الحاسوب يلعب 1000 مرة', 'Strategie': 'الاستراتيجية',
        'Spiele': 'الألعاب', 'Autos': 'السيارات', 'Gewinnquote': 'نسبة الفوز', 'du: bleiben': 'أنت: البقاء', 'du: wechseln': 'أنت: التبديل',
        'Rechner: bleiben': 'الحاسوب: البقاء', 'Rechner: wechseln': 'الحاسوب: التبديل',
        // venn (unvereinbar = متنافيان, Vorlage = نموذج, Verknüpfung = العملية)
        'Vorlage': 'نموذج', 'gerade · Vielfaches von 3': 'زوجي · مضاعف للعدد 3', 'Primzahl · größer als 6': 'عدد أولي · أكبر من 6', 'unvereinbar': 'متنافيان',
        '$A$ bearbeiten': 'تعديل $A$', '$B$ bearbeiten': 'تعديل $B$', 'Ereignis bearbeiten': 'تعديل الحدث', 'Verknüpfung:': 'العملية:',
        'Verknüpfung': 'العملية', 'Mengendiagramm der Ereignisse A und B': 'مخطط المجموعات للحدثين A وB',
        'Die Zahlen, die in beiden Ereignissen liegen.': 'الأعداد التي تنتمي إلى الحدثين كليهما.',
        // urne
        'Kugeln $n$': 'الكرات $n$', 'Ziehungen $k$': 'السحبات $k$', 'mit Reihenfolge': 'مع الترتيب', 'ohne Reihenfolge': 'دون ترتيب', 'Reihenfolge': 'الترتيب',
        'Zurücklegen': 'الإرجاع', 'Einmal ziehen': 'اسحب مرة واحدة', 'URNE': 'الصندوق',
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    },
    phrase: [
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // baum
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'انقر على نهايات المسارات (يمين الشجرة) أو اختر حدثًا في الأعلى. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'ويحسب لك الكتاب قواعد المسار.'],
        ['1. Pfadregel', 'قاعدة المسار الأولى'], [' (multiplizieren entlang des Pfades):', ' (الضرب على طول المسار):'],
        ['2. Pfadregel', 'قاعدة المسار الثانية'], [' (Pfade addieren):', ' (جمع المسارات):'],
        // simulation
        ['Ereignis: <b>', 'الحدث: <b>'], ['Zuletzt: ', 'آخر النتائج: '],
        // ziegen
        ['Gewonnen – das Auto! ', 'ربحت – السيارة! '], ['Leider eine Ziege. ', 'للأسف عنزة. '], ['Du hast gewechselt.', 'لقد بدّلت.'],
        ['Du bist geblieben.', 'لقد بقيت على اختيارك.'],
        // venn
        ['Ein Glücksrad hat 12 gleich große Felder: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Wähle eine Vorlage oder stell $A$ und $B$ selbst zusammen: Ereignis wählen, dann Zahlen antippen.',
            'لعجلة حظ 12 خانة متساوية: $\\Omega = \\{1; 2; \\ldots; 12\\}$. اختر نموذجًا أو كوّن $A$ و$B$ بنفسك: اختر الحدث، ثم انقر على الأعداد.'],
        ['$A$ oder $B$ (oder beide)', '$A$ أو $B$ (أو كلاهما)'], ['$A$ und $B$', '$A$ و$B$'], ['weder $A$ noch $B$', 'لا $A$ ولا $B$'],
        ['nicht $A$ und nicht $B$', 'ليس $A$ وليس $B$'], ['nicht $A$ oder nicht $B$', 'ليس $A$ أو ليس $B$'], ['nicht beide', 'ليس كلاهما'], ['nicht $A$', 'ليس $A$'],
        ['Additionssatz: $', 'قاعدة الجمع: $'],
        [' · $A$ und $B$ sind <b>unvereinbar</b> ($A \\cap B = \\emptyset$), es wird nichts doppelt gezählt.', ' · $A$ و$B$ <b>متنافيان</b> ($A \\cap B = \\emptyset$)، فلا يُعَدّ شيء مرتين.'],
        ['Gegenereignis: $', 'الحدث المتمّم: $'],
        ['$: Die Ereignisse sind <b>unvereinbar</b>, sie können nicht zusammen eintreten.', '$: الحدثان <b>متنافيان</b>، لا يمكن أن يقعا معًا.'],
        ['Regel von de Morgan: $', 'قاعدة دي مورغان: $'], ['$. Wähle die andere Seite und vergleiche: Es ist dieselbe Menge.', '$. اختر الطرف الآخر وقارن: إنها المجموعة نفسها.'],
        // urne
        ['Variation mit Wiederholung', 'ترتيبة مع التكرار'], ['Variation ohne Wiederholung', 'ترتيبة دون تكرار'], ['Permutation (alle Kugeln, mit Reihenfolge)', 'تبديلة (كل الكرات، مع الترتيب)'],
        ['Kombination ohne Wiederholung', 'توفيقة دون تكرار'], ['Kombination mit Wiederholung', 'توفيقة مع التكرار'], [' · Beispiel: ', ' · مثال: '],
        ['Anzahl der Möglichkeiten: ', 'عدد الإمكانات: '], ['Gezogen: <b>', 'المسحوب: <b>'],
        ['Ergebnisse als Tupel $(\\ldots)$: Die Reihenfolge zählt.', 'النواتج على شكل أزواج مرتّبة $(\\ldots)$: الترتيب مهم.'],
        ['Ergebnisse als Mengen $\\{\\ldots\\}$: Die Reihenfolge zählt nicht.', 'النواتج على شكل مجموعات $\\{\\ldots\\}$: الترتيب غير مهم.'],
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ],
    rule: [
        // ar0: (shared words of this module, by the orchestrator)
        [/^Würfel$/, 'حجر النرد'], [/>Würfel</g, '>حجر النرد<'],
        // ar0: (shared words of this module, by the orchestrator)
        // book ar-8 mathegy8-ar:
        // ziegen: the doors with their numbers (the sentences first, then the bare "Tür 1")
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            'يعرف مقدّم البرنامج أين السيارة، فيفتح الباب $1: عنزة. هل تبقى على اختيارك أم تبدّل؟'],
        [/Bei Tür (\d) bleiben/g, 'البقاء عند الباب $1'], [/Zu Tür (\d) wechseln/g, 'التبديل إلى الباب $1'],
        [/\bTür (\d)\b/g, 'الباب $1'], [/\bTÜR (\d)\b/g, 'الباب $1'],
        // urne: the steppers' aria labels and the examples
        [/^([nk]) kleiner$/, '$1 أصغر'], [/^([nk]) größer$/, '$1 أكبر'],
        [/ein Zahlenschloss mit (\d+) Rädern zu je (\d+) Ziffern/g, 'قفل أرقام: عدد العجلات $1، وعدد الأرقام في كل عجلة $2'],
        [/(\d+) Personen stellen sich in eine Reihe/g, 'يصطفّ أشخاص عددهم $1 في صف واحد'],
        [/ein Siegerpodest: (\d+) von (\d+) Startern auf die Plätze 1 bis (\d+)/g, 'منصة التتويج: من بين متسابقين عددهم $2 يصعد $1 إلى المراكز من 1 إلى $3'],
        [/Lotto: (\d+) aus (\d+) Zahlen, die Reihenfolge der Ziehung zählt nicht/g, 'اليانصيب: $1 من $2، وترتيب السحب غير مهم'],
        [/(\d+) Kugeln Eis aus (\d+) Sorten, eine Sorte darf mehrfach vorkommen/g, 'كرات بوظة عددها $1 من أنواع عددها $2، ويجوز أن يتكرّر النوع'],
        [/(\d{1,3}(?:\.\d{3})*) Möglichkeiten sind zu viele zum Auflisten\. Genau dafür gibt es die Formel\./g,
            (m, n) => n.replace(/\./g, '\u00a0') + ' إمكانية أكثر من أن تُكتَب في قائمة. ولهذا بالضبط توجد القاعدة.'],
        // (end ar-8)

        // book ar-13 mathegy11-ar:
        // (end ar-13)

        // book ar-17 mathefos11-ar:
        // (end ar-17)

        // book ar-19 mathe12-ar:
        // (end ar-19)

        // book ar-24b pruefung-ar:
        // (end ar-24b)

        // book ar-23 mathe13lk-ar:
        // (end ar-23)
    ]
});
