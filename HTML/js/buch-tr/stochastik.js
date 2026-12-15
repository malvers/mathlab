/* js/buch-tr/stochastik.js — Turkish for the widgets of js/buch-stochastik.js.
 * Loaded by the Turkish editions right after js/buch-stochastik.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3 (08.11.2026): what every book needs goes below the tr0 line, what one book needs below its own comment
 * line, every entry ending with a comma. Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('stochastik', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        'Baumdiagramm': 'Ağaç diyagramı',
        'gerade · Vielfaches von 3': 'çift · 3’ün katı',
        'Primzahl · größer als 6': 'asal sayı · 6’dan büyük',
        'unvereinbar': 'ayrık',
        // book tr-1 mathe11-tr:
        // baum-hero, baum, schnelltest, vierfeld-trainer, simulation, ziegen
        'Baumdiagramm: zwei Kugeln ohne Zurücklegen': 'Ağaç diyagramı: geri koymadan iki top',
        'Rot': 'Kırmızı', 'eine rote Kugel weniger': 'bir kırmızı top eksik', 'eine rote Kugel mehr': 'bir kırmızı top fazla',
        'eine blaue Kugel weniger': 'bir mavi top eksik', 'eine blaue Kugel mehr': 'bir mavi top fazla',
        'Anzahl der Züge': 'Çekiliş sayısı', '2 Züge': '2 çekiliş', '3 Züge': '3 çekiliş', 'Ziehen': 'Çek',
        'ohne Zurücklegen': 'geri koymadan', 'mit Zurücklegen': 'geri koyarak', 'Urne:': 'Torba:',
        'Ereignis wählen:': 'Olay seç:', 'Ereignis': 'Olay', 'Baumdiagramm der Urne': 'Torbanın ağaç diyagramı', 'unmöglich': 'imkânsız',
        'beide Rot': 'ikisi de kırmızı', 'alle Rot': 'hepsi kırmızı', 'genau einmal Rot': 'tam bir kez kırmızı', 'mindestens einmal Rot': 'en az bir kez kırmızı',
        'keinmal Rot': 'hiç kırmızı yok', 'beide gleich': 'ikisi aynı renk', 'alle gleich': 'hepsi aynı renk', 'leeren': 'temizle',
        'Anteil der Erkrankten': 'Hastaların oranı', 'Test erkennt Kranke (Sensitivität)': 'Testin hastaları tanıması (duyarlılık)',
        'Test erkennt Gesunde (Spezifität)': 'Testin sağlıklıları tanıması (özgüllük)', 'Darstellung': 'Gösterim',
        'Anzahlen (von 10 000)': 'Sayılar (10.000 kişide)', 'Wahrscheinlichkeiten': 'Olasılıklar', 'Anzahlen': 'Sayılar',
        'positiv $T^+$': 'pozitif $T^+$', 'negativ $T^-$': 'negatif $T^-$', 'krank $K$': "hasta $H$", 'gesund $\\overline{K}$': "sağlıklı $H'$",
        'krank': 'hasta', 'gesund': 'sağlıklı', 'Baumdiagramm: krank oder gesund, dann Testergebnis': 'Ağaç diyagramı: hasta ya da sağlıklı, sonra test sonucu',
        'Neue Tafel': 'Yeni tablo', 'A und B': 'A ve B', 'A und nicht B': "A ve B'", 'nicht A und B': "A' ve B", 'nicht A und nicht B': "A' ve B'",
        'A gesamt': 'A toplam', 'nicht A gesamt': "A' toplam", 'B gesamt': 'B toplam', 'nicht B gesamt': "B' toplam", 'gesamt': 'toplam',
        'Münze': 'Madeni para', 'Würfel': 'Zar', 'Zwei Würfel': 'İki zar', 'Urne': 'Torba', 'Wappen': 'tura', 'Sechs': 'altı', 'Augensumme 7': 'toplam 7',
        'beide rot (3 rot, 2 blau, ohne Zurücklegen)': 'ikisi de kırmızı (3 kırmızı, 2 mavi, geri koymadan)',
        'mindestens eine Sechs in vier Würfen': 'dört atışta en az bir altı', 'Zufallsversuch': 'Deney', 'Durchführen:': 'Uygula:',
        'Relative Häufigkeit in Abhängigkeit von der Anzahl der Versuche': 'Deney sayısına göre göreli sıklık',
        'VERSUCHE n': 'DENEME n', 'TREFFER': 'İSABET', 'REL. HÄUFIGKEIT': 'GÖRELİ SIKLIK', 'WAHRSCHEINLICHKEIT': 'OLASILIK',
        'Noch kein Versuch – starte mit +1 oder +10.': 'Henüz deneme yok – +1 ya da +10 ile başla.',
        'Hinter einer Tür steht ein Auto, hinter den anderen beiden je eine Ziege. Wähle eine Tür.':
            'Kapılardan birinin arkasında bir otomobil, diğer ikisinin arkasında birer keçi var. Bir kapı seç.',
        'Neues Spiel': 'Yeni oyun', '1000 Spiele vom Rechner spielen lassen': 'Bilgisayara 1000 oyun oynat',
        'Strategie': 'Strateji', 'Spiele': 'Oyun', 'Autos': 'Otomobil', 'Gewinnquote': 'Kazanma oranı',
        'du: bleiben': 'sen: kal', 'du: wechseln': 'sen: değiştir', 'Rechner: bleiben': 'bilgisayar: kal', 'Rechner: wechseln': 'bilgisayar: değiştir',
        // book tr-2 mathe12-tr:
        // unabhaengig (lb1-1): unabhängig = bağımsız, abhängig = bağımlı, unvereinbar = ayrık (tr0)
        'Unabhängig machen': 'Bağımsız yap', 'Unvereinbar machen': 'Ayrık yap',
        'Einheitsquadrat: Anteil von A in B und in nicht B': "Birim kare: A'nın B içindeki ve B' içindeki payı",
        // histo-hero, zufallsgroesse (lb1-2): Zufallsgröße = rastgele değişken, Erwartungswert = beklenen değer, Varianz = varyans,
        // Standardabweichung = standart sapma, Einsatz = oyun bedeli, Auszahlung = ödeme, Gewinn = kazanç; money stays "1,75 €"
        'Histogramm einer Wahrscheinlichkeitsverteilung': 'Bir olasılık dağılımının histogramı', 'Histogramm einer Binomialverteilung': 'Bir binom dağılımının histogramı',
        'Drei Münzen': 'Üç madeni para', 'Augensumme': 'Zarların toplamı', 'Glücksrad': 'Çarkıfelek', 'Zufallsgröße': 'Rastgele değişken', 'Einsatz': 'Oyun bedeli',
        'Wahrscheinlichkeitsverteilung als Stabdiagramm': 'Çubuk grafik olarak olasılık dağılımı', 'Spielen:': 'Oyna:',
        'SPIELE n': 'OYUN n', 'MITTELWERT': 'ORTALAMA', 'ERWARTUNGSWERT': 'BEKLENEN DEĞER', 'LETZTE': 'SONUNCULAR',
        // bernoulli-baum, binomial (lb1-3): Treffer = başarı, Niete = başarısızlık; the tree letters T/N → B/B' (rule below)
        'Stufen $n$:': 'Aşama $n$:', 'Anzahl der Stufen': 'Aşama sayısı', 'Trefferwahrscheinlichkeit $p$': 'Başarı olasılığı $p$',
        'Genau $k$ Treffer:': 'Tam $k$ başarı:', 'Anzahl der Treffer': 'Başarı sayısı', 'Baumdiagramm einer Bernoulli-Kette': 'Bir Bernoulli dizisinin ağaç diyagramı',
        'Anzahl der Versuche $n$': 'Deneme sayısı $n$', 'Was wird berechnet?': 'Ne hesaplanıyor?', 'Histogramm der Binomialverteilung': 'Binom dağılımının histogramı',
        // book tr-3 mathe13-tr:
        // stichprobe (lb4-1): Grundgesamtheit = evren, Stichprobe = örneklem, Stichprobenumfang = örneklem büyüklüğü, Anteil = oran
        'Anteil in der Grundgesamtheit $p$': 'Evrendeki oran $p$', 'Stichprobenumfang $n$': 'Örneklem büyüklüğü $n$',
        'Verteilung der relativen Häufigkeiten vieler Stichproben': 'Çok sayıda örneklemin göreli sıklıklarının dağılımı',
        'Noch keine Stichprobe gezogen.': 'Henüz örneklem çekilmedi.',
        // signifikanztest (lb4-2): Nullhypothese = sıfır hipotezi, Signifikanzniveau = anlamlılık düzeyi, Ablehnungsbereich = ret bölgesi R,
        // Fehler 1./2. Art = I./II. tip hata, links-/rechts-/zweiseitig = sol / sağ / çift yönlü, Treffer = başarı
        'Nullhypothese $p_0$': 'Sıfır hipotezi $p_0$', 'Art des Tests': 'Testin türü', 'Signifikanzniveau': 'Anlamlılık düzeyi',
        'Beobachtete Trefferzahl $k$': 'Gözlenen başarı sayısı $k$', 'linksseitig': 'sol yönlü', 'rechtsseitig': 'sağ yönlü', 'zweiseitig': 'çift yönlü',
        'Binomialverteilung unter der Nullhypothese mit Ablehnungsbereich': 'Sıfır hipotezi altında ret bölgeli binom dağılımı',
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // book tr-6 mathefos11-tr:
        // venn: the wheel with 12 fields; the examples and the edit buttons are seg labels
        'Ein Glücksrad hat 12 gleich große Felder: $\\Omega = \\{1; 2; \\ldots; 12\\}$. Wähle eine Vorlage oder stell $A$ und $B$ selbst zusammen: Ereignis wählen, dann Zahlen antippen.':
            "Bir çarkıfelekte eşit büyüklükte 12 dilim var: $\\Omega = \\{1, 2, \\ldots, 12\\}$. Hazır bir örnek seç ya da $A$ ile $B$'yi kendin oluştur: önce olayı seç, sonra sayılara dokun.",
        'Vorlage': 'Hazır örnek', 'Ereignis bearbeiten': 'Olayı düzenle', 'Verknüpfung:': 'İşlem:', 'Verknüpfung': 'İşlem',
        'Mengendiagramm der Ereignisse A und B': 'A ve B olaylarının Venn şeması', 'Die Zahlen, die in beiden Ereignissen liegen.': 'İki olayda da bulunan sayılar.',
        '$A$ bearbeiten': '$A$ düzenle', '$B$ bearbeiten': '$B$ düzenle',
        // urne: torba (urn), sıralı / sırasız (with / without order); "mit/ohne Zurücklegen" are tr-1 words
        'Kugeln $n$': 'Top sayısı $n$', 'Ziehungen $k$': 'Çekiliş sayısı $k$',
        'n kleiner': 'n azalt', 'n größer': 'n artır', 'k kleiner': 'k azalt', 'k größer': 'k artır',
        'mit Reihenfolge': 'sıralı', 'ohne Reihenfolge': 'sırasız', 'Reihenfolge': 'Sıra', 'Zurücklegen': 'Geri koyma',
        'Einmal ziehen': 'Bir kez çek', 'URNE': 'TORBA',
        // pascal
        '$n$ (Zeile)': '$n$ (satır)', '$k$ (Stelle)': '$k$ (sıra)', 'Pascalsches Dreieck bis zur Zeile 10': '10. satıra kadar Pascal üçgeni',
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
        // book tr-9 mathegy11-tr:
        // book tr-12 mathegy8-tr:
        // book tr-17 mathe8-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // book tr-22 mathegy11lk-tr:
        // book tr-23 mathegy12lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs stochastik/*)
        // venn: what the operation says, inside the sentence "$A \cup B$ (…) $= …$"
        ['$A$ oder $B$ (oder beide)', '$A$ ya da $B$ (ya da ikisi)'],
        ['$A$ und $B$', '$A$ ve $B$'],
        ['nicht $A$', "$A$ değil"],
        ['weder $A$ noch $B$', 'ne $A$ ne $B$'],
        ['nicht $A$ und nicht $B$', '$A$ değil ve $B$ değil'],
        ['nicht beide', 'ikisi birden değil'],
        ['nicht $A$ oder nicht $B$', '$A$ değil ya da $B$ değil'],
        // book tr-1 mathe11-tr:
        // baum, schnelltest, vierfeld-trainer, simulation, ziegen
        ['Klicke auf die Enden der Pfade (rechts im Baum) oder wähle oben ein Ereignis. ', 'Dalların uçlarına (ağacın sağında) tıkla ya da yukarıdan bir olay seç. '],
        ['Das Buch rechnet dir die Pfadregeln vor.', 'Kitap dal kurallarıyla hesabı sana gösterir.'],
        ['<b>1. Pfadregel</b> (multiplizieren entlang des Pfades):', '<b>1. dal kuralı</b> (dal boyunca çarp):'],
        ['<b>2. Pfadregel</b> (Pfade addieren):', '<b>2. dal kuralı</b> (dalları topla):'],
        ['Anteil der Kranken unter den positiv Getesteten: ', 'Pozitif çıkanlar arasında hastaların oranı: '],
        [' alles richtig', ' hepsi doğru'], ['Ereignis: <b>', 'Olay: <b>'], ['Zuletzt: ', 'Son atışlar: '],
        ['TÜR', 'KAPI'], ['Tür', 'Kapı'], ['Gewonnen – das Auto! ', 'Kazandın – otomobil! '], ['Leider eine Ziege. ', 'Maalesef bir keçi. '],
        ['Du hast gewechselt.', 'Kapını değiştirdin.'], ['Du bist geblieben.', 'Kapında kaldın.'],
        // book tr-2 mathe12-tr:
        // unabhaengig
        ['$ und $', '$ ve $'],
        ['<b>Unabhängig:</b> Ob $B$ eintritt oder nicht, der Anteil von $A$ bleibt gleich. Im Quadrat liegt die Grenze in beiden Spalten auf gleicher Höhe.',
            '<b>Bağımsız:</b> $B$ gerçekleşse de gerçekleşmese de $A$\'nın payı aynı kalır. Karede sınır iki sütunda da aynı yüksekliktedir.'],
        ['<b>Unvereinbar</b> ($A \\cap B = \\emptyset$) und damit <b>abhängig</b>: Wenn $B$ eintritt, kann $A$ nicht mehr eintreten.',
            '<b>Ayrık</b> ($A \\cap B = \\emptyset$) ve dolayısıyla <b>bağımlı</b>: $B$ gerçekleşirse $A$ artık gerçekleşemez.'],
        // zufallsgroesse: the help "$X$ = …." and the results
        ['Augensumme zweier Würfel', 'iki zarın toplamı'], ['Augenzahl', 'zarın üst yüzündeki sayı'], ['Anzahl Wappen', 'tura sayısı'],
        ['Gewinn = Auszahlung − Einsatz', 'kazanç = ödeme − oyun bedeli'], ['Gewinn bei 1 € Einsatz', '1 € oyun bedeliyle kazanç'],
        [' Auszahlungen 0 €, 1 €, 2 €, 10 € mit den Wahrscheinlichkeiten ', ' Ödemeler 0 €, 1 €, 2 €, 10 €; olasılıkları sırasıyla '],
        [' Du setzt 1 € auf eine Zahl, dann werden drei Würfel geworfen. Für jeden Würfel mit deiner Zahl bekommst du 1 € Gewinn, sonst ist der Einsatz weg.',
            ' Bir sayıya 1 € yatırıyorsun, sonra üç zar atılıyor. Senin sayını gösteren her zar için 1 € kazanırsın, hiçbiri göstermezse yatırdığın para gider.'],
        ['Erwartungswert: ', 'Beklenen değer: '], ['Varianz: ', 'Varyans: '], [' · Standardabweichung: ', ' · Standart sapma: '],
        [' · Das Spiel ist <b>fair</b>.', ' · Oyun <b>adildir</b>.'],
        // bernoulli-baum, binomial
        ['$ · jeder hat die Wahrscheinlichkeit $', '$ · her birinin olasılığı $'], ['Formel von Bernoulli: $', 'Bernoulli formülü: $'],
        ['$X$ ist binomialverteilt mit $n = ', '$X$ binom dağılımlıdır: $n = '], ['$ und $p = ', '$ ve $p = '],
        ['Erwartungswert $\\mu', 'Beklenen değer $\\mu'], [' · Standardabweichung $\\sigma', ' · Standart sapma $\\sigma'],
        // book tr-3 mathe13-tr:
        // stichprobe (lb4-1)
        ['Stichproben ziehen:', 'Örneklem çek:'], ['Noch keine Stichprobe gezogen.', 'Henüz örneklem çekilmedi.'], [' · letzte: $h = ', ' · sonuncusu: $h = '], ['$ (gold)', '$ (altın sarısı)'],
        ['Mittelwert der $h$: $', '$h$ değerlerinin ortalaması: $'], ['$ · Standardabweichung der $h$: $', '$ · $h$ değerlerinin standart sapması: $'],
        ['Theorie: $', 'Teori: $'], ['$. Viermal so großes $n$ halbiert die Streuung.', '$. Dört kat büyük $n$ dağılımı yarıya indirir.'],
        // signifikanztest (lb4-2)
        ['Signifikanzniveau $\\alpha$:', 'Anlamlılık düzeyi $\\alpha$:'], [' Fehler 2. Art zeigen: wahres $p$ =', ' II. tip hatayı göster: gerçek $p$ ='],
        ['$ gegen $H_1\\colon ', '$, $H_1\\colon '], ['$ · tatsächliche Irrtumswahrscheinlichkeit $\\approx ', '$ · gerçek yanılma olasılığı $\\approx '],
        ['Beobachtet $k = ', 'Gözlenen $k = '], ['<b>$H_0$ wird abgelehnt.</b> Das Ergebnis ist signifikant.', '<b>$H_0$ reddedilir.</b> Sonuç anlamlıdır.'],
        ['<b>$H_0$ wird nicht abgelehnt.</b> Das beweist aber nicht, dass $H_0$ stimmt.', '<b>$H_0$ reddedilmez.</b> Ama bu, $H_0$\'ın doğru olduğunu kanıtlamaz.'],
        ['Ist in Wahrheit $p = ', 'Gerçekte $p = '], ['$ (violett), wird $H_0$ mit $\\beta \\approx ', '$ (mor) ise $H_0$, $\\beta \\approx '],
        ['$ fälschlich beibehalten (Fehler 2. Art).', '$ olasılıkla yanlışlıkla korunur (II. tip hata).'],
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // book tr-6 mathefos11-tr:
        // venn: the addition rule, the complement, De Morgan (what the operation says is tr0)
        ['Additionssatz: $', 'Toplama kuralı: $'], ['Gegenereignis: $P(', 'Tümleyen olay: $P('],
        [' · $A$ und $B$ sind <b>unvereinbar</b> ($A \\cap B = \\emptyset$), es wird nichts doppelt gezählt.', ' · $A$ ve $B$ <b>ayrıktır</b> ($A \\cap B = \\emptyset$), hiçbir şey iki kez sayılmaz.'],
        ['$A \\cap B = \\emptyset$: Die Ereignisse sind <b>unvereinbar</b>, sie können nicht zusammen eintreten.', '$A \\cap B = \\emptyset$: Olaylar <b>ayrıktır</b>, birlikte gerçekleşemezler.'],
        ['Regel von de Morgan: $', 'De Morgan kuralı: $'], ['$. Wähle die andere Seite und vergleiche: Es ist dieselbe Menge.', '$. Diğer tarafı seç ve karşılaştır: Aynı kümedir.'],
        // urne: the four basic cases (the examples with their numbers are rules below)
        ['Variation mit Wiederholung', 'Tekrarlı sıralı seçim'], ['Permutation (alle Kugeln, mit Reihenfolge)', 'Permütasyon (bütün toplar, sıralı)'],
        ['Variation ohne Wiederholung', 'Tekrarsız sıralı seçim'], ['Kombination ohne Wiederholung', 'Tekrarsız kombinasyon'],
        ['Kombination mit Wiederholung', 'Tekrarlı kombinasyon'], ['</b> · Beispiel: ', '</b> · örnek: '], ['Anzahl der Möglichkeiten: ', 'Durum sayısı: '],
        ['Gezogen: <b>', 'Çekilen: <b>'], ['Ergebnisse als Tupel $(\\ldots)$: Die Reihenfolge zählt.', 'Çıktılar sıralı diziler $(\\ldots)$ olarak: Sıra önemlidir.'],
        ['Ergebnisse als Mengen $\\{\\ldots\\}$: Die Reihenfolge zählt nicht.', 'Çıktılar kümeler $\\{\\ldots\\}$ olarak: Sıra önemli değildir.'],
        [' Genau dafür gibt es die Formel.', ' Formül tam bunun için var.'],
        // pascal
        ['Summenregel (grün umrandet): $', 'Toplama kuralı (yeşil çerçeveli): $'], ['Symmetrie (gestrichelt): $', 'Simetri (kesikli): $'],
        ['Die Mitte der Zeile: $', 'Satırın ortası: $'], ['}$ ist hier sein eigenes Spiegelbild.', '}$ burada kendisinin ayna görüntüsüdür.'],
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
        // book tr-9 mathegy11-tr:
        // book tr-12 mathegy8-tr:
        // book tr-17 mathe8-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // book tr-22 mathegy11lk-tr:
        // book tr-23 mathegy12lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-1 mathe11-tr:
        // the letters in the trees: R/B (rot/blau) → K/M (kırmızı/mavi), K/G (krank/gesund) → H/S (hasta/sağlıklı), in one pass
        [/(font-weight:700">)([RBKG])(<\/(?:text|tspan)>)/g, (m, a, l, b) => a + ({ R: 'K', B: 'M', K: 'H', G: 'S' }[l]) + b],
        // baum-hero: the ends of the paths, "RB" as plain text
        [/(<text x="10" y="20">)([RB]{2,3})(<\/text>)/g, (m, a, k, b) => a + k.replace(/[RB]/g, l => (l === 'R' ? 'K' : 'M')) + b],
        // the paths in the sentence "$P(\text{RB}) = …$"
        [/\\text\{([RB]+)\}/g, (m, k) => '\\text{' + k.replace(/[RB]/g, l => (l === 'R' ? 'K' : 'M')) + '}'],
        // simulator: coin W/Z → T/Y (tura/yazı), the urn's results RB → KM
        [/(margin-right:10px">)W</g, '$1T<'], [/(margin-right:10px">)Z</g, '$1Y<'],
        [/(margin-right:10px">)([RB]{2})</g, (m, a, k) => a + k.replace(/[RB]/g, l => (l === 'R' ? 'K' : 'M')) + '<'],
        // the complement the Turkish way: \overline{A} → A' (vierfeld-trainer, schnelltest)
        [/\\overline\{([A-Z])\}/g, "$1'"],
        // four-field trainer: "3 von 5 richtig" → "5 sorudan 3 doğru"
        [/(\d+) von (\d+) richtig/g, '$2 sorudan $1 doğru'],
        // rapid test: "Positiv getestet werden <b>680</b> von 10 000 Personen – aber nur <b>190</b> davon sind wirklich krank."
        [/Positiv getestet werden <b>([^<]*)<\/b> von 10[\s  .]?000 Personen – aber nur <b>([^<]*)<\/b> davon sind wirklich krank\./g,
            (m, n, k) => '10.000 kişiden <b>' + n + '</b> kişinin testi pozitif çıkıyor – ama bunlardan yalnızca <b>' + k + '</b> kişi gerçekten hasta.'],
        // goats
        [/Der Moderator weiß, wo das Auto steht, und öffnet Tür (\d): eine Ziege\. Bleibst du oder wechselst du\?/g,
            (m, d) => 'Sunucu otomobilin nerede olduğunu biliyor ve ' + d + '. kapıyı açıyor: bir keçi. Kapında mı kalırsın, değiştirir misin?'],
        [/Bei Tür (\d) bleiben/g, (m, d) => d + '. kapıda kal'], [/Zu Tür (\d) wechseln/g, (m, d) => d + '. kapıya geç'],
        // book tr-2 mathe12-tr:
        // unabhaengig: "B verändert die Wahrscheinlichkeit von A nach oben" → "B, A'nın olasılığını artırır"
        [/<b>Abhängig:<\/b> \$B\$ verändert die Wahrscheinlichkeit von \$A\$ nach (oben|unten)\./g,
            (m, d) => '<b>Bağımlı:</b> $B$, $A$\'nın olasılığını ' + (d === 'oben' ? 'artırır' : 'azaltır') + '.'],
        // unabhaengig: the column label B̄ in the square → B' (as the complement rule of tr-1 does in TeX)
        [/B\u0304/g, "B'"],
        // conditional probability the Turkish way (sozluk.md): P_B(A) → P(A | B), also P_{B'}(A) after the complement rule
        // of tr-1; a plain bar with thin spaces, never \mid
        [/P_\{([^{}]+)\}\(([^()]+)\)/g, 'P($2 \\,|\\, $1)'], [/P_([A-Z])\(([^()]+)\)/g, 'P($2 \\,|\\, $1)'],
        // zufallsgroesse: "Auf lange Sicht verlierst du im Mittel 0,25 € pro Spiel." → "Uzun vadede oyun başına ortalama 0,25 € kaybedersin."
        [/ · Auf lange Sicht <b>(verlierst|gewinnst)<\/b> du im Mittel (\$[^$]*\$|\S+) € pro Spiel\./g,
            (m, w, x) => ' · Uzun vadede oyun başına ortalama ' + x + ' € <b>' + (w === 'verlierst' ? 'kaybedersin' : 'kazanırsın') + '</b>.'],
        // bernoulli-baum: "Pfade mit genau 2 Treffern: …" → "Tam 2 başarı içeren dallar: …"
        [/Pfade mit genau (\d+) Treffern: /g, 'Tam $1 başarı içeren dallar: '],
        // bernoulli-baum: the letters of the tree T/N (Treffer/Niete) → B/B' (başarı/başarısızlık), only inside this tree
        [/^(<svg class="st-tree"[^>]*aria-label="Baumdiagramm einer Bernoulli-Kette">)([\s\S]*)$/, (m, head, body) => head + body
            .replace(/(font-weight:700">)([TN])(<\/text>)/g, (x, a, l, b) => a + (l === 'T' ? 'B' : "B'") + b)
            .replace(/(<text x="10" y="20">)([TN]+)(<\/text>)/g, (x, a, k, b) => a + k.replace(/[TN]/g, l => (l === 'T' ? 'B' : "B'")) + b)],
        // book tr-3 mathe13-tr:
        // stichprobe: "5 Stichproben vom Umfang 50" → "50 büyüklüğünde 5 örneklem"
        [/(\d{1,3}(?:[.\s   ]\d{3})*) Stichproben? vom Umfang (\d+)/g, '$2 büyüklüğünde $1 örneklem'],
        // signifikanztest: the rejection region is R (ret bölgesi), not the complement A' of the acceptance region
        [/Ablehnungsbereich \(rot\): \$(?:\\overline\{A\}|A') = /g, 'Ret bölgesi (kırmızı): $R = '],
        // book tr-4 mathe12lk-tr:
        // book tr-5 mathe13lk-tr:
        // book tr-6 mathefos11-tr:
        // venn: the complement of a union or an intersection, (A ∪ B)' and (A ∩ B)' (the single letter is the rule of tr-1 above)
        [/\\overline\{([A-Z]) \\(cup|cap) ([A-Z])\}/g, (m, a, op, b) => '(' + a + ' \\' + op + ' ' + b + ")'"],
        // venn: the sets of numbers {2;\,4;\,6} → {2, 4, 6}
        [/\\\{(\d+(?:;\\,\d+)+)\\\}/g, (m, s) => '\\{' + s.split(';\\,').join(', ') + '\\}'],
        // urne: the examples with their numbers, in Turkish word order
        [/ein Zahlenschloss mit (\d+) Rädern zu je (\d+) Ziffern/g, (m, k, n) => 'her birinde ' + n + ' rakam olan ' + k + ' çarklı bir şifreli kilit'],
        [/(\d+) Personen stellen sich in eine Reihe/g, (m, n) => n + ' kişi bir sıraya diziliyor'],
        [/ein Siegerpodest: (\d+) von (\d+) Startern auf die Plätze 1 bis (\d+)/g, (m, k, n, p) => 'bir ödül kürsüsü: ' + n + ' yarışmacıdan ' + k + ' kişi ' + (p === '1' ? '1. sıraya' : '1.–' + p + '. sıralara')],
        [/Lotto: (\d+) aus (\d+) Zahlen, die Reihenfolge der Ziehung zählt nicht/g, (m, k, n) => 'loto: ' + n + ' sayıdan ' + k + ' tanesi, çekiliş sırası önemli değil'],
        [/(\d+) Kugeln Eis aus (\d+) Sorten, eine Sorte darf mehrfach vorkommen/g, (m, k, n) => n + ' çeşitten ' + k + ' top dondurma, bir çeşit birden çok kez seçilebilir'],
        [/(\d{1,3}(?:\.\d{3})*) Möglichkeiten sind zu viele zum Auflisten\./g, '$1 durum listelemek için çok fazla.'],
        // urne: the outcomes as tuples and sets with a comma, (1, 2) and {1, 2}
        [/(class="ur-chip[^"]*">|Gezogen: <b>)([({])([\d; ]+)([)}])/g, (m, a, o, s, c) => a + o + s.replace(/; /g, ', ') + c],
        // pascal: "so many ways to choose k of n" and the symmetry, in Turkish word order
        [/: So viele Möglichkeiten gibt es, \$(\d+)\$ aus \$(\d+)\$ auszuwählen\./g, (m, k, n) => ': $' + n + '$ elemandan $' + k + '$ tanesini seçmenin bu kadar yolu vardır.'],
        [/\$, denn \$(\d+)\$ auswählen heißt \$(\d+)\$ weglassen\./g, (m, k, r) => '$, çünkü $' + k + '$ tanesini seçmek $' + r + '$ tanesini dışarıda bırakmak demektir.'],
        // book tr-7 mathefos12-tr:
        // book tr-8 mathegy12-tr:
        // book tr-9 mathegy11-tr:
        // book tr-12 mathegy8-tr:
        // book tr-17 mathe8-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // book tr-22 mathegy11lk-tr:
        // book tr-23 mathegy12lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
