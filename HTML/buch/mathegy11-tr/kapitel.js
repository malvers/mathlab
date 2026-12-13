/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 11" (Grundkurs, buch/mathegy11/),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy11.html: LB 1 with LB 2 before the conditions part,
 * Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4). The numbers follow the Lehrplan, so chapter 2 comes between 1.4 and 1.5.
 * Book tr-9 (13.12.2026). Terms and the Turkish school notation as in tools/buch-tr/README.md and sozluk.md.
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 11',
    short: 'Matematik GY 11',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren lise türü) 11. sınıf Grundkurs (temel düzey ders) için etkileşimli matematik ders kitabı, Saksonya: limitler, türev ve türev kuralları, fonksiyon incelemesi, koşullardan fonksiyonlar, optimizasyon problemleri ve regresyon, matrisler ve Gauss-Jordan yöntemi, sayısal yöntemler, uzayda vektörler, doğrular ve düzlemler, çok aşamalı rastgele deneyler ve binom dağılımı; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Limitler ve süreklilik',
          sub: 'Sonsuzdaki davranış, bir noktadaki limit, limit kuralları, süreklilik', when: 'Ağustos · Eylül', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Değişim hızları ve türev',
          sub: 'Kesen ve teğet, fark oranı ve türev, türev fonksiyonu', when: 'Eylül', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Türev kuralları',
          sub: 'Kuvvet, sabitle çarpım ve toplam kuralı, eˣ, ln x ve sin x, çarpım ve zincir kuralı', when: 'Eylül · Ekim', ustd: 12 },
        { file: 'lb1-4.html', lb: 'Öğrenme alanı 1', k: '1.4', title: 'Fonksiyonları incelemek',
          sub: 'Monotonluk, ekstremumlar, büküm noktaları, simetri, kutup noktaları ve asimptotlar', when: 'Ekim · Kasım', ustd: 12 },
        { file: 'lb2.html', lb: 'Öğrenme alanı 2', k: '2', title: 'Matrisler',
          sub: 'Matris gösterimi, çarpma, Gauss-Jordan yöntemi, dönmeler', when: 'Kasım · Aralık', ustd: 6 },
        { file: 'lb1-5.html', lb: 'Öğrenme alanı 1', k: '1.5', title: 'Ismarlama fonksiyonlar',
          sub: 'Koşullardan fonksiyonlar, optimizasyon problemleri, regresyon', when: 'Aralık · Ocak', ustd: 12 },
        { file: 'wb2.html', lb: 'Seçmeli alan 2', k: 'S', title: 'Sayısal yöntemler',
          sub: 'Denklemleri grafikle çözmek, ikiye bölme yöntemi, Newton yöntemi', when: 'Ocak · Şubat', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Uzayda vektörler',
          sub: 'Uzayda koordinat sistemi, vektörlerle işlemler, doğrusal bağımlılık', when: 'Şubat · Mart', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Uzayda doğrular',
          sub: 'Parametrik biçim, nokta testi, iz noktaları, iki doğrunun birbirine göre konumu', when: 'Mart', ustd: 8 },
        { file: 'lb3-3.html', lb: 'Öğrenme alanı 3', k: '3.3', title: 'Düzlemler',
          sub: 'Parametrik biçim, parametresiz biçim, doğru ile düzlemin birbirine göre konumu', when: 'Nisan', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Çok aşamalı rastgele deneyler',
          sub: 'Torba modeli, dal kuralları, dört gözlü tablo, bağımsızlık, simülasyon', when: 'Nisan · Mayıs', ustd: 6 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Binom dağılımı',
          sub: 'Bernoulli dizileri, binom katsayısı, birikimli olasılıklar, beklenen değer ve yayılım', when: 'Mayıs · Haziran', ustd: 12 }
    ]
};
