/* js/buch-prs/gy5.js — Dari for the widgets of js/buch-gy5.js.
 * Loaded by the Dari editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * Write only between your book's line and its end line (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy5', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // stellenwert5: جدول قیمت مقامی with the classes (طبقه) ملیارد، ملیون‌ها، هزارها، یکها (the column letters ص د ی are a rule);
        // ▲ ▼ as به علاوه / منها (the same word "plus" is the label of linien5)
        'MRD.': 'ملیارد', 'MILLIONEN': 'ملیون‌ها', 'TAUSENDER': 'هزارها', 'EINER': 'یکها',
        'Zufallszahl': 'عدد تصادفی', 'Alles auf 0': 'همه صفر', 'plus': 'به علاوه', 'minus': 'منها',
        'Tippe auf ▲ oder ▼, um eine Ziffer zu ändern. Jede Stelle ist zehnmal so viel wert wie die Stelle rechts daneben.':
            'روی ▲ یا ▼ بزنید تا یک رقم تغییر کند. قیمت هر مرتبه ده برابر قیمت مرتبهٔ طرف راست آن است.',
        'Eine natürliche Zahl, keine Stelle nach dem Komma.': 'یک عدد طبیعی: بعد از علامهٔ اعشاری رقمی ندارد.',
        // zahlenstrahl5: تقریب به بالا / به پایین (rounding, low confidence in estelahat.md; block prs-2 decides تقریب)
        'Zehner': 'دهها', 'Hunderter': 'صدها', 'Tausender': 'هزارها', 'Zehntausender': 'ده‌هزارها',
        'Hunderttausender': 'صدهزارها', 'Millionen': 'ملیون‌ها', 'Runden auf': 'تقریب به', 'Neue Zahl': 'عدد نو',
        'Mitte': 'وسط',
        'Zieh den Punkt. Liegt er genau in der Mitte oder rechts davon, wird aufgerundet, sonst abgerundet.':
            'نقطه را بکشید. اگر پوره در وسط یا طرف راست آن باشد، به بالا تقریب می‌شود، در غیر آن به پایین.',
        // sieb5: غربال اراتوستن، خط زدن، تجزیه به اعداد اولیه (U+2066 … U+2069 keep a formula left to right in a Dari line)
        'Nächster Schritt': 'قدم بعدی', 'Von vorn': 'از سر',
        'Tippe auf eine Zahl: Du siehst alle ihre Teiler und ihre Zerlegung in Primfaktoren.':
            'روی یک عدد بزنید: همهٔ قاسم‌های آن و تجزیهٔ آن به اعداد اولیه را می‌بینید.',
        'Starte das Sieb mit „Nächster Schritt“.': 'غربال را با «قدم بعدی» شروع کنید.',
        'Die 1 ist <b>keine Primzahl</b>: Sie hat nur einen einzigen Teiler.': 'عدد 1 <b>عدد اولیه نیست</b>: فقط یک قاسم دارد.',
        'Die 2 ist die erste Primzahl. Alle ihre Vielfachen 4, 6, 8, … sind gestrichen.': 'عدد 2 اولین عدد اولیه است. همهٔ مضرب‌های آن، 4، 6، 8، …، خط زده شده‌اند.',
        'Die 3 ist die nächste Primzahl. Ihre Vielfachen 6, 9, 12, … sind gestrichen.': 'عدد 3 عدد اولیهٔ بعدی است. مضرب‌های آن، 6، 9، 12، …، خط زده شده‌اند.',
        'Die 5 ist die nächste Primzahl. Gestrichen: 10, 15, 20, …': 'عدد 5 عدد اولیهٔ بعدی است. خط زده شده: 10، 15، 20، …',
        'Die 7 ist die nächste Primzahl. Neu gestrichen: 49, 77, 91 und die anderen Vielfachen.':
            'عدد 7 عدد اولیهٔ بعدی است. تازه خط زده شده: 49، 77، 91 و مضرب‌های دیگر آن.',
        'Fertig! Die nächste Zahl wäre 11, aber 11 · 11 = 121 liegt schon über 100. Alle übrigen Zahlen sind <b>Primzahlen</b>: Es sind 25 Stück.':
            'تمام شد! عدد بعدی 11 می‌بود، اما \u206611 × 11 = 121\u2069 از 100 بزرگتر است. همهٔ عددهای باقی‌مانده <b>اعداد اولیه</b> اند: 25 عدد.',
        'Die 1 hat nur sich selbst als Teiler.': 'عدد 1 فقط یک قاسم دارد: خودش را.',
        'Zerlegung in Primfaktoren': 'تجزیه به اعداد اولیه',
        // bruch5: دایره، مستطیل، نوار؛ توسیع (صورت و مخرج را ضرب کنید)، اختصار؛ کسر واقعی / غیر واقعی، عدد مخلوط
        'Kreis': 'دایره', 'Rechteck': 'مستطیل', 'Streifen': 'نوار', 'Bild': 'شکل', 'weniger': 'کمتر', 'mehr': 'بیشتر',
        'Zähler': 'صورت', 'Nenner': 'مخرج', 'Erweitern mit 2': 'توسیع با 2', 'mit 3': 'با 3', 'Kürzen': 'اختصار',
        'Null Teile: der Bruch hat den Wert 0.': 'صفر حصه: قیمت کسر 0 است.',
        'Ein <b>echter Bruch</b>: weniger als ein Ganzes.': 'یک <b>کسر واقعی</b>: کمتر از یک واحد.',
        'Genau <b>ein Ganzes</b>.': 'پوره <b>یک واحد</b>.', 'Der Bruch lässt sich nicht weiter kürzen.': 'این کسر دیگر اختصار نمی‌شود.',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            'کسرهایی مانند 3/4 یا اعداد اعشاری مانند 0,7 بنویسید، عددهای بزرگتر از 1 هم تا 3.',
        'Zahlenstrahl mit zwei Zahlen': 'محور اعداد با دو عدد',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': 'لطفاً دو عدد بین 0 و 3 بنویسید، مثلاً 3/4 یا 0,7.',
        // einheiten5: زینهٔ واحدات (طول، کتله، وقت، مساحت، حجم); the unit words are a rule
        'Länge': 'طول', 'Masse': 'کتله', 'Zeit': 'وقت', 'Fläche': 'مساحت', 'Volumen': 'حجم', 'Größe': 'کمیت', 'Wert': 'قیمت',
        'von Einheit': 'از واحد', 'in Einheit': 'به واحد', 'in': 'به',
        'Bitte eine Zahl eingeben, zum Beispiel 3,5.': 'لطفاً یک عدد بنویسید، مثلاً 3,5.',
        'Gleiche Einheit, nichts zu tun.': 'واحد یکسان است، کاری لازم نیست.',
        'Bei Flächen ist die Umrechnungszahl immer 100.': 'در واحدات مساحت، عدد تبدیل همیشه 100 است.',
        'Bei Volumen ist die Umrechnungszahl immer 1000.': 'در واحدات حجم، عدد تبدیل همیشه 1000 است.',
        'Achtung: Bei der Zeit gibt es keine Zehnerschritte.': 'متوجه باشید: در واحدات وقت، قدم‌ها ده‌تایی نیستند.',
        // komma5: علامهٔ اعشاری جابه‌جا می‌شود
        'Neu': 'از سر',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            'در ضرب با 10 هر رقم یک مرتبه به طرف چپ می‌رود و در تقسیم بر 10 به طرف راست. به طور کوتاه می‌گویند: علامهٔ اعشاری جابه‌جا می‌شود.',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': 'ممکن نیست: رقم‌ها از جدول بیرون می‌افتند.',
        // mittel5: اوسط (حسابی) as برابر کردن ستون‌ها
        'Ausgleichen': 'برابر کردن', 'Neue Werte': 'قیمت‌های نو', 'Mittelwert': 'اوسط', 'Säulen mit dem Mittelwert': 'ستون‌ها با اوسط آن‌ها',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            'ستون‌ها را بلندتر یا کوتاه‌تر بکشید. «برابر کردن» همه را عادلانه تقسیم می‌کند: هر ستون به اندازهٔ برابر می‌گیرد.',
        'Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).': 'آنچه بالای خط بود (خاکستری، خط‌چین)، پوره جاهای خالی (زرد) را پر می‌کند.',
        // winkel5: اندازه‌گیری و تخمین زاویه، ضلع‌های زاویه، خلاف حرکت عقربه‌های ساعت; the kinds of angle are a rule
        'Messen': 'اندازه‌گیری', 'Schätzen': 'تخمین', 'Modus': 'حالت', 'Deine Schätzung': 'تخمین شما', 'Schätzung in Grad': 'تخمین به درجه',
        'Neuer Winkel': 'زاویهٔ نو', 'Ausgezeichnet': 'عالی', 'Bitte eine Zahl eingeben.': 'لطفاً یک عدد بنویسید.',
        'Zieh am Ende des zweiten Schenkels. Gemessen wird gegen den Uhrzeigersinn, vom liegenden Schenkel aus.':
            'سر ضلع دوم را بکشید. زاویه خلاف حرکت عقربه‌های ساعت، از ضلع افقی اندازه می‌شود.',
        'Wie groß ist dieser Winkel? Schätze, ohne zu messen, und tippe auf „Prüfen“.': 'این زاویه چند درجه است؟ بدون اندازه‌گیری تخمین کنید و روی «بررسی» بزنید.',
        // koord5: سیستم مختصات، نقطه‌های شبکه، خطوط موازی و عمود (every Dari sentence starts with a Dari word, so it runs right to left)
        'Geraden ein/aus': 'خطوط: نشان دادن / پنهان کردن', 'Finde den Punkt': 'نقطه را پیدا کنید',
        'Zieh die Punkte. Sie rasten auf den Gitterpunkten ein. Erst nach rechts (x), dann nach oben (y).':
            'نقطه‌ها را بکشید. آن‌ها روی نقطه‌های شبکه می‌نشینند. اول به طرف راست (x)، بعد به طرف بالا (y).',
        'Koordinatensystem mit vier Punkten': 'سیستم مختصات با چهار نقطه',
        'g ∥ h: Die Geraden sind <b>parallel</b>, sie schneiden sich nie.': 'خطوط g ∥ h <b>موازی</b> اند: هرگز یکدیگر را قطع نمی‌کنند.',
        'g ⊥ h: Die Geraden stehen <b>senkrecht</b> aufeinander.': 'خطوط g ⊥ h بالای یکدیگر <b>عمود</b> اند.',
        'g und h sind weder parallel noch senkrecht. Versuche, sie parallel oder senkrecht zu stellen.':
            'خطوط g و h نه موازی اند و نه عمود. کوشش کنید آن‌ها را موازی یا عمود قرار دهید.',
        // quader5: مکعب مستطیل، تصویر مایل، شکل باز شده، مکعب‌های واحد; Kante = ضلع, Fläche = سطح (as the Afghan grade 5 book)
        'Schrägbild': 'تصویر مایل', 'Netz': 'شکل باز شده', 'Einheitswürfel': 'مکعب‌های واحد', 'Ansicht': 'نما',
        'Länge a (cm)': 'طول a (سانتی‌متر)', 'Breite b (cm)': 'عرض b (سانتی‌متر)', 'Höhe c (cm)': 'ارتفاع c (سانتی‌متر)',
        'hinten': 'عقب', 'oben': 'بالا', 'vorn': 'پیش', 'unten': 'پایین', 'links': 'چپ', 'rechts': 'راست',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': 'سطوح مقابل هم رنگ یکسان دارند: اندازهٔ آن‌ها برابر است.',
        'Alle Kanten gleich lang: ein Würfel.': 'همهٔ ضلع‌ها هم‌اندازه اند: یک مکعب.',
        // rechteck5: مساحت A و محیط u (the letters of the German book stay), تقسیم کردن یا تکمیل کردن
        'Zusammengesetzte Figur': 'شکل مرکب', 'Figur': 'شکل', 'Zerlegen': 'تقسیم کردن', 'Ergänzen': 'تکمیل کردن', 'Weg': 'راه',
        'Zieh an der Ecke. Ein Kästchen ist 1 cm lang und 1 cm breit, also 1 cm² groß.':
            'گوشه را بکشید. هر خانه 1 سانتی‌متر طول و 1 سانتی‌متر عرض دارد، پس مساحت آن 1 سانتی‌متر مربع است.',
        'Ein Quadrat: alle vier Seiten gleich lang.': 'یک مربع: هر چهار ضلع هم‌اندازه اند.', 'Zerlegen in zwei Rechtecke:': 'تقسیم به دو مستطیل:',
        'Zum großen Rechteck ergänzen und das fehlende Stück abziehen:': 'تا مستطیل بزرگ تکمیل کنید و حصهٔ اضافی را تفریق کنید:',
        'Erstaunlich: Der Umfang ist so groß wie beim ganzen Rechteck, weil die Stufe genauso lang ist wie die fehlenden Seiten.':
            'جالب است: محیط به اندازهٔ محیط مستطیل کامل است، زیرا طول پله پوره به اندازهٔ ضلع‌های کم‌شده است.',
        // spiegel5: انعکاس، انتقال، دوران به دور نقطهٔ Z، معما؛ تصویر نقطه، تصویر شکل
        'Spiegelung': 'انعکاس', 'Verschiebung': 'انتقال', 'Drehung': 'دوران', 'Rätsel': 'معما', 'Bewegung': 'حرکت',
        'Achse senkrecht': 'محور قایم', 'waagerecht': 'افقی', 'schräg': 'مایل', 'Achse': 'محور', 'Drehwinkel': 'زاویهٔ دوران',
        'Neues Rätsel': 'معمای نو', 'Figur und Bildfigur im Koordinatensystem': 'شکل و تصویر آن در سیستم مختصات',
        'Zieh an der Spiegelachse. Jeder Bildpunkt liegt auf der Senkrechten zur Achse, gleich weit von ihr entfernt.':
            'محور انعکاس را بکشید. هر نقطهٔ تصویر روی خط عمود بر محور است و به همان فاصله از محور قرار دارد.',
        'Zieh an der Pfeilspitze: Jeder Punkt wird um denselben Pfeil verschoben.': 'نوک تیر را بکشید: هر نقطه به اندازهٔ همان تیر انتقال داده می‌شود.',
        'Stell den Drehwinkel ein. Gedreht wird gegen den Uhrzeigersinn um den Punkt Z.': 'زاویهٔ دوران را تنظیم کنید. دوران خلاف حرکت عقربه‌های ساعت به دور نقطهٔ Z است.',
        'Welche Bewegung bringt die gelbe Figur auf die grüne?': 'کدام حرکت شکل زرد را بالای شکل سبز می‌برد؟',
        'Die Bildfigur ist gleich groß, aber <b>umgeklappt</b>: Der Umlaufsinn A → B → C → D dreht sich um.':
            'تصویر شکل هم‌اندازه است، اما <b>برگشته</b>: جهت دور A → B → C → D برعکس می‌شود.',
        'Jeder Punkt bleibt gleich weit von Z entfernt. Die Figur wird nicht umgeklappt.': 'هر نقطه به همان فاصله از Z می‌ماند. شکل برنمی‌گردد.',
        'Tippe auf deine Antwort.': 'روی جواب خود بزنید.',
        'Tipp: Ist die Figur umgeklappt, ist es eine Spiegelung. Zeigen alle Seiten in dieselbe Richtung wie vorher, ist es eine Verschiebung.':
            'رهنمایی: اگر شکل برگشته باشد، انعکاس است. اگر همهٔ ضلع‌ها مانند پیش به همان جهت باشند، انتقال است.',
        // symmetrie5: کارگاه نقش‌ها (تناظر محوری و مرکزی)
        'Achse waagerecht': 'محور افقی', 'zwei Achsen': 'دو محور', 'Punkt': 'نقطه', 'Symmetrie': 'تناظر', 'Leeren': 'پاک کردن',
        'Beispiel': 'مثال', 'Muster-Werkstatt': 'کارگاه نقش‌ها',
        'Tippe auf Kästchen, um sie zu färben. Die gespiegelten Kästchen färben sich von selbst mit.':
            'روی خانه‌ها بزنید تا رنگ شوند. خانه‌های متناظر خودبه‌خود رنگ می‌شوند.',
        // zahlschrift5: علامه‌های مصری، ارقام رومی، ارقام مایا، سیستم دوتایی
        'Ägypten': 'مصر', 'Rom': 'روم', 'Maya': 'مایا', 'Zweiersystem': 'سیستم دوتایی', 'Zahlschrift': 'عددنویسی',
        'eins weniger': 'یکی کمتر', 'eins mehr': 'یکی بیشتر',
        'Jedes Zeichen wird so oft hingeschrieben, wie es gebraucht wird. Die Reihenfolge ist egal, eine Null braucht man nicht. Strich 1, Fessel 10, Seil 100, Lotus 1000.':
            'هر علامه به تعدادی که لازم است نوشته می‌شود. ترتیب مهم نیست و به صفر ضرورت نیست. خط 1، بند 10، ریسمان 100، گل نیلوفر 1000.',
        'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen: IV = 4, XC = 90, CM = 900.':
            'در ارقام رومی \u2066I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000\u2069 است. اگر علامهٔ کوچکتر در طرف چپ علامهٔ بزرگتر باشد، تفریق می‌شود: \u2066IV = 4, XC = 90, CM = 900\u2069.',
        'Die Maya zählten mit Zwanzigern. Punkt = 1, Strich = 5. Von unten nach oben ist jede Stufe zwanzigmal so viel wert. Für eine leere Stufe hatten sie ein Zeichen für die Null, die Muschel.':
            'مایاها با بیست‌ها می‌شمردند. نقطه = 1، خط = 5. از پایین به بالا قیمت هر طبقه بیست برابر می‌شود. برای یک طبقهٔ خالی، علامه‌ای برای صفر داشتند: صدف.',
        'Im Zweiersystem gibt es nur die Ziffern 0 und 1. Jede Stelle ist doppelt so viel wert wie die rechts daneben. So rechnen Computer.':
            'در سیستم دوتایی فقط رقم‌های 0 و 1 هستند. قیمت هر مرتبه دو برابر مرتبهٔ طرف راست آن است. کمپیوترها همین‌طور حساب می‌کنند.',
        // linien5: تختهٔ خط‌دار آدام ریس با سکه‌های حساب؛ گذاشتن، افزودن، دسته کردن
        'erste Zahl': 'عدد اول', 'zweite Zahl': 'عدد دوم', 'Legen': 'گذاشتن', 'Dazulegen': 'افزودن', 'Bündeln': 'دسته کردن',
        'Alles bündeln': 'همه را دسته کنید', 'Linienbrett mit Rechenpfennigen': 'تختهٔ خط‌دار با سکه‌های حساب',
        'Fertig gebündelt. Jetzt kann man das Ergebnis ablesen.': 'دسته کردن تمام شد. حالا می‌توانید جواب را بخوانید.',
        'Rot markiert: Hier muss noch gebündelt werden.': 'با سرخ نشانی شده: این‌جا هنوز باید دسته شود.',
        'Fünf Pfennige auf einer Linie werden zu einem Pfennig im Feld darüber, zwei Pfennige in einem Feld zu einem auf der nächsten Linie. So rechnete man vor 500 Jahren.':
            'پنج سکه روی یک خط به یک سکه در خانهٔ بالای آن تبدیل می‌شوند و دو سکه در یک خانه به یک سکه روی خط بعدی. 500 سال پیش این‌طور حساب می‌کردند.',
        // winkelpaare5 (mathegy5 lb3-1, mathe6 lb3-1): زاویه‌های متقابل به رأس، مجاوره، متناظر، متبادله
        'Scheitelwinkel': 'زاویه‌های متقابل به رأس', 'Nebenwinkel': 'زاویه‌های مجاوره', 'Stufenwinkel': 'زاویه‌های متناظر', 'Wechselwinkel': 'زاویه‌های متبادله',
        'Winkelpaar': 'جورهٔ زاویه‌ها', 'Anderes Paar': 'جورهٔ دیگر', 'h kippen': 'کج کردن h',
        'Zieh am Punkt auf der Geraden s, um sie zu drehen. Mit „h kippen“ sind g und h nicht mehr parallel.':
            'نقطهٔ روی خط s را بکشید تا خط بچرخد. با «کج کردن h\u200f»، خطوط g و h دیگر موازی نیستند.',
        'Zwei Geraden g und h, geschnitten von s': 'دو خط g و h که خط s آن‌ها را قطع می‌کند',
        // titelbildgy5 (start page)
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            'تصویر جلد: یک مکعب مستطیل از مکعب‌های واحد، یک دایره با سه هشتم، یک زاویه با درجه‌بندی، یک بادبادک منعکس‌شده، یک محور اعداد و رقم‌های مایا',
        // zahlschrift5, linien5: the label of the number slider
        'Zahl': 'عدد',
        // (end prs-2)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // stellenwert5 (the number in words is a rule below)
        ['Als Zehnerbruch: ', 'به شکل کسر عام: '],
        // zahlenstrahl5
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'اگر 5، 6، 7، 8 یا 9 باشد، <b>به بالا تقریب</b> می‌شود.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'اگر 0، 1، 2، 3 یا 4 باشد، <b>به پایین تقریب</b> می‌شود.'],
        // bruch5
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', 'یک <b>کسر غیر واقعی</b>: بیشتر از یک واحد'], [', als gemischte Zahl $', '، به شکل عدد مخلوط $'],
        ['Als Dezimalzahl: ', 'به شکل عدد اعشاری: '], [' · in Prozent: ', ' · به فیصد: '], ['Als Dezimalzahl ungefähr ', 'به شکل عدد اعشاری تقریباً '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '. مخرج یک جزء ضربی اولیهٔ غیر از 2 و 5 دارد، به همین دلیل عدد اعشاری ختم نمی‌شود.'],
        // bruchstrahl5
        ['$ und $', '$ و $'], ['Als Dezimalzahlen: ', 'به شکل اعداد اعشاری: '],
        ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '. هرچه طرف راست‌تر روی محور اعداد، بزرگتر.'],
        // einheiten5
        ['Treppe hinunter zur kleineren Einheit: Die Maßzahl wird größer, man <b>multipliziert</b>.',
            'از زینه پایین به طرف واحد کوچکتر: عدد اندازه بزرگتر می‌شود، پس <b>ضرب</b> می‌کنیم.'],
        ['Treppe hinauf zur größeren Einheit: Die Maßzahl wird kleiner, man <b>dividiert</b>.',
            'از زینه بالا به طرف واحد بزرگتر: عدد اندازه کوچکتر می‌شود، پس <b>تقسیم</b> می‌کنیم.'],
        // mittel5
        ['Mittelwert ', 'اوسط '],
        // winkel5
        ['Deine Schätzung: ', 'تخمین شما: '],
        // spiegel5
        ['Spiegelachse ', 'محور انعکاس: '],
        // winkelpaare5: the rule under the picture
        ['Scheitelwinkel liegen sich am selben Schnittpunkt gegenüber. Sie sind <b>immer gleich groß</b>.',
            'زاویه‌های متقابل به رأس در یک نقطهٔ تقاطع روبه‌روی یکدیگر قرار دارند. آن‌ها <b>همیشه برابر</b> اند.'],
        ['Nebenwinkel liegen am selben Schnittpunkt nebeneinander und bilden zusammen einen gestreckten Winkel: Sie ergänzen sich <b>immer zu 180°</b>.',
            'زاویه‌های مجاوره در یک نقطهٔ تقاطع پهلوی یکدیگر قرار دارند و با هم یک زاویهٔ مستقیمه می‌سازند: مجموع آن‌ها <b>همیشه 180°</b> است.'],
        ['Stufenwinkel liegen an verschiedenen Schnittpunkten auf derselben Seite von s und derselben Seite der Geraden. ',
            'زاویه‌های متناظر در دو نقطهٔ تقاطع مختلف، در یک طرف خط s و در یک طرف خطوط قرار دارند. '],
        ['Wechselwinkel liegen an verschiedenen Schnittpunkten auf verschiedenen Seiten von s und zwischen den Geraden. ',
            'زاویه‌های متبادله در دو نقطهٔ تقاطع مختلف، در دو طرف خط s و بین خطوط قرار دارند. '],
        ['An <b>parallelen</b> Geraden sind sie <b>gleich groß</b>.', 'در خطوط <b>موازی</b> آن‌ها <b>برابر</b> اند.'],
        ['Weil g und h <b>nicht parallel</b> sind, sind sie verschieden groß.', 'چون خطوط g و h <b>موازی نیستند</b>، این زاویه‌ها برابر نیستند.'],
        // (end prs-2)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // stellenwert5: the numbers in words as Afghan Dari writes them (Afghan hundreds دو صد، سه صد، پنج صد, not Iranian
        // دویست، سیصد، پانصد; ملیون، ملیارد; the parts joined with «و»): چهار ملیون و هفت صد و سی و هشت هزار و دو صد و شانزده.
        // A decimal is read «سه عدد صحیح و چهل و هفت هزارم» for 3,047 (the German digit-by-digit reading is named in lb2-2)
        ...(() => {
            const ONES = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده', 'یازده', 'دوازده', 'سیزده', 'چهارده',
                'پانزده', 'شانزده', 'هفده', 'هژده', 'نزده'];
            const TENS = ['', '', 'بیست', 'سی', 'چهل', 'پنجاه', 'شصت', 'هفتاد', 'هشتاد', 'نود'];
            const u1000 = n => {
                const h = Math.floor(n / 100), r = n % 100, w = [];
                if (h) w.push(ONES[h] + ' صد');
                if (r) w.push(r < 20 ? ONES[r] : TENS[Math.floor(r / 10)] + (r % 10 ? ' و ' + ONES[r % 10] : ''));
                return w.join(' و ');
            };
            const words = n => {
                if (!n) return 'صفر';
                const g = [0, 1, 2, 3].map(k => Math.floor(n / Math.pow(1000, k)) % 1000), p = [];
                if (g[3]) p.push(u1000(g[3]) + ' ملیارد');
                if (g[2]) p.push(u1000(g[2]) + ' ملیون');
                if (g[1]) p.push(u1000(g[1]) + ' هزار');
                if (g[0]) p.push(u1000(g[0]));
                return p.join(' و ');
            };
            const num = s => +s.replace(/[\s.\u202f\u00a0]/g, '');
            const G = '\\d[\\d\\u202f\\u00a0 ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + words(num(n))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:,\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split(','), ip = num(i), fp = +f, U = ['دهم', 'صدم', 'هزارم'][f.length - 1];
                    return a + n + b + 'خوانده می‌شود: ' + (f && fp ? (ip ? words(ip) + ' عدد صحیح و ' : '') + words(fp) + ' ' + U : words(ip));
                }],
            ];
        })(),
        // stellenwert5: the column letters ص د ی (صدها، دهها، یکها) in every class, as the Afghan place-value tables of grade 4;
        // the tables with a comma (stellenwert5 dezimal, komma5) get هزار صد ده یک | دهم صدم هزارم and a row of heads
        // جزء صحیح | جزء اعشاری - only inside these tables
        [/<table class="g5-sw">[\s\S]*?<\/table>/g, t => {
            const P = { Mrd: 'ی', HM: 'ص', ZM: 'د', M: 'ی', HT: 'ص', ZT: 'د', T: 'ی', H: 'ص', Z: 'د', E: 'ی' };
            return t.replace(/(<th[^>]*>)(Mrd|HM|ZM|M|HT|ZT|T|H|Z|E)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/<table class="g5-sw g5-sw-dez">([\s\S]*?)<\/table>/g, (m, body) => {
            const P = { ZT: 'ده‌هزار', T: 'هزار', H: 'صد', Z: 'ده', E: 'یک', z: 'دهم', h: 'صدم', t: 'هزارم' };
            const n = [0, 0];
            body = body.replace(/(<th[^>]*>)(ZT|T|H|Z|E|z|h|t)(<\/th>)/g, (x, a, k, b) => { n[/^(ZT|[THZE])$/.test(k) ? 0 : 1]++; return a + P[k] + b; });
            const g = (c, w) => c ? '<th colspan="' + c + '">' + w + '</th>' : '';
            return '<table class="g5-sw g5-sw-dez"><tr class="g5-sw-g">' + g(n[0], 'جزء صحیح') + g(n[1], 'جزء اعشاری') + '</tr>' + body + '</table>';
        }],
        [/Das sind (\d+) Stellen\./, 'این عدد $1 رقم دارد.'], [/Das ist 1 Stelle\./, 'این عدد 1 رقم دارد.'],
        // zahlenstrahl5: تقریب به دهها، صدها …
        [/Gerundet auf (Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)\. Entscheidend ist die Ziffer rechts davon: /, (m, p) => 'تقریب به ' +
            ({ 'Zehner': 'دهها', 'Hunderter': 'صدها', 'Tausender': 'هزارها', 'Zehntausender': 'ده‌هزارها',
                'Hunderttausender': 'صدهزارها', 'Millionen': 'ملیون‌ها' })[p] + '. رقم طرف راست آن تعیین‌کننده است: '],
        [/^Zahlenstrahl mit der Zahl (.+) zwischen (.+) und (.+)$/, 'محور اعداد با عدد $1 بین $2 و $3'],
        // sieb5: the divisors of the tapped number in a Dari list (Persian comma), "13 عدد اولیه است"
        [/<b>Teiler von (\d+):<\/b> (.*?) \((\d+) Stück\)/, (m, n, l, k) => '<b>قاسم‌های ' + n + ':</b> ' + l.replace(/, /g, '، ') + ' (' + k + ' قاسم)'],
        [/(\d+) ist eine Primzahl<\/span>: genau zwei Teiler, 1 und (\d+)\./, '$1 عدد اولیه است</span>: پوره دو قاسم دارد، 1 و $2.'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction, the percent sign ٪
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => 'تصویر ' + ({ 'Kreis': 'دایره', 'Streifen': 'نوار', 'Rechteck': 'مستطیل' })[f] +
            ' برای کسر ' + z + '/' + n],
        [/, genau (\d+) Ganze\./, '، پوره $1 واحد.'],
        [/Kürzen mit (\d+) ergibt (\$[^$]*\$)\./, 'با اختصار بر $1، کسر $2 به دست می‌آید.'],
        [/(in Prozent: <b>[\d,]+) %<\/b>/, '$1٪</b>'],
        // bruchstrahl5: the comparison of the numerators stays left to right (U+2066 … U+2069)
        [/^Zahl ([AB])$/, 'عدد $1'],
        [/(A ≈ [\d,]+), (B ≈ )/, '$1، $2'],
        [/Auf denselben Nenner (\d+) gebracht: /, 'هم‌مخرج کردن با مخرج $1: '],
        [/Jetzt vergleicht man nur die Zähler: (\d+) ([<>=]) (\d+)\./, 'حالا فقط صورت‌ها را مقایسه می‌کنیم: \u2066$1 $2 $3\u2069.'],
        // einheiten5 and komma5: × and ÷ for the steps (the engine does "3 · 4" only between numbers), the units spelled out in Afghan
        // Dari (notation.md) in the options, on the staircase and after the numbers of the result; the calculation left to right
        ...(() => {
            const U = { 'km': 'کیلومتر', 'm': 'متر', 'dm': 'دسی‌متر', 'cm': 'سانتی‌متر', 'mm': 'ملی‌متر', 't': 'تن', 'kg': 'کیلوگرام', 'g': 'گرام',
                'mg': 'ملی‌گرام', 'd': 'روز', 'h': 'ساعت', 'min': 'دقیقه', 's': 'ثانیه', 'km²': 'کیلومتر مربع', 'ha': 'هکتار', 'a': 'آر',
                'm²': 'متر مربع', 'dm²': 'دسی‌متر مربع', 'cm²': 'سانتی‌متر مربع', 'mm²': 'ملی‌متر مربع', 'm³': 'متر مکعب', 'dm³': 'دسی‌متر مکعب',
                'cm³': 'سانتی‌متر مکعب', 'mm³': 'ملی‌متر مکعب' };
            const K = '(' + Object.keys(U).sort((a, b) => b.length - a.length).join('|') + ')';
            const R = new RegExp('(\\d) ' + K + '(?= [=≈]|</p>)', 'g');
            return [
                [new RegExp('(<option value="\\d+">)' + K + '(</option>)', 'g'), (m, a, u, b) => a + U[u] + b],
                [/<svg[^>]*aria-label="Einheitentreppe [^"]*"[\s\S]*?<\/svg>/g, s => s
                    .replace(new RegExp('(<text class="g-pt"[^>]*>)' + K + '(</text>)', 'g'), (m, a, u, b) => {
                        // two words (کیلومتر مربع) on two lines, so the label stays inside its step
                        const w = U[u].split(' '), x = (/ x="([^"]*)"/.exec(a) || [])[1];
                        return a + (w.length > 1 && x ? w[0] + '<tspan x="' + x + '" dy="16">' + w[1] + '</tspan>' : U[u]) + b;
                    })
                    .replace(/(<text class="g-small"[^>]*>)([·:]) (\d+)/g, (m, a, o, k) => a + (o === '·' ? '× ' : '÷ ') + k)],
                [/^Einheitentreppe (Länge|Masse|Zeit|Fläche|Volumen)$/, (m, k) => 'زینهٔ واحدات ' +
                    ({ 'Länge': 'طول', 'Masse': 'کتله', 'Zeit': 'وقت', 'Fläche': 'مساحت', 'Volumen': 'حجم' })[k]],
                [/<p class="g5-big">[^<$]*<\/p>/g, s => s.replace(R, (m, d, u) => d + ' ' + U[u])],
                [/<p>Rechnung: ([^<]*)<\/p>/, (m, c) => '<p>محاسبه: \u2066' + c.replace(/ : /g, ' ÷ ').replace(/ · /g, ' × ') + '\u2069</p>'],
                [/(data-o="[md]" data-k="\d+">)([·:]) /g, (m, a, o) => a + (o === '·' ? '× ' : '÷ ')],
                [/<p>([\d\u202f,]+) : (\d+) =<\/p>/, '<p>$1 ÷ $2 =</p>'],
            ];
        })(),
        // mittel5: the sum and the division left to right inside the Dari line
        [/<p>Summe: ([^<]*)<\/p>/, '<p>حاصل جمع: \u2066$1\u2069</p>'],
        [/<p>Geteilt durch die Anzahl: ([^<]*)<\/p>/, (m, c) => '<p>تقسیم بر تعداد: \u2066' + c.replace(/ : /g, ' ÷ ') + '\u2069</p>'],
        // winkel5: the kinds of angle (حاده، قایمه، منفرجه، مستقیمه، منعکسه، کامل؛ زاویهٔ صفر), the range of α left to right,
        // the tip for big angles, the feedback on the estimate, the aria label
        ...(() => {
            const K = { 'Nullwinkel': 'زاویهٔ صفر', 'spitzer Winkel': 'زاویهٔ حاده', 'rechter Winkel': 'زاویهٔ قایمه', 'stumpfer Winkel': 'زاویهٔ منفرجه',
                'gestreckter Winkel': 'زاویهٔ مستقیمه', 'überstumpfer Winkel': 'زاویهٔ منعکسه', 'Vollwinkel': 'زاویهٔ کامل' };
            const A = '(' + Object.keys(K).join('|') + ')';
            return [
                [new RegExp('<p>Ein <b>' + A + '</b>(?:: (.*?))?\\.</p>', 'g'), (m, k, r) => '<p>یک <b>' + K[k] + '</b>' + (r ? ': \u2066' + r + '\u2069' : '') + '.</p>'],
                [new RegExp('Es ist ein ' + A + '\\.', 'g'), (m, k) => 'این یک ' + K[k] + ' است.'],
                [/Tipp zum Messen: Miss den Rest bis zum Vollwinkel, (\d+)°, und rechne 360° − (\d+)°\./,
                    'رهنمایی برای اندازه‌گیری: باقی‌مانده تا زاویهٔ کامل، $1°، را اندازه کنید و \u2066360° − $2°\u2069 را حساب کنید.'],
                [/(<span class="g-ok">[^<]*<\/span>), nur (\d+)° daneben!/, '$1، فقط $2° فرق!'],
                [/Gut, (\d+)° daneben\./, 'خوب، $1° فرق.'],
                [/(\d+)° daneben\. Vergleiche mit 90° und 180°: Wo liegt der Winkel dazwischen\?/, '$1° فرق. با 90° و 180° مقایسه کنید: زاویه بین کدام‌ها است؟'],
                [/^Winkel von (\d+) Grad$/, 'زاویهٔ $1 درجه'],
            ];
        })(),
        // koord5: the lines g and h, the goal point (left to right inside the Dari sentence)
        [/<p class="g5-dim"><span class="g-lam">g<\/span> geht durch A und B, <span class="g-cy">h<\/span> durch C und D\.<\/p>/,
            '<p class="g5-dim">خط <span class="g-lam">g</span> از A و B می‌گذرد و خط <span class="g-cy">h</span> از C و D.</p>'],
        [/Getroffen! A liegt auf (\([^)]*\))\./, 'آفرین! A روی نقطهٔ \u2066$1\u2069 است.'],
        [/<b>Aufgabe:<\/b> Zieh A auf den Punkt (\([^)]*\))\./, '<b>تمرین:</b> A را به نقطهٔ \u2066$1\u2069 بکشید.'],
        // rechteck5 and quader5 (the letters A, u, V, O of the German book stay): the lines with units left to right, the sentences in Dari
        ...(() => {
            const U = { 'mm': 'ملی‌متر', 'cm': 'سانتی‌متر', 'dm': 'دسی‌متر', 'km': 'کیلومتر', 'm': 'متر' };
            const unit = s => s.replace(/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß²³])/g, (m, d, u, p) => d + ' ' + U[u] + (p === '²' ? ' مربع' : p === '³' ? ' مکعب' : ''));
            return [
                [/^Rechteck aus (\d+) Einheitsquadraten$/, 'مستطیل از $1 مربع واحد'],
                // the side lengths in the picture of rechteck5 without the unit (the grid says 1 خانه = 1 سانتی‌متر): a Dari unit word next
                // to the left side ran out of the picture
                [/<svg[^>]*aria-label="(?:Zusammengesetzte Figur|Rechteck aus \d+ Einheitsquadraten)"[\s\S]*?<\/svg>/g, s => s.replace(/(<text[^>]*>)(\d+) cm(<\/text>)/g, '$1$2$3')],
                [/<p>Das ist 1 Reihe mit (\d+) Kästchen\.<\/p>/, '<p>این 1 قطار با $1 خانه است.</p>'],
                [/<p>Das sind (\d+) Reihen mit je (\d+) Kästchen\.<\/p>/, '<p>این $1 قطار است و در هر قطار $2 خانه.</p>'],
                [/<p>Zusammen (\d+) cm²<\/p>/, '<p>روی هم $1 سانتی‌متر مربع</p>'],
                [/<p>([①②] )?(\d+ cm · [^<]*)<\/p>/g, (m, n, c) => '<p>' + (n || '') + '\u2066' + unit(c.replace(/ · /g, ' × ')) + '\u2069</p>'],
                [/^Quader (\d+) mal (\d+) mal (\d+)$/, 'مکعب مستطیل $1 × $2 × $3'],
                [/<p>(\d+) Schicht(?:en)? mit je (\d+) [·×] (\d+) = (\d+) Würfeln\.<\/p>/, '<p>$1 طبقه، در هر طبقه \u2066$2 × $3 = $4\u2069 مکعب.</p>'],
                [/Alle 12 Kanten zusammen: 4 [·×] \(a \+ b \+ c\) = (\d+) cm/, 'همهٔ 12 ضلع با هم: \u20664 × (a + b + c) = $1\u2069 سانتی‌متر'],
                // every other length, area, volume of the widgets: "24 cm²" → "24 سانتی‌متر مربع" (never before a number: an SVG path
                // "M62 222 l16 -6" stays), and in TeX "\text{ cm}^2" → "\text{ سانتی‌متر مربع}"
                [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß0-9²³/])(?! ?-?\d)/g, (m, d, u, p) => d + ' ' + U[u] + (p === '²' ? ' مربع' : p === '³' ? ' مکعب' : '')],
                // a formula with units (rechteck5, quader5): the units leave the formula and the last one follows it in Dari -
                // "$A = a \\cdot b = 4 \\text{ cm} \\cdot 3 \\text{ cm} = 12 \\text{ cm}^2$" → "$A = a \\cdot b = 4 \\cdot 3 = 12$ سانتی‌متر مربع"
                // (Dari words inside a formula of a widget come out right to left there, js/buch-prs.css makes every span plaintext)
                [/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body) => {
                    let last = null;
                    body = body.replace(/\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + (p === '^2' ? ' مربع' : p === '^3' ? ' مکعب' : ''); return ''; });
                    return '$' + body + '$ ' + last;
                }],
            ];
        })(),
        // spiegel5: the shift (2 خانه به طرف راست و 1 خانه به طرف بالا), the slanted axis and the turn about Z (points left to right),
        // the answer of the quiz; the colour swatches of symmetrie5
        [/<p>Spiegelachse schräg durch (\([^)]*\))<\/p>/, '<p>محور انعکاس: مایل از نقطهٔ \u2066$1\u2069</p>'],
        [/Jeder Punkt wandert (\d+) nach (links|rechts) und (\d+) nach (unten|oben)\./, (m, x, h, y, v) => 'هر نقطه ' + x + ' خانه به طرف ' +
            (h === 'links' ? 'چپ' : 'راست') + ' و ' + y + ' خانه به طرف ' + (v === 'unten' ? 'پایین' : 'بالا') + ' می‌رود.'],
        [/Drehung um Z(\([^)]*\)) um (\d+)°\./, 'دوران به دور نقطهٔ \u2066Z$1\u2069 به اندازهٔ $2°.'],
        [/(Richtig|Nicht ganz\.), es ist (eine Spiegelung|eine Verschiebung|eine Drehung)\.|Es ist (eine Spiegelung|eine Verschiebung|eine Drehung)\./g,
            (m, a, x, y) => {
                const NM = { 'eine Spiegelung': 'انعکاس', 'eine Verschiebung': 'انتقال', 'eine Drehung': 'دوران' };
                return x ? 'درست است، این ' + NM[x] + ' است.' : 'این ' + NM[y] + ' است.';
            }],
        [/Nicht ganz\. (?=این )/, 'نه کاملاً. '],
        [/^Farbe (\d)$/, 'رنگ $1'],
        // zahlschrift5: the aria label; linien5: the messages of the board
        [/^Die Zahl (\d+) in (aegypten|rom|maya|binaer)$/, (m, v, k) => 'عدد ' + v + ' ' +
            ({ 'aegypten': 'با علامه‌های مصری', 'rom': 'با ارقام رومی', 'maya': 'با ارقام مایا', 'binaer': 'در سیستم دوتایی' })[k]],
        [/Fünf Pfennige auf der Linie ([\d\u202f ]+) werden zu einem im Feld ([\d\u202f ]+)\./, 'پنج سکه روی خط $1 به یک سکه در خانهٔ $2 تبدیل می‌شوند.'],
        [/Zwei Pfennige im Feld ([\d\u202f ]+) werden zu einem auf der Linie ([\d\u202f ]+)\./, 'دو سکه در خانهٔ $1 به یک سکه روی خط $2 تبدیل می‌شوند.'],
        [/<p>([\d\u202f ]+) ist gelegt\.<\/p>/, '<p>عدد $1 گذاشته شد.</p>'],
        [/<p>([\d\u202f ]+) dazugelegt\. Jetzt muss gebündelt werden\.<\/p>/, '<p>عدد $1 افزوده شد. حالا باید دسته کنید.</p>'],
        // winkelpaare5: "g und h sind (nicht) parallel."
        [/g und h sind (nicht )?parallel\./g, (m, n) => 'خطوط g و h ' + (n ? 'موازی نیستند.' : 'موازی اند.')],
        // (end prs-2)
    ]
});
