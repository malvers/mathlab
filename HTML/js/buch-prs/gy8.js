/* js/buch-prs/gy8.js — Dari for the widgets of js/buch-gy8.js.
 * Loaded by the Dari editions right after js/buch-gy8.js; the engine and the shared words are in js/buch-prs.js.
 *   word    a whole label → its Dari
 *   phrase  German sentence pieces exactly as the widget source writes them → Dari
 *   rule    word order and notation (after the point rules of js/buch-prs.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %) - the font shows the digits as Persian digits; never write a rule
 * that can match digits around a comma or a point without German words around them - SVG coordinates are "x,y".
 * One owner per module file (tools/buch-prs/README.md, round 2: prs-5 writes this one for every Dari book).
 * After changing a German widget sentence: node tools/buch-en/check.mjs --lang prs
 */
window.BuchPRS && BuchPRS.add('gy8', {
    word: {
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // the names of termbaum8 (TNAME): حاصل جمع، حاصل تفریق، حاصل ضرب، خارج قسمت، طاقت and their parts (the sentences are rules below)
        'Differenz': 'حاصل تفریق', 'Produkt': 'حاصل ضرب', 'Quotient': 'خارج قسمت', 'Potenz': 'طاقت', 'Summanden': 'اجزای جمع', 'Faktoren': 'اجزای ضربی',
        'Minuend und Subtrahend': 'مفروق منه و مفروق', 'Dividend und Divisor': 'مقسوم و مقسوم علیه', 'Basis und Exponent': 'قاعده و طاقت‌نما',
        // rueckwaerts8 (mathe6; 'Neues Rätsel' is the gy5 word, here too for pages without gy5): از آخر به اول حساب کردن، عملیهٔ معکوس
        'Rückwärts: ein Schritt': 'برگشت: یک قدم', 'Alle Schritte': 'همهٔ قدم‌ها', 'Startzahl': 'عدد شروع', 'Richtig!': 'درست است!',
        'Neues Rätsel': 'معمای نو',
        // gluecksrad8 (Glücksrad = چرخ بخت, Feld = خانه, Ereignis = حادثه, Laplace-Versuch = تجربهٔ لاپلاس; the counts are rules below)
        'Felder': 'خانه‌ها', 'ein Feld weniger': 'یک خانه کمتر', 'ein Feld mehr': 'یک خانه بیشتر', 'gleich groß': 'هم‌اندازه',
        'verschieden groß': 'با اندازه‌های مختلف', 'Größe der Felder': 'اندازهٔ خانه‌ها', 'Drehen': 'بچرخانید',
        // termbaum8 (Term = افاده, Teilterm = جزء افاده, Knoten = گره, Rechenbaum = درخت محاسبه; the sentences with the term in them are rules below)
        'Term': 'افاده', 'Wert für $x$': 'قیمت $x$',
        // (end prs-5)

        // book prs-8 mathegy8-prs:
        // titelbildgy8
        'Titelbild: ein Dreieck wird von einem Zentrum aus gestreckt, ein Quadrat aus a², zweimal ab und b², zwei Geraden mit ihrem Schnittpunkt und ein Baumdiagramm':
            'تصویر جلد: یک مثلث از یک مرکز بزرگ می‌شود، یک مربع از a²، دو بار ab و b²، دو خط مستقیم با نقطهٔ تقاطع آن‌ها و یک دیاگرام درختی',
        // binomformeln8 (binomische Formel = فورمول دوحده‌ای)
        '1. Formel': 'فورمول اول', '2. Formel': 'فورمول دوم', '3. Formel': 'فورمول سوم', 'Binomische Formel': 'فورمول دوحده‌ای',
        'Binomische Formel als Flächenbild': 'فورمول دوحده‌ای به شکل تصویر مساحت',
        // wegzeit8 (Mia of the German book = مریم)
        'Zeit $t$ in min': 'زمان $t$ به دقیقه', 't in min': 't به دقیقه', 's in m': 's به متر', 'Weg-Zeit-Diagramm des Schulwegs': 'گراف مسافه–زمان راه مکتب',
        'Zuhause': 'خانه', 'Haltestelle': 'ایستگاه', 'Schule': 'مکتب', 'Der Schulweg als Strecke, der Punkt zeigt, wo Mia gerade ist': 'راه مکتب به شکل قطعه خط؛ نقطه نشان می‌دهد که مریم حالا کجاست',
        'Mia ist in der Schule angekommen.': 'مریم به مکتب رسیده است.',
        // lgs8 (Einsetzungs- / Gleichsetzungs- / Additionsverfahren = روش تعویض / مساوی‌سازی / جمع)
        'Einsetzungsverfahren': 'روش تعویض', 'Gleichsetzungsverfahren': 'روش مساوی‌سازی', 'Additionsverfahren': 'روش جمع', 'Verfahren': 'روش',
        'Nächster Schritt': 'قدم بعدی', 'Neues Gleichungssystem': 'سیستم معادلات نو',
        'Die beiden Geraden des Gleichungssystems und ihr Schnittpunkt': 'دو خط مستقیم سیستم معادلات و نقطهٔ تقاطع آن‌ها',
        // streckung8 (zentrische Streckung = تجانس مرکزی, Streckfaktor = ضریب تجانس, Bild = تصویر)
        'Streckfaktor $k$': 'ضریب تجانس $k$', 'Original': 'اصل', 'Verhältnis': 'نسبت', 'Winkel bei $A$': 'زاویه در $A$', 'gleich': 'برابر', 'Fläche': 'مساحت',
        // aehnlich8
        'Ein Beispiel zeigen': 'نشان دادن یک مثال', 'dein Dreieck': 'مثلث شما', 'gegeben': 'داده‌شده', 'Ein gegebenes Dreieck und ein zweites Dreieck zum Vergleichen': 'یک مثلث داده‌شده و یک مثلث دوم برای مقایسه',
        'klein': 'کوچک', 'mittel': 'متوسط', 'groß': 'بزرگ', 'Winkel, gegeben': 'زاویه‌ها، داده‌شده', 'Winkel bei dir': 'زاویه‌های شما', 'Seiten\u00adverhältnis': 'نسبت ضلع‌ها',
        'Ähnlich!': 'متشابه!', 'Die drei Punkte liegen auf einer Geraden: Das ist kein Dreieck.': 'سه نقطه روی یک خط مستقیم قرار دارند: این مثلث نیست.',
        // gulliver8
        'k = 12 (Gulliver)': 'k = 12 (گالیور)', 'Streckfaktor': 'ضریب تجانس', 'großer Würfel': 'مکعب بزرگ', 'Faktor': 'ضریب',
        'Kantenlänge': 'طول ضلع', 'Oberfläche': 'مساحت تمام سطوح', 'Volumen': 'حجم',
        // schatten8 (Försterdreieck = مثلث جنگلبان)
        'Schattenmethode': 'روش سایه', 'Försterdreieck': 'مثلث جنگلبان', 'Methode': 'روش', 'Sonnenhöhe': 'ارتفاع آفتاب', 'Abstand $d$ zum Baum': 'فاصلهٔ $d$ تا درخت',
        'Höhe ausrechnen': 'ارتفاع را حساب کنید', 'Neuer Baum': 'درخت نو', 'Stab 2 m': 'چوب 2 متر', 'Treffer!': 'درست زدید!',
        'Baum und Stab mit ihren Schatten': 'درخت و چوب با سایه‌های آن‌ها', 'Höhenmessung mit dem Försterdreieck': 'اندازه‌گیری ارتفاع با مثلث جنگلبان',
        'Deine Peillinie geht über die Spitze hinweg: Geh näher heran.': 'خط نشانه‌گیری شما از بالای نوک درخت می‌گذرد: نزدیک‌تر بروید.',
        // sammel8 (Sammelbild = کارت جمع‌آوری, Tüte = پاکت, Album = البوم)
        'Größe des Albums': 'اندازهٔ البوم', 'Eine Tüte öffnen': 'یک پاکت را باز کنید', 'Bis das Album voll ist': 'تا البوم پر شود', '1000 Alben': '1000 البوم',
        'Neues Album': 'البوم نو', 'Voll!': 'پر شد!', 'Mittelwert': 'اوسط', 'Anzahl der Tüten bis zum vollen Album': 'تعداد پاکت‌ها تا پر شدن البوم',
        'Histogramm: wie viele Tüten 1000 Alben gebraucht haben': 'هستوگرام: 1000 البوم چند پاکت لازم داشتند',
        // mcpi8
        'Zufallspunkte in einem Quadrat, Treffer im Viertelkreis gelb': 'نقاط تصادفی در یک مربع؛ نقاط داخل ربع دایره زرد اند',
        // ziffern8 (Wappen / Zahl = شیر / خط, Augenzahl = تعداد خال)
        'als Münze': 'به حیث سکه', 'als Würfel': 'به حیث دانهٔ تاس', 'Lesart': 'طرز خواندن', 'Neue Tabelle': 'جدول نو', 'Augenzahl': 'تعداد خال',
        'absolut': 'مطلق', 'relativ': 'نسبی',
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    },
    phrase: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // rueckwaerts8
        ['Das passt nicht.', 'این درست نمی‌آید.'],
        ['Probier eine Zahl im ersten Kästchen, oder rechne rückwärts: Jede Rechnung wird durch ihre Umkehrung ersetzt, plus durch minus, mal durch geteilt.',
            'در خانهٔ اول یک عدد را امتحان کنید، یا از آخر به اول حساب کنید: هر عملیه با عملیهٔ معکوس آن عوض می‌شود، جمع با تفریق و ضرب با تقسیم.'],
        // gluecksrad8
        ['Tippe Felder im Rad an: Sie bilden das Ereignis $E$ (gelb). Dann dreh das Rad.', 'روی خانه‌های چرخ بزنید: آن‌ها حادثهٔ $E$ را می‌سازند (زرد). بعد چرخ را بچرخانید.'],
        ['Alle Felder sind gleich groß: ein <b>Laplace-Versuch</b>.', 'همهٔ خانه‌ها هم‌اندازه‌اند: یک <b>تجربهٔ لاپلاس</b>.'],
        ['Die Felder sind <b>verschieden groß</b>: Das ist <b>kein</b> Laplace-Versuch.', 'اندازهٔ خانه‌ها <b>مختلف</b> است: این تجربه <b>تجربهٔ لاپلاس نیست</b>.'],
        ['$ wäre falsch.', '$ نادرست می‌بود.'], ['Es zählt der Anteil am ganzen Rad: ', 'حصهٔ خانه‌ها از تمام چرخ مهم است: '],
        [' · Wahrscheinlichkeit $P(E)', ' · احتمال $P(E)'],
        // termbaum8
        ['Gerechnet wird von unten nach oben.', 'محاسبه از پایین به بالا انجام می‌شود.'],
        ['Tipp auf einen Knoten: Dann leuchtet sein Teilterm auf.', 'روی یک گره بزنید: آن وقت جزء افادهٔ آن روشن می‌شود.'],
        // (end prs-5)

        // book prs-8 mathegy8-prs:
        // shared by the widgets of this block: units out of TeX (Dari words inside a widget formula turn it right to left)
        ['\\,\\text{cm}^2$', '$ سانتی‌متر مربع'], ['\\,\\text{cm}$', '$ سانتی‌متر'], ['$ m', '$ متر'],
        // schatten8: the lengths of these formulas are in metres, said in the sentence around them
        ['\\dfrac{H}{2\\,\\text{m}}', '\\dfrac{H}{2}'], ['H = 2\\,\\text{m} \\cdot', 'H = 2 \\cdot'], ['H = d + 1{,}6\\,\\text{m}', 'H = d + 1{,}6'],
        // binomformeln8
        ['Das große Quadrat besteht aus vier Teilen: $a^2$, zweimal $ab$ und $b^2$. Wer nur $a^2 + b^2$ rechnet, vergisst die beiden blauen Rechtecke.',
            'مربع بزرگ از چهار حصه ساخته شده است: $a^2$، دو بار $ab$ و $b^2$. کسی که فقط $a^2 + b^2$ را حساب کند، دو مستطیل آبی را فراموش می‌کند.'],
        ['Vom Quadrat $a^2$ nimmst du die beiden roten Streifen $ab$ weg. Das grüne Eckquadrat $b^2$ steckt in beiden Streifen, du hast es also zweimal weggenommen. Einmal kommt es zurück: $+\\,b^2$.',
            'از مربع $a^2$ دو نوار سرخ $ab$ را جدا می‌کنید. مربع سبز کنج، $b^2$، در هر دو نوار است، پس آن را دو بار جدا کرده‌اید. یک بار دوباره اضافه می‌شود: $+\\,b^2$.'],
        ['Aus dem Quadrat $a^2$ wird die Ecke $b^2$ herausgeschnitten. Das blaue Stück wird gedreht und rechts angelegt: Es entsteht ein Rechteck mit den Seiten $a + b$ und $a - b$.',
            'از مربع $a^2$ کنج $b^2$ بریده می‌شود. توتهٔ آبی دور داده شده و به طرف راست گذاشته می‌شود: یک مستطیل با ضلع‌های $a + b$ و $a - b$ ساخته می‌شود.'],
        // wegzeit8
        ['geht zu Fuß zur Haltestelle', 'پیاده تا ایستگاه می‌رود'], ['Der Graph steigt gleichmäßig.', 'گراف به طور یکنواخت بالا می‌رود.'],
        ['wartet an der Haltestelle', 'در ایستگاه انتظار می‌کشد'], ['Der Graph verläuft waagerecht: Die Zeit läuft, der Weg bleibt gleich.', 'گراف افقی است: وقت می‌گذرد، مسافه یکسان می‌ماند.'],
        ['fährt mit dem Bus', 'با بس می‌رود'], ['Hier steigt der Graph am steilsten.', 'این‌جا گراف از همه تندتر بالا می‌رود.'],
        ['geht das letzte Stück zur Schule', 'آخرین حصهٔ راه را تا مکتب پیاده می‌رود'], ['Der Graph steigt flacher als beim ersten Fußweg.', 'گراف نسبت به راه پیادهٔ اول آهسته‌تر بالا می‌رود.'],
        ['$ m pro Minute. ', '$ متر در یک دقیقه. '],
        // lgs8
        ['<b>Probe</b> in beiden Gleichungen, dann die Lösungsmenge.', '<b>امتحان</b> در هر دو معادله، بعد ست حل.'],
        ['Klammer auflösen und zusammenfassen.', 'قوس را رفع کنید و حدهای مشابه را جمع کنید.'],
        ['Löse beide Gleichungen nach $y$ auf.', 'هر دو معادله را نسبت به $y$ حل کنید.'],
        ['Die rechten Seiten sind beide gleich $y$, also sind sie gleich: Gleichsetzen.', 'طرف‌های راست هر دو مساوی $y$ اند، پس با هم مساوی اند: مساوی قرار دادن.'],
        ['Alle $x$ nach links, alle Zahlen nach rechts, dann teilen.', 'همهٔ $x$ها به طرف چپ، همهٔ عددها به طرف راست، بعد تقسیم کنید.'],
        ['Multipliziere so, dass die Zahlen vor $y$ entgegengesetzt gleich werden.', 'طوری ضرب کنید که ضریب‌های $y$ قرینهٔ یک‌دیگر شوند.'],
        ['Addiere die beiden Gleichungen: $y$ fällt weg.', 'هر دو معادله را جمع کنید: $y$ حذف می‌شود.'],
        // streckung8
        ['Mit $k = 0$ fallen alle Bildpunkte auf $Z$: Das Bild ist nur noch ein Punkt.', 'با $k = 0$ همهٔ نقاط تصویر روی $Z$ می‌افتند: تصویر فقط یک نقطه است.'],
        ['Mit $k = 1$ bleibt jeder Punkt, wo er ist.', 'با $k = 1$ هر نقطه در جای خود می‌ماند.'],
        ['Mit $k = -1$ ist die Streckung eine Punktspiegelung an $Z$.', 'با $k = -1$ تجانس یک انعکاس مرکزی نسبت به $Z$ است.'],
        ['Bei negativem $k$ liegt jeder Bildpunkt auf der anderen Seite von $Z$. Die Bildstrecken sind $|k| = ', 'با $k$ منفی هر نقطهٔ تصویر در طرف دیگر $Z$ قرار دارد. قطعه خط‌های تصویر $|k| = '],
        ['$-mal so lang.', '$ برابر قطعه خط‌های اصلی اند.'], ['Eine <b>Vergrößerung</b>', 'یک <b>بزرگ‌سازی</b>'], ['<b>Eine Verkleinerung</b>', '<b>یک کوچک‌سازی</b>'],
        [': Jede Strecke wird $', ': هر قطعه خط $'], ['$-mal so lang, die Fläche $k^2 = ', '$ برابر می‌شود، مساحت $k^2 = '], ['$-mal so groß.', '$ برابر می‌شود.'],
        [' Alle Winkel bleiben gleich.', ' همهٔ زاویه‌ها یکسان می‌مانند.'],
        ['Zieh an $Z$, $A$, $B$ und $C$. Die gestrichelten Strahlen beginnen in $Z$ und gehen durch Punkt und Bildpunkt.',
            '$Z$، $A$، $B$ و $C$ را بکشید. نیم‌خط‌های نقطه‌چین از $Z$ شروع می‌شوند و از نقطه و تصویر آن می‌گذرند.'],
        // aehnlich8
        [' Alle Winkel stimmen überein, und alle Seiten sind mit demselben Faktor $k \\approx ', ' همهٔ زاویه‌ها برابر اند و همهٔ ضلع‌ها با یک ضریب $k \\approx '],
        ['$ gestreckt.', '$ بزرگ یا کوچک شده‌اند.'], [' Mit $k = 1$ sind die Dreiecke sogar kongruent.', ' با $k = 1$ مثلث‌ها حتی انطباق‌پذیر اند.'],
        ['Noch nicht ähnlich: ', 'هنوز متشابه نیست: '], ['Nur ein Winkel stimmt.', 'فقط یک زاویه برابر است.'], ['Kein Winkel stimmt.', 'هیچ زاویه‌ای برابر نیست.'],
        [' Die Seitenverhältnisse sind verschieden.', ' نسبت‌های ضلع‌ها مختلف اند.'],
        ['Zieh die gelben Ecken auf die Gitterpunkte. Schaffst du ein Dreieck, das ähnlich zum gegebenen ist, aber anders liegt?',
            'رأس‌های زرد را روی نقاط شبکه بکشید. آیا می‌توانید مثلثی بسازید که با مثلث داده‌شده متشابه باشد، اما در جای دیگری قرار داشته باشد؟'],
        // gulliver8
        ['Gulliver ist 12-mal so groß wie ein Liliputaner. Seine Haut hat also die $144$-fache Fläche, sein Körper das $1728$-fache Volumen. ',
            'گالیور 12 برابر یک آدم لیلی‌پوت بزرگ است. پس پوست او $144$ برابر مساحت و بدن او $1728$ برابر حجم دارد. '],
        ['Bei Jonathan Swift rechnen die Mathematiker des Kaisers genau so und geben ihm jeden Tag Essen für 1724 Liliputaner, vier weniger als $12^3$.',
            'در کتاب جاناتان سویفت، ریاضی‌دانان امپراتور پوره همین طور حساب می‌کنند و هر روز به او غذای 1724 آدم لیلی‌پوت را می‌دهند، چهار کمتر از $12^3$.'],
        // schatten8
        ['Gemessen: Der Stab ist $2$ m hoch, sein Schatten ist $s \\approx ', 'اندازه شد: چوب $2$ متر بلند است، سایهٔ آن $s \\approx '],
        ['$ m lang. Der Schatten des Baums ist $S \\approx ', '$ متر دراز است. سایهٔ درخت $S \\approx '], ['$ m lang.', '$ متر دراز است.'],
        ['Die Sonnenstrahlen fallen parallel ein. Das blaue und das gelbe Dreieck sind deshalb ähnlich: $', 'شعاع‌های آفتاب موازی می‌تابند. به همین خاطر مثلث آبی و مثلث زرد متشابه اند: $'],
        ['. Tatsächlich ist der Baum $', '. در حقیقت درخت $'], ['$ m hoch.', '$ متر بلند است.'],
        ['Du hältst ein gleichschenklig-rechtwinkliges Dreieck vor das Auge (Augenhöhe $1{,}6$ m) und peilst an seiner langen Seite entlang. Diese Linie steigt unter $45^\\circ$: ',
            'شما یک مثلث قایم‌الزاویهٔ متساوی‌الساقین را پیش چشم می‌گیرید (ارتفاع چشم $1{,}6$ متر) و در امتداد ضلع درازتر آن نشانه می‌گیرید. این خط با زاویهٔ $45^\\circ$ بالا می‌رود: '],
        [' Du siehst genau die Spitze. ', ' شما پوره نوک درخت را می‌بینید. '], ['Du siehst den Baum in $', 'شما درخت را در ارتفاع $'],
        ['$ m Höhe, unter der Spitze: Geh weiter zurück.', '$ متر، پایین‌تر از نوک، می‌بینید: بیشتر عقب بروید.'],
        // sammel8
        ['Geöffnet: $', 'باز شده: $'], ['$ Tüten · im Album: $', '$ پاکت · در البوم: $'], ['$ Bildern · doppelt: $', '$ کارت · تکراری: $'],
        ['1000 Alben: Im Mittel brauchte man ', '1000 البوم: به طور اوسط '], ['$ Tüten', '$ پاکت لازم بود'], [' (am wenigsten $', ' (کمترین $'], ['$, am meisten $', '$، بیشترین $'],
        ['Man kann es auch ausrechnen, mit Mitteln aus der Oberstufe: $', 'این را با وسایل صنف‌های بالاتر حساب هم می‌توان کرد: $'],
        // mcpi8
        ['Von $', 'از $'], ['$ Punkten liegen $', '$ نقطه، $'], ['$ im Viertelkreis, das ist der Anteil $', '$ نقطه در ربع دایره قرار دارند، یعنی حصهٔ $'],
        ['Der Viertelkreis bedeckt $\\tfrac{\\pi}{4}$ des Quadrats, also ist ', 'ربع دایره $\\tfrac{\\pi}{4}$ مربع را می‌پوشاند، پس '], ['(Abweichung $', '(تفاوت $'],
        ['Noch keine Punkte. Lass es regnen!', 'هنوز هیچ نقطه‌ای نیست. بگذارید باران ببارد!'],
        // ziffern8
        ['Gerade Ziffer (0, 2, 4, 6, 8) = Wappen, ungerade = Zahl. Jede Ziffer ist ein Münzwurf.', 'رقم جفت (0، 2، 4، 6، 8) یعنی شیر، رقم طاق یعنی خط. هر رقم یک پرتاب سکه است.'],
        ['Wappen: $', 'شیر: $'], ['$ · Zahl: $', '$ · خط: $'], ['$ · relative Häufigkeit von Wappen: $', '$ · فریکونسی نسبی شیر: $'],
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    ],
    rule: [
        // prs0: (shared words of this module, by the orchestrator)
        // book prs-5 mathe7-prs:
        // rueckwaerts8: the puzzle in words («یک عدد را در ذهن می‌گیرم …»), the try, the backward solution
        [/Ich denke mir eine Zahl und rechne: (.+?)\. Heraus kommt \$([^$]*)\$\. Welche Zahl war es\?/g, (m, ops, e) => 'یک عدد را در ذهن می‌گیرم و حساب می‌کنم: ' +
            ops.split(', dann ').map(q => q.replace(/^plus (\d+)$/, '$1 را جمع می‌کنم').replace(/^minus (\d+)$/, '$1 را تفریق می‌کنم').replace(/^mal (\d+)$/, 'در $1 ضرب می‌کنم')
                .replace(/^geteilt durch (\d+)$/, 'بر $1 تقسیم می‌کنم')).join('، بعد ') + '. نتیجه $' + e + '$ می‌شود. آن عدد کدام بود؟'],
        [/Mit \$([^$]*)\$ kommt \$([^$]*)\$ heraus\. /g, (m, a, b) => 'با $' + a + '$ نتیجه $' + b + '$ می‌شود. '],
        [/Rückwärts von \$([^$]*)\$ aus, mit den Umkehrrechnungen: Die Startzahl ist <b>([^<]*)<\/b>\./g,
            (m, e, z) => 'از $' + e + '$ به عقب، با عملیه‌های معکوس: عدد شروع <b>' + z + '</b> است.'],
        // gluecksrad8: the aria label, the last spin and the counts
        [/Glücksrad mit (\d+) Feldern/g, 'چرخ بخت با $1 خانه'],
        [/Zuletzt: Feld <b>(\d+)<\/b>, \$E\$ ist (nicht )?eingetreten\./g, (m, f, n) => 'آخرین بار: خانهٔ <b>' + f + '</b>، حادثهٔ $E$ ' + (n ? 'واقع نشد.' : 'واقع شد.')],
        [/Gedreht: \$([^$]*)\$-mal · \$E\$ eingetreten: \$([^$]*)\$-mal · relative Häufigkeit /g,
            (m, a, b) => 'چرخانده شد: $' + a + '$ بار · حادثهٔ $E$ واقع شد: $' + b + '$ بار · فریکونسی نسبی '],
        // termbaum8: "Der Term $3x + 4$ ist eine <b>Summe</b>: Zuletzt wird addiert. Summanden: $3x$ und $4$.", the value, the selected node, the aria
        ...(() => {
            const NOM = { Summe: 'حاصل جمع', Differenz: 'حاصل تفریق', Produkt: 'حاصل ضرب', Quotient: 'خارج قسمت', Potenz: 'طاقت' };
            const LAST = { Summe: 'جمع', Differenz: 'تفریق', Produkt: 'ضرب', Quotient: 'تقسیم', Potenz: 'به طاقت رساندن' };
            const PART = { 'Summanden': 'اجزای جمع', 'Minuend und Subtrahend': 'مفروق منه و مفروق', 'Faktoren': 'اجزای ضربی', 'Dividend und Divisor': 'مقسوم و مقسوم علیه' };
            return [
                [/Der Term \$([^$]*)\$ ist eine? <b>(Summe|Differenz|Produkt|Quotient|Potenz)<\/b>: Zuletzt wird (?:addiert|subtrahiert|multipliziert|dividiert|potenziert)\. /g,
                    (m, t, k) => 'افادهٔ $' + t + '$ یک <b>' + NOM[k] + '</b> است: آخرین عملیه ' + LAST[k] + ' است. '],
                [/(Summanden|Minuend und Subtrahend|Faktoren|Dividend und Divisor): \$([^$]*)\$ und \$([^$]*)\$\./g,
                    (m, p, a, b) => PART[p] + ': $' + a + '$ و $' + b + '$.'],
                [/Basis \$([^$]*)\$, Exponent \$([^$]*)\$\./g, (m, a, b) => 'قاعده $' + a + '$، طاقت‌نما $' + b + '$.'],
                [/Für \$x = ([^$]*)\$ hat er den Wert (<span class="b-res">\$[^$]*\$<\/span>)\. /g, (m, v, r) => 'برای $x = ' + v + '$ قیمت آن ' + r + ' است. '],
                [/Ausgewählt: der Teilterm \$([^$]*)\$, eine? (Summe|Differenz|Produkt|Quotient|Potenz) mit dem Wert \$([^$]*)\$\./g,
                    (m, t, k, v) => 'انتخاب شده: جزء افادهٔ $' + t + '$، یک ' + NOM[k] + ' با قیمت $' + v + '$.'],
                [/Ausgewählt: die Variable \$x\$ mit dem Wert \$([^$]*)\$\./g, (m, v) => 'انتخاب شده: متحول $x$ با قیمت $' + v + '$.'],
                [/Ausgewählt: die Zahl \$([^$]*)\$\./g, (m, v) => 'انتخاب شده: عدد $' + v + '$.'],
                [/Rechenbaum des Terms ([^"<]*)/g, (m, t) => 'درخت محاسبهٔ افادهٔ ' + t],
            ];
        })(),
        // (end prs-5)

        // book prs-8 mathegy8-prs:
        // labels that other dictionaries translate in another sense (gy6 "Bild" = شکل, gy5 "Einheitswürfel" plural, os7 "Länge $a$" with cm)
        [/<th>Bild<\/th>/g, '<th>تصویر</th>'], [/>Einheitswürfel</g, '>مکعب واحد<'], [/>Länge \$([ab])\$</g, (m, v) => '>طول $' + v + '$<'],
        // slider values with a unit (wegzeit8, schatten8)
        [/^([-−]?\d+(?:,\d+)?) min$/, '$1 دقیقه'], [/^([-−]?\d+(?:,\d+)?) m$/, '$1 متر'],
        // wegzeit8: where Mia (مریم) is, what she does
        [/Nach \$t = ([^$]*)\$ min ist Mia <span class="b-res">\$([^$]*)\$ m<\/span> von zu Hause entfernt\./g,
            (m, t, v) => 'بعد از $t = ' + t + '$ دقیقه، مریم <span class="b-res">$' + v + '$ متر</span> از خانه دور است.'],
        [/\bSie (?=geht |wartet |fährt )/g, 'او '],
        // lgs8: the steps with a variable in them
        [/Löse Gleichung I nach \$([^$]*)\$ auf\./g, (m, v) => 'معادلهٔ I را نسبت به $' + v + '$ حل کنید.'],
        [/Setze das für \$([^$]*)\$ in Gleichung II ein\./g, (m, v) => 'این را به جای $' + v + '$ در معادلهٔ II قرار دهید.'],
        [/Nach \$([^$]*)\$ auflösen\./g, (m, v) => 'نسبت به $' + v + '$ حل کنید.'],
        [/Setze \$([^$]*)\$ in die umgestellte Gleichung ein\./g, (m, v) => '$' + v + '$ را در معادلهٔ تبدیل‌شده قرار دهید.'],
        [/Setze \$([^$]*)\$ in Gleichung I \(umgestellt\) ein\./g, (m, v) => '$' + v + '$ را در معادلهٔ I (تبدیل‌شده) قرار دهید.'],
        [/Setze \$([^$]*)\$ in Gleichung I ein\./g, (m, v) => '$' + v + '$ را در معادلهٔ I قرار دهید.'],
        [/Schritt (\d+) von (\d+): erst selbst überlegen, dann aufdecken\./g, 'قدم $1 از $2: اول خودتان فکر کنید، بعد نشان دهید.'],
        // streckung8, gulliver8: aria labels and the factor sentence
        [/Zentrische Streckung des Dreiecks ABC am Zentrum Z mit dem Faktor ([-−]?\d+(?:,\d+)?)/g, 'تجانس مرکزی مثلث ABC با مرکز Z و ضریب $1'],
        [/Ein Einheitswürfel und ein Würfel aus (\d+) hoch drei Einheitswürfeln/g, 'یک مکعب واحد و یک مکعب از $1 به طاقت سه مکعب واحد'],
        [/Alle Längen werden \$([^$]*)\$-mal so groß, jede Fläche \$([^$]*)\$-mal so groß, das Volumen \$([^$]*)\$-mal so groß\./g,
            (m, a, b, c) => 'همهٔ طول‌ها $' + a + '$ برابر، هر مساحت $' + b + '$ برابر و حجم $' + c + '$ برابر بزرگ می‌شود.'],
        // schatten8: the forester's triangle
        [/Auf \$d = ([^$]*)\$ m steigt sie um \$([^$]*)\$ m\./g, (m, a, b) => 'در فاصلهٔ $d = ' + a + '$ متر این خط $' + b + '$ متر بالا می‌رود.'],
        // sammel8: album sizes, the slots, the question
        [/^(\d+) Bilder$/, '$1 کارت'], [/>(\d+) Bilder</g, '>$1 کارت<'], [/^Bild (\d+)$/, 'کارت $1'],
        [/Jede Tüte enthält ein Bild\. Alle (\d+) Bilder sind gleich häufig\. Wie viele Tüten brauchst du, bis das Album voll ist\?/g,
            'هر پاکت یک کارت دارد. هر $1 کارت به یک اندازه زیاد پیدا می‌شوند. تا پر شدن البوم چند پاکت لازم دارید؟'],
        // mcpi8: the buttons "+1.000 Punkte"
        [/^\+(\d[\d\u202f]*) Punkte$/, '\u2066+$1\u2069 نقطه'], [/>\+(\d[\d\u202f]*) Punkte</g, '>\u2066+$1\u2069 نقطه<'],
        // ziffern8
        [/Ziffern 1 bis 6 sind Augenzahlen, 0, 7, 8 und 9 werden übersprungen \(grau\)\. So entstehen (\d+) Würfe\./g,
            'رقم‌های 1 تا 6 تعداد خال اند؛ 0، 7، 8 و 9 جا انداخته می‌شوند (خاکستری). به این ترتیب $1 پرتاب به دست می‌آید.'],
        // (end prs-8)

        // book prs-11 mathe10-prs:
        // (end prs-11)
    ]
});
