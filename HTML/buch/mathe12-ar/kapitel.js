/* kapitel.js — the chapters of the Arabic edition (Modern Standard Arabic, right to left) of "Mathematik · Berufliches
 * Gymnasium 12" (Grundkurs, buch/mathe12/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe12.html:
 * LB 1 → LB 2 → LB 5; Kurshalbjahre 12/I and 12/II). The numbers follow the Lehrplan (2.x = Lernbereich 2 …). Book ar-19
 * (31.12.2026): terms and notation as in tools/buch-ar/mustalahat.md (block ar-19 mathe12-ar) and tools/buch-ar/notation.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter.
 * No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'الرياضيات · Berufliches Gymnasium 12',
    short: 'الرياضيات BGY 12',
    lang: 'ar',
    druck: false,
    description: 'كتاب رياضيات تفاعلي للصف الثاني عشر في Berufliches Gymnasium (ساكسونيا): المتغيّرات العشوائية المتقطّعة وتوزيع ذي الحدين، وحساب التفاضل من النهايات إلى مسائل القيم القصوى، والهندسة المتّجهية في الفضاء، مع مختبرات ومحاكاة ورسوم ثلاثية الأبعاد واختبارات ذاتية بتصحيح فوري.',
    chapters: [
        { file: 'lb1-1.html', lb: 'مجال التعلّم 1', k: '1.1', title: 'الاحتمال الشرطي',
          sub: 'المخططات الشجرية، الجداول الرباعية، الاستقلال الاحتمالي', when: 'أغسطس · سبتمبر', ustd: 8 },
        { file: 'lb1-2.html', lb: 'مجال التعلّم 1', k: '1.2', title: 'المتغيّرات العشوائية',
          sub: 'التوزيع الاحتمالي، القيمة المتوقعة، التباين، الألعاب العادلة', when: 'سبتمبر', ustd: 12 },
        { file: 'lb1-3.html', lb: 'مجال التعلّم 1', k: '1.3', title: 'توزيع ذي الحدين',
          sub: 'سلاسل برنولي، معامل ذي الحدين، الاحتمالات التراكمية', when: 'أكتوبر · نوفمبر', ustd: 20 },
        { file: 'lb2-1.html', lb: 'مجال التعلّم 2', k: '2.1', title: 'النهايات',
          sub: 'السلوك عند اللانهاية، الخطوط المقاربة، الاتصال', when: 'نوفمبر · ديسمبر', ustd: 8 },
        { file: 'lb2-2.html', lb: 'مجال التعلّم 2', k: '2.2', title: 'المشتقة',
          sub: 'معدلات التغيّر، من القاطع إلى المماس، الاشتقاق البياني', when: 'ديسمبر', ustd: 8 },
        { file: 'lb2-3.html', lb: 'مجال التعلّم 2', k: '2.3', title: 'قواعد الاشتقاق',
          sub: 'قاعدة القوة وقاعدة المجموع وقاعدة العامل الثابت، eˣ وsin x، حواصل ضرب بسيطة', when: 'يناير', ustd: 12 },
        { file: 'lb2-4.html', lb: 'مجال التعلّم 2', k: '2.4', title: 'الاطّراد والقيم القصوى ونقاط الانعطاف',
          sub: 'ماذا تكشف f′ وf″ عن التمثيل البياني', when: 'يناير · مارس', ustd: 12 },
        { file: 'lb2-5.html', lb: 'مجال التعلّم 2', k: '2.5', title: 'دراسة التمثيلات البيانية',
          sub: 'التماثل، الخطوط المقاربة، المماسات والأعمدة، الدوال في سياق تطبيقي', when: 'مارس', ustd: 12 },
        { file: 'lb2-6.html', lb: 'مجال التعلّم 2', k: '2.6', title: 'تحديد الدالة من شروطها ومسائل القيم القصوى',
          sub: 'دوال من شروط معطاة، إيجاد الأفضل', when: 'أبريل · مايو', ustd: 20 },
        { file: 'lb5-1.html', lb: 'مجال التعلّم 5', k: '5.1', title: 'المتّجهات في الفضاء',
          sub: 'النقاط والمتّجهات، العمليات على المتّجهات، الطول، نقطة المنتصف', when: 'مايو · يونيو', ustd: 12 },
        { file: 'lb5-2.html', lb: 'مجال التعلّم 5', k: '5.2', title: 'الضرب القياسي والزوايا',
          sub: 'التعامد، الزاوية بين متّجهين، البراهين على الأشكال الرباعية', when: 'يونيو · يوليو', ustd: 8 }
    ]
};
