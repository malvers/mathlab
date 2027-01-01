/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Berufliches
 * Gymnasium 13 · Leistungskurs" (buch/mathe13lk/), in the order of the school year (LB 3 → LB 4 → LB 5 → Wahlpflicht 1
 * or Wahlpflicht 2 → LB 7 → Abiturvorbereitung); the book: zh-5.
 * Terms as in tools/buch-zh/shuyu.md. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Berufliches Gymnasium 13 · Leistungskurs',
    short: '数学 13 LK',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Berufliches Gymnasium（职业类文理高中）13 年级 Leistungskurs（高水平课程）互动数学教科书：含微积分基本定理与旋转体的积分学、正态分布、统计推断、两个限定选修领域（空间中的直线与平面，或含里昂惕夫模型与种群模型的矩阵应用）、更多应用以及一章 Abitur 备考；配有实验室、模拟、三维图形和即时反馈的自我检测。',
    chapters: [
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '原函数',
          sub: '逆向求导、验证、积分法则、1/x 与 ln|x|、CAS', when: '8月 · 9月', ustd: 10 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '定积分与微积分基本定理',
          sub: '由变化率重建总量、定积分的性质、积分函数、基本定理及其证明', when: '9月', ustd: 10 },
        { file: 'lb3-3.html', lb: '学习领域 3', k: '3.3', title: '面积',
          sub: '图象与 x 轴之间、两个图象之间、含参数的面积', when: '10月', ustd: 8 },
        { file: 'lb3-4.html', lb: '学习领域 3', k: '3.4', title: '数值积分与旋转体',
          sub: '矩形法与梯形法、绕 x 轴旋转所得旋转体的体积', when: '10月 · 11月', ustd: 10 },
        { file: 'lb4.html', lb: '学习领域 4', k: '4', title: '服从正态分布的随机变量',
          sub: '钟形曲线、密度函数与分布函数、期望、标准差、σ 原则', when: '11月', ustd: 12 },
        { file: 'lb5-1.html', lb: '学习领域 5', k: '5.1', title: '总体与样本',
          sub: '估计与检验、样本均值与样本方差', when: '12月', ustd: 5 },
        { file: 'lb5-2.html', lb: '学习领域 5', k: '5.2', title: '显著性检验',
          sub: '单侧检验与双侧检验、拒绝域、第一类错误与第二类错误、统计置信度', when: '12月 · 1月', ustd: 10 },
        { file: 'wp1-1.html', lb: '限定选修 1', k: 'W1.1', title: '直线与平面',
          sub: '参数方程、向量积、坐标方程、黑塞法线式', when: '1月', ustd: 9 },
        { file: 'wp1-2.html', lb: '限定选修 1', k: 'W1.2', title: '位置关系与夹角',
          sub: '点、直线、平面：交集、迹点、迹线、夹角', when: '1月 · 2月', ustd: 9 },
        { file: 'wp1-3.html', lb: '限定选修 1', k: 'W1.3', title: '距离、棱柱与棱锥',
          sub: '点到平面、直线到平面、平面到平面的距离，表面积与体积', when: '2月', ustd: 7 },
        { file: 'wp2-1.html', lb: '限定选修 2', k: 'W2.1', title: '矩阵的乘法与求逆',
          sub: '矩阵的乘积、单位矩阵、逆矩阵、用逆矩阵解方程组', when: '1月', ustd: 8 },
        { file: 'wp2-2.html', lb: '限定选修 2', k: 'W2.2', title: '生产关联与里昂惕夫模型',
          sub: '零件需求图、多阶段生产、成本计算、投入产出分析', when: '1月 · 2月', ustd: 9 },
        { file: 'wp2-3.html', lb: '限定选修 2', k: 'W2.3', title: '种群模型',
          sub: '转移矩阵、矩阵的幂、极限矩阵与不动向量、周期性变化', when: '2月', ustd: 8 },
        { file: 'lb7-1.html', lb: '学习领域 7', k: '7.1', title: '双二次方程与函数族',
          sub: '换元法、函数族、参数与解的个数、轨迹', when: '2月 · 3月', ustd: 8 },
        { file: 'lb7-2.html', lb: '学习领域 7', k: '7.2', title: '空间与经济中的参数与最值',
          sub: '含参数的方程组、旋转矩阵、最短距离、成本、收入与利润', when: '3月', ustd: 7 },
        { file: 'abi.html', lb: 'Abitur', k: 'A', title: '备战 Abitur',
          sub: '检查清单、易错点，以及 11、12、13 年级 Leistungskurs 的 Abitur 形式练习', when: '3月 · 4月', ustd: 0 }
    ]
};
