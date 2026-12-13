/* js/buch-nl/gy5.js — Dutch for the widgets of js/buch-gy5.js.
 * Loaded by the Dutch editions right after js/buch-gy5.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl4-prep (13.12.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy5', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
        // titelbildgy5 (the cover of GY 5)
        'Titelbild: ein Quader aus Einheitswürfeln, ein Kreis mit drei Achteln, ein Winkel mit Skala, ein gespiegelter Drachen, ein Zahlenstrahl und Maya-Ziffern':
            'Omslag: een balk van eenheidskubusjes, een cirkel met drie achtste, een hoek met een gradenboog, een gespiegelde vlieger, een getallenlijn en Maya-cijfers',
        // stellenwert5: plaatswaardetabel, the groups MLD. MILJOENEN DUIZENDEN EENHEDEN (the column letters are a rule below)
        'MRD.': 'MLD.', 'MILLIONEN': 'MILJOENEN', 'TAUSENDER': 'DUIZENDEN', 'EINER': 'EENHEDEN',
        'Zufallszahl': 'Toevalsgetal', 'Alles auf 0': 'Alles op 0', 'plus': 'plus', 'minus': 'min',
        'Tippe auf ▲ oder ▼, um eine Ziffer zu ändern. Jede Stelle ist zehnmal so viel wert wie die Stelle rechts daneben.':
            'Tik op ▲ of ▼ om een cijfer te veranderen. Elke plaats is tien keer zoveel waard als de plaats rechts ervan.',
        'Eine natürliche Zahl, keine Stelle nach dem Komma.': 'Een natuurlijk getal, geen cijfers achter de komma.',
        // zahlenstrahl5: afronden op tientallen, honderdtallen … (naar boven / naar beneden afronden)
        'Zehner': 'Tientallen', 'Hunderter': 'Honderdtallen', 'Tausender': 'Duizendtallen', 'Zehntausender': 'Tienduizendtallen',
        'Hunderttausender': 'Honderdduizendtallen', 'Millionen': 'Miljoenen', 'Runden auf': 'Afronden op', 'Neue Zahl': 'Nieuw getal', 'Mitte': 'Midden',
        'Zieh den Punkt. Liegt er genau in der Mitte oder rechts davon, wird aufgerundet, sonst abgerundet.':
            'Sleep het punt. Ligt het precies in het midden of rechts daarvan, dan rond je naar boven af, anders naar beneden.',
        // quader5: balk, scheve projectie, uitslag, eenheidskubusjes; the faces of the net; V and O stay (Doc, 29.11.2026: "G M O u bleiben")
        'Schrägbild': 'Scheve projectie', 'Netz': 'Uitslag', 'Einheitswürfel': 'Eenheidskubusjes', 'Ansicht': 'Weergave',
        'Länge a (cm)': 'Lengte a (cm)', 'Breite b (cm)': 'Breedte b (cm)', 'Höhe c (cm)': 'Hoogte c (cm)',
        'hinten': 'achter', 'oben': 'boven', 'vorn': 'voor', 'unten': 'onder', 'links': 'links', 'rechts': 'rechts',
        'Gegenüberliegende Flächen haben dieselbe Farbe: Sie sind gleich groß.': 'Tegenover elkaar liggende vlakken hebben dezelfde kleur: ze zijn even groot.',
        'Alle Kanten gleich lang: ein Würfel.': 'Alle ribben even lang: een kubus.',
        // sieb5: de zeef van Eratosthenes, wegstrepen, ontbinding in priemfactoren
        'Nächster Schritt': 'Volgende stap', 'Von vorn': 'Opnieuw',
        'Tippe auf eine Zahl: Du siehst alle ihre Teiler und ihre Zerlegung in Primfaktoren.': 'Tik op een getal: je ziet al zijn delers en zijn ontbinding in priemfactoren.',
        'Starte das Sieb mit „Nächster Schritt“.': 'Start de zeef met „Volgende stap”.',
        'Die 1 ist <b>keine Primzahl</b>: Sie hat nur einen einzigen Teiler.': '1 is <b>geen priemgetal</b>: het heeft maar één deler.',
        'Die 2 ist die erste Primzahl. Alle ihre Vielfachen 4, 6, 8, … sind gestrichen.': '2 is het eerste priemgetal. Al zijn veelvouden 4, 6, 8, … zijn weggestreept.',
        'Die 3 ist die nächste Primzahl. Ihre Vielfachen 6, 9, 12, … sind gestrichen.': '3 is het volgende priemgetal. Zijn veelvouden 6, 9, 12, … zijn weggestreept.',
        'Die 5 ist die nächste Primzahl. Gestrichen: 10, 15, 20, …': '5 is het volgende priemgetal. Weggestreept: 10, 15, 20, …',
        'Die 7 ist die nächste Primzahl. Neu gestrichen: 49, 77, 91 und die anderen Vielfachen.': '7 is het volgende priemgetal. Nieuw weggestreept: 49, 77, 91 en de andere veelvouden.',
        'Fertig! Die nächste Zahl wäre 11, aber 11 · 11 = 121 liegt schon über 100. Alle übrigen Zahlen sind <b>Primzahlen</b>: Es sind 25 Stück.':
            'Klaar! Het volgende getal zou 11 zijn, maar 11 × 11 = 121 ligt al boven 100. Alle overgebleven getallen zijn <b>priemgetallen</b>: het zijn er 25.',
        'Die 1 hat nur sich selbst als Teiler.': '1 heeft alleen zichzelf als deler.',
        'Zerlegung in Primfaktoren': 'Ontbinding in priemfactoren',
        // bruch5: teller, noemer, vereenvoudigen; "erweitern" = teller en noemer met hetzelfde getal vermenigvuldigen (mathegy6-nl)
        'Kreis': 'Cirkel', 'Rechteck': 'Rechthoek', 'Streifen': 'Strook', 'Bild': 'Afbeelding', 'Zähler': 'Teller', 'Nenner': 'Noemer',
        'weniger': 'minder', 'mehr': 'meer', 'Erweitern mit 2': 'Teller en noemer × 2', 'mit 3': '× 3', 'Kürzen': 'Vereenvoudigen',
        // bruchstrahl5
        'Gib Brüche wie 3/4 oder Dezimalzahlen wie 0,7 ein, auch Zahlen größer als 1 bis 3.':
            'Typ breuken zoals 3/4 of kommagetallen zoals 0,7, ook getallen groter dan 1, tot en met 3.',
        'Zahlenstrahl mit zwei Zahlen': 'Getallenlijn met twee getallen', 'Zahl A': 'Getal A', 'Zahl B': 'Getal B',
        'Bitte zwei Zahlen zwischen 0 und 3 eingeben, zum Beispiel 3/4 oder 0,7.': 'Typ twee getallen tussen 0 en 3, bijvoorbeeld 3/4 of 0,7.',
        // komma5: the reset button (also the "Neu" of later widgets that reset to the start: Opnieuw)
        'Neu': 'Opnieuw',
        'Beim Multiplizieren mit 10 rückt jede Ziffer eine Stelle nach links, beim Dividieren nach rechts. Man sagt kurz: Das Komma wandert.':
            'Bij vermenigvuldigen met 10 schuift elk cijfer één plaats naar links, bij delen naar rechts. Kort gezegd: de komma verschuift.',
        'nicht möglich: Die Ziffern würden aus der Tafel fallen.': 'niet mogelijk: de cijfers zouden uit de tabel vallen.',
        // mittel5: het gemiddelde als eerlijk verdelen
        'Ausgleichen': 'Gelijk maken', 'Neue Werte': 'Nieuwe waarden', 'Säulen mit dem Mittelwert': 'Staven met het gemiddelde',
        'Zieh die Säulen höher oder niedriger. „Ausgleichen“ verteilt alles gerecht: Jede Säule bekommt gleich viel.':
            'Sleep de staven hoger of lager. „Gelijk maken” verdeelt alles eerlijk: elke staaf krijgt evenveel.',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy5/*)
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
        // stellenwert5 (the number in words is the nl0 rule)
        ['Als Zehnerbruch: ', 'Als tiendelige breuk: '],
        // zahlenstrahl5 (and rundenos5 of js/buch-os5.js)
        ['Bei 5, 6, 7, 8 oder 9 wird <b>aufgerundet</b>.', 'Bij 5, 6, 7, 8 of 9 rond je <b>naar boven</b> af.'],
        ['Bei 0, 1, 2, 3 oder 4 wird <b>abgerundet</b>.', 'Bij 0, 1, 2, 3 of 4 rond je <b>naar beneden</b> af.'],
        // quader5 (the nl0 rule has already made "4 · (a + b + c)" into "4 × (a + b + c)")
        ['Alle 12 Kanten zusammen: ', 'Alle 12 ribben samen: '],
        // bruch5: echte / onechte breuk, gemengd getal, kommagetal
        ['Null Teile: der Bruch hat den Wert 0.', 'Nul delen: de breuk heeft de waarde 0.'],
        ['Ein <b>echter Bruch</b>: weniger als ein Ganzes.', 'Een <b>echte breuk</b>: minder dan een geheel.'],
        ['Genau <b>ein Ganzes</b>.', 'Precies <b>een geheel</b>.'],
        ['Ein <b>unechter Bruch</b>: mehr als ein Ganzes', 'Een <b>onechte breuk</b>: meer dan een geheel'],
        [', als gemischte Zahl $', ', als gemengd getal $'],
        ['Der Bruch lässt sich nicht weiter kürzen.', 'De breuk kun je niet verder vereenvoudigen.'],
        ['Als Dezimalzahl: ', 'Als kommagetal: '], [' · in Prozent: ', ' · in procenten: '],
        ['Als Dezimalzahl ungefähr ', 'Als kommagetal ongeveer '],
        ['. Der Nenner hat einen anderen Primfaktor als 2 und 5, deshalb hört die Dezimalzahl nicht auf.',
            '. De noemer heeft een andere priemfactor dan 2 en 5, daarom houdt het kommagetal niet op.'],
        // bruchstrahl5
        ['$ und $', '$ en $'], ['Jetzt vergleicht man nur die Zähler: ', 'Nu vergelijk je alleen de tellers: '],
        ['Als Dezimalzahlen: ', 'Als kommagetallen: '], ['. Weiter rechts auf dem Zahlenstrahl heißt größer.', '. Verder naar rechts op de getallenlijn betekent groter.'],
        // mittel5
        ['Mittelwert', 'Gemiddelde'], ['Summe: ', 'Som: '], ['Geteilt durch die Anzahl: ', 'Gedeeld door het aantal: '],
        ['Was über der Linie war (gestrichelt grau), füllt genau die Lücken (gelb).', 'Wat boven de lijn uitstak (grijs gestippeld), vult precies de gaten (geel).'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // the numbers in words of the helper wort() (stellenwert5), as Dutch writes them (Taalunie): one word up to
        // "duizend", a space after "duizend", "miljoen" and "miljard" apart (vier miljoen zevenhonderdachtendertigduizend
        // tweehonderdzestien), the diaeresis in tweeëntwintig, drieëntwintig; a decimal number is read digit by digit after
        // "komma" (drie komma nul vier zeven), as the German widget does; read from the number above the words
        ...(() => {
            const U = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien',
                'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien'];
            const T = ['', '', 'twintig', 'dertig', 'veertig', 'vijftig', 'zestig', 'zeventig', 'tachtig', 'negentig'];
            const u100 = n => n < 20 ? U[n] : (n % 10 ? U[n % 10] + (n % 10 === 2 || n % 10 === 3 ? 'ën' : 'en') : '') + T[Math.floor(n / 10)];
            const u1000 = n => (n >= 100 ? (n >= 200 ? U[Math.floor(n / 100)] : '') + 'honderd' : '') + (n % 100 ? u100(n % 100) : '');
            const words = n => {
                if (!n) return 'nul';
                const g = [0, 1, 2, 3].map(k => Math.floor(n / Math.pow(1000, k)) % 1000), p = [];
                if (g[3]) p.push(u1000(g[3]) + ' miljard');
                if (g[2]) p.push(u1000(g[2]) + ' miljoen');
                if (g[1]) p.push((g[1] === 1 ? '' : u1000(g[1])) + 'duizend');
                if (g[0]) p.push(u1000(g[0]));
                return p.join(' ');
            };
            const soft = s => s.replace(/honderd(?=[a-zë])/g, 'honderd­').replace(/([a-zë])duizend/g, '$1­duizend');
            const num = s => +s.replace(/[\s. ]/g, '');
            const G = '\\d[\\d\\u202f ]*';
            return [
                [new RegExp('(<p class="g5-big">)(' + G + ')(</p><p class="g5-word">)[^<]*'), (m, a, n, b) => a + n + b + soft(words(num(n)))],
                [new RegExp('(<p class="g5-big">)(' + G + '(?:,\\d+)?)(</p>[\\s\\S]*?<p class="g5-dim">)Gesprochen: [^<]*'), (m, a, n, b) => {
                    const [i, f = ''] = n.split(','), d = f.replace(/0+$/, '');
                    return a + n + b + 'Je zegt: ' + words(num(i)) + (d ? ' komma ' + d.split('').map(c => U[+c]).join(' ') : '');
                }],
            ];
        })(),
        // × for the product in the plain text of the widgets (Dutch primary school and brugklas, as the geometrie rule for
        // \cdot): "2 · 3 · 5", "4 · (a + b + c)"; a dot between a number and a capital letter stays (the Roman line "M = 1000 · D = 500")
        [/(\d|\)) · (?=[\d(])/g, '$1 × '],
        // book nl-14 mathe5-nl:
        // book nl-15 mathe6-nl:
        // book nl-21 mathegy5-nl:
        // stellenwert5: the column letters of the plaatswaardetabel, E T H for eenheden, tientallen, honderdtallen, D TD HD for
        // the thousands, M TM HM for the millions, Mld (German Mrd); in the table with a comma (stellenwert5 dezimal, komma5)
        // t h d for tienden, honderdsten, duizendsten - only inside these tables
        [/<table class="g5-sw">[\s\S]*?<\/table>/g, t => {
            const P = { Mrd: 'Mld', HM: 'HM', ZM: 'TM', M: 'M', HT: 'HD', ZT: 'TD', T: 'D', H: 'H', Z: 'T', E: 'E' };
            return t.replace(/(<th[^>]*>)(Mrd|HM|ZM|M|HT|ZT|T|H|Z|E)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/<table class="g5-sw g5-sw-dez">[\s\S]*?<\/table>/g, t => {
            const P = { ZT: 'TD', T: 'D', H: 'H', Z: 'T', E: 'E', z: 't', h: 'h', t: 'd' };
            return t.replace(/(<th[^>]*>)(ZT|T|H|Z|E|z|h|t)(<\/th>)/g, (m, a, k, b) => a + P[k] + b);
        }],
        [/Das sind (\d+) Stellen\./, 'Dat zijn $1 cijfers.'], [/Das ist 1 Stelle\./, 'Dat is 1 cijfer.'],
        // zahlenstrahl5
        [/Gerundet auf (Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)\. Entscheidend ist die Ziffer rechts davon: /, (m, p) => 'Afgerond op ' +
            ({ 'Zehner': 'tientallen', 'Hunderter': 'honderdtallen', 'Tausender': 'duizendtallen', 'Zehntausender': 'tienduizendtallen',
                'Hunderttausender': 'honderdduizendtallen', 'Millionen': 'miljoenen' })[p] + '. Het cijfer rechts daarvan beslist: '],
        [/^Zahlenstrahl mit der Zahl (.+) zwischen (.+) und (.+)$/, 'Getallenlijn met het getal $1 tussen $2 en $3'],
        // quader5: the aria label, the layers of unit cubes (after the nl0 rule: "3 × 3")
        [/^Quader (\d+) mal (\d+) mal (\d+)$/, 'Balk van $1 bij $2 bij $3'],
        [/(\d+) Schicht(?:en)? mit je (\d+) [·×] (\d+) = (\d+) Würfeln\./g, (m, c, a, b, n) => c + (c === '1' ? ' laag van ' : ' lagen van elk ') + a + ' × ' + b + ' = ' + n + ' kubusjes.'],
        // sieb5: the divisors of the tapped number, "N is een priemgetal"
        [/<b>Teiler von (\d+):<\/b> (.*?) \((\d+) Stück\)/, (m, n, l, k) => '<b>Delers van ' + n + ':</b> ' + l + ' (' + k + (k === '1' ? ' deler' : ' delers') + ')'],
        [/(\d+) ist eine Primzahl<\/span>: genau zwei Teiler, 1 und (\d+)\./, '$1 is een priemgetal</span>: precies twee delers, 1 en $2.'],
        // bruch5: the aria label of the picture, a whole number of wholes, the reduced fraction
        [/^(Kreis|Streifen|Rechteck)bild des Bruchs (\d+)\/(\d+)$/, (m, f, z, n) => 'De breuk ' + z + '/' + n + ' als ' +
            ({ 'Kreis': 'cirkel', 'Streifen': 'strook', 'Rechteck': 'rechthoek' })[f]],
        [/, genau (\d+) Ganze\./, ', precies $1 gehelen.'],
        [/Kürzen mit (\d+) ergibt /, 'Teller en noemer gedeeld door $1 geeft '],
        // bruchstrahl5
        [/Auf denselben Nenner (\d+) gebracht: /, 'Gelijknamig gemaakt, met noemer $1: '],
        // komma5: × on the multiplication buttons ("· 10"); the line "24,5 · 10 =" gets its × from the nl0 rule
        [/(<button type="button" class="b-btn" data-o="m" data-k="\d+">)· /g, '$1× '],
    ]
});
