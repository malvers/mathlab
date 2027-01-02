/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 6"
 * (buch/mathegy6/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy6.html: LB 1 → LB 2 → LB 3 →
 * LB 4 → LB 5 → Wahlbereich 3; 4 Ustd./week, 104 + 8 Ustd.). Book zh-10 (02.01.2027). Terms as in tools/buch-zh/shuyu.md
 * (grades 5-7: the words of 人教版 小学/初中). Single source for the table of contents (index.html) and the previous/next
 * cards. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 6',
    short: '数学 GY 6',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（通向 Abitur 的文理中学）6 年级互动数学教科书：分数、小数和百分数，分数的运算，方程与实际问题，对应与比例，三角形内角和、全等与面积，四边形，棱柱，部分与整体，质数；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '表示非负分数',
          sub: '分数、小数和百分数，有限小数与循环小数，集合与数集', when: '8月 · 9月', ustd: 12 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '分数的运算',
          sub: '分数和小数的加法、减法、乘法和除法', when: '9月', ustd: 12 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '运算律、方程与实际问题',
          sub: '运算顺序与简便运算，通过思考解方程和不等式，有计划地解决实际问题', when: '10月 · 11月', ustd: 10 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '对应',
          sub: '一对多、唯一对应、一一对应，表格、图象和等式，频数与频率', when: '11月 · 12月', ustd: 12 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '成比例的对应',
          sub: '成正比例和成反比例，商一定与积一定，图象，归一法', when: '12月 · 1月', ustd: 12 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '内角和与全等',
          sub: '三角形内角和定理及其证明，定义与定理，全等判定，三角形作图', when: '1月 · 2月', ustd: 12 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '三角形中的定理与特殊线',
          sub: '等腰三角形底角定理，边与角，三角形三边关系，垂直平分线、角平分线、高和中线', when: '3月', ustd: 8 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '面积与四边形之家',
          sub: '平行四边形、三角形、梯形和筝形，组合图形，四边形的分类', when: '3月 · 4月', ustd: 10 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '棱柱',
          sub: '特征，直观图和展开图，表面积和体积，包装垃圾项目', when: '4月 · 5月', ustd: 12 },
        { file: 'lb5.html', lb: '学习领域 5', k: '5', title: '综合：部分与整体',
          sub: '分数与百分数，扇形统计图，面积和体积中的部分', when: '5月', ustd: 4 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '质数',
          sub: '埃拉托色尼筛法，分解质因数，质数有无穷多个，密码学', when: '5月 · 6月', ustd: 8 }
    ]
};
