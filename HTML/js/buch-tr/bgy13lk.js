/* js/buch-tr/bgy13lk.js — Turkish for the widgets of js/buch-bgy13lk.js.
 * Loaded by the Turkish editions right after js/buch-bgy13lk.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr1-prep (13.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('bgy13lk', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // LEO (leontief): the three sectors (tarım, sanayi, hizmet); the letters L, I, D of the table become T, S, H (rules of tr-5)
        'Landwirtschaft': 'Tarım', 'Industrie': 'Sanayi', 'Dienstleistung': 'Hizmet',
        // UEB (uebergang): the stages of the beetle and the three providers
        'Eier': 'Yumurta', 'Larven': 'Larva', 'Käfer': 'Böcek', 'Anbieter A': 'Firma A', 'Anbieter B': 'Firma B', 'Anbieter C': 'Firma C',
        // book tr-5 mathe13lk-tr:
        // the cover of the start page (titelbildbgy13lk)
        'Titelbild: Trapeze unter einer Kurve, eine Glockenkurve mit rotem Ablehnungsbereich, ein Kreislauf Ei, Larve, Käfer':
            'Kapak resmi: bir eğrinin altında yamuklar, kırmızı ret bölgeli bir çan eğrisi, yumurta, larva, böcek döngüsü',
        // uebergang (wp2-3): beetle cycle and customer flow
        'Käferpopulation': 'Böcek popülasyonu', 'Kundenwanderung': 'Müşteri geçişi', 'Eier je Käfer $f$': 'Böcek başına yumurta $f$',
        'Verlauf der drei Klassen über die Schritte n': 'Üç sınıfın n adım boyunca değişimi',
        'Übergangsgraph mit drei Zuständen und den Übergangsanteilen an den Pfeilen': 'Üç durumlu geçiş grafı, okların üzerinde geçiş oranları',
        // matrixinverse (wp2-1): Gauss-Jordan scheme (A | I)
        'nicht invertierbar': 'tersi yok', 'Beispielmatrix': 'Örnek matris',
        // biquadratisch (lb7-1)
        'Koeffizient $p$': 'Katsayı $p$', 'Koeffizient $q$': 'Katsayı $q$', 'Keine Lösung': 'Çözüm yok', 'Eine Lösung': 'Bir çözüm',
        'Die Parabel h(z) = z² + p·z + q mit ihren Nullstellen': 'h(z) = z² + p·z + q parabolü ve kökleri',
        'Der Graph von f(x) = x⁴ + p·x² + q mit seinen Nullstellen': 'f(x) = x⁴ + p·x² + q grafiği ve kökleri',
        // leontief (wp2-2): the column of the final demand
        'Markt': 'Pazar',
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs bgy13lk/*)
        // book tr-5 mathe13lk-tr:
        // uebergang (wp2-3): the buttons and the result lines
        ['1 Schritt', '1 adım'], ['10 Schritte', '10 adım'], ['Zurück auf Start', 'Başa dön'],
        [' \\cdot E$: Nach jeweils drei Schritten ist jede Klasse ', ' \\cdot I$: Her üç adımda bir her sınıf '],
        ['<b>genau so groß wie vorher</b>, die Population schwankt zyklisch.', '<b>öncekiyle tam olarak aynı büyüklüktedir</b>, popülasyon döngüsel olarak salınır.'],
        ['um den Faktor ', 'büyüme çarpanı '], [' <b>gewachsen</b>.', ' ile <b>büyümüştür</b>.'],
        ['auf das ', 'başlangıçtakinin '], ['-Fache <b>geschrumpft</b>, die Population stirbt langfristig aus.', ' katına <b>küçülmüştür</b>, popülasyon uzun vadede yok olur.'],
        ['$. Mit wachsendem $n$ werden die Spalten von $P^n$ gleich: Sie nähern sich der <b>Grenzmatrix</b>, deren Spalten alle der <b>Fixvektor</b> sind.',
            '$. $n$ büyüdükçe $P^n$ matrisinin sütunları birbirine eşitlenir: Tüm sütunları <b>sabit vektör</b> olan <b>limit matrise</b> yaklaşırlar.'],
        ['Fixvektor aus $P \\cdot \\vec{v} = \\vec{v}$ und $v_1 + v_2 + v_3 = 1$: $\\vec{v} \\approx ', '$P \\cdot \\vec{v} = \\vec{v}$ ve $v_1 + v_2 + v_3 = 1$ koşullarından sabit vektör: $\\vec{v} \\approx '],
        ['$. Langfristig: ', '$. Uzun vadeli müşteri dağılımı: '], [' der Kundschaft, egal wie es anfing.', '; başlangıç nasıl olursa olsun.'],
        // uebergang: the class names inside the lists "(Eier 800, Larven 200, Käfer 50)" and "Anbieter A 42,1 %"
        ['(Eier ', '(yumurta '], [', Larven ', ', larva '], [', Käfer ', ', böcek '], ['Anbieter A ', 'Firma A '], ['Anbieter B ', 'Firma B '], ['Anbieter C ', 'Firma C '],
        // leontief (wp2-2): Endnachfrage = nihai talep, Markt = pazar, ME = birim
        ['Endnachfrage Landwirtschaft ', 'Tarım için nihai talep '], ['Endnachfrage Industrie ', 'Sanayi için nihai talep '],
        ['Endnachfrage Dienstleistung ', 'Hizmet için nihai talep '], ['Endnachfrage ', 'Nihai talep '],
        ['Zeile: liefernder Sektor, Spalte: empfangender Sektor. ', 'Satır: teslim eden sektör, sütun: teslim alan sektör. '],
        ['L = Landwirtschaft, I = Industrie, D = Dienstleistung', 'T = tarım, S = sanayi, H = hizmet'],
        ['. Summe = Produktion, alle Angaben gerundet in ME.', '. Toplam = üretim, tüm değerler yuvarlanmış, birim cinsinden.'],
        ['Technologiematrix $A = ', 'Teknoloji matrisi $A = '], ['$, Leontief-Inverse $', '$, Leontief tersi $'],
        ['$. Jede Zeile der Tabelle geht auf: Lieferungen an die drei Sektoren plus Endnachfrage ergeben die Produktion. ', '$. Tablonun her satırı tutar: Üç sektöre yapılan teslimatlar ile nihai talebin toplamı üretimi verir. '],
        ['Insgesamt werden ', 'Toplam '], [' ME erzeugt, damit ', ' birim üretilir, böylece '], [' ME den Markt erreichen.', ' birim pazara ulaşır.'], [' ME', ' birim'],
        // matrixinverse (wp2-1)
        ['Alle Schritte', 'Tüm adımlar'], ['Von vorn', 'Baştan'], ['Weiter mit „Nächster Schritt“.', '“Sonraki adım” ile devam et.'], ['Nächster Schritt', 'Sonraki adım'],
        ['Neben $A$ steht die Einheitsmatrix $E$. Ziel: links $E$ erzeugen, mit denselben Zeilenumformungen wie rechts.', '$A$ matrisinin yanında birim matris $I$ durur. Amaç: Sağdakiyle aynı satır işlemleriyle solda $I$ elde etmek.'],
        ['Die dritte Zeile von $A$ ist die Summe der ersten beiden. Dann hat $A \\cdot \\vec{x} = \\vec{b}$ entweder keine oder unendlich viele Lösungen, nie genau eine.', '$A$ matrisinin üçüncü satırı ilk ikisinin toplamıdır. O zaman $A \\cdot \\vec{x} = \\vec{b}$ sisteminin ya hiç çözümü yoktur ya da sonsuz çok çözümü vardır, hiçbir zaman tam bir çözümü olmaz.'],
        ['Links lässt sich keine Einheitsmatrix mehr erzeugen: Eine Zeile wird links ganz null, oder in einer Spalte gibt es keine Zahl $\\neq 0$ mehr.', 'Solda artık birim matris elde edilemez: Soldaki bir satırın tamamı sıfır olur ya da bir sütunda $\\neq 0$ olan sayı kalmaz.'],
        [' <b>$A$ ist nicht invertierbar.</b>', ' <b>$A$ matrisinin tersi yoktur.</b>'],
        ['Links steht $E$, rechts steht $A^{-1}$.', 'Solda $I$, sağda $A^{-1}$ durur.'],
        ['$. Probe: $A \\cdot A^{-1} = E$, zum Beispiel erste Zeile mal erste Spalte: $', '$. Sağlama: $A \\cdot A^{-1} = I$, örneğin birinci satır çarpı birinci sütun: $'],
        ['Das Gleichungssystem $A \\cdot \\vec{x} = ', '$A \\cdot \\vec{x} = '], ['$ hat die Lösung $\\vec{x} = A^{-1} \\cdot \\vec{b} = ', '$ denklem sisteminin çözümü $\\vec{x} = A^{-1} \\cdot \\vec{b} = '],
        // biquadratisch (lb7-1): the widget computes p²/4 − q, a quarter of the discriminant of z² + pz + q
        [' = 0$ wird mit $z = x^2$ zu $z^2', ' = 0$ denklemi $z = x^2$ ile $z^2'], ['$, Diskriminante $\\tfrac{p^2}{4} - q = ', '$ olur, $\\tfrac{\\Delta}{4} = \\tfrac{p^2}{4} - q = '],
        [' liefert $x = \\pm', ' için $x = \\pm'], [' liefert $x = 0$', ' için $x = 0$'], [' liefert nichts, denn $x^2$ ist nie negativ', ' için çözüm yok, çünkü $x^2$ hiçbir zaman negatif değildir'],
        ['keine Lösung $z$, die Diskriminante ist negativ', '$z$ için çözüm yok, diskriminant negatif'], [' Lösungen', ' çözüm'],
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-5 mathe13lk-tr:
        // leontief: the sector letters of the table L, I, D → T, S, H (tarım, sanayi, hizmet); the identity matrix E → I
        [/<th><\/th><th>L<\/th><th>I<\/th><th>D<\/th>/g, '<th></th><th>T</th><th>S</th><th>H</th>'],
        [/<tr><th>L<\/th><td>/g, '<tr><th>T</th><td>'], [/<tr><th>I<\/th><td>/g, '<tr><th>S</th><td>'], [/<tr><th>D<\/th><td>/g, '<tr><th>H</th><td>'],
        [/\(E - A\)\^\{-1\}/g, '(I - A)^{-1}'], [/f \\cdot E = /g, 'f \\cdot I = '],
        // matrixinverse: the steps with the row numbers I, II, III in Turkish word order
        [/Zeilen (I{1,3}) und (I{1,3}) tauschen, damit in Spalte (\d) oben keine Null steht\./g, '$1 ve $2. satırların yerini değiştir, böylece $3. sütunun en üstünde sıfır kalmasın.'],
        [/Zeile (I{1,3}) durch \$([^$]+)\$ teilen: Das Pivotelement wird 1\./g, '$1. satırı $$$2$$ sayısına böl: Pivot eleman 1 olur.'],
        [/In Spalte (\d) Nullen erzeugen: \$/g, '$1. sütunda sıfırlar oluştur: $$'],
        [/Schritt (\d+) von (\d+): /g, 'Adım $1 / $2: '],
        // biquadratisch: the solution set {−2; −1; 1; 2} takes commas unless a decimal comma is inside (Turkish notation)
        [/x \\in \\\{([^}]*)\\\}/g, (m, l) => /\{,\}/.test(l) ? m : 'x \\in \\{' + l.replace(/;\\ /g, ', ') + '\\}'],
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
