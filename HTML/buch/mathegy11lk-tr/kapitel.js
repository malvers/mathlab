/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 11 · Leistungskurs" (buch/mathegy11lk/),
 * in the order of the school year (Stoffverteilungsplan of the Leistungskurs 11, 5 Ustd./week: LB 1 with LB 2 before the conditions part,
 * Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4). The numbers follow the Lehrplan, so chapter 2 comes between 1.4 and 1.5.
 * Book tr-22 (15.12.2026). Terms and the Turkish school notation as in tools/buch-tr/README.md and sozluk.md.
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 11 · Leistungskurs',
    short: 'Matematik GY 11 LK',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren lise türü) 11. sınıf Leistungskurs (ileri düzey ders) için etkileşimli matematik ders kitabı, Saksonya: limitler ve süreklilik, tanımla türev ve doğrusal yaklaşım, ispatlarıyla türev kuralları, fonksiyonların özellikleri, dönmeler ve üretim zincirleriyle matrisler, koşullardan fonksiyonlar, optimizasyon problemleri ve regresyon, sabit nokta teoremine kadar sayısal yöntemler, vektörler, tüm konumlarıyla doğrular ve düzlemler, olasılık kavramı, Bayes teoremi ve binom dağılımı; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Limitler ve süreklilik',
          sub: 'Sonsuzdaki davranış, bir noktadaki limit, limit kuralları, parçalı fonksiyonlar, süreklilik', when: 'Ağustos · Eylül', ustd: 15 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Değişim hızları ve türev kavramı',
          sub: 'Doğrusal yaklaşım, fark oranı ve diferansiyel oran, tanımla türev, türevlenebilirlik', when: 'Eylül', ustd: 10 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Türev kuralları',
          sub: 'İspatlarıyla kurallar, eˣ, ln x ve sin x, çarpım ve zincir kuralı, türevin tersine çevrilmesi', when: 'Ekim', ustd: 15 },
        { file: 'lb1-4.html', lb: 'Öğrenme alanı 1', k: '1.4', title: 'Fonksiyonları incelemek',
          sub: 'Monotonluk, ekstremumlar, bükeylik ve büküm noktaları, simetri, kutup noktaları, eğik asimptotlar', when: 'Kasım', ustd: 14 },
        { file: 'lb2.html', lb: 'Öğrenme alanı 2', k: '2', title: 'Matrisler',
          sub: 'Ax = b, uyumlu matrislerin çarpımı, Gauss-Jordan yöntemi, dönmeler, üretim zincirleri', when: 'Kasım · Aralık', ustd: 6 },
        { file: 'lb1-5.html', lb: 'Öğrenme alanı 1', k: '1.5', title: 'Koşullar, ekstremumlar, regresyon',
          sub: 'Koşullardan fonksiyonlar, optimizasyon problemleri, regresyonla fonksiyon denklemleri', when: 'Aralık', ustd: 12 },
        { file: 'wb2.html', lb: 'Seçmeli alan 2', k: 'S', title: 'Sayısal yöntemler',
          sub: 'Grafikle çözüm, ikiye bölme yöntemi, Newton yöntemi, sabit nokta yinelemesi, Banach teoremi', when: 'Ocak', ustd: 10 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Uzay ve vektörler',
          sub: 'Uzayda koordinat sistemi, başka koordinat sistemleri, vektörlerle işlemler, işlem kuralları', when: 'Şubat · Mart', ustd: 10 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Doğrusal bağımlılık ve doğrular',
          sub: 'Doğrusal bağımlılık ve bağımsızlık, parametrik biçimde doğrular, iki doğrunun birbirine göre konumu', when: 'Mart', ustd: 10 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Düzlemler ve konumlar',
          sub: 'Parametrik biçim ve koordinat denklemi, doğru ve düzlem, düzlem ve düzlem, arakesit doğrusu', when: 'Mart · Nisan', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Olasılık ve sayma',
          sub: 'İstatistiksel, Laplace, Kolmogorov, simülasyon, torba modeli, dal kuralları, dört gözlü tablo, sayma yöntemleri', when: 'Nisan · Mayıs', ustd: 13 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Koşullu olasılık ve Bayes',
          sub: 'Koşullu olasılık, ağaçta ve dört gözlü tabloda Bayes teoremi, bağımsızlık', when: 'Mayıs', ustd: 8 },
        { file: 'lb4-3.html', lb: 'Öğrenme alanı 4', k: '4.3', title: 'Binom dağılımı',
          sub: 'Bernoulli dizileri, formülün çıkarılışı, toplam sembolü, beklenen değer, varyans, modelleme', when: 'Mayıs · Haziran', ustd: 11 }
    ]
};
