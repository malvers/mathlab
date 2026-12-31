/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of the BGY 13 Leistungskurs book
 * (buch/mathe13lk/). Book ar-23 (title, short, description and the entries lb3-1 … wp1-1, the start page) and ar-23b (the
 * entries wp1-2 … abi), 01.01.2027. Prepared by the orchestrator with the German entries: each translator puts lb, title,
 * sub and when of her own entries into Arabic (the file names, k and ustd stay). Terms and notation as in
 * tools/buch-ar/mustalahat.md and tools/buch-ar/notation.md. Single source for the table of contents (index.html) and the
 * previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    lang: 'ar',
    druck: false,
    title: 'الرياضيات · Berufliches Gymnasium 13 · المقرّر المتقدّم',
    short: 'الرياضيات BGY 13 المقرّر المتقدّم',
    description: 'كتاب مدرسي تفاعلي في الرياضيات للصف الثالث عشر في Berufliches Gymnasium (ثانوية مهنية في ألمانيا من الصف 11 إلى الصف 13 تنتهي بشهادة Abitur)، المقرّر المتقدّم (Leistungskurs)، ولاية ساكسونيا: حساب التكامل مع المبرهنة الأساسية والمجسّمات الدورانية، والمتغيّرات العشوائية ذات التوزيع الطبيعي، والإحصاء الاستدلالي، والمجالان الاختياريان الإلزاميان كلاهما – المستقيمات والمستويات في الفضاء أو المصفوفات مع نموذج ليونتيف ونماذج تطوّر الجماعات الحيوية –، وتطبيقات أخرى، وفصل للتدرّب على Abitur – مع مختبرات ومحاكاة ورسوم ثلاثية الأبعاد واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb3-1.html', lb: 'مجال التعلّم 3', k: '3.1', title: 'الدوال الأصلية',
          sub: 'عكس الاشتقاق، الإثبات، قواعد التكامل، 1/x وln|x|، CAS', when: 'أغسطس · سبتمبر', ustd: 10 },
        { file: 'lb3-2.html', lb: 'مجال التعلّم 3', k: '3.2', title: 'التكامل المحدّد والمبرهنة الأساسية',
          sub: 'استعادة الكمية المتراكمة، الخصائص، دالة التكامل، المبرهنة الأساسية مع البرهان', when: 'سبتمبر', ustd: 10 },
        { file: 'lb3-3.html', lb: 'مجال التعلّم 3', k: '3.3', title: 'المساحات',
          sub: 'بين التمثيل البياني ومحور السينات، بين تمثيلين بيانيين، مساحات مع معلَمة', when: 'أكتوبر', ustd: 8 },
        { file: 'lb3-4.html', lb: 'مجال التعلّم 3', k: '3.4', title: 'التكامل العددي والمجسّمات الدورانية',
          sub: 'طريقة المستطيلات وطريقة أشباه المنحرف، الحجم عند الدوران حول محور السينات', when: 'أكتوبر · نوفمبر', ustd: 10 },
        { file: 'lb4.html', lb: 'مجال التعلّم 4', k: '4', title: 'المتغيّرات العشوائية ذات التوزيع الطبيعي',
          sub: 'منحنى الجرس، دالة الكثافة ودالة التوزيع، القيمة المتوقعة، الانحراف المعياري، قواعد σ', when: 'نوفمبر', ustd: 12 },
        { file: 'lb5-1.html', lb: 'مجال التعلّم 5', k: '5.1', title: 'المجتمع الإحصائي والعيّنة',
          sub: 'التقدير والاختبار، وسط العيّنة وتباين العيّنة', when: 'ديسمبر', ustd: 5 },
        { file: 'lb5-2.html', lb: 'مجال التعلّم 5', k: '5.2', title: 'اختبارات الدلالة',
          sub: 'الاختبارات أحادية الطرف وثنائية الطرف، منطقة الرفض، الخطأ من النوع الأول والثاني، الثقة الإحصائية', when: 'ديسمبر · يناير', ustd: 10 },
        { file: 'wp1-1.html', lb: 'الاختياري الإلزامي 1', k: 'W1.1', title: 'المستقيمات والمستويات',
          sub: 'المعادلات الوسيطية، الضرب المتّجهي، المعادلة الإحداثية، صيغة هسه العمودية', when: 'يناير', ustd: 9 },
        { file: 'wp1-2.html', lb: 'Wahlpflicht 1', k: 'W1.2', title: 'Lagebeziehungen und Schnittwinkel',
          sub: 'Punkt, Gerade, Ebene: Schnittmengen, Spurpunkte, Spurgeraden, Schnittwinkel', when: 'Januar · Februar', ustd: 9 },
        { file: 'wp1-3.html', lb: 'Wahlpflicht 1', k: 'W1.3', title: 'Abstände, Prismen und Pyramiden',
          sub: 'Abstand Punkt–Ebene, Gerade–Ebene, Ebene–Ebene, Oberfläche und Volumen', when: 'Februar', ustd: 7 },
        { file: 'wp2-1.html', lb: 'Wahlpflicht 2', k: 'W2.1', title: 'Matrizen multiplizieren und invertieren',
          sub: 'Matrizenprodukt, Einheitsmatrix, inverse Matrix, Gleichungssysteme mit der Inversen', when: 'Januar', ustd: 8 },
        { file: 'wp2-2.html', lb: 'Wahlpflicht 2', k: 'W2.2', title: 'Verflechtungen und das Leontief-Modell',
          sub: 'Gozintographen, mehrstufige Produktion, Kostenrechnung, Input-Output-Analyse', when: 'Januar · Februar', ustd: 9 },
        { file: 'wp2-3.html', lb: 'Wahlpflicht 2', k: 'W2.3', title: 'Populationsmodelle',
          sub: 'Übergangsmatrizen, Potenzen von Matrizen, Grenzmatrix und Fixvektor, zyklische Entwicklung', when: 'Februar', ustd: 8 },
        { file: 'lb7-1.html', lb: 'Lernbereich 7', k: '7.1', title: 'Biquadratische Gleichungen und Funktionenscharen',
          sub: 'Substitution, Scharen, Parameter und Lösungsvielfalt, Ortskurven', when: 'Februar · März', ustd: 8 },
        { file: 'lb7-2.html', lb: 'Lernbereich 7', k: '7.2', title: 'Parameter und Extremwerte in Raum und Wirtschaft',
          sub: 'Gleichungssysteme mit Parameter, Drehmatrizen, kürzeste Abstände, Kosten, Erlös und Gewinn', when: 'März', ustd: 7 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'Fit fürs Abitur',
          sub: 'Checklisten, Fehlerfallen und Aufgaben im Abiturformat des Leistungskurses aus 11, 12 und 13', when: 'März · April', ustd: 0 }
    ]
};
