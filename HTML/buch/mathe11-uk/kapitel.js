/* kapitel.js — the chapters of the Ukrainian edition of "Mathematik · Berufliches Gymnasium 11" (buch/mathe11/), in the
 * order of the school year (Stoffverteilungsplan svp/mathe/mathe11.html: LB 2 → LB 3 → LB 4 → LB 1 → Wahlbereich 3).
 * Book uk-13 (24.12.2026): terms and notation as in tools/buch-uk/terminolohiia.md (sections 1 and 4, the blocks uk-1 …
 * uk-12, uk-20 … uk-23 and uk-13 mathe11-uk) and tools/buch-uk/notatsiia.md. Single source for the table of contents
 * (index.html) and the previous/next cards at the end of every chapter. No print edition yet (druck: false).
 */
window.BUCH = {
    title: 'Математика · Berufliches Gymnasium 11',
    short: 'Математика 11',
    lang: 'uk',
    druck: false,
    description: 'Інтерактивний підручник математики для 11 класу Berufliches Gymnasium (професійна гімназія в Німеччині, що завершується атестатом Abitur), Саксонія: рівняння, функції, системи рівнянь, імовірності й чисельні методи — з лабораторіями, симуляціями та самоперевірками з миттєвою відповіддю.',
    chapters: [
        { file: 'lb2.html', lb: 'Тематичний блок 2', k: '2', title: 'Рівняння, формули, фігури',
          sub: 'Розв’язування задач без калькулятора й із цифровими засобами', when: 'Вересень', ustd: 20 },
        { file: 'lb3-1.html', lb: 'Тематичний блок 3', k: '3.1', title: 'Функції та їхні властивості',
          sub: 'Область визначення, нулі, монотонність, симетрія', when: 'Кінець вересня', ustd: 5 },
        { file: 'lb3-2.html', lb: 'Тематичний блок 3', k: '3.2', title: 'Зростання й спадання',
          sub: 'Лінійні та показникові функції', when: 'Жовтень · листопад', ustd: 10 },
        { file: 'lb3-3.html', lb: 'Тематичний блок 3', k: '3.3', title: 'Квадратичні функції та рівняння',
          sub: 'Рівноприскорений рух', when: 'Листопад', ustd: 15 },
        { file: 'lb3-4.html', lb: 'Тематичний блок 3', k: '3.4', title: 'Періодичні процеси',
          sub: 'Синусоїдальні функції', when: 'Грудень', ustd: 10 },
        { file: 'lb3-5.html', lb: 'Тематичний блок 3', k: '3.5', title: 'Регресія',
          sub: 'Опрацювання рядів вимірювань за допомогою цифрових засобів', when: 'Грудень', ustd: 5 },
        { file: 'lb3-6.html', lb: 'Тематичний блок 3', k: '3.6', title: 'Обернені функції й логарифм',
          sub: 'Функція квадратного кореня, логарифм, показникові рівняння', when: 'Січень', ustd: 15 },
        { file: 'lb3-7.html', lb: 'Тематичний блок 3', k: '3.7', title: 'Графіки й параметри',
          sub: 'Основні функції без калькулятора, розтяг і зсув', when: 'Лютий · березень', ustd: 15 },
        { file: 'lb4.html', lb: 'Тематичний блок 4', k: '4', title: 'Системи лінійних рівнянь і матриці',
          sub: 'Метод Гаусса, множини розв’язків, дії з матрицями', when: 'Березень · квітень', ustd: 20 },
        { file: 'lb1.html', lb: 'Тематичний блок 1', k: '1', title: 'Імовірності багатоетапних випадкових експериментів',
          sub: 'Дерева ймовірностей, таблиці 2 × 2, моделювання', when: 'Квітень', ustd: 15 },
        { file: 'wb3.html', lb: 'Блок за вибором 3', k: 'В', title: 'Чисельні методи й моделювання',
          sub: 'Метод поділу навпіл, наближене обчислення площ, метод Монте-Карло', when: 'Травень · червень', ustd: 10 }
    ]
};
