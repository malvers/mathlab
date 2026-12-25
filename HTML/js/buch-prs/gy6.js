/* js/buch-prs/gy6.js — Dari for the widgets of js/buch-gy6.js.
 * Loaded by the Dari editions right after js/buch-gy6.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-4 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy6', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-4 mathegy6-prs:
        // the GY 6 pages load gy6 without gy5, so the gy5 words (prs-2) used here are repeated with the same Dari
        'Zähler': 'صورت', 'Nenner': 'مخرج', 'Kreis': 'دایره', 'Streifen': 'نوار', 'Bild': 'شکل', 'plus': 'به علاوه', 'minus': 'منها',
        'Nächster Schritt': 'قدم بعدی', 'Von vorn': 'از سر', 'Schrägbild': 'تصویر مایل', 'Netz': 'شکل باز شده', 'Figur': 'شکل',
        // bruchbild6: کسر، عدد اعشاری، فیصد؛ اعشاری محدود / متوالی (periodisch = متوالی as TG6)
        'Der Bruch ist eine natürliche Zahl.': 'این کسر یک عدد طبیعی است.',
        // mengen6: ℕ (with 0, as in German schools – said once) and ℚ⁺ «اعداد کسری»; the two buttons write ℕ and ℚ⁺ as letters, not TeX:
        // a button is a flex box, its KaTeX would stand left to right of the Dari words
        'Mengendiagramm: die natürlichen Zahlen liegen innerhalb der gebrochenen Zahlen': 'دیاگرام ست‌ها: اعداد طبیعی داخل اعداد کسری قرار دارند',
        'Richtig.': 'درست است.', 'Noch nicht.': 'هنوز نه.', 'Noch einmal': 'یک بار دیگر',
        'Rechne den Wert aus: Ist das eine ganze Zahl ohne Rest?': 'قیمت آن را حساب کنید: آیا یک عدد تام بدون باقیمانده است؟',
        'Liegt die Zahl vielleicht zwischen zwei natürlichen Zahlen?': 'شاید این عدد بین دو عدد طبیعی قرار دارد؟',
        'in $\\mathbb{N}$ (und damit auch in $\\mathbb{Q}^+$)': 'در ℕ (و به همین دلیل در \u2066ℚ⁺\u2069 هم)',
        'nur in $\\mathbb{Q}^+$': 'فقط در \u2066ℚ⁺\u2069',
        '5 ist eine natürliche Zahl, und jede natürliche Zahl ist auch eine gebrochene Zahl: $5 = \\tfrac51$.':
            '5 یک عدد طبیعی است، و هر عدد طبیعی یک عدد کسری هم است: $5 = \\tfrac51$.',
        '$\\tfrac34$ liegt zwischen 0 und 1. Das ist keine natürliche Zahl.': '$\\tfrac34$ بین 0 و 1 قرار دارد. این عدد طبیعی نیست.',
        '$0{,}5 = \\tfrac12$ liegt zwischen 0 und 1.': '$0{,}5 = \\tfrac12$ بین 0 و 1 قرار دارد.',
        '$\\tfrac{12}{4} = 3$. Der Bruch sieht nur anders aus als die 3.': '$\\tfrac{12}{4} = 3$. این کسر فقط شکل دیگر عدد 3 است.',
        'In der Schule zählt die 0 zu den natürlichen Zahlen.': 'در مکتب‌های آلمان عدد 0 هم از اعداد طبیعی شمرده می‌شود (در بسیاری از کتاب‌ها اعداد طبیعی از 1 شروع می‌شوند).',
        '$2{,}5$ liegt zwischen 2 und 3.': '$2{,}5$ بین 2 و 3 قرار دارد.',
        '$\\tfrac13 = 0{,}\\overline{3}$ liegt zwischen 0 und 1.': '$\\tfrac13 = 0{,}\\overline{3}$ بین 0 و 1 قرار دارد.',
        '$4{,}0 = 4$. Die Null nach dem Komma ändert nichts.': '$4{,}0 = 4$. صفر بعد از علامهٔ اعشاری چیزی را تغییر نمی‌دهد.',
        '$\\tfrac92 = 4{,}5$ liegt zwischen 4 und 5.': '$\\tfrac92 = 4{,}5$ بین 4 و 5 قرار دارد.',
        '$\\mathbb{N}$: die natürlichen Zahlen $0, 1, 2, 3, \\dots$<br>$\\mathbb{Q}^+$: die gebrochenen Zahlen, also alle Zahlen, die man als Bruch $\\tfrac{p}{q}$ schreiben kann.<br>Jede natürliche Zahl ist auch eine gebrochene Zahl: $\\mathbb{N} \\subset \\mathbb{Q}^+$.':
            '$\\mathbb{N}$: اعداد طبیعی $0;\\ 1;\\ 2;\\ 3;\\ \\dots$<br>$\\mathbb{Q}^+$: اعداد کسری، یعنی همهٔ عددهایی که به شکل کسر $\\tfrac{p}{q}$ نوشته می‌شوند.<br>هر عدد طبیعی یک عدد کسری هم است: $\\mathbb{N} \\subset \\mathbb{Q}^+$.',
        // bruchop6: the four operations (به علاوه، منها as gy5; ضرب، تقسیم), steppers, the two pictures
        'mal': 'ضرب', 'durch': 'تقسیم', 'Rechenart': 'عملیه',
        'Zähler 1': 'صورت 1', 'Nenner 1': 'مخرج 1', 'Zähler 2': 'صورت 2', 'Nenner 2': 'مخرج 2',
        'Das Ergebnis wäre kleiner als null.': 'نتیجه از صفر کوچکتر می‌شد.',
        'Für das Bild sind die Zahlen zu groß.': 'عددها برای شکل زیاد بزرگ اند.',
        'Das Bild zeigt nur Brüche bis 1.': 'شکل فقط کسرهای تا 1 را نشان می‌دهد.',
        'Mal null ist null.': 'ضرب در صفر، صفر است.', 'Durch null kann man nicht teilen.': 'بر صفر تقسیم نمی‌شود.',
        '1. Bruch': 'کسر اول', '2. Bruch': 'کسر دوم', 'Ergebnis': 'جواب',
        'Streifenbild der Rechnung': 'شکل نواری محاسبه', 'Rechteckbild: ein Teil von einem Teil': 'شکل مستطیلی: حصه‌ای از یک حصه',
        'Wie oft passt der zweite Bruch in den ersten?': 'کسر دوم چند بار در کسر اول جا می‌شود؟',
        'Zähler mal Zähler, Nenner mal Nenner. Vorher kürzen spart Arbeit.': 'صورت ضرب در صورت، مخرج ضرب در مخرج. اگر پیش از آن اختصار کنید، کار کمتر می‌شود.',
        'Durch einen Bruch teilt man, indem man mit seinem Kehrwert malnimmt.': 'برای تقسیم بر یک کسر، در معکوس آن ضرب می‌کنیم.',
        // vorrang6: the five sums and the steps (a step after «حالا:»); ترتیب عملیه‌ها، «ضرب و تقسیم پیش از جمع و تفریق» as prs-2
        'Punkt vor Strich': 'ضرب و تقسیم پیش از جمع و تفریق', 'Klammern zuerst': 'اول قوس‌ها', 'Mit Komma': 'با علامهٔ اعشاری',
        'Von links nach rechts': 'از چپ به راست', 'Rechenvorteil': 'راه آسان محاسبه', 'Aufgabe': 'سؤال', 'Fertig.': 'تمام شد.',
        'Fertig. Mit der Klammer kommt etwas anderes heraus als ohne.': 'تمام شد. با قوس نتیجهٔ دیگری به دست می‌آید تا بدون قوس.',
        'Fertig. Wer von links rechnet, erhält falsch $6$.': 'تمام شد. کسی که فقط از چپ حساب کند، به اشتباه $6$ به دست می‌آورد.',
        'Jetzt die Strichrechnung.': 'جمع.',
        'Distributivgesetz: $\\tfrac25$ ausklammern.': 'خاصیت توزیعی: $\\tfrac25$ را بیرون از قوس بنویسید.',
        // probieren6: امتحان کردن (einsetzen), صدق کردن (passen, erfüllen)
        'Einsetzen': 'قرار دادن', 'Alle Werte prüfen': 'امتحان همهٔ قیمت‌ها',
        'Zahlenstrahl: grün erfüllt, rot nicht': 'محور اعداد: سبز صدق می‌کند، سرخ نه',
        'Passt.': 'صدق می‌کند.', 'Passt nicht.': 'صدق نمی‌کند.',
        'Probe: Einsetzen ergibt eine wahre Aussage.': 'امتحان: با قرار دادن، یک جملهٔ درست به دست می‌آید.',
        'Die linke Seite ist zu klein.': 'طرف چپ زیاد کوچک است.', 'Die linke Seite ist zu groß.': 'طرف چپ زیاد بزرگ است.',
        // pfeile6: Afghan names (Lena → مریم twice, Tom → علی, Max → فرید); چندقیمتی / یک‌قیمتی / یک به یک; the arrow of a Dari
        // label points to the left (← : from the right word to the left word)
        'Schüler → Vorname': 'شاگرد ← نام', 'Vorname → Schüler': 'نام ← شاگرد', 'Schüler → Sitzplatz': 'شاگرد ← چوکی',
        'Zahl → Teiler': 'عدد ← قاسم‌ها', 'Zahl → Doppeltes': 'عدد ← دو چند', 'Zahl → Rest bei : 3': 'عدد ← باقیمانده در تقسیم بر 3',
        'Lena Berg': 'مریم احمدی', 'Tom Klein': 'علی نوری', 'Lena Roth': 'مریم کریمی', 'Max Vogel': 'فرید رحیمی', 'Lena': 'مریم', 'Max': 'فرید', 'Tom': 'علی',
        'Zuordnung': 'رابطه', 'Platz 1': 'چوکی 1', 'Platz 2': 'چوکی 2', 'Platz 3': 'چوکی 3', 'Platz 4': 'چوکی 4',
        'Welche Art von Zuordnung ist das?': 'این کدام نوع رابطه است؟',
        'mehrdeutig': 'چندقیمتی', 'eindeutig': 'یک‌قیمتی', 'eineindeutig': 'یک به یک',
        'Richtig:': 'درست است:', 'Nicht ganz.': 'نه کاملاً.',
        // darstellung6: به کلمه‌ها، جدول، معادله؛ the axis labels with «به» + the unit
        'Kerze': 'شمع', 'Temperatur': 'درجهٔ حرارت', 'Fahrradverleih': 'کرایهٔ بایسکل', 'Zeile wählen': 'انتخاب یک ستون',
        'Zeit in h': 'وقت به ساعت', 'Höhe in cm': 'ارتفاع به سانتی‌متر', 'Uhrzeit': 'ساعت', 'Temperatur in °C': 'درجهٔ حرارت (°C)',
        'Leihzeit in h': 'وقت کرایه به ساعت', 'Preis in €': 'قیمت به یورو',
        'Wortform:': 'به کلمه‌ها:', 'Tabelle:': 'جدول:', 'Gleichung:': 'معادله:',
        'Keine. Die Temperatur kann man nur messen, nicht ausrechnen.': 'ندارد. درجهٔ حرارت را فقط می‌توان اندازه کرد، نه حساب.',
        // proportional6: متناسب مستقیم / معکوس
        'direkt proportional': 'متناسب مستقیم', 'indirekt proportional': 'متناسب معکوس', 'keins von beiden': 'هیچ‌کدام',
        'Äpfel': 'سیب', 'Kuchen': 'کیک', 'Taxi': 'تکسی',
        'Masse in kg': 'کتله به کیلوگرام', 'Personen': 'تعداد اشخاص', 'Stück pro Person': 'توته برای هر نفر', 'Strecke in km': 'فاصله به کیلومتر',
        // dreisatz6: قاعدهٔ سه‌گانه (the amounts with their unit, "4 Pumpen" → "4 پمپ", are a rule below)
        'Pumpen': 'پمپ‌ها', 'Hefte': 'کتابچه‌ها', 'Futter': 'خوراک', 'Antwort:': 'جواب:',
        '3 kg Äpfel kosten 7,50 €. Wie viel kosten 5 kg?': 'قیمت 3 کیلوگرام سیب 7,50 یورو است. قیمت 5 کیلوگرام چند است؟',
        '4 Pumpen leeren ein Becken in 6 Stunden. Wie lange brauchen 3 Pumpen?': '4 پمپ یک حوض را در 6 ساعت خالی می‌کنند. 3 پمپ چقدر وقت کار دارند؟',
        '5 Hefte kosten 4 €. Wie viel kosten 8 Hefte?': 'قیمت 5 کتابچه 4 یورو است. قیمت 8 کتابچه چند است؟',
        'Ein Futtervorrat reicht für 12 Kaninchen 10 Tage. Wie lange reicht er für 8 Kaninchen?': 'یک ذخیرهٔ خوراک برای 12 خرگوش 10 روز کفایت می‌کند. برای 8 خرگوش چند روز کفایت می‌کند؟',
        '5 kg Äpfel kosten 12,50 €.': 'قیمت 5 کیلوگرام سیب 12,50 یورو است.', '3 Pumpen brauchen 8 Stunden.': '3 پمپ 8 ساعت وقت کار دارند.',
        '8 Hefte kosten 6,40 €.': 'قیمت 8 کتابچه 6,40 یورو است.', 'Für 8 Kaninchen reicht das Futter 15 Tage.': 'خوراک برای 8 خرگوش 15 روز کفایت می‌کند.',
        'Schritt 1: Schreib auf, was du weißt.': 'قدم 1: آنچه را می‌دانید بنویسید.', 'Schritt 3: Rechne auf die gesuchte Menge hoch.': 'قدم 3: از یک واحد به مقدار خواسته‌شده حساب کنید.',
        // winkelsumme6: زوایای داخلی، شکل ثبوت (Beweis = ثبوت, Afghan)
        'Dreieck': 'مثلث', 'Beweisfigur': 'شکل ثبوت', 'Ansicht': 'نما',
        'Dreieck mit seinen Innenwinkeln': 'مثلث با زوایای داخلی آن',
        'Dreieck mit seinen Innenwinkeln und der Parallelen durch C': 'مثلث با زوایای داخلی آن و خط موازی از C',
        'Zieh an den Ecken. Die Winkel ändern sich, ihre Summe bleibt. Die Werte sind auf ganze Grad gerundet.':
            'رأس‌ها را بکشید. زاویه‌ها تغییر می‌کنند، مجموع آن‌ها ثابت می‌ماند. قیمت‌ها تا درجهٔ تام تقریب شده‌اند.',
        // konstruktion6: the Persian cases ض ض ض، ض ز ض، ز ض ز (ض ضلع، ز زاویه), ض ض ز for German SsW (the angle opposite the larger side), ز ز ز
        'sss': 'ض ض ض', 'sws': 'ض ز ض', 'wsw': 'ز ض ز', 'SsW': 'ض ض ز', 'www': 'ز ز ز', 'Gegeben': 'معلوم',
        'Seite $a$': 'ضلع $a$', 'Seite $b$': 'ضلع $b$', 'Seite $c$': 'ضلع $c$',
        'Winkel $\\alpha$': 'زاویهٔ $\\alpha$', 'Winkel $\\beta$': 'زاویهٔ $\\beta$', 'Seite $a$ gegenüber $\\alpha$': 'ضلع $a$ مقابل $\\alpha$',
        'Genau ein Dreieck.': 'پوره یک مثلث.', 'Kein Dreieck.': 'هیچ مثلثی نیست.', 'Zwei Dreiecke.': 'دو مثلث.',
        'Unendlich viele Dreiecke.': 'بی‌نهایت مثلث.',
        'Die Kreise um $A$ mit $r = b$ und um $B$ mit $r = a$ schneiden sich oberhalb von $c$ in genau einem Punkt.':
            'دایره به مرکز $A$ با $r = b$ و دایره به مرکز $B$ با $r = a$ یکدیگر را بالای $c$ در پوره یک نقطه قطع می‌کنند.',
        'Auf dem Schenkel von $\\alpha$ trägt man $b$ ab. Der Endpunkt ist $C$.': 'روی ضلع زاویهٔ $\\alpha$ طول $b$ را جدا می‌کنیم. انجام آن نقطهٔ $C$ است.',
        'Der Kreis um $B$ schneidet den Schenkel zweimal. Die Angaben legen das Dreieck nicht fest.':
            'دایره به مرکز $B$ ضلع زاویه را دو بار قطع می‌کند. این معلومات مثلث را تعیین نمی‌کنند.',
        'Die gegenüberliegende Seite $a$ ist die größere: $a \\geq c$.': 'ضلع مقابل، $a$، بزرگتر است: $a \\geq c$.',
        'Der Kreis berührt den Schenkel nur.': 'دایره ضلع زاویه را فقط لمس می‌کند.',
        'Der Kreis um $B$ erreicht den Schenkel nicht.': 'دایره به مرکز $B$ به ضلع زاویه نمی‌رسد.',
        'Alle haben dieselbe Form, aber verschiedene Größen. Drei Winkel legen kein Dreieck fest.':
            'همه شکل یکسان دارند، اما اندازه‌های مختلف. سه زاویه یک مثلث را تعیین نمی‌کنند.',
        'Den dritten Winkel kennt man ohnehin: $\\gamma = 180^\\circ - \\alpha - \\beta$. Es fehlt eine Länge.':
            'زاویهٔ سوم به هر حال معلوم است: $\\gamma = 180^\\circ - \\alpha - \\beta$. یک طول کم است.',
        // seitenwinkel6: سه چوب
        'Dreieck aus drei Stäben': 'مثلث از سه چوب', 'Die Stäbe ergeben kein Dreieck': 'از این چوب‌ها مثلث ساخته نمی‌شود',
        // flaeche6: شبه معین (Drachenviereck, TG6 TOC; low), قاعده g, ارتفاع h (the letters as the picture draws them)
        'Trapez': 'ذوزنقه', 'Drachenviereck': 'شبه معین',
        'Grundseite $g$': 'قاعدهٔ $g$', 'Höhe $h$': 'ارتفاع $h$', 'Diagonale $e$': 'قطر $e$', 'Diagonale $f$': 'قطر $f$',
        'Zerlegen und verschieben': 'بریدن و جابه‌جا کردن',
        // prisma6: منشور، تصویر مایل، شکل باز شده؛ the letters G, M, O, u of the German book stay (as prs-2 kept A, u, V, O)
        'Dreiecksprisma': 'منشور مثلثی', 'Quader': 'مکعب مستطیل', 'Trapezprisma': 'منشور ذوزنقه‌ای', 'Sechseckprisma': 'منشور شش‌ضلعی',
        'Prisma': 'منشور', 'Grundkante $a$': 'ضلع قاعده $a$', 'Höhe $h$ des Prismas': 'ارتفاع منشور $h$',
        // zufall6: آزمایش، سکه (شیر / خط: a rule), دانهٔ تاس (a rule: "Würfel" is also the cube), چرخ بخت; فریکونسی مطلق / نسبی
        'Münze': 'سکه', 'Glücksrad': 'چرخ بخت', 'Versuch': 'آزمایش', 'Rot': 'سرخ', 'Grün': 'سبز',
        '1-mal': '1 بار', '10-mal': '10 بار', '100-mal': '100 بار', 'Löschen': 'پاک کردن',
        'Säulendiagramm der relativen Häufigkeiten': 'دیاگرام ستونی فریکونسی‌های نسبی',
        'absolut': 'مطلق', 'relativ': 'نسبی', 'in %': 'به ٪',
        // kreisdiagramm6: the survey «چطور به مکتب می‌آیید؟»
        'zu Fuß': 'پیاده', 'Fahrrad': 'بایسکل', 'Bus oder Bahn': 'بس یا ریل', 'Auto': 'موتر', 'Anteil': 'حصه', 'Winkel': 'زاویه', 'zusammen': 'مجموع',
        // vierecke6: خانهٔ چهارضلعی‌ها; متوازی الاضلاع as os6.js (prs-1); معین (Raute), شبه معین (Drachenviereck)
        'Quadrat': 'مربع', 'Raute': 'معین', 'Viereck': 'چهارضلعی', 'Parallelogramm': 'متوازی الاضلاع', 'Rechteck': 'مستطیل',
        'gleichschenkliges Trapez': 'ذوزنقهٔ متساوی‌الساقین', 'gleichschenklige Trapez': 'ذوزنقهٔ متساوی‌الساقین', 'Haus der Vierecke': 'خانهٔ چهارضلعی‌ها',
        'parallele Seiten': 'ضلع‌های موازی', 'gleich lange Seiten': 'ضلع‌های هم‌طول', 'rechte Winkel': 'زاویه‌های قایمه', 'Symmetrieachsen': 'محورهای تناظر',
        'Diagonalen halbieren sich': 'قطرها یکدیگر را نصف می‌کنند', 'Diagonalen senkrecht': 'قطرها عمود بر هم', 'Diagonalen gleich lang': 'قطرها هم‌طول',
        '2 Paare': '2 جوره', '1 Paar': '1 جوره', 'alle vier': 'هر چهار', 'je zwei gegenüber': 'هر دو ضلع مقابل', 'keine nötig': 'لازم نیست',
        'keins nötig': 'لازم نیست', 'die beiden Schenkel': 'هر دو ساق', 'je zwei benachbarte': 'هر دو ضلع مجاور',
        'nur eine die andere': 'فقط یکی دیگری را', 'mindestens 1': 'دست کم 1', 'ja': 'بلی', 'nein': 'نخیر',
        'Das <b>Viereck</b> steht ganz unten: Es braucht nur vier Ecken und vier Seiten, sonst nichts.':
            '<b>چهارضلعی</b> در پایین‌ترین جای قرار دارد: فقط چهار رأس و چهار ضلع لازم دارد، دیگر هیچ.',
        'Tipp auf ein Viereck im Haus. Was weiter unten steht, ist allgemeiner, was weiter oben steht, hat mehr Eigenschaften.':
            'روی یک چهارضلعی در خانه بزنید. آنچه پایین‌تر است عمومی‌تر است، آنچه بالاتر است خواص بیشتری دارد.',
        // sieb6 and primfaktor6: ب.ق.م = بزرگترین قاسم مشترک, ک.م.م = کوچکترین مضرب مشترک (the abbreviations: low)
        'Nächste Primzahl': 'عدد اولیهٔ بعدی', 'Alle Schritte': 'همهٔ قدم‌ها',
        '1 ist keine Primzahl: Sie hat nur einen Teiler. Tipp auf „Nächste Primzahl“.': '1 عدد اولیه نیست: فقط یک قاسم دارد. روی «عدد اولیهٔ بعدی» بزنید.',
        'Vielfache von 2': 'مضرب‌های 2', 'von 3': 'مضرب‌های 3', 'von 5': 'مضرب‌های 5', 'von 7': 'مضرب‌های 7',
        'ggT': 'ب.ق.م', 'kgV': 'ک.م.م',
        // linien6: ناصف عمودی، ناصف الزاویه، ارتفاع، میانه (the points keep U, I, H, S as the widget draws them)
        'Mittelsenkrechten': 'ناصف‌های عمودی', 'Winkelhalbierende': 'ناصف‌الزاویه‌ها', 'Höhen': 'ارتفاع‌ها', 'Seitenhalbierende': 'میانه‌ها', 'Linien': 'خطوط',
        // (end prs-4)

        // book prs-7 mathe8-prs:
        // (end prs-7)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-4 mathegy6-prs:
        // bruchbild6
        ['Bruch: $', 'کسر: $'], ['Dezimalzahl: $', 'عدد اعشاری: $'], ['Prozent: $', 'فیصد: $'],
        ['Der gekürzte Nenner ', 'مخرج اختصارشده، '],
        [' hat nur die Primfaktoren 2 und 5. Erweitern mit $', '، فقط اجزای ضربی اولیهٔ 2 و 5 را دارد. توسیع با $'],
        ['. Die Dezimalzahl <b>bricht ab</b>.', '. عدد اعشاری <b>محدود</b> است.'],
        ['$ enthält den Primfaktor $', '$، جزء ضربی اولیهٔ $'],
        ['$. Auf 10, 100, 1000 … kann man nicht erweitern: Die Dezimalzahl ist <b>periodisch</b>.', '$ را دارد. به 10، 100، 1000 … توسیع نمی‌شود: عدد اعشاری <b>متوالی</b> است.'],
        // mengen6: "$5 \\in \\mathbb{Q}^+$ و $5 \\in \\mathbb{N}$", "…، اما $x \\notin \\mathbb{N}$"
        ['$ und $', '$ و $'], [', aber $', '، اما $'],
        // bruchop6
        ['$: Bei den gebrochenen Zahlen geht diese Subtraktion nicht. Negative Zahlen lernst du in Klasse 7 kennen.',
            '$: در اعداد کسری این تفریق ممکن نیست. اعداد منفی را در صنف 7 یاد می‌گیرید.'],
        ['Hauptnenner: $', 'مخرج مشترک: $'], ['$ (das kleinste gemeinsame Vielfache von $', '$ (کوچکترین مضرب مشترک $'],
        ['$: Wie oft passt nichts in etwas? Diese Frage hat keine Antwort. Durch $0$ teilt man nie.',
            '$: «هیچ» چند بار در چیزی جا می‌شود؟ این سؤال جواب ندارد. هیچ وقت بر $0$ تقسیم نمی‌کنیم.'],
        // vorrang6
        ['<b>Jetzt:</b> ', '<b>حالا:</b> '], ['Punktrechnung zuerst: $', 'اول ضرب: $'], ['Hauptnenner 4: $', 'مخرج مشترک 4: $'],
        ['Die Klammer zuerst: $', 'اول قوس: $'], ['Punkt vor Strich: $', 'ضرب پیش از تفریق: $'],
        ['Zwei Punktrechnungen: die linke zuerst. $', 'تقسیم و ضرب: اول آنچه طرف چپ است. $'],
        ['Fertig. Ohne Ausklammern: $', 'تمام شد. بدون بیرون نوشتن از قوس: $'], ['$, mehr Arbeit.', '$، کار بیشتر.'],
        // probieren6: "$x = 2$: $… = …$، و $… < …$"
        [', und $', '، و $'], ['Es passen: ', 'صدق می‌کنند: '], ['Bisher passt keiner.', 'تا حال هیچ‌کدام صدق نمی‌کند.'],
        // pfeile6: the picture's aria label, the reasons
        ['Pfeildarstellung: ', 'نمایش با تیرها: '],
        ['Schüler → Vorname', 'شاگرد ← نام'], ['Vorname → Schüler', 'نام ← شاگرد'], ['Schüler → Sitzplatz', 'شاگرد ← چوکی'],
        ['Zahl → Teiler', 'عدد ← قاسم‌ها'], ['Zahl → Doppeltes', 'عدد ← دو چند'], ['Zahl → Rest bei : 3', 'عدد ← باقیمانده در تقسیم بر 3'],
        ['Von jedem Element links geht genau ein Pfeil aus, und rechts kommt bei jedem genau ein Pfeil an. Auch rückwärts ist die Zuordnung eindeutig.',
            'از هر عنصر طرف چپ پوره یک تیر بیرون می‌رود، و به هر عنصر طرف راست پوره یک تیر می‌رسد. رابطه به طرف معکوس هم یک‌قیمتی است.'],
        ['Von jedem Element links geht genau ein Pfeil aus. ', 'از هر عنصر طرف چپ پوره یک تیر بیرون می‌رود. '],
        ['<b>mehrdeutig:</b> von einem Element gehen mehrere Pfeile aus. <b>eindeutig:</b> von jedem genau einer. <b>eineindeutig:</b> eindeutig, und auch rückwärts eindeutig.',
            '<b>چندقیمتی:</b> از یک عنصر چند تیر بیرون می‌رود. <b>یک‌قیمتی:</b> از هر عنصر پوره یک تیر. <b>یک به یک:</b> یک‌قیمتی، و به طرف معکوس هم یک‌قیمتی.'],
        // darstellung6
        ['An einem Herbsttag wird alle zwei Stunden die Temperatur gemessen.', 'در یک روز خزان، هر دو ساعت یک بار درجهٔ حرارت اندازه می‌شود.'],
        ['Ein Fahrrad kostet 3 € pro Stunde Leihzeit.', 'کرایهٔ یک بایسکل برای هر ساعت 3 یورو است.'],
        ['Diagramm: ', 'دیاگرام: '], ['Gewählt: ', 'انتخاب شده: '],
        ['Die Kerze brennt gleichmäßig, auch zwischen den vollen Stunden. Darum darf man die Punkte mit einer Linie verbinden.',
            'شمع به طور یکنواخت می‌سوزد، بین ساعت‌های پوره هم. به همین دلیل نقطه‌ها را می‌توان با یک خط وصل کرد.'],
        ['Die gestrichelte Linie verbindet nur die Messpunkte. Was dazwischen geschah, weiß man nicht genau.',
            'خط نقطه‌چین فقط نقطه‌های اندازه‌گیری را وصل می‌کند. آنچه در بین آن‌ها شده است، دقیق معلوم نیست.'],
        ['Abgerechnet wird nur nach ganzen Stunden, darum gibt es nur einzelne Punkte.', 'پول فقط برای ساعت‌های پوره گرفته می‌شود، به همین دلیل فقط نقطه‌های جدا جدا هستند.'],
        // proportional6
        ['Graph der Zuordnung ', 'گراف رابطهٔ '],
        ['Äpfel: 1 kg kostet 2,50 €', 'سیب: قیمت 1 کیلوگرام 2,50 یورو'], ['24 Stück Kuchen werden gerecht verteilt', '24 توته کیک به طور مساوی تقسیم می‌شود'],
        ['Taxi: 3 € Grundgebühr und 2 € pro km', 'تکسی: 3 یورو کرایهٔ ثابت و 2 یورو برای هر کیلومتر'], ['. Zieh den gelben Punkt.', '. نقطهٔ زرد را بکشید.'],
        ['Der Quotient $y : x$ ist immer $2{,}5$: <b>direkt proportional</b>. Der Graph ist eine Gerade durch den Ursprung.',
            'خارج قسمت $y \\div x$ همیشه $2{,}5$ است: <b>متناسب مستقیم</b>. گراف یک خط مستقیم است که از مبدأ می‌گذرد.'],
        ['Das Produkt $x \\cdot y$ ist immer $24$: <b>indirekt proportional</b>. Doppelt so viele Personen, halb so viel Kuchen.',
            'حاصل ضرب $x \\cdot y$ همیشه $24$ است: <b>متناسب معکوس</b>. اشخاص دو چند، کیک برای هر نفر نصف.'],
        ['Je mehr Kilometer, desto teurer. Aber der Quotient ändert sich: <b>nicht proportional</b>. Die Gerade geht nicht durch den Ursprung.',
            'هر قدر کیلومتر بیشتر، همان قدر قیمت‌تر. اما خارج قسمت تغییر می‌کند: <b>متناسب نیست</b>. خط مستقیم از مبدأ نمی‌گذرد.'],
        // dreisatz6
        ['Schritt 2: Rechne auf eins zurück. ', 'قدم 2: به یک واحد برگردید. '],
        ['direkt proportional: Beide Seiten werden mit derselben Zahl gerechnet.', 'تناسب مستقیم: هر دو طرف با همان عدد حساب می‌شوند.'],
        ['indirekt proportional: Rechts wird umgekehrt gerechnet. Aus „: 4“ links wird „· 4“ rechts.',
            'تناسب معکوس: طرف راست برعکس حساب می‌شود. «÷ 4» در طرف چپ، در طرف راست «× 4» می‌شود.'],
        // winkelsumme6
        ["Die gestrichelte Linie ist parallel zu $\\overline{AB}$. $\\alpha'$ und $\\alpha$ sind Wechselwinkel an Parallelen, also gleich groß. Ebenso $\\beta'$ und $\\beta$. ",
            "خط نقطه‌چین با $\\overline{AB}$ موازی است. $\\alpha'$ و $\\alpha$ زاویه‌های متبادله در خطوط موازی اند، پس با هم مساوی اند. همچنین $\\beta'$ و $\\beta$. "],
        ["Zusammen mit $\\gamma$ bilden $\\alpha'$ und $\\beta'$ einen gestreckten Winkel: $180^\\circ$.", "$\\alpha'$ و $\\beta'$ همراه با $\\gamma$ یک زاویهٔ مستقیمه می‌سازند: $180^\\circ$."],
        // konstruktion6: the theorems of congruence (قضیهٔ انطباق), the sentences with a computed number
        ['<b>Kongruenzsatz sss:</b> Wenn zwei Dreiecke in allen drei Seiten übereinstimmen, dann sind sie kongruent.',
            '<b>قضیهٔ انطباق ض ض ض:</b> اگر هر سه ضلع دو مثلث با هم مساوی باشند، آن دو مثلث انطباق‌پذیر اند.'],
        ['<b>Kongruenzsatz sws:</b> Wenn zwei Dreiecke in zwei Seiten und dem eingeschlossenen Winkel übereinstimmen, dann sind sie kongruent.',
            '<b>قضیهٔ انطباق ض ز ض:</b> اگر دو ضلع و زاویهٔ بین آن‌ها در دو مثلث با هم مساوی باشند، آن دو مثلث انطباق‌پذیر اند.'],
        ['<b>Kongruenzsatz wsw:</b> Wenn zwei Dreiecke in einer Seite und den beiden anliegenden Winkeln übereinstimmen, dann sind sie kongruent.',
            '<b>قضیهٔ انطباق ز ض ز:</b> اگر یک ضلع و دو زاویهٔ مجاور آن در دو مثلث با هم مساوی باشند، آن دو مثلث انطباق‌پذیر اند.'],
        ['<b>Kongruenzsatz SsW:</b> Wenn zwei Dreiecke in zwei Seiten und dem Winkel übereinstimmen, der der <b>größeren</b> Seite gegenüberliegt, dann sind sie kongruent.',
            '<b>قضیهٔ انطباق ض ض ز:</b> اگر دو ضلع و زاویهٔ مقابل ضلع <b>بزرگتر</b> در دو مثلث با هم مساوی باشند، آن دو مثلث انطباق‌پذیر اند.'],
        ['Die freien Schenkel der Winkel schneiden sich in $C$. ', 'ضلع‌های آزاد زاویه‌ها یکدیگر را در $C$ قطع می‌کنند. '],
        ['. Für $\\gamma$ bleibt nichts übrig, die Schenkel laufen auseinander.', '. برای $\\gamma$ چیزی باقی نمی‌ماند، ضلع‌ها از هم دور می‌شوند.'],
        ['Die Kreise berühren sich nur auf der längsten Seite.', 'دایره‌ها یکدیگر را فقط روی درازترین ضلع لمس می‌کنند.'],
        ['Die Kreise treffen sich nicht.', 'دایره‌ها به هم نمی‌رسند.'],
        // seitenwinkel6
        ['Alle Seiten gleich lang: alle Winkel $60^\\circ$. ', 'همهٔ ضلع‌ها هم‌طول اند: همهٔ زاویه‌ها $60^\\circ$. '],
        ['Zwei Seiten sind gleich lang: Das Dreieck ist gleichschenklig, und die Basiswinkel sind gleich groß.',
            'دو ضلع هم‌طول اند: مثلث متساوی‌الساقین است، و زوایای قاعده با هم مساوی اند.'],
        ['Die beiden kürzeren Stäbe sind zusammen genau so lang wie der längste: Sie liegen flach auf ihm. Das ist kein Dreieck.',
            'دو چوب کوتاه‌تر روی هم پوره به اندازهٔ درازترین چوب اند: هموار روی آن قرار می‌گیرند. این مثلث نیست.'],
        ['Die beiden kürzeren Stäbe reichen nicht bis zueinander, egal wie man sie dreht.', 'دو چوب کوتاه‌تر به هم نمی‌رسند، هر طوری که آن‌ها را بچرخانید.'],
        [' <b>Dreiecksungleichung:</b> Zwei Seiten zusammen müssen immer länger sein als die dritte.', ' <b>نامساوات مثلث:</b> دو ضلع روی هم همیشه باید از ضلع سوم درازتر باشند.'],
        // flaeche6: the picture's name and the four explanations
        ['Parallelogramm: zerlegen und verschieben', 'متوازی الاضلاع: بریدن و جابه‌جا کردن'], ['Dreieck: zerlegen und verschieben', 'مثلث: بریدن و جابه‌جا کردن'],
        ['Trapez: zerlegen und verschieben', 'ذوزنقه: بریدن و جابه‌جا کردن'], ['Drachenviereck: zerlegen und verschieben', 'شبه معین: بریدن و جابه‌جا کردن'],
        ['Das abgeschnittene Dreieck rückt nach rechts. Aus dem Parallelogramm wird ein Rechteck mit derselben Grundseite und derselben Höhe.',
            'مثلث بریده‌شده به طرف راست می‌رود. متوازی الاضلاع به یک مستطیل با همان قاعده و همان ارتفاع تبدیل می‌شود.'],
        ['Eine Kopie des Dreiecks dreht sich um die Mitte einer Seite. Zusammen ergeben beide ein Parallelogramm. Das Dreieck ist die Hälfte davon.',
            'یک کاپی مثلث به دور وسط یک ضلع دوران می‌کند. هر دو با هم یک متوازی الاضلاع می‌سازند. مثلث نصف آن است.'],
        ['Eine Kopie des Trapezes dreht sich um die Mitte eines Schenkels. Zusammen ergeben beide ein Parallelogramm mit der Grundseite $a + c$.',
            'یک کاپی ذوزنقه به دور وسط یک ساق دوران می‌کند. هر دو با هم یک متوازی الاضلاع با قاعدهٔ $a + c$ می‌سازند.'],
        ['Die vier Dreiecke im Drachen klappen nach außen. Sie füllen das Rechteck aus den beiden Diagonalen genau zur Hälfte.',
            'چهار مثلث شبه معین به بیرون برگشتانده می‌شوند. آن‌ها مستطیلی را که ضلع‌هایش دو قطر اند، پوره تا نصف پر می‌کنند.'],
        // prisma6: the four result lines (the unit has already left the formula: rule below or gy5), the explanations
        ['Grundfläche $G ', 'مساحت قاعده $G '], [', Umfang der Grundfläche $u ', '، محیط قاعده $u '],
        ['Mantel $M = u \\cdot h ', 'مساحت جانبی $M = u \\cdot h '],
        ['Oberfläche $O = 2 \\cdot G + M ', 'مساحت سطوح $O = 2 \\cdot G + M '],
        ['Volumen $V = G \\cdot h ', 'حجم $V = G \\cdot h '],
        ['Kavalierperspektive: Die Grundfläche liegt vorn in wahrer Größe. Die Kanten nach hinten laufen unter $45^\\circ$ und sind halb so lang. Verdeckte Kanten sind gestrichelt.',
            'تصویر مایل: قاعده در پیش‌رو به اندازهٔ حقیقی است. ضلع‌هایی که به عقب می‌روند، زیر زاویهٔ $45^\\circ$ و به نصف طول رسم می‌شوند. ضلع‌های پنهان نقطه‌چین اند.'],
        ['Das Netz besteht aus den beiden Grundflächen und dem Mantel. Der Mantel ist ein Rechteck: so breit wie der Umfang $u$, so hoch wie $h$.',
            'شکل باز شده از دو قاعده و سطح جانبی ساخته می‌شود. سطح جانبی یک مستطیل است: عرض آن به اندازهٔ محیط $u$ و ارتفاع آن به اندازهٔ $h$.'],
        // zufall6
        ['Relative Häufigkeit = absolute Häufigkeit : Anzahl der Versuche. Die gestrichelte Linie zeigt die Chance',
            'فریکونسی نسبی = فریکونسی مطلق ÷ تعداد آزمایش‌ها. خط نقطه‌چین احتمال را نشان می‌دهد'],
        [' (Rot ist das halbe Rad, Blau ein Drittel, Grün ein Sechstel)', ' (سرخ نصف چرخ است، آبی یک سوم، سبز یک ششم)'],
        ['. Je mehr Versuche, desto näher kommen die Säulen meistens heran.', '. هر قدر آزمایش‌ها بیشتر باشند، ستون‌ها معمولاً به آن نزدیک‌تر می‌شوند.'],
        // kreisdiagramm6: picture, survey, the angle sentence, the aria labels of the steppers ("zu Fuß kleiner")
        ['Kreisdiagramm: Wie kommst du zur Schule?', 'دیاگرام دایره‌ای: چطور به مکتب می‌آیید؟'],
        ['Umfrage in einer Klasse: Wie kommst du zur Schule?', 'سروی در یک صنف: چطور به مکتب می‌آیید؟'],
        ['Winkel = Anteil · 360°. ', 'زاویه = حصه × 360°. '], ['Eine Person entspricht hier $', 'در این‌جا یک نفر برابر است با $'],
        ['zu Fuß größer', 'پیاده بیشتر'], ['zu Fuß kleiner', 'پیاده کمتر'], ['Fahrrad größer', 'بایسکل بیشتر'], ['Fahrrad kleiner', 'بایسکل کمتر'],
        ['Bus oder Bahn größer', 'بس یا ریل بیشتر'], ['Bus oder Bahn kleiner', 'بس یا ریل کمتر'], ['Auto größer', 'موتر بیشتر'], ['Auto kleiner', 'موتر کمتر'],
        // titelbildgy6
        ['Titelbild: ein Kreis mit drei farbigen Achteln, die Primzahlen bis 30 als leuchtende Punkte, ein Dreieck mit seinen drei Winkeln und der Parallelen durch die Spitze, ein Dreiecksprisma im Schrägbild',
            'تصویر جلد: یک دایره با سه حصهٔ هشتم رنگی، اعداد اولیه تا 30 به شکل نقطه‌های روشن، یک مثلث با سه زاویهٔ آن و خط موازی از رأس، یک منشور مثلثی در تصویر مایل'],
        // sieb6: the picture's name
        ['Sieb des Eratosthenes: die Zahlen von 1 bis 100', 'غربال اراتوستن: عددهای 1 تا 100'],
        // primfaktor6: the two inputs, the prime case, the explanation and the hint for a wrong input
        ['Zahl $a$ ', 'عدد $a$ '], ['Zahl $b$ ', 'عدد $b$ '],
        ['$ ist eine <b>Primzahl</b>.', '$ <b>عدد اولیه</b> است.'],
        ['Der ggT besteht aus den Primfaktoren, die in <b>beiden</b> Zerlegungen vorkommen. Das kgV enthält jeden Primfaktor so oft, wie er <b>höchstens</b> vorkommt. ',
            'ب.ق.م از اجزای ضربی اولیه‌ای ساخته می‌شود که در <b>هر دو</b> تجزیه هستند. ک.م.م هر جزء ضربی اولیه را به تعداد <b>بیشترین</b> تکرار آن دارد. '],
        ['Damit kürzt man: $', 'با آن کسر را اختصار می‌کنیم: $'],
        ['Die beiden Zahlen haben keinen gemeinsamen Teiler außer 1.', 'این دو عدد به جز 1 قاسم مشترک ندارند.'],
        ['Gib für $a$ eine natürliche Zahl von 2 bis 9999 ein.', 'برای $a$ یک عدد طبیعی از 2 تا 9999 بنویسید.'],
        ['Gib für $b$ eine natürliche Zahl von 2 bis 9999 ein.', 'برای $b$ یک عدد طبیعی از 2 تا 9999 بنویسید.'],
        // linien6: the aria label and the explanations
        ['Dreieck mit seinen Mittelsenkrechten', 'مثلث با ناصف‌های عمودی آن'], ['Dreieck mit seinen Winkelhalbierende', 'مثلث با ناصف‌الزاویه‌های آن'],
        ['Dreieck mit seinen Höhen', 'مثلث با ارتفاع‌های آن'], ['Dreieck mit seinen Seitenhalbierende', 'مثلث با میانه‌های آن'],
        ['Jeder Punkt der Mittelsenkrechten ist von den beiden Ecken gleich weit entfernt. Ihr Schnittpunkt $U$ ist von <b>allen drei Ecken</b> gleich weit entfernt: der Mittelpunkt des Umkreises.',
            'هر نقطهٔ ناصف عمودی از دو رأس به یک فاصله است. نقطهٔ تقاطع آن‌ها، $U$، از <b>هر سه رأس</b> به یک فاصله است: مرکز دایرهٔ محیطی.'],
        [' Bei einem stumpfwinkligen Dreieck liegt $U$ außerhalb.', ' در مثلث منفرجه‌الزاویه $U$ بیرون مثلث است.'],
        [' Beim rechtwinkligen Dreieck liegt $U$ genau auf der längsten Seite.', ' در مثلث قایم‌الزاویه $U$ پوره روی درازترین ضلع است.'],
        [' Bei einem spitzwinkligen Dreieck liegt $U$ innen.', ' در مثلث حاده‌الزاویه $U$ داخل مثلث است.'],
        ['Jeder Punkt einer Winkelhalbierenden ist von den beiden Schenkeln gleich weit entfernt. Ihr Schnittpunkt $I$ ist von <b>allen drei Seiten</b> gleich weit entfernt: der Mittelpunkt des Inkreises. Er liegt immer innen.',
            'هر نقطهٔ ناصف‌الزاویه از دو ضلع زاویه به یک فاصله است. نقطهٔ تقاطع آن‌ها، $I$، از <b>هر سه ضلع</b> به یک فاصله است: مرکز دایرهٔ محاطی. این نقطه همیشه داخل مثلث است.'],
        ['Eine Höhe ist das Lot von einer Ecke auf die gegenüberliegende Seite. Die drei Höhen schneiden sich in einem Punkt $H$.',
            'ارتفاع عمودی است که از یک رأس بر ضلع مقابل آن رسم می‌شود. سه ارتفاع یکدیگر را در یک نقطه، $H$، قطع می‌کنند.'],
        [' Beim stumpfwinkligen Dreieck liegt $H$ außerhalb: Man muss die Seiten verlängern (gestrichelt).', ' در مثلث منفرجه‌الزاویه $H$ بیرون مثلث است: ضلع‌ها را باید امتداد داد (نقطه‌چین).'],
        [' Beim rechtwinkligen Dreieck ist $H$ die Ecke mit dem rechten Winkel.', ' در مثلث قایم‌الزاویه $H$ همان رأس زاویهٔ قایمه است.'],
        ['Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der gegenüberliegenden Seite. Ihr Schnittpunkt $S$ ist der Schwerpunkt: Ein Dreieck aus Pappe kann man dort auf einer Nadelspitze balancieren.',
            'میانه یک رأس را به وسط ضلع مقابل آن وصل می‌کند. نقطهٔ تقاطع میانه‌ها، $S$، مرکز ثقل است: یک مثلث از مقوا را می‌توان در آن نقطه روی نوک یک سوزن نگه داشت.'],
        // (end prs-4)

        // book prs-7 mathe8-prs:
        // (end prs-7)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-4 mathegy6-prs:
        // the units of the widgets on the GY 6 pages (no gy5 there; on the OS pages the gy5 rule of prs-2 has done it already):
        // "4,5 cm" → "4,5 سانتی‌متر", and in TeX the unit leaves the formula: "$A = … = 12\,\text{cm}^2$" → "$A = … = 12\,$ سانتی‌متر مربع"
        ...(() => {
            const U = { 'mm': 'ملی‌متر', 'cm': 'سانتی‌متر', 'dm': 'دسی‌متر', 'km': 'کیلومتر', 'm': 'متر' };
            const pw = p => p === '²' || p === '^2' ? ' مربع' : p === '³' || p === '^3' ? ' مکعب' : '';
            return [
                // the value of a slider ("4,5 cm", konstruktion6, flaeche6, prisma6) stays on one line: no-break space before the unit
                [/^([\d,]+) (?:(mm|cm|dm|km|m)|(ملی‌متر|سانتی‌متر|دسی‌متر|کیلومتر|متر))$/, (m, n, u, d) => n + '\u00a0' + (u ? U[u] : d)],
                [/\$([^$]*?\\text\{ ?(?:mm|cm|dm|km|m)\}[^$]*)\$/g, (m, body) => {
                    let last = null;
                    body = body.replace(/\s*(?:\\,)?\s*\\text\{ ?(mm|cm|dm|km|m)\}(\^[23])?/g, (x, u, p) => { last = U[u] + pw(p); return ''; });
                    return '$' + body + '$ ' + last;
                }],
                [/(\d) (mm|cm|dm|km|m)([²³]?)(?![A-Za-zÄÖÜäöüß0-9²³/])(?! ?-?\d)/g, (m, d, u, p) => d + ' ' + U[u] + pw(p)],
            ];
        })(),
        // the steppers' aria labels: "Zähler kleiner" → "صورت کمتر", "erster Nenner größer" → "مخرج اول بیشتر"
        [/^(erster |zweiter )?(Zähler|Nenner)( [12])? (kleiner|größer)$/, (m, o, w, k, d) => (w === 'Zähler' ? 'صورت' : 'مخرج') +
            (o ? (o === 'erster ' ? ' اول' : ' دوم') : '') + (k || '') + (d === 'kleiner' ? ' کمتر' : ' بیشتر')],
        // bruchbild6: the picture's name and the sentence for zero parts
        [/Bild des Bruches (\d+) durch (\d+)/g, (m, z, n) => 'شکل کسر ' + z + '/' + n],
        [/Null Teile von (\d+) sind nichts: \$0\$\./g, (m, n) => 'صفر حصه از ' + n + ' هیچ است: $0$.'],
        // bruchbild6, the percent: the TeX "\,\%" stays (notation.md)
        // mengen6: the question and the end
        [/Zahl (\d+) von (\d+): Wohin gehört <b>(\$[^$]*\$)<\/b>\?/g, (m, i, n, x) => 'عدد ' + i + ' از ' + n + ': <b>' + x + '</b> به کجا تعلق دارد؟'],
        [/Alle Zahlen sind einsortiert, (\d+) von (\d+) gleich beim ersten Versuch richtig/g, (m, k, n) => 'همهٔ عددها جای خود را یافتند، ' + k + ' از ' + n + ' در کوشش اول درست'],
        [/Alle Zahlen sind einsortiert/g, 'همهٔ عددها جای خود را یافتند'],
        // bruchop6: the steps of the sums, the green cells of the product, the division "… بار جا می‌شود", ÷ between two fractions
        [/Erst gleichnamig machen, dann die Zähler (addieren|subtrahieren)\. Der Nenner bleibt\./g,
            (m, v) => 'اول کسرها را هم‌مخرج کنید، بعد صورت‌ها را ' + (v === 'addieren' ? 'جمع' : 'تفریق') + ' کنید. مخرج تغییر نمی‌کند.'],
        [/<span class="g-phi">[^<]*<\/span>: \$(\d+)\$ von \$(\d+)\$ Kästchen\. Das ist \$([^$]*)\$ von \$([^$]*)\$\./g, (m, k, n, a, b) =>
            '<span class="g-phi">سبز</span>: $' + k + '$ خانه از $' + n + '$ خانه. این $' + a + '$ از $' + b + '$ است.'],
        [/\$([^$]*)\$ passt \$([^$]*)\$-mal in \$([^$]*)\$\./g, (m, a, k, b) => '$' + a + '$، $' + k + '$ بار در $' + b + '$ جا می‌شود.'],
        [/(\\tfrac\{\d+\}\{\d+\}) : (\\tfrac\{\d+\}\{\d+\})/g, '$1 \\div $2'],
        // proportional6: the head of the quotient column, ÷ as in the text (y ÷ x)
        [/<th>\$y : x\$<\/th>/g, '<th>$y \\div x$</th>'],
        // vorrang6, probieren6: ÷ in the sums of the widgets
        [/3\{,\}6 : 0\{,\}4/g, '3{,}6 \\div 0{,}4'], [/36 : 4 = 9/g, '36 \\div 4 = 9'], [/\$12 : /g, '$12 \\div '],
        // probieren6: the inequalities and the count of the values tried
        [/Gesucht sind alle Zahlen, für die die linke Seite (kleiner|größer) als (\$[^$]*\$) ist\./g, (m, r, x) =>
            'همهٔ عددهایی خواسته شده‌اند که برای آن‌ها طرف چپ از ' + x + ' ' + (r === 'kleiner' ? 'کوچکتر' : 'بزرگتر') + ' است.'],
        [/Geprüft: (\d+) von (\d+) Werten\. /g, (m, k, n) => 'امتحان شده: ' + k + ' از ' + n + ' قیمت. '],
        // pfeile6: the type and the reasons ("از «مریم» 2 تیر بیرون می‌رود"), with the Afghan name of Lena
        [/Die Zuordnung ist (mehrdeutig|eindeutig, aber nicht eineindeutig|eineindeutig)\. /g, (m, k) => 'این رابطه ' +
            ({ 'mehrdeutig': 'چندقیمتی است', 'eindeutig, aber nicht eineindeutig': 'یک‌قیمتی است، اما یک به یک نیست', 'eineindeutig': 'یک به یک است' })[k] + '. '],
        [/Von „([^“]+)“ gehen (\d+) Pfeile aus\./g, (m, x, n) => 'از «' + ({ 'Lena': 'مریم' }[x] || x) + '» ' + n + ' تیر بیرون می‌رود.'],
        [/Bei „([^“]+)“ kommen aber (\d+) Pfeile an, rückwärts ist die Zuordnung also nicht eindeutig\./g, (m, x, n) => 'اما به «' + ({ 'Lena': 'مریم' }[x] || x) + '» ' +
            n + ' تیر می‌رسد، پس رابطه به طرف معکوس یک‌قیمتی نیست.'],
        // darstellung6: the candle (also after the gy5 unit rule), "انتخاب شده: ساعت 12 ← درجهٔ حرارت 14." (a Latin pair t 2 → h 15 keeps →)
        [/Eine Kerze ist 20 (?:cm|سانتی‌متر) hoch\. Jede Stunde brennt sie 2,5 (?:cm|سانتی‌متر) herunter\./g, 'یک شمع 20 سانتی‌متر ارتفاع دارد. هر ساعت 2,5 سانتی‌متر از آن می‌سوزد.'],
        [/Gewählt: Uhrzeit (\S+) → Temperatur /g, 'Gewählt: ساعت $1 ← درجهٔ حرارت '],
        // dreisatz6: the amounts with their unit ("4 پمپ", "10 روز", "6 ساعت", "3 کیلوگرام", "4 یورو"), ÷ and × in the steps
        [/>([\d.,]+) (Pumpen|Hefte|Kaninchen|Tage|kg|h|€)</g, (m, n, u) => '>' + n + ' ' + ({ 'Pumpen': 'پمپ', 'Hefte': 'کتابچه', 'Kaninchen': 'خرگوش',
            'Tage': 'روز', 'kg': 'کیلوگرام', 'h': 'ساعت', '€': 'یورو' })[u] + '<'],
        [/(<span class="g6-ds-op">↓ )([:·]) /g, (m, a, o) => a + (o === '·' ? '× ' : '÷ ')],
        // konstruktion6: the sentence with the two lengths (also after the unit rule), "… از قبل … است", the picture's aria label
        [/Die beiden kürzeren Seiten sind zusammen ([\d,]+) (?:cm|سانتی‌متر) lang, die längste ([\d,]+) (?:cm|سانتی‌متر)\. /g, 'دو ضلع کوتاه‌تر روی هم $1 سانتی‌متر اند و درازترین ضلع $2 سانتی‌متر. '],
        [/\$\\alpha \+ \\beta\$ ist schon \$([^$]*)\$\./g, (m, x) => '$\\alpha + \\beta$ از قبل $' + x + '$ است.'],
        [/^Konstruktion aus (sss|sws|wsw|SsW|www)$/, (m, k) => 'ترسیم با ' + ({ sss: 'ض ض ض', sws: 'ض ز ض', wsw: 'ز ض ز', SsW: 'ض ض ز', www: 'ز ز ز' })[k]],
        // seitenwinkel6: the largest angle lies opposite the longest side
        [/Der <span class="g-lam">längsten Seite \$([abc])\$<\/span> liegt der <span class="g-lam">größte Winkel \$(\\[a-z]+)\$<\/span> gegenüber, der <span class="g-cy">kürzesten \$([abc])\$<\/span> der kleinste\. /g,
            (m, s1, w, s2) => 'مقابل <span class="g-lam">درازترین ضلع، $' + s1 + '$</span>، <span class="g-lam">بزرگترین زاویه، $' + w + '$</span>، قرار دارد و مقابل <span class="g-cy">کوتاه‌ترین ضلع، $' + s2 + '$</span>، کوچکترین زاویه. '],
        // prisma6: the names in the two pictures' labels ("Netz des Quaders" – the genitive s is part of the source)
        [/(Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma) im Schrägbild: Grundfläche vorn in wahrer Größe, Tiefe unter 45 Grad und halb so lang/g, (m, k) =>
            ({ 'Dreiecksprisma': 'منشور مثلثی', 'Quader': 'مکعب مستطیل', 'Trapezprisma': 'منشور ذوزنقه‌ای', 'Sechseckprisma': 'منشور شش‌ضلعی' })[k] +
            ' در تصویر مایل: قاعده در پیش‌رو به اندازهٔ حقیقی، عمق زیر زاویهٔ 45 درجه و به نصف طول'],
        [/Netz des (Dreiecksprisma|Quader|Trapezprisma|Sechseckprisma)s: zwei Grundflächen und der Mantel aus Rechtecken/g, (m, k) => 'شکل باز شدهٔ ' +
            ({ 'Dreiecksprisma': 'منشور مثلثی', 'Quader': 'مکعب مستطیل', 'Trapezprisma': 'منشور ذوزنقه‌ای', 'Sechseckprisma': 'منشور شش‌ضلعی' })[k] +
            ': دو قاعده و سطح جانبی از مستطیل‌ها'],
        // zufall6: heads and tails «شیر» / «خط» (the coin only: Kopf is no word, Zahl may already be «عدد» of gy5), the die, the trials
        [/>Kopf<([\s\S]*?)>(?:Zahl|\u0003\d+\u0004)</g, '>شیر<$1>خط<'],
        [/(data-v="muenze">)(?:Münze|\u0003\d+\u0004)(<\/button><button type="button" data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(<\/button>)/g, '$1سکه$2دانهٔ تاس$3'],
        [/(data-v="wuerfel">)(?:Würfel|\u0003\d+\u0004)(<\/button>)/g, '$1دانهٔ تاس$2'],
        [/>(\d+) Versuche</g, '>$1 آزمایش<'],
        // kreisdiagramm6: the two table heads that are not plain words
        // kreisdiagramm6: the percent in the picture and in the table as 24٪ (U+066A, no space, notation.md)
        [/(<text class="g-val"[^>]*>)(\d+(?:,\d+)?) %(?=<\/text>)/g, '$1$2٪'], [/(<td>)(\d+(?:,\d+)?) %(?=<\/td>)/g, '$1$2٪'],
        [/<th>Anzahl<\/th>/g, '<th>تعداد</th>'], [/<th>Prozent<\/th>/g, '<th>فیصد</th>'],
        // vierecke6: the node "ذوزنقهٔ / متساوی‌الساقین" in two lines, and "Jedes <b>Quadrat</b> ist auch ein Rechteck, eine Raute, …"
        // → "هر <b>مربع</b> در عین حال مستطیل، معین، … و چهارضلعی هم است."
        [/>gleichschenkliges(<\/text><text class="g6-nodetxt"[^>]*>)(?:Trapez|\u0003\d+\u0004)(?=<\/text>)/g, '>ذوزنقهٔ$1متساوی‌الساقین'],
        [/Jede[s]? <b>([^<]+)<\/b> ist auch ([^<]+)\./g, (m, s, list) => {
            const N = { 'Quadrat': 'مربع', 'Rechteck': 'مستطیل', 'Raute': 'معین', 'Parallelogramm': 'متوازی الاضلاع', 'gleichschenklige Trapez': 'ذوزنقهٔ متساوی‌الساقین',
                'gleichschenkliges Trapez': 'ذوزنقهٔ متساوی‌الساقین', 'Drachenviereck': 'شبه معین', 'Trapez': 'ذوزنقه', 'Viereck': 'چهارضلعی' };
            const items = list.split(', ').map(x => x.replace(/^eine? /, '')).map(x => N[x] || x);
            const last = items.pop();
            return 'هر <b>' + (N[s] || s) + '</b> در عین حال ' + (items.length ? items.join('، ') + ' و ' : '') + last + ' هم است.';
        }],
        // sieb6: the message after a step (the prime, the first multiple, how many, the list), the count line and the end
        [/Die \$(\d+)\$ ist nicht gestrichen, also eine Primzahl\. Gestrichen werden ihre Vielfachen ab \$(\d+) \\cdot (\d+) = (\d+)\$: (\d+) Zahlen \(([^)]*)\)\.( Kleinere Vielfache wie \$(\d+)\$ waren schon weg\.)?/g,
            (m, p, a, b, c, n, list, more, w) => 'عدد $' + p + '$ خط زده نشده است، پس عدد اولیه است. مضرب‌های آن از $' + a + ' \\cdot ' + b + ' = ' + c + '$ به بعد خط زده می‌شوند: ' +
                n + ' عدد (' + list.replace(/, /g, '، ') + ').' + (more ? ' مضرب‌های کوچکتر مانند $' + w + '$ از پیش خط زده شده بودند.' : '')],
        [/Schon \$([^$]*)\$ ist größer als 100\. Alles, was noch übrig ist, ist eine Primzahl\. <b>Fertig: 25 Primzahlen bis 100\.<\/b>/g,
            (m, x) => 'همین $' + x + '$ از 100 بزرگتر است. هر عددی که باقی مانده، عدد اولیه است. <b>تمام شد: 25 عدد اولیه تا 100.</b>'],
        [/Gefunden: (\d+) Primzahlen\. Gestrichen: /g, 'یافته شده: $1 عدد اولیه. خط زده شده: '],
        // sieb6: the Persian comma between the coloured labels ("مضرب‌های 2، مضرب‌های 3، …"; the labels are already words here)
        [/(\u0003\d+\u0004<\/span>), (?=<span)/g, '$1، '],
        // primfaktor6: the name of the tree, the pair of numbers with a semicolon (ب.ق.م(12; 18) = 6, notation.md)
        [/Faktorbaum von (\d+)/g, 'درخت اجزای ضربی $1'],
        [/(<span class="g-(?:lam|cy)">[^<]*<\/span>\$\()(\d+), (\d+)\)/g, '$1$2;\\ $3)'],
        // linien6: the line under the buttons, "· نقطهٔ تقاطع $U$: مرکز دایرهٔ محیطی" (U, I, H, S stay as the picture draws them)
        [/ · Schnittpunkt \$([UIHS])\$: (Umkreismittelpunkt|Inkreismittelpunkt|Höhenschnittpunkt|Schwerpunkt)/g, (m, p, w) => ' · نقطهٔ تقاطع $' + p + '$: ' +
            ({ 'Umkreismittelpunkt': 'مرکز دایرهٔ محیطی', 'Inkreismittelpunkt': 'مرکز دایرهٔ محاطی', 'Höhenschnittpunkt': 'نقطهٔ تقاطع ارتفاع‌ها',
                'Schwerpunkt': 'مرکز ثقل' })[w]],
        // (end prs-4)

        // book prs-7 mathe8-prs:
        // (end prs-7)
    ]
});
