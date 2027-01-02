/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Oberschule 5"
 * (buch/mathe5/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe5.html: LB 1 → LB 2 → LB 3 → LB 4 →
 * Wahlbereich); the book: zh-14. Terms as in tools/buch-zh/shuyu.md and the sister book mathegy5-zh (grade 5: the words of
 * 人教版 小学). Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter.
 * No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Oberschule 5',
    short: '数学 OS 5',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Oberschule（中间学校）5 年级互动数学教科书：大数、笔算、运算律与运算顺序、平方数、方程与整除、分数、小数、百分数与量、坐标与角、长方形与正方体、对称与平移，以及巴比伦人、古埃及人和罗马人的数的符号；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '大数',
          sub: '数轴、数位顺序表、百万和十亿、四舍五入、估算、比较大小', when: '8月 · 9月', ustd: 7 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '自然数的运算',
          sub: '笔算加法、减法、乘法和除法，估算，运算律，运算顺序', when: '9月 · 10月', ustd: 15 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '乘方、方程与因数',
          sub: '10 的乘方、平方数、通过尝试解方程、整除的特征、质数', when: '10月 · 11月', ustd: 12 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '分数',
          sub: '表示分数、数轴上的分数、一个量的几分之几、比较和估计', when: '12月 · 1月', ustd: 11 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '小数与百分数',
          sub: '十分之几、百分之几、千分之几，互化，比较大小，取近似数，百分数的写法', when: '1月', ustd: 9 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '小数与量的计算',
          sub: '加法和减法、乘和除、平均数、钱、长度、质量和时间', when: '1月 · 3月', ustd: 14 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '坐标、直线与角',
          sub: '坐标系、平行与垂直、量角、画角和估角、角的分类', when: '3月 · 4月', ustd: 9 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '长方形与正方体',
          sub: '正方体的直观图和展开图、周长和面积、表面积和体积', when: '4月 · 5月', ustd: 11 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '对称与全等图形',
          sub: '对称轴、轴对称变换、平移、原图与像、带状图案', when: '5月 · 6月', ustd: 12 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '人类怎样学会计数和计算',
          sub: '计数棒、巴比伦人、古埃及人和罗马人、在线上计算、做一次展示', when: '6月 · 7月', ustd: 8 }
    ]
};
