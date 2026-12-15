/* js/buch-tr/os5.js — Turkish for the widgets of js/buch-os5.js.
 * Loaded by the Turkish editions right after js/buch-os5.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr3-prep (15.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 * tr0 (book tr-14, 15.12.2026): the file is wrapped in a function for the helper ek() - the Turkish case ending after a
 * number as TDK writes it, an apostrophe and the ending of the number's last spoken word (7'den 13'e, 1000'e, 6'yı, 10'un;
 * a decimal number ends like its digits after the comma). The steps of written arithmetic (schriftlichos5) the Turkish
 * school way: elde (carry), onluk bozma (Entbündeln), tamamlama (Ergänzen), "5 yazılır", kalan; ÷ for division.
 */
(function () {
    'use strict';
    const U = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
    const T = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
    // the last spoken word of a number ("1 000" → bin, "3,5" → beş, "40" → kırk)
    const last = s => {
        const n = +(String(s).split(',').pop().replace(/\D/g, '') || 0);
        return !n ? 'sıfır' : n % 10 ? U[n % 10] : n % 100 ? T[n / 10 % 10] : n % 1e3 ? 'yüz' : n % 1e6 ? 'bin' : n % 1e9 ? 'milyon' : 'milyar';
    };
    // k: 'e' dative, 'de' locative, 'den' ablative, 'i' accusative, 'in' genitive, 'dir' copula
    const ek = (s, k) => {
        const w = last(s), v = w.match(/[aeıioöuü]/g).pop(), back = /[aıou]/.test(v), endV = /[aeıioöuü]$/.test(w), hard = /[çfhkpsşt]$/.test(w);
        const v4 = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' }[v];
        return s + "'" + (k === 'e' ? (endV ? 'y' : '') + (back ? 'a' : 'e') : k === 'de' ? (hard ? 't' : 'd') + (back ? 'a' : 'e')
            : k === 'den' ? (hard ? 't' : 'd') + (back ? 'an' : 'en') : k === 'i' ? (endV ? 'y' : '') + v4
            : k === 'in' ? (endV ? 'n' : '') + v4 + 'n' : (hard ? 't' : 'd') + v4 + 'r');
    };
    // the places of the step-by-step arithmetic: column names (Birler:) and the unit after a number (1 onluk → 10 birlik)
    const PL = { Tausendstel: 'Binde birler', Hundertstel: 'Yüzde birler', Zehntel: 'Onda birler', Einer: 'Birler', Zehner: 'Onlar',
        Hunderter: 'Yüzler', Tausender: 'Binler', Zehntausender: 'On binler', Hunderttausender: 'Yüz binler', Millionen: 'Milyonlar',
        Zehnmillionen: 'On milyonlar', Hundertmillionen: 'Yüz milyonlar', Milliarden: 'Milyarlar' };
    const UN = { Tausendstel: 'binde birlik', Hundertstel: 'yüzde birlik', Zehntel: 'onda birlik', Einer: 'birlik', Zehner: 'onluk',
        Hunderter: 'yüzlük', Tausender: 'binlik', Zehntausender: 'on binlik', Hunderttausender: 'yüz binlik', Million: 'milyonluk',
        Millionen: 'milyonluk', Zehnmillion: 'on milyonluk', Zehnmillionen: 'on milyonluk', Hundertmillion: 'yüz milyonluk',
        Hundertmillionen: 'yüz milyonluk', Milliarden: 'milyarlık' };
    const PK = Object.keys(PL).join('|'), UK = Object.keys(UN).sort((a, b) => b.length - a.length).join('|');

window.BuchTR && BuchTR.add('os5', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs os5/*)
        // askRow: the feedback after "Kontrol et" (" richtig" is the shared phrase of js/buch-tr.js)
        'noch nicht': 'henüz değil',
        // schriftlichos5 (buildAdd, buildSub, buildMul, buildDiv): the first step and the errors
        'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer. Gerechnet wird von rechts nach links.':
            'Sayıları basamaklarına göre alt alta yaz: birler birlerin altına. İşlem sağdan sola doğru yapılır.',
        'Schreibe die Zahlen stellengerecht untereinander: Einer unter Einer, Komma unter Komma. Fehlende Stellen hinter dem Komma füllst du mit Nullen auf. Gerechnet wird von rechts nach links.':
            'Sayıları basamaklarına göre alt alta yaz: birler birlerin, virgül virgülün altına. Virgülden sonra eksik basamakları sıfırla doldur. İşlem sağdan sola doğru yapılır.',
        'Schreibe die Zahlen stellengerecht untereinander. Gerechnet wird von rechts nach links, beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.':
            'Sayıları basamaklarına göre alt alta yaz. İşlem sağdan sola doğru yapılır; bozarken bir üst basamaktan aldığın 1, bu basamakta 10 olur.',
        'Schreibe die Zahlen stellengerecht untereinander, Komma unter Komma. Gerechnet wird von rechts nach links, beim Entbündeln tauschst du 1 der nächsten Stelle gegen 10.':
            'Sayıları basamaklarına göre, virgül virgülün altına gelecek şekilde alt alta yaz. İşlem sağdan sola doğru yapılır; bozarken bir üst basamaktan aldığın 1, bu basamakta 10 olur.',
        'Schreibe die Zahlen stellengerecht untereinander. Gerechnet wird von rechts nach links, beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?':
            'Sayıları basamaklarına göre alt alta yaz. İşlem sağdan sola doğru yapılır; tamamlarken şunu sorarsın: Alttaki rakamdan üsttekine kadar ne kadar var?',
        'Schreibe die Zahlen stellengerecht untereinander, Komma unter Komma. Gerechnet wird von rechts nach links, beim Ergänzen fragst du: Wie viel fehlt von der unteren bis zur oberen Zahl?':
            'Sayıları basamaklarına göre, virgül virgülün altına gelecek şekilde alt alta yaz. İşlem sağdan sola doğru yapılır; tamamlarken şunu sorarsın: Alttaki rakamdan üsttekine kadar ne kadar var?',
        'Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal.':
            'İşlemi yan yana yaz. Birinci çarpanı sırayla ikinci çarpanın her rakamıyla çarparsın.',
        'Schreibe die Aufgabe nebeneinander. Du nimmst den ersten Faktor nacheinander mit jeder Ziffer des zweiten Faktors mal, zuerst ohne auf das Komma zu achten.':
            'İşlemi yan yana yaz. Birinci çarpanı sırayla ikinci çarpanın her rakamıyla çarparsın; önce virgülü hiç dikkate almadan.',
        'Die zweite Zahl ist größer als die erste. In den natürlichen Zahlen geht diese Subtraktion nicht.':
            'İkinci sayı birinciden büyük. Doğal sayılarda bu çıkarma işlemi yapılamaz.',
        'Der zweite Faktor muss hier eine natürliche Zahl sein. Tausche die Faktoren, wenn nötig.':
            'Burada ikinci çarpan bir doğal sayı olmalı. Gerekirse çarpanların yerini değiştir.',
        'Bitte höchstens sieben Ziffern im ersten und drei im zweiten Faktor.': 'Lütfen birinci çarpanda en fazla yedi, ikincide en fazla üç rakam kullan.',
        'Hier teilst du durch eine einstellige Zahl von 1 bis 9.': 'Burada 1 ile 9 arasında bir basamaklı bir sayıya bölersin.',
        'Bitte höchstens acht Ziffern.': 'Lütfen en fazla sekiz rakam kullan.',
        // vorrangSteps: the rule of every step (işlem önceliği) and the errors
        'Klammer zuerst': 'Önce parantez', 'Klammer zuerst, darin Punkt vor Strich': 'Önce parantez, içinde çarpma ve bölme önce',
        'Klammer zuerst, von links nach rechts': 'Önce parantez, soldan sağa',
        'Klammer zuerst, darin Punkt vor Strich, von links nach rechts': 'Önce parantez, içinde çarpma ve bölme önce, soldan sağa',
        'Punkt vor Strich': 'Çarpma ve bölme önce', 'Punkt vor Strich, von links nach rechts': 'Çarpma ve bölme önce, soldan sağa',
        'von links nach rechts': 'Soldan sağa', 'die letzte Rechnung': 'Son işlem', 'Ergebnis': 'Sonuç',
        'Durch 0 kann man nicht teilen.': 'Sıfıra bölünemez.',
        // MOTIF (bandos5): the three motifs
        'Fahne': 'Bayrak', 'Schlüssel': 'Anahtar', 'Blume': 'Çiçek',
        // book tr-14 mathe5-tr:
        // titelbildos5 (the cover of OS 5)
        'Titelbild: ein Würfel im Schrägbild und sein Netz, ein Kreis mit zwei farbigen Dritteln, ein gespiegelter Schmetterling, babylonische Keilschrift-Zahlen und ein Zahlenstrahl':
            'Kapak resmi: eğik görünümde bir küp ve açınımı, üçte ikisi boyalı bir daire, yansıtılmış bir kelebek, Babil çivi yazısıyla sayılar ve bir sayı doğrusu',
        // zahlenstrahlos5: bölüntü (the step from mark to mark), bir önceki / bir sonraki sayı
        'Erkunden': 'Keşfet', 'Ablesen': 'Oku', 'Einteilung': 'Bölüntü', 'Welche Zahl ist markiert?': 'İşaretlenen sayı hangisi?',
        'Neue Aufgabe': 'Yeni alıştırma',
        'Zähle die Striche ab der linken Zahl. Wie groß ist ein Schritt von Strich zu Strich?':
            'Çizgileri soldaki sayıdan başlayarak say. İki çizgi arasındaki bir adım ne kadar?',
        'Zieh den Punkt über den Zahlenstrahl. Je weiter rechts, desto größer die Zahl.':
            'Noktayı sayı doğrusu üzerinde sürükle. Nokta ne kadar sağdaysa sayı o kadar büyüktür.',
        // schriftlichos5: alt alta toplama, çıkarma (tamamlayarak / onluk bozarak), çarpma, bölme ("Ergänzen" is gy5's word "Tamamla")
        'Addieren': 'Toplama', 'Subtrahieren': 'Çıkarma', 'Multiplizieren': 'Çarpma', 'Dividieren': 'Bölme', 'Rechenart': 'İşlem',
        'Entbündeln': 'Onluk boz', 'Verfahren': 'Yöntem', 'Alles zeigen': 'Hepsini göster',
        'Bitte zwei Zahlen eingeben, zum Beispiel 4738 und 1296.': 'Lütfen iki sayı gir, örneğin 4738 ve 1296.',
        'Bitte höchstens drei Stellen nach dem Komma.': 'Lütfen virgülden sonra en fazla üç basamak yaz.',
        'Bitte Zahlen mit höchstens neun Stellen vor dem Komma.': 'Lütfen virgülden önce en fazla dokuz basamağı olan sayılar yaz.',
        // vorrangos5: ifade (Term), işlem önceliği
        'Eigener Term': 'Kendi ifaden', 'Alle Schritte': 'Bütün adımlar',
        'Das ist kein vollständiger Term. Prüfe Zahlen, Rechenzeichen und Klammern.': 'Bu tam bir ifade değil. Sayıları, işlem işaretlerini ve parantezleri kontrol et.',
        'Unterstrichen ist, was als Nächstes gerechnet wird.': 'Altı çizili kısım, sıradaki adımda hesaplanır.',
        'Erlaubt sind natürliche Zahlen, + − · : und Klammern. Für · darfst du auch * tippen, für : auch /.':
            'Doğal sayılar, + − · ÷ ve parantezler kullanılabilir. · yerine * ve ÷ yerine / da yazabilirsin.',
        // zehnerpotenzos5: 10'un kuvvetleri, üs (Hochzahl), sıfırları ayırmak, the calculator display
        'Zehnerpotenzen': "10'un kuvvetleri", 'Nullen abtrennen': 'Sıfırları ayır', 'Hochzahl': 'Üs', 'Anzeige des Taschenrechners': 'Hesap makinesinin ekranı',
        'Bitte eine natürliche Zahl mit höchstens 15 Stellen eingeben, zum Beispiel 4 700 000.': 'Lütfen en fazla 15 basamaklı bir doğal sayı gir, örneğin 4.700.000.',
        'Die Zahl hat keine Endnull. Hier kann man keine Zehnerpotenz abtrennen.': "Sayının sonunda sıfır yok. Burada 10'un bir kuvveti ayrılamaz.",
        'Vor dem Malpunkt steht keine Endnull mehr: Das ist die kürzeste Schreibweise.': 'Çarpma noktasının önündeki sayının sonunda artık sıfır yok: Bu en kısa yazılıştır.',
        'So zeigt ein Taschenrechner mit 10 Stellen die Zahl:': '10 basamaklı bir hesap makinesi sayıyı şöyle gösterir:', 'Die Zahl passt in die Anzeige.': 'Sayı ekrana sığıyor.',
        // quadratos5: kare sayılar, karekök; Plättchen = kare taş
        'Quadrieren': 'Karesini al', 'Wurzel ziehen': 'Karekök al', 'Richtung': 'Yön', 'Seitenlänge n': 'Kenar uzunluğu n', 'Anzahl Plättchen': 'Taş sayısı',
        '1 Reihe mit 1 Plättchen ergibt ein Quadrat aus 1 Plättchen.': '1 taşlık 1 sıra, 1 taştan oluşan bir kare oluşturur.',
        'Bitte eine Zahl von 1 bis 440 eingeben.': 'Lütfen 1 ile 440 arasında bir sayı gir.',
        // probierenos5: denklemleri ve eşitsizlikleri deneyerek çözmek
        'Aufgabe': 'İşlem', 'Einsetzen': 'Yerine koy', 'Alle Zahlen prüfen': 'Bütün sayıları dene', 'stimmt!': 'doğru!',
        'Nimm eine größere Zahl.': 'Daha büyük bir sayı dene.', 'Nimm eine kleinere Zahl.': 'Daha küçük bir sayı dene.',
        'erfüllt die Ungleichung.': 'eşitsizliği sağlıyor.', 'erfüllt sie nicht.': 'eşitsizliği sağlamıyor.',
        'Zahlenstrahl mit den eingesetzten Zahlen': 'Yerine konan sayıları gösteren sayı doğrusu',
        // teilbarkeitos5: bölünebilme kuralları, rakamları toplamı, bölenler, asal sayı
        'Bitte eine natürliche Zahl von 1 bis 999 999 999 eingeben.': 'Lütfen 1 ile 999.999.999 arasında bir doğal sayı gir.',
        'Durch 2 und durch 3 teilbar.': "Hem 2'ye hem 3'e bölünür.", 'Durch 2, aber nicht durch 3 teilbar.': "2'ye bölünür ama 3'e bölünmez.",
        'Durch 3, aber nicht durch 2 teilbar.': "3'e bölünür ama 2'ye bölünmez.", 'Weder durch 2 noch durch 3 teilbar.': "Ne 2'ye ne de 3'e bölünür.",
        'Die 1 hat nur einen Teiler. Sie ist keine Primzahl.': "1'in yalnızca bir böleni var. 1 asal sayı değildir.",
        // bruchteilos5: a fraction of a quantity in groups ("Zähler", "Nenner" are gy5's words)
        'Ganzes': 'Bütün',
        'Das Ganze lässt sich nur in gleich große Gruppen teilen, wenn es ein Vielfaches des Nenners ist. Darum springt es in Schritten.':
            'Bütün, ancak paydanın bir katıysa eşit büyüklükte gruplara bölünebilir. Bu yüzden adım adım atlar.',
        'Alle Gruppen: Das ist das Ganze.': 'Bütün gruplar: Bu, bütünün kendisi.', 'Genau die Hälfte.': 'Tam yarısı.',
        // halbesos5: two fractions compared by reasoning (eşit paydalar, eşit paylar, yarım, bütüne ne kadar eksik)
        'Zwei Bruchstreifen untereinander, mit der Marke für ein Halbes': 'Alt alta iki kesir şeridi ve yarımı gösteren işaret',
        'Die gefärbten Längen sind genau gleich: zwei Namen für dieselbe Zahl.': 'Boyalı uzunluklar tamamen eşit: aynı sayının iki farklı adı.',
        'Hier hilft das Bild: Der längere gefärbte Streifen gehört zum größeren Bruch. Genau nachrechnen kannst du das in Klasse 6, wenn du Brüche erweiterst.':
            'Burada şekil yardımcı olur: Daha uzun boyalı şerit, daha büyük kesre aittir. Bunu 6. sınıfta kesirleri genişletmeyi öğrenince tam olarak hesaplayabilirsin.',
        // rundenos5: rounding decimals (en yakın tam sayıya, onda birliğe, yüzde birliğe); "Neue Zahl" is gy5's word
        'auf Ganze': 'Tam sayıya', 'auf Zehntel': 'Onda birliğe', 'auf Hundertstel': 'Yüzde birliğe', 'Runden': 'Yuvarlama',
        'Der Zahlenstrahl zeigt nur den Ausschnitt zwischen den beiden möglichen Ergebnissen, wie unter einer Lupe. Zieh den Punkt.':
            'Sayı doğrusu, büyüteç altındaymış gibi yalnızca iki olası sonuç arasındaki parçayı gösterir. Noktayı sürükle.',
        // wuerfelnetzos5: küp açınımları (11 açınım), oyun zarı
        'Zufälliges Netz': 'Rastgele açınım', 'Alles löschen': 'Hepsini sil',
        'Tippe Quadrate an, um sie hinzuzufügen oder wegzunehmen. Sechs zusammenhängende Quadrate werden sofort geprüft.':
            'Kare eklemek ya da çıkarmak için karelere dokun. Birbirine bağlı altı kare hemen kontrol edilir.',
        'Die Quadrate hängen nicht alle zusammen.': 'Karelerin hepsi birbirine bağlı değil.',
        'Jedes Quadrat muss mit einer ganzen Kante an ein anderes stoßen.': 'Her kare, bütün bir kenarıyla başka bir kareye değmeli.',
        'Kein Würfelnetz.': 'Küp açınımı değil.',
        'Beim Falten würden die rot markierten Quadrate aufeinanderliegen, und eine Fläche des Würfels bliebe offen.':
            'Katlarken kırmızı işaretli kareler üst üste gelirdi ve küpün bir yüzü açık kalırdı.',
        'Ein Würfelnetz!': 'Bir küp açınımı!',
        'Die Zahlen zeigen, wie ein Spielwürfel beschriftet wäre: Gegenüberliegende Flächen haben dieselbe Farbe und ergeben zusammen 7.':
            'Sayılar bir oyun zarının nasıl numaralanacağını gösterir: Karşılıklı yüzler aynı renktedir ve toplamları 7 eder.',
        'Ein Würfel hat 6 Flächen, also besteht jedes Würfelnetz aus 6 Quadraten.': 'Bir küpün 6 yüzü vardır, yani her küp açınımı 6 kareden oluşur.',
        // bandos5: şerit süslemeler (motif, öteleme, yansıma; "Bewegung" is gy5's word "Dönüşüm")
        'Motiv': 'Motif', 'Verschieben': 'Ötele', 'Spiegeln, senkrechte Achsen': 'Yansıt, dikey eksenler', 'Spiegeln, waagerechte Achse': 'Yansıt, yatay eksen',
        'Verschiebungspfeil': 'Öteleme oku',
        'Alle Motive sind deckungsgleich: gleiche Form, gleiche Größe.': 'Bütün motifler eştir: aynı biçim, aynı büyüklük.',
        // zahlzeichenos5: çetele çubuğu and çetele tablosu (beşli demetler), Babil çivi yazısı (dikey çivi 1, köşeli çivi 10)
        'Kerbholz und Strichliste': 'Çetele çubuğu ve çetele tablosu', 'Babylonische Keilschrift': 'Babil çivi yazısı', 'Zahlzeichen': 'Sayı işaretleri',
        'Auf 0': '0 yap', 'eins weniger': 'bir eksik', 'eins mehr': 'bir fazla',
        'Auf dem Kerbholz ist jede fünfte Kerbe länger. So muss man nicht jede einzelne Kerbe zählen, sondern nur die Bündel.':
            'Çetele çubuğunda her beşinci çentik daha uzundur. Böylece her çentiği tek tek değil, yalnızca demetleri saymak gerekir.',
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs os5/*)
        // schriftlichos5: elde (carry), tahmin and sağlama (estimate and check)
        [' (Übertrag)', ' (elde)'], [' (gemerkt)', ' (elde)'], ['Überschlag: ', 'Tahmin: '], ['Probe: ', 'Sağlama: '],
        // book tr-14 mathe5-tr:
        // zahlenstrahlos5
        ['Richtig: ', 'Doğru: '],
        // zehnerpotenzos5
        ['Alle Schreibweisen: ', 'Bütün yazılışlar: '],
        // quadratos5
        ['Umgekehrt: ', 'Tersine: '], ['$, denn $', '$, çünkü $'], ['$ ist zu klein, $', '$ çok küçük, $'], ['$ ist zu groß. ', '$ çok büyük. '],
        // probierenos5
        ['Einsetzen: ', 'Yerine koyunca: '], [' ist zu klein.', ' çok küçük.'], [' ist zu groß.', ' çok büyük.'], ['Lösung: ', 'Çözüm: '],
        ['. Mit der Umkehraufgabe geht es direkt: ', '. Ters işlemle doğrudan bulunur: '], ['Alle Lösungen: ', 'Bütün çözümler: '],
        [', … und jede größere Zahl.', ', … ve daha büyük her sayı.'], ['Bisher gefundene Lösungen: ', 'Şimdiye kadar bulunan çözümler: '],
        ['Noch keine Lösung gefunden.', 'Henüz çözüm bulunmadı.'], [' Eine Ungleichung hat oft viele Lösungen.', ' Bir eşitsizliğin çoğu zaman pek çok çözümü vardır.'],
        // teilbarkeitos5
        ['<b>Alle Teiler</b> (', '<b>Bütün bölenler</b> ('],
        // zahlzeichenos5
        ['Ein senkrechter Keil zählt 1, ein Winkelhaken 10. Jede Stelle nach links ist 60-mal so viel wert.',
            'Bir dikey çivi 1, bir köşeli çivi 10 sayılır. Sola doğru her basamağın değeri bir öncekinin 60 katıdır.'],
        [' Eine leere Stelle hatte lange kein eigenes Zeichen: Man sah nur eine Lücke.', ' Boş bir basamağın uzun süre kendi işareti yoktu: Yalnızca bir boşluk görünürdü.'],
    ],
    rule: [
        // tr0: notation of the module, for every book
        // schriftlichos5 (buildAdd … buildDiv): the bold place before every step, the steps, ÷ and "kalan" for the remainder
        [new RegExp('<b>(' + PK + '):</b>', 'g'), (m, p) => '<b>' + PL[p] + ':</b>'],
        [/\. Schreibe (\d+) und übertrage (\d+) in die nächste Spalte\./g, '. $1 yazılır, $2 elde olarak sonraki sütuna geçer.'],
        [/Der letzte Übertrag (\d+) kommt vorn ins Ergebnis\./g, 'Son elde $1, sonucun en başına yazılır.'],
        [/Von (\d+) bis (\d+) sind (\d+)\./g, (m, a, b, r) => ek(a, 'den') + ' ' + ek(b, 'e') + ' kadar ' + r + ' var.'],
        [/\. Übertrag 1 in die nächste Spalte\./g, '. 1 elde olarak sonraki sütuna geçer.'],
        [/(\d+) ist kleiner als (\d+)\. Entbündle: (.*?)\. (?=\d)/g, (m, x, y, ch) => x + ' < ' + y + ', bu yüzden boz: ' +
            ch.replace(new RegExp('1 (' + UK + ') → 10 (' + UK + ')', 'g'), (z, a, b) => '1 ' + UN[a] + ' → 10 ' + UN[b]).replace(/, dann /g, ', sonra ') + '. '],
        [/ Eine Null ganz vorn schreibt man nicht\./g, ' En başa sıfır yazılmaz.'],
        [/\. Schreibe (\d+), merke (\d+)\./g, '. $1 yazılır, $2 elde.'],
        [/\. Das ist die letzte Ziffer: Schreibe (\d+) ganz hin\./g, '. Bu son rakam: $1 olduğu gibi yazılır.'],
        [/\. Die letzte Ziffer steht genau unter der (\d) des zweiten Faktors\./g, '. Son rakam, ikinci çarpandaki $1 rakamının tam altına gelir.'],
        [/Addiere die Teilprodukte stellengerecht, so wie sie stehen\. Das ergibt ([^<]+)\./g, 'Kısmi çarpımları durdukları gibi, basamaklarına göre topla. Sonuç: $1.'],
        [/Der erste Faktor hat (\d+) Stellen? nach dem Komma, also auch das Ergebnis: ([^<]+)\./g, 'Birinci çarpanın virgülden sonra $1 basamağı var, öyleyse sonucun da: $2.'],
        [/\. Schreibe (\d+)\./g, '. $1 yazılır.'],
        [/<p>Teile von links nach rechts\. Frage bei jeder Stelle: Wie oft passt die (\d) hinein\?/g, '<p>Soldan sağa doğru böl. Her basamakta sor: $1 bu sayının içinde kaç kez var?'],
        [/ Hinten hängst du Nullen an, das ändert den Wert nicht\./g, ' Sona sıfırlar eklersin; bu, değeri değiştirmez.'],
        [/Hole die (\d) herunter: (\d+)\. /g, 'Sıradaki $1 aşağı indirilir: $2. '],
        [/In die (\d) passt die (\d) nicht, nimm die ersten (\d+) Ziffern: (\d+)\. /g, '$1 < $2, bu yüzden ilk $3 rakam alınır: $4. '],
        [/, denn (\d+) · (\d) = (\d+)\. /g, ', çünkü $1 · $2 = $3. '],
        [/Es bleibt (\d+)\./g, 'Kalan $1.'], [/Es bleibt nichts übrig\./g, 'Kalan yok.'],
        [/ Hier kommt das Komma: Setze es auch im Ergebnis\./g, ' Burada virgül gelir: Virgülü sonuca da koy.'],
        [/(<td class="os5-r">): /g, '$1÷ '], [/ Rest (\d+)/g, ', kalan $1'],
        [/Die Division geht nicht auf\. Nach (\d+) Stellen hinter dem Komma wird abgebrochen\./g, 'Bölme tam çıkmıyor. Virgülden sonra $1 basamakta durulur.'],
        // vorrangSteps: the errors
        [/([\d ]+) − ([\d ]+) geht in den natürlichen Zahlen nicht\./g, '$1 − $2 işlemi doğal sayılarda yapılamaz.'],
        [/([\d ]+) [:÷] ([\d ]+) geht nicht ohne Rest auf\. Wähle andere Zahlen\./g, '$1 ÷ $2 kalansız bölünmüyor. Başka sayılar seç.'],
        // the ortaokul notation in the formulas of the widgets: ÷ for division (gy6's tr0 rule is not loaded on these pages)
        // and the thousands with the Turkish dot, 4\,700\,000 → 4.700.000 (as finanz.js)
        [/\$[^$]*\$/g, m => m.replace(/([\d}a-z]) : (?=[\d\\a-z(])/g, '$1 \\div ')],
        [/(\d)\\,(?=\d{3}(?!\d))/g, '$1.'],
        // book tr-14 mathe5-tr:
        // zahlenstrahlos5: the step buttons ("Schritt 1 000" with a plain space → "Adım 1.000"), the aria label, the sentences
        [/(<button type="button" data-v="\d+">)Schritt ([\d ]+)(?=<\/button>)/g, (m, a, n) => a + 'Adım ' + n.replace(/ /g, '.')],
        [/^Zahlenstrahl von (.+) bis (.+)$/, '$1 ile $2 arasında sayı doğrusu'],
        [/Von ([\d ]+) bis ([\d ]+) sind es 10 Schritte, einer ist ([\d ]+) groß\./, '$1 ile $2 arasında 10 adım var; bir adımın büyüklüğü $3.'],
        [/<p>Links steht ([\d ]+), rechts ([\d ]+)\. Dazwischen liegen 10 gleich große Schritte\.<\/p>/, '<p>Solda $1, sağda $2 var. Aralarında 10 eşit adım var.</p>'],
        [/<p>Ein Schritt von Strich zu Strich ist <b>([\d ]+)<\/b>\. Der Punkt liegt (\d+) Schritte? rechts von ([\d ]+)\.<\/p>/,
            '<p>İki çizgi arasındaki bir adım <b>$1</b>. Nokta, $3 sayısının $2 adım sağında.</p>'],
        [/<p class="g5-dim">Vorgänger ([^,<]+), Nachfolger ([^<]+)\.<\/p>/, '<p class="g5-dim">Bir önceki sayı $1, bir sonraki sayı $2.</p>'],
        [/<p class="g5-dim">Die Zahl liegt zwischen ([\d ]+) und ([\d ]+)\.<\/p>/, '<p class="g5-dim">Sayı $1 ile $2 arasında.</p>'],
        // schriftlichos5: the step counter
        [/<p class="g5-dim">Schritt (\d+) von (\d+)<\/p>/g, '<p class="g5-dim">Adım $1 / $2</p>'],
        // vorrangos5: ÷ in the preset buttons and in the TeX of the steps (ortaokul notation)
        [/(<button type="button" class="b-btn" data-p="\d+">)([^<]*)/g, (m, a, t) => a + t.replace(/ : /g, ' ÷ ')],
        [/(<p class="os5-st[^"]*"><span>\$)([^$]*)/g, (m, a, t) => a + t.replace(/ : /g, ' \\div ').replace(/(\d)\\,(?=\d{3})/g, '$1.')],
        // zehnerpotenzos5: "Üs 6 şunu söyler", the number words of the powers of ten, the sentences around the zeros
        ...(() => {
            const TEN = { 'eins': 'bir', 'zehn': 'on', 'hundert': 'yüz', 'tausend': 'bin', 'zehntausend': 'on bin', 'hunderttausend': 'yüz bin',
                'eine Million': 'bir milyon', 'zehn Millionen': 'on milyon', 'hundert Millionen': 'yüz milyon', 'eine Milliarde': 'bir milyar',
                'zehn Milliarden': 'on milyar', 'hundert Milliarden': 'yüz milyar', 'eine Billion': 'bir trilyon' };
            return [[/Die Hochzahl (\d+) sagt: \d+ Faktoren? 10, also (eine|\d+) Nullen?\. Das ist <b>([^<]+)<\/b>\./, (m, n, z, w) =>
                'Üs ' + n + ' şunu söyler: ' + n + ' tane 10 çarpanı, yani ' + (z === 'eine' ? 'bir' : z) + ' sıfır. Bu, <b>' + (TEN[w] || w) + '</b> eder.']];
        })(),
        [/Du kannst noch (\d+) (?:Nullen|Null) mehr abtrennen\./, '$1 sıfır daha ayırabilirsin.'],
        [/Die Zahl ist zu lang\. Der Rechner zeigt (\$[^$]*\$): Rücke das Komma um (\d+) Stellen nach rechts, dann hast du die Zahl\./,
            'Sayı çok uzun. Hesap makinesi $1 gösterir: Virgülü $2 basamak sağa kaydırırsan sayıyı elde edersin.'],
        // quadratos5
        [/^(\d+) mal (\d+) Plättchen(?: und (\d+) weitere)?$/, (m, a, b, e) => a + ' · ' + b + ' kare taş' + (e ? ' ve ' + e + ' taş daha' : '')],
        [/(\d+) Reihen mit je (\d+) Plättchen ergeben ein Quadrat aus ([\d ]+) Plättchen\./, 'Her birinde $2 taş olan $1 sıra, $3 taştan oluşan bir kare oluşturur.'],
        [/(\d+) ist eine Quadratzahl: Die Plättchen bilden ein Quadrat mit der Seite (\d+)\./, '$1 bir kare sayıdır: Taşlar, bir kenarında $2 taş olan bir kare oluşturur.'],
        [/(<p class="g5-big">)(\d+) ist keine Quadratzahl\./, '$1$2 bir kare sayı değildir.'],
        [/Es bleiben (\d+) Plättchen übrig, zum nächsten Quadrat fehlen (\d+)\./, '$1 taş artar, bir sonraki kare için $2 taş eksik.'],
        [/\$ liegt zwischen (\d+) und (\d+)\./, '$$, $1 ile $2 arasındadır.'],
        // probierenos5: ÷ and the dot in the task buttons
        [/(<button type="button" data-v="\d">x) : (6 = 9<\/button>)/, '$1 ÷ $2'], [/(<button type="button" data-v="\d">10<sup>x<\/sup> = 1) (000<\/button>)/, '$1.$2'],
        [/ \((\d+) Zahlen\)\./, ' ($1 sayı).'],
        // teilbarkeitos5: "2'ye bölünür", the reason of every rule
        ...(() => {
            const ek = s => s + "'" + ({ 2: 'ye', 3: 'e', 4: 'e', 5: 'e', 6: 'ya', 9: 'a', 10: 'a' })[s];
            return [
                [/<b>durch (\d+)( nicht)?:<\/b>/g, (m, d, n) => '<b>' + ek(d) + (n ? ' bölünmez:' : ' bölünür:') + '</b>'],
                [/Die letzte Ziffer (\d) ist (gerade|ungerade)\./g, (m, x, g) => 'Son rakam ' + x + ', ' + (g === 'gerade' ? 'çifttir.' : 'tektir.')],
                [/Quersumme ([^<]*?) ist (nicht )?durch (\d) teilbar\./g, (m, q, n, d) => 'Rakamları toplamı ' + q + ', ' + ek(d) + (n ? ' bölünmez.' : ' bölünür.')],
                [/Die letzten zwei Ziffern bilden (\d+), das ist (nicht )?durch 4 teilbar\./g, (m, x, n) => 'Son iki rakam ' + x + " sayısını oluşturur; bu sayı 4'e " + (n ? 'bölünmez.' : 'bölünür.')],
                [/Die letzte Ziffer ist (\d)(, nicht 0 oder 5|, nicht 0)?\./g, (m, x, n) => 'Son rakam ' + x + (n ? (/5/.test(n) ? '; 0 ya da 5 değil.' : '; 0 değil.') : '.')],
            ];
        })(),
        [/([\d ]+) ist eine Primzahl: genau zwei Teiler\./, '$1 bir asal sayıdır: tam iki böleni var.'], [/([\d ]+) ist keine Primzahl\./, '$1 asal sayı değildir.'],
        // bruchteilos5 and halbesos5: a fraction of a quantity ("24'ün $\tfrac23$'si 16'dır", the suffix follows the reading
        // "üçte ikisi"), the steppers, the reasons; the units of the fractions as Turkish says them (sekizde bir, sekizde birler)
        ...(() => {
            const U = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki'];
            const V4 = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' };
            const v = w => w.match(/[aeıioöuü]/g).pop(), endV = w => /[aeıioöuü]$/.test(w), hard = w => /[çfhkpsşt]$/.test(w);
            const tn = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'];
            const lastW = n => { n = +n; return !n ? 'sıfır' : n % 10 ? U[n % 10] : n % 100 ? tn[n / 10 % 10] : n % 1000 ? 'yüz' : 'bin'; };
            const gen = n => { const w = lastW(n); return n + "'" + (endV(w) ? 'n' : '') + V4[v(w)] + 'n'; };
            const cop = n => { const w = lastW(n); return n + "'" + (hard(w) ? 't' : 'd') + V4[v(w)] + 'r'; };
            const poss = z => { const w = U[z] || lastW(z); return "'" + (endV(w) ? 's' : '') + V4[v(w)]; };
            // the denominators: loc(n) "sekizde", the unit "sekizde bir", the plural "sekizde birler"
            const loc = n => { const w = U[n]; return w + (hard(w) ? 't' : 'd') + (/[aıou]/.test(v(w)) ? 'a' : 'e'); };
            const N = { Ganze: 1, Halbe: 2, Drittel: 3, Viertel: 4, 'Fünftel': 5, Sechstel: 6, Siebtel: 7, Achtel: 8, Neuntel: 9, Zehntel: 10, Elftel: 11, 'Zwölftel': 12 };
            const one = k => N[k] === 1 ? 'bütün' : N[k] === 2 ? 'yarım' : loc(N[k]) + ' bir', many = k => N[k] === 1 ? 'bütünler' : N[k] === 2 ? 'yarımlar' : loc(N[k]) + ' birler';
            const NK = Object.keys(N).join('|');
            const less = { 'weniger als': 'az', 'mehr als': 'fazla', 'genau': 'tam' };
            return [
                [/(<p class="g5-big">)(\$\\tfrac\{(\d+)\}\{\d+\}\$) von (\d+) sind (\d+)\./, (m, p, f, z, g, r) => p + gen(g) + ' ' + f + poss(+z) + ' ' + cop(r) + '.'],
                [/(<p class="g5-big">)(\$\\tfrac\{(\d+)\}\{\d+\}\$) von (\d+)(?=<\/p>)/, (m, p, f, z, g) => p + gen(g) + ' ' + f + poss(+z)],
                [/<p>1\. Teile das Ganze in (\d+) gleich große Gruppen: /, '<p>1. Bütünü $1 eşit gruba böl: '],
                [/<p>2\. Nimm (\d+) Gruppen?: /, '<p>2. $1 grup al: '],
                [/^(\d+) von (\d+) Gruppen zu je (\d+) (?:ist|sind) gefärbt$/, 'Her birinde $3 tane olan $2 gruptan $1 tanesi boyalı'],
                [/^(Zähler|Nenner|Ganzes)( [AB])? (kleiner|größer)$/, (m, k, ab, d) => ({ 'Zähler': 'Pay', 'Nenner': 'Payda', 'Ganzes': 'Bütün' })[k] + (ab || '') + (d === 'kleiner' ? ': azalt' : ': artır')],
                [new RegExp('<b>Gleicher Nenner:</b> Beide Male sind es (' + NK + '), also gleich große Stücke\\. Es kommt nur darauf an, wie viele: '),
                    (m, k) => '<b>Paydalar eşit:</b> İkisinde de parçalar ' + one(k) + 'lik, yani eşit büyüklükte. Önemli olan yalnızca kaç parça olduğu: '],
                [new RegExp('<b>Gleicher Zähler:</b> Beide Male sind es (\\d+) Stücke?\\. (' + NK + ') sind größer als (' + NK + '): Je größer der Nenner, desto kleiner die Stücke\\.'),
                    (m, z, a, b) => '<b>Paylar eşit:</b> İkisinde de ' + z + ' parça var. ' + many(a)[0].toUpperCase() + many(a).slice(1) + ', ' + many(b) + (/[aıou]/.test(v(many(b))) ? 'dan' : 'den') + ' büyüktür: Payda ne kadar büyükse parçalar o kadar küçüktür.'],
                [/<b>Vergleich mit 1:<\/b> (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Ganzes, (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Ganzes\./,
                    (m, a, x, b, y) => '<b>1 ile karşılaştırma:</b> ' + a + (x === 'genau' ? ' tam bir bütün, ' : ' bir bütünden ' + less[x] + ', ') + b + (y === 'genau' ? ' tam bir bütün.' : ' bir bütünden ' + less[y] + '.')],
                [/<b>Vergleich mit einem Halben:<\/b> (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Halbes, denn (\d+) ist (weniger als|mehr als|genau) die Hälfte von (\d+)\. (\$[^$]*\$) ist (weniger als|mehr als|genau) ein Halbes\./,
                    (m, a, x, z, x2, n, b, y) => '<b>Yarımla karşılaştırma:</b> ' + a + (x === 'genau' ? ' tam yarım' : ' yarımdan ' + less[x]) + ', çünkü ' + z + ', ' + gen(n) +
                        (x2 === 'genau' ? ' tam yarısı. ' : ' yarısından ' + less[x2] + '. ') + b + (y === 'genau' ? ' tam yarım.' : ' yarımdan ' + less[y] + '.')],
                [new RegExp('<b>Was fehlt zum Ganzen\\?</b> Bei A (?:fehlt|fehlen) (\\d+) (' + NK + '), bei B (\\d+) (' + NK + ')\\. (' + NK + ') sind kleiner, also fehlt bei ([AB]) weniger\\.'),
                    (m, a, ka, b, kb, kk, w) => "<b>Bütüne ne kadar eksik?</b> A'da " + a + ' tane ' + one(ka) + ", B'de " + b + ' tane ' + one(kb) + ' eksik. ' +
                        many(kk)[0].toUpperCase() + many(kk).slice(1) + ' daha küçük, yani ' + w + (w === 'A' ? "'da" : "'de") + ' daha az eksik.'],
            ];
        })(),
        // rundenos5: the middle mark, the aria label, the sentence of the deciding digit
        ...(() => {
            const TO = { Ganze: 'tam sayıya', Zehntel: 'onda birliğe', Hundertstel: 'yüzde birliğe' }, OF = { Zehntel: 'onda birler', Hundertstel: 'yüzde birler', Tausendstel: 'binde birler' };
            return [
                [/(<text [^>]*>)Mitte ([\d ,]+)(<\/text>)/g, '$1Orta: $2$3'],
                [/^Zahlenstrahl zwischen (.+) und (.+)$/, '$1 ile $2 arasındaki sayı doğrusu'],
                [/Gerundet auf (Ganze|Zehntel|Hundertstel)\. Entscheidend ist die Ziffer der (Zehntel|Hundertstel|Tausendstel): /, (m, a, b) =>
                    'En yakın ' + TO[a] + ' yuvarlandı. ' + OF[b][0].toUpperCase() + OF[b].slice(1) + ' basamağındaki rakam karar verir: '],
                [/Die Null am Ende bleibt stehen: Sie zeigt, dass auf (Zehntel|Hundertstel) gerundet wurde\./, (m, a) => 'Sondaki sıfır silinmez: Sayının en yakın ' + TO[a] + ' yuvarlandığını gösterir.'],
            ];
        })(),
        // wuerfelnetzos5: the counters and the aria label
        [/^Gitter mit (\d+) ausgewählten Quadraten$/, '$1 karesi seçilmiş ızgara'],
        [/<p>Wähle 6 Quadrate aus(?:, es fehlen noch (\d+))?\.<\/p>/, (m, k) => '<p>6 kare seç' + (k ? '; ' + k + ' kare daha eksik' : '') + '.</p>'],
        [/Das sind (\d+) Quadrate\. Ein Würfel hat nur 6 Flächen\./, 'Bunlar $1 kare. Bir küpün yalnızca 6 yüzü vardır.'],
        [/Gefunden: (\d+) von 11 verschiedenen Würfelnetzen\./, 'Bulunan: 11 farklı küp açınımından $1 tanesi.'],
        // bandos5: the sentence under the band (a label that starts with <b> is no whole label for the engine)
        [/<b>Verschiebung:<\/b> Jedes Motiv entsteht aus dem vorigen durch dieselbe Verschiebung nach rechts, um eine Kästchenbreite\. Alle Motive zeigen in dieselbe Richtung\./, '<b>Öteleme:</b> Her motif, bir öncekinden aynı ötelemeyle, bir kare genişliği kadar sağa kaydırılarak oluşur. Bütün motifler aynı yöne bakar.'],
        [/<b>Spiegelung an senkrechten Achsen:<\/b> Jedes Motiv ist das Spiegelbild seines Nachbarn\. Die grünen Linien sind die Spiegelachsen\. Jedes zweite Motiv ist umgeklappt\./, '<b>Dikey eksenlere göre yansıma:</b> Her motif, komşusunun yansımasıdır. Yeşil çizgiler simetri eksenleridir. Her ikinci motif ters çevrilmiştir.'],
        [/<b>Spiegelung an einer waagerechten Achse:<\/b> Die untere Reihe ist das Spiegelbild der oberen\. Oben und unten ist vertauscht, links und rechts nicht\./, '<b>Yatay bir eksene göre yansıma:</b> Alttaki sıra, üsttekinin yansımasıdır. Üst ile alt yer değiştirmiştir, sol ile sağ değiştirmemiştir.'],
        // bandos5: the aria label with the motif
        [/^Bandornament aus dem Motiv (Fahne|Schlüssel|Blume)$/, (m, k) => ({ 'Fahne': 'Bayrak', 'Schlüssel': 'Anahtar', 'Blume': 'Çiçek' })[k] + ' motifinden şerit süsleme'],
        // zahlzeichenos5: the aria labels and the bundles of five
        [/^Kerbholz und Strichliste mit (\d+) Strichen$/, '$1 çizgili çetele çubuğu ve çetele tablosu'],
        [/^Die Zahl ([\d ]+) in babylonischer Keilschrift$/, 'Babil çivi yazısıyla $1 sayısı'],
        [/<p>(\d+) Fünferbündel(?: und (\d+) (?:einzelner Strich|einzelne Striche))?/, (m, b, r) => '<p>' + b + ' beşli demet' + (r ? ' ve ' + r + ' tek çizgi' : '')],
        [/<p>(\d+) (?:einzelner Strich|einzelne Striche)/, '<p>$1 tek çizgi'],
    ]
});
})();
