/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Gymnasium 10" (buch/mathegy10/), in the order
 * of the school year (Stoffverteilungsplan svp/mathe/mathegy10.html: LB 1 → LB 2 → LB 3 → LB 4 → LB 5 → Wahlbereich;
 * 4 Ustd./week). Book tr-20 (15.12.2026): terms and the school notation as in tools/buch-tr/sozluk.md, sections 1 and
 * mathegy10-tr (log instead of lg, radyan, sinüs / kosinüs teoremi, diziler, karmaşık sayılar with i). Single source for
 * the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition yet
 * (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Gymnasium 10',
    short: 'Matematik GY 10',
    lang: 'tr',
    druck: false,
    description: "Gymnasium (Almanya'da Abitur'a götüren bir okul türü) 10. sınıf için etkileşimli matematik ders kitabı, Saksonya: büyüme ve üstel fonksiyonlar, periyodik olaylar ve sinüs fonksiyonu, rastgele değişkenler, beklenen değer ve adil oyunlar, sinüs ve kosinüs teoremi, logaritma ve üstel denklemler, tanjant, fonksiyonlara genel bakış, sayı dizileri ve limitler, faiz hesabı ve karmaşık sayılar; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Büyüme ve üstel fonksiyonlar',
          sub: 'Doğrusal, üstel, sınırlı, yinelemeli ve açık gösterim, parametreler ve regresyon', when: 'Ağustos · Eylül', ustd: 12 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Periyodik olaylar ve sinüs fonksiyonu',
          sub: 'Periyot, genlik, denge konumu, derece ve radyan, sinüs fonksiyonunun parametreleri', when: 'Eylül · Ekim', ustd: 10 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Rastgele değişkenler ve dal kuralları',
          sub: 'Olasılık dağılımları, çubuk grafik, “tam k”, “en az k”, “en çok k”', when: 'Kasım', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Beklenen değer ve adil oyunlar',
          sub: 'Beklenen değer, varyans ve standart sapma, adil ve adil olmayan oyunlar', when: 'Kasım', ustd: 8 },
        { file: 'lb3-1.html', lb: 'Öğrenme alanı 3', k: '3.1', title: 'Sinüs teoremi, kosinüs teoremi ve alan',
          sub: 'Genel üçgenler, iki çözümlü durum, özel durum olarak Pisagor, sinüslü alan formülü', when: 'Aralık', ustd: 12 },
        { file: 'lb3-2.html', lb: 'Öğrenme alanı 3', k: '3.2', title: 'Üçgenlerde ve cisimlerde hesaplamalar',
          sub: 'Çözüm planı, arazi ölçümü, piramit ve koni, gerçek hayata yakın problemler', when: 'Ocak', ustd: 8 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Ters fonksiyon ve logaritma',
          sub: 'Tersinirlik, y = x doğrusuna göre yansıtma, logaritma, logaritma kuralları', when: 'Ocak · Şubat', ustd: 12 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Logaritma fonksiyonları ve üstel denklemler',
          sub: 'Grafik ve özellikler, üstel denklemler, ikiye katlanma süresi ve yarı ömür', when: 'Mart', ustd: 8 },
        { file: 'lb4-3.html', lb: 'Öğrenme alanı 4', k: '4.3', title: 'Fonksiyonlarla işlemler, bileşke ve tanjant fonksiyonu',
          sub: 'Toplam, çarpım, bölüm, iç ve dış fonksiyon, kutup noktalarıyla tanjant', when: 'Mart', ustd: 8 },
        { file: 'lb4-4.html', lb: 'Öğrenme alanı 4', k: '4.4', title: 'Fonksiyonlara genel bakış',
          sub: 'Fonksiyon türlerini sınıflandırmak, kimlik kartları, grafikleri araç kullanmadan çizmek', when: 'Nisan', ustd: 8 },
        { file: 'lb4-5.html', lb: 'Öğrenme alanı 4', k: '4.5', title: 'Sayı dizileri ve limitler',
          sub: 'Açık ve yinelemeli, monotonluk, sınırlar, limit, parametrik biçimde çember', when: 'Nisan', ustd: 6 },
        { file: 'lb5.html', lb: 'Öğrenme alanı 5', k: '5', title: 'Faiz hesabı',
          sub: 'Faiz ve bileşik faiz, kredi ve geri ödeme planı, bir kredinin gerçek maliyeti', when: 'Mayıs', ustd: 4 },
        { file: 'wb.html', lb: 'Seçmeli alan', k: 'S', title: 'Karmaşık sayılar',
          sub: 'Sanal birim, ℂ kümesinde işlemler, karmaşık düzlem, mutlak değer ve argüman', when: 'Mayıs · Haziran', ustd: 8 }
    ]
};
