# Sözlük · Begriffe der türkischen Ausgaben (Türkei)

The terms BGY 11 (`mathe11-tr`, block tr-1, 08.11.2026) decided on. The notation of section 1 is also in the RULE of
`js/buch-tr.js` (points, intervals, percent) and in the rules of `js/buch-tr/<module>.js` (the letters the widgets draw).

Standard Turkish as schools in Turkey (lise, MEB) write it. The pupil is addressed with **sen** (imperative singular:
"Çöz", "Hesapla", "Çiz", "Göster", "Bul"; group tasks in the explorations with **siz** plural imperative: "Tablo
oluşturun", "Çizin", "Bulun"). Real characters always: ç ğ ı İ ö ş ü. Upper-case Turkish correctly: i → İ, ı → I
("BİLGİ", "ETKİLEŞİMLİ", "ÖĞRENME ALANI", never "BILGI").

## 1 Notation (local, lise)

| What | German book | Turkish edition |
|---|---|---|
| decimal | `0{,}5`, 1,5 | the same: `0{,}5`, 1,5 (decimal comma) |
| thousands | 10.000 / 10\,000 | 10.000 (dot) |
| percent | 30 %, `30\,\%` | **%30**, `\%30`; with a suffix: %30'u, %5'lik |
| point | `P(2 \mid 5)` | `P(2, 5)`; with a decimal comma inside: `P(1{,}5;\ 2)` |
| vertex | `S(d \mid e)`, $f(x) = a(x-d)^2 + e$ | tepe noktası `T(r, k)`, $f(x) = a(x - r)^2 + k$ |
| set / list | `\{2;\ 3\}` | `\{2, 3\}`; with a decimal comma inside keep `;` : `\{2;\ 3{,}5\}` |
| solution set | `L = \{…\}`, `L = \{\,\}` | `\text{Ç} = \{…\}`, `\text{Ç} = \varnothing` or `\{\,\}` (çözüm kümesi) – always `\text{Ç}`, never a bare Ç in math |
| interval | `[a; b]`, `]a; b[`, `[a; b[` | `[a, b]`, `(a, b)`, `[a, b)`, `(a, b]` (Turkish: open interval with round brackets) |
| domain / range | $D$ / $W$ | tanım kümesi $T$ / görüntü kümesi $G$ |
| line | $y = mx + n$ | $y = mx + n$ (eğim $m$) – unchanged |
| quadratic formula | p-q formula, $D = (\tfrac p2)^2 - q$ | **diskriminant** $\Delta = b^2 - 4ac$, $x_{1,2} = \dfrac{-b \mp \sqrt{\Delta}}{2a}$ (write `\pm`); rewrite the solution steps with $a, b, c$ (the Swahili edition did the same rewrite with $D$: use it as a check, write $\Delta$) |
| Vieta | $x_1 + x_2 = -p$, $x_1 x_2 = q$ | Vieta formülleri: $x_1 + x_2 = -\tfrac{b}{a}$, $x_1 \cdot x_2 = \tfrac{c}{a}$ |
| common log | `\lg` | `\log` (base 10), `\ln` stays |
| complement | `\overline{A}` | $A'$ (tümleyen olay) |
| conditional probability | $P_A(B)$ | $P(B \,|\, A)$ – a plain bar `|`, **never `\mid`** (the engine turns every `\mid` inside round brackets into a comma) |
| product | `\cdot` | `\cdot` (unchanged) |
| money | 2 €, 1,50 € | 2 €, 1,50 € (avro; symbol after the number, as with TL) |
| units | km/h, m, s, h | SI as German (km/h, m, s, h, °C) |
| angle measure | Bogenmaß | radyan |
| identity matrix | $E$ | birim matris $I$ |
| transposed | $A^T$ | $A^T$ (devrik matris) |

`data-ans` keep their values exactly. A `data-ph` placeholder is translated ("Zahl" → "Sayı"), letter placeholders
follow the notation ("q =" → "c =" where the Turkish text uses $c$).

## 2 Letters from Turkish words

| German | Turkish |
|---|---|
| rote / blaue Kugel R/B | kırmızı **K** / mavi **M** |
| krank / gesund K / G | hasta **H** / sağlıklı **S** |
| Test positiv/negativ $T^+$/$T^-$ | $T^+$ / $T^-$ (test pozitif/negatif) – unchanged |
| Wappen / Zahl W / Z | tura **T** / yazı **Y** (Wappen = emblem side = tura) |
| Treffer / Niete | başarı **B** / başarısızlık **B'** |
| Mädchen / Junge M / J | kız **K** / erkek **E** |

Other event letters: take the first letter of the Turkish word, avoid clashes inside one task.

## 3 Structure of the book

| German | Turkish |
|---|---|
| Kapitel | bölüm ("BÖLÜM 3.1") |
| Lernbereich / Wahlbereich | öğrenme alanı / seçmeli alan ("ÖĞRENME ALANI 3", "SEÇMELİ ALAN 3") |
| USTD. (Unterrichtsstunden) | DERS SAATİ ("5 DERS SAATİ") |
| Lerneinheit(en) | konu ("KONU 1", chip "2 KONU", "→ Konu 1", "→ Konu 1 ve 2") |
| LABS | LAB ("2 LAB") |
| INTERAKTIV | ETKİLEŞİMLİ |
| Auftakt (toc-k A) | Giriş (toc-k **G**) |
| Erkundungen (E) · zum Einstieg · in Gruppen | Keşifler (**K**) · BAŞLANGIÇ İÇİN · GRUPÇA |
| Das lernst du in diesem Kapitel | BU BÖLÜMDE ÖĞRENECEKLERİN |
| Check-in: Das kannst du schon? | ÖN KONTROL: BUNLARI BİLİYOR MUSUN? |
| Merke · … | AKILDA TUT · … |
| Beispiel 1 · … | ÖRNEK 1 · … |
| Methode · Ausblick · Projekt | YÖNTEM · İLERİ BAKIŞ · PROJE |
| Aufgaben | ALIŞTIRMALAR |
| Teste dich! | KENDİNİ DENE! |
| Wiederholen · Vertiefen · Vernetzen (W, short "Üben") | TEKRAR ET · DERİNLEŞTİR · İLİŞKİLENDİR (toc-k **A**, short "Alıştırma") |
| Vernetzen mit Kapitel 2 | 2. bölümle ilişkilendir |
| Exkursion (X) · zum Weiterdenken | GEZİNTİ (toc-k **X**) · DÜŞÜNMEYİ SÜRDÜR |
| Rückblick (R) · das Wichtigste auf einen Blick | ÖZET (toc-k **Ö**) · EN ÖNEMLİLER BİR BAKIŞTA |
| Test (T) · zwei Runden · Rückmeldung sofort | TEST (**T**) · İKİ TUR · ANINDA GERİ BİLDİRİM |
| Runde 1 | TUR 1 |
| ohne Hilfsmittel / mit Hilfsmitteln | HESAP MAKİNESİZ / DİJİTAL ARAÇLARLA |
| Mehr üben online | ÇEVRİMİÇİ DAHA FAZLA ALIŞTIRMA (ALMANCA) |
| 20 Aufgaben mit Rückmeldung | geri bildirimli 20 alıştırma |
| Informatische Bildung | BİLİŞİM EĞİTİMİ |
| ja / nein | evet / hayır |
| Zahl, Anzahl, Euro, Meter, Stunden, Sekunden, Jahre (data-ph) | Sayı, Adet, Avro, Metre, Saat, Saniye, Yıl |
| months | Eylül, Ekim, Kasım, Aralık, Ocak, Şubat, Mart, Nisan, Mayıs, Haziran; "Ende September" = "Eylül sonu" |

Footer: "Doc Alvers Mathe-Labor · Matematik, Berufliches Gymnasium 11. sınıf · Saksonya Berufliches Gymnasium matematik
öğretim programına göre öğrenme alanı 3." / "Tüm metinler, alıştırmalar ve şekiller özgün içeriktir."
"Doc Alvers Mathe-Labor" is never translated; Solita stays German. Lab names (`b-lab-name`) are translated as titles,
the labs themselves stay German.

## 4 Terms

| German | Turkish |
|---|---|
| Gleichung · Lösung · lösen | denklem · çözüm · çözmek |
| Äquivalenzumformung | denk dönüşüm |
| Variable · Term · Formel | değişken · ifade (cebirsel ifade) · formül |
| ausklammern · ausmultiplizieren | ortak paranteze almak · çarpımı açmak (dağıtmak) |
| binomische Formeln | özdeşlikler (tam kare özdeşlikleri) |
| Bruch · Nenner · Zähler | kesir · payda · pay |
| Potenz · Basis · Hochzahl (Exponent) | üslü ifade (kuvvet) · taban · üs |
| Wurzel | karekök |
| Figur · Körper · Umfang · Flächeninhalt · Volumen | şekil · cisim · çevre · alan · hacim |
| Funktion · Funktionswert · Funktionsgleichung | fonksiyon · fonksiyon değeri · fonksiyon denklemi |
| Wertetabelle · Wortvorschrift · Term · Graph | değer tablosu · sözel kural · ifade · grafik |
| Senkrechtentest | dikey doğru testi |
| Definitionsbereich $D$ · Wertebereich $W$ | tanım kümesi $T$ · görüntü kümesi $G$ |
| Nullstelle | kök (fonksiyonun kökü / sıfırı); "Nullstellen bestimmen" = kökleri bulmak |
| Monotonie · steigend · fallend | monotonluk · artan · azalan |
| achsensymmetrisch zur $y$-Achse · punktsymmetrisch zum Ursprung | $y$ eksenine göre simetrik · orijine göre simetrik (çift / tek fonksiyon) |
| Periode · periodisch | periyot · periyodik |
| Asymptote (waagerecht, senkrecht) | asimptot (yatay, düşey) |
| Gerade · Steigung · $y$-Achsenabschnitt | doğru · eğim · $y$ eksenini kestiği nokta ($n$) |
| lineare Funktion · Exponentialfunktion | doğrusal fonksiyon · üstel fonksiyon |
| Wachstum · Zerfall · Wachstumsfaktor | büyüme · azalma (bozunma) · büyüme çarpanı |
| Halbwertszeit · Verdopplungszeit | yarı ömür · ikiye katlanma süresi |
| Zinsen · Zinseszins · Kapital | faiz · bileşik faiz · anapara |
| quadratische Funktion · Parabel · Normalparabel | ikinci dereceden fonksiyon · parabol · temel parabol ($y = x^2$) |
| Scheitel(punkt) · Scheitelpunktform · Normalform | tepe noktası $T$ · tepe noktası biçimi · genel biçim |
| nach oben / unten geöffnet | kolları yukarı / aşağı doğru |
| quadratische Ergänzung | tam kareye tamamlama |
| Lösungsformel · Diskriminante | kök formülü · diskriminant $\Delta$ |
| Satz von Vieta | Vieta formülleri |
| gleichmäßig beschleunigte Bewegung | düzgün hızlanan hareket |
| periodische Vorgänge · Sinusfunktion | periyodik olaylar · sinüs fonksiyonu |
| Einheitskreis · Bogenmaß · Gradmaß | birim çember · radyan · derece |
| Amplitude · Mittellinie · Phasenverschiebung | genlik · orta doğru (denge doğrusu) · faz kayması |
| Regression · Ausgleichsgerade · Bestimmtheitsmaß | regresyon · regresyon doğrusu · belirlilik katsayısı $R^2$ |
| Messreihe · Messwert | ölçüm dizisi · ölçüm değeri |
| Inter- / Extrapolation | ara değer kestirimi / dış değer kestirimi |
| Umkehrfunktion · umkehrbar | ters fonksiyon $f^{-1}$ · tersi alınabilir (bire bir) |
| Wurzelfunktion | karekök fonksiyonu |
| Logarithmus · Exponentialgleichung | logaritma · üstel denklem |
| Grundfunktion · Parameter | temel fonksiyon · parametre |
| strecken · stauchen · spiegeln · verschieben | uzatmak (genişletmek) · daraltmak · yansıtmak · ötelemek |
| lineares Gleichungssystem (LGS) | doğrusal denklem sistemi |
| Matrix · Koeffizientenmatrix · erweiterte | matris · katsayılar matrisi · genişletilmiş katsayılar matrisi |
| Zeile · Spalte | satır · sütun |
| Gauß-Verfahren · Stufenform (Dreiecksform) | Gauss eleme yöntemi · basamak biçimi (üçgen biçim) |
| Einheitsmatrix · Nullmatrix | birim matris $I$ · sıfır matrisi |
| Matrizenmultiplikation · transponieren | matris çarpımı · devriğini almak |
| Wahrscheinlichkeit | olasılık |
| (mehrstufiger) Zufallsversuch | (çok aşamalı) deney / rastgele deney |
| Ergebnis · Ergebnismenge · Ereignis · Gegenereignis | çıktı · örnek uzay · olay · tümleyen olay $A'$ |
| Baumdiagramm · Pfad · Pfadregeln (Produkt-, Summenregel) | ağaç diyagramı · dal · dal kuralları (çarpma kuralı, toplama kuralı) |
| mit / ohne Zurücklegen | geri koyarak / geri koymadan |
| Urne · ziehen | torba · çekmek |
| Vierfeldertafel | dört gözlü tablo |
| bedingte Wahrscheinlichkeit · (stochastisch) unabhängig | koşullu olasılık · bağımsız |
| relative / absolute Häufigkeit | göreli sıklık / mutlak sıklık |
| Gesetz der großen Zahlen | büyük sayılar yasası |
| Simulation · Zufallszahl | simülasyon · rastgele sayı |
| Würfel · Augenzahl · Münze | zar · zarın üst yüzündeki sayı · madeni para (yazı / tura) |
| Bisektionsverfahren · Intervallhalbierung | ikiye bölme yöntemi |
| numerisch · Näherung | sayısal · yaklaşık değer |
| Rechteck · Trapez · Streifen | dikdörtgen · yamuk · şerit |
| Monte-Carlo-Methode | Monte Carlo yöntemi |
| Tabellenkalkulation | elektronik tablo |
| Ober- / Untersumme | üst toplam / alt toplam |

## 5 People

German first names become Turkish ones: Elif, Mehmet, Ayşe, Can, Zeynep, Emre, Deniz, Ahmet, Selin, Burak, Ece, Kerem,
Mert, Defne, Yusuf, Nehir (keep the gender). Historical persons (Gauß, Galilei, Fibonacci, Benford, Hilbert, Anscombe,
Diophantos) stay. German places with real data stay (Dresden, Sachsen).

## 6 Decided on the way (tr-1)

| What | Turkish edition |
|---|---|
| intersection point $S$, $S_1$, $S_2$ (Schnittpunkt) | $K$, $K_1$, $K_2$ (kesişim noktası), also in the widget `geraden` |
| perimeter $u$ · surface area $O$ · lateral area $M$ | $\text{Ç}$ (çevre) · $A$ (yüzey alanı) · $A_y$ (yanal alan), also in the widget `koerper` |
| triangle area $\tfrac12 g h$ | $\tfrac12 a\,h_a$ |
| time of the vertex $t_S$ (wurf) | $t_T$ |
| empty set | $\text{Ç} = \varnothing$ |
| thousands | a dot also in maths ($48.000$); four-digit numbers in formulas stay plain |
| GeoGebra commands | English names (`Solve`, `NSolve`, `Root`, `FitLine`, `FitPoly`, `FitExp`, `Sequence`, `If`): they work in every language version |
| spreadsheet functions | Turkish Excel with `;`: `RASTGELEARADA`, `EĞERSAY`, `EĞER` |
| raw materials R1–R3 · drinks c, s, w | H1–H3 (hammadde) · k, m, s (kola, meyve suyu, su) |
| elective chapter letter W | S (seçmeli) |
| widget months | Oca, Şub, Mar, Nis, May, Haz, Tem, Ağu, Eyl, Eki, Kas, Ara |
| German school name in capitals | BERUFLICHES GYMNASIUM (German capitals, not the Turkish İ) |

## mathe12-tr (BGY 12, block tr-2)

Terms BGY 12 (`mathe12-tr`, block tr-2, 08.11.2026) added; the widgets use the same words.

| German | Turkish |
|---|---|
| bedingte Wahrscheinlichkeit $P_B(A)$ | koşullu olasılık $P(A \,\|\, B)$ (plain bar), also in the widgets (rule in `js/buch-tr/stochastik.js`) |
| Multiplikationssatz · stochastisch unabhängig · unvereinbar | çarpma kuralı · bağımsız · ayrık |
| Bus / verspätet $B$/$V$ · Brille / liest $B$/$L$ · fehlerhaft $F$ · Informatik / Theater $I$/$T$ | otobüs / geç kaldı $O$/$G$ · gözlük / okur $Z$/$K$ · kusurlu $K$ · bilişim / tiyatro $B$/$T$ |
| Zufallsgröße · Wahrscheinlichkeitsverteilung · Stabdiagramm | rastgele değişken · olasılık dağılımı · çubuk grafik |
| Erwartungswert · Varianz · Standardabweichung | beklenen değer $E(X) = \mu$ · varyans $V(X)$ · standart sapma $\sigma$ |
| Einsatz · Auszahlung · Gewinn · faires Spiel · Glücksrad | oyun bedeli · ödeme · kazanç · adil oyun · çarkıfelek |
| Bernoulli-Experiment / -Kette · Treffer / Niete | Bernoulli deneyi / dizisi · başarı / başarısızlık (tree letters B / B') |
| Binomialkoeffizient · Fakultät · binomialverteilt · kumuliert | binom katsayısı · faktöriyel · binom dağılımlı · birikimli |
| Grenzwert · Verhalten im Unendlichen · waagerechte / senkrechte Asymptote | limit · sonsuzdaki davranış · yatay / düşey asimptot |
| Polstelle (mit / ohne Vorzeichenwechsel) · Lücke · stetig · stetige Ergänzung | kutup noktası (işaret değişimli / değişimsiz) · delik · sürekli · sürekli genişletme |
| ganzrationale / gebrochenrationale Funktion · Zähler- / Nennergrad | polinom / rasyonel fonksiyon · payın / paydanın derecesi |
| mittlere / lokale Änderungsrate · Differenzenquotient · Momentangeschwindigkeit | ortalama / anlık değişim hızı · fark oranı · anlık hız |
| Sekante · Tangente · Normale · Berührpunkt · Wendetangente | kesen · teğet · normal (doğrusu) · değme noktası · büküm teğeti |
| Ableitung $f'$ (gelesen „f Strich“) · differenzierbar · Knick | türev $f'$ (“f üssü”) · türevlenebilir · kırık noktası |
| Potenz- / Faktor- / Summen- / Produkt- / Kettenregel | kuvvet / sabitle çarpım / toplam / çarpım / zincir kuralı |
| Stammfunktion | ilkel fonksiyon (integral tasks of the analysis module) |
| streng monoton steigend / fallend · Monotoniesatz · Vorzeichentabelle | kesin artan / azalan · monotonluk teoremi · işaret tablosu |
| notwendige / hinreichende Bedingung · lokal / global · Randwerte | gerek / yeter koşul · yerel / mutlak · uç değerler |
| Hochpunkt $H$ · Tiefpunkt $T$ · Wendepunkt $W$ · Sattelpunkt $S$ | yerel maksimum noktası $T$ (tepe) · yerel minimum noktası $D$ (dip) · büküm noktası $B$ · eyer noktası (no letter); canvas letters by one rule H/T/W → T/D/B in `js/buch-tr/analysis.js` |
| Linkskurve (linksgekrümmt) · Rechtskurve | yukarı bükey (sola kıvrılır) · aşağı bükey (sağa kıvrılır) |
| achsensymmetrisch · punktsymmetrisch | $y$ eksenine göre simetrik (çift fonksiyon) · orijine göre simetrik (tek fonksiyon) |
| Steckbriefaufgabe · Ansatz · Probe | koşullardan fonksiyon problemi · başlangıç · sağlama (as in tr-1) |
| Extremwertproblem · Zielfunktion · Nebenbedingung · Randextremum | optimizasyon problemi · amaç fonksiyonu · kısıt · uçta ekstremum |
| Oberfläche der Dose $O$ | $A$ (tr-1), also in the widget `optimieren` |
| Ortsvektor · Verbindungsvektor („Spitze minus Fuß“) · Gegenvektor · Nullvektor | konum vektörü · birleştiren vektör (“bitiş eksi başlangıç”) · ters vektör · sıfır vektörü |
| Betrag · Einheitsvektor · Linearkombination · kollinear | uzunluk (norm) · birim vektör · doğrusal bileşim · doğrusal (paralel) |
| Mittelpunkt $M$ · Schwerpunkt $S$ | orta nokta $M$ · ağırlık merkezi $G$ |
| Quader · Raumdiagonale · Kante | dikdörtgenler prizması · cisim köşegeni · ayrıt |
| Skalarprodukt $\vec a \circ \vec b$ · orthogonal · spitz / stumpf | iç çarpım (skaler çarpım) $\vec a \cdot \vec b$ (rule ` \circ ` → ` \cdot ` in `js/buch-tr/vektoren.js`) · dik · dar / geniş |
| Parallelogramm · Rechteck · Raute · Quadrat · Trapez · Viereck | paralelkenar · dikdörtgen · eşkenar dörtgen · kare · yamuk · dörtgen |
| First · Traufe · Sparren | mahya $M_1$, $M_2$ · saçak $S$ · mertek |
| Grundkurs / Leistungskurs | Grundkurs (temel düzey ders) / Leistungskurs (ileri düzey ders), explained once on the start page |

## mathe13-tr (BGY 13, block tr-3)

Terms BGY 13 (`mathe13-tr`, block tr-3, 13.12.2026) added; the widgets use the same words.

| German | Turkish |
|---|---|
| Stammfunktion · unbestimmtes / bestimmtes Integral · integrieren | ilkel fonksiyon · belirsiz / belirli integral · integral almak |
| Potenz- / Faktor- / Summenregel (Integration) · Anfangsbedingung · Nachweis durch Ableiten | kuvvet / sabitle çarpım / toplam kuralı · başlangıç koşulu · türev alarak doğrulama |
| Hauptsatz der Differenzial- und Integralrechnung | diferansiyel ve integral hesabın temel teoremi (short: temel teorem) |
| Bestand · rekonstruierter Bestand · Änderungsrate · Zuflussrate · Gesamtänderung | miktar · değişim hızından elde edilen miktar · değişim hızı · giriş hızı · toplam değişim |
| Intervalladditivität · Linearität · Flächenfunktion | aralıklara göre toplanabilirlik · doğrusallık · alan fonksiyonu |
| Schnittstelle (the $x$ of an intersection) · Differenzfunktion · Betrag | kesişim yeri · fark fonksiyonu · mutlak değer |
| Rechteck- / Trapezmethode · Stützstellen · Streifen · Mittelwert einer Funktion | dikdörtgen / yamuk yöntemi · bölüntü noktaları · şerit · ortalama değer $\bar f$ |
| Linkskurve / Rechtskurve (numerics) | yukarı bükey / aşağı bükey (as tr-2) |
| Grundgesamtheit · Stichprobe · Umfang · repräsentativ · Verzerrung | evren · örneklem · örneklem büyüklüğü · temsili · yanlılık |
| Schätz- / Testproblem · Stichprobenmittel · Stichprobenvarianz $s^2$ | tahmin / test problemi · örneklem ortalaması $\bar x$ · örneklem varyansı $s^2$ |
| Signifikanztest · Null- / Gegenhypothese · Signifikanzniveau · Testgröße | anlamlılık testi · sıfır / alternatif hipotez · anlamlılık düzeyi · test istatistiği |
| Ablehnungsbereich $\overline{A}$ · kritischer Wert · Entscheidungsregel · signifikant | ret bölgesi **$R$** (also in the widget `signifikanztest`, rule in stochastik.js) · kritik değer · karar kuralı · anlamlı |
| links- / rechts- / zweiseitig · Fehler 1. / 2. Art | sol / sağ / çift yönlü · I. / II. tip hata |
| Parametergleichung / -form · Stütz- / Richtungs- / Spannvektor · Stützpunkt | parametrik denklem / biçim · dayanak / doğrultu / germe vektörü · dayanak noktası |
| Punktprobe · Normalenvektor · Vektorprodukt (Kreuzprodukt) | nokta testi · normal vektör · vektörel çarpım |
| Koordinatengleichung (Koordinatenform) · Achsenabschnittsform · Spurdreieck | koordinat denklemi · eksen kesim biçimi · iz üçgeni |
| Spurpunkt $S_{xy}$, $S_x$ · Schnittpunkt $S$ (3D) | iz noktası **$K_{xy}$**, **$K_x$** · kesişim noktası **$K$** (tr-1: intersection S → K), also the 3D canvas labels (rules in vektoren.js) |
| identisch · (echt) parallel · schneidend · windschief | çakışık · paralel · kesişen · aykırı |
| Schnittwinkel · Grundfläche $G$ · Mantel $M$ · Oberfläche $O$ · Spitze $S$ · Pyramidenstumpf | kesişme açısı · taban alanı $G$ · yanal alan $A_y$ · yüzey alanı $A$ (tr-1) · tepe köşesi **$K$** · kesik piramit |
| Funktionenschar · Ortskurve · Lotfußpunkt | fonksiyon ailesi · yer eğrisi · dikme ayağı |
| Kosten $K$ · Erlös $E$ · Gewinn $G$ · Fixkosten · Grenzkosten · Stückkosten $k$ | maliyet $K$ · gelir $E$ · kâr $G$ (the widget letters `gewinn` stay) · sabit maliyet · marjinal maliyet · birim maliyet $k$ |
| Gewinnschwelle · Gewinngrenze · Gewinnmaximum · Betriebsoptimum · Preisuntergrenze | başabaş noktası · kâr sınırı · maksimum kâr · işletme optimumu · alt fiyat sınırı |
| Wahlpflicht 1 (chapters W.1–W.3) | seçmeli alan 1 (S.1–S.3, as tr-1) |
| Fit fürs Abitur · Gebiet · Checkliste · Abituraufgabe | Abitur'a hazır · alan · kontrol listesi · Abitur problemi |
| Leibniz, Barrow, Archimedes, Kepler, Fisher, Descartes, Lambert, Cournot | stay; Archimedes = Arşimet, Moskauer Papyrus = Moskova Papirüsü |

## mathe12lk-tr (BGY 12 Leistungskurs, block tr-4)

Terms BGY 12 LK (`mathe12lk-tr`, block tr-4, 13.12.2026) added; about 80 % of the German lines are the same as in BGY 12
and kept the published wording of `mathe12-tr`. The widgets use the same words.

| German | Turkish |
|---|---|
| Verteilungsfunktion $F(x) = P(X \le x)$ · Wahrscheinlichkeitsfunktion · Treppenfunktion | dağılım fonksiyonu · olasılık fonksiyonu · basamak fonksiyonu (merdiven) |
| „höchstens“, „mehr als“, „zwischen“ | “en çok”, “daha fazla”, “arasında” |
| Satz von der totalen Wahrscheinlichkeit · Satz von Bayes · Zerlegung · paarweise unvereinbar | toplam olasılık teoremi · Bayes teoremi · (örnek uzayın) parçalanışı · ikişer ikişer ayrık |
| natürliche Häufigkeiten · Befund | doğal sıklıklar · bulgu |
| Zulieferer $Z_i$ · defekt $D$ · Urne $U_1$, $U_2$ | tedarikçi $T_i$ · kusurlu $K$ · torba $T_1$, $T_2$ |
| $P_+(K)$ (krank bei positivem Befund) | $P(H \,\|\, T^+)$ |
| Schülerin $S$ · singt im Chor $C$ | kız öğrenci $K$ · koroda şarkı söyler $S$ |
| Galtonbrett · Nagelreihe · Fach · Kugel | Galton tahtası · çivi sırası · göz · bilye; $X \sim B(n;\,p)$ keeps its semicolon (decimal comma in $p$) |
| Stetigkeit · Unstetigkeitsstelle · Sprungstelle · hebbare Unstetigkeit | süreklilik · süreksizlik noktası · sıçrama noktası · kaldırılabilir süreksizlik |
| abschnittsweise definierte Funktion · Nahtstelle / Übergangsstelle · Zwischenwertsatz | parçalı fonksiyon · birleşme noktası · ara değer teoremi |
| lineare Approximation · Ausschnitt (linapprox) · Differenzierbarkeit | doğrusal yaklaşım · pencere · türevlenebilirlik |
| Produktregel · Kettenregel · äußere / innere Funktion (Ableitung) · Verkettung | çarpım kuralı · zincir kuralı · dış / iç fonksiyon (türev) · bileşke (fonksiyon) |
| lineare Verkettung · Quotientenregel · Ausklammern · Satz vom Nullprodukt | doğrusal bileşke · bölüm kuralı · ortak paranteze almak · sıfır çarpım kuralı |
| Zuwachs · Streifen · Ecke (produktregel) | artış · şerit · köşe |
| globales Extremum · Rand · Fallunterscheidung | mutlak ekstremum · uç · durum ayrımı |
| Methode der kleinsten Quadrate · Bestimmtheitsmaß | en küçük kareler yöntemi · belirlilik katsayısı $R^2$ (the German pages write $r^2$, the widget $R^2$) |
| Rettungsschwimmerin · Lot · Brechungsgesetz | cankurtaran · normal · kırılma yasası (Snell yasası) |
| Umfang $U(x)$ · Tragfähigkeit $T(b)$ | $\text{Ç}(x)$ (tr-1) · $T(b)$; where $T$ is already a function the domain is written in words (“tanım kümesi $[0, 50]$”) |
| Schwerpunkt der Pyramide $S$ · Schwerpunkt der Grundfläche $G$ | ağırlık merkezi $G$ · taban yüzünün ağırlık merkezi $G_t$ |
| Tiefpunkt $T(1 \mid -4)$ | yerel minimum noktası $D(1, -4)$ (as in tr-2) |
| Gauß (in the text) | Gauss, as in mathe11-tr and mathe12-tr |
| Points in the page text | always $(2, 5)$, $(1{,}5;\ 2)$, also in 3D $(1, 0, 2)$: the lines taken over from mathe12-tr still had `\mid` (they show a bar there); in this book they were turned into commas by the rule of `js/buch-tr.js` |

## mathe13lk-tr (BGY 13 Leistungskurs, block tr-5)

Terms BGY 13 LK (`mathe13lk-tr`, block tr-5, 13.12.2026) added; the lines equal to `mathe13`, `mathe12lk`, `mathe12`, `mathe11`
and `mathefos11` kept the published Turkish (line by line from the parallel `<main>` parts). The widgets use the same words.
tr-5 owns the tr0 lines of `bgy13lk`, `gy11lk-vek` and `gy12lk`.

| German | Turkish |
|---|---|
| Wahlpflicht 1 / 2 (chapters W1.1–W2.3) | seçmeli alan 1 / 2 (S1.1–S1.3, S2.1–S2.3) |
| Rotationskörper · Kreisscheibe · Kegel / Kugel / Fass · Kegelstumpf | dönel cisim · disk · koni / küre / fıçı · kesik koni |
| Integralfunktion $I_a$ · Ober- / Untersumme $O_n$ / $U_n$ · orientierter Flächeninhalt | integral fonksiyonu · üst / alt toplam · yönlü alan |
| stetige Zufallsgröße · Dichte(funktion) · Glockenkurve · standardisieren · Stetigkeitskorrektur | sürekli rastgele değişken · yoğunluk (fonksiyonu) · çan eğrisi · standartlaştırmak · süreklilik düzeltmesi |
| $X \sim N(\mu;\ \sigma^2)$ · $\varphi_{\mu;\sigma}$ | $N(\mu, \sigma^2)$, $N(500, 4^2)$ · $\varphi_{\mu,\sigma}$ (comma; $B(n;\ p)$ keeps its semicolon), also in the widget `normalverteilung` (rule in `gy12lk.js`) |
| $\sigma$-Regeln · Laplace-Bedingung · Satz von de Moivre-Laplace | $\sigma$ kuralları · Laplace koşulu · De Moivre-Laplace teoremi |
| Ablehnungsbereich $K = \{10;\ \ldots;\ 50\}$ | ret bölgesi $R = \{10, \ldots, 50\}$ (as tr-3) |
| Hessesche Normalform (HNF) · Lotfußpunkt · Lotgerade · Spiegelpunkt | Hesse normal biçimi (HNB) · dikme ayağı · dikme doğrusu · yansıma noktası |
| Schnittgerade · Spurgerade · Achsenabschnittsform | arakesit doğrusu · iz doğrusu · eksen kesim biçimi |
| Pyramidenspitze $S$ | tepe köşesi $K$ (tr-3) |
| Matrix vom Typ $(m, n)$ · verkettet · Falksches Schema · invertierbar / singulär | $(m, n)$ tipinde matris · uyumlu · Falk şeması · tersinir / tekil |
| Einheitsmatrix $E$ · $(A \mid E) \to (E \mid A^{-1})$ | birim matris $I$ · $(A \,\|\, I) \to (I \,\|\, A^{-1})$ (plain bar, `\mid` would become a comma); widgets `matrixinverse`, `leontief`, `uebergang` write $I$ too (rules in `bgy13lk.js`) |
| Zeilen I und II tauschen · Pivotelement | I ve II. satırların yerini değiştir · pivot eleman (rules in `bgy13lk.js`) |
| Gozintograph · Bedarfsmatrix · Gesamtbedarfsmatrix · Produktionsplan | Gozinto grafı · ihtiyaç matrisi · toplam ihtiyaç matrisi · üretim planı |
| Rohstoff $R$ · Zwischenprodukt $Z$ · Endprodukt $E$ · $M_{RZ}$, $M_{ZE}$, $M_{RE}$ | hammadde $H$ · ara ürün $A$ · son ürün $S$ · $M_{HA}$, $M_{AS}$, $M_{HS}$ (tr-1: R1–R3 → H1–H3); widget `verflechtung` node names H1, A1, S1 (rule in `gy11lk.js`) |
| variable Stückkosten $\vec k_v$ · Deckungsbeitrag $\vec d$ · $K_{\text{fix}}$ · ME | değişken birim maliyet $\vec k_d$ · katkı payı $\vec d$ · $K_{\text{sabit}}$ · birim |
| Technologiematrix · Endnachfrage · Leontief-Inverse · Input-Output-Tabelle | teknoloji matrisi · nihai talep · Leontief tersi · girdi-çıktı tablosu |
| Sektoren Landwirtschaft / Industrie / Dienstleistung L, I, D | tarım / sanayi / hizmet **T, S, H** (table letters by rules in `bgy13lk.js`) |
| Übergangsmatrix · Übergangsgraph · stochastisch · Grenzmatrix $G$ · Fixvektor | geçiş matrisi · geçiş grafı · stokastik · limit matris $G$ · sabit vektör |
| Eier / Larven / Käfer · Anbieter A · Stadtwerke $S$ / Konkurrenz $K$ | yumurta / larva / böcek · Firma A · belediye şirketi $B$ / rakip $R$ |
| biquadratisch · Substitution / Rücksubstitution · Funktionenschar · Ortskurve · Lösungsvielfalt | bikuadratik · değişken değiştirme / geri dönüş · fonksiyon ailesi · yer eğrisi · çözüm sayısı |
| Diskriminante of $z^2 + pz + q$ in the widget `biquadratisch` | $\tfrac{\Delta}{4} = \tfrac{p^2}{4} - q$; solution sets $\{-2, -1, 1, 2\}$ (rule in `bgy13lk.js`) |
| Drehmatrix $D_\varphi$ · Cournotscher Punkt | dönme matrisi · Cournot noktası $C(15;\ 47{,}5)$ |
| Bäckerei: Brötchen / Brezel · Müsli: Haferflocken, Nüsse, Trockenfrüchte, Classic, Frucht-Müsli | fırın: poğaça / simit · müsli: yulaf ezmesi, fındık, kuru meyve, Klasik, Meyveli müsli |
| Tabellenkalkulation: MITTELWERT, VAR.S, STABW.S, NORM.VERT(…; WAHR), NORM.INV | Turkish Excel: ORTALAMA, VAR.S, STDSAPMA.S, NORM.DAĞ(…; DOĞRU), NORM.TERS |
| people | Lea / Max / Lena → Ece / Mert / Selin |

## mathefos11-tr (FOS 11, block tr-6)

Terms FOS 11 (`mathefos11-tr`, block tr-6, 13.12.2026) added; the widgets use the same words. "Fachoberschule" and
"Fachhochschulreife" stay German and are explained once on the start page (11th and 12th grade, internship in grade 11,
admission to a Fachhochschule, compared with the lise diploma). tr-6 owns the tr0 lines of `finanz` and `zahlen`.

| German | Turkish |
|---|---|
| Grundmenge $G$ (equations) | evrensel küme $E$ ($G$ is the range) |
| Bruchgleichung · Hauptnenner · Scheinlösung | kesirli denklem · ortak payda · yabancı kök |
| Halbgerade · Zahlenstrahl · Rand gefüllt / leer | ışın · sayı doğrusu · uç nokta dolu / boş |
| $\mathbb{N}^*$ | $\mathbb{N}^+$ (sayma sayıları); $\mathbb{R}$ = gerçek sayılar |
| Mehrwertsteuer · netto / brutto | KDV · KDV'siz / KDV'li fiyat |
| GTR | grafik hesap makinesi (chip "GRAFİK HESAP MAKİNESİ") |
| Anstieg $m$ · Achsenabschnitt $n$ · Steigungswinkel · Punkt-Steigungs-Form | eğim $m$ · $y$ eksenini kestiği nokta $n$ · eğim açısı · nokta-eğim biçimi |
| Fixkosten · variable Kosten · direkte Proportionalität | sabit maliyet · değişken maliyet · doğru orantı |
| Lage zweier Geraden: parallel · identisch · schneidend · orthogonal | paralel · çakışık · kesişen · dik (widget `lage`; the intersection point $K$) |
| Gleichsetzungs- · Einsetzungs- · Additionsverfahren | eşitleme · yerine koyma · yok etme yöntemi; $\text{Ç} = \{(2, 5)\}$ |
| Linearfaktorform · Funktionenschar · Fallunterscheidung · Ortskurve | doğrusal çarpanlar biçimi · fonksiyon ailesi · durum ayrımı · geometrik yer |
| Nullproduktsatz | sıfır çarpım kuralı |
| ganzrationale Funktion · Grad · Leitkoeffizient · Absolutglied | polinom fonksiyon · derece · baş katsayı · sabit terim |
| Vielfachheit · einfach / doppelt / dreifach | katlılık · tek katlı / çift katlı / üç katlı (widget `ganzrational`) |
| Substitution · Verhalten im Unendlichen · Kettenlinie | değişken değiştirme · sonsuzdaki davranış · zincir eğrisi (katener) |
| Ereignismenge · sicheres / unmögliches Ereignis · Pasch | olaylar kümesi · kesin / imkânsız olay · çift (iki zar aynı), Doppelsechs = düşeş |
| Additionssatz · Regeln von de Morgan · Mengendiagramm | toplama kuralı · De Morgan kuralları · Venn şeması; $\overline{A \cup B}$ → $(A \cup B)'$ (rule in `stochastik.js`) |
| Glücksrad Rot / Gelb / Blau · Bauteil in Ordnung / defekt | kırmızı K / sarı S / mavi M · sağlam $s$ / kusurlu $k$ |
| natürliche Häufigkeiten · Aussortieren · Prüfgerät | doğal sıklıklar · ayıklamak · kontrol cihazı |
| Zählprinzip · Fakultät · Permutation (mit Wiederholung) | saymanın temel ilkesi · faktöriyel · (tekrarlı) permütasyon |
| Variation · Kombination · mit / ohne Wiederholung | sıralı seçim · kombinasyon · tekrarlı / tekrarsız; $\binom{n}{k}$ "$n$'nin $k$'lı kombinasyonu" |
| Urnenmodell · mit / ohne Reihenfolge | torba modeli · sıralı / sırasız (widget `urne`, tuples (1, 2), sets {1, 2}) |
| Bernoulli-Kette · Treffer / Niete | Bernoulli dizisi · başarı / başarısızlık |
| Lotto „6 aus 49“ · Superzahl | Almanya'daki “49'dan 6” lotosu · süper sayı |
| Zinseszins · einfache Verzinsung · Aufzinsungsfaktor $q$ · Barwert | bileşik faiz · basit faiz · faiz çarpanı $q$ · bugünkü değer |
| Zinssatz $p$ · Laufzeit $n$ · Faustregel 72 · effektiver Jahreszins | faiz oranı $p$ · vade $n$ · 72 kuralı · yıllık efektif faiz oranı |
| Sparplan · Ratentilgung · Annuitätentilgung · Annuität $A$ | birikim planı · eşit anaparalı ödeme · eşit taksitli (annüite) ödeme · annüite $A$ |
| Tilgung $T$ · Rate · Restschuld · Tilgungsplan · Kredit $S_0$ | anapara ödemesi $T$ · taksit · kalan borç · geri ödeme planı · kredi $S_0$ |
| Skonto · Ratenkauf · Dispozins · Girokonto | peşin ödeme indirimi · taksitli alım · kredili mevduat faizi · vadesiz hesap |
| thousands in the finance formulas `5\,000` | `5.000` (tr0 rule in `finanz.js`) |
| imaginäre Einheit · Real- / Imaginärteil · Betrag · konjugiert | sanal birim $\mathrm{i}$ · gerçek / sanal kısım · mutlak değer · eşlenik $\overline{z}$ (keeps its bar) |
| Gaußsche Zahlenebene | karmaşık düzlem |
| Schaltalgebra · Konjunktion · Disjunktion · Negation | anahtarlama cebiri · ve bağlacı $\wedge$ · veya bağlacı $\vee$ · değilleme $a'$ (rule `\overline{a}` → `a'` in `zahlen.js`) |
| Reihen- / Parallelschaltung · Wechselschaltung · Öffner | seri / paralel bağlama · vavien devresi · açıcı kontak |
| Wahrheitstafel · Halbaddierer · Übertrag | doğruluk tablosu · yarım toplayıcı · elde |
| chapter letters: Wahlbereich W · Ausblicke E | S (seçmeli alan, as tr-1) · İ (İleri bakışlar) |
| people and variables | Familie Lehmann / Krause → Yılmaz / Kaya; cinema $e$ (erişkin) / $k$ (çocuk); hotel rooms and hens / rabbits $x$ / $y$; pheasants / rabbits $s$ / $t$ |

## mathefos12-tr (FOS 12, block tr-7)

Terms FOS 12 (`mathefos12-tr`, block tr-7, 13.12.2026) added; the widgets use the same words. "Fachoberschule" and
"Fachhochschulreife" (short FHR, the written FHR exam at the end of grade 12) stay German and are explained once on the start
page with the wording of `mathefos11-tr`. The German chapters share no text with mathe12/mathe13 (only the page frame), so
every chapter is a new translation in the terms of tr-2, tr-3, tr-4 and tr-6.

| German | Turkish |
|---|---|
| chapter letters: Prüfung P · Wahlbereich W | **F** (FHR sınavı; "Sınav" would clash with S) · **S** (seçmeli alan, as tr-1); the tips section of the exam chapter toc-k **İ** (ipuçları) |
| Klausur 1–3 (chips, lab names) | yazılı 1–3 |
| Punkt-Richtungs-Form · Zwei-Punkte-Form · Drei-Punkte-Form | nokta-doğrultu biçimi · iki nokta biçimi · üç nokta biçimi |
| Spurpunkt $S_{xy}$, $S_x$ · Durchstoßpunkt $S$ · Spurdreieck | iz noktası $K_{xy}$, $K_x$ · kesişim (delme) noktası $K$ · iz üçgeni (as tr-3) |
| Lotgerade · Lotfußpunkt $F$ · Spiegelpunkt $P'$ · Abstand Punkt–Ebene | dikme doğrusu · dikme ayağı $F$ · yansıma noktası $P'$ · noktanın düzleme uzaklığı (widget `lot3d`) |
| Spitze der Pyramide $S$ · Mantelfläche | tepe köşesi $K$ · yanal alan (as tr-3) |
| Skalarprodukt $\vec a \circ \vec b$ | $\vec a \cdot \vec b$ in the pages (the rule of vektoren.js turns the widget's `\circ`); the German note "we write ∘ like the widgets" became a note on $\vec a \cdot \vec b$ against $r \cdot \vec a$ |
| Differenzialquotient · Differenzenquotient · h-Methode | diferansiyel bölüm / türev (fark oranının limiti) · fark oranı · h yöntemi |
| Zahlenfolge · konvergent · divergent · Nullfolge · Toleranz | sayı dizisi · yakınsak · ıraksak · sıfıra giden dizi · tolerans |
| Kurvendiskussion · Krümmung · linksgekrümmt / rechtsgekrümmt | fonksiyon incelemesi · bükeylik · yukarı bükey (sola kıvrılır) / aşağı bükey (sağa kıvrılır) |
| Hochpunkt $H$ · Tiefpunkt $T$ · Wendepunkt $W$ · Sattelpunkt | $T$ · $D$ · $B$ · eyer noktası (as tr-2); the domain is then written in words ("tanım kümesi $\mathbb{R}$") where $T$ would clash |
| Scheitel $S$ (parabola family) | tepe noktası $T$ (tr-1) |
| Funktionenschar · Ortskurve · Steckbrief(aufgabe) | fonksiyon ailesi · yer eğrisi (as tr-3) · koşullardan fonksiyon (problemi), koşullar listesi |
| Hauptbedingung · Nebenbedingung · Zielfunktion | ana koşul · kısıt · amaç fonksiyonu (tr-2) |
| Diskriminante in a family ($\tfrac{a^2}{4} - 4$, p-q) | $\Delta = a^2 - 16$ (Turkish $\Delta = b^2 - 4ac$, same zero conditions) |
| Ober- / Untersumme · orientierter Flächeninhalt | üst / alt toplam · yönlü alan |
| gebrochenrationale Funktion · Polstelle · (hebbare) Lücke · Loch | rasyonel fonksiyon · kutup noktası · delik (kaldırılabilir süreksizlik) · delik (widget `bruchfunktion`) |
| Zählergrad · Nennergrad · Leitkoeffizient · schiefe Asymptote | payın derecesi · paydanın derecesi · baş katsayı · eğik asimptot |
| Produktregel · Quotientenregel | çarpım kuralı · bölüm kuralı (tr-4) |
| Wertebereich $W$ | görüntü kümesi $G$ (tr-1); in the widget `bruchfunktion` the domain $D$ becomes $T$ (rule in analysis.js) |
| Eulersche Zahl · natürlicher Logarithmus · Exponentenvergleich | Euler sayısı · doğal logaritma · üsleri karşılaştırma |
| begrenztes Wachstum · Verdopplungszeit · Halbwertszeit | sınırlı büyüme · ikiye katlanma süresi · yarı ömür |
| Verzinsung jährlich … minütlich (widget `efunktion`) | faiz işletme: yıllık, altı aylık / altı ayda bir, üç aylık / üç ayda bir, aylık, haftalık, günlük, saatlik, dakikalık |
| Gewinnschwelle · Gewinngrenze · Gewinnmaximum · Grenzkosten | başabaş noktası · kâr sınırı · maksimum kâr · marjinal maliyet (tr-3); the letters $K$, $E$, $G$ stay |
| abschnittsweise · Übergangsstelle · knickfrei | parçalı · birleşme noktası (tr-4) · kırıksız |
| Bestimmtheitsmaß · interpolieren / extrapolieren | belirlilik katsayısı $R^2$ · ara / dış değer kestirimi (tr-1) |
| Zentralprojektion · Fluchtpunkt · Horizont · Bildebene | merkezi izdüşüm · kaçış noktası · ufuk · resim düzlemi (widget `zentralprojektion`) |
| GeoGebra CAS commands | English names as tr-1: `Derivative`, `Integral`, `Solve`, `Factor`, `Numeric`, `If`, `FitPoly`, `FitExp` |
| WG, Handytarif, Achill, Archimedes | paylaşılan ev, cep telefonu tarifesi, Aşil, Arşimet (tr-3) |

## mathegy12-tr (GY 12, block tr-8)

Terms GY 12 (`mathegy12-tr`, block tr-8, 13.12.2026) added; the widgets use the same words. "Gymnasium", "Grundkurs",
"Leistungskurs" and "Abitur" stay German and are explained once on the start page (Saxony: grades 5 to 12, Abitur after
grade 12, compared with the lise diploma and YKS). tr-8 owns the tr0 lines of `gy12` (none were needed). No German chapter
equals a published Turkish one (the twins are mathegy12lk and mathe13lk, not translated yet), so the wording is new but
keeps the terms of tr-2, tr-3 and tr-6.

| German | Turkish |
|---|---|
| Untersumme $U_n$ · Obersumme $O_n$ | alt toplam $A_n$ · üst toplam $\text{Ü}_n$ (also in the widget `summen`, phrases in `gy12.js`) |
| Rechteckverfahren links / rechts / Mitte · Trapezverfahren | dikdörtgen yöntemi sol / sağ / orta nokta · yamuk yöntemi; the sums keep the letters $L_n$, $R_n$, $M_n$, $T_n$ |
| Stützstellen · Schrittweite · Keplersche Fassregel | bölüntü noktaları (as tr-3) · adım genişliği · Kepler'in fıçı kuralı |
| Tabellenkalkulation `EXP`, `SUMME` | Turkish Excel `ÜS`, `TOPLA` (as tr-1: `RASTGELEARADA`, `EĞER`) |
| Integralfunktion $I_a$ · Integrand · Integrationsgrenze · orientierter Flächeninhalt | integral fonksiyonu $I_a$ · integrand · integral sınırı · yönlü alan |
| Wahlbereich 5 (chapter letter W) | seçmeli alan 5 (letter S, as tr-1) |
| Ablehnungsbereich $K$ · linke / rechte Grenze $k_l$, $k_r$ | ret bölgesi $R$ (tr-3) · $k_1$, $k_2$; sets $\{10, \ldots, 50\}$ |
| Stichprobenumfang · Sollwert · Prüferin · Hochrechnung | örneklem büyüklüğü · hedef değer · denetçi · bütüne yayma |
| Skalarprodukt $\vec a \circ \vec b$ | iç çarpım $\vec a \cdot \vec b$ (rule of tr-2); lb7-1 says once that German books write $\circ$ |
| Lotgerade · Lotfußpunkt $F$ · Abstandsformel · Hessesche Normalform | dikme doğrusu · dikme ayağı $F$ (the widget `lot3d` draws F) · uzaklık formülü · Hesse normal biçimi |
| Spiegelpunkt $P'$ · Spiegelebene · Einfallswinkel / Ausfallswinkel | yansıma noktası $P'$ · yansıma düzlemi · gelme / yansıma açısı |
| Spitze $S$ einer Pyramide · Seitenfläche $BCS$ · Innenwinkel an der Kante | tepe köşesi $K$ (tr-3) · $BCK$ yan yüzü · ayrıttaki iç açı |
| Steigungswinkel · Neigung · Satteldach · First | eğim açısı · eğim · beşik çatı · mahya |
| Abstandsfunktion · extremale Entfernung | uzaklık fonksiyonu · ekstremal uzaklık |
| Geradenschar · Büschel · Parallelenschar · Hüllkurve · Berührpunkt | doğru ailesi · doğru demeti · paralel doğrular ailesi · zarf eğrisi · değme noktası |
| Scheitel (Parabel) · Normalparabel | tepe noktası · temel parabol (tr-1) |
| Klausur 12/I · Kurshalbjahr 12/II | 12/I yazılı sınavı · 12/II yarıyılı |
| Königselle · Handbreit · Seked | kraliyet arşını · avuç · seked |
| Ziegenproblem · Moderator | keçi problemi · sunucu |
| Lea, Max | Elif, Mert |

## mathegy11-tr (GY 11, block tr-9)

Terms GY 11 (`mathegy11-tr`, block tr-9, 13.12.2026) added; no German chapter equals a chapter of an earlier Turkish book, the
terms of mathe12-tr, mathe12lk-tr and mathe13-tr were reused. "Gymnasium", "Grundkurs", "Leistungskurs", "Abitur" stay German and
are explained once on the start page (school that leads straight to the Abitur, compared with lise diploma + YKS).

| German | Turkish |
|---|---|
| Funktionen nach Maß (chapter 1.5) | Ismarlama fonksiyonlar |
| Differenzenquotient · Differentialquotient · h-Methode | fark oranı · diferansiyel oran (fark oranının limiti) · h yöntemi |
| Ableitungstrainer · Kurvenwerkstatt | türev antrenörü · eğri atölyesi |
| Typ $(m,n)$ einer Matrix · verkettet | $m \times n$ boyutu ($2 \times 3$) · uyumlu; also in the widget `matrixprodukt` (rules in `gy11.js`) |
| Zeilenumformung $Z_1 - 2Z_2$ · Drehmatrix $D(\varphi)$ | satır işlemi $S_1 - 2S_2$ · döndürme matrisi $D(\varphi)$ |
| erweiterte Matrix $(A \mid \vec b)$, row $(0\;0\;0 \mid c)$ | $(A \,\|\, \vec b)$, $(0\;0\;0 \,\|\, c)$ with a plain bar (a `\mid` in round brackets becomes a comma) |
| Erwachsene / Kinder $E$/$K$ · Rohstoffe $R_i$ · Zwischenprodukte $Z_i$ | erişkin / çocuk $e$/$k$ (as tr-6) · hammadde $H_i$ (tr-1) · ara ürün $A_i$ |
| Polstelle · (hebbare) Lücke · schiefe Asymptote | kutup noktası · (kaldırılabilir) delik · eğik asimptot; widget `bruchfunktion` in my block of `analysis.js`, $D$ → $T$ there |
| Bisektion · Newton-Verfahren · Startwert · Iteration · Zyklus | ikiye bölme yöntemi · Newton yöntemi · başlangıç değeri · yineleme · döngü |
| Abstand $\overline{AB}$ | uzunluk / uzaklık $\|AB\|$ |
| Schwerpunkt $S$ · Teilungspunkt $T$ · Spitze $S$ | ağırlık merkezi $G$ (tr-2) · bölme noktası $T$ · tepe köşesi $K$ (tr-3) |
| kollinear · komplanar · linear (un)abhängig | doğrusal (paralel) · düzlemsel · doğrusal bağımlı (bağımsız) |
| Stütz- / Richtungs- / Spannvektor · Punktprobe · Spurpunkt $S_{xy}$ · Spurdreieck | dayanak / doğrultu / germe vektörü · nokta testi · iz noktası $K_{xy}$ · iz üçgeni (tr-3) |
| Durchstoßpunkt $S$ · Koordinatenform · parameterfreie Form · Achsenabschnittsform | kesişim noktası $K$ · koordinat denklemi · parametresiz biçim · eksen kesim biçimi |
| Kugel (urn) | top (as the widget `baum` writes), bilye only for the Galton board (tr-4) |
| Münze Kopf · Pfad TTNN (Treffer / Niete) · Sechserpasch | tura · $BBB'B'$ · düşeş (tr-6) |
| Halbkreisflugregel · Flugfläche · Fuß | yarım daire kuralı · uçuş seviyesi · feet |
| Ray Casting · Klausur 11/I | ışın gönderme (ray casting) · yazılı sınav 11/I |

## mathegy6-tr (GY 6, block tr-10)

The first lower-secondary Turkish book (13.12.2026); tr-10 owns the tr0 lines of `gy6` and `geometrie`. "Gymnasium" stays
German and is explained once on the start page (grades 5 to 12, ends with the Abitur; grade 6 compares with the 6th grade
of the ortaokul, the upper grades with the Anadolu lisesi). **Ortaokul notation for the later lower-secondary books**
(MEB 5th to 8th grade), also in the widgets:

| What | German book | Turkish edition (ortaokul) |
|---|---|---|
| multiplication | `\cdot` | `\cdot` (MEB writes the dot from grade 6 on; × only in primary school) – unchanged |
| division | `3 : 4`, `\tfrac34 : \tfrac12` | **`3 \div 4`**, `\tfrac34 \div \tfrac12` (MEB writes ÷); tr0 rule in `gy6.js` turns " : " between a digit or brace and a digit, `\tfrac` or a single letter into `\div` in the widget output; the rule-of-three arrows "↓ : 3" → "↓ ÷ 3" (tr-10 rule) |
| ratio / quotient column | $y : x$ | $y \div x$ (bölüm); a ratio of angles stays $1 : 2 : 3$, a map scale 1 : 1000 |
| fractions, mixed numbers | $\tfrac34$, $2\tfrac13$ | the same (kesir, tam sayılı kesir); "gleichnamig" = paydaları eşit, Hauptnenner = ortak payda (EKOK) |
| decimal numbers | Dezimalzahl $0{,}375$ | **ondalık gösterim** $0{,}375$ (MEB); periodic $0{,}\overline{3}$ = devirli ondalık gösterim, Periode = devreden |
| percent | $30\,\%$ | $\%30$ (section 1) |
| natural numbers / gebrochene Zahlen | $\mathbb{N} = \{0, 1, 2, \ldots\}$, $\mathbb{Q}^+$ | doğal sayılar $\mathbb{N}$ (with 0, as in Turkey; from 1 = sayma sayıları) · **kesirli sayılar** $\mathbb{Q}^+$ (with 0, said once) |
| sets | Menge, Element, Teilmenge, Mengendiagramm | küme, eleman, alt küme ($\subset$), Venn şeması |
| perimeter · area | $u$ · $A$ | **$\text{Ç}$** (çevre) · $A$ (alan), as tr-1 |
| base and height of a triangle / parallelogram | $g$, $h$ | $g$ (taban), $h$ (yükseklik) stay: the `flaeche6` picture draws them; $h_a$, $h_c$ unchanged |
| prism | $G$, $M$, $O$, $u$ | taban alanı $G$ · yanal alan $A_y$ · yüzey alanı $A$ · tabanın çevresi $\text{Ç}$; also in `prisma6` (phrases, and the net label M → A_y) |
| segment · length | $\overline{AB}$, $\overline{AB} = 3$ cm | $[AB]$ (doğru parçası) · $\|AB\| = 3$ cm |
| angle measure in a proof | $\angle BAC$ | $\widehat{BAC}$; the interior angles stay $\alpha$, $\beta$, $\gamma$ |
| congruence cases | sss, sws, wsw, SsW, www | **KKK, KAK, AKA, KKA** (K kenar, A açı; KKA = two sides and the angle opposite the larger one), AAA; eş, $\cong$ (also in `konstruktion6`) |
| special points of a triangle | $U$, $I$, $H$, $S$ | çevrel çemberin merkezi **$O$**, iç teğet çemberin merkezi $I$, diklik merkezi $H$, ağırlık merkezi **$G$** (also in `linien6`); Euler doğrusu |
| ggT · kgV | ggT$(24, 36)$, kgV | **EBOB**$(24, 36)$, **EKOK** (also in `primfaktor6`) |
| Pick's theorem | $A = I + \tfrac{R}{2} - 1$ | $A = I + \tfrac{S}{2} - 1$ (iç / sınır noktaları) |
| calculator mark | TR | HM (hesap makinesi), said on the start page |
| chapter letter Wahlbereich | W | S (seçmeli alan, as tr-1) |

| German | Turkish |
|---|---|
| Zuordnung · Pfeildarstellung · mehrdeutig / eindeutig / eineindeutig | eşleme · ok şeması · çok değerli / tek değerli / bire bir |
| Wortform · Wertetabelle · Diagramm · Gleichung | sözel gösterim · değer tablosu · grafik · denklem |
| absolute / relative Häufigkeit · Zufallsversuch · Strichliste · Reißzwecke | mutlak / göreli sıklık · rastgele deney · çetele · raptiye |
| Kopf / Zahl (coin) · Würfel (die) · Glücksrad | tura / yazı · zar · çarkıfelek (the die and "Zahl" of `zufall6` are rules) |
| direkt / indirekt proportional · Quotienten- / Produktgleichheit · Proportionalitätsfaktor | doğru / ters orantılı · bölümlerin / çarpımların eşitliği · orantı sabiti |
| Dreisatz · auf eins zurückrechnen | üçlü kural · bire indirgemek |
| Vorrangregeln · Punkt- / Strichrechnung · Kommutativ- / Assoziativ- / Distributivgesetz | işlem önceliği · çarpma ve bölme / toplama ve çıkarma · değişme / birleşme / dağılma özelliği |
| Umkehraufgabe · Probe · Ungleichung · Lösungsplan · Planfigur | ters işlem · sağlama · eşitsizlik · çözüm planı · taslak şekil |
| Kehrwert · Überschlag · Kürzen über Kreuz | çarpmaya göre ters · tahmin · çapraz sadeleştirme |
| Definition · Satz · Voraussetzung · Behauptung · Wenn-dann-Form · direkter Beweis | tanım · teorem · hipotez · hüküm · “eğer … ise …” biçimi · doğrudan ispat |
| Innenwinkelsatz · Wechselwinkel · Nebenwinkel · gestreckter Winkel · Außenwinkel | iç açılar teoremi · iç ters açılar · komşu bütünler açılar · doğru açı · dış açı |
| Basiswinkelsatz · Schenkel · Basis · Seiten-Winkel-Beziehung · Dreiecksungleichung | taban açıları teoremi · yan kenarlar · taban · kenar-açı bağıntısı · üçgen eşitsizliği |
| Mittelsenkrechte · Winkelhalbierende · Höhe · Seitenhalbierende · Umkreis · Inkreis | kenar orta dikme · açıortay · yükseklik · kenarortay · çevrel çember · iç teğet çember |
| Drachenviereck · Raute · Haus der Vierecke · Rückführprinzip | deltoid · eşkenar dörtgen · dörtgenler evi · bilinene indirgeme ilkesi |
| Prisma · Quader · Würfel · Grund- / Deckfläche · Mantel · Kante · Ecke · Fläche | prizma · dikdörtgenler prizması · küp · taban / tavan · yanal yüzey · ayrıt · köşe · yüz |
| Schrägbild · Kavalierperspektive · Körpernetz · Oberflächeninhalt · Volumen | eğik görünüm · kavalye perspektifi · açınım · yüzey alanı · hacim |
| Anteil · Kreisdiagramm · Flächen- / Volumenanteil | pay · daire grafiği · alan / hacim payı |
| Primzahl · zusammengesetzt · Sieb des Eratosthenes · Faktorbaum · Quersumme | asal sayı · bileşik sayı · Eratosthenes kalburu · çarpan ağacı · rakamları toplamı |
| Primzahlzwillinge · vollkommene / befreundete Zahlen · euklidischer Algorithmus | ikiz asallar · mükemmel / dost sayılar · Öklid algoritması |
| people | Lea, Lena → Ece, Elif · Max, Tom → Mert, Can · Ina → Defne · Ana, Ben → Ayşe, Burak (also in the widgets) |
| Euklid · Pythagoreer | Öklid · Pisagorcular (Eratosthenes, Euler, Pick, Stevin, Playfair, Kerrich stay) |

## mathegy7-tr (GY 7, block tr-11)

Terms GY 7 (`mathegy7-tr`, block tr-11, 15.12.2026) added; the widgets use the same words. Ortaokul notation of section
mathegy6-tr; grade 7 compares with the 7th grade of the ortaokul. tr-11 owns the tr0 lines of `gy7` and `daten` (mathe7,
mathe8, mathe9, mathegy9, pruefung load them too). **Notation rules in `gy7.js` tr0** (they reach every page that loads gy7):
÷ between numbers and behind the bar of an equation (`\big|\; :4` → `\big|\; \div 4`, also the waage of gleichungen.js on
the same page), `\angle APB` → `\widehat{APB}`, the cube "Würfel" only as a rule tied to its markup (the die stays "Zar"),
the pyramid apex S → **K** in the pictures of schraegbild7, the density ϱ → **d** and the rectangle perimeter u → Ç in
umstellen7, and M, O, u, h_s → A_y, A, Ç, h_y in the data-calc output of schraegbild7.

| What | German book | Turkish edition |
|---|---|---|
| circumcentre · circumradius · incircle radius | $U$ · $r$ · $\varrho$ | **$O$ · $R$ · $r$** (as Turkish schools write them), also in `dreieckkreise7` |
| intersection points of a secant | $S_1$, $S_2$, chord $\overline{S_1S_2}$ | $K_1$, $K_2$ (tr-1), chord $[K_1K_2]$, also in `kreisgerade7` |
| angle at a point | $\angle ACB$ | $\widehat{ACB}$ (tr0 rule) |
| pyramid apex | $S$, $S'$, $S''$ | **$K$**, $K'$, $K''$ (tepe köşesi, tr-3), also in the pictures of `schraegbild7` |
| lateral face height | $h_s$ | **$h_y$** (yan yüz yüksekliği; $A_y$ yanal alan) |
| density · mass | $\varrho$, $m = \varrho \cdot V$ | **$d$** (özkütle), $m = d \cdot V$, also in `umstellen7`, `schraegbild7` |
| percent: Grundwert $G$ · Prozentwert $W$ · Prozentsatz $p\,\%$ | $W = p\,\% \cdot G$ | **ana değer $A$ · yüzde değeri $Y$ · yüzde oranı $\%p$**: $Y = \%p \cdot A$, also in `prozent7` |
| Euler | $e - k + f = 2$ | **$K - A + Y = 2$** (köşe, ayrıt, yüz), also in `faltnetz7` |
| map scale · speed | 1 : 100 · $v = \tfrac{s}{t}$ | 1 : 100 (stays) · $v = \tfrac{s}{t}$ (s yol, t zaman; $x$ is the unknown in this book) |
| DGS · TR | dynamische Geometriesoftware · Taschenrechner | **DGY** (dinamik geometri yazılımı) · HM (start page) |
| Mehrwertsteuer | 19 % / 7 % | KDV, KDV'siz / KDV'li fiyat (the German rates stay, Turkey's %20 said once) |

| German | Turkish |
|---|---|
| Passante · Tangente · Sekante · Berührungspunkt · Sehne · Lot(fußpunkt) | dışta kalan doğru · teğet · kesen · değme noktası · kiriş · dikme (ayağı) |
| Umkreis · Inkreis · Mittelsenkrechte · Winkelhalbierende | çevrel çember · iç teğet çember · kenar orta dikme · açıortay |
| Satz des Thales · Thaleskreis · Umkehrung · genau dann, wenn | Thales teoremi · Thales çemberi · karşıt · ancak ve ancak |
| Peripheriewinkel · Zentriwinkel · Sehnenviereck · Gegenwinkel | çevre açı · merkez açı · kirişler dörtgeni · karşılıklı açılar |
| Allaussage · Existenzaussage · Gegenbeispiel · Fallunterscheidung | evrensel önerme · varlık önermesi · karşı örnek · durumları ayırmak |
| Konstruktionsplan · -beschreibung · Lösbarkeit · WSW | çizim planı · çizim açıklaması · çözülebilirlik · AKA (sözlük mathegy6-tr) |
| Vorwärts- / Rückwärtsarbeiten · Bestimmungs- / Beweisaufgabe | ileriye / geriye doğru çalışmak · bulma / ispat problemi |
| Gegenzahl · Betrag · Vorzeichen · Rechenzeichen | toplama işlemine göre ters (ters sayı) · mutlak değer · işaret · işlem işareti |
| natürliche / ganze / gebrochene / rationale Zahlen · Schnitt- / Vereinigungsmenge · leere Menge | doğal / tam / kesirli / rasyonel sayılar · kesişim / birleşim kümesi · boş küme |
| Vorzeichenregeln · Potenz · Basis · Exponent · Quadratwurzel · irrational | işaret kuralları · üslü ifade · taban · üs · karekök · irrasyonel |
| Äquivalenzumformung · Lösungsmenge · Variable · Formel umstellen nach $b$ · Textaufgabe | denk dönüşüm · çözüm kümesi Ç · değişken (bilinmeyen) · formülde $b$'yi yalnız bırakmak · sözel problem |
| Rabatt · Skonto · Faktor · Prozentpunkte · Tabellenkalkulation | indirim · peşin ödeme indirimi · çarpan · yüzde puan · elektronik tablo |
| "Steigerung um 20 %" / "auf 120 %" | "%20 artış" / "%120'sine çıkış" (prozent7 writes the possessive and dative suffix from the number) |
| Säulen- / Linien- / Kreis- / Balkendiagramm | sütun / çizgi / daire / yatay sütun grafiği |
| Netz · Schrägbild · Zweitafelbild · Aufriss / Grundriss | açınım · eğik görünüm · iki görünüm çizimi · önden / üstten görünüm |
| Rissachse $x_{12}$ · Ordnungslinie · wahre Länge / Größe | izdüşüm ekseni $x_{12}$ · bağlantı çizgisi · gerçek uzunluk / büyüklük |
| Seiten- / Grund- / Deckkante · Seitenfläche · Raumdiagonale · Pyramidenstumpf | yanal / taban / tavan ayrıtı · yan yüz · cisim köşegeni · kesik piramit |
| Satteldach · First · Traufe · Giebel · Keil | beşik çatı · mahya · saçak · kalkan · kama |
| Polyeder · regulär · ohne Einbuchtungen · platonische Körper · Eulerscher Polyedersatz | çok yüzlü · düzgün · girintisi olmayan · Platon cisimleri · Euler'in çok yüzlü teoremi |
| Tetraeder · Hexaeder · Oktaeder · Dodekaeder · Ikosaeder | tetrahedron · küp (heksahedron) · oktahedron · dodekahedron · ikosahedron |
| Fichtenholz · Glas · Stahl | ladin ağacı · cam · çelik |
| people | Lena → Elif · Tim → Kerem · Tom, Lea → Can, Ece · Lina → Zeynep · Mia → Selin · Anna, Ben, Cem, Dana → Ayşe, Burak, Cem, Defne (also in `diagramm7`) |
| places, persons | Euklid → Öklid · Pappos → Pappus · al-Chwarizmi → el-Harezmi · Herodot → Herodotos · Statistisches Landesamt → TÜİK (lb4); Milet, Monge, Playfair, Cajori stay |

## mathegy8-tr (GY 8, block tr-12)

Set by Akbulut (tr-12, 15.12.2026). Ortaokul notation of section mathegy6-tr (`\cdot`, `\div`, Ç, A, [AB] and |AB|, (2, 5)),
grade 8 compared with the 8th grade of the ortaokul (LGS year) on the start page; "CAS" stays and is explained once (bilgisayar
cebir sistemi, as the GY 11/12 books). **tr0 owner of gy8 and spiele** (mathe6 … mathe10, mathegy10, pruefung load them): the
gy8 tr0 rules are tied to the markup of the gy8 widgets, so a ratio or a map scale (1 : 1000) of another widget keeps its colon:
÷ in termbaum8 (node, term buttons, aria label; `\div` in the TeX of its sentences) and rueckwaerts8 (`rw8-op`), `\big|\; :4` →
`\div 4` behind the equation bar (waage, ungleichung; the same rule as gy7.js), sets of whole numbers with commas
`\{1, 2, 3\}` (a decimal comma keeps the semicolon), the centre of streckung8 **O** (German Z) and its table lengths `|OA|`,
`|A'B'|`. The spiele tr0 lines translate the helpers outside the widgets: the random variables on two dice (Augensumme, Differenz,
Maximum, Anzahl Sechsen and their sentences) and the three games of spielstreuung (yazı tura bahsi, çarkıfelek, piyango bileti).

| What | German book | Turkish edition |
|---|---|---|
| Term · Teilterm · Rechenbaum · Knoten | Term, Rechenbaum | **cebirsel ifade** (kısaca ifade) · alt ifade · işlem ağacı · düğüm (also termbaum8) |
| Summe, Differenz, Produkt, Quotient, Potenz; Summand, Minuend/Subtrahend, Faktor, Dividend/Divisor, Basis/Exponent | | toplam, fark, çarpım, bölüm, üslü ifade; toplanan, eksilen / çıkan, çarpan, bölünen / bölen, taban / üs ("bir toplamdır: en son toplama yapılır") |
| Platzhalter, Unbekannte, Veränderliche · Name, Wert, Bedeutung | | yer tutucu, bilinmeyen, değişen büyüklük · ad, değer, anlam |
| zusammenfassen · gleichartige Glieder · ausmultiplizieren · ausklammern · äquivalent | | benzer terimleri toplamak · benzer terimler · çarpımı açmak · ortak paranteze almak · denk (eşdeğer) |
| binomische Formeln · Binom | 1., 2., 3. binomische Formel | **özdeşlikler**: 1. özdeşlik (iki terimin toplamının karesi), 2. (farkının karesi), 3. (iki kare farkı) · iki terimli (binom); also binomformeln8 |
| lineare Gleichung · Ungleichung · Zahlenstrahl (offener Kreis, voller Punkt) | $L = \{3\}$ | birinci dereceden denklem · eşitsizlik · sayı doğrusu (içi boş daire, içi dolu nokta) · $\text{Ç} = \{3\}$ |
| Zufallsversuch · Ergebnis · Ergebnismenge Ω · sicheres / unmögliches Ereignis | | rastgele deney · çıktı · örnek uzay Ω · kesin / imkânsız olay |
| Vereinigung, Durchschnitt, Differenz, Gegenereignis | $\overline{A}$ | birleşim, kesişim, fark, tümleyen olay $A'$ |
| Laplace-Versuch · Laplace-Regel · günstige / mögliche Ergebnisse | | Laplace deneyi (eş olasılıklı deney) · Laplace kuralı · istenen / olası çıktılar |
| Glücksrad: Feld, gleich groß / verschieden groß | | çarkıfelek: dilim, eşit / farklı büyüklükte (gluecksrad8) |
| coin W/Z · colours r/g/b · Skat: Herz, Bube | $\{W; Z\}$, $\{rb; rg\}$ | tura / yazı $\{T, Y\}$ · kırmızı k, sarı s, mavi m, yeşil y · 32 kartlık skat destesi: kupa, vale |
| Urnenmodell · Pfadregeln (Produkt-, Summenregel) · Produktregel beim Zählen | | torba modeli · dal kuralları (çarpma, toplama kuralı) · çarpma yoluyla sayma; $4!$ “4 faktöriyel” |
| Zufallszahl / -ziffer · strukturgleich · Monte-Carlo-Methode · Pseudozufall | | rastgele sayı / rakam · aynı yapıda · Monte Carlo yöntemi · sözde rastgelelik |
| Ziegenproblem · Moderator · Sammelalbum, Tüte, Bild | | keçi problemi (as mathegy11-tr) · sunucu · çıkartma albümü, paket, çıkartma (sammel8) |
| Senkrechten-Test · Zuordnungsvorschrift · Hoch- / Tiefpunkt | $H(-1 \mid 2)$, $T(1 \mid -2)$ | dikey doğru testi · eşleme kuralı · yerel maksimum noktası **$T$** / yerel minimum noktası **$D$** (tr-2 letters) |
| Anstieg · y-Achsenabschnitt · Differenzenquotient · Steigungsdreieck | $y = mx + n$ | eğim $m$ · $y$ eksenini kestiği yer $n$ · fark oranı · eğim üçgeni |
| Regressionsgerade · Methode der kleinsten Quadrate | `=STEIGUNG`, `=ACHSENABSCHNITT` | regresyon doğrusu · en küçük kareler yöntemi · Turkish Excel `=EĞİM`, `=KESMENOKTASI` |
| Einsetzungs-, Gleichsetzungs-, Additionsverfahren | $L = \{(2 \mid 3)\}$ | yerine koyma, eşitleme, yok etme yöntemi (tr-6) · $\text{Ç} = \{(2, 3)\}$ (also lgs8) |
| zentrische Streckung · Streckzentrum Z · Streckfaktor k | $\overline{ZP'} = \lvert k\rvert \cdot \overline{ZP}$ | **homoteti** · homoteti merkezi **$O$** · homoteti oranı $k$ · $\lvert OP'\rvert = \lvert k\rvert \cdot \lvert OP\rvert$ (also streckung8); GeoGebra `Dilate` |
| Vergrößerung, Verkleinerung · winkel-, geraden-, parallelentreu | | büyütme, küçültme · açıları korur, doğruları doğrulara dönüştürür, paralelliği korur |
| Strahlensätze | | temel orantı teoremi (said once: Turkish books call it Tales teoremi; mathegy7-tr's Thales teoremi is the circle) |
| Ähnlichkeit · Hauptähnlichkeitssatz · kongruent · Stufenwinkel | | benzerlik · **AA benzerlik teoremi** · eş · yöndeş açılar |
| Hilfsfigur · Försterdreieck · Daumensprung · Storchschnabel | | yardımcı şekil · ormancı üçgeni · başparmak sıçraması · pantograf (Almanca Storchschnabel) |
| Vorwärts- / Rückwärtsarbeiten · Lösungsplan · Teilziel | | ileriye / geriye doğru çalışmak · çözüm planı · ara hedef; Pólya *How to Solve It* = “Nasıl Çözmeli?” |
| DGS · CAS | | DGY (as mathegy7-tr) · CAS |
| variables of the word problems | e, j (Kino) · f, h (Fasan, Hase) · r, w (Kerzen) · b, f (Boot, Fluss) | e (erişkin), g (genç) · s (sülün), t (tavşan) · k, b (kırmızı, beyaz) · t (tekne), a (akıntı); Hühner/Kaninchen x, y |
| people | Mia, Lena, Tom, Tim, Max, Jonas, Lisa, Ben | Selin (also wegzeit8), Elif, Can, Kerem, Mert, Emre, Nehir, Burak |
| places, persons | Deutscher Wetterdienst · Lotto 6 aus 49 | Meteoroloji Genel Müdürlüğü · Almanya'daki “49'dan 6” lotosu; Gauß → Gauss in the text (the source keeps Gauß), Plutarch → Plutarkhos, Diogenes Laertios |
| lab names | TRANSFORMATIONEN (here, not KONGRUENZ) · BINOMISCHES LABOR · STATISTIK-LABOR | DÖNÜŞÜMLER · BİNOM LABORATUVARI · REGRESYON DOĞRUSU (as the other books) |

## mathegy9-tr (GY 9, block tr-13)

Set by Arıkan (tr-13, 15.12.2026). Grade 9 compared with the 9th grade of the Anadolu lisesi on the start page; school notation of section 1
and mathegy6-tr ($\text{Ç}$, $A$, $[AB]$, $|AB|$, (2, 5), `\div` for a division, thousands with a dot also in maths: $3.300.000$). "CAS" stays
(explained once as bilgisayar cebir sistemi, as mathegy11-tr); rounds "TUR 2 · CAS İLE" / "HESAP MAKİNESİYLE". The widgets use the same words
(blocks tr-13 in `funktionen.js`, `geometrie.js`, `daten.js`; rules tied to the markup of `spitzkoerper`, `histogramm`, `mittelwerte`, `goldenerschnitt`).

| What | German book | Turkish edition |
|---|---|---|
| quadratic functions | Normalform $x^2 + px + q$, Scheitelpunktform $a(x - d)^2 + e$, $S(d \mid e)$, shifts $f(x - d) + e$ | **genel biçim** $ax^2 + bx + c$ (with $a = 1$: $x^2 + bx + c$), tepe noktası biçimi $a(x - r)^2 + k$, $T(r, k)$, shifts $f(x - r) + k$; the widget `parameter` keeps its $c$; placeholders `d =` / `e =` / `q =` → `r =` / `k =` / `c =` |
| quadratic equations | p-q formula, $D = (\tfrac p2)^2 - q$ | **$\Delta = b^2 - 4ac$**, $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$; lb1-4 rewritten with $a, b, c$ (all answers unchanged): Örnek 3 with $\Delta = 36$, $\Delta = 16 - 4c$, $\Delta = 36 - 4c$, $\Delta = t^2 - 36$ |
| Vieta | $x_1 + x_2 = -p$, $x_1 x_2 = q$ | Vieta formülleri $x_1 + x_2 = -\tfrac{b}{a}$, $x_1 x_2 = \tfrac{c}{a}$; for $a = 1$: $-b$, $c$; $x^2 = r$ → $x^2 = m$ ($r$ is the vertex) |
| radicals | Wurzelgleichung, Scheinlösung, $L = \{\,\}$ | köklü denklem, **yabancı kök**, $\text{Ç} = \{\,\}$; $\sqrt[3]{\,}$ küpkök, $\sqrt[n]{\,}$ $n$. dereceden kök; Potenzgesetze = üs kuralları, Permanenzprinzip = kalıcılık ilkesi |
| power functions | Potenzfunktion, Hyperbel, Polstelle mit / ohne VZW, Hochpunkt / Tiefpunkt | kuvvet fonksiyonu, hiperbol, işaret değişimli / değişimsiz kutup noktası, yerel maksimum / minimum noktası; Parabel $n$-ter Ordnung = $n$. dereceden parabol; reelle Zahlen = gerçek sayılar |
| extreme values | Extremwertaufgabe, Zielgröße, Nebenbedingung, Einnahmen $E(x)$ | ekstremum problemi (en büyük ve en küçük değer problemleri), hedef büyüklük, kısıt (as analysis.js), gelir $G(x)$ |
| circle | Umfang $u = \pi d$, Durchmesser $d$, Kreisring $r_a$, $r_i$ | çemberin uzunluğu $\text{Ç} = 2\pi r$; the diameter in words (**çap**), because $d$ is the density (özkütle, mathegy7-tr); daire halkası $\pi(R^2 - r^2)$; Kreisbogen $b$ = çember yayı $b$, Kreisausschnitt = daire dilimi, Mittelpunktswinkel = merkez açı |
| solids | Mantel $M$, Oberfläche $O$, $\varrho$, Seitenhöhe $h_s$, Seitenkante $s$, Mantellinie $s$ | $A_y$, $A$, $d$, **$h_y$** (also in the picture of `spitzkoerper`: h with a subscript y), yan ayrıt $s$, ana doğru $s$ (as `koerper`); Kreiskegel = dik dairesel koni, Kreiszylinder = dik dairesel silindir; $V_Z$, $V_K$ → $V_S$, $V_K$ |
| Pythagoras | Satzgruppe des Pythagoras, Höhensatz $h^2 = pq$, Kathetensatz $a^2 = cp$ | **Pisagor teoremi ve Öklid bağıntıları**: yükseklik bağıntısı, dik kenar bağıntısı (the German name said once); $p$, $q$, right angle at $C$ stay as the widget draws them; Hypotenusenabschnitte = hipotenüsün parçaları |
| proof | Umkehrung, indirekter Beweis, „genau dann, wenn“, SSS | karşıt teorem, dolaylı ispat (olmayana ergi), ancak ve ancak, KKK; pythagoreische Tripel = Pisagor üçlüleri |
| trigonometry | Gegenkathete, Ankathete, GAG-HHA, Höhen- / Tiefenwinkel, Steigung in % | karşı / komşu dik kenar (picture labels "Karşı a", "Komşu b"), a Turkish memory aid instead of GAG-HHA, yükselme / alçalma açısı, yüzde eğim; DEG / RAD stay |
| statistics | Modalwert, Median, Mittelwerte, Spannweite $R$, Ausreißer, Nominal- / Ordinal- / metrische Skala, Klasse | tepe değer (mod), ortanca (medyan), merkezi eğilim ölçüleri, açıklık $R$, aykırı değer, sınıflama / sıralama / sayısal ölçek, **grup** (grup genişliği); intervals $[150, 160)$, $[3{,}0;\ 3{,}5)$; German school grades stay (1 best, 6 worst, said once) |
| spreadsheet | MITTELWERT, VAR.P, STABW.N, STABW.S, MAX, MIN | Turkish Excel `ORTALAMA`, `VAR.P`, `STDSAPMA.P`, `STDSAPMA.S`, `MAK`, `MİN`; `=B2*1,03` keeps the comma; the variance divides by $n$ as in the German book (STDSAPMA.S and the $n - 1$ of Turkish textbooks named once) |
| golden ratio | goldener Schnitt, goldene Zahl, Drittel-Regel, äußere Teilung, DIN A4 | altın oran, altın sayı $\Phi$, altın dikdörtgen / üçgen / sarmal, üçte bir kuralı, dıştan bölme, A4 |
| people, places | Lisa, Anna, Bea · Lazarett bei Konstantinopel · Mietspiegel, Statistisches Landesamt | Elif, Ayşe, Defne · Üsküdar'daki Selimiye Kışlası hastanesi · belediye kira verileri, TÜİK; Euklid → Öklid, al-Chwarizmi → el-Harezmi (al-ǧabr → cebir), Archimedes → Arşimet, Cheops → Keops |

## mathe5-tr (OS 5, block tr-14)

Set by Piri (tr-14, 15.12.2026). The first Oberschule book in Turkish; ortaokul notation and the terms of mathegy6-tr and
mathegy5-tr (Y O B basamak tablosu, Ç, A, [AB], (2, 5), ÷ / `\div`, refleks açı, L / mL, the Egyptian and Roman signs,
Adam Ries). "Oberschule", "Hauptschulabschluss", "Realschulabschluss" stay German, explained once on the start page
(grades 5–10 in Saxony; grade 5 = 5th grade of the ortaokul). **tr0 owner of os5 and os6.** `js/buch-tr/os5.js` is
wrapped in a function for the helper `ek()` (the Turkish case ending after a number, from its last spoken word: 7'den
13'e, 1000'e, 6'yı, 10'un; a decimal ends like its digits after the comma). os5 tr0 also writes `\div` and the thousands
dot (`4\,700\,000` → 4.700.000) in the TeX of its widgets, because gy6 is not loaded on these pages. os6 tr0: the names
of the tangram pieces (büyük / orta / küçük üçgen, Kare, Paralelkenar). Big numbers typed into self-checks: without dots
(the start page says so; "12.000" would be read as 12 by `Buch.parseAnswer`), placeholders "ör. 1 200 000".

| What | German book | Turkish edition |
|---|---|---|
| written arithmetic | schriftlich, halbschriftlich, im Kopf | alt alta, ara adımlarla, zihinden |
| names | Summand, Summe, Minuend, Subtrahend, Differenz, Faktor, Produkt, Teilprodukt | toplanan, toplam, eksilen, çıkan, fark, çarpan, çarpım, kısmi çarpım |
| carry, check | Übertrag, gemerkt, Überschlag, Probe, Umkehraufgabe | elde, elde, tahmin, sağlama, ters işlem |
| subtracting | Ergänzen, Entbündeln | tamamlama (button: gy5's "Tamamla"), onluk bozma ("Onluk boz"); Turkish schools teach onluk bozma, said once |
| steps of schriftlichos5 | „Schreibe 4 und übertrage 1 …“, „Von 7 bis 13 sind 6“ | “4 yazılır, 1 elde olarak sonraki sütuna geçer”, “7'den 13'e kadar 6 var”, “3 < 7, bu yüzden boz: 1 onluk → 10 birlik” |
| German layouts | 952 : 7 = 136, factors side by side, partial products from the left digit | kept, with ÷ (“÷ 7 = 136”) and one sentence each in lb1-2 that this is the German layout |
| order of operations | Term, Vorrangregeln, Punkt vor Strich, Klammer zuerst | ifade (işlem ifadesi), işlem önceliği, “Çarpma ve bölme önce” (gy6), “Önce parantez” |
| laws | Vertauschungs-, Verbindungs-, Verteilungsgesetz | değişme, birleşme, dağılma özelliği |
| powers | Zehnerpotenz, Grundzahl, Hochzahl, „zehn hoch sechs“, abgetrennte Zehnerpotenz | 10'un kuvveti, taban, üs, “10 üssü 6”, 10'un kuvveti ayrılarak (Sıfırları ayır) |
| squares | Quadratzahl, Quadratwurzel, Plättchen | kare sayı, karekök, (kare) taş |
| equations | Variable, Lösung, systematisches Probieren, Ungleichung | değişken, çözüm, sistemli deneme, eşitsizlik |
| divisibility | Teiler, Vielfaches, Quersumme, Primzahlzwillinge | bölen, kat, rakamları toplamı, ikiz asallar; widget “2'ye bölünür / bölünmez” |
| fractions | Bruchteil, Stammbruch, echt / unecht, ein Halbes | kesir kadarı (24'ün $\tfrac23$'si 16'dır), birim kesir, basit / bileşik, yarım; suffixes follow the reading ($\tfrac25$'si, $\tfrac14$'i, $\tfrac56$'te); units sekizde bir / sekizde birler in halbesos5 |
| decimals | Zehnerbruch, Dezimalzahl, auf Zehntel runden | ondalık kesir, ondalık gösterim, en yakın onda birliğe yuvarlamak; table head Bin Y O B , o y b |
| percent | Hunderterfeld, 25 % | yüzlük tablo, %25 (the German 25 % named once) |
| grades | Noten 1–6 | kept (data-ans), “Almanya'da notlar 1 ile 6 arasındadır; 1 en iyi nottur” once |
| oblique view | Verzerrungswinkel α = 45°, Verkürzungsverhältnis q = 0,5 | eğiklik açısı, kısaltma oranı |
| cube | Würfelnetz, Kantenmodell, Spielwürfel, Bauplan | küp açınımı, ayrıt modeli, oyun zarı, yapı planı (wuerfelbauos6: Merdiven, Kule, Duvar, Kendin yap; önden, sağdan) |
| surface | Oberfläche $O$ | yüzey alanı $A$ (also in the page formulas $A = 6 \cdot a \cdot a$) |
| moves | Spiegelachse, Verschiebungspfeil, deckungsgleich, Bandornament | simetri ekseni, öteleme oku, eş, şerit süsleme |
| symmetric words | OTTO, ANNA, UHU, MAMA; BOB, KOCH, DECK | OTO, ANNE, ATA, MAMA; vertical OTO, ATA, MUM, horizontal KOD, DEDE, BEBEK |
| counting | Kerbholz, Strichliste, Fünferbündel | çetele çubuğu, çetele tablosu, beşli demet |
| Babylonian | Keil, Winkelhaken, Sechzigersystem | dikey çivi, köşeli çivi, altmışlık sistem |
| Adam Ries | Rechentisch, Rechenpfennig, Linie, Zwischenraum | hesap masası, (hesap) pulu, çizgi, aralık (as linien5); „Das macht nach Adam Ries …“ kept and explained |
| Geodreieck | Geodreieck | gönye (açıölçerli üçgen gönye); the Exkursion keeps the brand name |
| people | Lina, Lea, Lena, Mia, Ida, Lisa, Lia; Tim, Ben, Paul, Tom, Max, Jonas, Ole, Lars; Familie Kühn, Berger | Selin, Ece, Elif, Zeynep, Deniz, Nehir, Defne; Emre, Burak, Kerem, Can, Mert, Ahmet, Yusuf, Kaan; Yılmaz ailesi, Demir ailesi (Ali, Can and the historic persons stay) |

## mathe6-tr (OS 6, block tr-15)

Set by Cezeri (tr-15, 15.12.2026). Ortaokul notation as mathegy6-tr (`\cdot` stays, `\div` for division, sets with commas
`\{1, 2, 3, 6\}`, bölenler kümesi $T_{12}$, points (2, 5) / $(3;\ 12{,}5)$, %30, Ç, $[AB]$, $|AB|$, $\widehat{ABC}$, KKK/KAK/AKA/KKA/AAA),
thousands with a dot also in maths ($25.000$), ratios and map scales keep the colon (2 : 3, $2 : 5 = 8 : 20$, 1 : 25.000).
"Oberschule" stays German and is explained once on the start page (Saxon school next to the Gymnasium, grades 5 to 10,
Hauptschulabschluss after grade 9, Realschulabschluss after grade 10; grade 6 compares with the 6th grade of the ortaokul).
German school grades stay and are said once ("Alman not sistemi, 1 en iyi not", lb1-3).

| German | Turkish |
|---|---|
| gebrochene Zahlen · erweitern · kürzen · vollständig gekürzt · gemischte Zahl | kesirli sayılar (with 0) · genişletmek · sadeleştirmek · en sade hâl · tam sayılı kesir |
| gleichnamig machen · Hauptnenner · periodisch · Periode · Periodenstrich | paydaları eşitlemek · ortak payda (EKOK) · devirli · devreden · devir çizgisi |
| Komma unter Komma · Überschlag · Kehrwert · auf Zehntel / Hundertstel runden | virgül virgülün altına · tahmin · çarpmaya göre ters · en yakın onda birliğe / yüzde birliğe yuvarlamak |
| Vertauschungs-, Verbindungs-, Verteilungsgesetz · Klammer vor Potenz vor Punkt vor Strich | değişme, birleşme, dağılma özelliği · önce parantez, sonra üs, sonra çarpma ve bölme, en son toplama ve çıkarma |
| arithmetisches Mittel · Verhältnisgleichung · Umkehraufgabe · Probe | aritmetik ortalama · orantı · ters işlem · sağlama |
| Ausgangsmenge · Zielmenge · Pfeildarstellung · kartesisches Koordinatensystem | başlangıç kümesi · hedef küme · ok şeması · kartezyen koordinat sistemi |
| Dreisatz · auf die Einheit schließen · quotienten- / produktgleich · Grundgebühr · Maßstab | üçlü kural (the German *Dreisatz* named once) · bire indirgemek · bölümleri / çarpımları eşit · açılış ücreti · ölçek |
| Regel de tri · Elle · Groschen (Adam Ries) | kept German, explained: Elle like the arşın, Groschen an old coin (Turkish “kuruş” comes from it); the saying “nach Adam Riese” kept and explained |
| Neben-, Scheitel-, Stufen-, Wechselwinkel · Innenwinkelsatz | komşu bütünler, ters, yöndeş, iç ters açılar (Z biçimi) · iç açılar teoremi |
| spitz-, recht-, stumpfwinklig · unregelmäßig, gleichschenklig, gleichseitig · Basiswinkel | dar, dik, geniş açılı · çeşitkenar, ikizkenar, eşkenar · taban açıları |
| kongruent · Planfigur · Geodreieck · Euklid, Elemente, Satz 32 | eş · taslak şekil · gönye · Öklid, Elemanlar, 32. önerme |
| Drachenviereck · Raute · Zerlegen · Ergänzen · Ar, Hektar | deltoid · eşkenar dörtgen · parçalamak · tamamlamak (as gy5) · a, ha (dekar named once) |
| Ruten, Quadratruten (Rhind task) | khet, kare khet (the Egyptian unit, said once) |
| Körper · Vielflächner · Ecken, Kanten, Flächen · Eulers Formel | cisim · çokyüzlü · köşe, ayrıt, yüz · köşe + yüz − ayrıt = 2 (K + Y − A = 2, the German order) |
| Grundriss · Vorder-, Seitenansicht · Schrägbild · Netz · Bauplan | üstten görünüm · önden, yandan görünüm · eğik görünüm · açınım · yapı planı (also wuerfelbauos6) |
| Quader $V$, $O$ · Prisma $G$, $M$, $u$, $O$ · Höhe des Dreiecks $h_\Delta$ | dikdörtgenler prizması $V$, $A$ · prizma $G$, $A_y = \text{Ç} \cdot h$, $A = 2 \cdot G + A_y$ · $h_\Delta$ kept |
| Polyomino · Hexomino | poliomino · heksomino |
| systematisch probieren · rückwärts arbeiten · auf Bekanntes zurückführen | sistemli denemek · geriye doğru çalışmak · bilinene indirgemek |
| Zufallsversuch · Ergebnis · Strichliste · Reißzwecke Rücken / Seite · Kopf / Zahl | rastgele deney · çıktı · çetele · raptiye sırt / yan · tura / yazı |
| wenn – dann · je – desto · Umkehrung · Gegenbeispiel · Grundpreis | eğer … ise · ne kadar … o kadar · tersi · karşı örnek · birim fiyat |
| Tangram: großes / mittleres / kleines Dreieck · Soma-Würfel | büyük / orta / küçük üçgen · Soma küpü |
| Turm von Hanoi: Scheibe, Stab, Zug · Nim: Hölzer · Schiebepuzzle: Stein, Lücke, Mischen, Ordnen | Hanoi kulesi: disk, çubuk, hamle · Nim: kibrit (“Dörtlüleri göster”) · kaydırmalı bulmaca: taş, boşluk, Karıştır, Sırala |
| Fünfzehner-Spiel · Würfelwettrennen · Augensumme · fair | 15 bulmacası · zar yarışı · zarların toplamı (the spiele word) · adil |
| people | Lea → Ece, Lia → Zeynep, Mia, Paula → Nehir, Ben → Burak, Can stays, Max → Mert, Ina → Defne, Lina → Elif, Tim → Emre, Tom → Kerem, Paul → Ahmet, Ida → Selin, Jana, Anna → Ayşe; class 6b → 6-B; favourite subject Deutsch → Türkçe |

Widgets: every os6 string OS 6 needs stands in the tr-15 block of `js/buch-tr/os6.js` (os6 tr0 belongs to mathe5-tr), also the
tangram helpers 'Quadrat' / 'Parallelogramm' (the gy6 words Kare / Paralelkenar). gy5's word 'Zahl' → 'Sayı' parks the coin
side of `zufall6` before gy6's rule runs (engine trap of wave 2); a tr-15 rule in `js/buch-tr/gy6.js` writes "Yazı" at the
place of the placeholder (last row of the two-row coin table, bar label at x 235).

## mathe7-tr (OS 7, block tr-16)

Set by Farabi (tr-16, 15.12.2026). The first Oberschule book: "Oberschule", "Realschule", "Hauptschulabschluss", "Realschulabschluss" stay
German and are explained once on the start page (Saxon school type, grades 5–10; from grade 7 a Hauptschule and a Realschule track; this book
follows the Realschule yolu; grade 7 compared with the 7th grade of the ortaokul). Ortaokul notation of mathegy6-tr, percent and solids as
mathegy7-tr. **tr0 owner of os7** (mathe8, mathe9 may load it): its tr0 lines translate the helpers STOFF (Ahşap, Buz, Alüminyum, Demir,
Altın; Fichtenholz = Ladin ağacı) and PARK (the tiling names and the angle sums at a vertex); the plain names repeat the gy7 words letter for
letter, so os7 also works without gy7. Everything else of os7 is in tr-16.

| What | German book | Turkish edition |
|---|---|---|
| percent | $W = G \cdot \tfrac{p}{100}$, $p\,\% = \tfrac{W}{G}$, Dreisatz über 1 % | $Y = A \cdot \tfrac{p}{100}$, $\%p = \tfrac{Y}{A}$, $A = Y \cdot \tfrac{100}{p}$ (letters as mathegy7-tr), üçlü kural; bequeme Prozentsätze = kolay yüzdeler, Promille = binde (‰) |
| increase, decrease | vermehrter / verminderter Grundwert, Faktor, „um 20 %“ / „auf 20 %“ | artırılmış / azaltılmış ana değer, çarpan, “%20 indirildi” / “%20'sine indirildi” |
| VAT, discounts | MwSt. 19 % / 7 %, netto / brutto, Rabatt, Skonto | KDV (Turkey's %20 named once), KDV'siz / KDV'li fiyat, indirim, peşin ödeme indirimi |
| interest | Kapital $K$, Zinsen $Z$, Zinssatz $p\,\%$, Zinsjahr 360 Tage | anapara $K$, faiz $Z$ (the letters of the widgets zins and tageszinsos7, said once in lb1-2: *Kapital*, *Zinsen*), faiz oranı $\%p$, faiz yılı 360 gün; Zinseszins = bileşik faiz, Faustregel / 72er-Regel = pratik kural / 72 kuralı |
| bank words | Tagesgeld, Sparkonto, Girokonto, Dispokredit, auf Raten | günlük faizli hesap, tasarruf hesabı, vadesiz hesap, kredili mevduat, taksitle; spreadsheet formulas keep the comma `=B2*1,03` |
| frequencies | Urliste, Strichliste, absolute / relative Häufigkeit $H$, $h$, Schätzwert | ham veri listesi, çetele, mutlak / göreli sıklık $H$, $h$ (letters kept), tahmini değer; `=RASTGELEARADA(1;6)` |
| random experiments | Ergebnis, Ergebnismenge, Ereignis $E$, Laplace-Versuch, Pasch, Kopf / Zahl KZ | as mathegy8-tr: çıktı, örnek uzay $\Omega$, olay $E$, Laplace deneyi (eş olasılıklı deney), çift (iki zar aynı), tura / yazı $\{TT, TY, YT, YY\}$; MATHEMATIK → MATEMATİK (9 letters: $\tfrac29$, $\tfrac49$, a solution only) |
| quadrants | Quadrant I–IV, „im II. Quadranten“, $P(x \mid y)$ | **bölge**: I. bölge … IV. bölge, “dört bölgeli koordinat sistemi”, also quadrantos7; points $P(3, -2)$, $(0{,}5;\ 0{,}5)$ |
| laws | Vertauschungs-, Verbindungs-, Verteilungsgesetz, Vorrangregeln, Punkt vor Strich, Zahlenmauer | değişme, birleşme, dağılma özelliği, işlem önceliği, önce çarpma (ve bölme), sayı duvarı; Hankel's Permanenzprinzip = kalıcılık ilkesi |
| terms, equations | Term, Termwert, Variable, Malpunkt, Äquivalenzumformung, Probe | cebirsel ifade, ifadenin değeri, değişken, çarpma noktası, denk dönüşüm, sağlama; the bar keeps $\mid$: $\mid -7$, $\mid \div 3$ |
| proportions | Verhältnisgleichung $x : 12 = 3 : 4$, Maßstab 1 : 25 000 | orantı denklemi (içler dışlar çarpımı), the ratio keeps its colon; a division is $x \div 4$; map scale 1 : 25.000 |
| quadrilaterals | Haus der Vierecke, Trapez (mind. ein Paar paralleler Seiten), Drachenviereck, Planfigur, Konstruktionsbeschreibung, $\overline{AB}$ | dörtgenler evi, yamuk (en az bir çift paralel kenar), ikizkenar yamuk, deltoid, taslak şekil, çizim açıklaması, $[AB]$, $\|AB\|$; the crossing point of the diagonals $K$ |
| polygons | Winkelsumme, inhaltsgleich, zerlegungsgleich, Hausgiebel, Pick $A = I + \tfrac R2 - 1$ | iç açılar toplamı, alanları eşit, parçalanarak eşit, ev alnı (kalkan), $A = I + \tfrac S2 - 1$ (as mathegy6-tr) |
| prisms | $G$, $M = u \cdot h$, $O = 2G + M$, $\varrho$, umbauter Raum, Hohlkörper, Liter | $G$, $A_y = \text{Ç} \cdot h$, $A = 2G + A_y$, özkütle $d$ (also dichteos7), yapı hacmi, içi boş cisim, L; Kiefer = çam, Beton = beton |
| tilings (wb) | Parkett, Parkettierung, parkettieren, Kachel, Schablone, Verschiebung, Drehung | **süsleme** (the MEB word: covering the plane without gaps and overlaps), süsleme yapmak / düzlemi kaplamak, karo, şablon, öteleme, döndürme (also parkettos7, escheros7); 4.8.8 stays; konvex = dışbükey, Alhambra = Elhamra |
| people, places | Mia, Tom, Lena, Paul, Sara, Lisa, Tim, Jonas; Totes Meer; v. Chr. / n. Chr.; Pappos | Selin, Can, Elif, Emre, Zeynep, Ece, Kerem, Mert (Ali stays); Lut Gölü; MÖ / MS; İskenderiyeli Pappus |

Rules this book put into shared modules (they reach every page that loads them): **gy8** (tr-16) termbaum8 keeps ÷ in its buttons and picture
label also after the gy7 tr0 rule wrote `\div` there (mathe7, mathe8, mathe9 load both); **gleichungen** (tr-16) prisma6's "Oberfläche $O = …$"
gets its German back after the global tr-1 rule `$O = ` → `$A = `, so the gy6 phrase matches again; **gy7** (tr-16) eckenwinkel7's button
"Quadrate" is "Kareler" again after the umstellen7 rule of tr-11 (data-v="4" → Özkütle) had renamed it (this also mends mathegy7-tr wb);
**os6** (tr-16, tr0 belongs to mathe5-tr) the tangram pieces büyük / orta / küçük üçgen and their sentences.

## mathe8-tr (OS 8, block tr-17)

Set by Harezmi (tr-17, 15.12.2026). "Oberschule", "Realschule", "Hauptschulabschluss", "Realschulabschluss" stay German and are explained once on
the start page as mathe7-tr (grade 8 compared with the 8th grade of the ortaokul, LGS year); big numbers in self-checks typed without dots (said there).
Ortaokul notation of mathegy6-tr (`\cdot`, `\div` for every division, ratios and map scales keep the colon 1 : 25.000, points (2, 5) / $(1{,}5;\ 0)$,
lists with commas, %30, $\text{Ç}$, $[AB]$, $|AB|$), terms of mathegy7-tr / mathegy8-tr / mathe7-tr. **tr0 owner of os8**: its tr0 lines translate the
helpers outside the widgets: the materials of zylinderos8 (the gy7 / os7 Turkish letter for letter), the three examples of tarifos8 (Telefon, Elektrik,
Araç paylaşımı; Minuten = dakika as elsewhere) and of zaehlenos8 (Şifreli kilit, Menü, Kıyafet). Every os8 widget string is in tr-17.

| What | German book | Turkish edition |
|---|---|---|
| terms | Term, Termwert, gleichartige Glieder zusammenfassen, Plus- / Minusklammer, ausmultiplizieren, ausklammern, gleichwertig | cebirsel ifade, ifadenin değeri, benzer terimleri toplamak, önünde artı / eksi olan parantez, çarpımı açmak, ortak paranteze almak, denk (also termwertos8, flaecheos8) |
| equations | Äquivalenzumformung, $\mid :9$, $L = \{\,\}$, Formel umstellen nach $b$, Sachaufgabe, Altersaufgabe | denk dönüşüm, $\mid \div 9$, $\text{Ç} = \{\,\}$, formülde $b$'yi yalnız bırakmak, sözel problem, yaş problemi; $u = 2(a + b)$ → $\text{Ç} = 2(a + b)$, $\varrho$ → $d$ (özkütle) |
| functions | Argument, Funktionswert, $D$, $W$, Wortvorschrift, Senkrechte, proportionale Funktion, Ursprungsgerade, Punktprobe, Nullstelle | **girdi** (Almanca *Argument*, said once), fonksiyon değeri, $T$, $G$, sözel kural, dikey doğru, doğru orantılı fonksiyon, orijinden geçen doğru, nokta testi $P(p, q)$ with $f(p) = q$ ($a$, $b$ are free), kök $x_0$ |
| lines | $y = m \cdot x + n$, Steigung, y-Achsenabschnitt, Steigungsdreieck | the same letters: eğim $m$, $y$ eksenini kestiği nokta $n$ (as funktionen.js), eğim üçgeni (also linearos8; the canvas label "m = 2" stays) |
| systems | Gleichsetzungs-, Einsetzungs-, Additionsverfahren, Schnittpunkt $S$, Tarif, Grundgebühr, ermäßigt | eşitleme, yerine koyma, yok etme yöntemi; kesişim noktası **$K$** (also lgsgrafos8), tarife, sabit ücret, tam / indirimli bilet; Fasanen und Hasen = sülünler ve tavşanlar |
| circle | Kreis, Passante, Tangente, Sekante, Sehne, Satz des Thales, Kreiszahl, Umfang $u$, Kreisring $r_a$, $r_i$ | çember / daire, dışta kalan doğru, teğet, kesen, kiriş, Thales teoremi (Thales çemberi, karşıtı, hipotez, hüküm), pi sayısı, **$\text{Ç} = \pi \cdot d$** (the diameter keeps $d$ in lb3-1, where no density occurs), daire halkası $r_a$, $r_i$; Rosette = rozet, Blatt = yaprak |
| cylinder | Kreiszylinder, Hohlzylinder, $A_G$, $A_M$, $O$, $\varrho$, Durchmesser | dik dairesel silindir, **içi boş silindir**, taban alanı $G$, yanal alan $A_y$ (inner $A_{yi}$), yüzey alanı $A$, özkütle $d$; the diameter **in words (çap)** in lb3-2, because $d$ is the density (as mathegy9-tr); also zylinderos8; ℓ → L, mL |
| similarity | zentrische Streckung, Zentrum $Z$, Streckfaktor, Hauptähnlichkeitssatz, Kongruenz, sss … SsW, www | homoteti, merkez **$O$** (Almanca $Z$, said once), homoteti oranı $k$, AA benzerlik teoremi, eşlik / eş, KKK, KAK, AKA, KKA, AAA; Försterdreieck = ormancı üçgeni; Liliputaner = Liliputlu |
| chance | Zufallsversuch, Baumdiagramm, Pfadregeln, mit / ohne Zurücklegen, Gegenereignis $\overline{E}$, Zählprinzip, Fakultät, Galtonbrett L/R, Wappen/Zahl W/Z, Doppelsechs | rastgele deney, ağaç diyagramı, dal kuralları (çarpma, toplama kuralı), geri koyarak / geri koymadan, tümleyen olay $E'$, çarpma yoluyla sayma, faktöriyel, Galton tahtası with arrows ←/→ for the paths, tura/yazı T/Y, düşeş; =RASTGELEARADA(1;6) |
| word task | M, A, T, H → MATH | **K, A, R, E → KARE** (answers 24, 1/4, 1/24 unchanged) |
| everyday maths | Kaltmiete, Nebenkosten, Warmmiete, Abschlag, Nachzahlung, Guthaben, Grundpreis, Arbeitspreis, Zählerstand, Verschnitt, Estrich, umbauter Raum, Rabatt, Skonto, Ratenkauf, Anzahlung, Faustregel | yalın kira (Almanca *Kaltmiete*, said once), yan giderler, toplam kira, avans, ek ödeme, alacak, sabit ücret, birim fiyat / tüketim bedeli, sayaç değeri, fire, şap, yapı hacmi, indirim, peşin ödeme indirimi, taksitle alım, peşinat, pratik kural; KDV with the German 19 % / 7 % (Turkey's %20 named once); interest $K$, $Z$, $\%p$ as mathe7-tr; „nach Adam Riese“ kept and explained |
| bicycle | Zoll, Reifen, Felge, Kettenblatt, Ritzel, Übersetzung(sverhältnis) $i$, Trittfrequenz, Kurbelumdrehung, Gang, Rahmenhöhe, Schrittlänge, Hochrad, Laufmaschine, Radumfang $u$ | inç, lastik, jant, aynakol, arka dişli, vites oranı $i$, pedal frekansı, pedal turu, vites, kadro yüksekliği, iç bacak uzunluğu, yüksek tekerlekli bisiklet, koşu makinesi (Almanca *Laufmaschine*), tekerleğin çevresi $\text{Ç}$ (also fahrrados8, reifenos8); Steckbrief = kimlik kartı |
| people | Lena, Tim, Mia, Max, Ana/Bea/Cleo, Lisa, Tom, Anna, Bea, Lea | Elif, Kerem, Selin (also wegzeit8), Mert, Ayşe/Banu/Ceren, Ece, Can, Ayşe, Defne, Ece |

Rules this book put into shared modules: **gy8** (tr-17) streckung8's table on pages that also load gy6 (mathe8 lb4): gy6's word 'Bild' parks the
header cell before the rules run, so the tr0 rule (\overline{ZA} → |OA|) and the tr-12 header rule stopped matching; two rules with the placeholder
allowed in both cells repair it (the engine trap of wave 2).

## mathe9-tr (OS 9, block tr-18)

Set by Kaşgarlı (tr-18, 16.12.2026). "Oberschule", "Realschule", "Hauptschulabschluss", "Realschulabschluss" stay German and are explained once on the
start page as mathe8-tr; grade 9 compared with the 9th grade of the lise (Anadolu lisesi), the Hauptschule track ends with the Hauptschulabschluss after
this year. Ortaokul / lise notation of mathegy6-tr and mathegy9-tr (`\cdot`, `\div` for a division, ratios keep the colon 16 : 9, points (2, 5) /
$(1{,}5;\ 2)$, %30, $\text{Ç}$, $[AB]$, $\|AB\|$, thousands with a dot). **tr0 owner of os9**: the module has no helpers outside its widgets, so its tr0
lines stay empty; every os9 string is in the tr-18 block of `js/buch-tr/os9.js` (also the words that other modules have with the same Turkish –
'Gegeben', 'Seite $a$', 'Radius', 'Volumen', 'Körper', 'Zylinder', 'Kegel', '$p$' / '$q$', 'Streckfaktor $a$', 'Wert' – because the os9 pages do not
load those modules). No rule of this book is in a shared module.

| What | German book | Turkish edition |
|---|---|---|
| Pythagoras | Hypotenuse, Katheten, Umkehrung, pythagoreische Zahlentripel $(3; 4; 5)$, Stützdreieck, Abstand $\overline{PQ}$ | hipotenüs, dik kenarlar, karşıt teorem, Pisagor üçlüleri $(3, 4, 5)$, **yardımcı üçgen**, uzaklık $\|PQ\|$ (also abstandos9); Zwölfknotenschnur = on iki düğümlü ip, Seilspanner = ip gerenler, Zoll = inç, Zollstock = katlanır metre, Thaleskreis = Thales çemberi, Hausgiebel = ev alnı (kalkan) |
| sine, cosine, tangent | Gegenkathete, Ankathete, Seitenverhältnisse, Umkehrtaste, G durch H | karşı / komşu dik kenar (as mathegy9-tr), kenar oranları, ters tuş (SHIFT sin, 2nd sin), the short form “karşı bölü hipotenüs”; DEG stays; the excursion adds the Ottoman name of the sine, *ceyb* |
| slope | Steigung in Prozent, Steigungswinkel, Höhen- / Tiefenwinkel, Augenhöhe | yüzde eğim, eğim açısı, yükselme / alçalma açısı, göz yüksekliği (also steigungos9) |
| roof, ropes | Satteldach, First, Sparren, Traufe, Giebel, Spannseil, Hering, Böschung, Damm | beşik çatı, mahya, mertek, saçak, ev alnı, gergi halatı, çadır kazığı, şev, set (also dachos9; 'Dachfläche' = “Çatı yüzeyi” as vektoren.js) |
| pyramid | Spitze $S$, Körperhöhe $h$, Seitenhöhe $h_s$, Seitenkante $s$, Grundkante, Mantel $M$, Oberfläche $O$, $\varrho$, Zweitafelbild (Grundriss, Aufriss, $S'$, $S''$) | tepe köşesi **$K$**, cisim yüksekliği $h$, yan yüz yüksekliği **$h_y$**, yan ayrıt $s$, taban ayrıtı, yanal alan $A_y$, yüzey alanı $A$, özkütle $d$, iki görünüm (üstten / önden görünüm, $K'$, $K''$); the base diagonal keeps **$d = a\sqrt2$** as the widget `pyramidekegel` writes it (the density $d$ comes later on the page, named özkütle) |
| cone, sphere | Kreiskegel, Mantellinie $s$, Kreisausschnitt, Mittelpunktswinkel $\varphi$, Kubikwurzel, Halbkugel, $V_Z$, $V_H$, $A_G$ | dik dairesel koni, ana doğru $s$, daire dilimi, merkez açı $\varphi$, küpkök, yarım küre; in turmos9 and kugelos9 $V_S$ (silindir), $V_Y$ (yarım küre), the base area $G$ |
| composite solids | zerlegen, ergänzen, Bohrung, umbauter Raum, Kegelstumpf, Litfaßsäule | ayırmak, tamamlamak, delik, yapı hacmi, kesik koni, ilan sütunu |
| quadratic functions | Normalparabel, Scheitelpunkt $S$, $y = a x^2 + c$, Scheitelpunktform $y = (x + d)^2 + e$ with $S(-d \mid e)$, Normalform $x^2 + px + q$, quadratische Ergänzung, gestreckt / gestaucht, Hoch- / Tiefpunkt | temel parabol, tepe noktası **$T$**, $y = a x^2 + c$ unchanged, **tepe noktası biçimi $y = (x - r)^2 + k$ with $T(r, k)$** (lb3-1 rewritten, all answers unchanged), **genel biçim $x^2 + bx + c$**, tam kareye tamamlama, (dikey yönde) uzatılmış / daraltılmış, maksimum / minimum noktası; kolları yukarı / aşağı doğru |
| widget parabelos9 | sliders $d$ (nach links, wenn positiv), $e$, $p$, $q$ | the $d$ slider keeps its value and is labelled **“$d = -r$ (pozitifse sola)”** (the page help texts say so), $e$ → $k$, $p$ / $q$ → $b$ / $c$; the form buttons $y = (x - r)^2 + k$, $y = x^2 + b x + c$; 'Verschiebung $c$' → “Öteleme $c$” by a rule tied to the slider label (analysis.js has a lower-case word for it) |
| quadratic equations | inhaltlich lösen, $x^2 = r$, Lösungsformel (p-q), Diskriminante $D = (\tfrac p2)^2 - q$, Fallunterscheidung, $L = \{\,\}$, Berührpunkt | formülsüz çözmek, $x^2 = m$, **kök formülü $x_{1,2} = \tfrac{-b \pm \sqrt{\Delta}}{2a}$, $\Delta = b^2 - 4ac$** (lb3-2 rewritten, every $\Delta$ recomputed, answers unchanged; the frame example via $2x^2 + 25x - 58 = 0$, $\Delta = 1089$), durumlar, $\text{Ç} = \{\,\}$, değme noktası; Vieta $-\tfrac{b}{a}$, $\tfrac{c}{a}$; **quadglos9** shows $a = 1$, $b$, $c$ and $\Delta = 4D$ by a rule (as the Dutch edition does) |
| golden ratio | goldener Schnitt, goldene Zahl $\Phi$, Teilungsverhältnis, goldenes Rechteck, Pentagramm, Fibonacci-Zahlen, Quotient | altın oran, altın sayı $\Phi$, bölme oranı, altın dikdörtgen, pentagram, Fibonacci sayıları / dizisi, bölüm (also fibonaccios9); the point $T$ of the widget stays; Leonardo von Pisa = Pisalı Leonardo; Bankkarte = banka kartı, Postkarte A6 = A6 kartpostal |
| statistics | Mittelwert, Zentralwert, Modalwert, Spannweite, Ausreißer, Säulen- / Linien- / Kreisdiagramm, Urliste, Häufigkeitstabelle, Suggestivfrage, Rosendiagramm | aritmetik ortalama (the widgets say “Ortalama”), ortanca (medyan), tepe değer (mod), açıklık, aykırı değer, sütun / çizgi / daire grafiği, ham veri listesi, sıklık tablosu, yönlendirici soru, gül diyagramı; German grades said once in lb4 (1 the best); Lazarett in Scutari = Üsküdar'daki Selimiye Kışlası hastanesi (as mathegy9-tr) |
| people, places | Lea, Erik; Anna, Ben, Cem, Dana; 9a, 9b; al-Chwarizmi, Archimedes, Cheops, Gizeh, Apollonios von Perge, Syrakus | Ece, Burak; Ayşe, Burak, Cem, Defne (as diagramm7); 9-A, 9-B; el-Harezmi (al-ǧabr → cebir), Arşimet, Keops, Gize, Pergeli Apollonios, Siraküza; Berliner Fernsehturm = Berlin Televizyon Kulesi |
| chapter letter | Wahlpflichtbereich W | S (seçmeli alan) |

Open: the German lb2-3 shows the chip “2 LABS” but links only one lab (koerper); all editions keep 2, the Turkish too (“2 LAB”).

## mathe10-tr (OS 10, block tr-19)

Set by Hayyam (tr-19, 16.12.2026). "Oberschule", "Realschule", "Hauptschulabschluss", "Realschulabschluss" explained once on the start page as
mathe7-tr / mathe8-tr; grade 10 is the last year of the Oberschule and ends with the written **bitirme sınavı** (Almanca *Abschlussprüfung*, said
once), compared with the 10th grade of the Anadolu lisesi. Wahlpflichtbereich 3 = **Seçmeli alan 3** (`k: 'S'`). Ortaokul / lise notation of
mathegy6-tr … mathegy10-tr (`\cdot`, `\div` for every division, ratios and map scales keep the colon 1 : 500, points (2, 5) / $(1{,}5;\ 0)$, %30,
thousands with a dot also in maths $17.247$, units h / min / L as section 1). No German chapter equals a published Turkish one (same.py ≤ 33 %).
**tr0 owner of os10**: its tr0 lines translate the helpers outside the widgets (the materials of stumpfos10, Ahşap / Beton / Çelik as os7 / os8,
and the four insurances of lohnos10). Every os10 widget string is in tr-19; a tr-19 rule writes the half edges of stumpfos10 as "a₁ ÷ 2".

| What | German book | Turkish edition |
|---|---|---|
| triangles | Haus der Vierecke, Winkelsumme, Hilfslinie, Gegen- / Ankathete, Steigung $p\,\%$ | dörtgenler evi, iç açılar toplamı, yardımcı çizgi, karşı / komşu dik kenar, yüzde eğim $\%p$; Satteldach, First, Traufe, Giebel, Sparren = beşik çatı, mahya, saçak, kalkan, mertek |
| laws of sines and cosines | Sinussatz, Kosinussatz, WSW / SWW / SsW, SSS / SWS, Bestimmungsdreieck, Umkreisradius $r$ | sinüs teoremi, kosinüs teoremi, AKA / KAA / KKA, KKK / KAK (as mathegy10-tr); merkez üçgeni (eş üçgenler), çevrel çemberin yarıçapı $r$ (as the vieleck widget and mathegy9-tr) |
| areas | Flächenformel mit dem Sinus, Heron von Alexandria | sinüsle alan $A = \tfrac12 ab \sin\gamma$; İskenderiyeli Heron, Heron formülü |
| power functions | Potenzfunktion, Normalparabel, Hyperbel, umgekehrt proportional, Quadrant | kuvvet fonksiyonu, temel parabol, hiperbol, ters orantılı, bölge (I. ve III. bölge) |
| exponential | $y = c \cdot a^x$, Anfangswert, Wachstumsfaktor, Halbwertszeit $T$ | the German letters kept: başlangıç değeri $c$, büyüme çarpanı $a$ (lb2-2 says once that wachstumsmodell writes $q$ and $B_0$); yarı ömür **$T_{1/2}$**; Faustregel $\tfrac{70}{p}$ / $72 \div p$ = pratik kural |
| sine | Bogenmaß, Einheitskreis, $y = a \cdot \sin(b \cdot x)$, Amplitude, Periode, Hoch- / Tiefpunkt, Effektivwert | radyan, birim çember, the German parameter form (the `sinus` widget draws $a$, $b$), genlik, periyot $p$, maksimum / minimum noktası, etkin değer; Gezeiten = gelgit, Hochwasser = kabarma |
| chance | Zufallsgröße, Wahrscheinlichkeitsverteilung, Erwartungswert, Gewinnchance / Gewinnerwartung, fair, Einsatz, in Reihe / parallel | rastgele değişken $X$, olasılık dağılımı, beklenen değer $E(X)$, kazanma olasılığı / beklenen kazanç, adil, oyun bedeli (as spiele), seri / paralel bağlı; Pasch = çift, Doppelsechs = düşeş, Roulette = rulet |
| money (lb4-1) | Lohnabrechnung, Brutto / Netto, Lohnsteuer, Sozialabgaben, Arbeitgeberanteil, Renten- / Kranken- / Pflege- / Arbeitslosenversicherung | ücret bordrosu, brüt / net ücret, **gelir vergisi**, **sosyal sigorta primleri**, **işveren payı**, emeklilik / sağlık / bakım / işsizlik sigortası (also lohnos10; the German payslip, said once on lb4-1) |
| money, credit | Haushaltsplan, Kaufkraft, Warmmiete, Ratenkauf, Dispo, Schuldenfalle, Schuldnerberatung, Ausbildungsvergütung | bütçe planı, satın alma gücü, toplam kira (ısınma dahil), taksitli alım, kredili mevduat, borç tuzağı, borç danışma birimi, meslek eğitimi ücreti; interest $K$, $Z$, $p$ as mathe7-tr, Zinsjahr 365 days as the German text |
| solids | Kegelstumpf, Pyramidenstumpf, Mantel $M$, Oberfläche $O$, Mantellinie $s$, $\rho$, Spitzkörper, Zerlegungsprinzip | kesik koni, kesik piramit, yanal alan $A_y$, yüzey alanı $A$, ana doğru $s$, özkütle $d$ ($m = V \cdot d$; the diameter in words, çap), sivri cisimler, parçalama ilkesi (also stumpfos10) |
| problem solving | Problemlösen (verstehen, planen, rechnen, prüfen, antworten), Fermi-Frage, Grundgebühr, Lösungsformel | problem çözme (anlamak, planlamak, hesaplamak, kontrol etmek, cevaplamak), Fermi sorusu, sabit ücret, kök formülü ($\Delta$) |
| surveying (wb) | Försterdreieck, Messrad, Peilstab, Daumensprung, Standlinie, Nivellieren, Messlatte, Höhenwinkel, Scheingenauigkeit | ormancı üçgeni, ölçüm tekerleği, nişan çubuğu, başparmak sıçraması, taban doğrusu, nivelman, mira, yükselme açısı, sahte kesinlik |
| people, places | Lea, Anna, Ben; Chevalier de Méré, Ibn Challikan, Moskauer Papyrus, Thales von Milet, Diogenes Laertius | Ece, Ayşe, Burak; Antoine Gombaud (Chevalier de Méré), İbn Hallikân, Moskova Matematik Papirüsü, Miletli Thales, Diogenes Laertios; German places and sources (Großenhain, BSH, Patriotische Gesellschaft) stay |

## mathegy10-tr (GY 10, block tr-20)

Set by Sinan (tr-20, 15.12.2026). Grade 10 compared with the 10th grade of the Anadolu lisesi on the start page; upper-secondary notation of
section 1 (`\cdot`, (2, 5), (1,5; 2), [a, b], $T$ / $G$, `\log` for `\lg`, %30). No German chapter equals a published Turkish one, the terms of
tr-1, tr-2, tr-6, tr-9 and mathegy6/7/8/9-tr were reused. **tr0 owner of folgen, komplex, trigonometrie** (mathe9, mathe10, pruefung load
trigonometrie): its tr0 translates the helpers outside the widgets (Geo, MESS of messkurve, CASES of dreieckloeser with KKK/KAK/AKA/KKA, the unit
rule `$ h</b>` → `$ sa</b>`, min → dk, Jahre → yıl); folgen tr0 the sequences SEQ/LIM and `\lg` → `\log`; komplex has no helpers. The widget
strings of trigonometrie, exponential (wachstumsmodell, logfunktion, rechenschieber, verkettung, expanwendung, funktionsklassen, skizze), spiele
(spielstreuung, fairesspiel), folgen and komplex are in the tr-20 blocks (exponential has no tr0 owner: its module helpers APPS, CLASSES, SK, MODELS
are in tr-20 too). Other books loading these widgets should reuse them, not write a second Turkish.

| What | German book | Turkish edition |
|---|---|---|
| growth | linear, exponentiell, beschränkt, logistisch; rekursiv / explizit; Bestand $B_n$, Schranke $S$ | doğrusal, üstel, sınırlı, lojistik; **yinelemeli** (bir önceki değerden) / **açık** (doğrudan formülle); miktar $B_n$, sınır $S$ (letters stay); büyüme çarpanı $q$, büyüme sabiti $k$ |
| doubling time · half-life | $T_D$, $T_H$ | ikiye katlanma süresi **$T_2$** · yarı ömür **$T_{1/2}$** |
| population in an example | $E(t)$ (Einwohner) | $N(t)$ (nüfus) |
| sine | $a \cdot \sin(b(x - c)) + d$, Mittellage, Mittellinie, Gradmaß / Bogenmaß | the same parameter form as mathe11-tr and the widget `sinus`; Mittellage and Mittellinie both **orta doğru** (as funktionen.js); derece / radyan; Hoch-/Tiefpunkt of the sine = maksimum / minimum noktası |
| triangles | Sinussatz, Kosinussatz, SSS/SWS/WSW/SSW/SWW/WWW, mehrdeutiger Fall, Umkreisradius $r$ | sinüs teoremi, kosinüs teoremi, **KKK/KAK/AKA/KKA/KAA/AAA** (also in `dreieckloeser`), iki çözümlü durum; the circumradius stays **$r$** as the canvas of `sinussatz` draws it (a word 'r' → 'R' would also hit the radius of geometrie's circles), said once: Turkish books write $R$ |
| segments, points | $\overline{AB} = 2$ km, $A(0 \mid 0)$, Turmspitze $S$ | $\|AB\| = 2$ km, $A(0, 0)$, kulenin tepesi **$T$** |
| pyramid, cone | $h_s$, $s$, $M$, $O$, Spitze $S$, Neigungswinkel, (halber) Öffnungswinkel | $h_y$, $s$ (yan ayrıt / ana doğru), $A_y$, $A$, tepe köşesi **$K$** (also in the picture of `pyramidekegel`), eğim açısı, (yarım) tepe açısı |
| logarithm | $\lg$, $\log_a b$, $\ln$, Logarithmengesetze, Basiswechsel | `\log` (onluk logaritma; lb4-1 says once that German books write lg), $\log_a b$ “$a$ tabanına göre $b$'nin logaritması”, $\ln$; logaritma kuralları, taban değiştirme |
| functions | Umkehrfunktion, umkehrbar, Waagerechten-Test, Verknüpfen, Verketten, innere / äußere Funktion, Steckbrief, Funktionsklasse | ters fonksiyon, tersi alınabilir (bire bir), yatay doğru testi, fonksiyonlarla işlemler, bileşke $(f \circ g)$, iç / dış fonksiyon, **kimlik kartı**, fonksiyon türü (polinom, rasyonel, köklü, üstel, logaritma, trigonometrik); algebraisch / transzendent = cebirsel / aşkın |
| sequences | Zahlenfolge, Glied, explizit / rekursiv, arithmetisch / geometrisch ($q$), Schranke, beschränkt, Grenzwert $g$, Nullfolge, Schlauch, Parameterdarstellung | sayı dizisi, terim, açık (genel terim) / yinelemeli (indirgeme bağıntısı), aritmetik / geometrik dizi (ortak çarpan $q$, said once: Turkish books write $r$), alt / üst sınır, sınırlı, limit $g$, sıfıra giden dizi, şerit, parametrik gösterim |
| tangent | Polstelle, Steigung in % | kutup noktası, %12 eğim, eğim açısı; `\tan^{-1}` key |
| interest | $K$, $Z$, $p$, Zinsfaktor $q$, Raten- / Annuitätentilgung, RMZ, Dispo | as tr-6 (faiz çarpanı $q$, eşit anaparalı / eşit taksitli (annüite) ödeme, kalan borç, geri ödeme planı); Turkish Excel `DEVRESEL_ÖDEME`; kredili mevduat hesabı |
| complex numbers | $\mathrm{i}$, Real- / Imaginärteil, Betrag, Argument, Gaußsche Zahlenebene, $x^2 + px + q$, $D = (\tfrac p2)^2 - q$ | sanal birim $\mathrm{i}$, gerçek / sanal kısım, mutlak değer, argüman, karmaşık düzlem (“Gauss düzlemi” said once); the page text rewritten to $\Delta = b^2 - 4ac$, $x_{1,2} = \tfrac{-b \pm \sqrt{-\Delta}\,\mathrm{i}}{2a}$ (answers unchanged); the widget `quadkomplex` shows $b$, $c$ and $\tfrac{\Delta}{4} = (\tfrac b2)^2 - c$ (as bgy13lk's `biquadratisch`) |
| stochastics | Münze W/Z, Urne rot/blau, Pasch, Einsatz, Tombola | tura / yazı **T / Y**, kırmızı / mavi **K / M**, çift (iki zarda aynı sayı), oyun bedeli, çekiliş; Doppelsechs = düşeş |
| everyday | Riesenrad, Gezeitenkalender, Tipi, Eiswaffel, Rechenschieber, Handyspiel | dönme dolap, gelgit takvimi, tipi çadırı, dondurma külahı, hesap cetveli, cep telefonu oyunu (Altea stays) |
| people, places | Cheops, Gizeh, Thales von Milet, Diogenes Laertius, Zenon von Elea, Achilles | Keops, Gize, Miletli Thales, Diogenes Laertios, Elealı Zenon, Aşil; Napier, Briggs, Bürgi, Snellius, Petrie, Richter, Schwabe, Pacioli, Cardano stay |
| chapter letter | Wahlbereich W | S (seçmeli alan, as tr-1) |

## mathegy5-tr (GY 5, block tr-21)

Set by Çelebi (tr-21, 15.12.2026). The first grade-5 book; ortaokul notation as in mathegy6-tr (`\cdot` stays, `\div` for
division, Ç, A, [AB], (2, 5)), grade 5 compared with the 5th grade of the ortaokul on the start page. Thousands with a dot
in the text and in maths (4.738.216, $524.288$), four-digit numbers as the German book writes them; times of day with a
colon as in the German book (7:05, 19:45). **tr0 owner of gy5** (for GY 5, OS 5, OS 6): the rules write the Turkish number
words of wort() (TDK: every word apart, "bin" without "bir": dört milyon yedi yüz otuz sekiz bin iki yüz on altı), read a
decimal number the MEB way ("Okunuşu: üç tam binde kırk yedi" for 3,047), the plain-text points (2 | 1) → (2, 1) /
(1,5; 2), and the division sign ÷ in the plain widget text **outside $…$** (in TeX the gy6 tr0 rule writes `\div`, so
pages that load gy5 and gy6 keep gy6's phrase keys).

| What | German book | Turkish edition |
|---|---|---|
| place value table | Stellenwerttafel, Mrd HM ZM M HT ZT T H Z E, z h t | **basamak tablosu**; bölük heads MLR. · MİLYONLAR · BİNLER · BİRLER with **Y O B** (yüzler, onlar, birler) in every bölük; the tables with a comma (stellenwert5 dezimal, komma5) get a row BİN./BİNLER · BİRLER · ONDALIK over Y O B and **o y b** (onda birler, yüzde birler, binde birler) - rules tied to `g5-sw` |
| Billion | Milliarde, Billion | milyar, **trilyon** (German Billion = 10¹²); the aside on English "billion" adapted to milyar / Milliarde / Billion |
| reading a decimal | „drei Komma vier sieben“ | **üç tam yüzde kırk yedi** (MEB); the German warning not to say "siebenundvierzig" became: "üç virgül kırk yedi" sounds bigger than 3,5 |
| rounding | auf Zehner, Hunderter … runden, auf Zehntel | en yakın **onluğa, yüzlüğe, binliğe, on binliğe, yüz binliğe, milyonluğa**; en yakın **onda birliğe, yüzde birliğe**; yukarı / aşağı yuvarlamak (zahlenstrahl5 too) |
| place value | Wert einer Ziffer, Stelle, Dreiergruppe | basamak değeri, basamak, bölük |
| predecessor / successor | Vorgänger, Nachfolger | bir önceki sayı, bir sonraki sayı |
| estimating | Überschlag, Rasterverfahren | tahmin, ızgara yöntemi |
| names of the operations | Summand, Minuend, Subtrahend, Faktor, Dividend, Divisor; Summe, Differenz, Produkt, Quotient | toplanan, eksilen, çıkan, çarpan, bölünen, bölen; toplam, fark, çarpım, bölüm (table head "bölünen ÷ bölen") |
| division | Rest, Probe, schriftlich dividieren | kalan ("6, kalan 3"), sağlama, bölme işlemi; the German layout `952 : 7 = 136` stays as a table (÷), one sentence says the quotient stands after "=" in Germany |
| powers | Potenz, Basis, Exponent, „zwei hoch fünf“, Quadratzahl, Zehnerpotenz | üslü ifade, taban, üs, “2'nin 5. kuvveti” / “iki üssü beş”, kare sayı, 10'un kuvveti |
| divisors | Teiler, Vielfaches, $3 \mid 12$, Teilermenge $T_{12}$, Quersumme | bölen, kat, $3 \mid 12$ (“3, 12'yi böler”), bölenler kümesi $T_{12}$ (T as mathegy6-tr), rakamları toplamı |
| fractions | Stammbruch, Zehnerbruch, echt / unecht, gemischte Zahl, gleichwertig, kürzen / erweitern | birim kesir, ondalık kesir, basit / bileşik kesir, tam sayılı kesir, denk kesirler, sadeleştirmek / genişletmek; suffixes after a fraction follow its reading ($\tfrac23$'si, $\tfrac34$'ü, $\tfrac12$'in) |
| mean | arithmetisches Mittel, Mittelwert | aritmetik ortalama, kısaca ortalama (the label in mittel5: Ortalama) |
| lines | Strecke $\overline{AB}$, Strahl, Gerade, Ursprung | doğru parçası $[AB]$, ışın, doğru, başlangıç noktası (orijin) O(0, 0); x ekseni, y ekseni |
| angles | Schenkel, Scheitel (widget label S), spitz, recht, stumpf, gestreckt, überstumpf, Vollwinkel, Nullwinkel | kol, köşe (**K** in winkel5, rule tied to its vertex dot), dar, dik, geniş, doğru açı, **refleks açı** (180°–360°), tam açı, sıfır açı; Geodreieck = gönye |
| angle pairs | Scheitel-, Neben-, Stufen-, Wechselwinkel | ters, komşu bütünler, yöndeş, iç ters açılar (as mathegy6-tr) |
| symmetry | achsen- / punktsymmetrisch, Symmetrieachse, -zentrum | doğruya / noktaya göre simetrik, simetri ekseni, simetri merkezi |
| movements | Verschiebung, Drehung (Zentrum Z), Spiegelung, Bildfigur $A'$ „A Strich“, Umlaufsinn | öteleme, döndürme (merkez **O**, also spiegel5), yansıma, görüntü $A'$ “A üssü”, dolaşım yönü |
| rectangle | Flächeninhalt $A$, Umfang $u$ | alan $A$, çevre $\text{Ç}$ (also rechteck5: "Ç = 20 cm", $\text{Ç} = 2 \cdot a + 2 \cdot b$) |
| area units | Ar, Hektar | ar (a), hektar (ha); dekar named once for Turkey |
| cuboid | Quader, Würfel, Ecken, Kanten, Flächen, Ansichten, Schrägbild, Netz | dikdörtgenler prizması, küp, köşe, ayrıt, yüz, üstten / önden / yandan görünüm, eğik görünüm, açınım |
| volume, surface | $V$, Oberflächeninhalt $O$ | hacim $V$, yüzey alanı **$A$** (also quader5: "A = 52 cm²", $A = 2 \cdot (ab + ac + bc)$); $A_A$, $A_B$ for two boxes |
| hollow measures | Liter l, Milliliter ml, Hektoliter hl | **L, mL, hL** (MEB) in the pages; einheiten5 shows only dm³ / cm³ |
| units | Größe, Maßzahl, Einheit, Einheitentreppe, Umrechnungszahl | büyüklük, sayı, birim, birimler merdiveni, dönüştürme sayısı; d, h, min, s stay (SI) |
| everyday | Fahrplan, Fermi-Aufgabe, Schulsportfest | tarife, Fermi sorusu, okul spor şenliği |
| numerals | Additionssystem, Stellenwertsystem, Zweier-, Fünfer-, Zwanzigersystem | toplamalı sistem, basamak değerli sistem, ikilik, beşlik, yirmilik sistem ($1011_2$ stays) |
| Egyptian, Maya | Strich, Fessel, Seil, Lotus (Finger, Kaulquappe); Punkt, Strich, Muschel | çizgi, kemer, ip, nilüfer (parmak, iribaş); nokta, çizgi, deniz kabuğu (also zahlschrift5) |
| Adam Ries | Linienbrett, Rechenpfennige, bündeln, Übertrag, „Nach Adam Ries(e)“ | çizgili hesap tahtası, hesap pulları, gruplamak, elde; the saying kept in German and explained |
| people | Lea, Lena, Mia, Ben, Paul, Tom, Tim, Max, Emil, Jana, Lisa, Emma, Ida, Ole, Pia | Ece, Elif, Zeynep, Burak, Kerem, Can, Emre, Mert, Ahmet, Selin, Nehir (Lisa and Emma, different chapters), Deniz, Yusuf, Defne; classes 5a, 5b → 5-A, 5-B |
| words with a vertical axis | OTTO, ANNA, TOM, UHU, MAMA | ATA, ANNE, OTO, MUM, TAVA (Turkish words, the same pattern: one word fails) |

## mathegy11lk-tr (GY 11 Leistungskurs, block tr-22)

Terms GY 11 LK (`mathegy11lk-tr`, block tr-22, 15.12.2026) added. About half of the German lines equal lines of mathegy11, mathe12lk
and mathe13lk (lb7-2) and kept their published Turkish (line by line from the parallel `<main>` parts); the rest is new in the terms
of tr-2, tr-3, tr-5, tr-6 and tr-9. The widgets use the same words (blocks in `gy11lk.js`, `gy11lk-vek.js`, `gy11lk-stoch.js`).

| German | Turkish |
|---|---|
| Nullvektor $\vec{o}$ | sıfır vektörü **$\vec{0}$** (Turkish school notation; mathegy11-tr kept $\vec{o}$), also in the widget `linabh3d` (phrase in `gy11lk-vek.js`) |
| Polynomdivision $(2x^2 + 3x - 1) : (x + 1)$ | polinom bölmesi $(2x^2 + 3x - 1) \div (x + 1)$; ratios keep the colon ($2 : 1$, $h : b$) |
| Grenzwertsätze · bestimmt divergent · Einschließung · ε-δ-Definition | limit kuralları · sonsuza ıraksar · sıkıştırma · ε-δ tanımı |
| Nahtstelle · Zwischenwertsatz · Sättigungsgrenze | birleşme noktası (tr-4) · ara değer teoremi · doyma sınırı |
| Ableitung nach Definition · linear approximieren · Schrittweite | tanımla türev · doğrusal yaklaşım · adım genişliği (tr-8) |
| Kapitel 1.5 „Steckbrief, Extremwerte, Regression“ | „Koşullar, ekstremumlar, regresyon“; Steckbrief = koşullardan fonksiyon (tr-2) |
| knickfrei · krümmungsruckfrei · Übergangsbogen · Spurwechsel | kırıksız (tr-7) · bükeylikte sıçrama olmadan · geçiş eğrisi · şerit değiştirme |
| Typ $(m,n)$ · verkettet · Verflechtung · ME | $m \times n$ boyutu · uyumlu (tr-9) · üretim zinciri · birim (phrase `' ME'` in `gy11lk.js`, as `bgy13lk.js`) |
| Drehmatrix · Drehachse · Drehung um die $z$-Achse | dönme matrisi (tr-5, the lines taken from mathe13lk lb7-2) · dönme ekseni · $z$ ekseni etrafında dönme (widget `drehraum`) |
| Fixpunkt · Fixpunktiteration · anziehend / abstoßend · Spinnennetz | sabit nokta · sabit nokta yinelemesi · çekici / itici · örümcek ağı (widget `fixpunkt`) |
| kontrahierend · Fixpunktsatz von Banach · Mittelwertsatz | büzen (dönüşüm) · Banach sabit nokta teoremi · ortalama değer teoremi |
| Zylinder- / Kugelkoordinaten · Polarkoordinaten · Länge / Breite · Oktant | silindirik / küresel koordinatlar · kutupsal koordinatlar · boylam / enlem · bölge (oktant) |
| $(r;\,\varphi;\,z)$, $(4;\,60^\circ;\,3)$ | $(r, \varphi, z)$, $(4, 60^\circ, 3)$; with a decimal comma $(5;\ 53{,}1^\circ;\ 7)$; widget `koordsys3d` by a rule in `gy11lk-vek.js` |
| Teilpunkt · Teilverhältnis · geschlossener Vektorzug · Koeffizientenvergleich | bölme noktası (tr-9) · bölme oranı · kapalı vektör zinciri · katsayıları karşılaştırmak |
| Mittenviereck · Satz von Varignon · Basis · Dimension | orta noktalar dörtgeni · Varignon teoremi · taban · boyut (widget `varignon3d`) |
| Koordinatenform · Durchstoßpunkt $S$ · First · Streichen (Geologie) | koordinat denklemi (tr-3) · kesişim noktası $K$ · mahya (tr-2) · doğrultu (widget `ebenelim`) |
| statistischer / Laplace’scher / axiomatischer Wahrscheinlichkeitsbegriff | istatistiksel / Laplace / aksiyomatik olasılık kavramı; Kolmogorow = Kolmogorov |
| Additionssatz · Pasch · Skatblatt: Herz, Bube | toplama kuralı · çift (tr-6) · 32 kartlık skat destesi (said once as a German card game): kupa, vale |
| Tabellenkalkulation `=GANZZAHL(6*ZUFALLSZAHL())+1` | Turkish Excel `=TAMSAYI(6*S_SAYI_ÜRET())+1` |
| Urne rot / blau / weiß, Pfade $rb$, $rrb$ | kırmızı / mavi / beyaz, dallar $km$, $kkm$; Kugel = top (tr-9) |
| $P_A(B)$ | $P(B \,\|\, A)$; lb4-2 says once that German books write $P_A(B)$ |
| krank $K$, $P_+(K)$, $P_{\overline{K}}(+)$ · defekt $D$ · Urne $U_1$ · $R_1$ (erste rot) | hasta $H$, $P(H \,\|\, +)$, $P(+ \,\|\, H')$ · kusurlu $K$ · torba $T_1$ (tr-4) · $K_1$ |
| Würfel: $G$ gerade, $V$ mindestens 4, $Z$ höchstens 2 | $A$ çift, $B$ en az 4, $C$ en çok 2 (Ç would clash with the solution set $\text{Ç}$) |
| Brille $B$ / linkshändig $L$ · Streaming $S$ / Podcast $Q$ · „Gratis“ $G$ | gözlük $G$ / solak $S$ · yayın platformu $Y$ / podcast $Q$ · “Bedava” $B$ |
| Ziegenproblem: Auto $A_i$, Moderator öffnet Tür 3 $M_3$ | araba $A_i$, sunucu 3. kapıyı açıyor $S_3$ |
| Pfad $TTNN$ (Treffer / Niete) · Geburtstagsproblem | $BBB'B'$ (tr-9) · doğum günü problemi (widget `geburtstag` in `gy11lk-stoch.js`) |
| Klausur 11/I · Probeklausur · Klausurtraining 11/II | yazılı sınav 11/I (tr-9) · deneme sınavı · yazılı sınav hazırlığı 11/II |
| chips: ÜBUNGSSEITEN · BEWEISEN · 3D · ERDKUGEL · GEOLOGIE · ABZÄHLEN | ALIŞTIRMA SAYFASI · İSPAT · 3B · YERKÜRE · JEOLOJİ · SAYMA |
| Wahlbereich 2 (kicker „KAPITEL W“) | seçmeli alan 2, “BÖLÜM S” (letter S, as tr-1) |
| Schottisches Café · Lemberg (Lwiw) · Krakau | İskoç Kafe · Lemberg (bugün Lviv) · Krakov |

## mathegy12lk-tr (GY 12 Leistungskurs, block tr-23)

Terms GY 12 LK (`mathegy12lk-tr`, block tr-23, 15.12.2026) added. About 85 % of the German lines equal `mathegy12` (Grundkurs)
or `mathe13lk` (lb5-2 ~ lb3-2, lb6 ~ lb4) and kept their published Turkish line by line; "Leistungskurs" is explained on the
start page with the wording of `mathegy12-tr`. The widgets use the same words.

| German | Turkish |
|---|---|
| lineare Substitution · Kettenregel rückwärts | doğrusal değişken değiştirme · geriye doğru zincir kuralı |
| Keplersche Fassregel · Simpsonregel · Abbruchregel · Parabelbögen | Kepler'in fıçı kuralı · Simpson kuralı · durdurma kuralı · parabol yayları; in capitals SIMPSON (a name keeps its Latin I) |
| Fehler sinkt etwa durch 16 (widget `simpson`) | “hata yaklaşık 16 kat küçülür” – "kat" avoids a case suffix after a number the widget computes |
| unbegrenzte Fläche · Grenzwert · Exponentialverteilung · Lebensdauer · Median | sınırsız alan · limit · üstel dağılım · ömür · medyan (widget `uneigentlich`: alt / üst sınır) |
| Gabriels Horn · Torricellis Körper | Gabriel'in borusu · Torricelli cismi |
| größter Sehwinkel · Additionstheorem (tan) | en büyük görüş açısı · toplam-fark formülü |
| Hessesche Normalform (HNF) · Abstand mit Vorzeichen | Hesse normal biçimi (HNB, as tr-5) · işaretli uzaklık |
| windschiefe Geraden · Lotfußpunkte $F$, $G$ · Hilfsebene | aykırı doğrular · dikme ayakları $F$, $G$ · yardımcı düzlem |
| Ebenenschar · Trägergerade · Ebenenbüschel | düzlem ailesi · taşıyıcı doğru · düzlem demeti |
| chip WIDGETS | ETKİLEŞİMLİ ARAÇ (as mathegy12-tr; mathe13lk-tr wrote ARAÇ) |
| labs Kursauftakt · Jahresausklang · Klausur 12/I, 12/II | DERS BAŞLANGICI · YIL SONU · 12/I, 12/II YAZILI SINAVI |
| Brötchen · Rugby · Statue auf dem Sockel | ekmek (as mathegy12-tr) · ragbi · kaide üzerindeki heykel |
| people | Lea, Max → Elif, Mert (as tr-8) |

## pruefung-tr (Prüfungstraining, blocks tr-24 Abitur and tr-24b BLF/Vergleichsarbeit)

Set by Tusi (tr-24, 16.12.2026; kapitel.js, start page, abi-*). Upper-secondary notation of section 1 ((2, 5), (1,5; 2), (1, 0, 2)
in 3D, [a, b], (a, b), $T$ / $G$, %30, $\text{Ç}$, $P(B \,|\, A)$, `\log`), letters of tr-2 / tr-3 (maximum $T$, minimum $D$,
büküm $B$; intersection $K$; apex $K$; ret bölgesi $R$). "Abitur", "BLF (Besondere Leistungsfeststellung)", "Vergleichsarbeit",
"Berufliches Gymnasium", "Gymnasium", "Grundkurs" (GK), "Leistungskurs" (LK) stay German, explained once on the start page
(Abitur compared with lise diploması + YKS as mathe12-tr). **The exam tasks keep the formal tone of the German exam ("Berechnen
Sie") as Turkish written exams write it: the -iniz imperative ("Hesaplayınız", "Gösteriniz", "Belirtiniz"); everything else says
"sen"** (start page: „Sorular sınav dilindedir, yani “hesaplayınız” biçimindedir“).

| German | Turkish |
|---|---|
| Prüfungstraining · Prüfung · Prüfungsformat | sınav hazırlığı · sınav · sınav formatı |
| Teil A · Teil B · Satz 1 (of a part A) | A kısmı · B kısmı · 1. set ("bölüm" is the chapter) |
| Aufgabe (exam task) · Teilaufgabe · Pflicht- / Wahlaufgabe · Ankreuzaufgabe · Kurzaufgabe | soru (band "SORU 1", data-teile "Soru 1") · alt soru · zorunlu / seçmeli soru · çoktan seçmeli soru · kısa soru |
| Bewertungseinheiten (BE) | puan ("25 puan", table head "puan") |
| Anforderungsbereich (AFB I, II, III) | düzey I, II, III; bands "DÜZEY I · UYGULAMA", "DÜZEY II · İLİŞKİLENDİRME", "DÜZEY III · DEĞERLENDİRME"; the German word named once on the start page |
| Operatoren: angeben, nennen · berechnen, bestimmen, ermitteln · zeigen, nachweisen · begründen · beurteilen · deuten · untersuchen | yönerge fiilleri: belirtiniz, yazınız · hesaplayınız, belirleyiniz, bulunuz · gösteriniz, kanıtlayınız · gerekçelendiriniz · değerlendiriniz · yorumlayınız · inceleyiniz |
| Hilfsmittel · ohne / mit Hilfsmitteln · Formelsammlung · Tabellen- und Formelsammlung · Zeichengeräte · Geodreieck | yardımcı araçlar · yardımcı araçsız / yardımcı araçlarla · formül kitapçığı · tablo ve formül kitapçığı · çizim araçları · gönye |
| Taschenrechner · GTR · CAS · MMS | hesap makinesi · grafik hesap makinesi · CAS (bilgisayar cebir sistemi) · MMS stays, explained once on the start page (mathematisches Mehrzwecksystem: grafik hesap makinesi ya da CAS) |
| Generalprobe · Werkzeugkasten · Merkkasten · Falle · Strategie | genel prova · araç kutusu · “akılda tut” kutusu · tuzak · strateji |
| Kennziffer · Lehrkraft · Notenskala · Note · Jahrgang | kod numarası · öğretmen · not ölçeği · not · yıl (sınav yılı) |
| e-Funktion · Funktionenschar · Ortskurve · Extremwertaufgabe · Steckbriefaufgabe | e fonksiyonu · fonksiyon ailesi · yer eğrisi · optimizasyon problemi · koşullardan fonksiyon problemi |
| Verflechtung · Rohstoffbedarf · Deckungsbeitrag · Technologiematrix · Leontief-Inverse | üretim zinciri · hammadde ihtiyacı · katkı payı · teknoloji matrisi · Leontief tersi (tr-5) |
| Walmdach · Gerätehaus · Gewächshaus | kırma çatı · bahçe kulübesi · sera |
| Peilen · Slipanlage · Tombola · Mensa · Raddampfer | kerteriz almak · tekne kızağı · çekiliş · yemekhane · çarklı vapur |

Fixed headings of every chapter (toc letters in brackets): Giriş (G) · Araç kutusu (A, short "Araçlar") · Soru 1–3 (1–3) · Özet (Ö) ·
Test (T); "BU BÖLÜM İÇİN GEREKENLER", "BUNLAR SORULUYOR", "ÖN KONTROL: BUNLARA İHTİYACIN VAR", "TEKRAR İÇİN", "FİKİR VE TUZAK", "AYNI
FİKİRLER, YENİ SAYILAR", "TUR 1", "SORU 1 · …" (Özet headings), "AKILDA TUT · …", "ETKİLEŞİMLİ · …", "YÖNTEM · …", "STRATEJİ · …",
"Tuzak:", kicker "BÖLÜM 2 · ABITUR · A KISMI · GK VE LK" (German capitals ABITUR, VERGLEICHSARBEIT, GYMNASIUM after wrap.py), "when":
"GK ve LK", "Yalnız LK", "Grundkurs", "10. sınıf", "BGY 11. sınıf". Footer of every chapter: „Doc Alvers Mathe-Labor · Matematik Sınav
Hazırlığı · Almanca kitabın Türkçe baskısı; 2021/22 ile 2024/25 arasındaki Saksonya Abitur ve BLF sınavlarının ve 11. sınıf
Vergleichsarbeit sınavlarının soru tiplerine göre.“ / „Tüm metinler, sorular ve şekiller özgün içeriktir. Orijinal sınavlar burada yer
almaz.“ **pruefung tr0** (`js/buch-tr/pruefung.js`): the data-teile words of beverteilung (A kısmı, Analiz, Geometri ya da cebir,
Olasılık, Soru 1–3) and the buttons of pruefungsuhr (Başlat by a rule, Duraklat, Sıfırla).

Decided in the Abitur chapters (tr-24); the figures (inline SVG) carry the same letters and words, replaced label by label:

| German | Turkish |
|---|---|
| Hochpunkt $H$ · Tiefpunkt $T$ · Wendepunkt $W$ | $T$ · $D$ · $B$ (tr-2), also in the SVG labels; a given point named $T(4 \mid -3)$ that turns out to be a minimum is $D(4, -3)$, the maximum it implies $T(0, 1)$ |
| Spitze $S$ · Schnittpunkt $S$ · Schwerpunkt | tepe köşesi $K$ ($ABCDK$, $BCK$) · kesişim noktası $K$ · ağırlık merkezi |
| Oberfläche $O(a)$ · Flächeneinheiten FE · Mengeneinheiten ME | yüzey alanı $A(a)$ (also the axis label) · birim kare · birim |
| Halbwertszeit $T$ | yarı ömür $T_{1/2}$ (tr-20) |
| Polynomdivision $(\ldots) : (x - 1)$ | $(\ldots) \div (x - 1)$ |
| Einheitsmatrix $E$, $(E - A \mid E)$ | birim matris $I$, $(I - A \,\|\, I)$ (tr-5); $\operatorname{Var}(X)$ → $V(X)$ |
| $R_i$, $Z_i$, $E_i$ · $M_{RZ}$, $M_{ZE}$, $M_{RE}$ · $re_{22}$ · $\vec k_v$, $\vec k_R$ | $H_i$, $A_i$, $S_i$ · $M_{HA}$, $M_{AS}$, $M_{HS}$ · $hs_{22}$ · $\vec k_d$, $\vec k_H$ (tr-5); product vector $\vec p$ |
| Ablehnungsbereich $\overline{A} = \{0;\,\dots;\,39\}$ · Annahmebereich $A$ | ret bölgesi $R = \{0, \ldots, 39\}$ (tr-3) · kabul bölgesi (no letter) |
| $P(X \leq 39 \mid p = 0{,}25)$ | “$p = 0{,}25$ için $P(X \leq 39)$” (no bar in the page text) |
| Schüler $S$ / Grillstand $G$ | öğrenci $\text{Ö}$ (written `\text{Ö}` like `\text{Ç}`) / mangal standı $M$ |
| App $E$ / Retoure $R$ | uygulama $U$ / geri gönderildi $G$ |
| Maß $M$ / dicht $D$ / Funktion $F$ | boyutlar uygun $B$ / sızdırmaz $S$ / fonksiyon uygun $F$ |
| rote / blaue Kugel $R$ / $B$ · Zulieferer $Z_i$ · schadhaft $S$ | kırmızı / mavi top $K$ / $M$ · tedarikçi $T_i$ · kusurlu $K$ (tr-4) |
| Losbude · Los · Glücksrad · Einsatz · Auszahlung | piyango standı · bilet · çarkıfelek · oyun bedeli · ödeme (tr-2) |
| Walmdach · Walmdreieck · First · Traufe · Pultdach · Gerätehaus · Zeltdach · Musikpavillon | kırma çatı · kırma üçgeni · mahya · saçak · tek eğimli çatı · bahçe kulübesi · çadır çatı · müzik köşkü |
| Akku-Handleuchte · Akkuzelle · Ladezyklus · Bakterienkultur · Radon (Bq je m³) | şarjlı el feneri · pil hücresi · şarj döngüsü · bakteri kültürü · radon (metreküp başına Bq) |
| Reinschriftbogen · 6 Uhr | temize çekme kâğıdı · saat 6 |
| people | none in the Abitur chapters |

**BLF and Vergleichsarbeit (Biruni, tr-24b, 16.12.2026).** The 9 blf-* and 9 va-* pages follow the terms and fixed headings of
tr-24 above (A kısmı, soru, puan, DÜZEY I · UYGULAMA …, Araç kutusu, the -iniz imperative in the tasks, the footer). Upper-secondary
notation of section 1 with `\div` for a division ($a^3 \div a^4$, $1080° \div 8$); ratios keep the colon ($3 : 12$); four-digit numbers
plain ($4914$), longer ones with a dot ($240.000$, $169.810$); litres $\mathrm{L}$, $\mathrm{hL}$; the p-q steps rewritten to
$\Delta = b^2 - 4ac$ (answers unchanged); German grades said once on blf-ueberblick (1 en iyi, 4 hâlâ geçer). No dictionary entry
was needed: every widget of these pages was Turkish already (tr-12, tr-13, tr-20, tr-24 tr0).

| German | Turkish |
|---|---|
| Scheitel $S$, $S'$ · $S_y$ · Schnittpunkt $S$ · Pyramidenspitze $S$ · Turmspitze $S$ | $T$, $T'$ · $K_y$ · $K$ · $K$ · kulenin tepesi $T$ (also the SVG labels); the roots as points keep $N$, $N_1$, $N_2$ |
| $h_s$ · Kegelmantel $M = \pi r s$ · Mantellinie | $h_y$ · $A_y = \pi r s$ · ana doğru $s$ |
| Gewinnlos / Niete $G$ / $N$ | kazanan bilet **K** / boş bilet **B** (trees of va-teila, va-stochastik) |
| Frauenkirche / anderes Motiv $F$ / $A$ | $F$ / diğer motif **D** |
| Mensa $M$ / zufrieden $Z$, $\overline{M}$ | yemekhanede düzenli yer **Y** / memnun **M**, $Y'$, $M'$; in the two SVG tables the drawn bar stays in place but is not drawn (`stroke="none"`, same geometry for geo.mjs), the apostrophe is in the label |
| Engel / Bergmann $E$ / $B$ (Erzgebirge figures) | melek **M** / madenci **D** (M is taken; the caption names both) |
| rote / blaue Kugel $r$ / $b$ · Erwachsene, ermäßigt, Kinder $e$, $r$, $k$ | $k$ / $m$ · erişkin $e$, indirimli $i$, çocuk $k$ |
| Grundwert $G = \frac{W}{p}$ | ana değer $A = \frac{Y}{p}$ ($p$ as a decimal) |
| Lostrommel · Losbude · Tombola des Schulfests | çekiliş kutusu · çekiliş standı · okul şenliği çekilişi |
| Höhenwinkel · Öffnungswinkel (Kegel / Kamera) · Steigung in % · Peilung | yükselme açısı · tepe açısı / görüş açısı · yüzde eğim · kerteriz |
| Riesenrad · Gondel · Einstieg · Springbrunnen · Düse · Wasserstrahl | dönme dolap · kabin · biniş yeri · fıskiye · fıskiye ağzı · su hüzmesi |
| Gewächshaus · Folie · Glasdach · Eiswaffel · Turmdach · Kupferblech | sera · naylon · cam çatı · dondurma külahı · kule çatısı · bakır levha |
| Brückenbogen · Stütze · Fahrbahn · Hochwasser · Bordwand · Ausflugsschiff | köprü kemeri · dikme · yol · taşkın · borda · gezi gemisi |
| Slipanlage · Talsperre · Fahrmischer · Eimer · Boje · Anlegestelle · Bootsverleih | tekne kızağı · baraj · beton mikseri · kova · şamandıra · iskele · tekne kiralama |
| Raddampfer · Futterküche · Eiweiß, Fett, Ballaststoffe · Tierärztin | çarklı vapur · yem mutfağı · protein, yağ, lif · veteriner hekim |
| Cityrad · E-Bike · Lastenrad · Stellplatz | şehir bisikleti · elektrikli bisiklet · yük bisikleti · park yeri |
| Glühwein · Schwibbogen · Weihnachtspyramide · Striezelmarkt | sıcak şarap (Glühwein) · mum kemeri (Schwibbogen) · Noel piramidi · Striezelmarkt (Noel pazarı, name kept) |
| Freizeitbad · Rutsche · Chlorgehalt · Grundstück · Fahrradschloss · Skatblatt | su parkı · kaydırak · klor miktarı · arsa · bisiklet kilidi · 32 kartlık skat destesi (bir Alman kart oyunu) |
| Schülervertretung · Stadtrat · Wanderkarte · Festung Königstein · Schloss Moritzburg | öğrenci meclisi · belediye meclisi üyesi · yürüyüş haritası · Königstein Kalesi · Moritzburg Şatosu |
| headings | STRATEJİ · ÇOKTAN SEÇMELİ · SAATİN · 65 DAKİKA · AKILDA TUT · BÖYLE İLERLERSİN · AKILDA TUT · HESAP MAKİNESİZ BİLİNMESİ GEREKENLER; widget boxes PARABOL ATÖLYESİ, SİNÜS ATÖLYESİ, ÜÇGEN ÇÖZÜCÜ, KONİDEKİ ÜÇGEN, GAUSS ATÖLYESİ, AĞAÇ DİYAGRAMI ATÖLYESİ, DÖRT GÖZLÜ TABLO ANTRENÖRÜ, $a^x = b$ DENKLEMİNİ ÇÖZ |
| SVG axis labels | x in m → x (m), t in min → t (dk), t in h → t (sa), T in °C → T (°C) |
| links „ZUM WIEDERHOLEN“ | to the Turkish editions, the Turkish chapter title in capitals, „Matematik GY 9 · Bölüm 1.1“ |
| people | Lena → Elif, Tom → Can |
