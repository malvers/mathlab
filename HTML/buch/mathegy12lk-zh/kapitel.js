/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 12 ·
 * Leistungskurs" (buch/mathegy12lk/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12lk.html:
 * LB 5 → Wahlbereich 5 → LB 6 → LB 7 → LB 8 → LB 9 → Abitur; 5 Ustd./week); the book: zh-23.
 * Terms as in tools/buch-zh/shuyu.md. Single source for the table of contents (index.html) and the previous/next cards at
 * the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 12 · Leistungskurs',
    short: '数学 GY 12 LK',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（文理高中）12 年级 Leistungskurs（高水平课程）互动数学教科书：含积分函数、微积分基本定理和真实三维旋转体的积分学，直到辛普森公式的数值积分，服从正态分布的随机变量与棣莫弗–拉普拉斯定理，估计与显著性检验，用黑塞法线式和异面直线求空间中的距离与夹角，最值、对称、无界区域的面积、函数族与轨迹，以及 Abitur 备考；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb5-1.html', lb: '学习领域 5', k: '5.1', title: '原函数与积分',
          sub: '求导的逆运算、基本积分公式、线性换元、用 CAS 求复合函数的积分', when: '8月 · 9月', ustd: 15 },
        { file: 'lb5-2.html', lb: '学习领域 5', k: '5.2', title: '定积分与微积分基本定理',
          sub: '由变化率求总量、物理量、黎曼和、定积分的性质、积分函数、基本定理及其证明', when: '9月', ustd: 10 },
        { file: 'lb5-3.html', lb: '学习领域 5', k: '5.3', title: '面积与旋转体',
          sub: '图象与 x 轴之间、两个图象之间的面积，绕 x 轴旋转所得旋转体的体积，推导圆锥与球的公式', when: '10月', ustd: 10 },
        { file: 'wb5.html', lb: '选修领域 5', k: 'W', title: '数值积分',
          sub: '积分学的历史、矩形法与梯形法、开普勒酒桶公式、辛普森公式、各种方法的比较', when: '11月', ustd: 10 },
        { file: 'lb6.html', lb: '学习领域 6', k: '6', title: '服从正态分布的随机变量',
          sub: '高斯钟形曲线、密度函数与分布函数、期望与标准差、σ 原则、棣莫弗–拉普拉斯定理', when: '11月', ustd: 10 },
        { file: 'lb7.html', lb: '学习领域 7', k: '7', title: '统计推断',
          sub: '样本、比例的估计、均值与方差、单侧与双侧显著性检验、统计置信度', when: '12月', ustd: 15 },
        { file: 'lb8-1.html', lb: '学习领域 8', k: '8.1', title: '数量积、向量积与黑塞法线式',
          sub: '夹角与投影、垂直向量与面积、法向量式与坐标方程、直线与平面的黑塞法线式', when: '1月', ustd: 10 },
        { file: 'lb8-2.html', lb: '学习领域 8', k: '8.2', title: '夹角',
          sub: '直线与直线、直线与平面、平面与平面、几何体中的倾斜角', when: '1月', ustd: 5 },
        { file: 'lb8-3.html', lb: '学习领域 8', k: '8.3', title: '距离',
          sub: '点与点、点与平面、直线与平面、平面与平面、点与直线、异面直线', when: '2月', ustd: 10 },
        { file: 'lb9-1.html', lb: '学习领域 9', k: '9.1', title: '最短距离、最大视角与对称',
          sub: '距离函数、点与曲线、最大视角、关于点和平面的对称、最短路径', when: '2月 · 3月', ustd: 10 },
        { file: 'lb9-2.html', lb: '学习领域 9', k: '9.2', title: '面积、密度、函数族与轨迹',
          sub: '用三种方法求面积、无界区域的面积、密度与概率、函数族、轨迹、直线族与平面族', when: '3月', ustd: 10 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: '备战 Abitur',
          sub: '检查清单、易错点，以及 11、12 年级 Leistungskurs 的 Abitur 形式练习', when: '4月', ustd: 0 }
    ]
};
