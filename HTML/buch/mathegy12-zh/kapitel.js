/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 12"
 * (Grundkurs, buch/mathegy12/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy12.html: LB 5 →
 * Wahlbereich 5 → LB 6 → LB 7 → LB 8 → Abitur); the book: zh-8 (02.01.2027). Terms as in tools/buch-zh/shuyu.md.
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print
 * edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 12',
    short: '数学 GY 12',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（通向 Abitur 的文理中学）12 年级 Grundkurs（基础课程）互动数学教科书：从求原函数到两个图象之间面积的积分学、数值积分、估计与显著性检验、真三维中的空间距离与夹角、极值距离、对称、函数族与直线族以及 Abitur 备考训练；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb5-1.html', lb: '学习领域 5', k: '5.1', title: '原函数与积分',
          sub: '求导的逆运算、基本积分公式、积分法则、线性复合函数、CAS', when: '8月 · 9月', ustd: 12 },
        { file: 'lb5-2.html', lb: '学习领域 5', k: '5.2', title: '定积分',
          sub: '由变化率求总量、上和与下和、性质、微积分基本定理、积分函数', when: '9月', ustd: 8 },
        { file: 'lb5-3.html', lb: '学习领域 5', k: '5.3', title: '面积',
          sub: '图象与 x 轴之间的面积、两个图象之间的面积、未知的积分限、应用题', when: '9月 · 10月', ustd: 8 },
        { file: 'wb5.html', lb: '选修领域 5', k: 'W', title: '数值积分',
          sub: '积分学的历史、矩形法与梯形法、精确度', when: '10月 · 11月', ustd: 8 },
        { file: 'lb6.html', lb: '学习领域 6', k: '6', title: '统计推断',
          sub: '样本、比例的估计、均值与方差、单侧与双侧显著性检验', when: '11月', ustd: 12 },
        { file: 'lb7-1.html', lb: '学习领域 7', k: '7.1', title: '数量积、向量积与点法式',
          sub: '夹角与投影、垂直向量与面积、点法式与坐标方程', when: '12月', ustd: 8 },
        { file: 'lb7-2.html', lb: '学习领域 7', k: '7.2', title: '夹角',
          sub: '直线与直线、直线与平面、平面与平面、几何体中的倾斜角', when: '1月', ustd: 8 },
        { file: 'lb7-3.html', lb: '学习领域 7', k: '7.3', title: '距离',
          sub: '点与点、垂足、点到平面的距离、黑塞法线式、应用', when: '1月', ustd: 8 },
        { file: 'lb8-1.html', lb: '学习领域 8', k: '8.1', title: '极值距离与对称',
          sub: '距离函数、点与直线、点与曲线、关于点和平面的对称、最短路径', when: '2月', ustd: 8 },
        { file: 'lb8-2.html', lb: '学习领域 8', k: '8.2', title: '面积与函数族',
          sub: '求面积的三种途径、函数族与轨迹、直线族、综合问题', when: '3月', ustd: 12 },
        { file: 'abi.html', lb: '考试', k: 'A', title: '备战 Abitur',
          sub: '11、12 年级的检查清单、易错点和 Abitur 形式的练习', when: '4月', ustd: 0 }
    ]
};
