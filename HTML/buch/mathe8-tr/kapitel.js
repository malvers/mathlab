/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Oberschule 8" (buch/mathe8/, Realschulbildungsgang),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathe8.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → LB 6 →
 * Wahlpflichtbereich 1; 4 Ustd./week, 100 + 8 Ustd.). Book tr-17 (15.12.2026): terms and the ortaokul notation as in
 * tools/buch-tr/sozluk.md, sections mathegy6-tr, mathegy7-tr, mathegy8-tr and mathe8-tr. Single source for the table of
 * contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Oberschule 8',
    short: 'Matematik OS 8',
    lang: 'tr',
    druck: false,
    description: "Oberschule (Saksonya'da 5. sınıftan 10. sınıfa kadar süren bir okul türü) 8. sınıf, Realschule yolu için etkileşimli matematik ders kitabı: cebirsel ifadeler ve dönüşümler, birinci dereceden denklemler ve formüller, fonksiyonlar, doğrusal fonksiyonlar ve tarife karşılaştırmalı denklem sistemleri, çember ve Thales teoremi, dik dairesel silindir, benzerlik ve homoteti, ağaç diyagramlı rastgele deneyler, kira, elektrik ve yapı masraflarıyla günlük hayatta matematik ve bisiklet; denemek için etkileşimli araçlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Cebirsel ifadeler ve dönüşümler',
          sub: 'İfadenin değeri ve formüller, benzer terimleri toplamak, parantezleri kaldırmak, çarpımı açmak ve ortak paranteze almak', when: 'Ağustos · Eylül', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Birinci dereceden denklemler ve formüller',
          sub: 'Denk dönüşümler, çözümü olmayan ya da sonsuz çözümlü denklemler, formülde bir harfi yalnız bırakmak, sözel problemler', when: 'Eylül', ustd: 8 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Fonksiyonlar',
          sub: 'Tek değerli eşleme, girdi ve fonksiyon değeri, tanım ve görüntü kümesi, doğru orantılı fonksiyonlar', when: 'Ekim', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Doğrusal fonksiyonlar',
          sub: 'y = m · x + n, eğim ve y eksenini kestiği yer, kökler, iki noktadan doğru denklemi', when: 'Kasım', ustd: 8 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Doğrusal denklem sistemleri',
          sub: 'Grafikle ve hesapla çözmek, çözülebilirlik, tarife ve fiyat karşılaştırmaları', when: 'Kasım · Aralık', ustd: 10 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Çember ve daire',
          sub: 'Çember ve doğru, Thales teoremi, çevre ve alan, π sayısı, daire halkası', when: 'Aralık · Ocak', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Dik dairesel silindir',
          sub: 'Açınım, görünümler ve eğik görünüm, dik dairesel silindirlerin ve içi boş silindirlerin yüzey alanı, hacmi ve kütlesi', when: 'Ocak', ustd: 6 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Benzerlik',
          sub: 'Homoteti ve ölçek, AA benzerlik teoremi, uzunluklar, alanlar ve hacimler, eşlik', when: 'Mart', ustd: 14 },
        { file: 'lb5.html', lb: 'Öğrenme alanı 5', k: '5', title: 'Rastgele olaylar',
          sub: 'Simülasyon, ağaç diyagramı ve dal kuralları, geri koyarak ve geri koymadan, sayma', when: 'Nisan', ustd: 14 },
        { file: 'lb6.html', lb: 'Öğrenme alanı 6', k: '6', title: 'Günlük hayatta matematik',
          sub: 'Kira ve yan giderler, elektrik ve su faturası, yapı masrafları, teklifleri ve faizleri karşılaştırmak', when: 'Mayıs · Haziran', ustd: 12 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Bisiklet',
          sub: 'İnç ve lastik ölçüsü, tekerleğin çevresi, vites oranı, pedal frekansı ve hız', when: 'Haziran', ustd: 8 }
    ]
};
