/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Oberschule 7" (buch/mathe7/, Realschulbildungsgang),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathe7.html: LB 1 → LB 2 → LB 3 → LB 4 → Wahlbereich 3;
 * 4 Ustd./week, 100 + 8 Ustd.). Book tr-16 (15.12.2026): terms and the ortaokul notation as in tools/buch-tr/sozluk.md,
 * sections mathegy6-tr, mathegy7-tr and mathe7-tr. Single source for the table of contents (index.html) and the previous/next
 * cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Oberschule 7',
    short: 'Matematik OS 7',
    lang: 'tr',
    druck: false,
    description: "Oberschule (Saksonya'da 5. sınıftan 10. sınıfa kadar süren bir okul türü) 7. sınıf, Realschule yolu için etkileşimli matematik ders kitabı: yüzde ve faiz hesapları, rastgelelik ve sıklıklar, rasyonel sayılar, cebirsel ifadeler ve denklemler, dörtgenler, çokgenler ve prizmalar, kütle ve özkütle, Escher tarzı süslemeler; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Yüzde hesapları',
          sub: 'Yüzde, yüzde birlik pay; ana değer, yüzde değeri ve yüzde oranı, üç temel problem, daire grafikleri', when: 'Ağustos · Eylül', ustd: 16 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Günlük hayatta yüzdeler ve faiz',
          sub: 'Fiyat artışı ve fiyat indirimi, indirim ve KDV, yıllık ve günlük faiz, elektronik tabloyla bileşik faiz', when: 'Eylül · Ekim', ustd: 12 },
        { file: 'lb2.html', lb: 'Öğrenme alanı 2', k: '2', title: 'Olasılık ve istatistiğin temelleri',
          sub: 'Rastgele deneyler, çıktılar ve olaylar, sıklıklar ve simülasyon, olasılık, istatistikleri eleştirel okumak', when: 'Kasım', ustd: 12 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Rasyonel sayılar',
          sub: 'Negatif sayılar, sayı doğrusu, ters sayı ve mutlak değer, sayı kümeleri, dört bölgeli koordinat sistemi', when: 'Kasım · Aralık', ustd: 8 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Rasyonel sayılarla işlemler',
          sub: 'Toplama ve çıkarma, çarpma, bölme ve üs alma, işlem özellikleri ve işlem önceliği', when: 'Aralık · Ocak', ustd: 12 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Cebirsel ifadeler ve denklemler',
          sub: 'İfadenin değeri, denklem kurmak ve çözmek, formüllerde bir harfi yalnız bırakmak, orantı denklemleri', when: 'Ocak', ustd: 8 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Dörtgenler ve çokgenler',
          sub: 'Çevremizdeki dörtgenler, dörtgen çizmek, alan ve çevre, çokgenleri parçalamak ve karşılaştırmak', when: 'Şubat · Mart', ustd: 16 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Prizmalar',
          sub: 'Eğik görünüm ve açınım, yüzey alanı ve hacim, kütle ve özkütle, bileşik cisimler ve ambalajlar', when: 'Nisan · Mayıs', ustd: 16 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Süslemeler',
          sub: 'Düzgün çokgenlerle süslemeler, bir köşedeki açılar, M. C. Escher tarzı süslemeler', when: 'Haziran', ustd: 8 }
    ]
};
