/* js/buch-tr/analysis.js — Turkish for the widgets of js/buch-analysis.js.
 * Loaded by the Turkish editions right after js/buch-analysis.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package tr2-prep (08.11.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('analysis', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // the pictures of the optimisation problems (optimieren): box, tin, pen at a wall
        'Karton mit ausgeschnittenen Ecken': 'Köşeleri kesilmiş karton', 'Zylindrische Dose': 'Silindir biçimli konserve kutusu',
        'Gehege an einer Mauer': 'Bir duvarın kenarında çevrili alan', 'Mauer': 'Duvar',
        // book tr-2 mathe12-tr:
        // the cover of the start page (BGY 12)
        'Titelbild: Kurve mit Wendetangente und Ableitung, Binomialverteilung und ein Vektor im Raum':
            'Kapak resmi: büküm noktasındaki teğetiyle bir eğri ve türevi, bir binom dağılımı ve uzayda bir vektör',
        // grenzwert (lb2-1): Grenzwert = limit, waagerechte / senkrechte Asymptote = yatay / düşey asimptot, Loch = delik
        'Annäherung, Schritt $k$': 'Yaklaşma, adım $k$', 'Graph mit Annäherung an einen Grenzwert': 'Bir limite yaklaşan grafik',
        'Annäherung:': 'Yaklaşma:', 'Richtung': 'Yön',
        // sekante, ableitungsgraph (lb2-2): Sekante = kesen, Tangente = teğet, Steigung = eğim, f′ = "f üssü"
        'Abstand $h$ von $P$ zu $Q$': '$P$ ile $Q$ arasındaki uzaklık $h$', 'Tangente zeigen': 'Teğeti göster', 'Tangente ausblenden': 'Teğeti gizle',
        'Sekante durch P und Q nähert sich der Tangente': 'P ve Q noktalarından geçen kesen teğete yaklaşıyor',
        'Ganzen Graphen von f′ zeigen': 'f′ grafiğinin tamamını göster', 'Spur löschen': 'İzi sil',
        'Oben: f mit Tangente. Ziehe den Punkt P. Unten: Jede Tangentensteigung wird zu einem Punkt des Graphen von f′.':
            'Üstte: teğetiyle birlikte f. P noktasını sürükle. Altta: Her teğet eğimi, f′ grafiğinin bir noktası olur.',
        'Graph von f mit Tangente': 'Teğetiyle birlikte f grafiği', 'Graph der Ableitung f Strich': 'Türev fonksiyonu f üssünün grafiği',
        // ableiten (lb2-3): ableiten = türevini almak ("Türevini al"), Potenzen = kuvvetler, Wurzeln = kökler, Produkte = çarpımlar
        'Potenzen': 'Kuvvetler', 'Summen': 'Toplamlar', 'Wurzeln und Brüche': 'Kökler ve kesirler', 'eˣ und sin x': 'eˣ ve sin x', 'Produkte': 'Çarpımlar',
        'Gemischt': 'Karışık', 'Aufgabenart': 'Alıştırma türü', 'z. B. 6x^2 - 2 oder cos x': 'örn. 6x^2 - 2 ya da cos x', 'Lösung': 'Çözüm',
        'Neue Aufgabe': 'Yeni alıştırma',
        // kurve (lb2-4): Hochpunkt / Tiefpunkt / Wendepunkt / Sattelpunkt = yerel maksimum noktası T (tepe) / yerel minimum noktası D (dip) /
        // büküm noktası B / eyer noktası; the letters on the canvas by the rule below
        '$a$ (vor $x^3$)': '$a$ ($x^3$\'ün katsayısı)', '$b$ (vor $x^2$)': '$b$ ($x^2$\'nin katsayısı)', '$c$ (vor $x$)': '$c$ ($x$\'in katsayısı)', 'Zeige auch:': 'Ayrıca göster:',
        'nur f': 'yalnızca f', 'f′ und f″': 'f′ ve f″', 'Ableitungen zeigen': 'Türevleri göster',
        'Graph einer Funktion dritten Grades mit Extrem- und Wendepunkten': 'Ekstremum ve büküm noktalarıyla üçüncü dereceden bir fonksiyonun grafiği',
        'Intervall': 'Aralık', 'konstant': 'sabit', 'steigt ↗': 'artar ↗', 'fällt ↘': 'azalır ↘',
        // tangente (lb2-5): Normale = normal doğrusu, Berührpunkt = değme noktası
        'Tangente und Normale an einen Graphen': 'Bir grafiğe teğet ve normal',
        // steckbrief, optimieren (lb2-6): Steckbrief = koşullardan fonksiyon, Ansatz = başlangıç, Zielfunktion = amaç fonksiyonu,
        // Nebenbedingung = kısıt ("Zaun an der Mauer" and "Probe" are in funktionen, tr-1); the surface of the tin is A (tr-1: yüzey alanı A), not O (rule below)
        'Parabel durch 3 Punkte': '3 noktadan geçen parabol', 'Kubisch: Extrempunkt + 2 Punkte': 'Üçüncü derece: ekstremum noktası + 2 nokta',
        'Kubisch: Wendepunkt mit Tangente + Punkt': 'Üçüncü derece: teğetiyle büküm noktası + nokta', 'Bedingungen': 'Koşullar',
        'Steigung im Wendepunkt $m$': 'Büküm noktasındaki eğim $m$', 'Funktion aus Bedingungen': 'Koşullardan fonksiyon',
        'Schachtel': 'Kutu', 'Dose': 'Konserve kutusu', 'Problem': 'Problem', 'Zielfunktion': 'Amaç fonksiyonu',
        'Lösung mit der Ableitung': 'Türevle çözüm', 'x in cm': 'x (cm)', 'V in cm³': 'V (cm³)', 'r in cm': 'r (cm)',
        'O in cm²': 'A (cm²)', 'x in m': 'x (m)', 'A in m²': 'A (m²)',
        // book tr-3 mathe13-tr:
        // schar (lb6): Funktionenschar = fonksiyon ailesi, Ortskurve = yer eğrisi
        'Funktionenschar': 'Fonksiyon ailesi', 'Funktionenschar mit Ortskurve': 'Yer eğrisiyle fonksiyon ailesi', 'Parameter $a$': 'Parametre $a$',
        // gewinn (lb6): Kosten K = maliyet, Erlös E = gelir, Gewinn G = kâr (the letters of the widget stay), Gewinnschwelle = başabaş noktası
        'Verkaufspreis $p$ (€ pro Stück)': 'Satış fiyatı $p$ (adet başına €)', 'x in Stück': 'adet cinsinden x', 'Kosten, Erlös und Gewinn': 'Maliyet, gelir ve kâr',
        'Bei diesem Preis wird nie Gewinn gemacht.': 'Bu fiyatta hiç kâr edilmez.', 'Kein positives Gewinnmaximum.': 'Pozitif bir maksimum kâr yok.',
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // integrieren (lb3-1): the kind "Lineare Verkettung" (the phrase with colon exists) and the placeholder
        // book tr-6 mathefos11-tr:
        // book tr-7 mathefos12-tr:
        // efunktion (FOS 12, 2.1 and 4.2): modes, sliders, how often the interest is paid
        'Welche Basis?': 'Hangi taban?', 'a = e setzen': 'a = e al', 'Zinseszins': 'Bileşik faiz', 'Was wird gezeigt?': 'Ne gösteriliyor?',
        'Exponentialfunktionen und die Eulersche Zahl e': 'Üstel fonksiyonlar ve Euler sayısı e',
        'im Exponenten $b$': 'üsteki $b$', 'Verschiebung $c$': 'öteleme $c$', 'Verzinsung': 'Faiz işletme',
        'jährlich': 'yıllık', 'halbjährlich': 'altı aylık', 'vierteljährlich': 'üç aylık', 'monatlich': 'aylık', 'wöchentlich': 'haftalık',
        'täglich': 'günlük', 'stündlich': 'saatlik', 'minütlich': 'dakikalık',
        // bruchfunktion (FOS 12, 4.1): presets, degree switches, sliders
        'Polstelle': 'Kutup noktası', 'Lücke': 'Delik', 'ohne Vorzeichenwechsel': 'işaret değişimsiz', 'schiefe Asymptote': 'Eğik asimptot',
        'Beispiele:': 'Örnekler:', 'Zähler:': 'Pay:', 'Nenner:': 'Payda:', 'Grad 0': '0. derece', 'Grad 1': '1. derece', 'Grad 2': '2. derece',
        'Grad des Zählers': 'Payın derecesi', 'Grad des Nenners': 'Paydanın derecesi', 'Faktor $k$': 'Çarpan $k$',
        'Graph einer gebrochenrationalen Funktion mit Polstellen, Lücken und Asymptoten': 'Kutup noktaları, delikler ve asimptotlarla bir rasyonel fonksiyonun grafiği',
        // book tr-8 mathegy12-tr:
        'Titelbild: eine Fläche unter einer Kurve mit Trapezen, ein Histogramm mit rotem Ablehnungsbereich, eine Gerade durch eine Ebene mit ihrem Schnittwinkel und dem Normalenvektor':
            'Kapak resmi: bir eğrinin altında yamuklarla bir alan, kırmızı ret bölgeli bir histogram, bir düzlemi kesişme açısıyla delen bir doğru ve normal vektör',
        // integrieren (lb5-1): Stammfunktion = ilkel fonksiyon, lineare Verkettung = doğrusal bileşke
        'Lineare Verkettung': 'Doğrusal bileşke', 'z. B. x^3/3 - 2x oder -cos(2x)/2': 'örn. x^3/3 - 2x ya da -cos(2x)/2',
        // abstandmin (lb8-1): Abstandsfunktion = uzaklık fonksiyonu, Lotfußpunkt = dikme ayağı
        'Gerade': 'Doğru', 'Wurzelkurve': 'Karekök eğrisi', 'Kurve:': 'Eğri:', '$x$-Koordinate von $Q$': '$Q$ noktasının $x$ koordinatı',
        'Zieh den Punkt P. Der Schieber bewegt Q auf der Kurve, unten wächst und schrumpft der Abstand d(x).': 'P noktasını sürükle. Kaydırıcı Q’yu eğri üzerinde hareket ettirir, altta d(x) uzaklığı büyür ve küçülür.',
        'Kurve, Punkt P und der Punkt Q auf der Kurve mit ihrem Abstand': 'Eğri, P noktası ve eğri üzerindeki Q noktası, aralarındaki uzaklıkla',
        'Abstandsfunktion d(x) mit ihrem Minimum': 'Minimumuyla d(x) uzaklık fonksiyonu',
        // geradenschar (lb8-2): Geradenschar = doğru ailesi, Büschel = demet
        'Büschel': 'Demet', 'Parallelen': 'Paraleller', 'Gerade und Parabel': 'Doğru ve parabol', 'Geradenschar': 'Doğru ailesi',
        'Geradenschar mit der hervorgehobenen Geraden für den gewählten Parameter': 'Seçilen parametrenin doğrusu vurgulanmış doğru ailesi',
        // book tr-9 mathegy11-tr:
        // bruchfunktion (lb1-4): Polstelle = kutup noktası, (hebbare) Lücke = (kaldırılabilir) delik, Zählergrad = payın derecesi
        'Polstelle': 'Kutup noktası', 'Lücke': 'Delik', 'ohne Vorzeichenwechsel': 'İşaret değişimsiz', 'schiefe Asymptote': 'Eğik asimptot',
        'Beispiele:': 'Örnekler:', 'Zähler:': 'Pay:', 'Nenner:': 'Payda:', 'Grad 0': 'Derece 0', 'Grad 1': 'Derece 1', 'Grad 2': 'Derece 2',
        'Grad des Zählers': 'Payın derecesi', 'Grad des Nenners': 'Paydanın derecesi', 'Faktor $k$': 'Çarpan $k$',
        'Graph einer gebrochenrationalen Funktion mit Polstellen, Lücken und Asymptoten': 'Kutup noktaları, delikleri ve asimptotlarıyla bir rasyonel fonksiyonun grafiği',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs analysis/*)
        // the derivative tasks (TASKS of ableiten): Potenz-/Summen-/Faktor-/Produktregel = kuvvet / toplam / sabitle çarpım / çarpım kuralı
        ['$ und $', '$ ve $'], ['$, und $', '$ ve $'], [', also $', ', yani $'],
        ['Potenzregel $(x^n)\' = n\\,x^{n-1}$ und Faktorregel: Der Faktor bleibt stehen.', 'Kuvvet kuralı $(x^n)\' = n\\,x^{n-1}$ ve sabitle çarpım kuralı: Çarpan olduğu gibi kalır.'],
        ['Summenregel: Jeder Summand wird einzeln abgeleitet. Ein konstanter Summand fällt weg.', 'Toplam kuralı: Her terimin türevi ayrı ayrı alınır. Sabit bir terim düşer.'],
        ['Die Potenzregel gilt auch für rationale Exponenten: ', 'Kuvvet kuralı rasyonel üsler için de geçerlidir: '],
        ['Summenregel; $\\mathrm{e}^x$ bleibt beim Ableiten $\\mathrm{e}^x$.', 'Toplam kuralı; $\\mathrm{e}^x$\'in türevi yine $\\mathrm{e}^x$\'tir.'],
        ['Produktregel $(u \\cdot v)\' = u\'v + uv\'$ mit ', 'Çarpım kuralı $(u \\cdot v)\' = u\'v + uv\'$; burada '], ['Produktregel mit $u = ', 'Çarpım kuralı: $u = '],
        // the antiderivative tasks (TASKS of integrieren): Stammfunktion = ilkel fonksiyon (belirsiz integral), integrieren = integralini almak
        ['Potenzregel rückwärts: Exponent um 1 erhöhen, durch den neuen Exponenten teilen, ', 'Kuvvet kuralı tersinden: Üssü 1 artır, yeni üsse böl, '],
        ['Summen- und Faktorregel: Jeder Summand wird einzeln integriert, ein Faktor bleibt stehen. Eine Konstante $a$ hat die Stammfunktion $ax$.',
            'Toplam ve sabitle çarpım kuralı: Her terimin integrali ayrı ayrı alınır, çarpan olduğu gibi kalır. Bir $a$ sabitinin ilkel fonksiyonu $ax$\'tir.'],
        ['$: Exponent $\\tfrac12 + 1 = \\tfrac32$, durch $\\tfrac32$ teilen heißt mit $\\tfrac23$ malnehmen.', '$: üs $\\tfrac12 + 1 = \\tfrac32$; $\\tfrac32$\'ye bölmek $\\tfrac23$ ile çarpmak demektir.'],
        ['$: Exponent $-1$, durch $-1$ teilen, also $', '$: üs $-1$, $-1$\'e böl, yani $'],
        ['$: Exponent $\\tfrac12$, durch $\\tfrac12$ teilen heißt verdoppeln.', '$: üs $\\tfrac12$; $\\tfrac12$\'ye bölmek iki katına çıkarmak demektir.'],
        ['Die Potenzregel gilt für jeden Exponenten $r \\neq -1$: ', 'Kuvvet kuralı her $r \\neq -1$ üssü için geçerlidir: '],
        ['$ ist seine eigene Ableitung, also auch seine eigene Stammfunktion.', '$ kendi türevidir, dolayısıyla kendi ilkel fonksiyonudur da.'],
        ['Die Lücke der Potenzregel: ', 'Kuvvet kuralının boşluğu: '], ['. Für $x > 0$ reicht $\\ln x$.', '. $x > 0$ için $\\ln x$ yeterlidir.'],
        ['Lineare Verkettung: ', 'Doğrusal iç fonksiyon: '],
        ['. Probe: Die Kettenregel liefert den Faktor $a$, $\\tfrac1a$ hebt ihn auf.', '. Kontrol: Zincir kuralı $a$ çarpanını verir, $\\tfrac1a$ onu yok eder.'],
        ['$: erst die Stammfunktion von $\\sin$, dann durch die innere Ableitung $a$ teilen.', '$: önce $\\sin$\'in ilkel fonksiyonu, sonra iç türev $a$\'ya böl.'],
        ['$: Potenzregel für die Klammer, dann durch die innere Ableitung teilen.', '$: parantez için kuvvet kuralı, sonra iç türeve böl.'],
        // book tr-2 mathe12-tr:
        // grenzwert
        ['$x$ links', '$x$ (soldan)'], ['$x$ rechts', '$x$ (sağdan)'],
        ['links gegen $-\\infty$, rechts gegen $+\\infty$: kein Grenzwert, senkrechte Asymptote $x = 1$',
            'soldan $-\\infty$\'a, sağdan $+\\infty$\'a gider: limit yok, düşey asimptot $x = 1$'],
        ['wächst über alle Grenzen: $f(x) \\to \\infty$, kein Grenzwert', 'sınırsız büyür: $f(x) \\to \\infty$, limit yok'],
        ['An der Stelle $x = 1$ ist $f$ nicht definiert, der Graph hat dort ein Loch. Der Grenzwert existiert trotzdem: Kürzen gibt $',
            '$x = 1$ noktasında $f$ tanımsızdır, grafiğin orada bir deliği vardır. Limit yine de vardır: Sadeleştirince $'],
        ['Bei $x = 0$ ist $f$ nicht definiert. Die Werte kommen trotzdem beliebig nah an 1 heran.', '$x = 0$\'da $f$ tanımsızdır. Değerler yine de 1\'e istenildiği kadar yaklaşır.'],
        ['Der Graph pendelt um die $x$-Achse, die Ausschläge werden immer kleiner.', 'Grafik $x$ ekseni etrafında salınır, salınımlar giderek küçülür.'],
        ['Waagerechte Asymptote: $y = ', 'Yatay asimptot: $y = '],
        // sekante, ableitungsgraph
        ['$ mit $h = ', '$; $h = '], ['Sekantensteigung (Differenzenquotient): $', 'Kesenin eğimi (fark oranı): $'],
        ['Tangentensteigung: $f', 'Teğetin eğimi: $f'], ['· Für $h \\to 0$ wird aus der Sekante die Tangente.', '· $h \\to 0$ için kesen teğete dönüşür.'],
        ['· Mach $h$ kleiner.', '· $h$\'yi küçült.'],
        // ableiten
        ['Leite ab: $f(x) = ', 'Türevini al: $f(x) = '], ['Das kann ich nicht lesen. Schreibe zum Beispiel ', 'Bunu okuyamıyorum. Örneğin şöyle yaz: '],
        ['<b>Richtig!</b>', '<b>Doğru!</b>'], ['Noch nicht. Tipp: ', 'Henüz değil. İpucu: '],
        // kurve
        ['Hochpunkt $H', 'Yerel maksimum noktası $T'], ['Tiefpunkt $T', 'Yerel minimum noktası $D'], ['keine Extrempunkte', 'ekstremum noktası yok'],
        [' · Sattelpunkt bei $x = ', ' · eyer noktası: $x = '], ['Wendepunkt $W', 'Büküm noktası $B'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am kleinsten.', '$: Orada $f\'\'(x) = 0$\'dır ve eğim en küçüktür.'],
        ['$: Dort ist $f\'\'(x) = 0$ und die Steigung am größten.', '$: Orada $f\'\'(x) = 0$\'dır ve eğim en büyüktür.'],
        ['Für $a = 0$ ist $f$ eine Parabel (oder Gerade) ohne Wendepunkt.', '$a = 0$ için $f$, büküm noktası olmayan bir paraboldür (ya da doğrudur).'],
        // tangente
        ['$ · Berührpunkt $P', '$ · değme noktası $P'], ['Tangente: $', 'Teğet: $'],
        ['Normale (senkrecht zur Tangente, $m_n = -\\tfrac{1}{m_t}$): $', 'Normal (teğete dik, $m_n = -\\tfrac{1}{m_t}$): $'],
        // steckbrief
        ['Lösung: $f(x) = ', 'Çözüm: $f(x) = '], ['Ansatz: $f(x) = ', 'Başlangıç: $f(x) = '],
        ['Achtung: Bei $E$ ist $f\'\'(x) = 0$, das ist ein Sattelpunkt, kein Extrempunkt.', 'Dikkat: $E$\'de $f\'\'(x) = 0$\'dır; bu bir eyer noktasıdır, ekstremum noktası değil.'],
        ['< 0$, also ein Hochpunkt.', '< 0$, yani bir yerel maksimum noktası.'], ['> 0$, also ein Tiefpunkt.', '> 0$, yani bir yerel minimum noktası.'],
        ['Mit diesen Bedingungen hat das Gleichungssystem keine eindeutige Lösung. Zwei Punkte mit gleichem $x$?',
            'Bu koşullarla denklem sisteminin tek bir çözümü yok. Aynı $x$\'e sahip iki nokta mı var?'],
        // optimieren
        ['Aus einem Karton von 30 cm × 20 cm werden an den Ecken Quadrate mit der Seite $x$ ausgeschnitten und die Ränder hochgeklappt. Für welches $x$ wird das Volumen der offenen Schachtel am größten?',
            '30 cm × 20 cm\'lik bir kartonun köşelerinden kenarı $x$ olan kareler kesiliyor ve kenarlar yukarı katlanıyor. Üstü açık kutunun hacmi hangi $x$ için en büyük olur?'],
        ['Eine zylindrische Dose soll 1 Liter fassen ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Für welchen Radius $r$ braucht man am wenigsten Blech?',
            'Silindir biçimli bir konserve kutusu 1 litre almalı ($V = \\pi r^2 h = 1000\\,\\text{cm}^3$). Hangi $r$ yarıçapında en az teneke gerekir?'],
        ['Mit 60 m Zaun soll an einer Mauer ein rechteckiges Gehege abgesteckt werden. Die Mauer bildet eine Seite. Wie groß wird die Fläche höchstens?',
            '60 m çitle bir duvarın kenarında dikdörtgen bir alan çevrilecek. Duvar bir kenarı oluşturuyor. Alan en çok ne kadar olur?'],
        ['$ ergibt $', '$ ise $'], ['$ mit $', '$, $'], ['(Maximum)', '(maksimum)'], ['(Minimum)', '(minimum)'],
        [' Die zweite Lösung $x \\approx ', ' İkinci çözüm $x \\approx '], ['$ liegt außerhalb von $0 < x < 10$.', '$, $0 < x < 10$ aralığının dışındadır.'],
        [' Dann ist $h = ', ' O zaman $h = '], ['\\,\\text{cm} = 2r$: Die beste Dose ist so hoch wie breit.', '\\,\\text{cm} = 2r$ olur: En iyi kutunun yüksekliği genişliğine eşittir.'],
        [' Die Seite parallel zur Mauer ist dann $60 - 2 \\cdot 15 = 30\\,\\text{m}$ lang.', ' Duvara paralel kenar o zaman $60 - 2 \\cdot 15 = 30\\,\\text{m}$ uzunluğundadır.'],
        // book tr-3 mathe13-tr:
        // schar (lb6)
        ['Für $a \\le 0$ gibt es keine Extrempunkte: $f_a\'(x) = 3x^2 - a$ hat dann keine Nullstelle mit Vorzeichenwechsel.',
            '$a \\le 0$ için ekstremum noktası yoktur: $f_a\'(x) = 3x^2 - a$\'nın o zaman işaret değiştiren bir kökü yoktur.'],
        ['Jede Parabel der Schar geht durch den Ursprung, denn $f_a(0) = 0$ für alle $a$.', 'Ailenin her parabolü orijinden geçer, çünkü her $a$ için $f_a(0) = 0$\'dır.'],
        [' Ortskurve der Extrempunkte zeigen', ' Ekstremum noktalarının yer eğrisini göster'], ['Ortskurve aller Extrempunkte (violett): $', 'Bütün ekstremum noktalarının yer eğrisi (mor): $'],
        ['Hochpunkt $(', 'yerel maksimum noktası $T('], ['Tiefpunkt $(', 'yerel minimum noktası $D('],
        // gewinn (lb6)
        ['Gewinnschwelle bei $x \\approx ', 'Başabaş noktası $x \\approx '], ['$, Gewinngrenze bei $x \\approx ', '$, kâr sınırı $x \\approx '], ['$ Stück.', '$ adette.'],
        ['Bei diesem Preis wird nie Gewinn gemacht.', 'Bu fiyatta hiç kâr edilmez.'],
        ['Gewinnmaximum: $G\'(x) = 0$ bei $x \\approx ', 'Maksimum kâr: $G\'(x) = 0$, $x \\approx '], ['$ Stück, $G \\approx ', '$ adette, $G \\approx '],
        ['Kein positives Gewinnmaximum.', 'Pozitif bir maksimum kâr yok.'],
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // integrieren (lb3-1); "· 3 von 5 gelöst" is the rule of tr-1 (ableiten)
        // book tr-6 mathefos11-tr:
        // book tr-7 mathefos12-tr:
        // efunktion (FOS 12, 2.1 and 4.2): the result lines (the phrases run after the rules, "(0 \mid 1)" is "(0, 1)" by then)
        [' · Steigung in $(0, 1)$: $', ' · $(0, 1)$ noktasındaki eğim: $'],
        ["<b>Treffer:</b> Bei $a = \\mathrm{e} \\approx 2{,}71828$ ist die Steigung genau $1$ und $f'(x) = f(x)$: Die Graphen von $f$ und $f'$ liegen aufeinander.",
            "<b>Buldun!</b> $a = \\mathrm{e} \\approx 2{,}71828$ için eğim tam $1$'dir ve $f'(x) = f(x)$: $f$ ile $f'$ grafikleri üst üste çakışır."],
        ["Die Ableitung ist $f'(x) = ", "Türev $f'(x) = "],
        [" \\cdot f(x)$, ein Vielfaches von $f$. Für welche Basis ist der Faktor genau $1$?", " \\cdot f(x)$, yani $f$'nin bir katı. Hangi taban için çarpan tam $1$ olur?"],
        [' · Mit $a = 0$ oder $b = 0$ ist $f$ konstant.', ' · $a = 0$ ya da $b = 0$ ise $f$ sabittir.'],
        ['Schnittpunkt mit der $y$-Achse: $', '$y$ ekseniyle kesişim noktası: $'], [' · Nullstelle: ', ' · kök: '],
        ['keine, denn $\\mathrm{e}^{bx} > 0$ kann nicht $', 'yok, çünkü $\\mathrm{e}^{bx} > 0$ ifadesi $'],
        ['$: waagerechte Asymptote $y = ', '$: yatay asimptot $y = '],
        ['Ein Euro, 100 % Zinsen im Jahr, ', 'Bir avro, yıllık %100 faiz, '], ['-mal $\\tfrac{', ' kez $\\tfrac{'],
        // the frequency inside the sentence (a word only translates a whole label)
        ['jährlich verzinst: ', 'yıllık işletilirse: '], ['halbjährlich verzinst: ', 'altı ayda bir işletilirse: '], ['vierteljährlich verzinst: ', 'üç ayda bir işletilirse: '], ['monatlich verzinst: ', 'aylık işletilirse: '],
        ['wöchentlich verzinst: ', 'haftalık işletilirse: '], ['täglich verzinst: ', 'günlük işletilirse: '], ['stündlich verzinst: ', 'saatlik işletilirse: '], ['minütlich verzinst: ', 'dakikalık işletilirse: '],
        ['Je öfter verzinst wird, desto näher kommt das Guthaben an $\\mathrm{e} = 2{,}718281\\ldots$ heran, aber nie darüber: $',
            'Faiz ne kadar sık işletilirse birikim $\\mathrm{e} = 2{,}718281\\ldots$ sayısına o kadar yaklaşır, ama onu hiçbir zaman aşmaz: $'],
        // bruchfunktion (FOS 12, 4.1): the slider labels and the result lines
        ['Nullstelle des Zählers $z_', 'Payın kökü $z_'], ['Nullstelle des Nenners $p_', 'Paydanın kökü $p_'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine Gerade mit einem Loch.', 'Sadeleştirmeden sonra paydada $x$ kalmaz: Grafik, bir deliği olan bir doğrudur.'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine Gerade mit Löchern.', 'Sadeleştirmeden sonra paydada $x$ kalmaz: Grafik, delikleri olan bir doğrudur.'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine waagerechte Gerade mit einem Loch.', 'Sadeleştirmeden sonra paydada $x$ kalmaz: Grafik, bir deliği olan yatay bir doğrudur.'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist eine waagerechte Gerade mit Löchern.', 'Sadeleştirmeden sonra paydada $x$ kalmaz: Grafik, delikleri olan yatay bir doğrudur.'],
        ['Zählergrad kleiner als Nennergrad: waagerechte Asymptote $y = 0$, die $x$-Achse.', 'Payın derecesi paydanınkinden küçük: yatay asimptot $y = 0$, yani $x$ ekseni.'],
        ['Zählergrad gleich Nennergrad: waagerechte Asymptote $y = ', 'Payın derecesi paydanınkine eşit: yatay asimptot $y = '],
        ['$ (Quotient der Leitkoeffizienten).', '$ (baş katsayıların bölümü).'],
        ['Zählergrad um 1 größer: Polynomdivision ergibt $f(x) = ', 'Payın derecesi 1 fazla: polinom bölmesi $f(x) = '], ['}$, schiefe Asymptote $y = ', '}$ verir; eğik asimptot $y = '],
        ['Kürzen: $f(x) = ', 'Sadeleştirme: $f(x) = '], ['hebbare Lücken', 'delikler'], ['hebbare Lücke', 'delik'],
        ['Nullstellen: keine', 'Kökler: yok'], [' · Polstellen: keine', ' · Kutup noktaları: yok'],
        ['Nullstellen: ', 'Kökler: '], [' · Polstellen: ', ' · Kutup noktaları: '], [' (senkrechte Asymptote)', ' (düşey asimptot)'],
        ['mit Vorzeichenwechsel', 'işaret değişimli'], ['ohne Vorzeichenwechsel', 'işaret değişimsiz'],
        // the cover of the start page (FOS 12), inside a longer string: a phrase
        ['Titelbild: Exponentialkurve mit Hochpunkt, Wendetangente und Rechtecken darunter, eine Hyperbel mit Asymptoten und ein Parallelogramm im Raum mit seinem Vektorprodukt',
            'Kapak resmi: yerel maksimum noktası, büküm teğeti ve altında dikdörtgenlerle bir üstel eğri, asimptotlarıyla bir hiperbol ve uzayda vektörel çarpımıyla bir paralelkenar'],
        // book tr-8 mathegy12-tr:
        // integrieren (lb5-1)
        ['Bestimme eine Stammfunktion: $f(x) = ', 'Bir ilkel fonksiyon bul: $f(x) = '],
        ['Noch nicht. Leite deine Lösung zur Probe ab. Tipp: ', 'Henüz değil. Sağlama için çözümünün türevini al. İpucu: '],
        // abstandmin
        ['Jetzt: $x = ', 'Şu an: $x = '], ['$ · am kleinsten bei $x \\approx ', '$ · en küçük değer $x \\approx '], ['$: $d_{\\min} \\approx ', '$\'de: $d_{\\min} \\approx '],
        ['$P$ liegt auf der Kurve, der Abstand ist $0$.', '$P$ eğrinin üzerindedir, uzaklık $0$\'dır.'],
        ['Die kürzeste Strecke (grün) steht senkrecht auf der Tangente: Winkel $\\approx ', 'En kısa doğru parçası (yeşil) teğete diktir: açı $\\approx '],
        ['^\\circ$. Deshalb heißt der Punkt auch Lotfußpunkt.', '^\\circ$. Bu yüzden bu noktaya dikme ayağı da denir.'],
        ['Das Minimum liegt am Rand des Bereichs, dort muss die Strecke nicht senkrecht auf der Tangente stehen.', 'Minimum aralığın ucundadır, orada doğru parçasının teğete dik olması gerekmez.'],
        // geradenschar
        ['Alle Geraden gehen durch $', 'Bütün doğrular $'],
        ['$: Für $x = 2$ fällt $a$ heraus. Der Parameter ist die Steigung, eine Gerade fehlt aber: die senkrechte $x = 2$.', '$ noktasından geçer: $x = 2$ için $a$ düşer. Parametre eğimdir, ama bir doğru eksiktir: düşey $x = 2$ doğrusu.'],
        ['Die Steigung ist immer $0{,}5$: Die Geraden sind parallel und haben keinen gemeinsamen Punkt. Der Parameter verschiebt sie.', 'Eğim her zaman $0{,}5$\'tir: Doğrular paraleldir ve ortak noktaları yoktur. Parametre onları öteler.'],
        ['Schnitt mit $y = x^2 + 2$: $x^2 - ', '$y = x^2 + 2$ ile kesişim: $x^2 - '], ['x + 1 = 0$, Diskriminante $a^2 - 4 = ', 'x + 1 = 0$, diskriminant $\\Delta = a^2 - 4 = '],
        ['zwei Schnittpunkte.', 'iki kesişim noktası.'], ['kein gemeinsamer Punkt.', 'ortak nokta yok.'],
        ['genau ein Punkt, die Gerade <b>berührt</b> die Parabel in $x = ', 'tam bir nokta, doğru parabole $x = '], ['$. Das passiert für $a = \\pm 2$.', '$\'de <b>değer</b>. Bu, $a = \\pm 2$ için olur.'],
        // book tr-9 mathegy11-tr:
        // bruchfunktion (lb1-4); "Nullstellen: $" → "Kökler: $" comes from funktionen.js
        ['Nullstelle des Zählers $', 'Payın kökü $'], ['Nullstelle des Nenners $', 'Paydanın kökü $'],
        ['Nach dem Kürzen steht kein $x$ mehr im Nenner: Der Graph ist ', 'Sadeleştirmeden sonra paydada $x$ kalmaz: Grafik '],
        ['eine waagerechte Gerade', 'yatay bir doğrudur'], ['eine Gerade', 'bir doğrudur'],
        ['Zählergrad kleiner als Nennergrad: waagerechte Asymptote $y = 0$, die $x$-Achse.', 'Payın derecesi paydanınkinden küçük: yatay asimptot $y = 0$, yani $x$ ekseni.'],
        ['Zählergrad gleich Nennergrad: waagerechte Asymptote $y = ', 'Payın ve paydanın dereceleri eşit: yatay asimptot $y = '],
        ['$ (Quotient der Leitkoeffizienten).', '$ (baş katsayıların bölümü).'],
        ['Zählergrad um 1 größer: Polynomdivision ergibt $f(x) = ', 'Payın derecesi 1 büyük: polinom bölmesinden $f(x) = '],
        ['$, schiefe Asymptote $y = ', '$ çıkar, eğik asimptot $y = '], ['Kürzen: $f(x) = ', 'Sadeleştirme: $f(x) = '], ['$ für $x \\neq ', '$, $x \\neq '],
        ['$ · hebbare Lücken', '$ için · kaldırılabilir delikler'], ['$ · hebbare Lücke', '$ için · kaldırılabilir delik'],
        [' · Polstellen: ', ' · Kutup noktaları: '],
        ['$ mit Vorzeichenwechsel', '$ işaret değişimli'], ['$ ohne Vorzeichenwechsel', '$ işaret değişimsiz'], [' (senkrechte Asymptote)', ' (düşey asimptot)'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-2 mathe12-tr:
        // grenzwert: "$f(x) = …$ für $x \to 1$" → "$x \to 1$ için $f(x) = …$"
        [/(<p style="margin:0 0 8px">)(\$[^$]*\$) für (\$[^$]*\$)(<\/p>)/g, '$1$3 için $2$4'],
        // ableitungsgraph: "· Steigung in $P(1 | 2)$: …" → "· $P(1, 2)$ noktasındaki eğim: …"
        [/\$ · Steigung in \$P([^$]*)\$: /g, '$ · $P$1$ noktasındaki eğim: '],
        // ableiten: "· 3 von 5 gelöst" → "· 5 alıştırmadan 3'ü çözüldü"
        [/ · (\d+) von (\d+) gelöst/g, (m, a, b) => ' · ' + b + ' alıştırmadan ' + a + ' tanesi çözüldü'],
        // kurve, schar, steckbrief: the letters drawn alone on the canvas, H/T/W (Hochpunkt, Tiefpunkt, Wendepunkt) → T/D/B (tepe, dip,
        // büküm), in one pass so that the new T is not turned into D; only a string that is nothing but the letter
        [/^([HTW])$/, (m, l) => ({ H: 'T', T: 'D', W: 'B' }[l])],
        // optimieren: "Bei $x = 2 cm$: $V ≈ …$" → "$x = 2 cm$ için: $V ≈ …$"
        [/>Bei (\$[^$]*\$): /g, '>$1 için: '],
        // optimieren: the surface of the tin is A in Turkish schools (German O): "$O(r)", "$O'(r)", "$O \approx"
        [/(^|\$)O('?\(r\)| \\approx)/g, '$1A$2'],
        // book tr-3 mathe13-tr:
        // gewinn: "Gewinn ab $x \approx 14,9$ Stück." → "$x \approx 14,9$ adetten itibaren kâr."
        [/Gewinn ab (\$x \\approx [^$]*\$) Stück\./g, '$1 adetten itibaren kâr.'],
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // book tr-6 mathefos11-tr:
        // book tr-7 mathefos12-tr:
        // efunktion: "Für $x \to -\infty$ geht $f(x) \to 1$" → "$x \to -\infty$ için $f(x) \to 1$"
        [/Für (\$x \\to [-+]\\infty\$) geht (\$f\(x\) \\to )/g, '$1 için $2'],
        // efunktion: "… kann nicht $0,5$ sein" → "… $0,5$ olamaz" (the beginning is a phrase)
        [/(kann nicht \$[^$]*\$) sein/g, '$1 olamaz'],
        // efunktion: "$f$ ist überall streng monoton steigend, weil $f'(x)$ immer positiv ist." in one piece
        [/\$f\$ ist überall streng monoton (steigend|fallend), weil \$f'\(x\)\$ immer (positiv|negativ) ist\./g,
            (m, a, b) => '$f$ her yerde kesin ' + (a === 'steigend' ? 'artan' : 'azalan') + ' bir fonksiyondur, çünkü $f\'(x)$ her zaman ' +
                (b === 'positiv' ? 'pozitif' : 'negatif') + ' değer alır.'],
        // bruchfunktion: "Kürzen: $f(x) = …$ für $x \neq 2$" → "Sadeleştirme: $x \neq 2$ için $f(x) = …$"; the domain is T
        [/Kürzen: (\$f\(x\) = [^$]*\$) für (\$x \\neq [^$]*\$)/g, 'Sadeleştirme: $2 için $1'],
        [/(\$f\(x\) = [^$]*\$ · \$)D( = \\mathbb\{R\} \\setminus)/g, '$1T$2'],
        // book tr-8 mathegy12-tr:
        // book tr-9 mathegy11-tr:
        // bruchfunktion (lb1-4): "… mit einem Loch.", "Nullstellen: keine", "Polstellen: keine"; the domain "$D = \mathbb{R} \setminus \{1; -2\}$"
        // → "$T = \mathbb{R} \setminus \{1, -2\}$" (a semicolon stays as soon as a number has a decimal comma, like the points)
        [/ mit (Löchern|einem Loch)\./g, (m, w) => w === 'Löchern' ? ', delikleri vardır.' : ', bir deliği vardır.'],
        [/Nullstellen: keine(?![a-zäöüß])/g, 'Kökler: yok'], [/Polstellen: keine(?![a-zäöüß])/g, 'Kutup noktaları: yok'],
        [/\$ · \$D = \\mathbb\{R\} \\setminus \\\{([^}]*)\\\}/g, (m, b) => '$ · $T = \\mathbb{R} \\setminus \\{' + (/\{,\}|\d,\d/.test(b) ? b : b.replace(/; /g, ', ')) + '\\}'],
    ]
});
