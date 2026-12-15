/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 12 · Leistungskurs" (buch/mathegy12lk/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12lk.html: LB 5 → Wahlbereich 5 → LB 6 → LB 7 → LB 8
 * → LB 9 → Abitur; 5 Ustd./week). Book tr-23 (15.12.2026). Terms and the Turkish school notation as in tools/buch-tr/README.md
 * and sozluk.md. Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter.
 * No print edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 12 · Leistungskurs',
    short: 'Matematik GY 12 LK',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren lise türü) 12. sınıf Leistungskurs (ileri düzey ders) için etkileşimli matematik ders kitabı, Saksonya: integral fonksiyonu, temel teorem ve gerçek 3B'de dönel cisimlerle integral hesabı, Simpson'a kadar sayısal integral, normal dağılımlı rastgele değişkenler ve De Moivre-Laplace, tahmin ve anlamlılık testleri, Hesse normal biçimi ve aykırı doğrularla uzayda uzaklıklar ve açılar, ekstremumlar, yansımalar, sınırsız alanlar, aileler ve yer eğrileri ve Abitur'a hazırlık; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb5-1.html', lb: 'Öğrenme alanı 5', k: '5.1', title: 'İlkel fonksiyonlar ve integral alma',
          sub: 'Türevin tersi, temel integraller, doğrusal değişken değiştirme, CAS ile bileşke fonksiyonlar', when: 'Ağustos · Eylül', ustd: 15 },
        { file: 'lb5-2.html', lb: 'Öğrenme alanı 5', k: '5.2', title: 'Belirli integral ve temel teorem',
          sub: 'Değişim hızlarından miktar, fiziksel büyüklükler, Riemann toplamları, özellikler, integral fonksiyonu, ispatıyla temel teorem', when: 'Eylül', ustd: 10 },
        { file: 'lb5-3.html', lb: 'Öğrenme alanı 5', k: '5.3', title: 'Alanlar ve dönel cisimler',
          sub: 'Grafik ile x ekseni arasında ve iki grafik arasında alan, x ekseni etrafında dönmede hacim, koni ve kürenin formülleri', when: 'Ekim', ustd: 10 },
        { file: 'wb5.html', lb: 'Seçmeli alan 5', k: 'S', title: 'Sayısal integral',
          sub: "İntegral hesabının tarihi, dikdörtgen ve yamuk yöntemi, Kepler'in fıçı kuralı, Simpson, yöntemlerin karşılaştırılması", when: 'Kasım', ustd: 10 },
        { file: 'lb6.html', lb: 'Öğrenme alanı 6', k: '6', title: 'Normal dağılımlı rastgele değişkenler',
          sub: 'Gauss çan eğrisi, yoğunluk ve dağılım fonksiyonu, beklenen değer ve standart sapma, σ kuralları, De Moivre-Laplace', when: 'Kasım', ustd: 10 },
        { file: 'lb7.html', lb: 'Öğrenme alanı 7', k: '7', title: 'Çıkarımsal istatistik',
          sub: 'Örneklemler, oranların tahmini, ortalama ve varyans, tek ve çift yönlü anlamlılık testleri, istatistiksel güven', when: 'Aralık', ustd: 15 },
        { file: 'lb8-1.html', lb: 'Öğrenme alanı 8', k: '8.1', title: 'İç çarpım, vektörel çarpım ve Hesse normal biçimi',
          sub: 'Açı ve izdüşüm, dik vektör ve alan, normal biçim ve koordinat biçimi, doğru ve düzlem için Hesse normal biçimi', when: 'Ocak', ustd: 10 },
        { file: 'lb8-2.html', lb: 'Öğrenme alanı 8', k: '8.2', title: 'Kesişme açıları',
          sub: 'Doğru ile doğru, doğru ile düzlem, düzlem ile düzlem, cisimlerde eğim açıları', when: 'Ocak', ustd: 5 },
        { file: 'lb8-3.html', lb: 'Öğrenme alanı 8', k: '8.3', title: 'Uzaklıklar',
          sub: 'Nokta ile nokta, nokta ile düzlem, doğru ile düzlem, düzlem ile düzlem, nokta ile doğru, aykırı doğrular', when: 'Şubat', ustd: 10 },
        { file: 'lb9-1.html', lb: 'Öğrenme alanı 9', k: '9.1', title: 'Ekstremal uzaklıklar, açılar ve yansımalar',
          sub: 'Uzaklık fonksiyonu, nokta ve eğri, en büyük görüş açısı, noktaya ve düzleme göre yansıma, en kısa yollar', when: 'Şubat · Mart', ustd: 10 },
        { file: 'lb9-2.html', lb: 'Öğrenme alanı 9', k: '9.2', title: 'Alanlar, yoğunluk, aileler ve yer eğrileri',
          sub: 'Üç yoldan alanlar, sınırsız alanlar, yoğunluk ve olasılık, fonksiyon aileleri, yer eğrileri, doğru ve düzlem aileleri', when: 'Mart', ustd: 10 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: "Abitur'a hazır",
          sub: "11. ve 12. sınıftan kontrol listeleri, hata tuzakları ve Leistungskurs Abitur'u biçiminde alıştırmalar", when: 'Nisan', ustd: 0 }
    ]
};
