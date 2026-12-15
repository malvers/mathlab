/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 9" (buch/mathegy9/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathegy9.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich;
 * 4 Ustd./week, 104 + 8 Ustd.). Book tr-13 (15.12.2026): terms and the school notation as in tools/buch-tr/sozluk.md,
 * sections 1, mathegy6-tr, mathegy7-tr and mathegy9-tr (vertex T(r, k), Δ = b² − 4ac, Öklid bağıntıları). Single source
 * for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet
 * (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 9',
    short: 'Matematik GY 9',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren bir okul türü) 9. sınıf için etkileşimli matematik ders kitabı, Saksonya: üslü ve köklü ifadeler, kuvvet fonksiyonları, ikinci dereceden fonksiyonlar ve denklemler, en büyük ve en küçük değer problemleri, daire, silindir ve küre, Pisagor teoremi ve Öklid bağıntıları, dik üçgende trigonometri, piramit ve koni, veri analizi ve altın oran; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Üslü ve köklü ifadeler',
          sub: 'Kuvvet alma ve kök alma, rasyonel üslerde üs kuralları, köklü denklemler', when: 'Ağustos · Eylül', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Kuvvet fonksiyonları',
          sub: 'Tam sayı ve rasyonel üsler, simetri, kökler ve kutup noktaları, asimptotlar', when: 'Eylül', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Parametreler ve ikinci dereceden fonksiyonlar',
          sub: 'Uzatma, öteleme, yansıtma, genel biçim ve tepe noktası biçimi, tam kareye tamamlama', when: 'Ekim', ustd: 8 },
        { file: 'lb1-4.html', lb: 'Öğrenme alanı 1', k: '1.4', title: 'İkinci dereceden denklemler ve ekstremum değerler',
          sub: 'Kök formülü, diskriminant, Vieta formülleri, tepe noktasıyla en büyük ve en küçük değer problemleri', when: 'Kasım', ustd: 16 },
        { file: 'lb2.html', lb: 'Öğrenme alanı 2', k: '2', title: 'Daire, silindir ve küre',
          sub: 'Çember yayı ve daire dilimi, yüzey alanı, hacim ve kütle, Arşimet', when: 'Aralık', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Pisagor teoremi ve Öklid bağıntıları',
          sub: 'Teorem ve ispat, düzlemde ve uzayda uzunluklar, yükseklik ve dik kenar bağıntısı, karşıt teorem', when: 'Ocak · Şubat', ustd: 16 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Dik üçgende trigonometri',
          sub: 'Sinüs, kosinüs ve tanjant, kenarlar ve açılar, alanlar, düzgün çokgenler ve π', when: 'Şubat · Mart', ustd: 12 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Piramit ve dik dairesel koni',
          sub: 'Yüzey alanı ve hacim, arazi ölçümü projesi', when: 'Mart', ustd: 4 },
        { file: 'lb4.html', lb: 'Öğrenme alanı 4', k: '4', title: 'Veri analizi',
          sub: 'Tepe değer, ortanca, aritmetik ortalama, yayılım, histogramlar, istatistik hileleri', when: 'Nisan', ustd: 12 },
        { file: 'lb5.html', lb: 'Öğrenme alanı 5', k: '5', title: 'Matematik ve modern hesaplama teknolojisi',
          sub: 'Gerçek hayattan bir problemi elektronik tablo ve CAS ile çözmek', when: 'Mayıs', ustd: 4 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Altın oran',
          sub: 'Türetme, çizim, pentagram, sanat ve mimari', when: 'Mayıs · Haziran', ustd: 8 }
    ]
};
