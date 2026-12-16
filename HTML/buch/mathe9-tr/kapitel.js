/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Oberschule 9" (buch/mathe9/, Realschulbildungsgang),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathe9.html: LB 1 → LB 2 → LB 3 → Wahlpflichtbereich 1 → LB 4;
 * 4 Ustd./week, 100 + 8 Ustd.). Book tr-18 (16.12.2026): terms and the ortaokul / lise notation as in tools/buch-tr/sozluk.md,
 * sections mathegy6-tr, mathegy9-tr, mathe8-tr and mathe9-tr. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Oberschule 9',
    short: 'Matematik OS 9',
    lang: 'tr',
    druck: false,
    description: "Oberschule (Saksonya'da 5. sınıftan 10. sınıfa kadar süren bir okul türü) 9. sınıf, Realschule yolu için etkileşimli matematik ders kitabı: Pisagor teoremi ve karşıtı, sinüs, kosinüs ve tanjant, dik üçgenlerle günlük hayat problemleri, piramit, dik dairesel koni ve küre, bileşik cisimler, ikinci dereceden fonksiyonlar ve kök formülüyle ikinci dereceden denklemler, altın oran ve kendi projenle betimsel istatistik; denemek için etkileşimli araçlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Pisagor teoremi',
          sub: 'Hipotenüs ve dik kenarlar, kenar ve yükseklik hesaplamak, koordinat sisteminde uzaklıklar, karşıt teorem ve düğümlü ip', when: 'Ağustos · Eylül', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Sinüs, kosinüs ve tanjant',
          sub: 'Dik üçgende kenar oranları, hesap makinesiyle kenar ve açı hesaplamak', when: 'Eylül', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Günlük hayatta dik üçgenler',
          sub: 'Yüzde eğim ve eğim açısı, merdiven, çatı ve gergi halatı, problemi alt problemlere ayırmak', when: 'Eylül · Ekim', ustd: 8 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Piramit',
          sub: 'Açınım, eğik görünüm ve iki görünüm çizimi, cisim yüksekliği, yan yüz yüksekliği ve yan ayrıt, yüzey alanı, hacim ve kütle', when: 'Kasım', ustd: 12 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Dik dairesel koni ve küre',
          sub: 'Ana doğru, daire dilimi olarak yanal yüzey, koninin ve kürenin yüzey alanı ve hacmi, küpkök', when: 'Aralık', ustd: 12 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Bileşik cisimler',
          sub: 'Kuleleri, siloları, iş parçalarını ve kapları parçalara ayırmak; hacim, yüzey alanı ve malzeme ihtiyacı', when: 'Ocak', ustd: 4 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'İkinci dereceden fonksiyonlar',
          sub: 'Temel parabol, y = a · x² + c, tepe noktası biçimi y = (x − r)² + k, genel biçim ve tam kareye tamamlama', when: 'Ocak · Şubat · Mart', ustd: 16 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'İkinci dereceden denklemler',
          sub: 'Formülsüz çözmek, kök formülü ve durumlar, kökler, kesişim noktaları ve günlük hayat problemleri', when: 'Mart', ustd: 12 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Altın oran',
          sub: 'Bölme oranı ve Φ sayısı, çizim, Fibonacci sayıları, sanat, mimari ve doğa', when: 'Nisan', ustd: 8 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Betimsel istatistik',
          sub: 'Medyada veriler, aritmetik ortalama, ortanca ve tepe değer, açıklık, kendi istatistik projen', when: 'Mayıs · Haziran', ustd: 16 }
    ]
};
