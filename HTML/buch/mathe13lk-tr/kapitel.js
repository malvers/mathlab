/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Berufliches Gymnasium 13 · Leistungskurs"
 * (buch/mathe13lk/), in the order of the school year (Lehrplan Berufliches Gymnasium Mathematik, Sachsen, version 2026,
 * Leistungskurs Jahrgangsstufe 13: LB 3 → LB 4 → LB 5 → Wahlpflicht 1 or Wahlpflicht 2 → LB 7 → Abiturvorbereitung).
 * Book tr-5 (13.12.2026), the sibling of mathe13-tr and mathe12lk-tr. Terms and the Turkish school notation as in
 * tools/buch-tr/README.md and sozluk.md. Single source for the table of contents (index.html) and the previous/next cards
 * at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Berufliches Gymnasium 13 · Leistungskurs',
    short: 'Matematik 13 LK',
    lang: 'tr',
    druck: false,
    description: "Berufliches Gymnasium (Almanya'da mesleki ağırlıklı bir lise türü) 13. sınıf Leistungskurs (ileri düzey ders) için etkileşimli matematik ders kitabı, Saksonya: temel teorem ve dönel cisimlerle integral hesabı, normal dağılımlı rastgele değişkenler, istatistiksel çıkarım, iki seçmeli alan – uzayda doğrular ve düzlemler ya da Leontief modeli ve popülasyon modelleriyle matrisler –, başka uygulamalar ve Abitur'a hazırlık bölümü; laboratuvarlar, simülasyonlar, 3B grafikler ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'İlkel fonksiyonlar',
          sub: 'Geriye doğru türev, doğrulama, integral alma kuralları, 1/x ve ln|x|, CAS', when: 'Ağustos · Eylül', ustd: 10 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Belirli integral ve temel teorem',
          sub: 'Değişim hızından elde edilen miktar, özellikler, integral fonksiyonu, ispatıyla temel teorem', when: 'Eylül', ustd: 10 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Alanlar',
          sub: 'Grafik ile x ekseni arasında, iki grafik arasında, parametreli alanlar', when: 'Ekim', ustd: 8 },
        { file: 'lb3-4.html', lb: 'Öğrenme alanı 3', k: '3.4', title: 'Sayısal integral ve dönel cisimler',
          sub: 'Dikdörtgen ve yamuk yöntemi, x ekseni etrafında dönmede hacim', when: 'Ekim · Kasım', ustd: 10 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Normal dağılımlı rastgele değişkenler',
          sub: 'Çan eğrisi, yoğunluk ve dağılım fonksiyonu, beklenen değer, standart sapma, σ kuralları', when: 'Kasım', ustd: 12 },
        { file: 'lb5-1.html', lb: 'Öğrenme alanı 5', k: '5.1', title: 'Evren ve örneklem',
          sub: 'Tahmin ve test, örneklem ortalaması ve örneklem varyansı', when: 'Aralık', ustd: 5 },
        { file: 'lb5-2.html', lb: 'Öğrenme alanı 5', k: '5.2', title: 'Anlamlılık testleri',
          sub: 'Tek ve çift yönlü testler, ret bölgesi, I. ve II. tip hata, istatistiksel güven', when: 'Aralık · Ocak', ustd: 10 },
        { file: 'wp1-1.html', lb: 'Seçmeli alan 1', k: 'S1.1', title: 'Doğrular ve düzlemler',
          sub: 'Parametrik denklemler, vektörel çarpım, koordinat denklemi, Hesse normal biçimi', when: 'Ocak', ustd: 9 },
        { file: 'wp1-2.html', lb: 'Seçmeli alan 1', k: 'S1.2', title: 'Konum ilişkileri ve kesişme açıları',
          sub: 'Nokta, doğru, düzlem: kesişim kümeleri, iz noktaları, iz doğruları, kesişme açıları', when: 'Ocak · Şubat', ustd: 9 },
        { file: 'wp1-3.html', lb: 'Seçmeli alan 1', k: 'S1.3', title: 'Uzaklıklar, prizmalar ve piramitler',
          sub: 'Nokta–düzlem, doğru–düzlem, düzlem–düzlem uzaklığı, yüzey alanı ve hacim', when: 'Şubat', ustd: 7 },
        { file: 'wp2-1.html', lb: 'Seçmeli alan 2', k: 'S2.1', title: 'Matris çarpımı ve ters matris',
          sub: 'Matris çarpımı, birim matris, ters matris, ters matrisle denklem sistemleri', when: 'Ocak', ustd: 8 },
        { file: 'wp2-2.html', lb: 'Seçmeli alan 2', k: 'S2.2', title: 'Üretim ilişkileri ve Leontief modeli',
          sub: 'Gozinto grafları, çok aşamalı üretim, maliyet hesabı, girdi-çıktı analizi', when: 'Ocak · Şubat', ustd: 9 },
        { file: 'wp2-3.html', lb: 'Seçmeli alan 2', k: 'S2.3', title: 'Popülasyon modelleri',
          sub: 'Geçiş matrisleri, matrislerin kuvvetleri, limit matris ve sabit vektör, döngüsel gelişim', when: 'Şubat', ustd: 8 },
        { file: 'lb7-1.html', lb: 'Öğrenme alanı 7', k: '7.1', title: 'Bikuadratik denklemler ve fonksiyon aileleri',
          sub: 'Değişken değiştirme, aileler, parametre ve çözüm sayısı, yer eğrileri', when: 'Şubat · Mart', ustd: 8 },
        { file: 'lb7-2.html', lb: 'Öğrenme alanı 7', k: '7.2', title: 'Uzayda ve ekonomide parametreler ve ekstremumlar',
          sub: 'Parametreli denklem sistemleri, dönme matrisleri, en kısa uzaklıklar, maliyet, gelir ve kâr', when: 'Mart', ustd: 7 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: "Abitur'a hazır",
          sub: "Leistungskurs'un 11, 12 ve 13. sınıflarından kontrol listeleri, hata tuzakları ve Abitur biçiminde alıştırmalar", when: 'Mart · Nisan', ustd: 0 }
    ]
};
