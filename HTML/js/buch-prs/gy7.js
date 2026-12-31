/* js/buch-prs/gy7.js — Dari for the widgets of js/buch-gy7.js.
 * Loaded by the Dari editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-6 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy7', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // the GY 7 pages load gy7 without gy5/gy6, so the shared words used here are repeated with the same Dari (prs-2, prs-4)
        'Von vorn': 'از سر', 'Nächster Schritt': 'قدم بعدی', 'Alle Schritte': 'همهٔ قدم‌ها', 'Schrägbild': 'تصویر مایل', 'Netz': 'شکل باز شده',
        // the solids of BODY and the 3D stage Stage7 (helpers of the module): مکعب، مکعب مستطیل، منشور، هرم؛ the regular solids with سطح (TG5: face)
        'Würfel': 'مکعب', 'Quader': 'مکعب مستطیل', 'Dreiecksprisma': 'منشور مثلثی', 'Sechseckprisma': 'منشور شش‌ضلعی',
        'Quadratische Pyramide': 'هرم مربع‌القاعده', 'Quadr. Pyramide': 'هرم مربعی', 'Dreieckspyramide': 'هرم مثلثی', 'Pyramidenstumpf': 'هرم ناقص',
        'Tetraeder': 'چهارسطحی', 'Oktaeder': 'هشت‌سطحی', 'Dodekaeder': 'دوازده‌سطحی', 'Ikosaeder': 'بیست‌سطحی',
        'Körper in 3D': 'جسم سه‌بعدی', 'Ziehen zum Drehen': 'برای چرخاندن بکشید',
        // prozent7 (Grundwert = مقدار اصلی G, Prozentwert = مقدار فیصدی W, Prozentsatz = نرخ فیصدی p, as prs-5)
        'Grundwert $G$': 'مقدار اصلی $G$', 'Prozentsatz $p\\,\\%$': 'نرخ فیصدی $p\\,\\%$', 'Änderung um': 'تغییر به اندازهٔ',
        'Danach um denselben Prozentsatz zurück': 'بعد به همان نرخ فیصدی برگشت', 'Balken vor und nach der Änderung': 'نوارها پیش و پس از تغییر',
        'Die drei Grundaufgaben:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$':
            'سه سؤال اساسی:<br>$W = p\\,\\% \\cdot G$ · $p\\,\\% = \\dfrac{W}{G}$ · $G = \\dfrac{W}{p\\,\\%}$',
        'Neuer Wert:': 'قیمت جدید:',
        // diagramm7 (گراف ستونی / خطی / دایروی; the voters of the class election get Afghan names, as in the chapter text of lb4)
        'Wie kommst du zur Schule? Umfrage in einer Klasse': 'چطور به مکتب می‌آیید؟ سروی در یک صنف', 'Antworten': 'جواب‌ها', 'zu Fuß': 'پیاده',
        'Fahrrad': 'بایسکل', 'Bus, Bahn': 'بس، قطار', 'Auto': 'موتر', 'Klassensprecherwahl: Stimmen': 'انتخاب نمایندهٔ صنف: رأی‌ها', 'Stimmen': 'رأی‌ها',
        'Anna': 'مریم', 'Ben': 'احمد', 'Cem': 'فرید', 'Dana': 'زهرا',
        'Höhe einer Sonnenblume, jede Woche gemessen': 'ارتفاع یک گل آفتاب‌پرست، هر هفته اندازه شده',
        'Säulendiagramm': 'گراف ستونی', 'Liniendiagramm': 'گراف خطی', 'Kreisdiagramm': 'گراف دایروی', 'Diagramm': 'گراف',
        'Woche': 'هفته', 'Winkel': 'زاویه', 'Anteil': 'حصه', 'weniger': 'کمتر', 'mehr': 'بیشتر', 'cm': 'سانتی‌متر',
        'Ein Liniendiagramm passt hier nicht: Die Kategorien haben keine Reihenfolge, und zwischen ihnen gibt es keine Zwischenwerte.':
            'گراف خطی این‌جا مناسب نیست: دسته‌ها ترتیب ندارند و بین آن‌ها قیمت‌های میانی وجود ندارد.',
        'Ein Kreisdiagramm passt hier nicht: Es zeigt Anteile an einem Ganzen. Die Höhen der einzelnen Wochen ergeben zusammen kein sinnvolles Ganzes.':
            'گراف دایروی این‌جا مناسب نیست: این گراف حصه‌های یک کل را نشان می‌دهد. ارتفاع‌های هفته‌ها روی هم یک کل معنادار نمی‌سازند.',
        'Das Liniendiagramm passt: Es zeigt, wie sich ein Wert im Lauf der Zeit verändert.': 'گراف خطی مناسب است: نشان می‌دهد که یک قیمت با گذشت زمان چطور تغییر می‌کند.',
        // zahlengerade7 (محور اعداد، قیمت مطلقه، عدد مقابل as prs-5)
        'Gegenzahlen': 'اعداد مقابل', 'Addieren': 'جمع', 'Subtrahieren': 'تفریق', 'Rechenart': 'عملیه',
        'erste Zahl $a$': 'عدد اول $a$', 'zweite Zahl $b$': 'عدد دوم $b$',
        'Zieh die Punkte $a$ und $b$ auf der Zahlengeraden. Sie rasten in halben Schritten ein.': 'نقطه‌های $a$ و $b$ را روی محور اعداد بکشید. آن‌ها در قدم‌های نیم جا می‌گیرند.',
        'Zahlengerade mit rationalen Zahlen': 'محور اعداد با اعداد ناطق', 'Rechnen als Bewegung auf der Zahlengeraden': 'محاسبه به شکل حرکت روی محور اعداد',
        'Betrag:': 'قیمت مطلقه:', ', der Abstand von der Null · Gegenzahl:': '، فاصله از صفر · عدد مقابل:', ', gespiegelt an der Null': '، منعکس‌شده نسبت به صفر',
        'Eine positive Zahl addieren: nach rechts. Eine negative Zahl addieren: nach links.': 'جمع کردن یک عدد مثبت: به طرف راست. جمع کردن یک عدد منفی: به طرف چپ.',
        'Start': 'شروع',
        // zahlbereiche7 (اعداد طبیعی، تام، کسری، ناطق; ست فرعی، تقاطع، اتحاد as the Afghan grade 7 «ست»; the buttons write ℤ, ℚ⁺ as letters,
        // KaTeX in a button stands apart from its Dari words)
        'Wohin gehört die Zahl?': 'این عدد به کجا تعلق دارد؟', 'Nächste Zahl': 'عدد بعدی', 'DIE ZAHL': 'عدد',
        '$\\mathbb{Z}$, aber nicht $\\mathbb{N}$': 'در ℤ، اما نه در ℕ', '$\\mathbb{Q}^+$, aber nicht $\\mathbb{N}$': 'در \u2066ℚ⁺\u2069، اما نه در ℕ',
        'nur $\\mathbb{Q}$': 'فقط در ℚ', 'Nur das Bild': 'فقط شکل', 'Teilmengen': 'ست‌های فرعی', 'Schnittmenge': 'تقاطع', 'Vereinigung': 'اتحاد', 'Mengen': 'ست‌ها',
        'rationale Zahlen': 'اعداد ناطق', 'ganze Zahlen': 'اعداد تام', 'gebrochene Zahlen': 'اعداد کسری', 'natürliche': 'طبیعی',
        'Mengendiagramm: natürliche, ganze, gebrochene und rationale Zahlen': 'دیاگرام ست‌ها: اعداد طبیعی، تام، کسری و ناطق',
        'In welchen Teil des Bildes gehört sie? Tippe auf einen Knopf oder ins Bild.': 'به کدام بخش شکل تعلق دارد؟ روی یک دکمه یا روی شکل بزنید.',
        'Die <b>ganzen</b> Zahlen $\\mathbb{Z}$ und die <b>gebrochenen</b> Zahlen $\\mathbb{Q}^+$ überlappen sich. Im Überlapp liegen die <b>natürlichen</b> Zahlen $\\mathbb{N}$. Alles zusammen liegt in den <b>rationalen</b> Zahlen $\\mathbb{Q}$.':
            'اعداد <b>تام</b> $\\mathbb{Z}$ و اعداد <b>کسری</b> $\\mathbb{Q}^+$ روی هم می‌افتند. در بخش مشترک، اعداد <b>طبیعی</b> $\\mathbb{N}$ قرار دارند. همهٔ این‌ها با هم در اعداد <b>ناطق</b> $\\mathbb{Q}$ قرار دارند.',
        // vorzeichen7 (قاعده‌های علامه، طاقت، طاقت‌نمای جفت / طاق)
        'Multiplizieren': 'ضرب', 'Potenzen': 'طاقت‌ها', 'Muster': 'الگو', 'erster Faktor': 'جزء ضربی اول', 'Nächste Zeile': 'سطر بعدی',
        'positiv': 'مثبت', 'negativ': 'منفی', 'Die Ergebnisse auf der Zahlengeraden': 'نتیجه‌ها روی محور اعداد',
        'Wie geht das Muster weiter? Überlege, bevor du die nächste Zeile aufdeckst.': 'الگو چطور ادامه پیدا می‌کند؟ پیش از آن‌که سطر بعدی را باز کنید، فکر کنید.',
        'Plus mal minus ergibt minus.': 'مثبت ضرب منفی، منفی می‌شود.', 'Minus mal minus ergibt plus. Minus mal plus ergibt minus.': 'منفی ضرب منفی، مثبت می‌شود. منفی ضرب مثبت، منفی می‌شود.',
        'Gerader Exponent: positiv. Ungerader Exponent: negativ. Denn je zwei Minuszeichen heben sich auf.':
            'طاقت‌نمای جفت: مثبت. طاقت‌نمای طاق: منفی. زیرا هر دو علامهٔ منفی همدیگر را از بین می‌برند.',
        'Vorsicht: $-2^2 = -(2 \\cdot 2) = -4$, aber $(-2)^2 = 4$. Die Klammer entscheidet.': 'احتیاط: $-2^2 = -(2 \\cdot 2) = -4$، اما $(-2)^2 = 4$. قوس تعیین می‌کند.',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'یک ترازو در حالت توازن: در طرف چپ سه جعبهٔ x و دو وزنه، در طرف راست یک جعبهٔ x و شش وزنه',
        // umstellen7 (فورمول را نسبت به … تبدیل کردن, as prs-5; the buttons "nach $b$" show only the letter, the label says what it is)
        'Rechteck': 'مستطیل', 'Umfang': 'محیط', 'Geschwindigkeit': 'سرعت', 'Pyramide': 'هرم', 'Formel': 'فورمول', 'Dichte': 'کثافت',
        '⇄ Seiten tauschen': '⇄ تبدیل جای دو طرف', 'umstellen nach': 'تبدیل نسبت به',
        // schraegbild7 (تصویر مایل as the gy5/gy6 widgets; Zweitafelbild = نقشهٔ دونمایی, Aufriss / Grundriss = نمای پیش‌رو / نمای بالا,
        // Rissachse = محور نماها, Ordnungslinie = خط ربط, wahre Länge = طول حقیقی, as prs-5)
        'Zweitafelbild': 'نقشهٔ دونمایی', 'Wahre Länge': 'طول حقیقی', 'Darstellung': 'نمایش', 'Körper': 'جسم', 'Stoff': 'ماده',
        'Kante $b$': 'ضلع $b$', 'Deckkante $b$': 'ضلع سطح بالایی $b$', 'Grundkante $a$': 'ضلع قاعده $a$', 'Breite $b$': 'عرض $b$ (سانتی‌متر)',
        'Höhe $h$': 'ارتفاع $h$', 'AUFRISS': 'نمای پیش‌رو', 'GRUNDRISS': 'نمای بالا', 'Fichtenholz': 'چوب ناجو', 'Glas': 'شیشه', 'Stahl': 'فولاد',
        // faltnetz7 (قات کردن = falten, IS8)
        'Falten': 'قات کردن', '▶ Zusammenfalten': '▶ قات کردن', '◀ Auffalten': '◀ باز کردن', 'Ein Netz faltet sich zu einem Körper': 'یک شکل باز شده به یک جسم قات می‌شود',
        // drittel7
        'Zusammenschieben': 'یکجا کردن', '▶ Zusammenschieben': '▶ یکجا کردن', '◀ Auseinander': '◀ جدا کردن',
        'Drei gleiche Pyramiden ergeben einen Würfel': 'سه هرم مساوی یک مکعب را می‌سازند',
        'Der Würfel hat die Kantenlänge $a$. Alle drei Pyramiden haben ihre Spitze in derselben Würfelecke. Jede hat ein Quadrat mit $G = a^2$ als Grundfläche und die Höhe $h = a$.':
            'طول ضلع مکعب $a$ است. رأس هر سه هرم در یک رأس مکعب قرار دارد. قاعدهٔ هر هرم یک مربع با $G = a^2$ است و ارتفاع آن $h = a$.',
        // eckenwinkel7 (regular polygons around one vertex; اجسام افلاطونی)
        'Vieleck': 'چندضلعی', 'Anzahl an der Ecke': 'تعداد در یک رأس', 'flach': 'هموار',
        'Spalten: wie viele Vielecke an einer Ecke. Genau fünf Felder haben ein Häkchen: Es gibt genau fünf platonische Körper.':
            'ستون‌ها: چند چندضلعی در یک رأس. پوره پنج خانه علامهٔ ✓ دارند: پوره پنج جسم افلاطونی وجود دارد.',
        'Dreiecke': 'مثلث‌ها', 'Quadrate': 'مربع‌ها', 'Fünfecke': 'پنج‌ضلعی‌ها', 'Sechsecke': 'شش‌ضلعی‌ها', 'Vierecke': 'چهارضلعی‌ها',
        // kreisgerade7 (Passante = خط خارجی, Sekante = خط قاطع, Tangente = مماس, Sehne = وتر, Berührungspunkt = نقطهٔ تماس)
        'Passante': 'خط خارجی', 'Sekante': 'خط قاطع', 'Tangente': 'مماس',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            'دو نقطهٔ خط مستقیم را بکشید. وقتی فاصلهٔ $d$ به شعاع $r$ نزدیک شود، خط به حیث مماس جا می‌گیرد.',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': 'یک دایره با یک خط خارجی، یک خط قاطع و یک مماس',
        'Kreis mit einer verschiebbaren Geraden': 'دایره با یک خط مستقیم متحرک',
        // kreiswinkel7 (Satz des Thales = قضیهٔ تالس, Peripheriewinkel = زاویهٔ محاطی, Zentriwinkel = زاویهٔ مرکزی, Sehnenviereck = چهارضلعی محاطی)
        'Thales': 'تالس', 'Peripheriewinkel': 'زاویهٔ محاطی', 'Sehnenviereck': 'چهارضلعی محاطی', 'Satz': 'قضیه', 'Zentriwinkel': 'زاویهٔ مرکزی',
        'Beweisidee zeigen': 'نشان دادن مفکورهٔ ثبوت',
        'Satz des Thales: Dreieck über dem Durchmesser': 'قضیهٔ تالس: مثلث بالای قطر',
        'Peripheriewinkel und Zentriwinkel über einem Kreisbogen': 'زاویهٔ محاطی و زاویهٔ مرکزی بالای یک قوس دایره',
        'Sehnenviereck mit seinen vier Winkeln': 'چهارضلعی محاطی با چهار زاویهٔ آن',
        // dreieckkreise7 (Umkreis = دایرهٔ محیطی, Inkreis = دایرهٔ محاطی, as prs-4; the centres keep the widget's U and I)
        'Umkreis': 'دایرهٔ محیطی', 'Inkreis': 'دایرهٔ محاطی', 'Dreieck mit Umkreis': 'مثلث با دایرهٔ محیطی', 'Dreieck mit Inkreis': 'مثلث با دایرهٔ محاطی', 'Kreis': 'دایره',
        'Zieh an den Ecken. In der Nähe von $90^\\circ$ rastet der Winkel an der gezogenen Ecke als rechter Winkel ein.':
            'رأس‌ها را بکشید. نزدیک $90^\\circ$ زاویهٔ رأسی که می‌کشید به حیث زاویهٔ قایمه جا می‌گیرد.',
        'Das Dreieck ist <b>rechtwinklig</b>: $U$ liegt genau in der Mitte der längsten Seite. Das ist der Satz des Thales von der anderen Seite gesehen.':
            'مثلث <b>قایم‌الزاویه</b> است: $U$ پوره در وسط درازترین ضلع قرار دارد. این همان قضیهٔ تالس است که از طرف دیگر دیده شود.',
        'Das Dreieck ist <b>stumpfwinklig</b>: $U$ liegt <b>außerhalb</b> des Dreiecks.': 'مثلث <b>منفرجه‌الزاویه</b> است: $U$ <b>بیرون</b> از مثلث قرار دارد.',
        'Das Dreieck ist <b>spitzwinklig</b>: $U$ liegt <b>innerhalb</b> des Dreiecks.': 'مثلث <b>حاده‌الزاویه</b> است: $U$ <b>داخل</b> مثلث قرار دارد.',
        'Der Inkreis berührt jede Seite. $I$ liegt immer innerhalb des Dreiecks.': 'دایرهٔ محاطی با هر ضلع تماس دارد. $I$ همیشه داخل مثلث قرار دارد.',
        'Die drei Ecken liegen fast auf einer Geraden. Zieh eine Ecke weiter weg.': 'سه رأس تقریباً روی یک خط مستقیم قرار دارند. یک رأس را دورتر بکشید.',
        // konstruktion7 (خاکه = Planfigur, as prs-5; the case WSW = ز ض ز as prs-4; the steps are whole list items with the units spelled out)
        'Tangenten von P': 'مماس‌ها از P', 'Dreieck aus c, α, β': 'مثلث از c، α و β', 'Tangenten an zwei Kreise': 'مماس‌های دو دایره',
        'Konstruktion': 'ترسیم', '◀ Zurück': '◀ برگشت', 'Weiter ▶': 'بعدی ▶', 'c = 6 cm': 'c = 6 سانتی‌متر', 'Winkel $\\alpha$': 'زاویهٔ $\\alpha$', 'Winkel $\\beta$': 'زاویهٔ $\\beta$',
        'Konstruktion der Tangenten von einem Punkt an einen Kreis': 'ترسیم مماس‌ها از یک نقطه بر یک دایره',
        'Konstruktion eines Dreiecks aus einer Seite und zwei Winkeln': 'ترسیم یک مثلث از یک ضلع و دو زاویه',
        'Konstruktion der gemeinsamen Tangenten an zwei Kreise': 'ترسیم مماس‌های مشترک دو دایره',
        'Gegeben sind ein Kreis $k$ um $M$ mit $r = 2$ cm und ein Punkt $P$ außerhalb von $k$.': 'یک دایرهٔ $k$ به مرکز $M$ با $r = 2$ سانتی‌متر و یک نقطهٔ $P$ بیرون از $k$ داده شده است.',
        'Verbinde $M$ und $P$.': '$M$ و $P$ را با هم وصل کنید.',
        'Konstruiere die Mittelsenkrechte von $\\overline{MP}$: zwei Kreisbögen um $M$ und $P$ mit demselben Radius. Sie schneidet $\\overline{MP}$ im Mittelpunkt $H$.':
            'ناصف عمودی $\\overline{MP}$ را ترسیم کنید: دو قوس دایره به مرکز $M$ و $P$ با شعاع مساوی. این خط $\\overline{MP}$ را در نقطهٔ وسط $H$ قطع می‌کند.',
        'Zeichne den Kreis um $H$ durch $M$ und $P$, den Thaleskreis über $\\overline{MP}$.': 'دایره‌ای به مرکز $H$ رسم کنید که از $M$ و $P$ بگذرد: دایرهٔ تالس بالای $\\overline{MP}$.',
        'Er schneidet $k$ in $B_1$ und $B_2$. Nach dem Satz des Thales sind die Winkel $\\angle MB_1P$ und $\\angle MB_2P$ rechte Winkel.':
            'این دایره $k$ را در $B_1$ و $B_2$ قطع می‌کند. مطابق قضیهٔ تالس زاویه‌های $\\angle MB_1P$ و $\\angle MB_2P$ قایمه اند.',
        'Die Geraden $PB_1$ und $PB_2$ stehen in $B_1$ und $B_2$ senkrecht auf dem Radius: Das sind die beiden Tangenten von $P$ an $k$.':
            'خطوط $PB_1$ و $PB_2$ در $B_1$ و $B_2$ بالای شعاع عمود اند: این‌ها دو مماس از $P$ بر $k$ اند.',
        'Fertige eine Planfigur an und markiere, was gegeben ist: $c = 6$ cm, $\\alpha$ und $\\beta$. Das ist der Fall WSW.':
            'یک خاکه رسم کنید و آنچه داده شده را نشانی کنید: $c = 6$ سانتی‌متر، $\\alpha$ و $\\beta$. این حالت ز ض ز (زاویه، ضلع، زاویه) است.',
        'Zeichne die Strecke $\\overline{AB}$ mit $c = 6$ cm.': 'قطعه خط $\\overline{AB}$ را با $c = 6$ سانتی‌متر رسم کنید.',
        'Trage in $A$ den Winkel $\\alpha$ an.': 'در $A$ زاویهٔ $\\alpha$ را رسم کنید.', 'Trage in $B$ den Winkel $\\beta$ an.': 'در $B$ زاویهٔ $\\beta$ را رسم کنید.',
        'Die freien Schenkel schneiden sich im Punkt $C$.': 'ضلع‌های آزاد دو زاویه یکدیگر را در نقطهٔ $C$ قطع می‌کنند.',
        'Zeichne das Dreieck $ABC$. Probe: Miss $\\gamma$ und vergleiche mit $180^\\circ - \\alpha - \\beta$.':
            'مثلث $ABC$ را رسم کنید. امتحان: $\\gamma$ را اندازه کنید و با $180^\\circ - \\alpha - \\beta$ مقایسه کنید.',
        'Gegeben sind $k_1$ um $M_1$ mit $r_1 = 2$ cm und $k_2$ um $M_2$ mit $r_2 = 1$ cm. Gesucht sind die beiden gemeinsamen äußeren Tangenten.':
            'دایرهٔ $k_1$ به مرکز $M_1$ با $r_1 = 2$ سانتی‌متر و دایرهٔ $k_2$ به مرکز $M_2$ با $r_2 = 1$ سانتی‌متر داده شده است. دو مماس مشترک بیرونی خواسته شده اند.',
        'Zeichne den Hilfskreis $h$ um $M_1$ mit dem Radius $r_1 - r_2 = 1$ cm.': 'دایرهٔ کمکی $h$ را به مرکز $M_1$ با شعاع $r_1 - r_2 = 1$ سانتی‌متر رسم کنید.',
        'Konstruiere die Tangenten von $M_2$ an $h$ wie bei „Tangenten von P“: Der Thaleskreis über $\\overline{M_1M_2}$ schneidet $h$ in $T_1$ und $T_2$.':
            'مماس‌ها را از $M_2$ بر $h$ مانند «مماس‌ها از P» ترسیم کنید: دایرهٔ تالس بالای $\\overline{M_1M_2}$، $h$ را در $T_1$ و $T_2$ قطع می‌کند.',
        'Verlängere $M_1T_1$ und $M_1T_2$ bis zum Kreis $k_1$: die Berührungspunkte $B_1$ und $B_2$.': '$M_1T_1$ و $M_1T_2$ را تا دایرهٔ $k_1$ امتداد دهید: نقطه‌های تماس $B_1$ و $B_2$.',
        'Verschiebe die Hilfstangenten um $r_2$ nach außen: Die Parallelen durch $B_1$ und $B_2$ sind die gemeinsamen Tangenten. Sie berühren $k_2$ dort, wo der Radius senkrecht auf ihnen steht.':
            'مماس‌های کمکی را به اندازهٔ $r_2$ به طرف بیرون انتقال دهید: خطوط موازی که از $B_1$ و $B_2$ می‌گذرند، مماس‌های مشترک اند. آن‌ها با $k_2$ در جایی تماس دارند که شعاع بالای آن‌ها عمود است.',
        'Du kannst $P$ verschieben, in jedem Schritt.': 'در هر قدم می‌توانید $P$ را جابه‌جا کنید.', 'Du kannst $M_2$ verschieben, in jedem Schritt.': 'در هر قدم می‌توانید $M_2$ را جابه‌جا کنید.',
        // (end prs-6)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // titelbildgy7 (start page; a phrase, so that the aria-label inside the svg tag is reached)
        ['Titelbild: ein Kreis mit rechtwinkligem Dreieck über dem Durchmesser, eine Pyramide im Schrägbild, ein Ikosaeder, ein Kreisdiagramm und eine Zahlengerade mit einer Zahl und ihrer Gegenzahl',
            'تصویر جلد: یک دایره با مثلث قایم‌الزاویه بالای قطر، یک هرم در تصویر مایل، یک بیست‌سطحی، یک گراف دایروی و یک محور اعداد با یک عدد و عدد مقابل آن'],
        // prozent7: the values, the check and the way back (the units have left the formulas already, rule below)
        ['Probe: $', 'امتحان: $'], ['Zurückrechnen auf den Grundwert: $', 'برگشت به مقدار اصلی: $'], ['Grundwert $G = ', 'مقدار اصلی $G = '],
        [' · Prozentsatz $p\\,\\% = ', ' · نرخ فیصدی $p\\,\\% = '], ['Prozentwert ', 'مقدار فیصدی '], ['\\text{ von }', '\\text{ از }'],
        // diagramm7: the titles of the data sets (also inside <b> and in the label of the picture)
        ['Wie kommst du zur Schule? Umfrage in einer Klasse', 'چطور به مکتب می‌آیید؟ سروی در یک صنف'],
        ['Klassensprecherwahl: Stimmen', 'انتخاب نمایندهٔ صنف: رأی‌ها'], ['Höhe einer Sonnenblume, jede Woche gemessen', 'ارتفاع یک گل آفتاب‌پرست، هر هفته اندازه شده'],
        // zahlengerade7: distance, and adding as a move (left and right are the left and right of the number line, which runs left to right)
        ['Abstand von $a$ und $b$: $', 'فاصلهٔ $a$ و $b$: $'], ['Start bei $', 'شروع از $'], ['$, dann $', '$، بعد $'],
        ['nach <b>rechts</b>', 'به طرف <b>راست</b>'], ['nach <b>links</b>', 'به طرف <b>چپ</b>'], ['$ gar nicht.', '$، یعنی هیچ حرکت نمی‌کنیم.'],
        ['Eine Zahl subtrahieren heißt ihre <b>Gegenzahl addieren</b>. ', 'تفریق یک عدد یعنی <b>جمع کردن عدد مقابل آن</b>. '],
        ['Minus mal minus: Wer $', 'منفی ضرب منفی: کسی که $'], ['$ abzieht, geht nach rechts.', '$ را تفریق کند، به طرف راست می‌رود.'],
        // zahlbereiche7: why a number belongs to its set, the hint and the set operations
        ['<b>Richtig!</b> $', '<b>درست است!</b> $'], ['eine natürliche Zahl', 'یک عدد طبیعی'], [', also natürlich', '، پس طبیعی'],
        ['der Betrag von $-4$ ist $4$', 'قیمت مطلقهٔ $-4$ برابر $4$ است'], ['ganz und negativ', 'تام و منفی'], ['ein Bruch ohne Minuszeichen', 'یک کسر بدون علامهٔ منفی'],
        ['zwischen 2 und 3, nicht ganz', 'بین 2 و 3، غیر تام'], ['negativ und nicht ganz', 'منفی و غیر تام'],
        ['Noch nicht. Tipp: ', 'هنوز نه. رهنمایی: '], ['Hat die Zahl ein Minuszeichen, wenn du sie ausrechnest?', 'وقتی عدد را حساب کنید، آیا علامهٔ منفی دارد؟'],
        ['Rechne die Zahl zuerst aus. Ist sie ganz?', 'اول عدد را حساب کنید. آیا تام است؟'],
        ['<b>Teilmenge:</b> $\\mathbb{N} \\subset \\mathbb{Z}$, $\\mathbb{N} \\subset \\mathbb{Q}^+$, $\\mathbb{Z} \\subset \\mathbb{Q}$ und $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. Jede natürliche Zahl ist auch eine ganze Zahl, aber nicht umgekehrt: $-3 \\in \\mathbb{Z}$, aber $-3 \\notin \\mathbb{N}$.',
            '<b>ست فرعی:</b> $\\mathbb{N} \\subset \\mathbb{Z}$، $\\mathbb{N} \\subset \\mathbb{Q}^+$، $\\mathbb{Z} \\subset \\mathbb{Q}$ و $\\mathbb{Q}^+ \\subset \\mathbb{Q}$. هر عدد طبیعی یک عدد تام هم است، اما برعکس نه: $-3 \\in \\mathbb{Z}$، اما $-3 \\notin \\mathbb{N}$.'],
        ['<b>Schnittmenge:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. Das sind die Zahlen, die in beiden Mengen liegen: ganz <b>und</b> ohne Minuszeichen.',
            '<b>تقاطع:</b> $\\mathbb{Z} \\cap \\mathbb{Q}^+ = \\mathbb{N}$. این‌ها عددهایی اند که در هر دو ست قرار دارند: تام <b>و</b> بدون علامهٔ منفی.'],
        ['<b>Vereinigungsmenge:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ enthält alle Zahlen, die in mindestens einer der beiden Mengen liegen. Das ist noch nicht ganz $\\mathbb{Q}$: $-\\tfrac12$ liegt in keiner von beiden.',
            '<b>اتحاد:</b> $\\mathbb{Z} \\cup \\mathbb{Q}^+$ همهٔ عددهایی را در بر دارد که دست کم در یکی از دو ست قرار دارند. این هنوز تمام $\\mathbb{Q}$ نیست: $-\\tfrac12$ در هیچ‌کدام قرار ندارد.'],
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', 'تمام شد. با عددها: '], ['. Probe: ', '. امتحان: '],
        // schraegbild7: the counts under the name of the solid, the representations, the true length
        [' · Ecken $', ' · رأس‌ها $'], ['$ · Kanten $', '$ · ضلع‌ها $'], ['$ · Flächen $', '$ · سطح‌ها $'],
        ['<b>Schrägbild:</b> Kanten, die nach hinten gehen, zeichnest du unter $45^\\circ$ und auf die <b>Hälfte</b> verkürzt. Alle anderen Kanten haben ihre wahre Länge. Verdeckte Kanten sind gestrichelt.',
            '<b>تصویر مایل:</b> ضلع‌هایی را که به طرف عقب می‌روند، زیر زاویهٔ $45^\\circ$ و به <b>نصف</b> طول رسم کنید. همهٔ ضلع‌های دیگر طول حقیقی خود را دارند. ضلع‌های پنهان خط‌چین اند.'],
        ['<b>Aufriss</b> (oben): der Körper von vorn. <b>Grundriss</b> (unten): von oben. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse $x_{12}$. ',
            '<b>نمای پیش‌رو</b> (بالا): جسم از پیش‌رو. <b>نمای بالا</b> (پایین): جسم از بالا. نقطه‌های مربوط به هم روی یک <b>خط ربط</b> عمود بر محور نماها $x_{12}$ قرار دارند. '],
        ["Bezeichnung: $A'$ im Grundriss, $A''$ im Aufriss.", "نشانه‌گذاری: $A'$ در نمای بالا، $A''$ در نمای پیش‌رو."],
        ['Gemessen: $', 'اندازه‌شده: $'],
        // schraegbild7 with data-calc: the height of a lateral face h_s, the frustum as a big minus a small pyramid (G, M, O, ϱ of the German book kept)
        ['$h_s$ ist die Höhe einer Seitenfläche, hier gemessen: $h_s \\approx ', '$h_s$ ارتفاع یک سطح جانبی است، این‌جا اندازه‌شده: $h_s \\approx '],
        ['$V = V_{\\text{groß}} - V_{\\text{klein}}$: Ergänze den Stumpf zur ganzen Pyramide (Höhe $', '$V = V_{\\text{بزرگ}} - V_{\\text{کوچک}}$: هرم ناقص را تا یک هرم کامل تکمیل کنید (ارتفاع $'],
        ['$ cm) und ziehe die kleine Spitze ab.', '$ سانتی‌متر) و هرم کوچک بالایی را از آن کم کنید.'],
        ['Die vier Seitenflächen sind Trapeze mit der Höhe $h_s \\approx ', 'چهار سطح جانبی ذوزنقه‌هایی اند با ارتفاع $h_s \\approx '],
        // faltnetz7: Euler with the letters e, k, f of the German book
        ['Ecken $e = ', 'رأس‌ها $e = '], ['$ · Kanten $k = ', '$ · ضلع‌ها $k = '], ['$ · Flächen $f = ', '$ · سطح‌ها $f = '],
        // drittel7
        ['Drei gleiche Pyramiden füllen den Würfel: $3 \\cdot V_{\\text{Pyramide}} = a^3$, also ', 'سه هرم مساوی مکعب را پر می‌کنند: $3 \\cdot V_{\\text{هرم}} = a^3$، پس '],
        ['$V_{\\text{Pyramide}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$', '$V_{\\text{هرم}} = \\tfrac13 \\cdot a^2 \\cdot a = \\tfrac13 \\cdot G \\cdot h$'],
        // eckenwinkel7
        ['Jeder Innenwinkel: $', 'هر زاویهٔ داخلی: $'], ['^\\circ$ · an der Ecke: $', '^\\circ$ · در رأس: $'],
        ['Weniger als $360^\\circ$: Klappt man die Lücke zu, entsteht eine räumliche Ecke. ', 'کمتر از $360^\\circ$: اگر فاصلهٔ خالی را ببندید، یک رأس فضایی به وجود می‌آید. '],
        ['Genau $360^\\circ$: Die Vielecke liegen flach in der Ebene, ein Parkett. Eine Ecke eines Körpers entsteht nicht.',
            'پوره $360^\\circ$: چندضلعی‌ها هموار در سطح مستوی قرار می‌گیرند، یک کاشی‌کاری. رأس یک جسم به وجود نمی‌آید.'],
        ['Mehr als $360^\\circ$: Die Vielecke überlappen sich. Daraus lässt sich keine Ecke falten.', 'بیشتر از $360^\\circ$: چندضلعی‌ها روی هم می‌افتند. از این‌ها هیچ رأسی قات نمی‌شود.'],
        // kreisgerade7
        [' · Abstand der Geraden vom Mittelpunkt: $d \\approx ', ' · فاصلهٔ خط مستقیم از مرکز: $d \\approx '],
        [' Die Sekante geht durch $M$: Die Sehne ist ein Durchmesser.', ' خط قاطع از $M$ می‌گذرد: این وتر یک قطر است.'],
        // kreiswinkel7 (Zentri-Peripheriewinkelsatz = قضیهٔ زاویهٔ مرکزی و محاطی; Beweisidee = مفکورهٔ ثبوت)
        ['<b>Satz des Thales:</b> Liegt $C$ auf dem Kreis über dem Durchmesser $\\overline{AB}$, so ist der Winkel bei $C$ ein rechter Winkel.',
            '<b>قضیهٔ تالس:</b> اگر $C$ روی دایره‌ای به قطر $\\overline{AB}$ قرار داشته باشد، زاویه در $C$ قایمه است.'],
        ['Die Strecke $\\overline{MC}$ teilt das Dreieck in zwei <b>gleichschenklige</b> Dreiecke, denn $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. ',
            'قطعه خط $\\overline{MC}$ مثلث را به دو مثلث <b>متساوی‌الساقین</b> تقسیم می‌کند، زیرا $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. '],
        ['Ihre Basiswinkel sind gleich: ', 'زاویه‌های قاعدهٔ آن‌ها مساوی اند: '], ['$\\alpha$ bei $A$ und bei $C$', '$\\alpha$ در $A$ و در $C$'], ['$\\beta$ bei $B$ und bei $C$', '$\\beta$ در $B$ و در $C$'],
        ['Winkelsumme: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, also $\\gamma = \\alpha + \\beta = 90^\\circ$.',
            'مجموع زاویه‌ها: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$، پس $\\gamma = \\alpha + \\beta = 90^\\circ$.'],
        ['<b>Zentri-Peripheriewinkelsatz:</b> Der Zentriwinkel ist doppelt so groß wie jeder Peripheriewinkel über demselben Bogen. ',
            '<b>قضیهٔ زاویهٔ مرکزی و محاطی:</b> زاویهٔ مرکزی دو برابر هر زاویهٔ محاطی بالای همان قوس است. '],
        ['<b>Peripheriewinkelsatz:</b> Alle Peripheriewinkel über demselben Bogen sind gleich groß. Zieh $P$ auf seinem Bogen hin und her.',
            '<b>قضیهٔ زاویهٔ محاطی:</b> همهٔ زاویه‌های محاطی بالای یک قوس مساوی اند. $P$ را روی قوس آن این‌طرف و آن‌طرف بکشید.'],
        ['Beweisidee: Der Durchmesser durch $P$ zerlegt die Figur in gleichschenklige Dreiecke mit der Spitze $M$. ',
            'مفکورهٔ ثبوت: قطری که از $P$ می‌گذرد، شکل را به مثلث‌های متساوی‌الساقین با رأس $M$ تجزیه می‌کند. '],
        ['An jedem ist der Außenwinkel bei $M$ doppelt so groß wie ein Basiswinkel. Liegt $M$ nicht zwischen den Schenkeln, braucht der Beweis eine Fallunterscheidung.',
            'در هر کدام، زاویهٔ خارجی در $M$ دو برابر یک زاویهٔ قاعده است. اگر $M$ بین ضلع‌های زاویه نباشد، ثبوت به جدا کردن حالت‌ها ضرورت دارد.'],
        ['<b>Satz über die Gegenwinkel im Sehnenviereck:</b> In einem Viereck, dessen Ecken auf einem Kreis liegen, ergänzen sich gegenüberliegende Winkel zu $180^\\circ$.',
            '<b>قضیهٔ زاویه‌های مقابل در چهارضلعی محاطی:</b> در چهارضلعی‌ای که رأس‌های آن روی یک دایره قرار دارند، مجموع زاویه‌های مقابل $180^\\circ$ است.'],
        ['Beweisidee: Die vier Radien zerlegen das Viereck in vier gleichschenklige Dreiecke. Jeder Winkel des Vierecks besteht aus zwei Basiswinkeln. ',
            'مفکورهٔ ثبوت: چهار شعاع، چهارضلعی را به چهار مثلث متساوی‌الساقین تجزیه می‌کنند. هر زاویهٔ چهارضلعی از دو زاویهٔ قاعده ساخته شده است. '],
        ['$\\alpha + \\gamma$ enthält jeden der vier verschiedenen Basiswinkel genau einmal, ebenso $\\beta + \\delta$. Beide Summen sind also gleich, zusammen $360^\\circ$, jede $180^\\circ$. ',
            '$\\alpha + \\gamma$ هر یک از چهار زاویهٔ قاعدهٔ مختلف را پوره یک بار در بر دارد، $\\beta + \\delta$ هم همین‌طور. پس هر دو مجموع مساوی اند: روی هم $360^\\circ$ و هر کدام $180^\\circ$. '],
        ['(So einfach geht es, wenn $M$ im Viereck liegt.)', '(این‌قدر ساده است، وقتی $M$ داخل چهارضلعی باشد.)'],
        // konstruktion7: the warning after "$\alpha + \beta = 190^\circ$"
        [': Die freien Schenkel schneiden sich nicht. Ein solches Dreieck gibt es nicht, denn die Winkelsumme im Dreieck beträgt $180^\\circ$.',
            ': ضلع‌های آزاد یکدیگر را قطع نمی‌کنند. چنین مثلثی وجود ندارد، زیرا مجموع زاویه‌های مثلث $180^\\circ$ است.'],
        // (end prs-6)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-6 mathegy7-prs:
        // the units of the gy7 widgets (GY 7 loads no gy5/gy6; on the OS pages the gy6 rule of prs-4 has done the simple ones first):
        // the unit leaves the formula and follows it spelled out, "$b = \dfrac{24}{4}\,\text{cm} = 6\,\text{cm}$" → "$b = \dfrac{24}{4} = 6$ سانتی‌متر",
        // "\tfrac{\text{km}}{\text{h}}" → «کیلومتر فی ساعت», "\text{€}" → «یورو»; a slider value keeps its unit on the same line
        ...(() => {
            const U = { 'mm': 'ملی‌متر', 'cm': 'سانتی‌متر', 'dm': 'دسی‌متر', 'm': 'متر', 'km': 'کیلومتر', 'g': 'گرام', 'kg': 'کیلوگرام',
                'h': 'ساعت', 'min': 'دقیقه', 's': 'ثانیه', '€': 'یورو' };
            const pw = p => p ? (p.slice(-1) === '2' ? ' مربع' : ' مکعب') : '';
            const UN = '(mm|cm|dm|km|kg|min|m|g|h|s|€)';
            const IN = new RegExp(String.raw`\s*(?:\\,)?\s*(?:\\[td]?frac\{\\text\{ ?` + UN + String.raw`\}\}\{\\text\{ ?` + UN + String.raw`\}(\^[23])?\}|\\text\{ ?` + UN + String.raw`\}(\^[23])?)`, 'g');
            const OUT = new RegExp(String.raw`\$([^$]*?\\text\{ ?` + UN + String.raw`\}[^$]*)\$`, 'g');
            return [
                // on the OS pages the gy6 unit rule (prs-4) has already taken the length out of a compound unit and left an empty
                // fraction behind ("$v = 80\,\tfrac{}{\text{h}}$ کیلومتر"): put the compound unit together again
                [/\\,\\tfrac\{\}\{\\text\{ ?(h|s)\}\}\$ (کیلومتر|متر)/g, (m, b, a) => '$ ' + a + ' فی ' + U[b]],
                [/\\,\\tfrac\{\\text\{ ?(g|kg)\}\}\{\}\$ (سانتی‌متر مکعب|دسی‌متر مکعب|متر مکعب)/g, (m, a, d) => '$ ' + U[a] + ' فی ' + d],
                [OUT, (m, body) => {
                    let last = '';
                    body = body.replace(IN, (x, a, b, p1, c, p2) => { last = a ? U[a] + ' فی ' + U[b] + pw(p1) : U[c] + pw(p2); return ''; });
                    return '$' + body + '$ ' + last;
                }],
                [/^([\d,.]+) (mm|cm|dm|km|m|€)$/, (m, n, u) => n + '\u00a0' + U[u]],
                [/(\d) €(?=<)/g, (m, d) => d + ' یورو'],
            ];
        })(),
        // prozent7: the hundred square, the bars, increase and decrease «به اندازهٔ» / «تا» (prs-5), the way back with ÷
        [/(\d+) von 100 Feldern/g, '\u2067$1 خانه از 100 خانه\u2069'],   // an SVG text runs left to right: the label in its own right-to-left isolate
        [/^Hunderterfeld mit (\d+) gefärbten Feldern( und Prozentstreifen)?$/, (m, n, s) => 'جدول صدخانه با ' + n + ' خانهٔ رنگ‌شده' + (s ? ' و نوار فیصدی' : '')],
        // (a «،» instead of the German "·" between two numbers: next to Persian digits the middle dot looks like the zero «۰»)
        [/>vorher 100 % · /g, '>قبل 100 %، '], [/>nachher (\d+) % · /g, '>بعد $1 %، '], [/>zurück (\d+) % · /g, '>برگشت $1 %، '],
        [/(Steigerung|Senkung) um \$(\d+)\\,\\%\$ heißt (?:Steigerung|Senkung) <b>auf<\/b> \$(\d+)\\,\\%\$\. Der Faktor ist \$([^$]+)\$\./g, (m, k, a, b, q) => {
            const w = k === 'Steigerung' ? 'افزایش' : 'کاهش';
            return w + ' به اندازهٔ $' + a + '\\,\\%$ یعنی ' + w + ' <b>تا</b> $' + b + '\\,\\%$. ضریب $' + q + '$ است.';
        }],
        [/(Zurückrechnen auf den Grundwert: \$[^$]*?) : /g, (m, a) => a + ' \\div '],
        [/Danach um \$(\d+)\\,\\%\$ (senken|erhöhen): /g, (m, p, v) => 'بعد $' + p + '\\,\\%$ ' + (v === 'senken' ? 'کاهش' : 'افزایش') + ': '],
        [/<b class="g-warn">Nicht<\/b> der alte Wert! Die zweiten \$(\d+)\\,\\%\$ beziehen sich auf einen anderen Grundwert\./g,
            (m, p) => 'این قیمت قبلی <b class="g-warn">نیست</b>! $' + p + '\\,\\%$ دوم به یک مقدار اصلی دیگر مربوط است.'],
        // diagramm7: the aria "<title> als Säulendiagramm" and the line under the table (the sum in its own left-to-right isolate)
        [/^(.+) als (Säulendiagramm|Liniendiagramm|Kreisdiagramm)$/, (m, t, c) => ({ 'Wie kommst du zur Schule? Umfrage in einer Klasse': 'چطور به مکتب می‌آیید؟ سروی در یک صنف',
            'Klassensprecherwahl: Stimmen': 'انتخاب نمایندهٔ صنف: رأی‌ها', 'Höhe einer Sonnenblume, jede Woche gemessen': 'ارتفاع یک گل آفتاب‌پرست، هر هفته اندازه شده' }[t] || t) +
            ' – ' + ({ 'Säulendiagramm': 'گراف ستونی', 'Liniendiagramm': 'گراف خطی', 'Kreisdiagramm': 'گراف دایروی' })[c]],
        [/Zusammen: (\d+) (Antworten|Stimmen) = 100 % = 360°\. Im Kreisdiagramm gehören zu 1 % genau 3,6°\./g, (m, n, u) => 'مجموع: ' + n + ' ' +
            (u === 'Antworten' ? 'جواب' : 'رأی') + '، یعنی \u2066100 % = 360°\u2069. در گراف دایروی به هر 1 % پوره 3,6° می‌رسد.'],
        // zahlengerade7: "$a < b$، زیرا $a$ بیشتر به طرف چپ قرار دارد."
        [/\$, denn \$([ab])\$ liegt weiter <b>links<\/b>\./g, (m, v) => '$، زیرا $' + v + '$ بیشتر به طرف <b>چپ</b> قرار دارد.'],
        // zahlbereiche7: "Richtig: 3 von 5"
        [/Richtig: (\d+) von (\d+)/g, 'درست: $1 از $2'],
        // vorzeichen7: the pattern sentence
        [/Von Zeile zu Zeile wird das Ergebnis um 3 (kleiner|größer)\. Damit das Muster weitergeht, muss \$([^$]+)\$ sein\./g, (m, w, f) =>
            'از سطر به سطر، نتیجه 3 واحد ' + (w === 'kleiner' ? 'کوچکتر' : 'بزرگتر') + ' می‌شود. برای این‌که الگو ادامه پیدا کند، باید $' + f + '$ باشد.'],
        // umstellen7: the instruction, the buttons "nach $b$" → "$b$", ÷ in the step "| :a", the Persian comma between the given values
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g, (m, f, x, y) =>
            'فورمول $' + f + '$ را نسبت به $' + x + '$ تبدیل کنید: در <b>هر دو</b> طرف عین کار را انجام دهید تا $' + y + '$ تنها بماند.'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(?=<\/button>)/g, (m, b, x) => b + x],
        [/\\big\|\\; :(?:\\,)?/g, '\\big|\\; \\div '],
        [/^[\s\S]*Fertig\. Mit Zahlen: [\s\S]*$/, s => s.replace(/Stahl, (?=\$)/, () => 'فولاد، ').replace(/Wasser, (?=\$)/, () => 'آب، ').replace(/, (?=\$)/g, '، ')],
        // schraegbild7: the true length of the lateral edge (the coloured spans are tags), the aria "Quader im Schrägbild", the material of the mass
        [/Die Seitenkante (<span class="g-cy">)\$\\overline\{SB\}\$(<\/span>) liegt schräg im Raum\. In beiden Rissen erscheint sie <b>verkürzt<\/b>\. Drehe sie im Grundriss um \$S'\$, bis sie parallel zur Rissachse liegt: \$B_0'\$\. /g,
            (m, a, b) => 'ضلع جانبی ' + a + '$\\overline{SB}$' + b + ' در فضا مایل قرار دارد. در هر دو نما <b>کوتاه‌تر</b> دیده می‌شود. آن را در نمای بالا دور $S\'$ بچرخانید تا با محور نماها موازی شود: $B_0\'$. '],
        [/Die Ordnungslinie führt zu \$B_0''\$\. Die Strecke (<span class="g-lam">)\$\\overline\{S''B_0''\}\$(<\/span>) zeigt die <b>wahre Länge<\/b>\./g,
            (m, a, b) => 'خط ربط به $B_0\'\'$ می‌رسد. قطعه خط ' + a + '$\\overline{S\'\'B_0\'\'}$' + b + ' <b>طول حقیقی</b> را نشان می‌دهد.'],
        ...(() => {
            const B = { 'Würfel': 'مکعب', 'Quader': 'مکعب مستطیل', 'Dreiecksprisma': 'منشور مثلثی', 'Sechseckprisma': 'منشور شش‌ضلعی',
                'Quadratische Pyramide': 'هرم مربع‌القاعده', 'Dreieckspyramide': 'هرم مثلثی', 'Pyramidenstumpf': 'هرم ناقص',
                'Tetraeder': 'چهارسطحی', 'Oktaeder': 'هشت‌سطحی', 'Dodekaeder': 'دوازده‌سطحی', 'Ikosaeder': 'بیست‌سطحی' };
            const N = { 'Dreieck': 'مثلث', 'Viereck': 'چهارضلعی', 'Fünfeck': 'پنج‌ضلعی', 'Sechseck': 'شش‌ضلعی' };
            const NP = { 'Dreieck': 'مثلث‌های', 'Viereck': 'مربع‌های', 'Fünfeck': 'پنج‌ضلعی‌های', 'Sechseck': 'شش‌ضلعی‌های' };
            return [
                [/^(.+) im (Schrägbild|Zweitafelbild)$/, (m, b, v) => (B[b] || b) + (v === 'Schrägbild' ? ' در تصویر مایل' : ' در نقشهٔ دونمایی')],
                [/Masse aus (Fichtenholz|Glas|Stahl) \(/g, (m, k) => 'کتلهٔ جسم از ' + ({ 'Fichtenholz': 'چوب ناجو', 'Glas': 'شیشه', 'Stahl': 'فولاد' })[k] + ' ('],
                // faltnetz7: "6 چهارضلعی", "4 مثلث، 1 چهارضلعی" after the name (a number takes the singular), the regular solids
                [/(\d+) (Dreieck|Viereck|Fünfeck|Sechseck)e?(?=, |<\/p>)/g, (m, n, k) => n + ' ' + N[k]],
                [/(مثلث|چهارضلعی|پنج‌ضلعی|شش‌ضلعی), (?=\d)/g, '$1، '],
                [/Alle Flächen sind gleiche regelmäßige (Dreieck|Viereck|Fünfeck|Sechseck)e, an jeder Ecke stoßen (\d+) zusammen\./g, (m, k, n) =>
                    'همهٔ سطح‌ها ' + NP[k] + ' منتظم و مساوی اند؛ در هر رأس ' + n + ' سطح به هم می‌رسند.'],
                // eckenwinkel7: "So ist das <b>Ikosaeder</b> gebaut.", the gap, the aria "5 regelmäßige 3-Ecke an einer Ecke"
                [/So ist (?:der|das) <b>([^<]+)<\/b> gebaut\./g, (m, k) => '<b>' + (B[k] || k) + '</b> همین‌طور ساخته شده است.'],
                [/>Lücke (\d+)°</g, '>فاصلهٔ خالی $1°<'],
                [/^(\d+) regelmäßige (\d)-Ecke an einer Ecke$/, (m, n, k) => n + ' ' + ({ 3: 'مثلث', 4: 'مربع', 5: 'پنج‌ضلعی', 6: 'شش‌ضلعی' }[k] || k + 'ضلعی') + ' منتظم در یک رأس'],
            ];
        })(),
        // kreisgerade7: the three cases with the coloured name of the line (a rule: the coloured <b> is a parked tag for the phrases)
        [/\$d > r\$: Die Gerade hat <b>keinen<\/b> Punkt mit dem Kreis gemeinsam\. Sie ist eine (<b class="g-lam"[^>]*>)Passante<\/b>\./g,
            (m, b) => '$d > r$: خط مستقیم با دایره <b>هیچ</b> نقطهٔ مشترک ندارد. این خط یک ' + b + 'خط خارجی</b> است.'],
        [/\$d = r\$: Die Gerade hat <b>genau einen<\/b> Punkt \$B\$ mit dem Kreis gemeinsam, den Berührungspunkt\. Sie ist eine (<b class="g-lam">)Tangente<\/b>\. Der Radius (\$\\overline\{MB\}\$) steht senkrecht auf ihr\./g,
            (m, b, r) => '$d = r$: خط مستقیم با دایره <b>پوره یک</b> نقطهٔ مشترک $B$ دارد: نقطهٔ تماس. این خط یک ' + b + 'مماس</b> است. شعاع ' + r + ' بالای آن عمود است.'],
        [/\$d < r\$: Die Gerade schneidet den Kreis in <b>zwei<\/b> Punkten \$S_1\$ und \$S_2\$\. Sie ist eine (<b class="g-cy">)Sekante<\/b>\. Die Strecke (\$\\overline\{S_1S_2\}\$) ist eine <b>Sehne<\/b>, hier etwa (\$[^$]*\$)((?: [\u0600-\u06FF\u200c]+)*) lang\./g,
            (m, b, s, l, u) => '$d < r$: خط مستقیم دایره را در <b>دو</b> نقطهٔ $S_1$ و $S_2$ قطع می‌کند. این خط یک ' + b + 'خط قاطع</b> است. قطعه خط ' + s + ' یک <b>وتر</b> است؛ طول آن این‌جا تقریباً ' + l + u + ' است.'],
        // dreieckkreise7: the sentences with the coloured lines
        [/Die drei (<span class="g-cy">)(?:Mittelsenkrechten|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$U\$\. Er ist von allen drei Ecken gleich weit entfernt:/g,
            (m, a, b) => 'سه ' + a + 'ناصف عمودی' + b + ' یکدیگر را در یک نقطهٔ $U$ قطع می‌کنند. این نقطه از هر سه رأس به یک فاصله است:'],
        [/Die drei (<span class="g-cy">)(?:Winkelhalbierenden|\u0003\d+\u0004)(<\/span>) schneiden sich in einem Punkt \$I\$\. Er hat von allen drei <b>Seiten<\/b> denselben Abstand:/g,
            (m, a, b) => 'سه ' + a + 'ناصف‌الزاویه' + b + ' یکدیگر را در یک نقطهٔ $I$ قطع می‌کنند. این نقطه از هر سه <b>ضلع</b> به یک فاصله است:'],
        // konstruktion7: "SCHRITT 2 VON 5"
        [/SCHRITT (\d+) VON (\d+)/g, 'قدم $1 از $2'],
        // (end prs-6)
    ]
});
