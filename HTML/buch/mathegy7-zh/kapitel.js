/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 7"
 * (buch/mathegy7/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy7.html: LB 1 → LB 2 → LB 3 →
 * LB 4 → Wahlbereich 3; 4 Ustd./week, 104 + 8 Ustd.); the book: zh-11. Terms as in tools/buch-zh/shuyu.md (grade 7: the words
 * of 人教版 初中). Single source for the table of contents (index.html) and the previous/next cards at the end of every
 * chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 7',
    short: '数学 GY 7',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（文理中学）7 年级互动数学教科书：直线与圆的位置关系、外接圆与内切圆、泰勒斯定理与圆中的角、尺规作图与解决问题、有理数及其运算、方程与公式、百分数的计算、棱柱与棱锥的直观图、展开图与两视图、表面积与体积、统计图以及柏拉图立体；配有三维折叠展开图、可以逐步点击的作图和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '直线与圆，外接圆与内切圆',
          sub: '相离、相切与相交，三角形的垂直平分线与角平分线', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '圆的定理',
          sub: '泰勒斯定理、圆周角与圆心角、圆内接四边形、定理与证明', when: '9月', ustd: 8 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '尺规作图与解决问题',
          sub: '草图与作图步骤、过一点作圆的切线、顺推与逆推', when: '9月 · 10月', ustd: 8 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '有理数',
          sub: '负数、数轴、绝对值与相反数、数的范围与集合', when: '10月 · 11月', ustd: 8 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '有理数的运算',
          sub: '四则运算、符号法则、运算律、乘方与平方根', when: '11月 · 12月', ustd: 16 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '方程与公式',
          sub: '心算解方程和用同解变形解方程、应用题、公式变形', when: '12月 · 1月', ustd: 16 },
        { file: 'lb2-4.html', lb: '学习领域 2', k: '2.4', title: '百分数的计算',
          sub: '基准量、比较量与百分率，折扣与增值税，增加了与增加到，统计图', when: '2月 · 3月', ustd: 16 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '棱柱与棱锥的表示',
          sub: '展开图、直观图与两视图，实长与实形', when: '4月', ustd: 12 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '表面积、体积与质量',
          sub: '棱柱与棱锥的计算、组合体、棱台', when: '4月 · 5月', ustd: 8 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '数据的表示',
          sub: '条形统计图、折线统计图与扇形统计图，批判地阅读媒体中的统计图', when: '5月', ustd: 4 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '柏拉图立体',
          sub: '多面体、为什么正多面体恰好有五种、欧拉多面体公式、柏拉图与开普勒', when: '5月 · 6月', ustd: 8 }
    ]
};
