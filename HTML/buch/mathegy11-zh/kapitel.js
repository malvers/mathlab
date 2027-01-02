/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 11"
 * (Grundkurs, buch/mathegy11/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy11.html: LB 1 with
 * LB 2 before the conditions part, Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4). The numbers follow the Lehrplan,
 * so chapter 2 comes between 1.4 and 1.5. Book zh-9 (02.01.2027). Terms as in tools/buch-zh/shuyu.md.
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 11',
    short: '数学 GY 11',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（通向 Abitur 的文理中学）11 年级 Grundkurs（基础课程）互动数学教科书：极限、导数与求导法则、研究函数、由条件求函数、最值问题与回归、矩阵与高斯-若尔当消元法、数值方法、空间向量、空间中的直线与平面、多步随机试验与二项分布；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '极限与连续性',
          sub: '无穷远处的变化趋势、某一点处的极限、极限的运算法则、连续性', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '变化率与导数',
          sub: '割线与切线、差商与微分商、导函数', when: '9月', ustd: 8 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '求导法则',
          sub: '幂、常数因子与和的求导法则，eˣ、ln x 与 sin x，积与复合函数的求导法则', when: '9月 · 10月', ustd: 12 },
        { file: 'lb1-4.html', lb: '学习领域 1', k: '1.4', title: '研究函数',
          sub: '单调性、极值、拐点、对称性、极点与渐近线', when: '10月 · 11月', ustd: 12 },
        { file: 'lb2.html', lb: '学习领域 2', k: '2', title: '矩阵',
          sub: '矩阵的写法、乘法、高斯-若尔当消元法、旋转', when: '11月 · 12月', ustd: 6 },
        { file: 'lb1-5.html', lb: '学习领域 1', k: '1.5', title: '量身定做的函数',
          sub: '由条件求函数、最值问题、回归', when: '12月 · 1月', ustd: 12 },
        { file: 'wb2.html', lb: '选修领域 2', k: 'W', title: '数值方法',
          sub: '用图象解方程、二分法、牛顿法', when: '1月 · 2月', ustd: 8 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '空间向量',
          sub: '空间直角坐标系、向量的运算、线性相关', when: '2月 · 3月', ustd: 12 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '空间中的直线',
          sub: '参数方程、点的检验、迹点、两条直线的位置关系', when: '3月', ustd: 8 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '平面',
          sub: '参数方程、不含参数的方程、直线与平面的位置关系', when: '4月', ustd: 12 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '多步随机试验',
          sub: '袋子模型、路径法则、四格表、相互独立、模拟', when: '4月 · 5月', ustd: 6 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '二项分布',
          sub: 'n 重伯努利试验、组合数、累积概率、期望与离散程度', when: '5月 · 6月', ustd: 12 }
    ]
};
