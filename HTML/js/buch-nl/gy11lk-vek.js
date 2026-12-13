/* js/buch-nl/gy11lk-vek.js — Dutch for the widgets of js/buch-gy11lk-vek.js.
 * Loaded by the Dutch editions right after js/buch-gy11lk-vek.js; the engine and the shared words are in js/buch-nl.js.
 *   word    a whole label → its Dutch
 *   phrase  German sentence pieces exactly as the widget source writes them → Dutch
 *   rule    word order and notation (after the point rules of js/buch-nl.js, before its header rules)
 * Numbers keep their German form (0,5 · 10.000 · 30 %); never write a rule that can match digits around a comma or a
 * point without German words around them - SVG coordinates are written "x,y" (tools/buch-es/auftrag.md, section 5).
 * Package arch3-nl2-prep (29.11.2026): the module's helpers (outside every widget) go below the nl0 line, everything a
 * book needs below its own comment line, every entry ending with a comma. Search the dictionaries before writing a
 * string (grep -n "<German>" HTML/js/buch-nl/*.js).
 * Terms: tools/buch-nl/woordenlijst.md. After changing a German widget sentence: node tools/buch-en/check.mjs --lang nl
 */
window.BuchNL && BuchNL.add('gy11lk-vek', {
    word: {
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // eqRow: the aria labels of the four number fields "E₁, Koeffizient von x" (phrases below)
        'Koeffizient von x': 'coëfficiënt van x', 'Koeffizient von y': 'coëfficiënt van y', 'Koeffizient von z': 'coëfficiënt van z', 'rechte Seite': 'rechterlid',
        // book nl-5 mathe13lk-nl:
        // ebenenlage (wp1-2): Schnittgerade = snijlijn, Spurgerade = snijlijn met een coördinaatvlak; the preset "parallel" by the rule in vektoren.js
        'Dach': 'Dak', 'Spurgerade': 'Snijlijn met coördinaatvlak', 'Zwei Ebenen im Raum und ihre Schnittgerade': 'Twee vlakken in de ruimte en hun snijlijn',
        'Mindestens ein Koeffizient von $x$, $y$, $z$ muss ungleich null sein, sonst ist es keine Ebene.': 'Minstens één coëfficiënt van $x$, $y$, $z$ moet ongelijk aan nul zijn, anders is het geen vlak.',
        // book nl-22 mathegy11lk-nl:
        // koordsys (lb3-1): Zylinder-/Kugelkoordinaten = cilinder-/bolcoördinaten, geografische Länge/Breite = lengtegraad/breedtegraad
        'Welches Koordinatensystem?': 'Welk coördinatenstelsel?', 'Ein Punkt im Raum mit seinen Zylinder- oder Kugelkoordinaten': 'Een punt in de ruimte met zijn cilinder- of bolcoördinaten',
        'Abstand $r$ zur $z$-Achse': 'Afstand $r$ tot de $z$-as', 'Winkel $\\varphi$': 'Hoek $\\varphi$', 'Höhe $z$': 'Hoogte $z$', 'Abstand $r$ zum Ursprung': 'Afstand $r$ tot de oorsprong',
        'Länge $\\varphi$': 'Lengtegraad $\\varphi$', 'Breite $\\vartheta$': 'Breedtegraad $\\vartheta$',
        // linabh (lb3-2): linear (un)abhängig = lineair (on)afhankelijk, komplanar = complanair, kollinear = collineair
        'unabhängig': 'onafhankelijk', 'komplanar': 'complanair', 'zwei parallel': 'twee evenwijdig',
        'Drei Vektoren vom Ursprung aus und die Ebene, die zwei von ihnen aufspannen': 'Drie vectoren vanuit de oorsprong en het vlak dat twee ervan opspannen',
        // mittenviereck (lb3-2): Mittenviereck = vierhoek van de middens (parallellogram van Varignon)
        'eben': 'vlak', 'räumlich': 'ruimtelijk', 'nicht konvex': 'niet convex',
        'Ein Viereck im Raum mit dem Parallelogramm seiner Seitenmitten': 'Een vierhoek in de ruimte met het parallellogram van de middens van zijn zijden',
        // ebenelim (lb3-3): Koordinatenform = vergelijking van het vlak, Durchstoßpunkt = snijpunt, Spurdreieck = spoordriehoek
        'Koordinatenform': 'Vergelijking', 'Gerade und Ebene': 'Lijn en vlak', 'Eine Ebene im Raum mit ihrem Spurdreieck': 'Een vlak in de ruimte met zijn spoordriehoek',
    },
    phrase: [
        // nl0: the helpers of the module (outside every widget; check.mjs gy11lk-vek/*)
        // eqRow
        [', Koeffizient von ', ', coëfficiënt van '], [', rechte Seite', ', rechterlid'],
        // book nl-5 mathe13lk-nl:
        // ebenenlage
        ['Die linke Seite von $E_2$ ist das ', 'Het linkerlid van $E_2$ is '], ['-Fache der linken Seite von $E_1$. Rechts: $', ' keer het linkerlid van $E_1$. Rechts: $'],
        ['Beide Gleichungen sind gleichwertig: <b>identisch</b>.', 'Beide vergelijkingen zijn gelijkwaardig: <b>samenvallend</b>.'],
        ['Das System hat keine Lösung: <b>parallel</b> und verschieden.', 'Het stelsel heeft geen oplossing: <b>evenwijdig</b> en verschillend.'],
        ['Die linken Seiten sind keine Vielfachen: Die Ebenen <b>schneiden</b> sich in einer Geraden. Freie Variable $',
            'De linkerleden zijn geen veelvouden: de vlakken <b>snijden</b> elkaar in een lijn. Vrije variabele $'],
        [' = t$, übrig bleibt für $', ' = t$, er blijft over voor $'], ['Gelöst: $', 'Opgelost: $'], ['Schnittgerade: <b>$g', 'Snijlijn: <b>$g'],
        ['. Ganzzahliger Richtungsvektor: $', '. Richtingsvector met gehele getallen: $'],
        ['$ und $', '$ en $'],
        // book nl-22 mathegy11lk-nl:
        // koordsys
        ['Zylinderkoordinaten', 'Cilindercoördinaten'], ['Kugelkoordinaten', 'Bolcoördinaten'], ['Kartesisch: $P(', 'Cartesisch: $P('],
        [')$. Alle Punkte mit demselben $r$ liegen auf einem Zylindermantel um die $z$-Achse.', ')$. Alle punten met dezelfde $r$ liggen op een cilindermantel om de $z$-as.'],
        ['^\\circ)$ mit der Länge $\\varphi$ und der Breite $\\vartheta$', '^\\circ)$ met de lengtegraad $\\varphi$ en de breedtegraad $\\vartheta$'],
        [')$. Alle Punkte mit demselben $r$ liegen auf einer Kugel um den Ursprung; auf der Erde sind $\\varphi$ und $\\vartheta$ die geografische Länge und Breite.',
        ')$. Alle punten met dezelfde $r$ liggen op een bol om de oorsprong; op aarde zijn $\\varphi$ en $\\vartheta$ de geografische lengte en breedte.'],
        // linabh
        ['$r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{o}$ als Gleichungssystem: $', '$r\\vec{a} + s\\vec{b} + t\\vec{c} = \\vec{o}$ als stelsel vergelijkingen: $'],
        ['Das Gauß-Verfahren führt auf die Einheitsmatrix: Nur $r = s = t = 0$ löst das System. Die Vektoren sind <b>linear unabhängig</b>, sie liegen nicht in einer Ebene.',
        'De methode van Gauss leidt tot de eenheidsmatrix: alleen $r = s = t = 0$ is een oplossing van het stelsel. De vectoren zijn <b>lineair onafhankelijk</b>, ze liggen niet in één vlak.'],
        ['Das System hat auch Lösungen mit Zahlen, die nicht alle null sind', 'Het stelsel heeft ook oplossingen met getallen die niet allemaal nul zijn'],
        ['. Die Vektoren sind <b>linear abhängig</b>: ', '. De vectoren zijn <b>lineair afhankelijk</b>: '],
        ['$\\vec{c}$ liegt in der Ebene von $\\vec{a}$ und $\\vec{b}$ (komplanar).', '$\\vec{c}$ ligt in het vlak van $\\vec{a}$ en $\\vec{b}$ (complanair).'],
        ['$\\vec{a}$ und $\\vec{b}$ sind parallel (kollinear).', '$\\vec{a}$ en $\\vec{b}$ zijn evenwijdig (collineair).'],
        // mittenviereck
        ['Gleiche Vektoren: Zwei Gegenseiten des Mittenvierecks sind parallel und gleich lang, beide halb so lang wie die Diagonale $AC$. Ebenso $',
        'Gelijke vectoren: twee overstaande zijden van de vierhoek van de middens zijn evenwijdig en even lang, allebei half zo lang als de diagonaal $AC$. Net zo $'],
        ['Die Ecken $A$, $B$, $C$, $D$ liegen in einer Ebene.', 'De hoekpunten $A$, $B$, $C$, $D$ liggen in één vlak.'],
        ['Die Ecken liegen <b>nicht</b> in einer Ebene: ein räumliches Viereck.', 'De hoekpunten liggen <b>niet</b> in één vlak: een ruimtelijke vierhoek.'],
        [' Das Mittenviereck ist trotzdem immer ein ebenes <b>Parallelogramm</b>.', ' De vierhoek van de middens is toch altijd een vlak <b>parallellogram</b>.'],
        // ebenelim
        ['$\\vec{u}$ und $\\vec{v}$ sind linear abhängig. Sie spannen keine Ebene auf.', '$\\vec{u}$ en $\\vec{v}$ zijn lineair afhankelijk. Ze spannen geen vlak op.'],
        ['Die Zeilen mit ', 'Vermenigvuldig de rijen met '], [' multiplizieren und addieren. Dann fallen die Parameter weg: $r$-Glieder $', ' en tel ze op. Dan vallen de parameters weg: termen met $r$: $'],
        ['$s$-Glieder $', 'termen met $s$: $'], ['Koordinatenweise: $', 'Per coördinaat: $'], ['Koordinatenform: <b>$', 'Vergelijking van het vlak: <b>$'], ['Koordinatenform $', 'Vergelijking van het vlak $'],
        ['$. Einsetzen von $Q(', '$. Invullen van $Q('], ['$: <b>$Q$ liegt nicht in $E$</b>.', '$: <b>$Q$ ligt niet in $E$</b>.'],
        ['In der Parameterform gehört $Q$ zu $r = ', 'In de vectorvoorstelling hoort $Q$ bij $r = '], ['$ einsetzen: $', '$ invullen: $'],
        ['Der Richtungsvektor $\\vec{w}$ darf nicht der Nullvektor sein.', 'De richtingsvector $\\vec{w}$ mag niet de nulvector zijn.'],
        ['Immer wahr: <b>$g$ liegt in $E$</b>.', 'Altijd waar: <b>$g$ ligt in $E$</b>.'],
        ['Ein Widerspruch: <b>$g$ ist parallel zu $E$</b> und hat keinen Punkt mit ihr gemeinsam.', 'Een tegenspraak: <b>$g$ is evenwijdig met $E$</b> en heeft geen enkel punt met $E$ gemeen.'],
        ['Genau eine Lösung $t = ', 'Precies één oplossing $t = '], ['$: <b>Durchstoßpunkt $S(', '$: <b>snijpunt $S('],
        // linabh3d: "…, die nicht alle null sind, denn $c = a + b$"
        [', denn $', ', want $'],
    ],
    rule: [
        // nl0: notation of the module, for every book
        // book nl-5 mathe13lk-nl:
        // book nl-22 mathegy11lk-nl:
        // ebenelim: the Spurpunkte of a plane are its points on the axes (vektoren.js has the line's "Snijpunten met de coördinaatvlakken")
        [/(Koordinatenform: <b>\$[^<]*\$<\/b>\. )Spurpunkte: (keine(?=<\/p>))?/g, (m, a, k) => a + 'Snijpunten met de assen: ' + (k ? 'geen' : '')],
        // ebenelim: "Die Zeilen mit 3, 4 und 6 multiplizieren" - the "und" between the factors
        [/(Die Zeilen mit [^<$]*?) und /g, '$1 en '],
    ]
});
