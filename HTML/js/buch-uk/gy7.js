/* js/buch-uk/gy7.js — Ukrainian for the widgets of js/buch-gy7.js.
 * Loaded by the Ukrainian editions right after js/buch-gy7.js; the engine and the shared words are in js/buch-uk.js.
 *   word    a whole label → its Ukrainian
 *   phrase  German sentence pieces exactly as the widget source writes them → Ukrainian
 *   rule    word order, plural forms (BuchUK.plural) and notation (after the point rules of js/buch-uk.js, before its header
 *           rules)
 * Numbers keep their German form (0,5 · 10 000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package UK0 (20.12.2026): the module's helpers (outside every widget) go below the uk0 line, everything a book needs
 * below its own comment line, every entry ending with a comma. Search the dictionaries before writing a string
 * (grep -n "<German>" HTML/js/buch-uk/*.js); the Turkish file js/buch-tr/gy7.js shows which German strings the widgets write.
 * Terms: tools/buch-uk/terminolohiia.md, notation: tools/buch-uk/notatsiia.md. After changing a German widget sentence:
 * node tools/buch-en/check.mjs --lang uk
 */
window.BuchUK && BuchUK.add('gy7', {
    word: {
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // the gy7 helpers outside every widget (BODY and the 3D stage; check.mjs gy7/*): "Würfel" (the cube) is a rule below, tied to the
        // seg button, because "Würfel" is also the die (гральний кубик) in other modules
        'Quader': 'Прямокутний паралелепіпед', 'Dreiecksprisma': 'Трикутна призма', 'Sechseckprisma': 'Шестикутна призма',
        'Quadratische Pyramide': 'Чотирикутна піраміда', 'Quadr. Pyramide': 'Чотирикутна піраміда', 'Dreieckspyramide': 'Трикутна піраміда',
        'Pyramidenstumpf': 'Зрізана піраміда', 'Tetraeder': 'Тетраедр', 'Oktaeder': 'Октаедр', 'Dodekaeder': 'Додекаедр', 'Ikosaeder': 'Ікосаедр',
        'Körper in 3D': 'Тривимірне тіло', 'Ziehen zum Drehen': 'Потягни, щоб повернути',
        // waagebild7
        'Eine Waage im Gleichgewicht: links drei Kisten x und zwei Gewichte, rechts eine Kiste x und sechs Gewichte':
            'Терези в рівновазі: ліворуч три скриньки x і дві гирі, праворуч одна скринька x і шість гир',
        // umstellen7 (eine Formel umstellen = виразити змінну з формули; the buttons "nach $b$" show only the letter, the label says what it is)
        'Rechteck': 'Прямокутник', 'Umfang': 'Периметр', 'Geschwindigkeit': 'Швидкість', 'Dichte': 'Густина', 'Pyramide': 'Піраміда', 'Formel': 'Формула',
        '⇄ Seiten tauschen': '⇄ Поміняти частини місцями', 'umstellen nach': 'Виразити', 'Nächster Schritt': 'Наступний крок', 'Von vorn': 'Спочатку',
        // kreisgerade7 (Passante = пряма, що не перетинає коло; Sekante = січна, Tangente = дотична, Sehne = хорда; the sentences are rules below)
        'Passante': 'Поза колом', 'Sekante': 'Січна', 'Tangente': 'Дотична',
        'Zieh an den beiden Punkten der Geraden. Kommt der Abstand $d$ nahe an den Radius $r$, rastet die Gerade als Tangente ein.':
            'Пересувай дві точки прямої. Коли відстань $d$ наближається до радіуса $r$, пряма фіксується як дотична.',
        'Ein Kreis mit einer Passante, einer Sekante und einer Tangente': 'Коло з прямою, що не перетинає коло, січною і дотичною',
        'Kreis mit einer verschiebbaren Geraden': 'Коло з прямою, яку можна пересувати',
        // kreiswinkel7 (Peripheriewinkel = вписаний кут, Zentriwinkel = центральний кут, Sehnenviereck = вписаний чотирикутник)
        'Thales': 'Фалес', 'Peripheriewinkel': 'Вписаний кут', 'Sehnenviereck': 'Вписаний чотирикутник', 'Satz': 'Теорема', 'Zentriwinkel': 'Центральний кут',
        'Beweisidee zeigen': 'Показати ідею доведення',
        'Satz des Thales: Dreieck über dem Durchmesser': 'Теорема Фалеса: трикутник над діаметром',
        'Peripheriewinkel und Zentriwinkel über einem Kreisbogen': 'Вписаний і центральний кути, що спираються на дугу',
        'Sehnenviereck mit seinen vier Winkeln': 'Вписаний чотирикутник і його чотири кути',
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    },
    phrase: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // umstellen7: the end of the steps and the check with numbers
        ['Fertig. Mit Zahlen: ', 'Готово. На числах: '], ['. Probe: ', '. Перевірка: '], ['Stahl, $', 'Сталь, $'], ['Wasser, $', 'Вода, $'],
        // kreisgerade7
        [' Die Sekante geht durch $M$: Die Sehne ist ein Durchmesser.', ' Січна проходить через $M$: хорда є діаметром.'],
        // kreiswinkel7 (Zentri-Peripheriewinkelsatz = теорема про вписаний кут, Peripheriewinkelsatz = її наслідок)
        ['<b>Satz des Thales:</b> Liegt $C$ auf dem Kreis über dem Durchmesser $\\overline{AB}$, so ist der Winkel bei $C$ ein rechter Winkel.',
            '<b>Теорема Фалеса:</b> якщо $C$ лежить на колі з діаметром $\\overline{AB}$, то кут при вершині $C$ прямий.'],
        ['Die Strecke $\\overline{MC}$ teilt das Dreieck in zwei <b>gleichschenklige</b> Dreiecke, denn $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. ',
            'Відрізок $\\overline{MC}$ ділить трикутник на два <b>рівнобедрені</b> трикутники, бо $\\overline{MA} = \\overline{MB} = \\overline{MC} = r$. '],
        ['Ihre Basiswinkel sind gleich: ', 'Їхні кути при основі рівні: '], ['$\\alpha$ bei $A$ und bei $C$', '$\\alpha$ при $A$ і при $C$'], ['$\\beta$ bei $B$ und bei $C$', '$\\beta$ при $B$ і при $C$'],
        ['Winkelsumme: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, also $\\gamma = \\alpha + \\beta = 90^\\circ$.',
            'Сума кутів: $\\alpha + \\beta + (\\alpha + \\beta) = 180^\\circ$, отже, $\\gamma = \\alpha + \\beta = 90^\\circ$.'],
        ['<b>Zentri-Peripheriewinkelsatz:</b> Der Zentriwinkel ist doppelt so groß wie jeder Peripheriewinkel über demselben Bogen. ',
            '<b>Теорема про вписаний кут:</b> центральний кут удвічі більший за будь-який вписаний кут, що спирається на ту саму дугу. '],
        ['<b>Peripheriewinkelsatz:</b> Alle Peripheriewinkel über demselben Bogen sind gleich groß. Zieh $P$ auf seinem Bogen hin und her.',
            '<b>Наслідок:</b> усі вписані кути, що спираються на ту саму дугу, рівні. Пересувай $P$ по його дузі туди й назад.'],
        ['Beweisidee: Der Durchmesser durch $P$ zerlegt die Figur in gleichschenklige Dreiecke mit der Spitze $M$. ',
            'Ідея доведення: діаметр, проведений через $P$, ділить фігуру на рівнобедрені трикутники з вершиною $M$. '],
        ['An jedem ist der Außenwinkel bei $M$ doppelt so groß wie ein Basiswinkel. Liegt $M$ nicht zwischen den Schenkeln, braucht der Beweis eine Fallunterscheidung.',
            'У кожному з них зовнішній кут при $M$ удвічі більший за кут при основі. Якщо $M$ не лежить між сторонами кута, доведення потребує розгляду окремих випадків.'],
        ['<b>Satz über die Gegenwinkel im Sehnenviereck:</b> In einem Viereck, dessen Ecken auf einem Kreis liegen, ergänzen sich gegenüberliegende Winkel zu $180^\\circ$.',
            '<b>Властивість вписаного чотирикутника:</b> у чотирикутнику, вершини якого лежать на колі, сума протилежних кутів дорівнює $180^\\circ$.'],
        ['Beweisidee: Die vier Radien zerlegen das Viereck in vier gleichschenklige Dreiecke. Jeder Winkel des Vierecks besteht aus zwei Basiswinkeln. ',
            'Ідея доведення: чотири радіуси ділять чотирикутник на чотири рівнобедрені трикутники. Кожен кут чотирикутника складається з двох кутів при основі. '],
        ['$\\alpha + \\gamma$ enthält jeden der vier verschiedenen Basiswinkel genau einmal, ebenso $\\beta + \\delta$. Beide Summen sind also gleich, zusammen $360^\\circ$, jede $180^\\circ$. ',
            'Сума $\\alpha + \\gamma$ містить кожен із чотирьох різних кутів при основі рівно один раз, так само й $\\beta + \\delta$. Отже, обидві суми рівні, разом $360^\\circ$, кожна — $180^\\circ$. '],
        ['(So einfach geht es, wenn $M$ im Viereck liegt.)', '(Так просто це, якщо $M$ лежить усередині чотирикутника.)'],
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    ],
    rule: [
        // uk0: the helpers of the module (outside every widget; check.mjs gy7/*)
        // book uk-3 mathe7-uk:
        // book uk-4 mathe8-uk:
        // BODY: the cube on its seg button
        [/(data-v="wuerfel">)Würfel(?=<)/g, '$1Куб'],
        // umstellen7: area S, perimeter P, base area S_осн as in the chapter texts (uk-1, uk-2), units in Cyrillic; tied to the markup of its output
        [/^[\s\S]*class="um7-row[\s\S]*$/, s => s.replace(/(?<![\\A-Za-z])A(?![A-Za-z])/g, 'S').replace(/(?<![\\A-Za-z])u(?![A-Za-z])/g, 'P')
            .replace(/(?<![\\A-Za-z])G(?![A-Za-z])/g, 'S_{\\text{осн}}')
            .replace(/\\text\{(cm|km|h|g)\}/g, (m, u) => '\\text{' + ({ cm: 'см', km: 'км', h: 'год', g: 'г' })[u] + '}')],
        // umstellen7: the instruction, the buttons "nach $b$" → "$b$" (the base area of the pyramid S_осн)
        [/Die Formel \$([^$]+)\$ nach \$([^$]+)\$ umstellen: auf <b>beiden<\/b> Seiten dasselbe tun, bis \$([^$]+)\$ allein steht\./g,
            'Вирази $$$2$$ з формули $$$1$$: виконуй ту саму дію з <b>обома</b> частинами, доки $$$3$$ не залишиться окремо.'],
        [/(<button type="button" data-v="G">)nach \$G\$(?=<\/button>)/g, '$1$$S_{\\text{осн}}$$'],
        [/(<button type="button" data-v="[A-Za-z]">)nach (\$[A-Za-z]\$)(?=<\/button>)/g, '$1$2'],
        // the lengths of the gy7 widgets in Cyrillic (notatsiia.md): "\text{cm}" → "\text{см}"
        [/\\text\{( ?)(mm|cm|dm|km|m)\}/g, (m, s, u) => '\\text{' + s + ({ mm: 'мм', cm: 'см', dm: 'дм', km: 'км', m: 'м' })[u] + '}'],
        // kreisgerade7: the distance and the three cases with the coloured name of the line (a rule: the coloured <b> is parked before the phrases)
        [/(\$r = 3\\,\\text\{(?:cm|см)\}\$) · Abstand der Geraden vom Mittelpunkt: \$d \\approx /g, '$1 · відстань від прямої до центра: $$d \\approx '],
        [/\$d > r\$: Die Gerade hat <b>keinen<\/b> Punkt mit dem Kreis gemeinsam\. Sie ist eine (<b class="g-lam"[^>]*>)Passante<\/b>\./g,
            '$$d > r$$: пряма <b>не має</b> спільних точок із колом, вона $1не перетинає коло</b>.'],
        [/\$d = r\$: Die Gerade hat <b>genau einen<\/b> Punkt \$B\$ mit dem Kreis gemeinsam, den Berührungspunkt\. Sie ist eine (<b class="g-lam">)Tangente<\/b>\. Der Radius (\$\\overline\{MB\}\$) steht senkrecht auf ihr\./g,
            '$$d = r$$: пряма має з колом <b>рівно одну</b> спільну точку $$B$$ — точку дотику. Це $1дотична</b>. Радіус $2 перпендикулярний до неї.'],
        [/\$d < r\$: Die Gerade schneidet den Kreis in <b>zwei<\/b> Punkten \$S_1\$ und \$S_2\$\. Sie ist eine (<b class="g-cy">)Sekante<\/b>\. Die Strecke (\$\\overline\{S_1S_2\}\$) ist eine <b>Sehne<\/b>, hier etwa \$([^$]*)\$ lang\./g,
            '$$d < r$$: пряма перетинає коло у <b>двох</b> точках $$S_1$$ і $$S_2$$. Це $1січна</b>. Відрізок $2 — <b>хорда</b>, тут її довжина приблизно $$$3$$.'],
        // book uk-5 mathe9-uk:
        // book uk-9 mathegy7-uk:
    ]
});
