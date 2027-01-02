/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 11 ·
 * Leistungskurs" (buch/mathegy11lk/), in the order of the school year (Stoffverteilungsplan of the Leistungskurs 11, 5 Ustd./week:
 * LB 1 with LB 2 before the conditions part, Wahlbereich 2 at the end of 11/I, then LB 3 → LB 4). The numbers follow the
 * Lehrplan, so chapter 2 comes between 1.4 and 1.5. Book zh-22 (02.01.2027). Terms as in tools/buch-zh/shuyu.md.
 * Single source for the table of contents (index.html) and the previous/next cards. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 11 · Leistungskurs',
    short: '数学 GY 11 LK',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（文理高中）11 年级 Leistungskurs（高水平课程）互动数学教科书：极限与连续性，导数的定义与线性近似，带证明的求导法则，函数的性质，含旋转与生产关联的矩阵，由条件求函数、最值问题与回归，直到不动点定理的数值方法，向量，直线与平面的各种位置关系，概率的概念、贝叶斯公式与二项分布；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '极限与连续性',
          sub: '无穷远处的变化趋势、某一点处的极限、极限的运算法则、分段函数、连续性', when: '8月 · 9月', ustd: 15 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '变化率与导数的概念',
          sub: '线性近似、差商与微商、由定义求导数、可导性', when: '9月', ustd: 10 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '求导法则',
          sub: '带证明的法则，eˣ、ln x 和 sin x，积的法则与链式法则，求导的逆运算', when: '10月', ustd: 15 },
        { file: 'lb1-4.html', lb: '学习领域 1', k: '1.4', title: '研究函数',
          sub: '单调性、极值、弯曲方向与拐点、对称性、极点、斜渐近线', when: '11月', ustd: 14 },
        { file: 'lb2.html', lb: '学习领域 2', k: '2', title: '矩阵',
          sub: 'Ax = b、可相乘矩阵的乘积、高斯-若尔当消元法、旋转、生产关联', when: '11月 · 12月', ustd: 6 },
        { file: 'lb1-5.html', lb: '学习领域 1', k: '1.5', title: '由条件求函数、最值与回归',
          sub: '由条件确定函数、最值问题、用回归求函数表达式', when: '12月', ustd: 12 },
        { file: 'wb2.html', lb: '选修领域 2', k: 'W', title: '数值方法',
          sub: '图象法求解、二分法、牛顿法、不动点迭代、巴拿赫不动点定理', when: '1月', ustd: 10 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '空间与向量',
          sub: '空间直角坐标系、其他坐标系、向量的运算、运算律', when: '2月 · 3月', ustd: 10 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '线性相关与直线',
          sub: '线性相关与线性无关、直线的参数式、两条直线的位置关系', when: '3月', ustd: 10 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '平面与位置关系',
          sub: '参数式与坐标方程、直线与平面、平面与平面、交线', when: '3月 · 4月', ustd: 12 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '概率与计数',
          sub: '统计概率、古典概型、柯尔莫哥洛夫公理、模拟、袋子模型、路径法则、四格表、计数方法', when: '4月 · 5月', ustd: 13 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '条件概率与贝叶斯公式',
          sub: '条件概率、树状图与四格表中的贝叶斯公式、事件的相互独立性', when: '5月', ustd: 8 },
        { file: 'lb4-3.html', lb: '学习领域 4', k: '4.3', title: '二项分布',
          sub: 'n 重伯努利试验、公式的推导、求和符号、期望、方差、建模', when: '5月 · 6月', ustd: 11 }
    ]
};
