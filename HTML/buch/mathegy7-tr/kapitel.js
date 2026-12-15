/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 7" (buch/mathegy7/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathegy7.html: LB 1 → LB 2 → LB 3 → LB 4 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book tr-11 (15.12.2026): terms and the ortaokul notation as in tools/buch-tr/sozluk.md,
 * sections mathegy6-tr and mathegy7-tr. Single source for the table of contents (index.html) and the previous/next cards
 * at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 7',
    short: 'Matematik GY 7',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren bir okul türü) 7. sınıf için etkileşimli matematik ders kitabı, Saksonya: çember ve doğru, çevrel çember ve iç teğet çember, Thales teoremi ve çemberde açılar, çizim ve problem çözme, rasyonel sayılar ve bunlarla işlemler, denklemler ve formüller, yüzde hesapları, eğik görünüm, açınım ve iki görünüm çiziminde prizmalar ve piramitler, yüzey alanı ve hacim, grafikler ve Platon cisimleri; 3B katlanan açınımlar, adım adım izlenen çizimler ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Çember ve doğru, çevrel ve iç teğet çember',
          sub: 'Dışta kalan doğru, teğet ve kesen, üçgende kenar orta dikmeler ve açıortaylar', when: 'Ağustos · Eylül', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Çemberde teoremler',
          sub: 'Thales teoremi, çevre açı ve merkez açı, kirişler dörtgeni, teorem ve ispat', when: 'Eylül', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Çizim ve problem çözme',
          sub: 'Taslak şekil ve çizim planı, bir noktadan çizilen teğetler, ileriye ve geriye doğru çalışma', when: 'Eylül · Ekim', ustd: 8 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Rasyonel sayılar',
          sub: 'Negatif sayılar, sayı doğrusu, mutlak değer ve ters sayı, sayı kümeleri', when: 'Ekim · Kasım', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Rasyonel sayılarla işlemler',
          sub: 'Dört işlem, işaret kuralları, işlem özellikleri, üslü ifadeler ve karekök', when: 'Kasım · Aralık', ustd: 16 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Denklemler ve formüller',
          sub: 'Denklemleri zihinden ve denk dönüşümlerle çözmek, sözel problemler, formüllerde bir harfi yalnız bırakmak', when: 'Aralık · Ocak', ustd: 16 },
        { file: 'lb2-4.html', lb: 'Öğrenme alanı 2', k: '2.4', title: 'Yüzde hesapları',
          sub: 'Ana değer, yüzde değeri ve yüzde oranı, indirim ve KDV, artış ve azalış, grafikler', when: 'Şubat · Mart', ustd: 16 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Prizma ve piramitleri çizmek',
          sub: 'Açınım, eğik görünüm ve iki görünüm çizimi, gerçek uzunluk ve gerçek büyüklük', when: 'Nisan', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Yüzey alanı, hacim ve kütle',
          sub: 'Prizma ve piramitlerle hesaplamalar, bileşik cisimler, kesik piramit', when: 'Nisan · Mayıs', ustd: 8 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Verileri göstermek',
          sub: 'Sütun, çizgi ve daire grafiği, medyadaki grafikleri eleştirel okumak', when: 'Mayıs', ustd: 4 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Platon cisimleri',
          sub: 'Çok yüzlüler, neden tam beş düzgün çok yüzlü var, Euler’in çok yüzlü teoremi, Platon ve Kepler', when: 'Mayıs · Haziran', ustd: 8 }
    ]
};
