/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 9"
 * (buch/mathegy9/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy9.html: LB 1 → LB 2 → LB 3 → LB 4
 * → LB 5 → Wahlbereich; 4 Ustd./week, 104 + 8 Ustd.); the book: zh-13 (02.01.2027). Terms as in tools/buch-zh/shuyu.md, for
 * grade 9 those of the Chinese junior-high textbooks (人教版初中: 勾股定理, 射影定理, 锐角三角函数, 顶点式). Single source for the
 * table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 9',
    short: '数学 GY 9',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（通向 Abitur 的文理中学）9 年级互动数学教科书：乘方与开方、幂函数、二次函数与一元二次方程、最值问题、圆、圆柱与球、勾股定理及其相关定理、直角三角形中的三角函数、棱锥与圆锥、数据分析以及黄金分割；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '乘方与开方',
          sub: '乘方与开方运算、有理数指数幂的运算法则、根式方程', when: '8月 · 9月', ustd: 12 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '幂函数',
          sub: '整数指数与有理数指数、对称性、零点与极点、渐近线', when: '9月', ustd: 12 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '参数与二次函数',
          sub: '伸缩、平移、对称变换，一般式与顶点式，配方法', when: '10月', ustd: 8 },
        { file: 'lb1-4.html', lb: '学习领域 1', k: '1.4', title: '一元二次方程与最值',
          sub: '求根公式、判别式、根与系数的关系，借助顶点解最值问题', when: '11月', ustd: 16 },
        { file: 'lb2.html', lb: '学习领域 2', k: '2', title: '圆、圆柱与球',
          sub: '弧与扇形、表面积、体积与质量、阿基米德', when: '12月', ustd: 8 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '勾股定理及其相关定理',
          sub: '定理与证明、平面与空间中的长度、射影定理、逆定理', when: '1月 · 2月', ustd: 16 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '直角三角形中的三角函数',
          sub: '正弦、余弦与正切，边与角，面积，正多边形与 π', when: '2月 · 3月', ustd: 12 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '棱锥与圆锥',
          sub: '表面积与体积、土地测量项目', when: '3月', ustd: 4 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '数据分析',
          sub: '众数、中位数、平均数、离散程度、频数分布直方图、统计中的花招', when: '4月', ustd: 12 },
        { file: 'lb5.html', lb: '学习领域 5', k: '5', title: '数学与现代计算技术',
          sub: '用电子表格和 CAS 解决一个实际问题', when: '5月', ustd: 4 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '黄金分割',
          sub: '推导、作图、五角星、艺术与建筑', when: '5月 · 6月', ustd: 8 }
    ]
};
