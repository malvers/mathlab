/* js/buch-prs/stochastik.js — Dari for the widgets of js/buch-stochastik.js.
 * Loaded by the Dari editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file and round (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('stochastik', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // terms as prs-5: Zufallsversuch = تجربهٔ تصادفی, Ereignis = حادثه, Gegenereignis = حادثهٔ متمم, Würfel = دانهٔ تاس;
        // Urne = ظرف, Kugel = مهره, Zurücklegen = برگرداندن, Pfadregel = قاعدهٔ مسیر, Baumdiagramm = دیاگرام درختی (prs-8)
        'Baumdiagramm': 'دیاگرام درختی', 'Baumdiagramm: zwei Kugeln ohne Zurücklegen': 'دیاگرام درختی: دو مهره بدون برگرداندن',
        // baum
        'Rot': 'سرخ', 'Blau': 'آبی', 'eine rote Kugel weniger': 'یک مهرهٔ سرخ کمتر', 'eine rote Kugel mehr': 'یک مهرهٔ سرخ بیشتر',
        'eine blaue Kugel weniger': 'یک مهرهٔ آبی کمتر', 'eine blaue Kugel mehr': 'یک مهرهٔ آبی بیشتر', 'Anzahl der Züge': 'تعداد کشیدن‌ها',
        '2 Züge': '2 بار کشیدن', '3 Züge': '3 بار کشیدن', 'Ziehen': 'کشیدن', 'ohne Zurücklegen': 'بدون برگرداندن', 'mit Zurücklegen': 'با برگرداندن',
        'Urne:': 'ظرف:', 'Ereignis wählen:': 'یک حادثه را انتخاب کنید:', 'Ereignis': 'حادثه', 'beide Rot': 'هر دو سرخ', 'alle Rot': 'همه سرخ',
        'genau einmal Rot': 'پوره یک بار سرخ', 'mindestens einmal Rot': 'دست کم یک بار سرخ', 'keinmal Rot': 'هیچ بار سرخ نه',
        'beide gleich': 'هر دو یکسان', 'alle gleich': 'همه یکسان', 'leeren': 'پاک کردن', 'Baumdiagramm der Urne': 'دیاگرام درختی ظرف',
        'unmöglich': 'ناممکن',
        // simulation
        'Münze': 'سکه', 'Zwei Würfel': 'دو دانهٔ تاس', 'Urne': 'ظرف', 'De Méré': 'دو مِره', 'Wappen': 'شیر', 'Sechs': 'شش',
        'Augensumme 7': 'مجموع خال‌ها 7', 'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'هر دو سرخ (3 سرخ، 2 آبی، بدون برگرداندن)',
        'mindestens eine Sechs in vier Würfen': 'دست کم یک شش در چهار پرتاب', 'Zufallsversuch': 'تجربهٔ تصادفی', 'Durchführen:': 'اجرا کنید:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'فریکونسی نسبی نظر به تعداد آزمایش‌ها',
        'VERSUCHE n': 'آزمایش‌ها n', 'TREFFER': 'وقوع حادثه', 'REL. HÄUFIGKEIT': 'فریکونسی نسبی', 'WAHRSCHEINLICHKEIT': 'احتمال',
        'Noch kein Versuch – starte mit +1 oder +10.': 'هنوز هیچ آزمایشی نشده است – با \u2066+1\u2069 یا \u2066+10\u2069 شروع کنید.',
        // ziegen (Tür = دروازه, Auto = موتر, Ziege = بز)
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            'پشت یک دروازه یک موتر است و پشت هر یک از دو دروازهٔ دیگر یک بز. یک دروازه را انتخاب کنید.',
        'Neues Spiel': 'بازی نو', '1000 Spiele vom Rechner spielen lassen': 'بگذارید کمپیوتر 1000 بار بازی کند', 'Strategie': 'ستراتیژی',
        'Spiele': 'بازی‌ها', 'Autos': 'موترها', 'Gewinnquote': 'فیصد برد', 'du: bleiben': 'شما: ماندن', 'du: wechseln': 'شما: عوض کردن',
        'Rechner: bleiben': 'کمپیوتر: ماندن', 'Rechner: wechseln': 'کمپیوتر: عوض کردن',
        // venn (unvereinbar = ناسازگار, Vorlage = نمونه, Verknüpfung = عملیه)
        'Vorlage': 'نمونه', 'gerade · Vielfaches von 3': 'جفت · مضرب 3', 'Primzahl · größer als 6': 'عدد اولیه · بزرگتر از 6', 'unvereinbar': 'ناسازگار',
        '$A$ bearbeiten': 'تغییر دادن $A$', '$B$ bearbeiten': 'تغییر دادن $B$', 'Ereignis bearbeiten': 'تغییر دادن حادثه', 'Verknüpfung:': 'عملیه:',
        'Verknüpfung': 'عملیه', 'Mengendiagramm der Ereignisse A und B': 'دیاگرام ست حادثه‌های A و B',
        'Die Zahlen, die in beiden Ereignissen liegen.': 'عددهایی که در هر دو حادثه قرار دارند.',
        // urne
        'Kugeln $n$': 'مهره‌ها $n$', 'Ziehungen $k$': 'کشیدن‌ها $k$', 'mit Reihenfolge': 'با ترتیب', 'ohne Reihenfolge': 'بدون ترتیب', 'Reihenfolge': 'ترتیب',
        'Zurücklegen': 'برگرداندن', 'Einmal ziehen': 'یک بار بکشید', 'URNE': 'ظرف',
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // (end prs-13)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // baum
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'روی آخر مسیرها (طرف راست درخت) کلیک کنید یا در بالا یک حادثه را انتخاب کنید. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'کتاب قاعده‌های مسیر را برای شما حساب می‌کند.'],
        ['1. Pfadregel', 'قاعدهٔ اول مسیر'], [' (multiplizieren entlang des Pfades):', ' (ضرب در امتداد مسیر):'],
        ['2. Pfadregel', 'قاعدهٔ دوم مسیر'], [' (Pfade addieren):', ' (جمع کردن مسیرها):'],
        // simulation
        ['Ereignis: <b>', 'حادثه: <b>'], ['Zuletzt: ', 'آخرین‌ها: '],
        // ziegen
        ['Gewonnen – das Auto! ', 'بردید – موتر! '], ['Leider eine Ziege. ', 'افسوس، یک بز. '], ['Du hast gewechselt.', 'شما انتخاب را عوض کردید.'],
        ['Du bist geblieben.', 'شما سر انتخاب خود ماندید.'],
        // venn
        ['Ein Glücksrad hat 12 gleich große Felder: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Wähle eine Vorlage oder stell $A$ und $B$ selbst zusammen: Ereignis wählen, dann Zahlen antippen.',
            'یک چرخ بخت 12 خانهٔ هم‌اندازه دارد: $\\Omega = \\{1; 2; \\ldots; 12\\}$. یک نمونه را انتخاب کنید یا $A$ و $B$ را خودتان بسازید: حادثه را انتخاب کنید، بعد روی عددها بزنید.'],
        ['$A$ oder $B$ (oder beide)', '$A$ یا $B$ (یا هر دو)'], ['$A$ und $B$', '$A$ و $B$'], ['weder $A$ noch $B$', 'نه $A$ و نه $B$'],
        ['nicht $A$ und nicht $B$', 'نه $A$ و نه $B$'], ['nicht $A$ oder nicht $B$', 'نه $A$ یا نه $B$'], ['nicht beide', 'نه هر دو'], ['nicht $A$', 'نه $A$'],
        ['Additionssatz: $', 'قضیهٔ جمع: $'],
        [' · $A$ und $B$ sind <b>unvereinbar</b> ($A \\cap B = \\emptyset$), es wird nichts doppelt gezählt.', ' · $A$ و $B$ <b>ناسازگار</b> اند ($A \\cap B = \\emptyset$)، هیچ چیز دو بار شمرده نمی‌شود.'],
        ['Gegenereignis: $', 'حادثهٔ متمم: $'],
        ['$: Die Ereignisse sind <b>unvereinbar</b>, sie können nicht zusammen eintreten.', '$: حادثه‌ها <b>ناسازگار</b> اند، با هم واقع شده نمی‌توانند.'],
        ['Regel von de Morgan: $', 'قاعدهٔ دمورگان: $'], ['$. Wähle die andere Seite und vergleiche: Es ist dieselbe Menge.', '$. طرف دیگر را انتخاب و مقایسه کنید: همان ست است.'],
        // urne
        ['Variation mit Wiederholung', 'ترتیب با تکرار'], ['Variation ohne Wiederholung', 'ترتیب بدون تکرار'], ['Permutation (alle Kugeln, mit Reihenfolge)', 'پرموتیشن (همهٔ مهره‌ها، با ترتیب)'],
        ['Kombination ohne Wiederholung', 'ترکیب بدون تکرار'], ['Kombination mit Wiederholung', 'ترکیب با تکرار'], [' · Beispiel: ', ' · مثال: '],
        ['Anzahl der Möglichkeiten: ', 'تعداد امکان‌ها: '], ['Gezogen: <b>', 'کشیده شد: <b>'],
        ['Ergebnisse als Tupel $(\\ldots)$: Die Reihenfolge zählt.', 'نتیجه‌ها به شکل چندتایی‌های مرتب $(\\ldots)$: ترتیب مهم است.'],
        ['Ergebnisse als Mengen $\\{\\ldots\\}$: Die Reihenfolge zählt nicht.', 'نتیجه‌ها به شکل ست‌ها $\\{\\ldots\\}$: ترتیب مهم نیست.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // (end prs-13)
    ],
    rule: [
        // prs0: "Würfel" is a die here and a cube in gy7 (no page loads both): a rule, not a second word
        [/^Würfel$/, 'دانهٔ تاس'], [/>Würfel</g, '>دانهٔ تاس<'],
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-8 mathegy8-prs:
        // ziegen: the doors with their numbers (the sentences first, then the bare "Tür 1")
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            'مجری برنامه می‌داند که موتر کجاست و دروازهٔ $1 را باز می‌کند: یک بز. آیا سر انتخاب خود می‌مانید یا آن را عوض می‌کنید؟'],
        [/Bei Tür (\d) bleiben/g, 'ماندن سر دروازهٔ $1'], [/Zu Tür (\d) wechseln/g, 'رفتن به دروازهٔ $1'],
        [/\bTür (\d)\b/g, 'دروازهٔ $1'], [/\bTÜR (\d)\b/g, 'دروازهٔ $1'],
        // urne: the steppers' aria labels and the examples
        [/^([nk]) kleiner$/, '$1 کوچکتر'], [/^([nk]) größer$/, '$1 بزرگتر'],
        [/ein Zahlenschloss mit (\d+) Rädern zu je (\d+) Ziffern/g, 'یک قفل رمزدار با $1 چرخ، هر چرخ با $2 رقم'],
        [/(\d+) Personen stellen sich in eine Reihe/g, '$1 نفر در یک قطار می‌ایستند'],
        [/ein Siegerpodest: (\d+) von (\d+) Startern auf die Plätze 1 bis (\d+)/g, 'سکوی برندگان: $1 نفر از $2 شرکت‌کننده در جاهای 1 تا $3'],
        [/Lotto: (\d+) aus (\d+) Zahlen, die Reihenfolge der Ziehung zählt nicht/g, 'لاتری: $1 عدد از $2 عدد، ترتیب کشیدن مهم نیست'],
        [/(\d+) Kugeln Eis aus (\d+) Sorten, eine Sorte darf mehrfach vorkommen/g, '$1 گلوله شیریخ از $2 نوع، یک نوع می‌تواند چند بار بیاید'],
        [/(\d{1,3}(?:\.\d{3})*) Möglichkeiten sind zu viele zum Auflisten\. Genau dafür gibt es die Formel\./g,
            (m, n) => n.replace(/\./g, '\u00a0') + ' امکان برای لست کردن زیاد است. فورمول درست برای همین است.'],
        // (end prs-8)

        // book prs-13 mathegy11-prs:
        // (end prs-13)
    ]
});
