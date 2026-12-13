/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Fachoberschule 12" (buch/mathefos12/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathefos12.html: LB 1 → LB 2 → LB 3 → LB 4 → FHR-Prüfung →
 * Wahlbereich 3; 4 Ustd./week). Book tr-7 (13.12.2026). Terms and the Turkish school notation as in
 * tools/buch-tr/README.md and sozluk.md. Single source for the table of contents (index.html) and the previous/next cards at
 * the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Fachoberschule 12',
    short: 'Matematik FOS 12',
    lang: 'tr',
    druck: false,
    description: "Fachoberschule (Almanya'da meslek alanına yönelik bir okul türü) 12. sınıf için etkileşimli matematik ders kitabı, Saksonya: gerçek 3B'de uzayda vektörler, doğrular ve düzlemler, limitlerden optimizasyon problemlerine diferansiyel hesap, integral hesabı, rasyonel ve üstel fonksiyonlar, FHR sınavına hazırlık ve CAS ile bir seçmeli alan; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Vektörler ve iç çarpım',
          sub: 'Uzayda oklar, uzunluk, vektörlerle işlemler, açı ve diklik', when: 'Ağustos · Eylül', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Uzayda doğrular',
          sub: 'Parametrik denklem, nokta testi, iz noktaları, konum ilişkileri, kesişme açısı', when: 'Eylül', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Uzayda düzlemler',
          sub: 'Parametrik denklem ve koordinat denklemi, vektörel çarpım, doğru ve düzlem', when: 'Eylül · Ekim', ustd: 8 },
        { file: 'lb1-4.html', lb: 'Öğrenme alanı 1', k: '1.4', title: 'Dikme, uzaklık ve alanlar',
          sub: 'Dikme ayağı, noktanın düzleme uzaklığı, alanlar, karışık uygulamalar', when: 'Ekim · Kasım', ustd: 6 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Limitler ve değişim hızları',
          sub: 'Sayı dizileri, sonsuzdaki davranış, süreklilik, ortalama ve anlık hız', when: 'Kasım', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Türev',
          sub: 'Fark oranının limiti, türev kuralları, zincir kuralı, teğet ve normal', when: 'Kasım · Aralık', ustd: 12 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Fonksiyon incelemesi',
          sub: 'Kökler, simetri, monotonluk, ekstremum ve büküm noktaları, eksiksiz şema', when: 'Aralık · Ocak', ustd: 8 },
        { file: 'lb2-4.html', lb: 'Öğrenme alanı 2', k: '2.4', title: 'Fonksiyon aileleri, koşullardan fonksiyonlar ve optimizasyon',
          sub: 'Kesişim ve değme noktaları, fonksiyon aileleri, koşullardan fonksiyonlar, en iyisini bulmak', when: 'Ocak', ustd: 7 },
        { file: 'lb3.html', lb: 'Öğrenme alanı 3', k: '3', title: 'İntegral hesabı',
          sub: 'İlkel fonksiyonlar, belirli integral, temel teorem, grafikler arasındaki alanlar', when: 'Şubat · Mart', ustd: 10 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Rasyonel fonksiyonlar',
          sub: 'Kutup noktaları ve delikler, asimptotlar, bölüm kuralı, eksiksiz inceleme', when: 'Mart', ustd: 12 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'e tabanlı üstel fonksiyonlar',
          sub: 'e sayısı, üstel denklemler, zincir ve çarpım kuralıyla türev, büyüme', when: 'Nisan', ustd: 13 },
        { file: 'fhr.html', lb: 'Sınav', k: 'F', title: 'FHR sınavına hazır',
          sub: 'Tüm öğrenme alanlarından kontrol listeleri ve sınav biçiminde alıştırmalar', when: 'Mayıs', ustd: 0 },
        { file: 'wb3.html', lb: 'Seçmeli alan 3', k: 'S', title: 'CAS ile diferansiyel ve integral hesap',
          sub: 'İki parametreli aileler, parçalı fonksiyonlar, regresyon, merkezi izdüşüme ileri bakış', when: 'Haziran', ustd: 8 }
    ]
};
