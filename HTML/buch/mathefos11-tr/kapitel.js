/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Fachoberschule 11" (buch/mathefos11/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathefos11.html: LB 1 → LB 2 → Wahlbereich 2, then the outlooks of
 * Wahlbereich 1 and 3; 3 Ustd./week). Book tr-6 (13.12.2026). Terms and the Turkish school notation as in
 * tools/buch-tr/README.md and sozluk.md. Single source for the table of contents (index.html) and the previous/next cards at
 * the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Fachoberschule 11',
    short: 'Matematik FOS 11',
    lang: 'tr',
    druck: false,
    description: "Fachoberschule (Almanya'da meslek alanına yönelik bir okul türü) 11. sınıf için etkileşimli matematik ders kitabı, Saksonya: ifadeler ve formüller, doğrusal ve ikinci dereceden fonksiyonlar, denklemler, eşitsizlikler ve denklem sistemleri, polinom fonksiyonlar, olasılık, sayma ve Bernoulli dizileri, finans matematiği ile karmaşık sayılara ve anahtarlama cebirine ileri bakış; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Sayılar, ifadeler ve formüller',
          sub: 'Sayı kümeleri, formül dönüştürme, mutlak değer, özdeşlikler, yüzdeler, üslü ifadeler', when: 'Ağustos · Eylül', ustd: 6 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Fonksiyonlar ve doğrusal fonksiyonlar',
          sub: 'Fonksiyon kavramı, eğim ve y eksenini kestiği nokta, doğru denklemleri, eğim açısı', when: 'Eylül', ustd: 9 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Doğrusal denklemler ve eşitsizlikler',
          sub: 'Denk dönüşümler, çözüm kümeleri, kesirli denklemler', when: 'Ekim', ustd: 6 },
        { file: 'lb1-4.html', lb: 'Öğrenme alanı 1', k: '1.4', title: 'Doğrular ve doğrusal denklem sistemleri',
          sub: 'Parametreler, doğruların birbirine göre durumu, üç çözüm yöntemi, uygulamalar', when: 'Kasım', ustd: 9 },
        { file: 'lb1-5.html', lb: 'Öğrenme alanı 1', k: '1.5', title: 'İkinci dereceden fonksiyonlar ve denklemler',
          sub: 'Tepe noktası biçimi ve genel biçim, kök formülü, Vieta formülleri', when: 'Aralık', ustd: 6 },
        { file: 'lb1-6.html', lb: 'Öğrenme alanı 1', k: '1.6', title: 'Ismarlama paraboller',
          sub: 'Doğrusal çarpanlar, koşullardan fonksiyon denklemi, durum ayrımlı parametreler', when: 'Ocak', ustd: 6 },
        { file: 'lb1-7.html', lb: 'Öğrenme alanı 1', k: '1.7', title: 'Polinom fonksiyonlar',
          sub: 'Doğrusal çarpanlara ayırma, değişken değiştirme, katlılık, grafiğin gidişi', when: 'Ocak', ustd: 3 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Rastlantı ve olasılık',
          sub: 'Çıktılar ve olaylar, büyük sayılar yasası, Laplace, olayları birleştirmek', when: 'Şubat · Mart', ustd: 9 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Çok aşamalı rastgele deneyler',
          sub: 'Bağımsızlık, ağaç diyagramları ve dal kuralları, uygulamalar', when: 'Mart', ustd: 9 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Sayma, torba modeli ve Bernoulli dizileri',
          sub: 'Saymanın temel ilkesi, permütasyon, sıralı seçim, kombinasyon, Bernoulli formülü', when: 'Nisan', ustd: 12 },
        { file: 'wb2.html', lb: 'Seçmeli alan 2', k: 'S', title: 'Finans matematiği',
          sub: 'Bileşik faiz, birikim planları, eşit anaparalı ve eşit taksitli geri ödeme', when: 'Mayıs', ustd: 6 },
        { file: 'exkurse.html', lb: 'İleri bakışlar', k: 'İ', title: 'Karmaşık sayılar ve anahtarlama cebiri',
          sub: 'Gezinti olarak seçmeli alan 1 ve 3: karmaşık düzlem, doğruluk tabloları, devreler', when: 'Haziran', ustd: 0 }
    ]
};
