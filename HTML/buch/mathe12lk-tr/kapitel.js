/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Berufliches Gymnasium 12 · Leistungskurs"
 * (buch/mathe12lk/), in the order of the school year (Lehrplan Berufliches Gymnasium Mathematik, Sachsen, 2026, Leistungskurs:
 * LB 1 → LB 2 → LB 6 in Jahrgangsstufe 12). Book tr-4 (13.12.2026), the sibling of mathe12-tr. Terms and the Turkish school
 * notation as in tools/buch-tr/README.md and sozluk.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Berufliches Gymnasium 12 · Leistungskurs',
    short: 'Matematik 12 LK',
    lang: 'tr',
    druck: false,
    description: "Berufliches Gymnasium (Almanya'da mesleki ağırlıklı bir lise türü) 12. sınıf Leistungskurs (ileri düzey ders) için etkileşimli matematik ders kitabı, Saksonya: dağılım fonksiyonu ve binom dağılımıyla kesikli rastgele değişkenler, limit ve süreklilikten çarpım ve zincir kuralına, regresyona ve optimizasyon problemlerine türev, uzayda vektör geometrisi; ispatlar, laboratuvarlar, 3B grafikler ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Koşullu olasılık',
          sub: 'Ağaç diyagramları, dört gözlü tablolar, Bayes teoremi, bağımsızlık', when: 'Ağustos · Eylül', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Rastgele değişkenler',
          sub: 'Olasılık fonksiyonu ve dağılım fonksiyonu, beklenen değer, varyans', when: 'Eylül · Ekim', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Binom dağılımı',
          sub: 'Bernoulli dizileri, toplam sembolü, aranan n ve p, parametreler', when: 'Ekim · Kasım', ustd: 20 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Limitler ve süreklilik',
          sub: 'Sonsuzdaki davranış, bir noktadaki limit, süreksizlik noktaları', when: 'Kasım · Aralık', ustd: 10 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Türev',
          sub: 'Değişim hızları, türev (fark oranının limiti), doğrusal yaklaşım', when: 'Aralık · Ocak', ustd: 12 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Türev kuralları',
          sub: 'Kuvvet, sabitle çarpım ve toplam kuralı, eˣ, ln x, sin x, cos x', when: 'Ocak', ustd: 12 },
        { file: 'lb2-4.html', lb: 'Öğrenme alanı 2', k: '2.4', title: 'Çarpım ve zincir kuralı',
          sub: 'Çarpımların ve bileşkelerin türevi, kökler ve e fonksiyonları', when: 'Şubat', ustd: 12 },
        { file: 'lb2-5.html', lb: 'Öğrenme alanı 2', k: '2.5', title: 'Monotonluk, ekstremumlar, büküm noktaları',
          sub: 'Gerek ve yeter koşullar, mutlak ekstremumlar', when: 'Şubat · Mart', ustd: 14 },
        { file: 'lb2-6.html', lb: 'Öğrenme alanı 2', k: '2.6', title: 'Grafikleri incelemek',
          sub: 'Simetri, asimptotlar, teğetler ve normaller, bağlam içinde problemler', when: 'Mart · Nisan', ustd: 14 },
        { file: 'lb2-7.html', lb: 'Öğrenme alanı 2', k: '2.7', title: 'Koşullardan fonksiyonlar ve regresyon',
          sub: 'Koşullardan fonksiyon kurmak, dijital araçlarla regresyon modelleri', when: 'Nisan', ustd: 9 },
        { file: 'lb2-8.html', lb: 'Öğrenme alanı 2', k: '2.8', title: 'Optimizasyon problemleri',
          sub: 'Modellemek, uçta ekstremumlar, durum ayrımları', when: 'Mayıs', ustd: 12 },
        { file: 'lb6-1.html', lb: 'Öğrenme alanı 6', k: '6.1', title: 'Uzayda vektörler',
          sub: 'Konum ve birleştiren vektörler, doğrusal bileşim, ağırlık merkezleri', when: 'Mayıs · Haziran', ustd: 12 },
        { file: 'lb6-2.html', lb: 'Öğrenme alanı 6', k: '6.2', title: 'İç çarpım ve açılar',
          sub: 'Diklik, açılar, vektörlerle kanıtlar ve ispatlar', when: 'Haziran · Temmuz', ustd: 8 }
    ]
};
