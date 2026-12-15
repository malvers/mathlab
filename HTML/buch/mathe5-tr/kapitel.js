/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Oberschule 5" (buch/mathe5/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathe5.html: LB 1 → LB 2 → LB 3 → LB 4 → Wahlbereich 1; Lehrplan
 * Oberschule 2019: 100 Ustd. + 8 Ustd. Wahlbereich). Book tr-14 (15.12.2026): terms and the ortaokul notation as in
 * tools/buch-tr/sozluk.md, sections mathegy6-tr, mathegy5-tr and mathe5-tr. Single source for the table of contents
 * (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Oberschule 5',
    short: 'Matematik OS 5',
    lang: 'tr',
    druck: false,
    description: "Oberschule (Almanya'da 5. sınıftan 10. sınıfa kadar süren bir okul türü) 5. sınıf için etkileşimli matematik ders kitabı, Saksonya: büyük sayılar, alt alta işlemler, işlem özellikleri ve işlem önceliği, kare sayılar, denklemler ve bölenler, kesirler, ondalık gösterim, yüzde ve ölçüler, koordinatlar ve açılar, dikdörtgen ve küp, simetri ve öteleme ile Babillilerin, Mısırlıların ve Romalıların sayıları; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Büyük sayılar',
          sub: 'Sayı doğrusu, basamak tablosu, milyonlar ve milyarlar, yuvarlama, tahmin etme, karşılaştırma', when: 'Ağustos · Eylül', ustd: 7 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Doğal sayılarla işlemler',
          sub: 'Alt alta toplama, çıkarma, çarpma ve bölme, tahmin, işlem özellikleri, işlem önceliği', when: 'Eylül · Ekim', ustd: 15 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Üslü ifadeler, denklemler ve bölenler',
          sub: "10'un kuvvetleri, kare sayılar, denklemleri deneyerek çözmek, bölünebilme kuralları, asal sayılar", when: 'Ekim · Kasım', ustd: 12 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Kesirler',
          sub: 'Payları göstermek, sayı doğrusunda kesirler, büyüklüklerin kesir kadarı, karşılaştırma ve tahmin', when: 'Aralık · Ocak', ustd: 11 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Ondalık gösterim ve yüzde',
          sub: 'Onda birler, yüzde birler, binde birler, dönüştürme, karşılaştırma, yuvarlama, yüzde gösterimi', when: 'Ocak', ustd: 9 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Ondalık gösterimler ve ölçülerle işlemler',
          sub: 'Toplama ve çıkarma, katını alma ve bölme, ortalama, para, uzunluk, kütle ve zaman', when: 'Ocak · Mart', ustd: 14 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Koordinatlar, doğrular ve açılar',
          sub: 'Koordinat sistemi, paralel ve dik, açı ölçme, çizme ve tahmin etme, açı türleri', when: 'Mart · Nisan', ustd: 9 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Dikdörtgen ve küp',
          sub: 'Küpün eğik görünümü ve açınımı, çevre ve alan, yüzey alanı ve hacim', when: 'Nisan · Mayıs', ustd: 11 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Simetri ve eş şekiller',
          sub: 'Simetri eksenleri, doğruya göre yansıma, öteleme, şekil ve görüntüsü, şerit süslemeler', when: 'Mayıs · Haziran', ustd: 12 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'İnsanlar saymayı ve hesaplamayı nasıl öğrendi',
          sub: 'Çetele çubuğu, Babilliler, Mısırlılar ve Romalılar, çizgili hesap tahtası, bir sunum', when: 'Haziran · Temmuz', ustd: 8 }
    ]
};
