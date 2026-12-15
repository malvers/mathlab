/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 8" (buch/mathegy8/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathegy8.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book tr-12 (15.12.2026): terms and the ortaokul notation as in tools/buch-tr/sozluk.md,
 * sections mathegy6-tr, mathegy7-tr and mathegy8-tr. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 8',
    short: 'Matematik GY 8',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren bir okul türü) 8. sınıf için etkileşimli matematik ders kitabı, Saksonya: cebirsel ifadeler ve işlem ağaçları, özdeşlikler, denklemler ve eşitsizlikler, rastgele deneyler, olasılık ve ağaç diyagramları, fonksiyonlar ve doğrusal fonksiyonlar, doğrusal denklem sistemleri, homoteti ve benzerlik, problem çözme stratejileri ve rastgele sayılarla simülasyon; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Değişkenler ve cebirsel ifadeler',
          sub: 'Ad, değer ve anlam, işlem ağaçları, benzer terimleri toplamak, çarpımı açmak, ortak paranteze almak', when: 'Ağustos · Eylül', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Özdeşlikler ve denklemler',
          sub: 'Üç özdeşlik, birinci dereceden denklemler, CAS, eşitsizlikler', when: 'Eylül', ustd: 12 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Rastgele deneyler ve olasılık',
          sub: 'Çıktılar ve olaylar, Venn şemaları, göreli sıklık, eş olasılıklı (Laplace) deneyler', when: 'Kasım', ustd: 16 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Çok aşamalı deneyler ve sayma',
          sub: 'Torba modeli, ağaç diyagramı, dal kuralları, çarpma yoluyla sayma, simülasyon', when: 'Aralık', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Fonksiyonlar ve özellikleri',
          sub: 'Tek değerli eşlemeler, gösterim biçimleri, tanım ve görüntü kümesi, monotonluk, ekstremumlar, simetri', when: 'Ocak', ustd: 8 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Doğrusal fonksiyonlar',
          sub: 'Eğim ve fark oranı, kökler, doğru denklemleri, doğrusal regresyon', when: 'Ocak · Şubat', ustd: 12 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Doğrusal denklem sistemleri',
          sub: 'Grafikle ve hesapla çözmek, çözülebilirlik, modelleme', when: 'Mart', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Homoteti',
          sub: 'Homoteti merkezi ve homoteti oranı, çizim, açıların korunması, uzunlukların oranı', when: 'Nisan', ustd: 8 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Benzerlik',
          sub: 'AA benzerlik teoremi, yardımcı şekiller, yükseklik ölçmek, uzunluklar, alanlar ve hacimler', when: 'Nisan · Mayıs', ustd: 12 },
        { file: 'lb5.html', lb: 'Öğrenme alanı 5', k: '5', title: 'Problem çözme stratejileri',
          sub: 'İleriye ve geriye doğru çalışmak, çözüm planları, çözüm yollarını sunmak', when: 'Mayıs', ustd: 4 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Rastgele sayılarla simülasyon',
          sub: 'Rastgele sayılar, Monte Carlo yöntemi, keçi problemi, çıkartma albümü', when: 'Mayıs · Haziran', ustd: 8 }
    ]
};
