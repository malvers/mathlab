/* js/buch-tr/exponential.js — Turkish for the widgets of js/buch-exponential.js.
 * Loaded by the Turkish editions right after js/buch-exponential.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-tr1-prep (13.12.2026): the module's helpers (outside every widget) go below the tr0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('exponential', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // book tr-9 mathegy11-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // wachstumsmodell: the four models, their examples, sliders and axis labels; the letters B, d, q, k, S stay ("sınır S")
        'beschränkt': 'sınırlı', 'logistisch': 'lojistik',
        'Sparschwein: 50 € am Anfang, jede Woche kommen 20 € dazu.': 'Kumbara: başta 50 €, her hafta 20 € ekleniyor.',
        'Bakterienkultur: 200 Bakterien, jede Stunde 30 % mehr.': 'Bakteri kültürü: 200 bakteri, her saat %30 daha fazla.',
        'Ein Getränk aus dem Kühlschrank (6 °C) erwärmt sich auf Raumtemperatur (22 °C). Pro Minute schrumpft der Abstand zur Raumtemperatur um 15 %.':
            'Buzdolabından çıkan bir içecek (6 °C) oda sıcaklığına (22 °C) kadar ısınır. Oda sıcaklığına olan fark her dakika %15 küçülür.',
        'Ein Gerücht an einer Schule mit 800 Schülerinnen und Schülern: Am Anfang kennen es 10.': '800 öğrencili bir okulda bir söylenti: Başta 10 kişi biliyor.',
        'Betrag in €': 'Miktar (€)', 'Anzahl': 'Adet', 'Temperatur in °C': 'Sıcaklık (°C)', 'kennen es': 'bilen kişi',
        'Anfangsbestand $B_0$': 'Başlangıç miktarı $B_0$', 'Zunahme $d$ pro Schritt': 'Adım başına artış $d$', 'Wachstumsfaktor $q$': 'Büyüme çarpanı $q$',
        'Anteil $k$ des Abstands pro Schritt': 'Uzaklığın adım başına küçülme oranı $k$', 'Wachstumskonstante $k$': 'Büyüme sabiti $k$',
        'Schranke $S$': 'Sınır $S$', 'Anzahl der Schritte': 'Adım sayısı', 'Bestand Schritt für Schritt': 'Adım adım miktar',
        'Die <b>Differenz</b> aufeinanderfolgender Werte ist konstant.': 'Ardışık değerlerin <b>farkı</b> sabittir.',
        // book tr-22 mathegy11lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs exponential/*)
        // book tr-9 mathegy11-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // wachstumsmodell
        ['rekursiv: $B_0 = ', 'yinelemeli: $B_0 = '], ['explizit: $', 'açık: $'],
        ['Der <b>Quotient</b> aufeinanderfolgender Werte ist konstant: ', 'Ardışık değerlerin <b>bölümü</b> sabittir: '], ['Der Bestand bleibt gleich.', 'Miktar değişmez.'],
        ['Der <b>Abstand zur Schranke</b> schrumpft mit dem Faktor $1 - k = ', '<b>Sınıra olan uzaklık</b> $1 - k = '],
        ['$, der Bestand kommt $S$ immer näher, ohne sie zu überschreiten.', '$ çarpanıyla küçülür; miktar $S$ değerine gittikçe yaklaşır ama onu hiç aşmaz.'],
        ['Am Anfang wächst der Bestand fast exponentiell, in der Nähe von $\\tfrac{S}{2} = ', 'Miktar başta neredeyse üstel olarak büyür, en hızlı $\\tfrac{S}{2} = '],
        ['$ am schnellsten, dann bremst ihn die Schranke. Eine einfache explizite Formel gibt es für diese schrittweise Rechnung nicht, man rechnet Schritt für Schritt, am besten mit einer Tabellenkalkulation.',
            '$ civarında büyür, sonra sınır onu yavaşlatır. Bu adım adım hesap için basit bir açık formül yoktur; adım adım, en iyisi bir elektronik tabloyla hesaplanır.'],
        [' <b>Achtung:</b> Bei so großem $k$ springt der Bestand über die Schranke und schwingt.', ' <b>Dikkat:</b> $k$ bu kadar büyük olunca miktar sınırın üstüne sıçrar ve salınım yapar.'],
        [' % pro Schritt (Abnahme).', ' % (adım başına, azalma).'], [' % pro Schritt.', ' % (adım başına).'],
        // book tr-22 mathegy11lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ],
    rule: [
        // tr0: notation of the module, for every book
        // book tr-9 mathegy11-tr:
        // book tr-19 mathe10-tr:
        // book tr-20 mathegy10-tr:
        // wachstumsmodell: "+30 % pro Schritt." → "her adımda +%30." (the percent sign moves in POST)
        [/konstant: ([+−])(\d+(?:,\d+)?) % pro Schritt( \(Abnahme\))?\./g, (m, s, n, a) => 'konstant: her adımda ' + s + n + ' %' + (a ? ' (azalma)' : '') + '.'],
        // book tr-22 mathegy11lk-tr:
        // book tr-24 pruefung-tr (Abitur: start page, abi-*):
        // book tr-24b pruefung-tr (BLF, Vergleichsarbeit: blf-*, va-*):
    ]
});
