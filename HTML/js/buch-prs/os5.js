/* js/buch-prs/os5.js — Dari for the widgets of js/buch-os5.js.
 * Loaded by the Dari editions right after js/buch-os5.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * Write only between your book's line and its end line (tools/buch-prs/README.md).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('os5', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // the helpers of the module (outside every widget; check.mjs os5/*) - the prs0 block was empty, so they are here
        // PLACE (schriftlichos5): the places (مرتبه‌ها) as the bold step heads "<b>دهها:</b>" (a rule below)
        'Tausendstel': 'هزارم‌ها', 'Hundertstel': 'صدم‌ها', 'Zehntel': 'دهم‌ها', 'Einer': 'یکها', 'Zehnmillionen': 'ده‌ملیون‌ها',
        'Hundertmillionen': 'صدملیون‌ها', 'Milliarden': 'ملیاردها',
        // buildAdd … buildDiv, vorrangSteps: the errors
        'Die zweite Zahl ist größer als die erste. In den natürlichen Zahlen geht diese Subtraktion nicht.':
            'عدد دوم از عدد اول بزرگتر است. این تفریق در اعداد طبیعی ممکن نیست.',
        'Der zweite Faktor muss hier eine natürliche Zahl sein. Tausche die Faktoren, wenn nötig.':
            'این‌جا جزء ضربی دوم باید یک عدد طبیعی باشد. اگر لازم است، جای اجزای ضربی را عوض کنید.',
        'Bitte höchstens sieben Ziffern im ersten und drei im zweiten Faktor.': 'لطفاً در جزء ضربی اول حد اکثر هفت رقم و در جزء ضربی دوم حد اکثر سه رقم.',
        'Hier teilst du durch eine einstellige Zahl von 1 bis 9.': 'این‌جا بر یک عدد یک‌رقمی از 1 تا 9 تقسیم می‌کنید.',
        'Bitte höchstens acht Ziffern.': 'لطفاً حد اکثر هشت رقم.',
        'Durch 0 kann man nicht teilen.': 'بر 0 تقسیم کرده نمی‌توانیم.', 'Ergebnis': 'جواب',
        'Zehner': 'دهها', 'Hunderter': 'صدها', 'Tausender': 'هزارها', 'Zehntausender': 'ده‌هزارها', 'Hunderttausender': 'صدهزارها',
        'Millionen': 'ملیون‌ها',
        // stepper (bruchteilos5, halbesos5): صورت، مخرج، واحد (the whole)
        'Zähler': 'صورت', 'Nenner': 'مخرج', 'Ganzes': 'کل',
        // MOTIF (bandos5): the three motifs
        'Fahne': 'بیرق', 'Schlüssel': 'کلید', 'Blume': 'گل',
        // titelbildos5 (the cover of OS 5)
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            'تصویر جلد: یک مکعب در شکل فضایی و شکل باز شدهٔ آن، یک دایره با دو سوم رنگه، یک پروانهٔ منعکس‌شده، اعداد بابلی به خط میخی و یک محور اعداد',
        // zahlenstrahlos5: محور اعداد، تقسیم‌بندی (the step from mark to mark), عدد قبلی / عدد بعدی
        'Erkunden': 'کاوش', 'Ablesen': 'خواندن', 'Modus': 'حالت', 'Einteilung': 'تقسیم‌بندی',
        'Welche Zahl ist markiert?': 'کدام عدد نشانی شده است؟', 'Zahl': 'عدد', 'Neue Aufgabe': 'سؤال نو',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            'نشانه‌ها را از عدد چپ بشمارید. یک قدم از یک نشانه تا نشانهٔ بعدی چقدر است؟',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            'نقطه را روی محور اعداد بکشید. هر قدر به راست‌تر، عدد بزرگتر.',
        // schriftlichos5: جمع، تفریق (تکمیل / قرض گرفتن)، ضرب، تقسیم تحریری
        'Addieren': 'جمع', 'Subtrahieren': 'تفریق', 'Multiplizieren': 'ضرب', 'Dividieren': 'تقسیم', 'Rechenart': 'عملیه',
        'Ergänzen': 'تکمیل کردن', 'Entbündeln': 'قرض گرفتن', 'Verfahren': 'روش', 'erste Zahl': 'عدد اول', 'zweite Zahl': 'عدد دوم',
        'Nächster Schritt': 'قدم بعدی', 'Alles zeigen': 'نشان دادن همه', 'Von vorn': 'از سر',
        'Bitte zwei Zahlen eingeben, zum Beispiel 4738 und 1296.': 'لطفاً دو عدد بنویسید، مثلاً 4738 و 1296.',
        'Bitte höchstens drei Stellen nach dem Komma.': 'لطفاً حد اکثر سه رقم بعد از علامهٔ اعشاری.',
        'Bitte Zahlen mit höchstens neun Stellen vor dem Komma.': 'لطفاً اعدادی با حد اکثر نُه رقم پیش از علامهٔ اعشاری.',
        // vorrangos5: افادهٔ حسابی (Term), ترتیب عملیه‌ها
        'Eigener Term': 'افادهٔ خودتان', 'Alle Schritte': 'همهٔ قدم‌ها',
        'Erlaubt sind natürliche Zahlen, + − · : und Klammern. Für · darfst du auch * tippen, für : auch /.':
            'اعداد طبیعی، + − × ÷ و قوس‌ها مجاز هستند. به جای × می‌توانید * و به جای ÷ می‌توانید / هم بنویسید.',
        'Das ist kein vollständiger Term. Prüfe Zahlen, Rechenzeichen und Klammern.': 'این یک افادهٔ کامل نیست. اعداد، علامه‌های عملیه و قوس‌ها را بررسی کنید.',
        'Unterstrichen ist, was als Nächstes gerechnet wird.': 'آنچه زیرش خط کشیده شده، در قدم بعدی حساب می‌شود.',
        // zehnerpotenzos5: طاقت‌های عدد 10، طاقت نما، جدا کردن صفرها; the screen of a calculator
        'Zehnerpotenzen': 'طاقت‌های عدد 10', 'Nullen abtrennen': 'جدا کردن صفرها', 'Ansicht': 'نما', 'Hochzahl': 'طاقت نما',
        'Bitte eine natürliche Zahl mit höchstens 15 Stellen eingeben, zum Beispiel 4 700 000.':
            'لطفاً یک عدد طبیعی با حد اکثر 15 رقم بنویسید، مثلاً 4\u202f700\u202f000.',
        'Die Zahl hat keine Endnull. Hier kann man keine Zehnerpotenz abtrennen.': 'این عدد در آخر صفر ندارد. این‌جا هیچ طاقت عدد 10 را جدا کرده نمی‌توانیم.',
        'Vor dem Malpunkt steht keine Endnull mehr: Das ist die kürzeste Schreibweise.': 'پیش از علامهٔ ضرب دیگر صفری در آخر نیست: این کوتاه‌ترین شکل نوشتن است.',
        'So zeigt ein Taschenrechner mit 10 Stellen die Zahl:': 'یک ماشین حساب با 10 رقم این عدد را چنین نشان می‌دهد:',
        'Anzeige des Taschenrechners': 'صفحهٔ ماشین حساب', 'Die Zahl passt in die Anzeige.': 'این عدد در صفحه جا می‌شود.',
        // quadratos5: مربع کردن، جذر گرفتن، کاشی‌ها
        'Quadrieren': 'مربع کردن', 'Wurzel ziehen': 'جذر گرفتن', 'Richtung': 'جهت', 'Seitenlänge n': 'طول ضلع n',
        'Anzahl Plättchen': 'تعداد کاشی‌ها', 'Bitte eine Zahl von 1 bis 440 eingeben.': 'لطفاً یک عدد از 1 تا 440 بنویسید.',
        '1 Reihe mit 1 Plättchen ergibt ein Quadrat aus 1 Plättchen.': '1 قطار با 1 کاشی یک مربع از 1 کاشی می‌سازد.',
        // probierenos5: عوض کردن (قرار دادن)، حل معادله، حل‌های نامساوات
        'Aufgabe': 'سؤال', 'Einsetzen': 'قرار دادن', 'Alle Zahlen prüfen': 'بررسی همهٔ اعداد',
        'Zahlenstrahl mit den eingesetzten Zahlen': 'محور اعداد با عددهای قرار داده‌شده', 'stimmt!': 'درست است!',
        'Nimm eine größere Zahl.': 'یک عدد بزرگتر بگیرید.', 'Nimm eine kleinere Zahl.': 'یک عدد کوچکتر بگیرید.',
        'erfüllt die Ungleichung.': 'نامساوات را صدق می‌کند.', 'erfüllt sie nicht.': 'آن را صدق نمی‌کند.',
        // teilbarkeitos5: قاعده‌های قابلیت تقسیم، مجموع ارقام، قاسم‌ها، عدد اولیه / غیر اولیه
        'Zufallszahl': 'عدد تصادفی', 'Bitte eine natürliche Zahl von 1 bis 999 999 999 eingeben.': 'لطفاً یک عدد طبیعی از 1 تا 999\u202f999\u202f999 بنویسید.',
        'Die 1 hat nur einen Teiler. Sie ist keine Primzahl.': 'عدد 1 فقط یک قاسم دارد. 1 عدد اولیه نیست.',
        // bruchteilos5: حصه‌ای از کل، گروه‌ها
        'Das Ganze lässt sich nur in gleich große Gruppen teilen, wenn es ein Vielfaches des Nenners ist. Darum springt es in Schritten.':
            'کل را فقط وقتی می‌توان به گروه‌های برابر تقسیم کرد که مضرب مخرج باشد. به همین خاطر قدم به قدم جست می‌زند.',
        'Alle Gruppen: Das ist das Ganze.': 'همهٔ گروه‌ها: این کل است.', 'Genau die Hälfte.': 'پوره نصف.',
        // halbesos5: مقایسهٔ کسرها بدون حساب کردن
        'Zwei Bruchstreifen untereinander, mit der Marke für ein Halbes': 'دو نوار کسر زیر هم، با نشانهٔ نصف',
        'Die gefärbten Längen sind genau gleich: zwei Namen für dieselbe Zahl.': 'طول‌های رنگه پوره برابرند: دو نام برای یک عدد.',
        'Hier hilft das Bild: Der längere gefärbte Streifen gehört zum größeren Bruch. Genau nachrechnen kannst du das in Klasse 6, wenn du Brüche erweiterst.':
            'این‌جا تصویر کمک می‌کند: نوار رنگهٔ درازتر مربوط به کسر بزرگتر است. این را در صنف 6، وقتی کسرها را توسعه می‌دهید، دقیق حساب کرده می‌توانید.',
        // rundenos5: تقریب کسرهای اعشاری به واحد، دهم، صدم (ذره‌بین)
        'auf Ganze': 'به واحد', 'auf Zehntel': 'به دهم', 'auf Hundertstel': 'به صدم', 'Runden': 'تقریب', 'Neue Zahl': 'عدد نو',
        'Der Zahlenstrahl zeigt nur den Ausschnitt zwischen den beiden möglichen Ergebnissen, wie unter einer Lupe. Zieh den Punkt.':
            'محور اعداد فقط بخش بین دو جواب ممکن را نشان می‌دهد، مانند زیر ذره‌بین. نقطه را بکشید.',
        // wuerfelnetzos5: شکل باز شدهٔ مکعب، سطح‌ها، دانهٔ لودو (Spielwürfel)
        'Zufälliges Netz': 'شکل باز شدهٔ تصادفی', 'Alles löschen': 'پاک کردن همه',
        'Tippe Quadrate an, um sie hinzuzufügen oder wegzunehmen. Sechs zusammenhängende Quadrate werden sofort geprüft.':
            'روی مربع‌ها بزنید تا آن‌ها را اضافه یا دور کنید. شش مربع به هم چسپیده فوراً بررسی می‌شوند.',
        'Ein Würfel hat 6 Flächen, also besteht jedes Würfelnetz aus 6 Quadraten.': 'مکعب 6 سطح دارد، پس هر شکل باز شدهٔ مکعب از 6 مربع ساخته می‌شود.',
        'Die Quadrate hängen nicht alle zusammen.': 'همهٔ مربع‌ها به هم چسپیده نیستند.',
        'Jedes Quadrat muss mit einer ganzen Kante an ein anderes stoßen.': 'هر مربع باید با یک ضلع کامل به مربع دیگری بچسپد.',
        'Beim Falten würden die rot markierten Quadrate aufeinanderliegen, und eine Fläche des Würfels bliebe offen.':
            'هنگام قات کردن، مربع‌های سرخ روی هم می‌افتادند و یک سطح مکعب باز می‌ماند.',
        'Die Zahlen zeigen, wie ein Spielwürfel beschriftet wäre: Gegenüberliegende Flächen haben dieselbe Farbe und ergeben zusammen 7.':
            'اعداد نشان می‌دهند که یک دانهٔ بازی (تاس) چگونه نوشته می‌شد: سطح‌های روبه‌رو یک رنگ دارند و با هم 7 می‌شوند.',
        // bandos5: نقش نواری، انتقال، انعکاس نسبت به محورها; شکل‌های انطباق‌پذیر
        'Motiv': 'نقش', 'Bewegung': 'حرکت', 'Verschieben': 'انتقال', 'Spiegeln, senkrechte Achsen': 'انعکاس، محورهای عمودی',
        'Spiegeln, waagerechte Achse': 'انعکاس، محور افقی', 'Verschiebungspfeil': 'تیر انتقال',
        'Alle Motive sind deckungsgleich: gleiche Form, gleiche Größe.': 'همهٔ نقش‌ها انطباق‌پذیرند: شکل یکسان، اندازهٔ یکسان.',
        // zahlzeichenos5: چوب خط و جدول خط‌شماری، خط میخی بابلی
        'Kerbholz und Strichliste': 'چوب خط و جدول خط‌شماری', 'Babylonische Keilschrift': 'خط میخی بابلی', 'Zahlzeichen': 'علامهٔ عدد',
        'Auf 0': 'به 0', 'eins weniger': 'یکی کمتر', 'eins mehr': 'یکی بیشتر',
        'Auf dem Kerbholz ist jede fünfte Kerbe länger. So muss man nicht jede einzelne Kerbe zählen, sondern nur die Bündel.':
            'روی چوب خط هر شکاف پنجم درازتر است. پس لازم نیست هر شکاف را جدا بشمارید، فقط دسته‌ها را.',
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // the helpers of the module: askRow, the feedback after «بررسی» (" richtig" is the shared phrase of js/buch-prs.js)
        [' noch nicht', ' هنوز نه'],
        // buildAdd … buildDiv: the first step (written arithmetic: تحریری، عدد انتقالی، «4 را بنویسید، 1 را در ذهن نگه دارید»,
        // قرض گرفتن = Entbündeln, تکمیل کردن = Ergänzen, حاصل ضرب‌های جزئی), تخمین and امتحان
        [' (Übertrag)', ' (انتقالی)'], [' (gemerkt)', ' (در ذهن)'], ['Überschlag: ', 'تخمین: '], ['Probe: ', 'امتحان: '],
        ['Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer', 'اعداد را مرتبه به مرتبه زیر هم بنویسید: یکها زیر یکها'],
        [', Komma unter Komma. Fehlende Stellen hinter dem Komma füllst du mit Nullen auf', '، علامهٔ اعشاری زیر علامهٔ اعشاری. جاهای خالی بعد از علامهٔ اعشاری را با صفر پر کنید'],
        ['. Gerechnet wird von rechts nach links.', '. از راست به چپ حساب می‌کنیم.'],
        ['Schreibe die Zahlen stellengerecht untereinander', 'اعداد را مرتبه به مرتبه زیر هم بنویسید'], [', Komma unter Komma', '، علامهٔ اعشاری زیر علامهٔ اعشاری'],
        ['. Gerechnet wird von rechts nach links', '. از راست به چپ حساب می‌کنیم'],
        [', beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.', '؛ در قرض گرفتن، 1 واحد مرتبهٔ بعدی را به 10 تبدیل می‌کنید.'],
        [', beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?', '؛ در تکمیل کردن می‌پرسید: از عدد پایین تا عدد بالا چقدر کم است؟'],
        ['Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal',
            'سؤال را در یک سطر بنویسید (به روش آلمانی). جزء ضربی اول را به ترتیب با هر رقم جزء ضربی دوم ضرب کنید'],
        [', zuerst ohne auf das Komma zu achten.', '، اول بدون توجه به علامهٔ اعشاری.'],
        // vorrangSteps: the rule of every step (ترتیب عملیه‌ها)
        ['Klammer zuerst', 'اول قوس'], [', darin ', '، در داخل آن '], ['Punkt vor Strich', '× و ÷ پیش از + و −'], ['von links nach rechts', 'از چپ به راست'],
        ['die letzte Rechnung', 'آخرین محاسبه'],
        // zahlenstrahlos5
        ['Richtig: ', 'درست: '],
        // zehnerpotenzos5
        ['Alle Schreibweisen: ', 'همهٔ شکل‌های نوشتن: '], ['Die Zahl ist zu lang. Der Rechner zeigt ', 'عدد خیلی دراز است. ماشین حساب نشان می‌دهد '],
        // quadratos5
        ['Umgekehrt: ', 'برعکس: '], ['$, denn $', '$، زیرا $'], ['$ ist zu klein, $', '$ خیلی کوچک است، $'], ['$ ist zu groß. ', '$ خیلی بزرگ است. '],
        // probierenos5
        ['Einsetzen: ', 'قرار دادن: '], [' ist zu klein.', ' خیلی کوچک است.'], [' ist zu groß.', ' خیلی بزرگ است.'],
        ['. Mit der Umkehraufgabe geht es direkt: ', '. با عملیهٔ معکوس مستقیم می‌شود: '], ['Alle Lösungen: ', 'همهٔ حل‌ها: '],
        [', … und jede größere Zahl.', '، … و هر عدد بزرگتر.'], ['Bisher gefundene Lösungen: ', 'حل‌هایی که تا حال یافته شده: '],
        ['Noch keine Lösung gefunden.', 'هنوز هیچ حلی یافته نشده.'], [' Eine Ungleichung hat oft viele Lösungen.', ' یک نامساوات اکثراً حل‌های زیادی دارد.'],
        // teilbarkeitos5
        ['Quersumme ', 'مجموع ارقام '], ['Durch 2 und durch 3 teilbar.', 'بر 2 و بر 3 قابل تقسیم است.'],
        ['Durch 2, aber nicht durch 3 teilbar.', 'بر 2 قابل تقسیم است، اما بر 3 نه.'], ['Durch 3, aber nicht durch 2 teilbar.', 'بر 3 قابل تقسیم است، اما بر 2 نه.'],
        ['Weder durch 2 noch durch 3 teilbar.', 'نه بر 2 قابل تقسیم است و نه بر 3.'], ['<b>Alle Teiler</b> (', '<b>همهٔ قاسم‌ها</b> ('],
        // rundenos5 (the same pieces as zahlenstrahl5 in gy5.js)
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'اگر 5، 6، 7، 8 یا 9 باشد، <b>به بالا تقریب</b> می‌کنیم.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'اگر 0، 1، 2، 3 یا 4 باشد، <b>به پایین تقریب</b> می‌کنیم.'],
        // wuerfelnetzos5
        ['<b>Kein Würfelnetz.</b>', '<b>شکل باز شدهٔ مکعب نیست.</b>'], ['<b>Ein Würfelnetz!</b>', '<b>یک شکل باز شدهٔ مکعب!</b>'],
        // bandos5
        ['<b>Verschiebung:</b> Jedes Motiv entsteht aus dem vorigen durch dieselbe Verschiebung nach rechts, um eine Kästchenbreite. Alle Motive zeigen in dieselbe Richtung.',
            '<b>انتقال:</b> هر نقش از نقش قبلی با همان انتقال به راست، به اندازهٔ پهنای یک خانه، به دست می‌آید. همهٔ نقش‌ها به یک جهت هستند.'],
        ['<b>Spiegelung an senkrechten Achsen:</b> Jedes Motiv ist das Spiegelbild seines Nachbarn. Die grünen Linien sind die Spiegelachsen. Jedes zweite Motiv ist umgeklappt.',
            '<b>انعکاس نسبت به محورهای عمودی:</b> هر نقش تصویر آیینه‌ای نقش همسایهٔ خود است. خط‌های سبز محورهای انعکاس هستند. هر نقش دوم برگشتانده شده است.'],
        ['<b>Spiegelung an einer waagerechten Achse:</b> Die untere Reihe ist das Spiegelbild der oberen. Oben und unten ist vertauscht, links und rechts nicht.',
            '<b>انعکاس نسبت به یک محور افقی:</b> قطار پایین تصویر آیینه‌ای قطار بالا است. بالا و پایین جابه‌جا شده‌اند، چپ و راست نه.'],
        // zahlzeichenos5
        ['Ein senkrechter Keil zählt 1, ein Winkelhaken 10. Jede Stelle nach links ist 60-mal so viel wert.',
            'یک میخ عمودی 1 حساب می‌شود و یک میخ زاویه‌دار 10. هر مرتبه به طرف چپ 60 برابر قیمت دارد.'],
        [' Eine leere Stelle hatte lange kein eigenes Zeichen: Man sah nur eine Lücke.', ' یک مرتبهٔ خالی مدت درازی علامهٔ خود را نداشت: فقط یک فاصله دیده می‌شد.'],
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-1 mathe5-prs:
        // division: ÷ for a division between numbers (as the Afghan books write it); a scale or ratio "1 : n" stays
        [/(\d[\d\u202f]*(?:,\d+)?|\)) : (?=[\d(])/g, (m, a) => a === '1' ? m : a + ' ÷ '],
        // buildAdd … buildDiv (schriftlichos5): the bold place before every step, the steps, "(باقیمانده 2)" for the remainder
        ...(() => {
            const NOM = { Tausendstel: 'هزارم‌ها', Hundertstel: 'صدم‌ها', Zehntel: 'دهم‌ها', Einer: 'یکها', Zehner: 'دهها', Hunderter: 'صدها',
                Tausender: 'هزارها', Zehntausender: 'ده‌هزارها', Hunderttausender: 'صدهزارها', Millionen: 'ملیون‌ها',
                Zehnmillionen: 'ده‌ملیون‌ها', Hundertmillionen: 'صدملیون‌ها', Milliarden: 'ملیاردها' };
            // "1 ده ← 10 یک": the place after 1 and after 10 (Dari keeps the noun singular after a number)
            const ONE = { Einer: 'یک', Zehner: 'ده', Hunderter: 'صد', Tausender: 'هزار', Zehntausender: 'ده‌هزار',
                Hunderttausender: 'صدهزار', Million: 'ملیون', Zehnmillionen: 'ده‌ملیون', Hundertmillionen: 'صدملیون',
                Milliarden: 'ملیارد', Zehntel: 'دهم', Hundertstel: 'صدم' };
            const TEN = { Einer: 'یک', Zehner: 'ده', Hunderter: 'صد', Tausender: 'هزار', Zehntausender: 'ده‌هزار',
                Hunderttausender: 'صدهزار', Millionen: 'ملیون', Zehnmillionen: 'ده‌ملیون', Hundertmillionen: 'صدملیون',
                Zehntel: 'دهم', Hundertstel: 'صدم', Tausendstel: 'هزارم' };
            const alt = o => Object.keys(o).sort((a, b) => b.length - a.length).join('|');
            return [
                [new RegExp('<b>(' + alt(NOM) + '):</b>', 'g'), (m, p) => '<b>' + NOM[p] + ':</b>'],
                [new RegExp('(\\d+) ist kleiner als (\\d+)\\. Entbündle: (.*?)\\. (?=\\d)', 'g'), (m, x, y, ch) => x + ' از ' + y + ' کوچکتر است. قرض بگیرید: ' +
                    ch.replace(new RegExp('1 (' + alt(ONE) + ') → 10 (' + alt(TEN) + ')', 'g'), (z, a, b) => '1 ' + ONE[a] + ' ← 10 ' + TEN[b])
                        .replace(/, dann /g, '، بعد ') + '. '],
                [/\. Schreibe (\d+) und übertrage (\d+) in die nächste Spalte\./g, '. $1 را بنویسید و $2 را به ستون بعدی انتقال دهید.'],
                [/Der letzte Übertrag (\d+) kommt vorn ins Ergebnis\./g, 'آخرین عدد انتقالی ($1) در سمت چپ جواب نوشته می‌شود.'],
                [/(:<\/b> )?Von (\d+) bis (\d+) sind (\d+)\./g, (m, c, x, y, r) => (c || '') + 'از ' + x + ' تا ' + y + '، ' + r + ' است.'],
                [/\. Übertrag 1 in die nächste Spalte\./g, '. 1 را به ستون بعدی انتقال دهید.'],
                [/ Eine Null ganz vorn schreibt man nicht\./g, ' صفر را در اول عدد نمی‌نویسند.'],
                [/\. Schreibe (\d+), merke (\d+)\./g, '. $1 را بنویسید، $2 را در ذهن نگه دارید.'],
                [/\. Das ist die letzte Ziffer: Schreibe (\d+) ganz hin\./g, '. این رقم آخر است: $1 را کامل بنویسید.'],
                [/\. Die letzte Ziffer steht genau unter der (\d) des zweiten Faktors\./g, '. رقم آخر درست زیر رقم $1 جزء ضربی دوم قرار می‌گیرد.'],
                [/Addiere die Teilprodukte stellengerecht, so wie sie stehen\. Das ergibt ([^<]+)\./g,
                    'حاصل ضرب‌های جزئی را همان‌طور که نوشته شده‌اند، مرتبه به مرتبه جمع کنید. حاصل $1 است.'],
                [/Der erste Faktor hat (\d+) Stellen? nach dem Komma, also auch das Ergebnis: ([^<]+)\./g, (m, n, r) => 'جزء ضربی اول ' + n +
                    ' رقم بعد از علامهٔ اعشاری دارد، پس جواب هم همین قدر: ' + r + '.'],
                [/\. Schreibe (\d+)\./g, '. $1 را بنویسید.'],
                [/<p>Teile von links nach rechts\. Frage bei jeder Stelle: Wie oft passt die (\d) hinein\?/g,
                    '<p>از چپ به راست تقسیم کنید. در هر مرتبه بپرسید: $1 چند بار در آن جا می‌شود؟'],
                [/ Hinten hängst du Nullen an, das ändert den Wert nicht\./g, ' در آخر صفر اضافه می‌کنید؛ این کار قیمت عدد را تغییر نمی‌دهد.'],
                [/Hole die (\d) herunter: (\d+)\. /g, 'رقم $1 را پایین بیاورید: $2. '],
                [/In die (\d) passt die (\d) nicht, nimm die ersten (\d+) Ziffern: (\d+)\. /g, (m, a, b, n, c) => b + ' در ' + a +
                    ' جا نمی‌شود، پس ' + n + ' رقم اول را بگیرید: ' + c + '. '],
                [/, denn (\d+) [·×] (\d) = (\d+)\. /g, '، زیرا $1 × $2 = $3. '],
                [/Es bleibt (\d+)\./g, 'باقیمانده $1 است.'], [/Es bleibt nichts übrig\./g, 'باقیمانده‌ای نمی‌ماند.'],
                [/ Hier kommt das Komma: Setze es auch im Ergebnis\./g, ' این‌جا علامهٔ اعشاری می‌آید: آن را در جواب هم بگذارید.'],
                // an isolate (RLI … PDI): the Dari word must not turn the left-to-right row of the written division around
                [/(<td class="os5-r">)([^<]*?) Rest (\d+)/g, '$1\u200e$2 \u2067(باقیمانده $3)\u2069'],
                [/ Rest (\d+)/g, ' \u2067(باقیمانده $1)\u2069'],
                [/Die Division geht nicht auf\. Nach (\d+) Stellen hinter dem Komma wird abgebrochen\./g, (m, n) =>
                    'تقسیم پوره نمی‌شود. بعد از ' + n + ' رقم بعد از علامهٔ اعشاری، محاسبه را متوقف می‌کنیم.'],
                // vorrangSteps: the errors
                [/([\d\u202f ]+) − ([\d\u202f ]+) geht in den natürlichen Zahlen nicht\./g, '$1 − $2 در اعداد طبیعی ممکن نیست.'],
                [/([\d\u202f ]+) [:÷] ([\d\u202f ]+) geht nicht ohne Rest auf\. Wähle andere Zahlen\./g, '$1 ÷ $2 بدون باقیمانده تقسیم نمی‌شود. اعداد دیگری انتخاب کنید.'],
            ];
        })(),
        // stepper: the aria labels of − and + ("Zähler A kleiner" → "کم کردن صورت A")
        [/^(Zähler|Nenner|Ganzes)( [AB])? (kleiner|größer)$/, (m, w, ab, d) => (d === 'kleiner' ? 'کم کردن ' : 'زیاد کردن ') +
            ({ 'Zähler': 'صورت', 'Nenner': 'مخرج', 'Ganzes': 'کل' })[w] + (ab || '')],
        // NTH (halbesos5): the names of the parts (سوم، چهارم، پنجم … «حصه‌های پنجم») and the denominator they stand for
        ...(() => {
            const NAME = { 'Ganze': 'واحدها', 'Halbe': 'نصف‌ها', 'Drittel': 'سوم‌ها', 'Viertel': 'چهارم‌ها', 'Fünftel': 'پنجم‌ها', 'Sechstel': 'ششم‌ها',
                'Siebtel': 'هفتم‌ها', 'Achtel': 'هشتم‌ها', 'Neuntel': 'نهم‌ها', 'Zehntel': 'دهم‌ها', 'Elftel': 'یازدهم‌ها', 'Zwölftel': 'دوازدهم‌ها' };
            const DEN = { 'Ganze': 1, 'Halbe': 2, 'Drittel': 3, 'Viertel': 4, 'Fünftel': 5, 'Sechstel': 6, 'Siebtel': 7, 'Achtel': 8, 'Neuntel': 9, 'Zehntel': 10,
                'Elftel': 11, 'Zwölftel': 12 };
            const N = '(' + Object.keys(NAME).join('|') + ')';
            return [
                [new RegExp('<b>Gleicher Nenner:</b> Beide Male sind es ' + N + ', also gleich große Stücke\\. Es kommt nur darauf an, wie viele: '), (m, x) =>
                    '<b>مخرج برابر:</b> هر دو بار ' + NAME[x] + ' هستند، یعنی حصه‌های هم‌اندازه. فقط مهم است که چند تا: '],
                [new RegExp('<b>Gleicher Zähler:</b> Beide Male sind es (\\d+) Stücke?\\. ' + N + ' sind größer als ' + N + ': Je größer der Nenner, desto kleiner die Stücke\\.'),
                    (m, k, x, y) => '<b>صورت برابر:</b> هر دو بار ' + k + ' حصه است. ' + NAME[x] + ' از ' + NAME[y] +
                        ' بزرگترند: هر قدر مخرج بزرگتر، حصه‌ها کوچکتر.'],
                [/<b>Vergleich mit 1:<\/b> /, '<b>مقایسه با 1:</b> '],
                [/\$ ist (weniger als|mehr als|genau) ein Ganzes/g, (m, c) => '$ ' + ({ 'weniger als': 'از 1 کمتر است', 'mehr als': 'از 1 بیشتر است', 'genau': 'پوره 1 است' })[c]],
                [/<b>Vergleich mit einem Halben:<\/b> /, '<b>مقایسه با نصف:</b> '],
                [/\$ ist (weniger als|mehr als|genau) ein Halbes/g, (m, c) => '$ ' + ({ 'weniger als': 'از نصف کمتر است', 'mehr als': 'از نصف بیشتر است', 'genau': 'پوره نصف است' })[c]],
                [/, denn (\d+) ist (weniger als|mehr als|genau) die Hälfte von (\d+)\./, (m, a, c, n) => '، زیرا ' + a + ' ' +
                    ({ 'weniger als': 'از نصف ' + n + ' کمتر است', 'mehr als': 'از نصف ' + n + ' بیشتر است', 'genau': 'پوره نصف ' + n + ' است' })[c] + '.'],
                [new RegExp('<b>Was fehlt zum Ganzen\\?</b> Bei A (?:fehlt|fehlen) (\\d+) ' + N + ', bei B (\\d+) ' + N + '\\. ' + N + ' sind kleiner, also fehlt bei ([AB]) weniger\\.'),
                    (m, a, x, b, y, z, w) => '<b>تا کل چقدر کم است؟</b> در A $\\tfrac{' + a + '}{' + DEN[x] + '}$ و در B $\\tfrac{' + b + '}{' + DEN[y] + '}$ کم است. ' +
                        NAME[z] + ' کوچکترند، پس در ' + w + ' کمتر کم است.'],
            ];
        })(),
        // zahlenstrahlos5: the step buttons ("Schritt 1 000" → "قدم 1 000"), the aria label, the sentences
        [/(<button type="button" data-v="\d+">)Schritt ([\d\u202f ]+)(?=<\/button>)/g, '$1قدم $2'],
        [/^Zahlenstrahl von (.+) bis (.+)$/, 'محور اعداد از $1 تا $2'],
        [/Von ([\d\u202f ]+) bis ([\d\u202f ]+) sind es 10 Schritte, einer ist ([\d\u202f ]+) groß\./, 'از $1 تا $2، 10 قدم است؛ هر قدم $3 است.'],
        [/<p>Links steht ([\d\u202f ]+), rechts ([\d\u202f ]+)\. Dazwischen liegen 10 gleich große Schritte\.<\/p>/,
            '<p>در چپ $1 است و در راست $2. بین آن‌ها 10 قدم برابر است.</p>'],
        [/<p>Ein Schritt von Strich zu Strich ist <b>([\d\u202f ]+)<\/b>\. Der Punkt liegt (\d+) Schritte? rechts von ([\d\u202f ]+)\.<\/p>/,
            '<p>یک قدم از یک نشانه تا نشانهٔ بعدی <b>$1</b> است. نقطه $2 قدم به طرف راست $3 قرار دارد.</p>'],
        [/<p class="g5-dim">Vorgänger ([^,<]+), Nachfolger ([^<]+)\.<\/p>/, '<p class="g5-dim">عدد قبلی: $1، عدد بعدی: $2.</p>'],
        [/<p class="g5-dim">Die Zahl liegt zwischen ([\d\u202f ]+) und ([\d\u202f ]+)\.<\/p>/, '<p class="g5-dim">این عدد بین $1 و $2 قرار دارد.</p>'],
        // schriftlichos5: the step counter
        [/<p class="g5-dim">Schritt (\d+) von (\d+)<\/p>/g, '<p class="g5-dim">قدم $1 از $2</p>'],
        // zehnerpotenzos5: "طاقت نمای 6 می‌گوید: 6 جزء ضربی 10، یعنی 6 صفر. این <b>یک ملیون</b> است."; the zeros still to split off
        ...(() => {
            const TEN = { 'eins': 'یک', 'zehn': 'ده', 'hundert': 'صد', 'tausend': 'هزار', 'zehntausend': 'ده هزار', 'hunderttausend': 'صد هزار',
                'eine Million': 'یک ملیون', 'zehn Millionen': 'ده ملیون', 'hundert Millionen': 'صد ملیون', 'eine Milliarde': 'یک ملیارد',
                'zehn Milliarden': 'ده ملیارد', 'hundert Milliarden': 'صد ملیارد', 'eine Billion': 'یک تریلیون (هزار ملیارد)' };
            return [
                [/Die Hochzahl (\d+) sagt: \d+ Faktor(?:en)? 10, also (eine Null|\d+ Nullen)\. Das ist <b>([^<]+)<\/b>\./, (m, n, z, w) =>
                    'طاقت نمای ' + n + ' می‌گوید: ' + n + ' جزء ضربی 10، یعنی ' + n + ' صفر. این <b>' + (TEN[w] || w) + '</b> است.'],
                [/Du kannst noch (\d+) Nullen? mehr abtrennen\./, 'هنوز $1 صفر دیگر را جدا کرده می‌توانید.'],
                [/: Rücke das Komma um (\d+) Stellen nach rechts, dann hast du die Zahl\./, ': علامهٔ اعشاری را $1 مرتبه به طرف راست ببرید، آن وقت عدد را دارید.'],
                // quadratos5: rows and tiles (قطار، کاشی), the aria label of the picture
                [/^(\d+) mal \d+ Plättchen(?: und (\d+) weitere)?$/, (m, n, e) => 'مربعی از ' + n + ' در ' + n + ' کاشی' + (e ? ' و ' + e + ' کاشی دیگر' : '')],
                [/(\d+) Reihen mit je \d+ Plättchen ergeben ein Quadrat aus (\d+) Plättchen\./, (m, n, v) => n + ' قطار هر کدام با ' + n + ' کاشی یک مربع از ' + v + ' کاشی می‌سازند.'],
                [/(\d+) ist eine Quadratzahl: Die Plättchen bilden ein Quadrat mit der Seite (\d+)\./, '$1 مربع یک عدد است: کاشی‌ها یک مربع با ضلع $2 می‌سازند.'],
                [/(\d+) ist keine Quadratzahl\./, '$1 مربع هیچ عدد طبیعی نیست.'],
                [/Es bleiben (\d+) Plättchen übrig, zum nächsten Quadrat fehlen (\d+)\./, '$1 کاشی اضافه می‌ماند و تا مربع بعدی $2 کاشی کم است.'],
                [/(\\sqrt\{[^}]*\}\$) liegt zwischen (\d+) und (\d+)\./, '$1 بین $2 و $3 قرار دارد.'],
                // probierenos5: the solution of an equation, the number of solutions of an inequality
                [/<p>Lösung: \$/g, () => '<p>حل: $'],
                [/ \((\d+) Zahlen\)\./, ' ($1 عدد).'],
                // teilbarkeitos5: the rule heads and the reasons
                [/<b>durch (\d+)( nicht)?:<\/b>/g, (m, d, no) => '<b>' + (no ? 'بر ' + d + ' قابل تقسیم نیست' : 'بر ' + d + ' قابل تقسیم است') + ':</b>'],
                [/Die letzte Ziffer (\d) ist (un)?gerade\./, (m, d, un) => 'رقم آخر، ' + d + '، ' + (un ? 'طاق است.' : 'جفت است.')],
                [/Die letzten zwei Ziffern bilden (\d+), das ist (nicht )?durch 4 teilbar\./, (m, z, no) => 'دو رقم آخر عدد ' + z +
                    ' را می‌سازند و آن ' + (no ? 'بر 4 قابل تقسیم نیست.' : 'بر 4 قابل تقسیم است.')],
                [/Die letzte Ziffer ist (\d)(\.|, nicht 0 oder 5\.|, nicht 0\.)/g, (m, d, e) => 'رقم آخر ' + d + ' است' +
                    (e === '.' ? '.' : e.indexOf('5') > 0 ? '، نه 0 یا 5.' : '، نه 0.')],
                [/ ist (nicht )?durch (\d+) teilbar\./g, (m, no, d) => (no ? ' بر ' + d + ' قابل تقسیم نیست.' : ' بر ' + d + ' قابل تقسیم است.')],
                [/([\d\u202f ]+) ist eine Primzahl: genau zwei Teiler\./, '$1 عدد اولیه است: پوره دو قاسم.'],
                [/<p class="g5-dim">([\d\u202f ]+) ist keine Primzahl\.<\/p>/, '<p class="g5-dim">$1 عدد اولیه نیست.</p>'],
            ];
        })(),
        // bruchteilos5: "$\tfrac23$ از 24، 16 است"، کل را به 3 گروه برابر تقسیم کنید، 2 گروه را بگیرید
        [/^(\d+) von (\d+) Gruppen zu je (\d+) (?:ist|sind) gefärbt$/, '$1 گروه از $2 گروهِ $3 تایی رنگ شده است'],
        [/(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+) sind (\d+)\./g, '$1 از $2، $3 است.'],
        [/(\$\\tfrac\{\d+\}\{\d+\}\$) von (\d+)/g, '$1 از $2'],
        [/1\. Teile das Ganze in (\d+) gleich große Gruppen: /, '1. کل را به $1 گروه برابر تقسیم کنید: '],
        [/2\. Nimm (\d+) Gruppen?: /, '2. $1 گروه را بگیرید: '],
        // rundenos5: تقریب به دهم، رقم صدم تعیین می‌کند; the middle mark and the aria label
        [/Gerundet auf (Ganze|Zehntel|Hundertstel)\. Entscheidend ist die Ziffer der (Zehntel|Hundertstel|Tausendstel): /, (m, a, b) => 'تقریب به ' +
            ({ 'Ganze': 'واحد', 'Zehntel': 'دهم', 'Hundertstel': 'صدم' })[a] + '. رقم ' + ({ 'Zehntel': 'دهم', 'Hundertstel': 'صدم', 'Tausendstel': 'هزارم' })[b] + ' تعیین می‌کند: '],
        [/Die Null am Ende bleibt stehen: Sie zeigt, dass auf (Ganze|Zehntel|Hundertstel) gerundet wurde\./, (m, a) => 'صفر آخر می‌ماند: نشان می‌دهد که به ' +
            ({ 'Ganze': 'واحد', 'Zehntel': 'دهم', 'Hundertstel': 'صدم' })[a] + ' تقریب شده است.'],
        [/>Mitte ([\d\u202f ,]+)</g, '>وسط $1<'],
        [/^Zahlenstrahl zwischen (.+) und (.+)$/, 'محور اعداد بین $1 و $2'],
        // wuerfelnetzos5: the count of squares, the aria label, the nets found
        [/<p>Wähle 6 Quadrate aus(?:, es fehlen noch (\d+))?\.<\/p>/, (m, k) => '<p>6 مربع را انتخاب کنید' + (k ? '؛ هنوز ' + k + ' مربع کم است' : '') + '.</p>'],
        [/Das sind (\d+) Quadrate\. Ein Würfel hat nur 6 Flächen\./, 'این‌ها $1 مربع هستند. مکعب فقط 6 سطح دارد.'],
        [/^Gitter mit (\d+) ausgewählten Quadraten$/, 'شبکه با $1 مربع انتخاب‌شده'],
        [/Gefunden: (\d+) von 11 verschiedenen Würfelnetzen\./, 'یافته شده: $1 از 11 شکل باز شدهٔ مختلف مکعب.'],
        // bandos5: the aria label with the motif
        [/^Bandornament aus dem Motiv (Fahne|Schlüssel|Blume)$/, (m, k) => 'نقش نواری از نقش «' + ({ 'Fahne': 'بیرق', 'Schlüssel': 'کلید', 'Blume': 'گل' })[k] + '»'],
        // zahlzeichenos5: دسته‌های پنج‌تایی و خط‌های تنها, the aria labels
        [/(\d+) Fünferbündel/g, '$1 دستهٔ پنج‌تایی'],
        [/ und (\d+) (?:einzelner Strich|einzelne Striche)/g, ' و $1 خط تنها'],
        [/<p>(\d+) (?:einzelner Strich|einzelne Striche)/g, '<p>$1 خط تنها'],
        [/^Kerbholz und Strichliste mit (\d+) Strichen$/, 'چوب خط و جدول خط‌شماری با $1 خط'],
        [/^Die Zahl (\d+) in babylonischer Keilschrift$/, 'عدد $1 به خط میخی بابلی'],
        // (end prs-1)

        // book prs-2 mathegy5-prs:
        // (end prs-2)
    ]
});
