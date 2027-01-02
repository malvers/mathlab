/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Oberschule 6"
 * (buch/mathe6/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathe6.html: LB 1 → LB 2 → LB 3 → LB 4 →
 * LB 5 → Wahlbereich 2; 5 Ustd./week, 125 + 10 Ustd.); the book: zh-15. Terms as in tools/buch-zh/shuyu.md (grade 6: the words
 * of 人教版 小学 and 初中). Single source for the table of contents (index.html) and the previous/next cards at the end of every
 * chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Oberschule 6',
    short: '数学 OS 6',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Oberschule（中间学校）6 年级互动数学教科书：非负分数的表示、转化与比较，分数和小数的运算，对应关系与归一法，角与三角形，面积与周长，立体图形及其展开图，日常生活中的数学以及数学游戏；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '非负分数的表示',
          sub: '集合、数射线、扩分与约分、分数与小数、比较大小', when: '8月 · 9月', ustd: 20 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '非负分数的运算',
          sub: '加法与减法、乘法与除法、心算与估算', when: '9月 · 10月', ustd: 10 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '运算律、平均数与应用题',
          sub: '运算顺序与简便运算、算术平均数、通过思考解方程', when: '10月', ustd: 5 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '对应关系的表示',
          sub: '单值对应、一一对应、多值对应，文字、表格、箭头图、图象和等式', when: '11月', ustd: 10 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '比例与归一法',
          sub: '正比例和反比例、商与积、归一法、应用题', when: '11月 · 12月', ustd: 15 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '角与三角形',
          sub: '直线形成的角、三角形内角和定理、三角形的分类、全等判定与三角形三边关系', when: '1月', ustd: 15 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '面积与周长',
          sub: '三角形、平行四边形、筝形和梯形，组合图形，解决问题', when: '1月 · 2月', ustd: 15 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '立体图形',
          sub: '描述立体图形、视图、直观图与展开图、组合体、直棱柱', when: '3月 · 4月', ustd: 20 },
        { file: 'lb5.html', lb: '学习领域 5', k: '5', title: '日常生活中的数学',
          sub: '解决问题的策略、随机试验与频数、“如果……那么……”与“越……越……”', when: '4月 · 5月', ustd: 15 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '数学游戏',
          sub: '七巧板与索玛立方体、汉诺塔、尼姆游戏、骰子游戏、自己设计一个游戏', when: '6月', ustd: 10 }
    ]
};
