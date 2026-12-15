/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Oberschule 6" (buch/mathe6/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathe6.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 2;
 * 5 Ustd./week, 125 + 10 Ustd.). Book tr-15 (15.12.2026): terms and the ortaokul notation as in tools/buch-tr/sozluk.md,
 * sections mathegy6-tr and mathe6-tr. Single source for the table of contents (index.html) and the previous/next cards
 * at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Oberschule 6',
    short: 'Matematik OS 6',
    lang: 'tr',
    druck: false,
    description: "Oberschule (Saksonya'da 5. sınıftan 10. sınıfa kadar süren bir okul türü) 6. sınıf için etkileşimli matematik ders kitabı: kesirli sayıları göstermek, dönüştürmek ve karşılaştırmak, kesirlerle ve ondalık gösterimlerle işlemler, eşlemeler ve üçlü kural, açılar ve üçgenler, alan ve çevre, cisimler ve açınımları, günlük hayatta matematik ve matematik oyunları; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Kesirli sayıları göstermek',
          sub: 'Kümeler, sayı doğrusu, genişletme ve sadeleştirme, kesir ve ondalık gösterim, karşılaştırma', when: 'Ağustos · Eylül', ustd: 20 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Kesirli sayılarla işlemler',
          sub: 'Toplama ve çıkarma, çarpma ve bölme, zihinden işlem ve tahmin', when: 'Eylül · Ekim', ustd: 10 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'İşlem özellikleri, ortalama ve problemler',
          sub: 'İşlem önceliği ve kolay hesaplama, aritmetik ortalama, denklemleri düşünerek çözmek', when: 'Ekim', ustd: 5 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Eşlemeleri göstermek',
          sub: 'Tek değerli, bire bir, çok değerli; sözel gösterim, tablo, ok şeması, grafik ve denklem', when: 'Kasım', ustd: 10 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Orantı ve üçlü kural',
          sub: 'Doğru ve ters orantı, bölüm ve çarpım, üçlü kural, problemler', when: 'Kasım · Aralık', ustd: 15 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Açılar ve üçgenler',
          sub: 'Doğrulardaki açılar, iç açılar teoremi, üçgen çeşitleri, eşlik kuralları ve üçgen eşitsizliği', when: 'Ocak', ustd: 15 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Alan ve çevre',
          sub: 'Üçgen, paralelkenar, deltoid ve yamuk, bileşik şekiller, problem çözme', when: 'Ocak · Şubat', ustd: 15 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Geometrik cisimler',
          sub: 'Cisimleri tanımlamak, görünümler, eğik görünüm ve açınım, bileşik cisimler, dik prizmalar', when: 'Mart · Nisan', ustd: 20 },
        { file: 'lb5.html', lb: 'Öğrenme alanı 5', k: '5', title: 'Günlük hayatta matematik',
          sub: 'Problem çözme stratejileri, rastgele deneyler ve sıklıklar, “eğer … ise” ve “ne kadar … o kadar”', when: 'Nisan · Mayıs', ustd: 15 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Matematik oyunları',
          sub: 'Tangram ve Soma küpü, Hanoi kulesi, Nim oyunları, zar oyunları, kendi oyunun', when: 'Haziran', ustd: 10 }
    ]
};
