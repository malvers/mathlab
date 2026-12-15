/* js/buch-tr/gleichungen.js — Turkish for the widgets of js/buch-gleichungen.js.
 * Loaded by the Turkish editions right after js/buch-gleichungen.js; the engine and the shared words are in js/buch-tr.js.
 *   word    a whole label → its Turkish
 *   phrase  German sentence pieces exactly as the widget source writes them → Turkish
 *   rule    word order and notation (after the point rules of js/buch-tr.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3 (08.11.2026): what every book needs goes below the tr0 line, what one book needs below its own comment
 * line, every entry ending with a comma. Search the dictionaries before writing a string (grep -n "<German>" HTML/js/buch-tr/*.js).
 * Terms: tools/buch-tr/sozluk.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang tr
 */
window.BuchTR && BuchTR.add('gleichungen', {
    word: {
        // tr0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book tr-1 mathe11-tr:
        // waage, binom, koerper
        'z. B. −3 oder :4 oder −2x': 'örn. −3 veya :4 veya −2x', 'Anwenden': 'Uygula', 'Neue Gleichung': 'Yeni denklem',
        'Länge $a$': 'Uzunluk $a$', 'Länge $b$': 'Uzunluk $b$', 'Quadrat mit Seitenlänge a + b': 'Kenar uzunluğu a + b olan kare',
        'Zylinder': 'Silindir', 'Kegel': 'Koni', 'Kugel': 'Küre', 'Körper': 'Cisim', 'Radius $r$ in cm': 'Yarıçap $r$ (cm)',
        'Höhe $h$ in cm': 'Yükseklik $h$ (cm)', 'Skizze des Körpers': 'Cismin taslak çizimi',
        // book tr-6 mathefos11-tr:
        // ungleichung
        'Relationszeichen': 'Eşitsizlik işareti', '$a$ (Zahl vor dem $x$)': "$a$ ($x$'in katsayısı)", '$c$ (rechte Seite)': '$c$ (sağ taraf)',
        'Zahlenstrahl mit der Lösungsmenge': 'Çözüm kümesiyle sayı doğrusu', 'wahr': 'doğru', 'falsch': 'yanlış', 'Probe': 'Sağlama',
        // book tr-11 mathegy7-tr:
        // book tr-12 mathegy8-tr:
        // book tr-13 mathegy9-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    },
    phrase: [
        // tr0: the helpers of the module (outside every widget; check.mjs gleichungen/*)
        // book tr-1 mathe11-tr:
        // waage
        ['Gelöst: $x = ', 'Çözüldü: $x = '], ['$. Mach die Probe: Setz den Wert in die erste Zeile ein.', '$. Sağlamasını yap: Değeri ilk satırda yerine koy.'],
        ['Beide Seiten sind gleich: Jede Zahl ist Lösung, ', 'İki taraf eşit: Her sayı bir çözümdür, '],
        ['Widerspruch: Es gibt keine Lösung, ', 'Çelişki: Çözüm yok, '],
        ['Schreib die Umformung, die du auf <b>beide</b> Seiten anwenden willst.', '<b>İki</b> tarafa da uygulamak istediğin dönüşümü yaz.'],
        ['Das verstehe ich nicht. Beispiele: ', 'Bunu anlamadım. Örnekler: '], ['Hinter dem Rechenzeichen fehlt eine Zahl.', 'İşlem işaretinden sonra bir sayı eksik.'],
        ['Mit $x$ multiplizieren oder durch $x$ teilen ist keine sichere Umformung, $x$ könnte $0$ sein.', "$x$ ile çarpmak ya da $x$'e bölmek güvenli bir dönüşüm değildir, $x$ sıfır olabilir."],
        ['Durch $0$ darf man nicht teilen.', 'Sıfıra bölme yapılamaz.'],
        ['Mit $0$ multiplizieren macht aus jeder Gleichung $0 = 0$, dabei geht die Information verloren.', 'Sıfırla çarpmak her denklemi $0 = 0$ yapar, bu sırada bilgi kaybolur.'],
        ['Bring alle $x$ auf eine Seite: ', '$x$ içeren bütün terimleri bir tarafa topla: '], ['Bring die Zahl auf die andere Seite: ', 'Sayıyı diğer tarafa geçir: '],
        ['Teile durch die Zahl vor dem $x$: ', "$x$'in katsayısına böl: "],
        // binom, koerper
        ['Der häufigste Fehler: ', 'En sık yapılan hata: '], ['. Im Bild fehlen dann die beiden blauen Rechtecke, hier ', '. O zaman şekilde iki mavi dikdörtgen eksik kalır, burada '],
        ['Mantellinie $s = ', 'Ana doğru $s = '],
        // book tr-6 mathefos11-tr:
        // ungleichung
        ['heißt $', 'yani $'], ['Das stimmt für jede Zahl: ', 'Bu her sayı için doğrudur: '], ['Das stimmt für keine Zahl: ', 'Bu hiçbir sayı için doğru değildir: '],
        ['durch eine negative Zahl: Das Zeichen dreht sich um!', 'negatif bir sayıya bölünüyor: İşaret yön değiştirir!'],
        ['Zieh die <b>Probe</b> über den Zahlenstrahl. $x = ', '<b>Sağlama</b> noktasını sayı doğrusu üzerinde sürükle. $x = '],
        [': Die Zahl gehört zur Lösungsmenge.', ': Sayı çözüm kümesine aittir.'], [': Die Zahl gehört nicht dazu.', ': Sayı çözüm kümesine ait değildir.'],
        // book tr-11 mathegy7-tr:
        // book tr-12 mathegy8-tr:
        // book tr-13 mathegy9-tr:
        // book tr-16 mathe7-tr:
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ],
    rule: [
        // tr0: notation of the module, for every book
        // tr0: the solution set is Ç (çözüm kümesi) in the Turkish books, also in the widget sentences: $L = \{…\}$, $L = \mathbb{R}$ → $\text{Ç} = …$
        [/\$L = (?=\\mathbb\{R\}|\\\{)/g, () => '$\\text{Ç} = '],
        // book tr-1 mathe11-tr:
        // koerper: total surface area A (tüm alan), lateral area A_y (yanal alan), as in the chapter text
        [/\$M = (?=2\\pi r h)/g, () => '$A_y = '], [/\$O = /g, () => '$A = '],
        // book tr-6 mathefos11-tr:
        // ungleichung: "… = 3 < 5$ ist <b class="ug-yes">wahr</b>" → "… = 3 < 5$ <b class="ug-yes">doğru</b>"
        [/\$ ist (<b class="ug-(?:yes|no)">)/g, (m, b) => '$ ' + b],
        // book tr-11 mathegy7-tr:
        // book tr-12 mathegy8-tr:
        // book tr-13 mathegy9-tr:
        // book tr-16 mathe7-tr:
        // prisma6 of gy6.js on pages that also load this module: the tr-1 rule above has already turned its "$O = " into "$A = ",
        // so the gy6 phrase 'Oberfläche $O = 2 \cdot G + M ' no longer matched; give it its German back (the phrases run after the rules)
        [/Oberfläche \$A = 2 \\cdot G \+ M /g, 'Oberfläche $$O = 2 \\cdot G + M '],
        // book tr-17 mathe8-tr:
        // book tr-18 mathe9-tr:
    ]
});
