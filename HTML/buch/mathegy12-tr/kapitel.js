/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 12" (Grundkurs, buch/mathegy12/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12.html: LB 5 → Wahlbereich 5 → LB 6 → LB 7 → LB 8
 * → Abitur). Book tr-8 (13.12.2026). Terms and the Turkish school notation as in tools/buch-tr/README.md and sozluk.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 12',
    short: 'Matematik GY 12',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren lise türü) 12. sınıf Grundkurs (temel düzey ders) için etkileşimli matematik ders kitabı, Saksonya: ilkel fonksiyon bulmaktan iki grafik arasındaki alanlara integral hesabı, sayısal integral, tahmin ve anlamlılık testleri, gerçek 3B'de uzayda uzaklıklar ve açılar, ekstremal uzaklıklar, yansımalar, fonksiyon ve doğru aileleri ve Abitur'a hazırlık; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb5-1.html', lb: 'Öğrenme alanı 5', k: '5.1', title: 'İlkel fonksiyonlar ve integral alma',
          sub: 'Türevin tersi, temel integraller, integral alma kuralları, doğrusal bileşkeler, CAS', when: 'Ağustos · Eylül', ustd: 12 },
        { file: 'lb5-2.html', lb: 'Öğrenme alanı 5', k: '5.2', title: 'Belirli integral',
          sub: 'Değişim hızlarından miktar, üst ve alt toplamlar, özellikler, temel teorem, integral fonksiyonu', when: 'Eylül', ustd: 8 },
        { file: 'lb5-3.html', lb: 'Öğrenme alanı 5', k: '5.3', title: 'Alanlar',
          sub: 'Grafik ile x ekseni arasında, iki grafik arasında, bilinmeyen sınırlar, uygulama problemleri', when: 'Eylül · Ekim', ustd: 8 },
        { file: 'wb5.html', lb: 'Seçmeli alan 5', k: 'S', title: 'Sayısal integral',
          sub: 'İntegral hesabının tarihi, dikdörtgen ve yamuk yöntemi, doğruluk', when: 'Ekim · Kasım', ustd: 8 },
        { file: 'lb6.html', lb: 'Öğrenme alanı 6', k: '6', title: 'Çıkarımsal istatistik',
          sub: 'Örneklemler, oranların tahmini, ortalama ve varyans, tek ve çift yönlü anlamlılık testleri', when: 'Kasım', ustd: 12 },
        { file: 'lb7-1.html', lb: 'Öğrenme alanı 7', k: '7.1', title: 'İç çarpım, vektörel çarpım ve normal biçim',
          sub: 'Açı ve izdüşüm, dik vektör ve alan, normal biçim ve koordinat biçimi', when: 'Aralık', ustd: 8 },
        { file: 'lb7-2.html', lb: 'Öğrenme alanı 7', k: '7.2', title: 'Kesişme açıları',
          sub: 'Doğru ile doğru, doğru ile düzlem, düzlem ile düzlem, cisimlerde eğim açıları', when: 'Ocak', ustd: 8 },
        { file: 'lb7-3.html', lb: 'Öğrenme alanı 7', k: '7.3', title: 'Uzaklıklar',
          sub: 'Nokta ile nokta, dikme ayağı, noktanın düzleme uzaklığı, Hesse normal biçimi, uygulamalar', when: 'Ocak', ustd: 8 },
        { file: 'lb8-1.html', lb: 'Öğrenme alanı 8', k: '8.1', title: 'Ekstremal uzaklıklar ve yansımalar',
          sub: 'Uzaklık fonksiyonu, nokta ve doğru, nokta ve eğri, noktaya ve düzleme göre yansıma, en kısa yollar', when: 'Şubat', ustd: 8 },
        { file: 'lb8-2.html', lb: 'Öğrenme alanı 8', k: '8.2', title: 'Alanlar ve aileler',
          sub: 'Üç yoldan alanlar, fonksiyon aileleri ve yer eğrileri, doğru aileleri, bağlantılı problemler', when: 'Mart', ustd: 12 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: "Abitur'a hazır",
          sub: '11. ve 12. sınıftan kontrol listeleri, hata tuzakları ve Abitur biçiminde alıştırmalar', when: 'Nisan', ustd: 0 }
    ]
};
