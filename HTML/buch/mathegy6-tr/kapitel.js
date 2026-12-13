/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 6" (buch/mathegy6/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathegy6.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book tr-10 (13.12.2026), the first lower-secondary Turkish book: terms and the ortaokul
 * notation as in tools/buch-tr/sozluk.md, section mathegy6-tr. Single source for the table of contents (index.html) and
 * the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 6',
    short: 'Matematik GY 6',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren bir okul türü) 6. sınıf için etkileşimli matematik ders kitabı, Saksonya: kesirler, ondalık gösterim ve yüzdeler, kesirlerle işlemler, denklemler ve problemler, eşlemeler ve orantı, iç açılar toplamı, eşlik ve alan ile üçgenler ve dörtgenler, prizmalar, bütünün parçaları ve asal sayılar; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Kesirleri göstermek',
          sub: 'Kesirler, ondalık gösterim ve yüzdeler, sonlu ya da devirli, kümeler ve sayı kümeleri', when: 'Ağustos · Eylül', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Kesirlerle işlemler',
          sub: 'Kesirlerle ve ondalık gösterimlerle toplama, çıkarma, çarpma ve bölme', when: 'Eylül', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'İşlem özellikleri, denklemler ve problemler',
          sub: 'İşlem önceliği ve kolay hesaplama, denklemleri ve eşitsizlikleri düşünerek çözmek, planla problem çözmek', when: 'Ekim · Kasım', ustd: 10 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Eşlemeler',
          sub: 'Çok değerli, tek değerli, bire bir; tablo, grafik ve denklem; mutlak ve göreli sıklık', when: 'Kasım · Aralık', ustd: 12 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Orantılı eşlemeler',
          sub: 'Doğru ve ters orantı, eşit bölümler ve eşit çarpımlar, grafikler, orantı ile problem çözme', when: 'Aralık · Ocak', ustd: 12 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'İç açılar toplamı ve eşlik',
          sub: 'İspatıyla iç açılar teoremi, tanım ve teorem, eşlik kuralları, üçgen çizimleri', when: 'Ocak · Şubat', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Üçgende teoremler ve özel doğrular',
          sub: 'İkizkenar üçgen, kenarlar ve açılar, üçgen eşitsizliği, kenar orta dikmeler, açıortaylar, yükseklikler, kenarortaylar', when: 'Mart', ustd: 8 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Alan ve dörtgenler evi',
          sub: 'Paralelkenar, üçgen, yamuk ve deltoid, bileşik şekiller, dörtgenleri sınıflandırmak', when: 'Mart · Nisan', ustd: 10 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Prizmalar',
          sub: 'Özellikler, eğik görünüm ve açınım, yüzey alanı ve hacim, ambalaj atığı projesi', when: 'Nisan · Mayıs', ustd: 12 },
        { file: 'lb5.html', lb: 'Öğrenme alanı 5', k: '5', title: 'İlişkilendirme: bütünün parçaları',
          sub: 'Kesir ve yüzde, daire grafikleri, alan ve hacim payları', when: 'Mayıs', ustd: 4 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Asal sayılar',
          sub: 'Eratosthenes kalburu, asal çarpanlara ayırma, sonsuz sayıda asal sayı, kriptografi', when: 'Mayıs · Haziran', ustd: 8 }
    ]
};
