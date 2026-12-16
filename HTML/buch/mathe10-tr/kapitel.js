/* kapitel.js — the chapters of the Turkish edition (Turkey) of "Mathematik · Oberschule 10" (buch/mathe10/, Realschulbildungsgang),
 * in the order of the school year (Stoffverteilungsplan svp/mathe/mathe10.html: LB 1 → LB 2 → LB 3 → LB 4 → Wahlpflichtbereich 3;
 * 4 Ustd./week, 80 + 8 Ustd.). Book tr-19 (16.12.2026): terms and the ortaokul / lise notation as in tools/buch-tr/sozluk.md,
 * sections mathegy6-tr … mathegy10-tr, mathe7-tr, mathe8-tr and mathe10-tr. Single source for the table of contents (index.html)
 * and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Matematik · Oberschule 10',
    short: 'Matematik OS 10',
    lang: 'tr',
    druck: false,
    description: "Oberschule (Saksonya'da 5. sınıftan 10. sınıfa kadar süren bir okul türü) 10. sınıf, Realschule yolu için etkileşimli matematik ders kitabı: sinüs teoremi ve kosinüs teoremiyle üçgenler ve çokgenler, kuvvet, üstel ve sinüs fonksiyonları, rastgele değişkenler ve beklenen değer, ücret, tasarruf ve kredi, kesik piramit ve kesik koniyle cisimler, bitirme sınavı için problem çözme ve arazi ölçümü; laboratuvarlar, simülasyonlar ve anında geri bildirim veren öz değerlendirmelerle.",
    chapters: [
        { file: 'lb1-1.html', lb: 'Öğrenme alanı 1', k: '1.1', title: 'Üçgenler, dörtgenler ve trigonometri',
          sub: 'Dörtgenler evi, iç açılar toplamı, şekillerde sinüs, kosinüs ve tanjant', when: 'Ağustos · Eylül', ustd: 8 },
        { file: 'lb1-2.html', lb: 'Öğrenme alanı 1', k: '1.2', title: 'Sinüs teoremi ve kosinüs teoremi',
          sub: 'Herhangi bir üçgende kenarlar ve açılar, uzaklıkları bulmak', when: 'Eylül', ustd: 8 },
        { file: 'lb1-3.html', lb: 'Öğrenme alanı 1', k: '1.3', title: 'Üçgenlerde ve çokgenlerde alan',
          sub: 'Sinüsle alan, düzgün çokgenler, arsaların alanını hesaplamak', when: 'Eylül · Ekim', ustd: 4 },
        { file: 'lb2-1.html', lb: 'Öğrenme alanı 2', k: '2.1', title: 'Kuvvet fonksiyonları',
          sub: 'Paraboller ve hiperboller, simetri, asimptotlar, ters orantı', when: 'Kasım', ustd: 8 },
        { file: 'lb2-2.html', lb: 'Öğrenme alanı 2', k: '2.2', title: 'Üstel fonksiyonlar',
          sub: 'Büyüme ve azalma, büyüme çarpanı, bileşik faiz, yarı ömür', when: 'Kasım', ustd: 4 },
        { file: 'lb2-3.html', lb: 'Öğrenme alanı 2', k: '2.3', title: 'Sinüs fonksiyonu',
          sub: 'Radyan, birim çember, genlik ve periyot, fonksiyonlara genel bakış', when: 'Kasım · Aralık', ustd: 8 },
        { file: 'lb3.html', lb: 'Öğrenme alanı 3', k: '3', title: 'Rastgele değişkenler ve beklenen değer',
          sub: 'Olasılık dağılımı, beklenen değer, adil oyunlar, simülasyon ve risk', when: 'Aralık · Ocak', ustd: 12 },
        { file: 'lb4-1.html', lb: 'Öğrenme alanı 4', k: '4.1', title: 'Günlük hayatta para',
          sub: 'Ücret ve kesintiler, bütçe planı, tasarruf, kredi ve borç tuzağı', when: 'Ocak', ustd: 8 },
        { file: 'lb4-2.html', lb: 'Öğrenme alanı 4', k: '4.2', title: 'Cisimler ve kesik cisimler',
          sub: 'Prizma, silindir, piramit, koni ve küre, kesik piramit ve kesik koni, kütle ve maliyet', when: 'Şubat · Mart', ustd: 8 },
        { file: 'lb4-3.html', lb: 'Öğrenme alanı 4', k: '4.3', title: 'Problem çözme',
          sub: 'Günlük hayatta olasılık ve fonksiyonlar, araçsız temel bilgiler, sınava hazır', when: 'Mart', ustd: 12 },
        { file: 'wb.html', lb: 'Seçmeli alan 3', k: 'S', title: 'Ölçme problemleri',
          sub: 'Ormancı üçgeni, gölge yöntemi, temel orantı teoremi, üçgenleme, okulda ölçüm', when: 'Mayıs', ustd: 8 }
    ]
};
