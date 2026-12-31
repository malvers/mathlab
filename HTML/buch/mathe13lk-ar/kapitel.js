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
    title: 'Mathematik · Berufliches Gymnasium 13 · Leistungskurs',
    short: 'Mathematik 13 LK',
    description: 'Interaktives Lehrbuch Mathematik für das Berufliche Gymnasium, Jahrgangsstufe 13, Leistungskurs (Sachsen): Integralrechnung mit Hauptsatz und Rotationskörpern, normalverteilte Zufallsgrößen, beurteilende Statistik, beide Wahlpflichtbereiche – Geraden und Ebenen im Raum oder Matrizen mit Leontief-Modell und Populationsmodellen –, weitere Anwendungen und ein Kapitel zur Abiturvorbereitung, mit Labs, Simulationen, 3D-Grafik und Selbsttests mit sofortiger Rückmeldung.',
    chapters: [
        { file: 'lb3-1.html', lb: 'Lernbereich 3', k: '3.1', title: 'Stammfunktionen',
          sub: 'Rückwärts ableiten, Nachweis, Integrationsregeln, 1/x und ln|x|, CAS', when: 'August · September', ustd: 10 },
        { file: 'lb3-2.html', lb: 'Lernbereich 3', k: '3.2', title: 'Das bestimmte Integral und der Hauptsatz',
          sub: 'Rekonstruierter Bestand, Eigenschaften, Integralfunktion, Hauptsatz mit Beweis', when: 'September', ustd: 10 },
        { file: 'lb3-3.html', lb: 'Lernbereich 3', k: '3.3', title: 'Flächeninhalte',
          sub: 'Zwischen Graph und x-Achse, zwischen zwei Graphen, Flächen mit Parameter', when: 'Oktober', ustd: 8 },
        { file: 'lb3-4.html', lb: 'Lernbereich 3', k: '3.4', title: 'Numerische Integration und Rotationskörper',
          sub: 'Rechteck- und Trapezmethode, Volumen bei Rotation um die x-Achse', when: 'Oktober · November', ustd: 10 },
        { file: 'lb4.html', lb: 'Lernbereich 4', k: '4', title: 'Normalverteilte Zufallsgrößen',
          sub: 'Glockenkurve, Dichte- und Verteilungsfunktion, Erwartungswert, Standardabweichung, σ-Regeln', when: 'November', ustd: 12 },
        { file: 'lb5-1.html', lb: 'Lernbereich 5', k: '5.1', title: 'Grundgesamtheit und Stichprobe',
          sub: 'Schätzen und Testen, Stichprobenmittel und Stichprobenvarianz', when: 'Dezember', ustd: 5 },
        { file: 'lb5-2.html', lb: 'Lernbereich 5', k: '5.2', title: 'Signifikanztests',
          sub: 'Ein- und zweiseitige Tests, Ablehnungsbereich, Fehler 1. und 2. Art, statistische Sicherheit', when: 'Dezember · Januar', ustd: 10 },
        { file: 'wp1-1.html', lb: 'Wahlpflicht 1', k: 'W1.1', title: 'Geraden und Ebenen',
          sub: 'Parametergleichungen, Vektorprodukt, Koordinatengleichung, Hessesche Normalform', when: 'Januar', ustd: 9 },
        { file: 'wp1-2.html', lb: 'الاختياري الإلزامي 1', k: 'W1.2', title: 'الأوضاع النسبية وزوايا التقاطع',
          sub: 'نقطة ومستقيم ومستوى: مجموعات التقاطع، نقاط الأثر، مستقيمات الأثر، زوايا التقاطع', when: 'يناير · فبراير', ustd: 9 },
        { file: 'wp1-3.html', lb: 'الاختياري الإلزامي 1', k: 'W1.3', title: 'الأبعاد والمنشورات والأهرام',
          sub: 'البُعد بين نقطة ومستوى، وبين مستقيم ومستوى، وبين مستويين، المساحة الكلية والحجم', when: 'فبراير', ustd: 7 },
        { file: 'wp2-1.html', lb: 'الاختياري الإلزامي 2', k: 'W2.1', title: 'ضرب المصفوفات وإيجاد معكوسها',
          sub: 'ضرب المصفوفات، مصفوفة الوحدة، المصفوفة المعكوسة، حلّ أنظمة المعادلات بالمعكوسة', when: 'يناير', ustd: 8 },
        { file: 'wp2-2.html', lb: 'الاختياري الإلزامي 2', k: 'W2.2', title: 'التشابك الإنتاجي ونموذج ليونتيف',
          sub: 'مخططات غوزينتو، الإنتاج متعدّد المراحل، حساب التكاليف، تحليل المدخلات والمخرجات', when: 'يناير · فبراير', ustd: 9 },
        { file: 'wp2-3.html', lb: 'الاختياري الإلزامي 2', k: 'W2.3', title: 'نماذج الجماعات الحيوية',
          sub: 'مصفوفات الانتقال، قوى المصفوفات، المصفوفة النهائية والمتّجه الثابت، التطوّر الدوري', when: 'فبراير', ustd: 8 },
        { file: 'lb7-1.html', lb: 'مجال التعلّم 7', k: '7.1', title: 'المعادلات ثنائية التربيع وعائلات الدوال',
          sub: 'التعويض، العائلات، المعلَمة وعدد الحلول، منحنيات المحل الهندسي', when: 'فبراير · مارس', ustd: 8 },
        { file: 'lb7-2.html', lb: 'مجال التعلّم 7', k: '7.2', title: 'المعلَمات والقيم القصوى في الفضاء والاقتصاد',
          sub: 'أنظمة معادلات بمعلَمة، مصفوفات الدوران، أقصر الأبعاد، التكاليف والإيراد والربح', when: 'مارس', ustd: 7 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: 'جاهز لامتحان Abitur',
          sub: 'قوائم تحقّق وأخطاء شائعة ومسائل بصيغة Abitur للمقرّر المتقدّم من الصفوف 11 و12 و13', when: 'مارس · أبريل', ustd: 0 }
    ]
};
