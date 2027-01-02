/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Oberschule 7"
 * (buch/mathe7/, Realschulbildungsgang), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe7.html:
 * LB 1 → LB 2 → LB 3 → LB 4 → Wahlbereich 3; 4 Ustd./week, 100 + 8 Ustd.); the book: zh-16. Terms as in tools/buch-zh/shuyu.md
 * (grade 7: the words of 人教版 初中). Single source for the table of contents (index.html) and the previous/next cards at the
 * end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Oberschule 7',
    short: '数学 OS 7',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Oberschule（中间学校）7 年级实科方向互动数学教科书：百分数与利息的计算、随机与频数、有理数、式子与方程、四边形、多边形与棱柱（含质量与密度）、仿照埃舍尔的密铺；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '百分数的计算',
          sub: '百分数即百分之几，基准量、比较量与百分率，三种基本题型，扇形统计图', when: '8月 · 9月', ustd: 16 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '日常生活中的百分数与利息',
          sub: '涨价与降价，折扣与增值税，年利息与按天计算的利息，用电子表格计算复利', when: '9月 · 10月', ustd: 12 },
        { file: 'lb2.html', lb: '学习领域 2', k: '2', title: '统计与概率初步',
          sub: '随机试验、结果与事件，频数与模拟，概率，批判地阅读统计', when: '11月', ustd: 12 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '有理数',
          sub: '负数、数轴、相反数与绝对值、数的范围、四个象限中的坐标', when: '11月 · 12月', ustd: 8 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '有理数的运算',
          sub: '加法与减法，乘法、除法与乘方，运算律与运算顺序', when: '12月 · 1月', ustd: 12 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '式子与方程',
          sub: '式子的值，列方程与解方程，公式变形，比例式', when: '1月', ustd: 8 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '四边形与多边形',
          sub: '身边的四边形，画四边形，面积与周长，分割与比较多边形', when: '2月 · 3月', ustd: 16 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '棱柱',
          sub: '直观图与展开图，表面积与体积，质量与密度，组合体与包装', when: '4月 · 5月', ustd: 16 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '密铺',
          sub: '用正多边形密铺，一个顶点处的角，仿照 M. C. 埃舍尔的密铺', when: '6月', ustd: 8 }
    ]
};
