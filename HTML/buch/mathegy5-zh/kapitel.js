/* kapitel.js — the chapters of the Chinese edition (Mainland China, simplified characters) of "Mathematik · Gymnasium 5"
 * (buch/mathegy5/), in the order of the school year (Stoffverteilungsplan svp/mathe/mathegy5.html: LB 1 → LB 2 → LB 3 → LB 4
 * → LB 5 → Wahlbereich 3; 4 Ustd./week, 104 + 8 Ustd.); the book: zh-21 (02.01.2027). Terms as in tools/buch-zh/shuyu.md, for
 * grade 5 those of the Chinese primary-school textbooks (人教版小学: 数位顺序表, 四舍五入, 因数与倍数, 质数, 真分数/假分数, 长方体).
 * Single source for the table of contents (index.html) and the previous/next cards at the end of every chapter. No print edition (druck: false).
 */
window.BUCH = {
    title: '数学 · Gymnasium 5',
    short: '数学 GY 5',
    lang: 'zh',
    druck: false,
    description: '德国萨克森州 Gymnasium（通向 Abitur 的文理中学）5 年级互动数学教科书：大数、近似数、运算律、乘方、因数与质数、分数、小数与百分数、坐标、角、对称与轴对称、长方形与长方体、生活中的量，以及古埃及人、罗马人和玛雅人的数；配有实验室、模拟和即时反馈的自我检测。',
    chapters: [
        { file: 'lb1-1.html', lb: '学习领域 1', k: '1.1', title: '大数',
          sub: '数位顺序表、数轴、估算、四舍五入、比较和排列', when: '8月 · 9月', ustd: 8 },
        { file: 'lb1-2.html', lb: '学习领域 1', k: '1.2', title: '自然数的运算',
          sub: '运算律与简便计算、估算、乘方、除法', when: '9月', ustd: 12 },
        { file: 'lb1-3.html', lb: '学习领域 1', k: '1.3', title: '因数与质数',
          sub: '因数和倍数、整除的特征、埃拉托色尼筛法、分解质因数', when: '9月 · 10月', ustd: 3 },
        { file: 'lb2-1.html', lb: '学习领域 2', k: '2.1', title: '分数',
          sub: '表示分数、约分和扩分、真分数和假分数、比较大小', when: '11月', ustd: 12 },
        { file: 'lb2-2.html', lb: '学习领域 2', k: '2.2', title: '小数与百分数',
          sub: '十分之几、百分之几、千分之几，互化，百分数，排序和取近似数', when: '11月 · 12月', ustd: 8 },
        { file: 'lb2-3.html', lb: '学习领域 2', k: '2.3', title: '小数的运算',
          sub: '加法和减法、移动小数点、乘法和除法、平均数', when: '12月', ustd: 7 },
        { file: 'lb3-1.html', lb: '学习领域 3', k: '3.1', title: '坐标与角',
          sub: '坐标系、平行与垂直、量角、角的分类、角对', when: '1月 · 2月', ustd: 12 },
        { file: 'lb3-2.html', lb: '学习领域 3', k: '3.2', title: '对称与轴对称',
          sub: '图案、轴对称图形和中心对称图形、平移、旋转、轴对称变换', when: '2月 · 3月', ustd: 10 },
        { file: 'lb4-1.html', lb: '学习领域 4', k: '4.1', title: '长方形',
          sub: '周长和面积、面积单位、组合图形', when: '3月 · 4月', ustd: 8 },
        { file: 'lb4-2.html', lb: '学习领域 4', k: '4.2', title: '长方体',
          sub: '视图、直观图、展开图、体积、容积单位、表面积、包装项目', when: '4月 · 5月', ustd: 14 },
        { file: 'lb5.html', lb: '学习领域 5', k: '5', title: '生活中的数学',
          sub: '单位换算、近似值、价目表、费米问题、一个项目', when: '5月 · 6月', ustd: 10 },
        { file: 'wb.html', lb: '选修领域', k: 'W', title: '记数与计算——过去和现在',
          sub: '古埃及人、罗马人和玛雅人，Adam Ries，二进制', when: '6月', ustd: 8 }
    ]
};
