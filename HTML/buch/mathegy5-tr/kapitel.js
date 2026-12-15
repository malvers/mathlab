/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 5" (buch/mathegy5/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathegy5.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich 3;
 * 4 Ustd./week, 104 + 8 Ustd.). Book tr-21 (15.12.2026): terms and the ortaokul notation as in tools/buch-tr/sozluk.md,
 * sections mathegy6-tr and mathegy5-tr. Single source for the table of contents (index.html) and the previous/next cards
 * at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 5',
    short: 'Matematik GY 5',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren bir okul türü) 5. sınıf için etkileşimli matematik ders kitabı, Saksonya: büyük sayılar, yuvarlama, işlem özellikleri, üslü ifadeler, bölenler ve asal sayılar, kesirler, ondalık gösterim ve yüzde, koordinatlar, açılar, simetri ve yansıma, dikdörtgenler ve dikdörtgenler prizması, günlük hayatta ölçüler ve Mısırlıların, Romalıların ve Mayaların sayıları; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Büyük sayılar',
          sub: 'Basamak tablosu, sayı doğrusu, tahmin etme, yuvarlama, karşılaştırma ve sıralama', when: 'Ağustos · Eylül', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Doğal sayılarla işlemler',
          sub: 'İşlem özellikleri ve kolay hesaplama, tahmin, üslü ifadeler, bölme', when: 'Eylül', ustd: 12 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Bölenler ve asal sayılar',
          sub: 'Bölenler ve katlar, bölünebilme kuralları, Eratosthenes kalburu, asal çarpanlar', when: 'Eylül · Ekim', ustd: 3 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Kesirler',
          sub: 'Kesirleri göstermek, sadeleştirme ve genişletme, basit ve bileşik kesirler, karşılaştırma', when: 'Kasım', ustd: 12 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Ondalık gösterim ve yüzde',
          sub: 'Onda birler, yüzde birler, binde birler, dönüştürme, yüzde, sıralama ve yuvarlama', when: 'Kasım · Aralık', ustd: 8 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Ondalık gösterimlerle işlemler',
          sub: 'Toplama ve çıkarma, virgülü kaydırma, çarpma ve bölme, aritmetik ortalama', when: 'Aralık', ustd: 7 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Koordinatlar ve açılar',
          sub: 'Koordinat sistemi, paralel ve dik, açı ölçme, açı türleri, açı çiftleri', when: 'Ocak · Şubat', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Simetri ve yansıma',
          sub: 'Örüntüler, doğruya ve noktaya göre simetri, öteleme, döndürme, doğruya göre yansıma', when: 'Şubat · Mart', ustd: 10 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Dikdörtgenler',
          sub: 'Çevre ve alan, alan ölçü birimleri, bileşik şekiller', when: 'Mart · Nisan', ustd: 8 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Dikdörtgenler prizması',
          sub: 'Görünümler, eğik görünüm, açınım, hacim, sıvı ölçüleri, yüzey alanı, ambalaj projesi', when: 'Nisan · Mayıs', ustd: 14 },
        { file: 'lb5.html', lb: 'Öğrenme alanı 5', k: '5', title: 'Günlük hayatta matematik',
          sub: 'Ölçüleri dönüştürmek, yaklaşık değerler, tarifeler, Fermi soruları, bir proje', when: 'Mayıs · Haziran', ustd: 10 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Saymak ve hesaplamak – dün ve bugün',
          sub: 'Mısırlılar, Romalılar ve Mayalar, Adam Ries, ikilik sayı sistemi', when: 'Haziran', ustd: 8 }
    ]
};
