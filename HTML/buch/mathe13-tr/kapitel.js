/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Berufliches Gymnasium 13" (buch/mathe13/), in
 * the order of the school year (Stoffverteilungsplan svp/mathe/mathe13.html: LB 3 → LB 4 → Wahlpflicht 1 → LB 6 →
 * Abiturvorbereitung; Grundkurs, Abiturjahrgang). Book tr-3 (13.12.2026), the sibling of mathe12-tr. Terms as in
 * tools/buch-tr/sozluk.md. Single source for the table of contents (index.html) and the previous/next cards at the end of
 * every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Berufliches Gymnasium 13',
    short: 'Matematik 13',
    lang: 'tr',
    druck: false,
    description: "Berufliches Gymnasium (Almanya'da mesleki ağırlıklı bir lise türü) 13. sınıf için etkileşimli matematik ders kitabı, Saksonya: integral hesabı, anlamlılık testleriyle çıkarımsal istatistik, uzayda doğruların ve düzlemlerin analitik geometrisi, başka uygulamalar ve Abitur'a hazırlık bölümü; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'İlkel fonksiyonlar',
          sub: 'Geriye doğru türev, belirsiz integral, integral alma kuralları', when: 'Ağustos · Eylül', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Belirli integral',
          sub: 'Değişim hızından toplam miktar, özellikler, temel teorem', when: 'Eylül', ustd: 8 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Alanlar',
          sub: 'Grafik ile x ekseni arasında, iki grafik arasında', when: 'Eylül sonu · Ekim', ustd: 8 },
        { file: 'lb3-4.html', lb: 'Öğrenme alanı 3', k: '3.4', title: 'Sayısal integral ve uygulamalar',
          sub: 'Dikdörtgen ve yamuk yöntemi, karışık problemler', when: 'Ekim · Kasım', ustd: 8 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Evren ve örneklem',
          sub: 'Tahmin ve test, örneklem ortalaması ve örneklem varyansı', when: 'Kasım', ustd: 4 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Anlamlılık testleri',
          sub: 'Hipotezler, ret bölgesi, I. ve II. tip hata', when: 'Kasım · Aralık', ustd: 8 },
        { file: 'wp1-1.html', lb: 'Seçmeli alan 1', k: 'S.1', title: 'Doğrular ve düzlemler',
          sub: 'Parametrik denklemler, vektörel çarpımla normal vektör', when: 'Aralık', ustd: 8 },
        { file: 'wp1-2.html', lb: 'Seçmeli alan 1', k: 'S.2', title: 'Koordinat denklemi ve konum ilişkileri',
          sub: 'Nokta, doğru, düzlem: konum, kesişim noktaları, eksen noktaları', when: 'Ocak', ustd: 8 },
        { file: 'wp1-3.html', lb: 'Seçmeli alan 1', k: 'S.3', title: 'Kesişme açıları, prizmalar ve piramitler',
          sub: 'Doğrular ve düzlemler arasındaki açı, yüzey alanları ve hacimler', when: 'Ocak', ustd: 4 },
        { file: 'lb6.html', lb: 'Öğrenme alanı 6', k: '6', title: 'Başka uygulamalar',
          sub: 'Fonksiyon aileleri, denklem sistemlerinde parametre, maliyet ve kâr, uzaklıklar', when: 'Ocak sonu · Şubat', ustd: 8 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: "Abitur'a hazır",
          sub: "Üç yılın tamamından kontrol listeleri ve Abitur biçiminde alıştırmalar", when: 'Şubat · Nisan', ustd: 0 }
    ]
};
