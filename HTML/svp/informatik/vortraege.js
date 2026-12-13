// Talk-topic list for the SVP pages. Ten topics per Lerngruppe (editable in place), two name
// fields per topic. Since 23.09.2026 every Lerngruppe keeps a list of its OWN - the plan-wide
// list only serves as the template a group starts from (Doc: "Vortraege echt unabhaengig,
// sicher getrennt"); before, one list per plan was shared by all its class pages.
//
// The NAMES live in Supabase (svp_vortrag_namen), never on the device. They are readable by
// everybody, without login or key (Doc, 09.11.2026: "Alle Namen sollen von allen gesehen werden
// koennen, wer welche Vortraege haelt"; 16.11.2026: "die sollen die Kinder auch sehen, die sollen
// ueberhaupt nie mehr versteckt sein"): every save writes the plain text, column `name`. Names
// saved before only exist sealed with Doc's public key (`name_enc`, svp-crypto.js); Doc's browser,
// logged in and unlocked, publishes them once (backfillNames). Until the migration
// supabase/migrations/20261116_vortrag_namen_klartext.sql has run, the page keeps the old sealed
// way (plainCol === false). Include with
// <script src="vortraege.js" data-plan="fos11" data-klasse="a"></script>.
(function () {
    const script = document.currentScript;
    /* Lerngruppe: normalerweise aus dem Script-Tag (data-klasse="a"), bei Plaenen
       mit vielen Gruppen aber aus der URL (?g=FOS25-1). Der Stoff ist fuer alle
       Gruppen derselbe - nur die Namen haengen an der Gruppe, deshalb reicht EINE
       Seite mit Auswahl statt einer Datei je Gruppe (Doc, 01.09.2026). */
    const GROUPS_SRC = script && script.dataset.groups;   /* <plan>.untis.json - names the plan, groups come from svp-map.json */
    const slug = (s) => String(s).replace(/[^A-Za-z0-9-]+/g, '_');
    let urlG = '';
    try { urlG = new URLSearchParams(location.search).get('g') || ''; } catch (e) { }
    const KLASSE = urlG || (script && script.dataset.klasse) || 'a';
    const PLAN = (script && script.dataset.plan) || 'informatik9';
    const KEY_NAMES = 'svp-vortraege-namen:' + PLAN + KLASSE;
    /* one list per Lerngruppe, in the browser as well: shared by plan, a list
       changed offline for one group would go up for the next one opened */
    const KEY_TOPICS = 'svp-vortraege-themen:' + PLAN + '/' + KLASSE;

    /* two talks on the same day: every date twice, in place order */
    const twice = (days) => days.flatMap((d) => [d, d]);

    /* one entry per plan: ten talk topics + the badge label/colour of each Lernbereich */
    const PLANS = {
        /* Mathe 11 BGY (Doc, 26.10.2026): a presentation about a mathematician, made over the Christmas
           holidays and only UPLOADED - graded as a small grade before the Notenstopp of Mon 18.01.2027; who
           also presents it live gets a bonus point. No talk dates. BGY26-1 and BGY26-2 are one coupled group
           (as in Info). fach: the subject in the page title and heading. */
        mathe11: {
            fach: 'Mathematik',
            page: 'mathe11.html', back: 'Mathematik BGY 11',
            sub: 'Mathematikerinnen und Mathematiker und ihre Mathematik in unserem Unterricht · Präsentation über die Weihnachtsferien, Abgabe per Upload bis So 03.01.2027 · wer sie zusätzlich vorträgt, bekommt einen Bonuspunkt',
            switchLabel: 'Kurs wechseln',
            klassen: [['a', 'BGY26-1 + BGY26-2']],
            dates: [],
            labels: { lb2: ['Gleichungen', 'b-orange'], lb3: ['Funktionen', 'b-cyan'], st: ['Stochastik', 'b-violet'], ge: ['Geometrie', 'b-teal'], wb: ['Zahlen & Ideen', 'b-green'] },
            topics: [
                { lb: 'lb2', title: 'Al-Chwarizmi: Wie die Algebra zu ihrem Namen kam', sub: 'Ergänzen und Ausgleichen (al-dschabr): eine Gleichung aus seinem Buch so lösen, wie wir es heute tun — und woher das Wort „Algorithmus“ kommt.' },
                { lb: 'lb3', title: 'Leonardo Fibonacci und die Kaninchen', sub: 'Die Folge 1, 1, 2, 3, 5, 8 … als Wachstumsmodell, der goldene Schnitt in Sonnenblume und Kunst.' },
                { lb: 'lb3', title: 'John Napier und Jost Bürgi: Rechnen mit Logarithmen', sub: 'Wie man vor dem Taschenrechner mit Tabellen multiplizierte — die Idee hinter dem Logarithmus, den wir im Januar lernen.' },
                { lb: 'lb3', title: 'Jakob Bernoulli, der Zinseszins und die Zahl e', sub: 'Was passiert, wenn die Bank immer öfter Zinsen zahlt? Exponentielles Wachstum mit Zahlen vorgerechnet.' },
                { lb: 'lb3', title: 'Galileo Galilei und das Fallgesetz', sub: 'Kugeln auf der schiefen Ebene, s = ½ g t²: warum die Wurfbahn eine Parabel ist.' },
                { lb: 'lb3', title: 'René Descartes: das Koordinatensystem', sub: 'Wie aus Geometrie Algebra wurde — Punkte, Geraden und Funktionsgraphen in einem Bild.' },
                { lb: 'lb3', title: 'Leonhard Euler und das f(x)', sub: 'Der fleißigste Mathematiker der Geschichte: der Funktionsbegriff, die Schreibweise f(x) und die Königsberger Brücken.' },
                { lb: 'lb3', title: 'Joseph Fourier: alles ist Schwingung', sub: 'Jeder Ton lässt sich aus Sinuskurven zusammensetzen — vom Klang zur Sinusfunktion im Unterricht.' },
                { lb: 'lb3', title: 'Katherine Johnson: Bahnen für die NASA', sub: 'Die Mathematikerin aus „Hidden Figures“: wie man ohne Computer die Flugbahn einer Raumkapsel berechnet.' },
                { lb: 'st', title: 'Blaise Pascal und Pierre de Fermat: ein Streit ums Würfelspiel', sub: 'Der Briefwechsel von 1654 und die Geburt der Wahrscheinlichkeitsrechnung — mit Baumdiagramm vorgerechnet.' },
                { lb: 'st', title: 'Carl Friedrich Gauß: der Fürst der Mathematiker', sub: 'Die Summe 1 bis 100 im Kopf, die Glockenkurve auf dem Zehnmarkschein und das Gauß-Verfahren.' },
                { lb: 'ge', title: 'Archimedes: Kugel, Zylinder und π', sub: 'Warum er Kugel und Zylinder auf seinem Grabstein wollte — Volumen und Oberfläche, wie wir sie in Woche 6 berechnet haben.' },
                { lb: 'ge', title: 'Hypatia von Alexandria', sub: 'Mathematikerin der Antike: Kegelschnitte, Astronomie und ihr Leben in einer gefährlichen Zeit.' },
                { lb: 'ge', title: 'Maryam Mirzakhani', sub: 'Die erste Frau mit der Fields-Medaille: gekrümmte Flächen und Billardbahnen, anschaulich erklärt.' },
                { lb: 'wb', title: 'Ada Lovelace: das erste Programm', sub: 'Die Analytical Engine und die Bernoulli-Zahlen — warum sie als erste Programmiererin gilt.' },
                { lb: 'wb', title: 'Emmy Noether: Symmetrie', sub: 'Ihr berühmter Satz in einfachen Worten — und was Achsen- und Punktsymmetrie von Funktionen damit zu tun haben.' },
                { lb: 'wb', title: 'Srinivasa Ramanujan und die Zahl 1729', sub: 'Ein Autodidakt aus Indien schreibt nach Cambridge: Reihen, Zahlenmuster und die „Taxi-Zahl“.' }
            ]
        },
        /* Oberschule 9 — lb1 "Informationen und Daten", wb "Informatik und Automatisierung" */
        informatik9: {
            page: 'informatik9.html', back: 'Informatik 9',
            sub: 'Lernbereich 1 \u201eInformationen und Daten\u201c + Wahlbereich \u201eInformatik und Automatisierung\u201c',
            switchLabel: 'Klasse wechseln', artikel: 'der', vor: 'Klasse ',
            klassen: [['a', '9a'], ['b', '9b']],
            /* Talk dates by PLACE in the list - the Friday lessons of 9a and 9b
               in Untis, one talk per lesson (Doc, 12.09.2026). Since 18.09.2026 all
               talks start after the autumn holidays (Doc: "schiebe alle Vorträge auf
               nach den Herbstferien"; 02.10. is the Leistungstest, 09.10. class trip).
               After Christmas the lessons move to the morning, still on Fridays.
               Only the starting point: Doc changes each date on the page, and his
               choice wins (META_PAGE). */
            dates: ['2026-10-30', '2026-11-06', '2026-11-13', '2026-11-20', '2026-11-27',
                    '2026-12-04', '2026-12-11', '2026-12-18', '2027-01-08', '2027-01-15',
                    '2027-01-22', '2027-01-29'],
            labels: { lb1: ['LB 1', 'b-green'], wb: ['Wahlbereich', 'b-teal'] },
            topics: [
                { lb: 'lb1', title: 'Big Data im Alltag', sub: 'Welche Daten erzeugt dein Smartphone an einem einzigen Tag — und wer verdient damit Geld?' },
                { lb: 'lb1', title: 'Empfehlungsalgorithmen', sub: 'Wie entscheiden TikTok, YouTube und Spotify, was du als Nächstes siehst oder hörst?' },
                { lb: 'lb1', title: 'Datenbanken im Alltag', sub: 'Wie verwaltet ein Online-Shop Millionen Artikel, Kunden und Bestellungen — Tabelle, Datensatz, Datenfeld am echten Beispiel.' },
                { lb: 'lb1', title: 'Cookies, Tracking und Browserverlauf', sub: 'Wer sammelt beim Surfen was — und wozu? Was zeigt der eigene Browser, wenn man nachschaut?' },
                { lb: 'lb1', title: 'Datenschutz und DSGVO', sub: 'Recht auf informationelle Selbstbestimmung: Was darf Schule, Verein oder Shop über dich speichern?' },
                { lb: 'lb1', title: 'Passwörter und Datensicherheit', sub: 'Wie kommen Angreifer an Daten (Phishing, Leaks, schwache Passwörter) — und wie schützt man sich?' },
                { lb: 'wb', title: 'Künstliche Intelligenz: Wie lernt ein Computer?', sub: 'Trainingsdaten, Muster, Fehler — erklärt an Teachable Machine oder ChatGPT.' },
                { lb: 'wb', title: 'Smart Home und Sprachassistenten', sub: 'Alexa, Siri & Co.: Bequemlichkeit oder Überwachung? Mikrofon, Cloud, Profile.' },
                { lb: 'wb', title: 'Bots, Fake-Accounts und Fake News', sub: 'Wie werden Meinungen im Netz beeinflusst — und woran erkennt man es?' },
                { lb: 'lb1', title: 'Industrie 4.0 und das Internet der Dinge', sub: 'Wenn Maschinen miteinander reden: Chancen und Risiken automatisierter Datenverarbeitung.' }
            ]
        },
        /* BGY 11 (Einführungsphase) — lb1 "Informatik als Wissenschaft", lb2 "Persönliches
           Informationsmanagement", lb3 "IT-Sicherheit und Ökologie", lb4 "Projekt
           Informationsmanagement", wb "Datenkomprimierung und Fehlererkennung" */
        inf11: {
            page: 'inf11.html', back: 'Informatik BGY 11',
            sub: 'Lernbereich 1 \u201eInformatik als Wissenschaft\u201c, Lernbereich 2 \u201ePers\u00f6nliches Informationsmanagement\u201c, Lernbereich 3 \u201eIT-Sicherheit und \u00d6kologie\u201c + Wahlbereich \u201eDatenkomprimierung\u201c',
            switchLabel: 'Kurs wechseln',
            /* BGY26-1 and BGY26-2 are ONE coupled group in Untis (Info and Mathe),
               so one joint list since 15.09.2026 (Doc: "zusammen"). The old b rows
               stay in the database untouched; inf11b-vortraege.html shows this
               joint list as well. */
            klassen: [['a', 'BGY26-1 + BGY26-2']],
            /* Talk dates by PLACE: two talks per Tuesday double lesson (one per
               lesson), since 18.09.2026 starting after the autumn holidays (Doc:
               "lass alle nach den Herbstferien beginnen"). Doc's date wins.
               Doc, 06.10.2026: "schieb bitte alle Vorträge zwei Wochen nach hinten. In der Info elf" - every
               Tuesday two weeks later; 22.12. is in the Christmas holidays, so the seventh pair goes to 05.01. */
            /* dates: twice(['2026-10-27', '2026-11-03', '2026-11-10', '2026-11-17', '2026-11-24',
                          '2026-12-01', '2026-12-08']), */
            dates: twice(['2026-11-10', '2026-11-17', '2026-11-24', '2026-12-01', '2026-12-08',
                          '2026-12-15', '2027-01-05']),
            labels: { lb1: ['LB 1', 'b-orange'], lb2: ['LB 2', 'b-cyan'], lb3: ['LB 3', 'b-violet'], lb4: ['LB 4', 'b-teal'], wb: ['Wahlbereich', 'b-green'] },
            topics: [
                { lb: 'lb1', title: 'Meilensteine der Rechentechnik', sub: 'Von Schickard und Zuse bis zum Rechenzentrum: Welche Idee war jeweils der eigentliche Sprung?' },
                { lb: 'lb1', title: 'Informatik als Werkzeug anderer Wissenschaften', sub: 'Simulation, Bildgebung, Bioinformatik: Wo entscheidet der Rechner heute über eine Erkenntnis?' },
                { lb: 'lb2', title: 'Vom Signal zur Information', sub: 'Digitalisierung von Ton oder Bild an einem konkreten Beispiel: Abtastung, Quantisierung, Datenmenge.' },
                { lb: 'lb2', title: 'Quellenkritik im Netz', sub: 'Impressum, Autorschaft, Belege, Interessenlage — ein Kriterienraster an drei echten Webseiten vorgeführt.' },
                { lb: 'lb2', title: 'Urheberrecht und Lizenzen im Schulalltag', sub: 'Bilder, Musik, KI-Ergebnisse: Was darf in eine Präsentation, und was sagen Creative Commons dazu?' },
                { lb: 'lb3', title: 'Social Engineering', sub: 'Phishing, Pretexting, CEO-Fraud: Der Mensch als Sicherheitslücke — echte Fälle und die Gegenmaßnahmen.' },
                { lb: 'lb3', title: 'Angriffe auf kritische Infrastrukturen', sub: 'Ransomware in Klinik, Stadtwerk oder Verwaltung: Ablauf eines Vorfalls und was danach passieren muss.' },
                { lb: 'lb3', title: 'Klassische Chiffren und ihr Bruch', sub: 'Caesar und Vigenère selbst geknackt — und warum genau das bei heutiger Verschlüsselung nicht mehr geht.' },
                { lb: 'lb3', title: 'Der ökologische Fußabdruck der Digitalisierung', sub: 'Streaming, Rechenzentren, Geräteproduktion, E-Schrott — Zahlen statt Bauchgefühl.' },
                { lb: 'wb', title: 'Datenkomprimierung: wie Dateien schrumpfen', sub: 'Verlustfrei gegen verlustbehaftet, Huffman am eigenen Text — und woran man ein überkomprimiertes Bild erkennt.' }
            ]
        },
        /* BGY 12 (Grundkurs) — lb1 "Informatische Modellierung", lb2 "Modellierung von
           Datenbanken", lb3 "Algorithmen und Programme" (Beginn, Rest in Jgst. 13),
           wb "Künstliche Intelligenz". Eine einzige Lerngruppe (BGY25), die Bezeichnung
           kommt aus svp-map.json — deshalb data-groups auf der Seite. */
        inf12: {
            page: 'inf12.html', back: 'Informatik BGY 12',
            sub: 'Lernbereich 1 \u201eInformatische Modellierung\u201c, Lernbereich 2 \u201eModellierung von Datenbanken\u201c, Lernbereich 3 \u201eAlgorithmen und Programme\u201c + Wahlbereich \u201eK\u00fcnstliche Intelligenz\u201c \u00b7 Wer erst nach dem Notenstopp (Mo 18.01.2027) dran ist, l\u00e4dt die Pr\u00e4sentation bis Do 14.01.2027 hoch \u2013 bewertet wird sie im 1. Halbjahr',
            switchLabel: 'Kurs wechseln',
            klassen: [['a', 'BGY25']],
            /* Talk dates by PLACE: one talk per week, Doc's date on the page wins.
               Since the autumn holidays BGY25 has Informatik on THURSDAY (Untis, 14:45),
               no longer on Tuesday; talks from next week on (Doc, 26.10.2026). 19.11. was
               left out for "Betriebsruhe Campus" - that only concerns the Campus, not KES
               (Doc, 28.10.2026). Place 4 moves from 03.12. (Klausur 1) to 10.12., two talks
               that day; places 9 to 12 come after the Notenstopp of Mon 18.01.2027 and hand
               their presentation in by Thu 14.01., see sub (Doc, 03.11.2026: "freie Hand",
               "Hauptsache, wir sind compliant"). */
            dates: ['2026-11-05', '2026-11-12', '2026-11-26', '2026-12-10', '2026-12-10',
                    '2026-12-17', '2027-01-07', '2027-01-14', '2027-01-21', '2027-01-28',
                    '2027-02-04', '2027-02-25'],
            labels: { lb1: ['LB 1', 'b-orange'], lb2: ['LB 2', 'b-cyan'], lb3: ['LB 3', 'b-violet'], wb: ['Wahlbereich', 'b-green'] },
            topics: [
                { lb: 'lb1', title: 'Was ein Modell weglässt', sub: 'Wetter, Verkehr, Epidemie: dieselbe Wirklichkeit in drei Modellen — und die Entscheidung, die jeweils daran hängt.' },
                { lb: 'lb1', title: 'Prozesse sichtbar machen: eEPK und BPMN', sub: 'Ein echter Ablauf aus Betrieb oder Schule, zweimal notiert — welche Notation trägt welche Frage?' },
                { lb: 'lb1', title: 'Warum Großprojekte aus dem Ruder laufen', sub: 'Netzplan, kritischer Pfad, Meilensteine — vorgeführt an einem berühmten Fehlschlag wie BER oder Elbphilharmonie.' },
                { lb: 'lb1', title: 'Klassen statt Kästen', sub: 'Objekte, Attribute, Methoden: ein Gegenstand aus der eigenen Fachrichtung objektorientiert modelliert.' },
                { lb: 'lb2', title: 'Von der Miniwelt zum ER-Diagramm', sub: 'Wie aus einer Beschreibung in Alltagssprache ein Datenmodell wird — an einem selbst gewählten Beispiel entwickelt.' },
                { lb: 'lb2', title: 'Wenn eine Tabelle sich selbst widerspricht', sub: 'Redundanz und Anomalien an einem kaputten Schema — und die Reparatur durch Normalisierung.' },
                { lb: 'lb2', title: 'SQL live: eine Frage an Millionen Zeilen', sub: 'SELECT, JOIN, GROUP BY am laufenden System vorgeführt — wie aus Rohdaten eine Antwort wird.' },
                { lb: 'lb2', title: 'Wem gehören die Daten in der Datenbank?', sub: 'Auskunft, Berichtigung, Löschung: was die DSGVO technisch verlangt — und was das für den Entwurf bedeutet.' },
                { lb: 'lb3', title: 'Sortieren im Wettrennen', sub: 'Zwei Verfahren an 10, 1.000 und einer Million Zahlen — Laufzeit zum Zusehen statt zum Glauben.' },
                { lb: 'wb', title: 'Wie ein neuronales Netz lernt — und wo es irrt', sub: 'Trainingsdaten, Muster, Fehler: ein selbst trainiertes Beispiel, dazu Bias und Halluzination als Grenze.' }
            ]
        },
        /* BGY 13 (Grundkurs, Abiturjahrgang) — lb3 "Algorithmen und Programme"
           (Fortsetzung), lb4 "Projekt Webtechnologie" (4A), wb "Quanteninformatik".
           One Lerngruppe (BGY24) from svp-map.json, like inf12. */
        inf13: {
            page: 'inf13.html', back: 'Informatik BGY 13',
            sub: 'Lernbereich 3 „Algorithmen und Programme“, Lernbereich 4A „Projekt Webtechnologie“ + Wahlbereich „Quanteninformatik“',
            switchLabel: 'Kurs wechseln',
            klassen: [['a', 'BGY24']],
            /* Talk dates by PLACE: one talk per week, Doc's date wins. Since the autumn
               holidays BGY24 has Informatik on THURSDAY (Untis, 13:30), no longer on
               Monday; talks from next week on, 19.11. left out (Betriebsruhe Campus) -
               same as inf12 (Doc, 26.10.2026). */
            dates: ['2026-11-05', '2026-11-12', '2026-11-26', '2026-12-03', '2026-12-10',
                    '2026-12-17', '2027-01-07', '2027-01-14', '2027-01-21', '2027-01-28',
                    '2027-02-04', '2027-02-25'],
            labels: { lb3: ['LB 3', 'b-violet'], lb4: ['LB 4A', 'b-teal'], wb: ['Wahlbereich', 'b-green'] },
            topics: [
                { lb: 'lb3', title: 'Vom ggT zum RSA-Schlüssel', sub: 'Der euklidische Algorithmus ist über 2300 Jahre alt — und steckt heute im Herzen jeder sicheren Verbindung. Wie hängt beides zusammen?' },
                { lb: 'lb3', title: 'Suchen in Milliarden Datensätzen', sub: 'Lineare Suche, binäre Suche, Hashing, Suchindex: Warum eine Suchmaschine in Millisekunden antwortet.' },
                { lb: 'lb3', title: 'Rekursion: Wenn sich ein Problem selbst aufruft', sub: 'Türme von Hanoi, Fraktale, Ordnerbäume — elegant gelöst, und wann die Rekursion den Speicher sprengt.' },
                { lb: 'lb3', title: 'Objektorientierung in echten Programmen', sub: 'Klassen, Vererbung, Oberflächen: Wie ein großes Programm in handliche Teile zerfällt — an einem Open-Source-Projekt gezeigt.' },
                { lb: 'lb3', title: 'Was kein Computer kann', sub: 'Endlichkeit, Laufzeit, Halteproblem: Warum es Fragen gibt, die kein Programm je beantworten wird.' },
                { lb: 'lb3', title: 'Wenn Algorithmen entscheiden', sub: 'Kredit, Bewerbung, Strafjustiz: Wer trägt die Verantwortung, wenn ein System diskriminiert — und wie prüft man es?' },
                { lb: 'lb4', title: 'Eine Seite für alle Geräte', sub: 'Media Queries, flexible Raster, mobile first: Wie eine Webseite auf Handy, Tablet und Beamer gleich gut aussieht.' },
                { lb: 'lb4', title: 'Wie die Seite in den Browser kommt', sub: 'DNS, TCP/IP, HTTP: Der Weg einer Anfrage vom Namen bis zum fertigen Bild — live mitverfolgt.' },
                { lb: 'lb4', title: 'Sicherheitslücken im eigenen Webprojekt', sub: 'SQL-Injection, XSS, Passwort-Hashing, HTTPS: die typischen Lücken finden und schließen.' },
                { lb: 'wb', title: 'Quantencomputer: Hype oder Revolution?', sub: 'Qubit, Überlagerung, Verschränkung — was ein Quantencomputer heute wirklich kann und was er für die Verschlüsselung bedeutet.' }
            ]
        },
        /* FOS 11 — lb1 "Persönliches Informationsmanagement", lb2 "IT-Sicherheit und Ökologie",
           wb "Kryptografie in der Informatik" */
        fos11: {
            page: 'fos11.html', back: 'Informatik FOS 11',
            sub: 'Lernbereich 1 \u201ePers\u00f6nliches Informationsmanagement\u201c, Lernbereich 2 \u201eIT-Sicherheit und \u00d6kologie\u201c + Wahlbereich \u201eKryptografie\u201c',
            switchLabel: 'Klasse wechseln',
            klassen: [['a', 'FOS26-1'], ['b', 'FOS26-2']],
            labels: { lb1: ['LB 1', 'b-orange'], lb2: ['LB 2', 'b-cyan'], wb: ['Wahlbereich', 'b-green'] },
            topics: [
                { lb: 'lb1', title: 'Recherchestrategien, die wirklich tragen', sub: 'Suchoperatoren, Fachdatenbanken, Bibliothekskataloge — wie kommt man an Quellen, die einer Prüfung standhalten?' },
                { lb: 'lb1', title: 'Quellenkritik: Wem kann man glauben?', sub: 'Impressum, Autorschaft, Belege, Interessenlage — ein Kriterienraster an drei echten Webseiten vorgeführt.' },
                { lb: 'lb1', title: 'Wissen ordnen statt sammeln', sub: 'Ordnerstruktur, Tags, Zettelkasten, Literaturverwaltung — wie strukturiert man Information für ein ganzes Schuljahr?' },
                { lb: 'lb1', title: 'Zusammenarbeit in der Cloud', sub: 'Gleichzeitig am selben Dokument: Versionen, Rechte, Konflikte — und was schiefgeht, wenn niemand die Regeln kennt.' },
                { lb: 'lb1', title: 'Gestaltungsregeln für Layout und Visualisierung', sub: 'Typografie, Kontrast, Weißraum, Diagrammwahl: dieselbe Aussage einmal gut und einmal schlecht dargestellt.' },
                { lb: 'lb1', title: 'Identität im Netz', sub: 'Profil, Inszenierung, digitaler Fußabdruck — was ein Personaler über dich findet, bevor du den Raum betrittst.' },
                { lb: 'lb2', title: 'Social Engineering', sub: 'Phishing, Pretexting, CEO-Fraud: Der Mensch als Sicherheitslücke — echte Fälle und die Gegenmaßnahmen.' },
                { lb: 'lb2', title: 'Angriffe auf kritische Infrastrukturen', sub: 'Ransomware in Klinik, Stadtwerk oder Verwaltung: Ablauf eines Vorfalls und was danach passieren muss.' },
                { lb: 'lb2', title: 'Der ökologische Fußabdruck der Digitalisierung', sub: 'Streaming, Rechenzentren, Geräteproduktion, E-Schrott — Zahlen statt Bauchgefühl.' },
                { lb: 'wb', title: 'Verschlüsselung: von Caesar bis Ende-zu-Ende', sub: 'Symmetrisch, asymmetrisch, Schlüsselaustausch — warum ein Messenger sicher sein kann und was das Schloss im Browser bedeutet.' }
            ]
        },
        /* FOS 12 — lb1 "Modellierung von Datenbanken", lb2 "Algorithmen und Programme",
           lb3 "Projekt Webtechnologie", wb "Objektorientierte Programmierung" */
        fos12: {
            page: 'fos12.html', back: 'Informatik FOS 12',
            sub: 'Lernbereich 1 \u201eDatenbanken\u201c, Lernbereich 2 \u201eAlgorithmen und Programme\u201c, Lernbereich 3A \u201eWebtechnologie\u201c + Wahlbereich \u201eOOP\u201c \u00b7 Wer erst nach dem Notenstopp (Mo 18.01.2027) dran ist, l\u00e4dt die Pr\u00e4sentation bis Fr 15.01.2027 hoch \u2013 bewertet wird sie im 1. Halbjahr',
            switchLabel: 'Klasse wechseln',
            klassen: [['a', 'FOS25-1'], ['b', 'FOS25-2']],
            /* Talk dates by PLACE, one list per Lerngruppe (key = the group key in
               ?g=): every group comes fortnightly for four lessons on its own day,
               two talks per such day - one per double lesson (Doc, 15.09.2026).
               Taken from Untis; holidays and Buss- und Bettag are already left out.
               Since 18.09.2026 all talks start after the autumn holidays (Doc): each
               group's one date before them is gone, one more at the end in the same
               fortnight rhythm (over Christmas to the next one, as FOS25-1 already
               had it). Doc's date on the page still wins (META_PAGE).
               Doc, 26.10.2026: "bitte nicht heute ... next time" - talks from next
               week on, on the group's real Untis days; FOG25-1, FOS25-2 and FOW25-1
               start one appointment later. */
            dates: {
                'FOG25-1': twice(['2026-11-09', '2026-11-23', '2026-12-07', '2026-12-21', '2027-01-04',
                    '2027-01-18', '2027-02-01']),
                'FOG25-2_FOW25-2': twice(['2026-11-02', '2026-11-16', '2026-11-30', '2026-12-14', '2027-01-11',
                    '2027-01-25', '2027-02-22']),
                'FOS25-1': twice(['2026-11-04', '2026-12-02', '2026-12-16', '2027-01-13', '2027-01-27',
                    '2027-02-24', '2027-03-10']),
                'FOS25-2': twice(['2026-11-11', '2026-11-25', '2026-12-09', '2027-01-06', '2027-01-20',
                    '2027-02-03', '2027-03-03']),
                /* 27.10. ("Projekt") and 22.12. are cancelled in Untis. Three talks per appointment from 24.11. on, so all
                   eleven come before the Notenstopp Mon 18.01.2027 (Doc, 03.11.2026: "notfalls ... 3 Vortraege halten
                   und Period"); 10.11. keeps its two beside the Klassenarbeit KI. */
                'FOW25-1': ['2026-11-10', '2026-11-10', '2026-11-24', '2026-11-24', '2026-11-24', '2026-12-08', '2026-12-08',
                    '2026-12-08', '2027-01-05', '2027-01-05', '2027-01-05']
                    .concat(twice(['2027-01-19', '2027-02-02', '2027-03-02']))
            },
            labels: { lb1: ['LB 1', 'b-orange'], lb2: ['LB 2', 'b-cyan'], lb3: ['LB 3A', 'b-violet'], wb: ['Wahlbereich', 'b-green'] },
            topics: [
                { lb: 'lb1', title: 'Datenbanken hinter den Kulissen', sub: 'Was passiert bei einer Bestellung, einer Fahrkarte, einem Arzttermin? Datenbasis und DBMS an einem echten System.' },
                { lb: 'lb1', title: 'Redundanz, Konsistenz, Integrität', sub: 'Wie sich eine schlecht entworfene Tabelle selbst widerspricht — mit Beispiel und Reparatur durch Normalisierung.' },
                { lb: 'lb1', title: 'SQL: eine Frage an Millionen Datensätze', sub: 'SELECT, JOIN, GROUP BY live vorgeführt — wie aus Rohdaten eine Antwort wird.' },
                { lb: 'lb1', title: 'NoSQL und große Datenmengen', sub: 'Wenn Tabellen nicht mehr reichen: Dokument-, Graph- und Key-Value-Datenbanken im Vergleich zum relationalen Modell.' },
                { lb: 'lb2', title: 'Von der Idee zum Algorithmus', sub: 'Struktogramm, Programmablaufplan, GRAFCET: dasselbe Problem in drei Darstellungen — welche taugt wofür?' },
                { lb: 'lb2', title: 'Warum manche Programme ewig brauchen', sub: 'Lineare Suche gegen binäre Suche, Sortierverfahren im Rennen — Laufzeit zum Anfassen.' },
                { lb: 'lb2', title: 'Bugs, Tests und Fehlersuche', sub: 'Wie Profis Fehler finden: Debugger, Testfälle, Grenzwerte — und die teuersten Softwarefehler der Geschichte.' },
                { lb: 'wb', title: 'Objektorientierung an einem Beispiel', sub: 'Klasse, Objekt, Vererbung, Kapselung — an einem Modell aus der eigenen Fachrichtung entwickelt.' },
                { lb: 'lb3', title: 'Wie eine Webseite in den Browser kommt', sub: 'HTTP, Server, Client, Rendering: der Weg einer Anfrage in unter zehn Minuten.' },
                { lb: 'lb3', title: 'Sicherheit von Webanwendungen', sub: 'SQL-Injection, XSS, Passwort-Hashing, HTTPS — die typischen Lücken und wie man sie schließt.' }
            ]
        }
    };
    /* the built-in dates of a plan by place, for one Lerngruppe - one list for the
       whole plan (9a/9b share their Fridays) or one per group */
    function datesFor(def, klasse) {
        const d = def && def.dates;
        return (Array.isArray(d) ? d : (d && d[klasse])) || [];
    }

    /* ---------- Abgabe-Ordner in OneDrive ----------
       Seit dem 21.09.2026 hat JEDE Lerngruppe ihren eigenen UPLOAD-Ordner
       (UNTERRICHT/INFO FO 12/FOG25-1/UPLOAD und so fort), damit nicht die
       Dateien aller Gruppen in einem Topf landen.

       Die Adresse steht NICHT hier, sondern in Supabase (svp_plan_edits,
       META_PAGE dieser Lerngruppe, Feld `upload`) - genau wie bei den
       Abgabe-Knoepfen der Wochenzeilen. Grund: ein Freigabelink endet auf
       "?e=TOKEN", und dieses Token IST die Schreibberechtigung fuer den
       Ordner. Dieses Repo ist public und die Historie vergisst nichts, also
       gehoert so ein Link in die Datenbank und nie in den Quelltext
       (Doc, 21.09.2026).

       Es muss der Link aus "Copy Link" sein (.../:f:/g/...): der Link aus
       Docs eigener Ordneransicht (.../_layouts/15/onedrive.aspx) antwortet
       anonym mit 403 (gemessen 31.08.2026). Erzeugen kann ihn nur Doc von
       Hand - die IBB-IT laesst die Graph-App nicht zu (AADSTS65002).
       Solange nichts hinterlegt ist, sagt der Knopf genau das, statt ins
       Leere zu fuehren. */
    function uploadFor() { return meta.upload || ''; }
    /* Data mode (data-mode="data"): the SVP plan page loads this file only for the
       talk dates and topics - svp-plan.js writes "Vortrag: 1 · Titel" into the week
       of each talk (Doc, 18.09.2026). One source for both pages, no page is built. */
    if (script && script.dataset.mode === 'data') {
        window.SVP_VORTRAEGE = { PLANS: PLANS, arrange: arrange, datesFor: datesFor };
        return;
    }
    const PLAN_DEF = PLANS[PLAN] || PLANS.informatik9;
    /* the subject in title and heading - Informatik unless the plan says otherwise (mathe11) */
    const FACH = PLAN_DEF.fach || 'Informatik';
    const TOPICS = PLAN_DEF.topics;

    const LB_LABEL = PLAN_DEF.labels;

    const $ = (id) => document.getElementById(id);
    const loadJSON = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
    const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    /* The talks are a LIST, not a fixed ten: Doc arranges the order himself and
       duplicates a topic when two groups take the same subject (Doc,
       04.09.2026). The order is a pure display matter - every entry carries its
       own `id`, and that id IS the `idx` column in the database, so a card can
       move without dragging a pupil's entry along with it.
       Topics carry no personal data and therefore stay in localStorage, one
       list per Lerngruppe (KEY_TOPICS). Stored shape:
       { v: 2, list: [ { id, lb, title, sub } ] } - the older index-keyed
       override object is lifted into that shape the first time it is read. */
    function loadList() {
        const o = loadJSON(KEY_TOPICS);
        if (Array.isArray(o.list) && o.list.length) {
            const seen = new Set();
            const out = [];
            o.list.forEach((e) => {
                const id = +e.id;
                /* the same id twice would mean two cards sharing three places */
                if (!Number.isFinite(id) || id < 0 || seen.has(id)) return;
                seen.add(id);
                const b = TOPICS[id] || {};
                out.push({
                    id: id,
                    lb: e.lb || b.lb || Object.keys(LB_LABEL)[0],
                    title: typeof e.title === 'string' ? e.title : (b.title || ''),
                    sub: typeof e.sub === 'string' ? e.sub : (b.sub || '')
                });
            });
            if (out.length) return out;
        }
        return TOPICS.map((t, i) => ({
            id: i,
            lb: t.lb,
            title: o[i] && typeof o[i].title === 'string' ? o[i].title : t.title,
            sub: o[i] && typeof o[i].sub === 'string' ? o[i].sub : t.sub
        }));
    }

    /* the live list: render, the drag handle and the card menu all work on this
       one array; localStorage is only written when something is committed */
    let list = loadList();
    const topics = () => list;
    const posOf = (id) => list.findIndex((e) => e.id === id);
    /* The shared topics in THEIR order - the one a Lerngruppe without an order
       of its own shows. `list` is the same set, arranged for this Lerngruppe
       (see META_PAGE). */
    let catalogue = list.slice();

    /* the topics in the order of `order`; any not named there go to the end */
    function arrange(cat, order) {
        if (!Array.isArray(order) || !order.length) return cat.slice();
        const byId = new Map(cat.map((e) => [e.id, e]));
        const out = [];
        order.forEach((id) => { const e = byId.get(+id); if (e) { out.push(e); byId.delete(+id); } });
        cat.forEach((e) => { if (byId.has(e.id)) out.push(e); });
        return out;
    }

    /* Texts from the list, but the shared order left alone: moving a card in
       9a must not move it in 9b. New topics are appended, removed ones drop out. */
    function mergeCatalogue(prev, cur) {
        const byId = new Map(cur.map((e) => [e.id, e]));
        const pick = (e) => ({ id: e.id, lb: e.lb, title: e.title, sub: e.sub });
        const out = [];
        (prev || []).forEach((p) => { const e = byId.get(p.id); if (e) { out.push(pick(e)); byId.delete(p.id); } });
        cur.forEach((e) => { if (byId.has(e.id)) out.push(pick(e)); });
        return out;
    }

    /* ------------------------------------------------------------------
       Names — in the cloud, never stored on any device.
       Table svp_vortrag_namen holds one row per (plan, klasse, topic, slot).
       Anybody may set a slot (the pupils sign up on their own phones), and
       anybody may read the plain name (column `name`) - the whole class sees
       who gives which talk, logged in or not. The sealed column `name_enc`
       (svp-crypto.js) is no longer written; only entries from before
       16.11.2026 still have it, and Doc's unlocked browser publishes those
       (backfillNames). Changing a taken slot stays as it was: the database
       lets an anonymous browser touch it for ten minutes only.
       ------------------------------------------------------------------ */
    const TABLE = 'svp_vortrag_namen';
    const QS = 'plan=eq.' + encodeURIComponent(PLAN) + '&klasse=eq.' + encodeURIComponent(KLASSE);
    /* slot ids this browser wrote itself — so a pupil can still correct his own
       typo while somebody else's entry stays protected. Ids only, no names. */
    const MINE_KEY = 'svp-vortraege-mine:' + PLAN + KLASSE;

    /* Two names per topic are the rule; a third pupil can join a talk, so every
       topic has a third slot that stays hidden until it is needed (Doc, 01.09.2026). */
    const blank = () => ({ taken: false, enc: null, name: null });
    /* One triple per topic ID, not per position: after a duplicate the ids are
       no longer 0..9, and a card that is moved keeps its own three places. */
    const slotMap = {};
    const S = (id) => slotMap[id] || (slotMap[id] = [blank(), blank(), blank()]);
    list.forEach((e) => S(e.id));
    /* which ids the database really has rows for - a duplicated topic has none
       until they are created, see ensureRows() */
    const rowsIn = new Set();
    /* An empty answer is an answer too: a brand-new plan has no rows at all,
       and waiting for "at least one row" meant they were never created - the
       pupils' names went nowhere (mathe11, Doc 27.10.2026). */
    let slotsRead = false;
    /* KLASSE is a real Lerngruppe of this plan - only then may an EMPTY slot
       table be filled, so a mistyped ?g= never leaves rows behind. The
       timetable groups are confirmed in buildSwitch(). */
    let groupKnown = !GROUPS_SRC && (PLAN_DEF.klassen || []).some((k) => k[0] === KLASSE);
    /* Wie viele Namensfelder eine Zeile zeigt. Zwei sind die Regel, drei fuer
       ein Trio - und eins fuer alle, die allein vortragen (Doc, 08.09.2026:
       "wenn man alleine arbeiten moechte soll das auch gehen"). Nur im Browser,
       nichts davon steht in der Datenbank. Belegte Plaetze bleiben immer
       sichtbar, egal was hier steht: minFields setzt die Untergrenze. */
    const fields = new Map();     /* id -> gewuenschte Feldzahl 1..3, nur in diesem Browser */
    const minFields = (i) => { const s = S(i); return s[2].taken ? 3 : s[1].taken ? 2 : 1; };
    /* Die gewuenschte Feldzahl steht seit dem 21.09.2026 auch in der Cloud
       (meta.fields, je Lerngruppe) - vorher lebte sie nur im Arbeitsspeicher
       und war nach jedem Neuladen wieder zwei (Doc: "man kann loeschen, nach
       reload ist er wieder da"). Was dieser Browser gerade eingestellt hat,
       gewinnt; darunter liegt der Cloud-Wert, darunter die Vorgabe zwei.
       Belegte Plaetze setzen ueber minFields() ohnehin die Untergrenze - ein
       Feld mit Namen laesst sich nie wegklappen. */
    const fieldCount = (i) => {
        const want = fields.has(i) ? fields.get(i) : (+(meta.fields || {})[i] || 2);
        return Math.max(minFields(i), want);
    };
    const mine = new Set(Object.keys(loadJSON(MINE_KEY)));
    const markMine = (i, j) => { mine.add(i + '-' + j); const o = {}; mine.forEach((k) => { o[k] = 1; }); saveJSON(MINE_KEY, o); };

    /* The names this browser wrote itself, in MEMORY only - never on the device.
       They are what lets a pupil keep typing in his own field instead of
       running into a read-only field in the middle of a word, and they are
       gone on the next reload (Doc, 04.09.2026: single letters in the list).
       The race guard in pushSlot() hangs on them as well. */
    const myNames = new Map();

    const A = () => window.svpAuth;
    const unlocked = () => !!(window.svpCrypto && svpCrypto.hasPrivate());

    /* ------------------------------------------------------------------
       The class list (Doc, 03.12.2026: "nur die vollen Namen ... nicht mehr
       selber eintippen, von uns eine Auswahlbox"). Once Doc has uploaded the
       list of a Lerngruppe (tools/vortrag-namensliste.js), a name field no
       longer takes free text: typing searches the list, and only a name
       picked from it is saved. The list is ciphertext in svp_plan_edits and
       opens only with the class key from the Teams link (or Doc's unlocked
       key); the slot stores "#id", never the name - see svp-namensliste.js.
       Without an uploaded list the page works as before.
       ------------------------------------------------------------------ */
    const NL = () => window.svpNamensliste || null;
    const nlReady = window.svpNamensliste ? Promise.resolve() : new Promise((ok) => {
        if (!script || !script.src) { ok(); return; }
        const s = document.createElement('script');
        s.src = new URL('../svp-namensliste.js', script.src).href;
        s.onload = ok;
        s.onerror = ok;                         /* without it the page simply stays in the free-text way */
        document.head.appendChild(s);
    });
    let roster = { state: 'none' };             /* svpNamensliste.open(): none | locked | stale | open */
    let rosterEdits = null;                     /* the list row as last read (ciphertext) */
    const rosterOn = () => roster.state !== 'none';
    const rosterOpen = () => roster.state === 'open';
    /* the class-list id behind a slot text: "#id", or an old typed entry that is exactly a name of the list */
    function rosterIdOf(raw) {
        if (!rosterOpen() || raw == null) return null;
        if (NL().isRef(raw)) return roster.byId.has(raw.slice(1)) ? raw.slice(1) : null;
        const n = NL().norm(raw);
        const hit = roster.names.find((e) => NL().norm(e.n) === n);
        return hit ? hit.id : null;
    }
    /* What a slot text reads as: an id from the list becomes the name - or null while the list cannot be
       opened here (the field then says "vergeben"). Typed text from before stays as it is. */
    function display(raw) {
        if (raw == null) return null;
        if (!NL() || !NL().isRef(raw)) return raw;
        const e = rosterOpen() && roster.byId.get(raw.slice(1));
        return e ? e.n : null;
    }

    function setStatus(text, bad) {
        const el = $('vt-status');
        if (!el) return;
        el.textContent = text || '';
        el.classList.toggle('bad', !!bad);
        toast(el, text, bad);
    }

    /* The status line sits above the list, out of sight as soon as one scrolls to a card: a mark,
       a name or points typed further down saved - or failed - without anybody seeing it (Doc,
       26.11.2026, points by hand: "geht nicht"). So while the line is off screen, the same message
       also shows at the bottom edge of the window; a failure stays longer. A click closes it. */
    let toastTimer = 0;
    function toast(line, text, bad) {
        let t = $('vt-toast');
        const r = line.getBoundingClientRect();
        const seen = r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
        if (!text || seen) { if (t) t.hidden = true; return; }
        if (!t) {
            t = document.createElement('div');
            t.id = 'vt-toast';
            t.className = 'vt-toast';
            t.setAttribute('role', 'status');
            t.setAttribute('aria-live', 'polite');
            t.addEventListener('click', () => { t.hidden = true; });
            document.body.appendChild(t);
        }
        t.textContent = text;
        t.classList.toggle('bad', !!bad);
        t.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { t.hidden = true; }, bad ? 9000 : 4500);
    }

    /* Does the database have the plain column yet? null = not asked yet,
       true = yes, false = the migration has not run: then the page works the
       old way (names sealed, readable for Doc alone) instead of failing. */
    let plainCol = null;
    /* PostgREST's answer to a column it does not know: 42703 in a select,
       PGRST204 in a request body. Remembered, so the next try leaves it out. */
    async function lacksPlain(res) {
        if (res.ok || res.status !== 400) return false;
        let j = null;
        try { j = await res.clone().json(); } catch (e) { return false; }
        const hit = !!j && (j.code === '42703' || j.code === 'PGRST204') && /\bname\b/.test(String(j.message || ''));
        if (hit) plainCol = false;
        return hit;
    }

    /* Read the slot table. The plain name comes for everybody; logged in the
       old sealed copy comes along as well, anonymously it does not - PostgREST
       refuses that column to anon. */
    async function fetchSlots() {
        const a = A();
        if (!a) return;
        const cols = () => 'idx,slot,taken' + (plainCol === false ? '' : ',name');
        let rows = null;
        let asked = cols();
        if (a.hasSession()) {
            try {
                let res = await a.api(TABLE + '?' + QS + '&select=' + asked + ',name_enc');
                if (await lacksPlain(res)) res = await a.api(TABLE + '?' + QS + '&select=' + (asked = cols()) + ',name_enc');
                if (res.ok) rows = await res.json();
            } catch (e) { /* stale session: fall through to the anonymous read */ }
        }
        if (!rows) {
            const get = () => fetch(a.DB_URL + '/rest/v1/' + TABLE + '?' + QS + '&select=' + (asked = cols()), {
                headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY }
            });
            let res = await get();
            if (await lacksPlain(res)) res = await get();
            if (!res.ok) throw new Error('HTTP ' + res.status);
            rows = await res.json();
        }
        if (asked.indexOf(',name') >= 0) plainCol = true;
        Object.keys(slotMap).forEach((k) => slotMap[k].forEach((s) => { s.taken = false; s.enc = null; s.name = null; }));
        rowsIn.clear();
        slotsRead = true;
        /* Eintragen heisst UPDATE - anonyme Browser duerfen keine Zeilen anlegen.
           Fehlen sie (neue Lerngruppe, noch nicht angelegt), ginge jeder Name
           still ins Leere. Doc, angemeldet, legt sie hier an; alle anderen
           bekommen es laut gesagt statt Schweigen. */
        if (!rows.length) {
            if (a.hasSession() && groupKnown) { await ensureRows(); return; }
            setStatus('Für diese Lerngruppe sind in der Datenbank noch keine Plätze angelegt — Namen können nicht gespeichert werden.', true);
            return;
        }
        rows.forEach((r) => {
            const s = S(r.idx)[r.slot];
            if (!s) return;
            rowsIn.add(r.idx);
            s.taken = !!r.taken;
            s.enc = r.name_enc || null;
            s.name = s.taken && r.name != null ? r.name : null;
        });
        await decryptAll();
        await ensureRows();
        backfillNames();                          /* Doc only; runs once per page load, not awaited */
    }

    /* The plain name from the database is what everybody sees. Only an entry
       saved before 16.11.2026 can still lack it: unlocked, Doc's browser opens
       the sealed copy instead (and backfillNames publishes it); anybody else
       sees the placeholder - or his own entry, which this tab still knows. */
    async function decryptAll() {
        const canOpen = unlocked();
        for (const id of Object.keys(slotMap)) {
            for (let j = 0; j < 3; j++) {
                const s = slotMap[id][j];
                const k = id + '-' + j;
                if (!s.taken) { myNames.delete(k); s.name = null; continue; }   /* freed: forget it */
                if (s.name != null) continue;
                if (!canOpen || !s.enc) { s.name = myNames.has(k) ? myNames.get(k) : null; continue; }
                try { s.name = await svpCrypto.open(s.enc); } catch (e) { s.name = '??'; }
            }
        }
    }

    /* Names sealed before 16.11.2026 have no plain text yet, and only Doc's
       browser - logged in AND unlocked - can read them. So that browser
       publishes them: one query for every taken slot of the WHOLE table whose
       `name` is still empty (one visit of any talk page covers all groups,
       also those without a page of their own), open each blob, PATCH the text
       back. Narrow on purpose: `name=is.null` never overwrites a published
       name, and `name_enc=eq.<blob>` makes sure the text belongs to exactly
       the entry that was decrypted - a slot changed in the meantime is left
       alone. The database keeps the entry's time for such a PATCH, so no old
       entry opens its ten-minute window again (svp_vortrag_namen_touch).
       Once per page load; afterwards the query simply comes back empty, and
       the key is never needed for a name again. */
    const BACKFILL_OFF = true;                    /* see backfillNames */
    let backfillRun = null;
    let backfillSaid = false;                     /* the backfill reported in the status line */
    function backfillNames() {
        /* Off since 07.12.2026: a name sealed now is sealed on purpose (typed by
           hand, see pushSlot) and must never be published as plain text. Every
           entry from before 16.11.2026 got its plain text long ago and has been
           a class-list id since 07.12.2026. */
        if (BACKFILL_OFF) return null;
        const a = A();
        if (backfillRun || plainCol !== true || !a || !a.hasSession() || !unlocked()) return backfillRun;
        backfillRun = (async () => {
            let rows;
            try {
                const res = await a.api(TABLE + '?taken=is.true&name=is.null&name_enc=not.is.null' +
                    '&select=plan,klasse,idx,slot,name_enc&limit=2000');
                if (!res.ok) throw new Error('HTTP ' + res.status);
                rows = await res.json();
            } catch (e) { backfillSaid = true; setStatus('Alte Namen nicht freigegeben: ' + e.message, true); return 0; }
            if (!rows.length) return 0;
            let done = 0, bad = 0;
            const one = async (r) => {
                let text;
                try { text = await svpCrypto.open(r.name_enc); } catch (e) { bad++; return; }
                if (!text) { bad++; return; }
                const path = TABLE + '?plan=eq.' + encodeURIComponent(r.plan) +
                    '&klasse=eq.' + encodeURIComponent(r.klasse) +
                    '&idx=eq.' + r.idx + '&slot=eq.' + r.slot +
                    '&name=is.null&name_enc=eq.' + encodeURIComponent(r.name_enc) + '&select=idx';
                try {
                    const res = await a.api(path, {
                        method: 'PATCH', headers: { Prefer: 'return=representation' },
                        body: JSON.stringify({ name: text })
                    });
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    if ((await res.json()).length) done++;
                } catch (e) { bad++; }
            };
            /* a handful at a time: a few hundred rows in seconds, not minutes */
            for (let n = 0; n < rows.length; n += 8) await Promise.all(rows.slice(n, n + 8).map(one));
            if (done || bad) {
                backfillSaid = true;
                setStatus((done ? done + (done === 1 ? ' alter Name' : ' alte Namen') + ' für alle sichtbar gemacht' : '') +
                    (bad ? (done ? ' — ' : '') + bad + ' nicht freigegeben' : '') + '.', !done);
            }
            return done;
        })();
        return backfillRun;
    }

    /* Write one slot. An empty text clears it. Works logged out (that is how a
       pupil signs up); logged in it goes through the session for symmetry. */
    /* Thrown when the slot was claimed by somebody else in the meantime. */
    function SlotTakenError() { this.name = 'SlotTaken'; this.message = 'Platz war schon vergeben'; }
    SlotTakenError.prototype = Object.create(Error.prototype);

    /* Thrown when a slot is older than the ten-minute grace period and the
       database therefore refuses to let an anonymous browser change it. */
    function GraceOverError() { this.name = 'GraceOver'; this.message = 'Aenderungsfrist abgelaufen'; }
    GraceOverError.prototype = Object.create(Error.prototype);

    async function pushSlot(i, j, text) {
        const a = A();
        if (!a) throw new Error('Kein Cloud-Zugang');
        /* Since 07.12.2026 no readable name lands in the database any more
           (Doc: "ja, alle umstellen bitte"): the plain column only takes a pick
           from the class list ("#id", svp-namensliste.js) or an empty slot. A
           name typed by hand (a group without a class list) is only sealed for
           Doc's key, as before 16.11.2026; name goes null beside it, so no
           readable copy is left. name_enc goes null with an id, so an old sealed
           copy can never tell a different story than the entry on show. */
        const bodyFor = async () => {
            const ts = new Date().toISOString();
            const noName = !text || !!(NL() && NL().isRef(text));
            if (plainCol !== false && noName) return { taken: !!text, name: text || null, name_enc: null, ts: ts };
            if (text && !(window.svpCrypto && svpCrypto.available && await svpCrypto.hasPublic())) {
                throw new Error('Kein Schlüssel eingerichtet');
            }
            const sealed = { taken: !!text, name_enc: text ? await svpCrypto.seal(text) : null, ts: ts };
            if (plainCol !== false) sealed.name = null;
            return sealed;
        };
        let body = await bodyFor();

        /* CLAIMING a free slot must never overwrite somebody who was a second
           faster. Two browsers that both loaded the page while the slot was free
           would otherwise both PATCH the row, and the later write wins - which is
           exactly how sign-ups got overwritten (Doc, 02.09.2026).
           `taken=is.false` moves the decision into the database: the update
           touches the row only while it is still free, so the loser changes
           nothing and gets told. Doc, logged in, keeps the unconditional path -
           he has to be able to correct things. */
        /* Anonymous writes always ask for the changed rows back. Not just to
           catch a lost race: since 02.09.2026 the database also refuses to touch
           a slot that has been taken for more than ten minutes, so a late
           CLEARING attempt changes nothing either - and without the returned
           rows the page would cheerfully report "gespeichert".
           Only idx/slot/taken are selected; name_enc is not readable for anon,
           and asking for it would fail the whole request. */
        const anon = !a.hasSession();
        /* ... but only when CLAIMING somebody else's ground. Without the
           isMine() exception the browser locked itself out: the debounce saves
           the first letter, the slot is taken, and every further save of the
           SAME field failed the guard and was reported as "somebody was faster"
           - which is why single letters ended up in the list (Doc, 04.09.2026).
           The exception hangs on myNames, not on the stored mine-flag: it holds
           only for a slot this browser wrote in THIS session, so a flag left
           over from a reset class can never wave an overwrite through. */
        const guard = !!text && anon && !myNames.has(i + '-' + j);
        let path = TABLE + '?' + QS + '&idx=eq.' + i + '&slot=eq.' + j;
        if (guard) path += '&taken=is.false';
        if (anon) path += '&select=idx,slot,taken';
        const prefer = anon ? 'return=representation' : 'return=minimal';

        const send = () => a.hasSession()
            ? a.api(path, { method: 'PATCH', headers: { Prefer: prefer }, body: JSON.stringify(body) })
            : fetch(a.DB_URL + '/rest/v1/' + path, {
                method: 'PATCH',
                headers: {
                    apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY,
                    'Content-Type': 'application/json', Prefer: prefer
                },
                body: JSON.stringify(body)
            });
        let res = await send();
        /* the plain column is not there yet: once more the old, sealed way */
        if (await lacksPlain(res)) { body = await bodyFor(); res = await send(); }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        if (anon) {
            const rows = await res.json().catch(() => []);
            if (!rows.length) {
                /* Which of the two refused it is decided by the filter we sent,
                   not by the text: with the guard the row was no longer free,
                   without it the row is ours and the database's ten-minute rule
                   turned it down. Deciding by `text` blamed a "faster
                   classmate" for every late correction (Doc, 04.09.2026). */
                if (guard) throw new SlotTakenError();
                throw new GraceOverError();
            }
        }
        S(i)[j].taken = !!text;
        S(i)[j].enc = body.name_enc || null;
        S(i)[j].name = text || null;
        if (text) myNames.set(i + '-' + j, text); else myNames.delete(i + '-' + j);
    }

    /* One-off migration: names that an earlier version left in this browser's
       localStorage are pushed up and then removed from the device. */
    async function migrateLocalNames() {
        const old = loadJSON(KEY_NAMES);
        const keys = Object.keys(old);
        if (!keys.length || rosterOn()) return false;   /* a class list takes no typed names */
        if (plainCol === false && !(window.svpCrypto && svpCrypto.available && await svpCrypto.hasPublic())) return false;
        setStatus('Namen aus diesem Browser werden übernommen …');
        for (const k of keys) {
            const i = parseInt(k, 10);
            const v = Array.isArray(old[k]) ? old[k] : [];
            for (let j = 0; j < 2; j++) {   /* the old local format never had a third name */
                const name = (v[j] || '').trim();
                if (!name || !TOPICS[i]) continue;
                /* somebody is sitting there now - an old local leftover must
                   never push a live entry out of the way */
                if (S(i)[j].taken) continue;
                try { await pushSlot(i, j, name); markMine(i, j); } catch (e) { setStatus('Übernahme fehlgeschlagen: ' + e.message, true); return false; }
            }
        }
        try { localStorage.removeItem(KEY_NAMES); } catch (e) { }
        setStatus('Namen übernommen und aus diesem Browser gelöscht.');
        return true;
    }

    let editing = false;
    /* das "Aktionen"-Menue der Kopfleiste, gebaut in buildPage (svp-drop.js) */
    let vtMenu = null;

    /* A taken slot is read-only for everybody but Doc: the name is on show for
       the whole class, but a writable field would only ever let one pupil
       overwrite another. A slot THIS browser wrote stays clearable with a
       click, so a pupil can still fix his own typo without being able to
       touch anybody else's. */
    function editable(i, j) {
        const s = S(i)[j];
        /* with a class list: nothing to type without the list open, and a name from the list on show */
        if (rosterOn() && !rosterOpen()) return false;
        if (!s.taken || myNames.has(i + '-' + j)) return true;
        /* Doc, logged in, may correct any entry - no key needed, the name is
           plain text. But only a field that shows a real name: an old entry
           not published yet shows "vergeben", "…" or "??" - a placeholder,
           and a placeholder must never become writable, or the next blur
           saves it over the real name. */
        return logged() && display(s.name) != null && s.name !== '??';
    }

    function isMine(i, j) {
        return mine.has(i + '-' + j);
    }

    function slotValue(i, j) {
        const s = S(i)[j];
        if (!s.taken) return '';
        if (s.name != null) {                   /* plain name: everybody sees who gives the talk */
            const d = display(s.name);          /* an id from the class list: the name, if the list is open here */
            if (d != null) return d;
            return isMine(i, j) && !logged() ? 'eingetragen' : 'vergeben';
        }
        if (unlocked()) return '…';
        const own = myNames.get(i + '-' + j);
        if (own != null) return display(own) != null ? display(own) : 'eingetragen';   /* our own entry, still known */
        /* an entry from before 16.11.2026 whose plain text Doc's browser has
           not published yet (backfillNames) */
        return isMine(i, j) ? 'eingetragen' : 'vergeben';
    }

    /* a read-only field that shows a real name, not a placeholder - styled as a name */
    function showsName(i, j) {
        const s = S(i)[j];
        return s.taken && s.name != null && s.name !== '??' && display(s.name) != null;
    }

    /* Everything typed but not yet saved has to survive a redraw. render()
       replaces the whole list, so without this a refresh in the wrong second
       swallows a half-typed name and the rest is typed into nothing - which is
       how fragments like "lene" reached the database (Doc, 04.09.2026). */
    function grabDrafts() {
        const act = document.activeElement;
        /* Clicking a toolbar button moves the focus off the field, so remember
           where the writing was: with an unsaved draft the caret goes back
           there, otherwise the pupil types the rest into the void. */
        const cur = act && act.id && act.id.indexOf('name-') === 0 ? act
            : (lastFocus && $(lastFocus)) || null;
        /* In edit mode the topic and its leitfrage exist ONLY in the DOM until
           "Fertig" is pressed - a redraw in between rebuilds them from the last
           saved version and the change is gone (Doc, 04.09.2026). readDom()
           lifts them into the list, so the next render writes them straight
           back out; only the caret has to be remembered by hand. */
        let editFocus = null;
        if (editing) {
            readDom();
            list.forEach((e) => {
                const row = $('row-' + e.id);
                if (!row) return;
                if (act === row.querySelector('.vt-title-text')) editFocus = { id: e.id, sel: '.vt-title-text' };
                if (act === row.querySelector('.vt-sub')) editFocus = { id: e.id, sel: '.vt-sub' };
            });
        }
        const vals = {};
        dirty.forEach((k) => {
            const el = $('name-' + k);
            if (el && !el.readOnly) vals[k] = el.value;
        });
        return {
            vals: vals,
            editFocus: editFocus,
            focus: cur ? cur.id : null,
            start: cur ? cur.selectionStart : 0,
            end: cur ? cur.selectionEnd : 0
        };
    }

    function putDrafts(d) {
        if (d.editFocus) {
            const row = $('row-' + d.editFocus.id);
            const el = row && row.querySelector(d.editFocus.sel);
            if (el) {
                el.focus();
                try {   /* caret to the end, so typing simply carries on */
                    const r = document.createRange();
                    r.selectNodeContents(el);
                    r.collapse(false);
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(r);
                } catch (e) { }
            }
        }
        /* the caret only returns to a field that really has unsaved text */
        const keep = d.focus && d.vals[d.focus.slice(5)] !== undefined;
        Object.keys(d.vals).forEach((k) => {
            const el = $('name-' + k);
            /* never back into a field that has meanwhile become somebody
               else's - the draft is then genuinely obsolete */
            if (el && !el.readOnly) el.value = d.vals[k];
        });
        if (!keep) return;
        const el = $(d.focus);
        if (!el || el.readOnly) return;
        el.focus();
        try { el.setSelectionRange(d.start, d.end); } catch (e) { }
    }

    /* "-" is out of play while the last field holds a name - stored in the
       cloud or only just typed (Doc, 12.09.2026: "wenn ein Name drin ist
       nicht -"). Grey then, and the tooltip says why. */
    function syncLess(i) {
        const b = $('less-' + i);
        if (!b) return;
        const n = fieldCount(i);
        const last = $('name-' + i + '-' + (n - 1));
        const full = S(i)[n - 1].taken || !!(last && last.value.trim());
        b.disabled = n <= 1 || full;
        b.title = n <= 1 ? 'Ein Namensfeld bleibt immer'
            : full ? 'Im letzten Feld steht ein Name — erst den Eintrag löschen'
            : 'Ein Namensfeld weniger';
    }

    /* Redezeit hinter der Ueberschrift (Doc, 21.09.2026). Acht Minuten je
       Person, dazu acht Minuten Fragezeit fuer den Vortrag - beides getrennt
       ausgewiesen, damit niemand die Fragezeit fuer Redezeit haelt. Die Zahl
       haengt an der Zahl der Namensfelder, waechst also mit, sobald ein
       dritter Name dazukommt. */
    /* Per plan since 04.12.2026 (Oberschule, informatik9: 5 + 5; every other
       plan 8 + 8): the minutes come from svpNoten.talkTime (svp-noten.js), the
       one table the grading sheet's stopwatch reads as well. svp-noten.js is
       loaded just after this script (see "weights and scale"): a chip drawn
       before it is there stays empty - never a guessed number - and is filled
       the moment it arrives (fillTimes). */
    function timeHtml(n) {
        const t = window.svpNoten && svpNoten.talkTime ? svpNoten.talkTime(PLAN) : null;
        if (!t) return '<span class="vt-time" data-n="' + n + '"></span>';
        const rede = n * t.perPerson;
        return '<span class="vt-time" title="' +
            n + (n === 1 ? ' Vortragende/r' : ' Vortragende') + ' × ' + t.perPerson +
            ' Minuten Redezeit, dazu ' + t.questions + ' Minuten für Fragen">' +
            '<span class="vt-time-rede">' + rede + ' min Rede</span>' +
            '<span class="vt-time-frage">' + t.questions + ' min Fragen</span>' +
            '</span>';
    }
    function fillTimes() {
        document.querySelectorAll('.vt-time[data-n]').forEach((el) => { el.outerHTML = timeHtml(+el.dataset.n); });
    }

    /* The cards in calendar order (Doc, 03.12.2026: "die Talks da mal bitte alle
       in Kalenderreihenfolge bringen") - for the EYE only. `list` stays the plan
       of places: the date still hangs on the place (dateOf), the number on the
       card is still the real place, and nothing about the order is saved. Same
       date: place order; no date: at the end, in place order. While editing the
       cards stand in place order, because dragging and "Nach oben / unten" move
       a card between places, not between dates. */
    const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
    function shownOrder() {
        const rows = list.map((t, pos) => ({ t: t, pos: pos, iso: dateOf(pos) }));
        if (editing) return rows;
        return rows.sort((a, b) => {
            const da = ISO_DAY.test(a.iso || ''), db = ISO_DAY.test(b.iso || '');
            if (da !== db) return da ? -1 : 1;
            if (da && a.iso !== b.iso) return a.iso < b.iso ? -1 : 1;
            return a.pos - b.pos;
        });
    }

    function render() {
        const box = $('list');
        const draft = grabDrafts();
        /* `i` is the topic's ID (its place in the database), `pos` its place in
           the plan (the number on the card) - the two part company as soon as a
           card is moved. The screen shows them in calendar order (shownOrder). */
        box.innerHTML = shownOrder().map(({ t, pos }) => {
            const i = t.id;
            const lb = LB_LABEL[t.lb] || LB_LABEL[Object.keys(LB_LABEL)[0]];
            const taken = rowTaken(i);
            const n = fieldCount(i);
            const inp = (j) => {
                const ro = editable(i, j) ? '' : ' readonly';
                /* read-only for Doc only while an old sealed entry is not published yet */
                const ttl = editable(i, j) ? (rosterOpen() ? ' title="Namen tippen oder aus der Klassenliste wählen"' : '')
                    : rosterOn() ? ' title="' + rosterLockTitle(i, j) + '"' : (logged()
                    ? (unlocked() ? ' title="Name nicht lesbar — Seite neu laden"'
                        : ' title="Alter, noch verschlüsselter Eintrag — einmal entsperren, dann steht er im Klartext da"')
                    : isMine(i, j)
                        ? ' title="Dein Eintrag — anklicken, um ihn zu löschen"'
                        : ' title="Dieser Platz ist vergeben"');
                /* without the list open the field is read-only; the line above the list says why */
                const ph = rosterOpen() ? 'Name wählen' : 'Name ' + (j + 1);
                return '<div class="vt-name n' + (j + 1) + '"><input type="text" id="name-' + i + '-' + j +
                    '" value="' + esc(slotValue(i, j)) + '" placeholder="' + ph + '"' + ro + ttl +
                    /* maxlength: the database takes at most 80 characters (svp_vortrag_namen_name_len) */
                    ' maxlength="80" autocomplete="off" spellcheck="false" aria-label="Name ' + (j + 1) + ' für Thema ' + (pos + 1) + '"></div>';
            };
            /* One field more goes up to three, one field less down to one - but
               only while the last field is free: folding a taken one away would
               make a name vanish from the page. Both buttons are always there
               (Doc, 12.09.2026); the one that cannot act right now is disabled
               and its tooltip says why. The state of "-" comes from syncLess,
               because a name only just typed counts as well. */
            const canAdd = n < 3;
            const knopf = (id, sign, title, ok, why) =>
                '<button type="button" class="vt-more" id="' + id + '-' + i + '"' +
                (ok ? '' : ' disabled') +
                ' title="' + (ok ? title : why) + '"' +
                ' aria-label="' + title + ' bei Thema ' + (pos + 1) + '">' + sign + '</button>';
            const more = '<span class="vt-more-box">' +
                knopf('less', '−', 'Ein Namensfeld weniger', true, '') +
                knopf('more', '+', 'Ein Namensfeld mehr', canAdd, 'Mehr als drei Namen gehen nicht') +
                '</span>';
            return '<div class="vt-row' + (taken ? ' taken' : '') +
                (n === 3 ? ' three' : n === 1 ? ' one' : '') + '" id="row-' + i + '">' +
                /* Direct child of the card, not of .vt-nr: the badge is pinned to
                   the CARD's corner, and .vt-nr is itself positioned (it centres
                   the number), which would otherwise become its anchor. */
                '<span class="badge ' + lb[1] + '">' + lb[0] + '</span>' +
                '<div class="vt-nr"' + (editing ? ' title="Ziehen, um die Reihenfolge zu ändern"' : '') +
                    '><span class="vt-nr-num">' + (pos + 1) + '</span></div>' +
                '<div class="vt-topic">' +
                    /* date in front of the title (Doc, 18.09.2026: "das Datum vor die Überschrift") */
                    '<div class="vt-title">' + dateHtml(i, pos) +
                        '<span class="vt-title-text">' + esc(t.title) + '</span>' +
                        timeHtml(n) + '</div>' +
                    '<div class="vt-sub">' + esc(t.sub) + '</div>' +
                    frageHtml(i) +                /* what the card asks its pupils */
                    '<div class="vt-grades"><span class="vt-grade-lbl">Bewerten</span>' +
                        ROLES.map(function (r) {
                            const done = graded(i, r[0]);
                            const sent = !!(bewIn[i] && bewIn[i][r[0]]);
                            /* .badge: the form of the Abgabe button beside them (svp-talks.css .badge.vt-grade) */
                            return '<button type="button" class="badge vt-grade' + (done ? ' done' : '') +
                                (sent ? ' full' : '') +
                                '" id="grade-' + r[0] + '-' + i + '" title="' +
                                (sent ? 'Bewertung ' + r[1] + ' ist abgegeben'
                                      : 'Bewertungsbogen ' + r[1] + ' für diesen Vortrag') +
                                '">' + r[1] + '</button>' + ptsHtml(i, r);
                        }).join('') + noteHtml(i, pos) + uploadHtml() + meldHtml(i) + '</div>' +
                /* Die Namensfelder stehen in EINEM Block, nicht als eigene
                   Grid-Zeilen: sonst dehnen sie sich mit dem Themenblock mit
                   und zwei Namen stehen weiter auseinander als drei
                   (Doc, 21.09.2026: "Abstand zweier wie dreier"). */
                '</div>' +
                '<div class="vt-names">' +
                    inp(0) + (n > 1 ? inp(1) : '') + (n > 2 ? inp(2) : '') +
                '</div>' + more +
                '</div>';
        }).join('');

        list.forEach((t, pos) => {
            const i = t.id;
            ROLES.forEach(function (r) {
                const gb = $('grade-' + r[0] + '-' + i);
                /* window.open has to run inside the click itself - awaiting the
                   save first would cost the user gesture and the popup blocker
                   would eat the tab. The handoff reads the names straight from
                   the fields, so it does not need the save to have finished;
                   flushAll only pushes them to the cloud and can run after. */
                if (gb) gb.addEventListener('click', function () {
                    openMatrix(i, pos, r[0], r[1]);
                    flushAll();
                });
                wirePts(i, pos, r);               /* Doc: points by hand */
                addBmView(i, pos, r);             /* Doc: look at the sheet behind the points */
            });
            wireMeta(i, pos);                     /* date and mark, see META_PAGE */
            wireMeld(i);                          /* "Problem" */
            const addBtn = $('more-' + i);
            if (addBtn) addBtn.addEventListener('click', () => {
                const next = Math.min(3, fieldCount(i) + 1);
                fields.set(i, next);
                saveFields(i, next);
                render();
                const el = $('name-' + i + '-' + (next - 1));
                if (el && !el.readOnly) el.focus();
            });
            const lessBtn = $('less-' + i);
            if (lessBtn) lessBtn.addEventListener('click', async () => {
                /* folding a field away must not swallow a half-typed name */
                await flushSave(i, fieldCount(i) - 1);
                const next = Math.max(1, fieldCount(i) - 1);
                fields.set(i, next);
                saveFields(i, next);
                render();
            });
            [0, 1, 2].forEach((j) => {
                const el = $('name-' + i + '-' + j);
                if (!el) return;
                el.classList.toggle('locked', !editable(i, j));
                el.classList.toggle('named', !editable(i, j) && showsName(i, j));
                el.classList.toggle('vt-todo', notPresented(i, j, el));   /* Doc's view: who has not given the talk yet */
                if (!editable(i, j)) {
                    if (isMine(i, j) && !logged()) { el.classList.add('mine'); el.addEventListener('click', () => clearMine(i, j)); }
                    else if (rosterOn() && !S(i)[j].taken) el.addEventListener('click', () => setStatus(rosterNote(), true));
                    return;
                }
                /* a class list: the field is a search over it, never free text (no draft, no debounced save) */
                if (rosterOpen()) { wireCombo(el, i, j); return; }
                el.classList.toggle('unsaved', failed.has(i + '-' + j));
                el.addEventListener('focus', () => { lastFocus = el.id; });
                el.addEventListener('input', () => { dirty.add(i + '-' + j); queueSave(i, j); syncLess(i); });
                el.addEventListener('blur', () => flushSave(i, j));
                /* Enter means "done" - otherwise the field keeps the name to
                   itself until the pupil happens to click somewhere else */
                el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
            });
            wireCard(t, pos);                     /* drag handle and right-click menu */
            addBmIcon(i, pos);                    /* grading-sheet icon in front of "Bewerten" */
        });
        /* Enter in a title ends the line instead of inserting a break */
        box.querySelectorAll('.vt-title-text').forEach((el) => {
            el.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
        });
        putDrafts(draft);
        list.forEach((t) => syncLess(t.id));      /* after the drafts: a typed name counts */
        sizeNrColumn();
        setEditing(editing);
        updateRosterNote();
        updateCount();
        updateKeyBtn();
        updateEditBtns();
        renderFundus();
        updateMeldBtn();
    }

    /* The tallest topic block sets the height of all of them, so the cards line
       up without a gap above "Bewerten". Each .vt-row is its own grid, so this
       cannot come from CSS alone. (The badge no longer needs measuring - it
       sits in the card's corner, outside the flow.) */
    function sizeNrColumn() {
        const box = $('list');
        if (!box) return;
        sizeDates(box);                           /* first: the date width decides where titles wrap */
        box.style.removeProperty('--vt-topic-h');
        let h = 0;
        box.querySelectorAll('.vt-topic').forEach(function (t) {
            h = Math.max(h, t.getBoundingClientRect().height);
        });
        if (h) box.style.setProperty('--vt-topic-h', Math.ceil(h) + 'px');
    }

    /* All date tags as wide as the widest on the page, so the titles after them
       start in one column (Doc, 18.09.2026: "ja!" - weekday and digits made the
       tags 63 to 85 px wide). Measured, not a fixed width: the pages differ. */
    function sizeDates(box) {
        const tags = box.querySelectorAll('.vt-date');
        tags.forEach(function (d) { d.style.minWidth = ''; });
        let w = 0;
        tags.forEach(function (d) { w = Math.max(w, d.getBoundingClientRect().width); });
        if (w) tags.forEach(function (d) { d.style.minWidth = Math.ceil(w) + 'px'; });
    }

    /* Orbitron may still be loading at first paint, and a badge measured in the
       fallback font comes out too narrow. */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sizeNrColumn);
    window.addEventListener('resize', sizeNrColumn);

    /* ---------- picking a name from the class list ---------- */

    /* who already has a place in this Lerngruppe: list id -> "Platz 3" (greyed out in the box - one place per person) */
    function rosterTaken() {
        const out = new Map();
        if (!rosterOpen()) return out;
        Object.keys(slotMap).forEach((k) => slotMap[k].forEach((s) => {
            if (!s.taken) return;
            const id = rosterIdOf(s.name);
            if (!id || out.has(id)) return;
            const p = list.findIndex((e) => e.id === +k);
            out.set(id, p >= 0 ? 'Platz ' + (p + 1) : 'eingetragen');
        }));
        return out;
    }

    function wireCombo(el, i, j) {
        const s = S(i)[j];
        const taken = rosterTaken();
        NL().combo(el, {
            names: roster.names,
            current: s.taken ? rosterIdOf(s.name) : null,
            shown: el.value,
            info: (id) => taken.get(id) || null,
            onPick: (id) => pickName(i, j, id),
            onClear: s.taken ? () => clearMine(i, j) : null,
            onNoMatch: (q) => setStatus('Kein Name der Klassenliste beginnt mit „' + q + '“.')
        });
        el.addEventListener('focus', () => { lastFocus = el.id; });
    }

    /* The same person on a second place: the box greys them out, but a phone that loaded the page a minute ago
       does not know yet - so one fresh look into the database right before the save. */
    async function placeOfRef(ref, i, j) {
        const a = A();
        try {
            const res = await fetch(a.DB_URL + '/rest/v1/' + TABLE + '?' + QS + '&taken=is.true&name=eq.' +
                encodeURIComponent(ref) + '&select=idx,slot', { headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY } });
            if (!res.ok) return null;
            const hit = (await res.json()).find((r) => !(r.idx === i && r.slot === j));
            if (!hit) return null;
            const p = list.findIndex((e) => e.id === hit.idx);
            return p >= 0 ? 'Platz ' + (p + 1) : 'einem ausgeblendeten Platz';
        } catch (e) { return null; }           /* the look is a courtesy; offline the save itself decides */
    }

    async function pickName(i, j, id) {
        const key = i + '-' + j;
        saving++;
        const run = (chains[key] || Promise.resolve()).then(() => savePick(i, j, id));
        chains[key] = run.catch(() => { });
        try { await run; } finally { saving--; }
    }

    async function savePick(i, j, id) {
        const e = roster.byId.get(id);
        if (!e) return;
        const ref = '#' + id;
        const key = i + '-' + j;
        try {
            setStatus('speichere …');
            const where = await placeOfRef(ref, i, j);
            if (where) {
                setStatus(e.n + ' steht schon auf ' + where + ' — ein Platz pro Person.', true);
                refresh();                        /* NOT awaited: refresh waits for this very chain */
                return;
            }
            await pushSlot(i, j, ref);
            markMine(i, j);
            failed.delete(key);
            dirty.delete(key);
            render();
            setStatus('☁ gespeichert: ' + e.n);
        } catch (err) {
            if (err.name === 'GraceOver') {
                setStatus(meldOk ? 'Ändern geht nur in den ersten zehn Minuten — bitte an der Karte auf „Problem“ klicken.'
                    : 'Ändern geht nur in den ersten zehn Minuten — bitte Herrn Alvers ansprechen.', true);
                render();
                return;
            }
            if (err.name === 'SlotTaken') {
                setStatus('Dieser Platz wurde gerade von jemand anderem belegt — bitte einen freien wählen.', true);
                refresh();                        /* NOT awaited, see above */
                return;
            }
            setStatus('☁ NICHT gespeichert: ' + err.message, true);
            render();
        }
    }

    /* why a field cannot be filled in right now - also the line above the list */
    function rosterNote() {
        if (roster.state === 'stale') return 'Dieser Klassen-Link ist veraltet — bitte den neuen Link aus Teams öffnen.';
        if (roster.state === 'locked') {
            return logged() ? 'Die Namensliste ist verschlüsselt — Aktionen › Entsperren, dann Namen auswählen.'
                : 'Eintragen geht nur über den Klassen-Link aus Teams — einmal öffnen, dann den eigenen Namen auswählen.';
        }
        if (rosterOpen()) {
            return logged() ? 'Namen aus der Klassenliste wählen — ein alter, getippter Eintrag lässt sich anklicken und dem vollen Namen zuordnen.'
                : 'Eintragen: ins Feld tippen oder klicken und den eigenen Namen aus der Klassenliste wählen.';
        }
        return '';
    }
    function rosterLockTitle(i, j) {
        const s = S(i)[j];
        if (!s.taken) return esc(rosterNote());
        if (isMine(i, j) && !logged()) return 'Dein Eintrag — anklicken, um ihn zu löschen';
        return display(s.name) == null ? 'Vergeben — die Namen sieht man mit dem Klassen-Link' : 'Dieser Platz ist vergeben';
    }
    function updateRosterNote() {
        const el = $('vt-nl-note');
        if (!el) return;
        const t = rosterNote();
        el.textContent = t;
        el.hidden = !t;
        el.classList.toggle('bad', rosterOn() && !rosterOpen());
        const b = $('btn-nl-link');
        if (b) { b.hidden = !(logged() && rosterOpen()); if (vtMenu) vtMenu.sync(); }
    }

    /* Doc: the class link of this Lerngruppe to post in Teams, with a QR code for the beamer. The live address
       even when the page runs locally; the key itself comes from the list he just opened. */
    function rosterLinkDialog() {
        if (!rosterOpen()) return;
        const live = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'https://www.docalvers.de' : location.origin;
        const url = NL().link(live + location.pathname.replace(/^\/HTML\//, '/') + location.search, roster.key);
        const ov = overlay(
            '<div class="svp-gate-card vt-dlg-card" role="dialog" aria-label="Klassen-Link">' +
            '<div class="svp-gate-title">Klassen-Link</div>' +
            '<div class="svp-gate-sub">' + esc(groupLabel) + ' · ' + roster.names.length + ' Namen · nur in Teams posten: ' +
                'wer den Link hat, sieht die Namensliste</div>' +
            '<div class="vt-nl-qr" id="vt-nl-qr"></div>' +
            '<input type="text" id="vt-nl-url" readonly value="' + esc(url) + '" aria-label="Klassen-Link">' +
            '<div class="svp-gate-row">' +
                '<button type="button" class="action secondary" id="vt-nl-close">Schließen</button>' +
                '<button type="button" class="action" id="vt-nl-copy">Kopieren</button>' +
            '</div></div>');
        const inp = ov.querySelector('#vt-nl-url');
        inp.addEventListener('focus', () => inp.select());
        ov.querySelector('#vt-nl-close').addEventListener('click', closeOverlay);
        ov.querySelector('#vt-nl-copy').addEventListener('click', async () => {
            try { await navigator.clipboard.writeText(url); setStatus('Klassen-Link kopiert.'); }
            catch (e) { inp.focus(); inp.select(); setStatus('Bitte mit Cmd+C kopieren.'); }
        });
        const draw = () => {
            const box = ov.querySelector('#vt-nl-qr');
            if (!box || typeof qrcode === 'undefined') return;
            const qr = qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            box.innerHTML = qr.createSvgTag({ scalable: true, margin: 2 });
        };
        if (typeof qrcode === 'undefined' && script && script.src) {
            const q = document.createElement('script');
            q.src = new URL('../qrcode.min.js', script.src).href;
            q.onload = draw;
            document.head.appendChild(q);
        } else draw();
    }

    /* the list row of this Lerngruppe, opened with what this browser has (link key, or Doc's unlocked key) */
    async function openRoster() {
        if (!NL()) { roster = { state: 'none' }; return; }
        try { roster = await NL().open(rosterEdits, PLAN, KLASSE); } catch (e) { roster = { state: 'locked' }; }
    }

    /* the pupil takes his own entry back: the slot goes free and editable again */
    async function clearMine(i, j) {
        try {
            setStatus('lösche …');
            await pushSlot(i, j, '');
            mine.delete(i + '-' + j);
            failed.delete(i + '-' + j);
            dirty.delete(i + '-' + j);
            const o = {}; mine.forEach((k) => { o[k] = 1; }); saveJSON(MINE_KEY, o);
            /* the field was on screen because it was taken; keep it open,
               otherwise it vanishes under the hand that just cleared it */
            fields.set(i, Math.max(fieldCount(i), j + 1));
            render();
            setStatus('Eintrag gelöscht.');
            const el = $('name-' + i + '-' + j);
            if (el) el.focus();
        } catch (e) {
            /* too late to take it back oneself - ask Doc instead, already on "Austragen" */
            if (e.name === 'GraceOver' && meldOk) {
                setStatus('Austragen geht selbst nur in den ersten zehn Minuten — bitte hier melden.', true);
                meldDialog(i, 'austragen');
                return;
            }
            setStatus('Löschen fehlgeschlagen: ' + e.message, true);
        }
    }

    /* Texts the database turned down for good (no key, grace period over). A
       redraw fires blur on the old input, which would save again - the same
       rejected text, forever. So it is tried once; one more keystroke, and it
       goes again. A plain network hiccup is NOT remembered here: that one is
       worth retrying on the next blur. */
    const lastTried = {};

    /* the name field the caret was in last - see grabDrafts() */
    let lastFocus = null;

    /* Fields a human has actually typed in since the last successful save.
       ONLY these are drafts and only these may be saved. Comparing "field
       differs from stored name" instead was a disaster: the first render runs
       before the names arrive, so every empty field counted as a draft "" and
       was written back over the freshly decrypted name - and a blur would then
       have pushed that "" into the database (Doc, 04.09.2026: "alle Namen weg"). */
    const dirty = new Set();

    /* typing is debounced, leaving the field saves at once */
    const timers = {};
    /* Slots whose last save failed - the field stays marked until it works, so
       an unsaved name never sits there looking finished. */
    const failed = new Set();
    /* Two saves of the same field must not overtake each other: the second
       PATCH could land first and the older text would win. */
    const chains = {};
    let saving = 0;
    function queueSave(i, j) {
        clearTimeout(timers[i + '-' + j]);
        timers[i + '-' + j] = setTimeout(() => flushSave(i, j), 800);
    }

    /* commit everything still pending, e.g. before re-reading the list */
    async function flushAll() {
        const keys = Object.keys(timers);
        for (const k of keys) {
            const p = k.split('-');
            await flushSave(+p[0], +p[1]);
        }
    }

    async function flushSave(i, j) {
        const key = i + '-' + j;
        clearTimeout(timers[key]);
        delete timers[key];
        saving++;
        const run = (chains[key] || Promise.resolve()).then(() => doSave(i, j));
        chains[key] = run.catch(() => { });
        try { await run; } finally { saving--; }
    }

    async function doSave(i, j) {
        const el = $('name-' + i + '-' + j);
        if (!el) return;
        /* A locked slot does not show a name but the words "vergeben" or
           "eingetragen". Saving THAT would seal the placeholder over the real
           entry - which is what "- Dritter Name" did, because it flushes every
           row, readonly or not (Doc, 04.09.2026). */
        if (!editable(i, j)) return;
        if (!dirty.has(i + '-' + j)) return;       /* nobody typed here: nothing to save */
        const text = el.value.trim();
        if (text === (S(i)[j].name || '') && !!text === S(i)[j].taken) { dirty.delete(i + '-' + j); return; }
        if (lastTried[i + '-' + j] === text) return;   /* refused before, unchanged since */
        try {
            /* a key is needed only the old way, before the plain column exists */
            if (plainCol === false && text && !(window.svpCrypto && svpCrypto.available && await svpCrypto.hasPublic())) {
                failed.add(i + '-' + j);
                lastTried[i + '-' + j] = text;
                el.classList.add('unsaved');
                setStatus('Kein Schlüssel eingerichtet — der Name wurde NICHT gespeichert.', true);
                return;
            }
            setStatus('speichere …');
            await pushSlot(i, j, text);
            if (text) markMine(i, j);
            $('row-' + i).classList.toggle('taken', rowTaken(i));
            updateCount();
            failed.delete(i + '-' + j);
            dirty.delete(i + '-' + j);
            delete lastTried[i + '-' + j];
            el.classList.remove('unsaved');
            setStatus('☁ gespeichert');
        } catch (e) {
            if (e.name === 'GraceOver') {
                clearTimeout(timers[i + '-' + j]);
                delete timers[i + '-' + j];
                /* No refresh: the database did not change, and redrawing would
                   only fire blur on this very field and try the same rejected
                   text again. The text stays where it is, marked red, so it is
                   plain that it did NOT go anywhere. */
                failed.add(i + '-' + j);
                lastTried[i + '-' + j] = text;
                el.classList.add('unsaved');
                setStatus(meldOk ? 'Ändern geht nur in den ersten zehn Minuten — bitte an der Karte auf „Problem“ klicken.'
                    : 'Ändern geht nur in den ersten zehn Minuten — bitte Herrn Alvers ansprechen.', true);
                return;
            }
            if (e.name === 'SlotTaken') {
                /* Never write to the field here: assigning a value schedules the
                   NEXT save, and that one carries an empty text - which would
                   clear the winner's entry. Drop any pending save and let
                   refresh() redraw the field from the truth in the database. */
                clearTimeout(timers[i + '-' + j]);
                delete timers[i + '-' + j];
                /* the slot belongs to somebody else now, the draft is void */
                failed.delete(i + '-' + j);
                dirty.delete(i + '-' + j);
                setStatus('Dieser Platz wurde gerade von jemand anderem belegt — bitte einen freien waehlen.', true);
                /* NOT awaited: this runs inside chains[key], and refresh() first
                   waits for every chain - awaiting it here waited for itself, the
                   field kept the loser's text and the 20 s poll stopped for good
                   (found by the headless race test, 09.11.2026) */
                refresh();
                return;
            }
            failed.add(i + '-' + j);
            el.classList.add('unsaved');
            setStatus('☁ NICHT gespeichert: ' + e.message, true);
        }
    }

    /* Die Feldzahl in die Cloud schreiben, damit sie einen Neustart ueberlebt.
       Nur angemeldet - svp_plan_edits gehoert Doc. Eine Schuelerin, die sich
       ein drittes Feld aufmacht, behaelt es trotzdem: sobald ein Name darin
       steht, haelt minFields() das Feld offen, ganz ohne gespeicherte Zahl.
       Zwei ist die Vorgabe und wird deshalb nicht gespeichert, sondern
       ausgetragen - so bleibt die Zeile klein und sagt nur das Besondere. */
    function saveFields(i, n) {
        if (!logged()) return;
        setMeta((m) => {
            m.fields = m.fields || {};
            if (n === 2) delete m.fields[i]; else m.fields[i] = n;
        }).then(
            () => setStatus('☁ Namensfelder gespeichert'),
            (e) => setStatus('☁ Zahl der Namensfelder NICHT gespeichert: ' + e.message, true));
    }

    const rowTaken = (i) => S(i).some((s) => s.taken);

    function updateCount() {
        const taken = list.filter((e) => rowTaken(e.id)).length;
        $('count').innerHTML = '<b>' + taken + '</b> von ' + list.length + ' Themen vergeben';
    }

    /* ---------- key entry of the Aktionen menu: only ever for a logged-in user ---------- */
    let keyExists = false;
    function updateKeyBtn() {
        const b = $('btn-key');
        if (!b) return;
        const logged = !!(A() && A().hasSession());
        /* once unlocked the names stay visible - no "Namen verbergen" any more
           (Doc, 06.10.2026: "Namen verbergen weg"); Logout locks them again */
        b.hidden = !logged || !window.svpCrypto || !svpCrypto.available || (keyExists && unlocked());
        if (b.hidden) { if (vtMenu) vtMenu.sync(); return; }
        if (!keyExists) { b.textContent = '🔑 Schlüssel einrichten'; b.title = 'Einmalig: Schlüsselpaar für die Vortragsnamen anlegen'; }
        /* the names themselves are plain text for everybody; the key opens the
           marks, the requests - and, once, the old sealed names (backfillNames) */
        else { b.textContent = '🔓 Entsperren'; b.title = 'Schlüssel-Passwort eingeben: Noten, Meldungen und alte, noch nicht freigegebene Namen entschlüsseln'; }
        if (vtMenu) vtMenu.sync();
    }

    async function onKeyBtn() {
        if (!keyExists) {
            /* keyExists came from a lookup at page load; had that failed for a
               moment, this button would offer to CREATE a key - and a second
               key pair makes every name sealed so far unreadable for good. So
               ask again, right now, before the dialog even opens. */
            try { keyExists = await svpCrypto.hasPublic(); } catch (e) {
                setStatus('Schlüssel nicht prüfbar (' + e.message + ') — bitte neu laden.', true);
                return;
            }
            if (keyExists) { updateKeyBtn(); setStatus('Es gibt bereits einen Schlüssel.'); return; }
            svpCrypto.passDialog('create', async () => {
                keyExists = true;
                setStatus('Schlüssel erzeugt — Passwort gut aufheben, es gibt keinen Ersatz.');
                await refresh();
            });
            return;
        }
        if (unlocked()) return;                   /* nothing to do - the entry is hidden then anyway */
        svpCrypto.passDialog('unlock', async () => {
            await refresh();
            /* the old names go public right now - its count is the message, not "Entsperrt." */
            if (backfillRun) await backfillRun;
            if (!backfillSaid) setStatus('Entsperrt.');
        });
    }

    /* ---------- edit mode for the topics (one list per Lerngruppe) ---------- */
    function setEditing(on) {
        editing = on;
        $('list').classList.toggle('editing', on);
        document.querySelectorAll('.vt-title-text, .vt-sub').forEach((el) => {
            el.contentEditable = on ? 'true' : 'false';
        });
        /* the number block is the grab handle - and only while editing, so a
           pupil signing up cannot shuffle the talks */
        document.querySelectorAll('.vt-list .vt-nr').forEach((el) => { el.draggable = !!on; });
        if (!on) closeCardMenu();
        $('btn-edit').textContent = on ? '✔ Fertig' : '✎ Bearbeiten';
        $('btn-edit').classList.toggle('orange', on);
        $('btn-orig').hidden = !on;
        /* zeigt oder versteckt auch "+ Vortrag hinzufuegen" - der haengt am
           Bearbeiten-Modus, nicht nur an der Anmeldung */
        updateEditBtns();
        if (vtMenu) vtMenu.sync();
    }

    /* whatever stands in the editable cells right now, lifted into the list */
    function readDom() {
        list.forEach((e) => {
            const row = $('row-' + e.id);
            if (!row) return;
            const ti = row.querySelector('.vt-title-text');
            const su = row.querySelector('.vt-sub');
            if (ti) e.title = ti.textContent.trim();
            if (su) e.sub = su.textContent.trim();
        });
    }

    function saveTopics() {
        readDom();
        persistTopics();
    }

    /* The list as it stands goes into the shared topics (their own order kept,
       see mergeCatalogue) and, as the order of THIS Lerngruppe, into the cloud. */
    function persistTopics() {
        /* The Fundus goes along: mergeCatalogue drops whatever is missing, and a
           topic put aside here must stay in the list of the other Lerngruppe. */
        catalogue = mergeCatalogue(catalogue, list.concat(fundusTopics()));
        const ts = new Date().toISOString();
        saveJSON(KEY_TOPICS, { v: 2, list: catalogue, ts: ts });
        pushTopics();
    }

    window.vtToggleEdit = function () {
        if (editing) { saveTopics(); setEditing(false); render(); }
        /* redrawn, so the cards stand in place order for dragging (shownOrder) */
        else { setEditing(true); render(); }
    };

    /* topics back to the built-in list (names untouched) */
    window.vtOriginal = function () {
        try { localStorage.removeItem(KEY_TOPICS); } catch (e) { }
        /* back to the built-in ten, in their built-in order - the names stay
           where they are, they hang on the ids and those do not change. The
           cloud follows, so the pupils see the same. */
        list = loadList();
        list.forEach((e) => S(e.id));
        catalogue = [];
        persistTopics();
        list = list.filter((e) => !inFundus(e.id));   /* the Fundus stays put aside */
        editing = false;
        render();
    };

    /* ---------- order and copies (edit mode only) ----------------------
       Doc arranges the list himself: the number block is a grab handle, the
       right mouse button opens a small menu on the card. Nothing in here ever
       touches a name - every card carries its topic id, the names hang on that
       id in the database, so a card that moves takes its own entries with it
       and leaves everybody else's exactly where they are (Doc, 04.09.2026). */
    let dragId = null;

    /* drop the dragged card in front of (or behind) the card at `pos` */
    function dropCard(id, pos, after) {
        const from = posOf(id);
        if (from < 0) return;
        readDom();
        const card = list.splice(from, 1)[0];
        let to = pos + (after ? 1 : 0);
        if (from < to) to--;                      /* the gap closed behind us */
        to = Math.max(0, Math.min(list.length, to));
        list.splice(to, 0, card);
        if (to === from) return;                  /* dropped where it already was */
        saveTopics();
        render();
    }

    function stepCard(id, delta) {
        const from = posOf(id);
        const to = from + delta;
        if (from < 0 || to < 0 || to >= list.length) return;
        readDom();
        list.splice(to, 0, list.splice(from, 1)[0]);
        saveTopics();
        render();
    }

    /* A copy gets a NEW id and therefore three empty places of its own - the
       whole point is two groups on the same subject, not two cards fighting
       over one set of names. */
    function nextId() {
        /* the catalogue as well: a topic in this Lerngruppe's Fundus keeps its
           id and its places, a new card must not land on them */
        const used = new Set(list.concat(catalogue).map((e) => e.id));
        let n = TOPICS.length;
        while (used.has(n)) n++;
        return n;
    }

    async function duplicateCard(id) {
        const from = posOf(id);
        if (from < 0) return;
        readDom();
        const src = list[from];
        const copy = { id: nextId(), lb: src.lb, title: src.title, sub: src.sub };
        list.splice(from + 1, 0, copy);
        S(copy.id);
        saveTopics();
        render();
        await ensureRows();
    }

    /* A talk of Doc's own, appended under the last card. Deliberately NOT tied
       to the edit mode: the list grows during a lesson ("wir sind elf"), and
       switching a whole page into edit mode just to get one more card was the
       long way round (Doc, 08.09.2026). The card carries a placeholder title
       and opens it for typing right away - only that one field, the rest of
       the page stays as it was. */
    const NEW_TITLE = 'Neues Thema';
    const NEW_SUB = 'Leitfrage \u2026';

    async function addCard() {
        readDom();
        const last = list[list.length - 1];
        const card = {
            id: nextId(),
            lb: (last && last.lb) || Object.keys(LB_LABEL)[0],
            title: NEW_TITLE,
            sub: NEW_SUB
        };
        list.push(card);
        S(card.id);
        saveTopics();
        render();
        openCard(card.id);
        const row = $('row-' + card.id);
        if (row) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        await ensureRows();
    }

    /* Open ONE card - title AND Leitfrage - for typing, whether or not the page
       is in edit mode, and write it away when the caret leaves the card for
       good. Tab carries on from the title into the Leitfrage. In edit mode
       everything is editable anyway and "Fertig" does the saving, so there this
       only sets the caret. */
    function openCard(id) {
        const row = $('row-' + id);
        if (!row) return;
        const cells = [row.querySelector('.vt-title-text'), row.querySelector('.vt-sub')].filter(Boolean);
        if (!cells.length) return;
        if (!editing) {
            cells.forEach((c) => { c.contentEditable = 'true'; });
            /* Tab lands in the Leitfrage while the placeholder still stands
               there - typing has to replace it, not append to it. */
            cells.forEach((c) => c.addEventListener('focus', () => {
                const t = c.textContent.trim();
                if (t === NEW_TITLE || t === NEW_SUB) selectAll(c);
            }));
            const stop = (ev) => {
                /* moving from the title into the Leitfrage is not leaving */
                if (ev.relatedTarget && row.contains(ev.relatedTarget)) return;
                row.removeEventListener('focusout', stop);
                if (editing) return;              /* edit mode took over meanwhile */
                cells.forEach((c) => { c.contentEditable = 'false'; });
                saveTopics();
                render();
            };
            row.addEventListener('focusout', stop);
        }
        cells[0].focus();
        selectAll(cells[0]);
    }

    /* typing replaces the placeholder instead of appending to it */
    function selectAll(el) {
        try {
            const r = document.createRange();
            r.selectNodeContents(el);
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(r);
        } catch (e) { }
    }

    window.vtAddTopic = function () { addCard(); };

    /* Only a copy can go again: a built-in topic stays in the list, and a topic
       somebody has signed up for is never quietly dropped. */
    function removable(id) { return id >= TOPICS.length && !rowTaken(id); }

    function removeCard(id) {
        const from = posOf(id);
        if (from < 0 || !removable(id)) return;
        readDom();
        list.splice(from, 1);
        fields.delete(id);
        saveTopics();
        render();
    }

    /* Fundus (Doc, 15.09.2026: "nicht loeschen -> Fundus"): a topic without a
       name leaves the list of THIS Lerngruppe but stays in the shared topics,
       with its id and its places, and can come back at any time. Stored as
       meta.fundus next to the order (META_PAGE); the fundus write is queued
       before pushTopics, so the order written after it cannot undo it. */
    function toFundus(id) {
        const from = posOf(id);
        if (from < 0 || rowTaken(id)) return;
        readDom();
        meta.fundus = uniqIds(meta.fundus.concat(id));
        setMeta((m) => { m.fundus = uniqIds((m.fundus || []).concat(id)); })
            .catch((e) => setStatus('☁ Fundus NICHT gespeichert: ' + e.message, true));
        list.splice(from, 1);
        fields.delete(id);
        saveTopics();
        render();
    }

    function fromFundus(id) {
        const t = catalogue.find((e) => e.id === id);
        if (!t) return;
        readDom();
        meta.fundus = meta.fundus.filter((x) => x !== id);
        setMeta((m) => { m.fundus = uniqIds(m.fundus).filter((x) => x !== id); })
            .catch((e) => setStatus('☁ Fundus NICHT gespeichert: ' + e.message, true));
        list.push(Object.assign({}, t));
        S(id);
        saveTopics();
        render();
    }

    /* Below the list, for Doc only: what this Lerngruppe has put aside */
    function renderFundus() {
        const box = $('fundus');
        if (!box) return;
        const aside = logged() ? fundusTopics() : [];
        box.hidden = !aside.length;
        box.innerHTML = aside.length
            ? '<div class="vt-fundus-head">Fundus <span class="vt-fundus-n">' + aside.length + '</span></div>' +
              aside.map((t) => '<div class="vt-fundus-row"><span class="vt-fundus-title">' + esc(t.title) + '</span>' +
                  '<button type="button" class="action secondary" id="unfund-' + t.id + '"' +
                  ' title="Wieder ans Ende der Liste">↑ Zurück in die Liste</button></div>').join('')
            : '';
        aside.forEach((t) => { const b = $('unfund-' + t.id); if (b) b.addEventListener('click', () => fromFundus(t.id)); });
    }

    /* A duplicated topic has no places in the database yet, and an anonymous
       browser may not create any - it is granted UPDATE, not INSERT, and that
       is exactly what keeps a pupil from inventing rows. So they are made here,
       by the only one who can: Doc, logged in. Without a session the topic sits
       on the page but cannot hold a name, and that is said out loud rather than
       swallowed. */
    let rowsWarned = false;
    async function ensureRows() {
        const a = A();
        if (!a || !slotsRead) return;             /* nothing read back yet */
        if (!rowsIn.size && !groupKnown) return;  /* empty table: only for a real Lerngruppe */
        const missing = list.map((e) => e.id).filter((id) => !rowsIn.has(id));
        if (!missing.length) return;
        if (!a.hasSession()) {
            if (rowsWarned) return;               /* say it once, not every 20 s */
            rowsWarned = true;
            setStatus('Für neue Themen fehlen in der Datenbank noch die Plätze — bitte anmelden, dann werden sie angelegt.', true);
            return;
        }
        const body = [];
        missing.forEach((id) => { for (let j = 0; j < 3; j++) body.push({ plan: PLAN, klasse: KLASSE, idx: id, slot: j }); });
        try {
            const res = await a.api(TABLE, {
                method: 'POST',
                headers: { Prefer: 'return=minimal,resolution=ignore-duplicates' },
                body: JSON.stringify(body)
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            missing.forEach((id) => rowsIn.add(id));
            rowsWarned = false;
            setStatus(missing.length === 1
                ? 'Plätze für das neue Thema angelegt.'
                : 'Plätze für ' + missing.length + ' neue Themen angelegt.');
        } catch (e) { setStatus('Plätze konnten nicht angelegt werden: ' + e.message, true); }
    }

    /* ---------- one card: grab handle and right-click menu ---------- */
    function clearDropMarks() {
        document.querySelectorAll('.vt-row.drop-before, .vt-row.drop-after')
            .forEach((r) => r.classList.remove('drop-before', 'drop-after'));
    }

    function wireCard(t, pos) {
        const row = $('row-' + t.id);
        if (!row) return;
        row.addEventListener('contextmenu', (ev) => {
            if (!editing) return;                 /* outside edit mode the browser's own menu stays */
            /* a name field keeps its paste menu */
            if (ev.target.closest('.vt-name')) return;
            ev.preventDefault();
            openCardMenu(t.id, ev.clientX, ev.clientY);
        });
        const handle = row.querySelector('.vt-nr');
        if (!handle) return;
        handle.addEventListener('dragstart', (ev) => {
            if (!editing) { ev.preventDefault(); return; }
            dragId = t.id;
            row.classList.add('vt-drag');
            try {
                ev.dataTransfer.effectAllowed = 'move';
                /* Firefox starts no drag at all without a payload */
                ev.dataTransfer.setData('text/plain', String(t.id));
                ev.dataTransfer.setDragImage(row, 30, 20);
            } catch (e) { }
        });
        handle.addEventListener('dragend', () => {
            dragId = null;
            row.classList.remove('vt-drag');
            clearDropMarks();
        });
        row.addEventListener('dragover', (ev) => {
            if (dragId === null || dragId === t.id) return;
            ev.preventDefault();
            try { ev.dataTransfer.dropEffect = 'move'; } catch (e) { }
            const r = row.getBoundingClientRect();
            const after = ev.clientY > r.top + r.height / 2;
            clearDropMarks();
            row.classList.add(after ? 'drop-after' : 'drop-before');
        });
        row.addEventListener('dragleave', (ev) => {
            if (!row.contains(ev.relatedTarget)) row.classList.remove('drop-before', 'drop-after');
        });
        row.addEventListener('drop', (ev) => {
            if (dragId === null) return;
            ev.preventDefault();
            const after = row.classList.contains('drop-after');
            const id = dragId;
            dragId = null;
            clearDropMarks();
            dropCard(id, pos, after);
        });
    }

    /* Armed only while a menu is open, see openCardMenu() */
    let menuScroll = null;

    function closeCardMenu() {
        if (menuScroll) { window.removeEventListener('scroll', menuScroll, true); menuScroll = null; }
        const m = $('vt-menu');
        if (m) m.remove();
    }

    /* Same look as the export dropdown, only at the mouse instead of under a
       button. Move up/down is in here as well, so the order can also be set
       without dragging - on a trackpad that is often the quicker way. */
    function openCardMenu(id, x, y) {
        closeCardMenu();
        const pos = posOf(id);
        if (pos < 0) return;
        const menu = document.createElement('div');
        menu.id = 'vt-menu';
        menu.className = 'vt-menu';
        const item = (label, title, on, fn) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'action secondary';
            b.textContent = label;
            b.title = title;
            if (on) b.addEventListener('click', () => { closeCardMenu(); fn(); });
            else b.disabled = true;
            menu.appendChild(b);
        };
        item('⧉  Duplizieren', 'Eine Kopie darunter einfügen — mit eigenen, leeren Namensfeldern', true,
            () => duplicateCard(id));
        item('↑  Nach oben', 'Eine Position nach oben', pos > 0, () => stepCard(id, -1));
        item('↓  Nach unten', 'Eine Position nach unten', pos < list.length - 1, () => stepCard(id, 1));
        item('✕  Entfernen', removable(id)
            ? 'Diese Kopie wieder aus der Liste nehmen'
            : (id < TOPICS.length
                ? 'Nur selbst angelegte Kopien lassen sich entfernen'
                : 'Für dieses Thema ist schon ein Name eingetragen'),
            removable(id), () => removeCard(id));
        item('⇩  In den Fundus', rowTaken(id)
            ? 'Für dieses Thema ist schon ein Name eingetragen'
            : 'Aus der Liste dieser Lerngruppe nehmen — das Thema bleibt erhalten und kann zurückgeholt werden',
            !rowTaken(id), () => toFundus(id));
        document.body.appendChild(menu);
        /* keep the whole menu on screen, whichever corner it was opened in */
        menu.style.left = Math.max(8, Math.min(x, window.innerWidth - menu.offsetWidth - 8)) + 'px';
        menu.style.top = Math.max(8, Math.min(y, window.innerHeight - menu.offsetHeight - 8)) + 'px';
        /* The menu hangs in the viewport, so a scroll would leave it standing
           over a different card - it closes instead. Armed one frame later on
           purpose: a right click on a card near the edge makes the browser
           scroll it into view first, and that scroll must not shut the menu
           before it was ever seen (caught by the test rig, 04.09.2026). */
        requestAnimationFrame(() => {
            if (!$('vt-menu')) return;
            menuScroll = closeCardMenu;
            window.addEventListener('scroll', menuScroll, true);
        });
    }

    document.addEventListener('click', (e) => {
        const m = $('vt-menu');
        if (m && !m.contains(e.target)) closeCardMenu();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCardMenu(); });

    window.vtToggleConfirm = function (open) {
        $('confirm').classList.toggle('open', open);
        $('btn-reset').hidden = open;
        if (vtMenu) vtMenu.sync();
    };

    /* Names of THIS class — behind the SVP password (svp-gate.js) AND a login,
       so neither a pupil nor a classroom machine can wipe the list. Rows are
       only cleared, never deleted; the history table keeps every old value. */
    window.vtResetNames = function () {
        const wipe = async function () {
            window.vtToggleConfirm(false);
            const a = A();
            if (!a || !a.hasSession()) { setStatus('Zum Zurücksetzen bitte anmelden.', true); return; }
            try {
                setStatus('lösche …');
                const res = await a.api(TABLE + '?' + QS, {
                    method: 'PATCH',
                    headers: { Prefer: 'return=minimal' },
                    /* `name` only once the column exists - a free slot loses it in the database anyway (touch trigger) */
                    body: JSON.stringify(Object.assign({ taken: false, name_enc: null, ts: new Date().toISOString() },
                        plainCol === false ? {} : { name: null }))
                });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                try { localStorage.removeItem(MINE_KEY); } catch (e) { }
                mine.clear();
                myNames.clear();
                failed.clear();
                dirty.clear();
                fields.clear();
                await refresh();
                setStatus('Alle Namen dieser Klasse gelöscht.');
            } catch (e) { setStatus('Löschen fehlgeschlagen: ' + e.message, true); }
        };
        if (window.svpGate) svpGate.run(wipe); else wipe();
    };

    /* Die Umschaltleiste aus den echten Lerngruppen des Plans: svp-map.json
       fuehrt sie je Planseite unter groups, gekoppelte Gruppen als "FOG25-2,FOW25-2"
       (tools/webuntis.js baut sie aus den Stunden). Genau diese Zeichenkette ist
       der Schluessel in der Datenbank, damit die Namen einer Gruppe nicht bei einer
       anderen auftauchen. Ohne die Datei bleibt die Leiste, wie sie in der Seite steht. */
    async function buildSwitch() {
        if (!GROUPS_SRC) return;
        const box = document.querySelector('.vt-switch');
        if (!box) { setStatus('Umschaltleiste fehlt in der Seite (.vt-switch).', true); return; }
        /* Scheitert das hier, blieb frueher der Kopf der Seite stehen und zeigte
           eine FALSCHE Lerngruppe an, ohne ein Wort - der gefaehrlichste Fall
           ueberhaupt (Doc, 01.09.2026: "da steht aber immer FOS"). Jeder Ausweg
           sagt jetzt, was los ist. */
        /* Die Gruppen stehen seit dem 10.09.2026 in svp-map.json (nur Klassenkuerzel,
           oeffentlich). data-groups nennt weiter den Plan ("fos12.untis.json") - die
           Datei selbst liegt jetzt in Supabase hinter Docs Login, und diese Seite
           oeffnen Schueler ohne Anmeldung. */
        const planPage = new URL(GROUPS_SRC.replace(/\.untis\.json$/, '.html'), location.href).pathname;
        let map = null, why = '';
        try {
            const res = await fetch(new URL('../svp-map.json', script.src).href, { cache: 'no-store' });
            if (res.ok) map = await res.json(); else why = 'HTTP ' + res.status;
        } catch (e) { why = e.message; }
        const entry = map && (map.pages || []).find(p => planPage.endsWith(p.page));
        if (!entry || !entry.groups) {
            const detail = why || (map ? planPage + ' fehlt oder hat keine Gruppen' : 'leer');
            setStatus('Lerngruppen nicht ladbar (svp-map.json: ' + detail + ') — der Kopf zeigt vielleicht die falsche Klasse.', true);
            return;
        }
        const seen = new Set(entry.groups);
        if (!seen.size) { setStatus('In svp-map.json steht keine Lerngruppe für ' + planPage + '.', true); return; }
        /* Schluessel statt Klartext: ein Komma ("FOG25-2,FOW25-2") ist in einem
           PostgREST-Filter ein Trennzeichen und wuerde die Abfrage zerlegen.
           Der Schluessel steht in URL und Datenbank, der Klartext nur im Kopf. */
        const groups = [...seen].sort().map(g => ({ key: slug(g), label: g.replace(/,/g, ' + ') }));
        const here = groups.find(g => g.key === KLASSE);
        if (here) { groupLabel = here.label; groupKnown = true; }
        /* Ohne ?g stuende die erste Gruppe im Kopf, gespeichert wuerde aber unter
           data-klasse - ein stiller Fehlgriff. Also gleich umlenken. */
        if (!here) { location.replace(location.pathname + '?g=' + encodeURIComponent(groups[0].key) + location.hash); return; }

        /* Eine Pille je Gruppe wurde zu breit, sobald gekoppelte Klassen dabei
           sind ("FOG25-2 + FOW25-2"). Also dasselbe Dropdown wie auf der
           Planseite - gleiche Klassen, gleiches Verhalten (Doc, 01.09.2026). */
        box.textContent = '';
        const drop = document.createElement('div');
        drop.className = 'export-drop';
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'action export-toggle';
        toggle.title = 'Lerngruppe wechseln';
        toggle.setAttribute('aria-haspopup', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = here.label + ' ▾';
        const menu = document.createElement('div');
        menu.className = 'export-menu';
        menu.hidden = true;
        for (const g of groups) {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'action export-item' + (g.key === KLASSE ? '' : ' secondary');
            item.textContent = g.label;
            item.addEventListener('click', () => {
                if (g.key === KLASSE) return;
                location.href = location.pathname + '?g=' + encodeURIComponent(g.key);
            });
            menu.appendChild(item);
        }
        drop.appendChild(toggle);
        drop.appendChild(menu);
        /* Nicht mehr zeigen (Doc, 20.09.2026: "brauchen wir nicht mehr"): man
           kommt ueber den Vortraege-Knopf des Plans schon in der richtigen
           Gruppe an, und der Plan selbst laeuft seit dem 20.09. immer in EINER
           Gruppe. Gebaut bleibt es - daran haengen die Umlenkung ohne ?g, das
           Label im Kopf und der Zweig-Buchstabe. */
        drop.style.display = 'none';
        box.appendChild(drop);
        const open = (on) => {
            menu.hidden = !on;
            toggle.setAttribute('aria-expanded', on ? 'true' : 'false');
            toggle.classList.toggle('on', !!on);
        };
        toggle.addEventListener('click', (e) => { e.stopPropagation(); open(menu.hidden); });
        menu.addEventListener('click', () => open(false));
        document.addEventListener('click', (e) => { if (!drop.contains(e.target)) open(false); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
        const h1 = document.querySelector('.title-group h1');
        /* Der Zweig-Buchstabe traegt hier dieselbe Farbe wie im Kopf des Plans
           (Doc, 16.09.2026: "auch bei den Vorträgen bitte") - svpZweig aus
           svp-gate.js macht aus dem Kuerzel die eingefaerbte Fassung. */
        if (h1) {
            const text = h1.textContent.replace(/[^·]*$/, ' ' + here.label);
            if (window.svpZweig) svpZweig(h1, text); else h1.textContent = text;
        }
        document.title = 'Vortragsthemen ' + FACH + ' ' + here.label + ' | SJ 2026/27';
        const confirmBox = document.getElementById('confirm');
        if (confirmBox && confirmBox.firstChild) {
            confirmBox.firstChild.textContent = 'Alle Namen von ' + here.label + ' löschen?';
        }
    }

    /* ---------- Bewertungsmatrix, one sheet PER TALK ----------
       Doc grades talk by talk, so a single shared sheet would have talk 2
       overwrite talk 1 (Doc, 04.09.2026: "der muss pro Vortrag sein"). Each
       row therefore carries its own id into bewertungsmatrix.html, which keys
       its filled-in values by exactly that id.

       Topic and names are handed over through storage, NOT in the URL: a query
       string reaches the web server's log, and the names of pupils have no
       business being there. The id itself is plan + Lerngruppe + row - a class
       code, the same kind that is already in "?g=" today.

       localStorage, not sessionStorage: the sheet opens in its own tab now
       (Doc, 04.09.2026), and whether a new tab inherits sessionStorage differs
       between browsers. The entry carries a timestamp and the matrix deletes it
       the moment it has read it, so a name never lingers. */
    const MATRIX = '../bewertungsmatrix.html';
    const HANDOFF = 'svp-bm-handoff';
    /* plain-text name of the current Lerngruppe, filled by buildSwitch */
    let groupLabel = KLASSE;

    /* Two sheets per talk: Doc's Coach sheet, and ONE Publikum sheet that
       three pupils fill in together (Doc, 04.09.2026). Both live in
       svp_vortrag_bewertung, one row per talk and role. */
    const ROLES = [['coach', 'Coach'], ['publikum', 'Team']];
    const TABLE_BEW = 'svp_vortrag_bewertung';
    /* which sheets are in, per talk: { 3: { coach: true, publikum: false } }.
       Read anonymously (the rows carry only ciphertext), so everybody sees at a
       glance whether a talk has been graded yet. */
    const bewIn = {};

    function talkId(i, role) { return PLAN + '-' + slug(KLASSE) + '-' + (i + 1) + '-' + role; }

    /* Does a filled sheet for this talk and role already exist on this device? */
    function graded(i, role) {
        try { return !!localStorage.getItem('svp-bewertungsmatrix:' + talkId(i, role)); } catch (e) { return false; }
    }

    /* The sheet lives in its own tab now, so the green "already graded" marks
       cannot wait for a re-render of this page. Browsers fire `storage` in
       every OTHER tab of the origin when localStorage changes - that is exactly
       the signal, and it costs nothing. Only the marks are touched, never the
       whole list: a re-render would throw away a half-typed name. */
    function refreshGradeMarks() {
        list.forEach(function (t) {
            const i = t.id;
            ROLES.forEach(function (r) {
                const gb = $('grade-' + r[0] + '-' + i);
                if (!gb) return;
                const done = graded(i, r[0]);
                gb.classList.toggle('done', done);
                gb.title = done
                    ? 'Bogen ' + r[1] + ' für diesen Vortrag (bereits ausgefüllt)'
                    : 'Bewertungsbogen ' + r[1] + ' für diesen Vortrag';
                const sent = !!(bewIn[i] && bewIn[i][r[0]]);
                gb.classList.toggle('full', sent);
                gb.textContent = r[1];   /* handed in = filled green (svp-talks.css .vt-grade.full), no check mark */
                if (sent) gb.title = 'Bewertung ' + r[1] + ' ist abgegeben';
            });
            /* the second sheet coming in turns the locked mark into *** */
            const nl = $('notelock-' + i);
            if (nl) {
                const given = noteGiven(i);
                const t = given ? NOTE_GIVEN : NOTE_NONE;
                nl.textContent = given ? '***' : '–';
                nl.classList.toggle('none', !given);
                nl.title = t;
                nl.setAttribute('aria-label', t);
            }
        });
    }

    /* One anonymous read for the whole list: which sheets are already in. */
    async function loadBewState() {
        const a = A();
        if (!a) return;
        try {
            const qs = 'plan=eq.' + encodeURIComponent(PLAN) +
                '&klasse=eq.' + encodeURIComponent(KLASSE) + '&select=idx,rolle,taken';
            const res = await fetch(a.DB_URL + '/rest/v1/' + TABLE_BEW + '?' + qs, {
                headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY }
            });
            if (!res.ok) return;                      /* table missing: pills stay plain */
            for (const k in bewIn) delete bewIn[k];
            (await res.json()).forEach(function (r) {
                if (!r.taken) return;
                (bewIn[r.idx] = bewIn[r.idx] || {})[r.rolle] = true;
            });
            refreshGradeMarks();
        } catch (e) { /* offline: the pills simply stay plain */ }
    }

    window.addEventListener('storage', function (e) {
        if (!e.key) return;
        /* a sheet was filled in the other tab */
        if (e.key.indexOf('svp-bewertungsmatrix') === 0) refreshGradeMarks();
        /* ... and this key appears the moment a grading was actually SENT, so
           it is the cue to re-read how many of the three places are taken */
        if (e.key.indexOf('svp-bm-sent:') === 0) loadBewState();
    });

    /* Coming back to this tab catches what the storage event may have missed
       (another window, a cleared key) - and somebody else may have sent a
       grading in the meantime, so the counts are re-read too. */
    document.addEventListener('visibilitychange', function () {
        if (document.hidden) return;
        refreshGradeMarks();
        loadBewState();
    });

    /* view: the read-only view of the sheet handed in (bewertungsmatrix.html ?view=1, see addBmView) */
    function openMatrix(i, pos, role, roleLabel, view) {
        const t = list[pos] || {};
        /* A locked field may show "vergeben"/"eingetragen" instead of a name (an
           old sealed entry) - that is a placeholder and has no business on a
           grading sheet. A locked field with a real, public name goes along. */
        const names = cardNames(i);
        try {
            localStorage.setItem(HANDOFF, JSON.stringify({
                v: talkId(i, role),
                topic: t.title || '',
                names: names.join(', '),
                label: 'Vortrag ' + (pos + 1) + ' · ' + groupLabel + ' · ' + roleLabel,
                /* the three parts the database row is keyed by - the id string
                   cannot be split again, a Lerngruppe carries dashes itself */
                plan: PLAN, klasse: KLASSE, idx: i,
                ts: Date.now()
            }));
        } catch (e) { /* private mode: the sheet simply opens empty */ }
        const url = MATRIX + '?v=' + encodeURIComponent(talkId(i, role)) + (view ? '&view=1' : '');
        /* Own tab, so the list of talks stays open next to the sheet. If the
           browser blocks the popup, go there in this tab rather than nowhere. */
        const win = window.open(url, '_blank');
        if (!win) location.href = url;
    }

    /* Doc, 09.12.2026: the Bewertungsmatrix icon of the plans on every card, at the head of its Bewerten
       line, right in front of the word ("macht das da hin bitte" - first it stood behind the title).
       Same builder as in the plans (svp-bm-icon.js) and the same sheet as the Coach/Team buttons beside
       it (openMatrix): Coach for Doc logged in, Team for everybody else. */
    function addBmIcon(i, pos) {
        const row = $('row-' + i);
        const lbl = row && row.querySelector('.vt-grades > .vt-grade-lbl');
        if (!lbl || !window.svpBmIcon || row.querySelector('.talk-bm')) return;
        lbl.before(window.svpBmIcon.button('Bewertungsmatrix · Vortrag ' + (pos + 1), function (r) {
            openMatrix(i, pos, r[0], r[1]);
            flushAll();
        }));
    }

    /* Doc, 09.12.2026: "das Icon pro Vortrag mit den Bewertungen zeigen ... hinter die Bewertungspunkte, sowohl
       bei mir einmal und ein anderes beim Team" - behind each points box a small table (svp-bm-icon.js view, C or T)
       that opens the sheet handed in, read-only (bewertungsmatrix.html ?view=1). Only where points stand, i.e. for
       Doc logged in and unlocked (sheetPts is empty otherwise) or the class with its link once the results are
       published (pubRes, publishResults), and only for a sheet with criteria: a total typed by hand (manual) has
       nothing to show. There the slot holds the same icon greyed out and without a click (svpBmIcon.view without
       open), so every card shows it in the same place. */
    function addBmView(i, pos, role) {
        const slot = $('bmv-' + role[0] + '-' + i);
        if (!slot || slot.firstChild || !window.svpBmIcon || !window.svpBmIcon.view) return;
        const p = (sheetPts[i] || {})[role[0]];
        const own = p && typeof p.got === 'number' && !p.manual;          /* Doc: a sheet with criteria */
        const pub = !!(pubRes[i] && pubRes[i][role[0]]);                  /* the class: a published result */
        /* no sheet yet ("–", or only a total typed by hand): the same icon, greyed out and dead (Doc, 09.12.2026) */
        if (!own && !pub) {
            /* points typed by hand stand there, but there is no sheet behind them: "nicht verfügbar", not "noch keine" */
            const hand = !!(p && typeof p.got === 'number' && p.manual);
            slot.appendChild(window.svpBmIcon.view(role[0], null, hand ? 'hand' : ''));
            return;
        }
        slot.appendChild(window.svpBmIcon.view(role[0], function () {
            openMatrix(i, pos, role[0], role[1], true);
        }));
    }

    /* ---------- shared list, date and mark per talk ----------
       All of it lives in svp_plan_edits (anon-readable, written by Doc only)
       under page keys of its own - svp-plan.js keys by real paths, so these
       rows never meet a plan page. Two rows (Doc, 12.09.2026):
       - TOPICS_PAGE, per Lerngruppe (since 23.09.2026): the topics themselves
         (title, Leitfrage, the copies), so the pupils see Doc's list and not
         just the built-in ten. Until then ONE row per plan was shared by all
         its Lerngruppen - renaming a topic for FOS25-1 renamed it for FOS25-2
         too, while the names hang on the topic NUMBER (Doc: "Vortraege echt
         unabhaengig, sicher getrennt"). That old plan-wide row, TOPICS_SHARED,
         is never written any more: it is the template a group without a list
         of its own still shows, and it is copied into TOPICS_PAGE the first
         time Doc opens the group logged in (applyCloudList) - the same way
         ensureRows() creates the places.
       - META_PAGE, per Lerngruppe: the ORDER of the talks, which is the
         schedule (a group that is ready moves to the top), the DATES by
         place (place 1 is the first Friday, whoever stands there), and Doc's
         MARKS by talk.
       The date is shown to everybody; Doc sets it, logged in. The mark field
       is shown to everybody as well, but its value only on a page that is
       logged in AND unlocked - everybody else just sees *** once a mark is
       given (Doc, 12.09.2026). The mark is worked out from the two sealed
       sheets (weights and scale in svp-noten.js), and Doc can overwrite it.
       Dates are plain text, they are no secret; marks are
       stored as ciphertext only. */
    const TOPICS_SHARED = '/svp/vortraege/' + PLAN;
    const META_PAGE = TOPICS_SHARED + '/' + KLASSE;
    const TOPICS_PAGE = META_PAGE + '/themen';
    let meta = { order: null, dates: {}, noten: {}, fundus: [], upload: '', fields: {}, fragen: {} };
    /* the Fundus of this Lerngruppe - ids put aside, see toFundus() */
    function uniqIds(a) {
        return [...new Set((Array.isArray(a) ? a : []).map(Number).filter((n) => Number.isFinite(n) && n >= 0))];
    }
    function inFundus(id) { return meta.fundus.includes(id); }
    function fundusTopics() { return catalogue.filter((e) => inFundus(e.id)); }
    /* the shared topics as the cloud has them: { list, ts } or null */
    let cloudCat = null;
    let metaLoaded = false;
    /* this Lerngruppe's rows as last read, { ts, daten } or null - the base a
       save builds on (postEdits) */
    const cloudBase = {};
    const logged = () => !!(A() && A().hasSession());
    const gradesVisible = () => logged() && unlocked();

    /* weights and scale are shared with bewertungsmatrix.html */
    if (!window.svpNoten && script && script.src) {
        const sn = document.createElement('script');
        sn.src = new URL('../svp-noten.js', script.src).href;
        sn.addEventListener('load', fillTimes);   /* the time chips drawn before it came */
        document.head.appendChild(sn);
    }
    /* the grading-sheet icon (addBmIcon) - the plans load it themselves (svp-plan.js) */
    if (!window.svpBmIcon && script && script.src) {
        const sb = document.createElement('script');
        sb.src = new URL('../svp-bm-icon.js', script.src).href;
        sb.addEventListener('load', function () {
            list.forEach((t, pos) => {
                addBmIcon(t.id, pos);
                ROLES.forEach((r) => addBmView(t.id, pos, r));
            });
        });
        document.head.appendChild(sb);
    }

    function cleanList(arr) {
        const seen = new Set();
        const out = [];
        (Array.isArray(arr) ? arr : []).forEach((e) => {
            const id = +(e && e.id);
            if (!Number.isFinite(id) || id < 0 || seen.has(id)) return;
            seen.add(id);
            out.push({
                id: id,
                lb: e.lb || Object.keys(LB_LABEL)[0],
                title: typeof e.title === 'string' ? e.title : '',
                sub: typeof e.sub === 'string' ? e.sub : ''
            });
        });
        return out;
    }

    /* both rows in one read */
    async function loadMeta() {
        const a = A();
        if (!a) return;
        try {
            const ROSTER_PAGE = META_PAGE + '/namensliste';     /* the class list, ciphertext (svp-namensliste.js) */
            const pages = '(' + [TOPICS_PAGE, TOPICS_SHARED, META_PAGE, ROSTER_PAGE, RESULTS_PAGE].map((p) => '"' + p + '"').join(',') + ')';
            const res = await fetch(a.DB_URL + '/rest/v1/svp_plan_edits?page=in.' +
                encodeURIComponent(pages) + '&select=page,edits,ts', {
                headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY }
            });
            if (!res.ok) return;
            const rows = await res.json();
            [TOPICS_PAGE, META_PAGE, RESULTS_PAGE].forEach((p) => {
                const r = rows.find((x) => x.page === p);
                cloudBase[p] = r ? { ts: r.ts, daten: r.edits || {} } : null;
            });
            const resRow = rows.find((r) => r.page === RESULTS_PAGE);
            resultsEdits = (resRow && resRow.edits) || null;
            const own = rows.find((r) => r.page === META_PAGE);
            const ros = rows.find((r) => r.page === ROSTER_PAGE);
            rosterEdits = (ros && ros.edits) || null;
            /* this Lerngruppe's own list - until it has one, the plan-wide template */
            const ownCat = rows.find((r) => r.page === TOPICS_PAGE);
            const cat = ownCat || rows.find((r) => r.page === TOPICS_SHARED);
            const o = (own && own.edits) || {};
            meta = {
                order: Array.isArray(o.order) ? o.order.map(Number) : null,
                dates: o.dates && typeof o.dates === 'object' ? o.dates : {},
                noten: o.noten && typeof o.noten === 'object' ? o.noten : {},
                fundus: uniqIds(o.fundus),
                /* Freigabelink des UPLOAD-Ordners dieser Lerngruppe */
                upload: typeof o.upload === 'string' ? o.upload : '',
                /* gewuenschte Zahl der Namensfelder je Thema */
                fields: o.fields && typeof o.fields === 'object' ? o.fields : {},
                /* what a card asks the pupils, id -> key of FRAGEN - kept here,
                   or the next date or mark saved would drop it */
                fragen: o.fragen && typeof o.fragen === 'object' ? o.fragen : {}
            };
            const cl = cat && cat.edits ? cleanList(cat.edits.list) : [];
            cloudCat = cl.length ? { list: cl, ts: Date.parse(cat.ts) || 0, shared: !ownCat } : null;
            metaLoaded = true;
        } catch (e) { /* offline: this browser's list and the built-in dates stay */ }
    }

    /* One change at a time, each on top of a fresh read - so a date set on the
       laptop does not wipe a mark typed on the phone a minute before. The
       topics go through the same queue, so list and order never overtake
       each other. */
    let metaChain = Promise.resolve();
    let metaBusy = 0;
    function queueCloud(job) {
        metaBusy++;
        const run = metaChain.then(job).finally(() => { metaBusy--; });
        metaChain = run.catch(() => { });
        return run;
    }

    /* Since 27.09.2026 the database refuses an update that does not name the
       row it builds on (trigger svp_plan_edits_basis, HTTP 409). The plain
       upsert used here before was turned away from then on: no change of the
       list, the order, a date or a mark reached the cloud any more (found
       06.10.2026, Doc: "bitte fix! Wichtig"). So the save goes through
       svpAuth.sicherSpeichern like the plan pages: it lands only on the row
       last read (cloudBase), and if another device wrote meanwhile, both are
       merged instead of one wiping the other. */
    async function postEdits(page, edits) {
        const r = await A().sicherSpeichern({
            tabelle: 'svp_plan_edits', spalte: 'edits', seite: page,
            lokal: edits, basis: cloudBase[page] || null
        });
        if (!r.ok) throw new Error(r.stop || ('HTTP ' + r.status));
        cloudBase[page] = { ts: r.ts, daten: r.daten };
    }

    /* `change(meta)` edits the freshly read row of this Lerngruppe, which is
       then written back */
    function setMeta(change) {
        return queueCloud(async () => {
            if (!logged()) throw new Error('nicht angemeldet');
            metaLoaded = false;
            await loadMeta();
            if (!metaLoaded) throw new Error('Cloud nicht erreichbar');
            change(meta);
            await postEdits(META_PAGE, meta);
        });
    }

    /* The topics and this Lerngruppe's order go up after every change of the
       list - into the rows of THIS Lerngruppe only. Logged out nothing leaves
       the browser - and the buttons that change the list are not even shown
       then (updateEditBtns). `note` replaces the usual status text. */
    function pushTopics(note) {
        if (!logged()) return Promise.resolve();
        const cat = catalogue.map((e) => ({ id: e.id, lb: e.lb, title: e.title, sub: e.sub }));
        const order = list.map((e) => e.id);
        return queueCloud(async () => {
            await postEdits(TOPICS_PAGE, { v: 2, list: cat });
            metaLoaded = false;
            await loadMeta();
            if (!metaLoaded) throw new Error('Cloud nicht erreichbar');
            meta.order = order;
            await postEdits(META_PAGE, meta);
        }).then(() => setStatus(note || '☁ Liste gespeichert'),
            (e) => setStatus('☁ Liste NICHT in der Cloud: ' + e.message, true));
    }

    /* Which list to show: the cloud's - unless this browser holds a NEWER one
       of Doc's (changed while offline), which goes up instead. While the cloud
       has none for this Lerngruppe (nor a template), a browser with a list of
       its own (Doc's) hands it over; a browser that only knows the built-in
       ten never does, so a fresh device cannot flatten Doc's topics.
       A group still on the plan-wide template gets its own copy the moment
       Doc opens it logged in - from then on it is independent. */
    function applyCloudList() {
        if (editing || metaBusy || !metaLoaded) return;
        const local = loadJSON(KEY_TOPICS);
        const hasLocal = Array.isArray(local.list) && local.list.length > 0;
        const localTs = Date.parse(local.ts || '') || 0;
        let push = false;
        let copy = false;
        if (cloudCat && !(logged() && hasLocal && localTs > cloudCat.ts)) {
            catalogue = cloudCat.list.map((e) => Object.assign({}, e));
            saveJSON(KEY_TOPICS, { v: 2, list: catalogue, ts: new Date(cloudCat.ts).toISOString() });
            /* only Doc may write - a pupil's browser just shows the template */
            copy = !!cloudCat.shared && logged();
        } else if (logged() && hasLocal) {
            push = true;
        }
        list = arrange(catalogue, meta.order).filter((e) => !inFundus(e.id));
        list.forEach((e) => S(e.id));
        if (push) pushTopics();
        else if (copy) pushTopics('Themenliste für diese Lerngruppe angelegt — ab jetzt unabhängig von den anderen.');
    }

    /* Changing the list changes it for every pupil of this Lerngruppe, so only
       Doc - logged in - gets the buttons for it. */
    function updateEditBtns() {
        const on = logged();
        const e = $('btn-edit');
        if (e) e.hidden = !on;
        /* "+ Vortrag hinzufuegen" haengt seit dem 21.09.2026 am Bearbeiten-Modus
           (Doc: "nur im Bearbeiten bitte"). Vorher stand er unter der Liste,
           sobald jemand angemeldet war - ein Knopf, der die gemeinsame
           Themenliste aendert, gehoert aber dorthin, wo man sie ohnehin
           bearbeitet. */
        const a = $('btn-add');
        if (a) a.hidden = !(on && editing);
        if (vtMenu) vtMenu.sync();
    }

    /* The date belongs to the PLACE: place 1 is the first Friday, whoever
       stands there. Doc's date wins; one he emptied stays empty instead of
       falling back to the built-in one. */
    function dateOf(pos) {
        if (Object.prototype.hasOwnProperty.call(meta.dates, pos)) return meta.dates[pos] || '';
        return datesFor(PLAN_DEF, KLASSE)[pos] || '';
    }

    const WEEKDAY = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
    /* 'YYYY-MM-DD' -> 'Fr 25.09.'; built by hand, so a browser set to English
       does not turn it into 09/25 */
    function fmtDate(iso, withYear) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
        if (!m) return '';
        const d = new Date(+m[1], +m[2] - 1, +m[3]);
        return WEEKDAY[d.getDay()] + ' ' + m[3] + '.' + m[2] + '.' + (withYear ? m[1] : '');
    }

    function dateHtml(i, pos) {
        const iso = dateOf(pos);
        const txt = fmtDate(iso);
        if (!logged()) {
            return txt ? '<span class="vt-date" title="Vortrag am ' + fmtDate(iso, true) + '">' + txt + '</span>' : '';
        }
        /* The native picker lies invisibly over the tag: a click opens the
           calendar, the tag keeps showing the date in German. */
        return '<label class="vt-date edit' + (txt ? '' : ' empty') + '" title="Datum des Vortrags ändern">' +
            (txt || 'Datum') +
            '<input type="date" id="date-' + i + '" value="' + esc(iso) + '"' +
            ' aria-label="Datum für Thema ' + (pos + 1) + '"></label>';
    }

    /* Decrypted points per talk and role, and Doc's overrides - in MEMORY
       only, cleared the moment the key is locked again. */
    const sheetPts = {};      /* id -> { coach: {got, max}, publikum: {got, max} } */
    const sheetFull = {};     /* id -> { coach: payload, publikum: payload } - the whole decrypted sheet (publishResults) */
    let sheetsComplete = false;   /* the last loadNoten opened every sheet it read */
    const noteOver = {};      /* id -> text Doc typed over the computed mark */
    /* ciphertext -> plain text: the 20 s poll must not re-open every sheet */
    const openCache = new Map();
    async function openCached(blob) {
        if (openCache.has(blob)) return openCache.get(blob);
        const t = await svpCrypto.open(blob);
        openCache.set(blob, t);
        return t;
    }

    async function loadNoten() {
        for (const k in sheetPts) delete sheetPts[k];
        for (const k in sheetFull) delete sheetFull[k];
        for (const k in noteOver) delete noteOver[k];
        sheetsComplete = false;
        if (!gradesVisible()) { openCache.clear(); return; }
        const a = A();
        try {
            const qs = 'plan=eq.' + encodeURIComponent(PLAN) +
                '&klasse=eq.' + encodeURIComponent(KLASSE) + '&select=idx,rolle,taken,data_enc';
            const res = await fetch(a.DB_URL + '/rest/v1/' + TABLE_BEW + '?' + qs, {
                headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY }
            });
            if (res.ok) {
                let complete = true;
                for (const r of await res.json()) {
                    if (!r.taken || !r.data_enc) continue;
                    try {
                        const d = JSON.parse(await openCached(r.data_enc));
                        if (typeof d.got !== 'number') continue;
                        (sheetPts[r.idx] = sheetPts[r.idx] || {})[r.rolle] = { got: d.got, max: d.max,
                            bonus: typeof d.bonus === 'number' ? d.bonus : 0, manual: !!d.manual };
                        (sheetFull[r.idx] = sheetFull[r.idx] || {})[r.rolle] = d;
                    } catch (e) { complete = false; /* unreadable sheet: no points from it */ }
                }
                /* only a read in which every sheet opened may be published - never a partial list over a whole one */
                sheetsComplete = complete;
            }
        } catch (e) { /* offline: no computed marks, overrides still below */ }
        for (const k of Object.keys(meta.noten)) {
            try { noteOver[k] = JSON.parse(await openCached(meta.noten[k])).note || ''; } catch (e) { }
        }
        await loadBogenDef();
    }

    /* ---------- published results ----------
       Doc, 09.12.2026: "die Schülerinnen und Schüler sollen die Bewertungen sehen können ... Das ist ja gerade der
       Witz." The sheets themselves open only with Doc's key, so his page publishes a SUMMARY per talk, readable for
       the class: one row of svp_plan_edits per Lerngruppe (RESULTS_PAGE - anon-readable, written by Doc only, like
       the list and the dates; no new table, no policy), sealed with the key of the class list (svp-namensliste.js,
       the key in the class link) - so it reads like the names: the class with its link, Doc, nobody else.
       Content per talk and role: the points per criterion, the criteria they were given on (frozen) and the totals.
       Doc's Coach sheet keeps his comments per criterion; the team's sheet goes without any free text, without its
       senders' names and without the SoS name. One team sheet per talk (three pupils fill in ONE sheet), so the
       team's "average" is that sheet and n is 1. A total typed by hand (manual) is no sheet: not published.
       Written only from Doc's page (logged in, unlocked, class list open), only when it differs from the row in the
       cloud. Switched on by Doc on 09.12.2026 ("ja, Kommentare sichtbar, push"): RESULTS_PUBLISH; ?publish=1 in the
       address still forces one run. */
    const RESULTS_PAGE = META_PAGE + '/ergebnisse';
    const RESULTS_LABEL = 'svp-ergebnisse|' + PLAN + '/' + KLASSE;
    const RESULTS_PUBLISH = true;
    let resultsEdits = null;  /* the results row as read: { v, kid, blob } or null */
    let pubRes = {};          /* the published results, opened: id -> { coach: summary, publikum: summary } */
    let pubAny = false;       /* any published result in this Lerngruppe - then every card gets the icon slots */

    async function loadResults() {
        pubRes = {};
        pubAny = false;
        if (!resultsEdits || !resultsEdits.blob || roster.state !== 'open' || !roster.key || !NL() || !NL().openWithKey) return;
        try {
            const data = JSON.parse(await NL().openWithKey(roster.key, resultsEdits.blob, RESULTS_LABEL));
            if (data && data.list && typeof data.list === 'object') pubRes = data.list;
        } catch (e) { /* another key (a new class link) or damaged: nothing shown */ }
        pubAny = Object.keys(pubRes).some((k) => pubRes[k] && (pubRes[k].coach || pubRes[k].publikum));
    }

    /* the summary of one decrypted sheet, or null for a total typed by hand */
    function resultOf(d, coach) {
        if (!d || d.manual || typeof d.got !== 'number') return null;
        const rows = {};
        Object.keys(d.rows || {}).forEach((nr) => {
            const r = d.rows[nr] || {};
            const e = {};
            if (r.pts !== undefined && r.pts !== null && r.pts !== '') e.pts = r.pts;
            if (coach && r.note) e.note = String(r.note);
            if (Object.keys(e).length) rows[nr] = e;
        });
        return { lang: d.lang || 'de', frozen: d.frozen || null, rows: rows,
            got: d.got, max: d.max, bonus: typeof d.bonus === 'number' ? d.bonus : 0, n: 1 };
    }

    let publishing = false;
    async function publishResults() {
        const asked = RESULTS_PUBLISH || /(?:^|[?&])publish=1(?:&|$)/.test(location.search.slice(1));
        if (!asked || publishing || !gradesVisible() || !sheetsComplete) return;
        if (roster.state !== 'open' || !roster.key || !NL() || !NL().sealWithKey) return;   /* no class list: no class key */
        const list = {};
        Object.keys(sheetFull).forEach((i) => {
            const c = resultOf(sheetFull[i].coach, true);
            const p = resultOf(sheetFull[i].publikum, false);
            if (c || p) list[i] = Object.assign({}, c ? { coach: c } : {}, p ? { publikum: p } : {});
        });
        /* idempotent: nothing is written while the cloud already holds exactly this */
        if (JSON.stringify(list) === JSON.stringify(pubRes)) return;
        publishing = true;
        try {
            const sealed = await NL().sealWithKey(roster.key, JSON.stringify({ v: 1, list: list }), RESULTS_LABEL);
            await queueCloud(() => postEdits(RESULTS_PAGE, { v: 1, kid: sealed.kid, blob: sealed.blob }));
            resultsEdits = { v: 1, kid: sealed.kid, blob: sealed.blob };
            pubRes = list;
            pubAny = Object.keys(list).length > 0;
            setStatus('☁ Ergebnisse für die Klasse veröffentlicht (' + Object.keys(list).length + ' Vorträge)');
        } catch (e) {
            setStatus('☁ Ergebnisse NICHT veröffentlicht: ' + e.message, true);
        } finally { publishing = false; }
    }

    /* ---------- points by hand ----------
       Doc types a sheet's total straight into the card (Doc, 26.11.2026, during a BGY25 talk: the team's
       sheet did not go out, "außerdem kann ich die Punkte nicht per Hand eintragen"). Logged in AND
       unlocked only. It is written as ONE ordinary row of svp_vortrag_bewertung for that talk and role -
       the same sealed format bewertungsmatrix.html sends (taken, name_enc, data_enc with got/max/bonus),
       only without criteria (rows {}) and with manual: true, so the card, the mark (svp-noten.js 3 : 3)
       and the Coach sheet read it like any other sheet. */
    const HAND = 'von Hand';
    /* Maximum and bonus of the sheet as Doc set it up: his version of the Bewertungsmatrix lives in
       svp_plan_edits under that page's path (bewertungsmatrix.html pullRemote), German sheet. Read once. */
    let bogenDef = null;          /* { max, bonus } or null while unknown */
    let bogenDefDone = false;
    async function loadBogenDef() {
        if (bogenDefDone) return;
        const a = A();
        if (!a) return;
        try {
            const page = new URL(MATRIX, location.href).pathname;
            const res = await fetch(a.DB_URL + '/rest/v1/svp_plan_edits?page=eq.' + encodeURIComponent(page) +
                '&select=edits', { headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY } });
            if (!res.ok) return;
            bogenDefDone = true;
            const rows = await res.json();
            const de = rows[0] && rows[0].edits && rows[0].edits.de;
            if (de && Array.isArray(de.rows)) {
                let max = 0, bonus = 0;
                de.rows.forEach((r) => { max += Number(r && r.max) || 0; bonus += Number(r && r.bonus) || 0; });
                if (max > 0) bogenDef = { max: max, bonus: bonus };
            }
        } catch (e) { /* offline: the sheets already in tell the maximum, see sheetLimit */ }
    }
    /* The range a typed total may take: Doc's sheet first, else a sheet already sent for this talk,
       else the maximum most sheets of this Lerngruppe carry. null: nothing to go by. */
    function sheetLimit(i) {
        if (bogenDef) return bogenDef;
        const own = sheetPts[i] || {};
        for (const r of ROLES) {
            const p = own[r[0]];
            if (p && p.max > 0) return { max: p.max, bonus: p.bonus || 0 };
        }
        const count = {};
        let best = '';
        Object.keys(sheetPts).forEach((k) => ROLES.forEach((r) => {
            const p = sheetPts[k][r[0]];
            if (!p || !(p.max > 0)) return;
            const key = p.max + '+' + (p.bonus || 0);
            count[key] = (count[key] || 0) + 1;
            if (!best || count[key] > count[best]) best = key;
        }));
        if (!best) return null;
        const mb = best.split('+').map(Number);
        return { max: mb[0], bonus: mb[1] };
    }
    /* the names on a card that may go onto a sheet (openMatrix, savePts) - placeholders of old sealed
       entries stay off, see openMatrix */
    function cardNames(i) {
        return [0, 1, 2]
            .map(function (j) {
                const el = $('name-' + i + '-' + j);
                return el && (editable(i, j) || showsName(i, j)) ? el.value.trim() : '';
            })
            .filter(function (v) { return v; });
    }

    /* Click on the points box (Doc only): it becomes a field, Enter or leaving it saves, Escape cancels. */
    function wirePts(i, pos, role) {
        const box = $('pts-' + role[0] + '-' + i);
        if (!box || !box.classList.contains('edit')) return;
        const open = () => {
            if (editing) { setStatus('Erst „Fertig“ drücken, dann Punkte von Hand eintragen.', true); return; }
            const lim = sheetLimit(i);
            if (!lim) {
                setStatus('Höchstpunktzahl des Bogens unbekannt — von Hand geht es, sobald ein Bogen dieser Lerngruppe da ist.', true);
                return;
            }
            const top = lim.max + lim.bonus;
            const p = (sheetPts[i] || {})[role[0]];
            const was = p && typeof p.got === 'number' ? String(wholePts(p.got)) : '';
            const inp = document.createElement('input');
            inp.type = 'text';
            inp.inputMode = 'numeric';
            inp.maxLength = 3;
            inp.autocomplete = 'off';
            inp.spellcheck = false;
            inp.className = 'vt-pts vt-pts-in';
            inp.id = box.id;
            inp.value = was;
            inp.placeholder = '0–' + top;
            inp.title = role[1] + ': ganze Punkte von 0 bis ' + top + ' (' + lim.max + (lim.bonus ? ' + ' + lim.bonus + ' Bonus' : '') +
                ') — Enter speichert, Escape bricht ab';
            inp.setAttribute('aria-label', 'Punkte ' + role[1] + ' von Hand für Thema ' + (pos + 1));
            box.replaceWith(inp);
            inp.focus();
            inp.select();
            let done = false;
            const close = () => { done = true; if (inp.isConnected) inp.replaceWith(box); };
            const commit = (fromBlur) => {
                if (done) return;
                const v = inp.value.trim();
                if (v === '' || v === was) { close(); return; }
                if (!/^\d+$/.test(v) || Number(v) > top) {
                    setStatus('Nur ganze Punkte von 0 bis ' + top + ' — nichts gespeichert.', true);
                    if (fromBlur) close(); else inp.select();
                    return;
                }
                done = true;
                savePts(i, pos, role, Number(v), lim);
            };
            inp.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') { e.preventDefault(); commit(false); }
                else if (e.key === 'Escape') { e.preventDefault(); close(); box.focus(); }
                else if (e.key === '.' || e.key === ',') e.preventDefault();   /* whole points only */
            });
            inp.addEventListener('blur', () => commit(true));
        };
        box.addEventListener('click', open);
        box.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    }

    /* A sheet that came from the matrix is replaced only after asking. */
    function askReplace(i, pos, role, n, lim) {
        return new Promise((resolve) => {
            const p = (sheetPts[i] || {})[role[0]];
            const t = list[pos] || {};
            const ov = overlay(
                '<div class="svp-gate-card vt-dlg-card" role="document">' +
                    '<div class="svp-gate-title" id="vt-dlg-title">' + esc(role[1]) + '-Bogen ersetzen?</div>' +
                    '<div class="svp-gate-sub">' + esc('Platz ' + (pos + 1) + ' · ' + (t.title || '')) + '</div>' +
                    '<p class="vt-dlg-text">Für diesen Vortrag ist schon ein ' + esc(role[1]) + '-Bogen abgegeben' +
                        (p && typeof p.got === 'number' ? ': ' + wholePts(p.got) + ' von ' + p.max + ' Punkten.' : ' (nicht lesbar).') +
                        ' Er wird durch ' + n + ' von ' + lim.max + ' Punkten von Hand ersetzt.</p>' +
                    '<div class="svp-gate-row">' +
                        '<button type="button" class="action secondary" id="vt-rep-no">Abbrechen</button>' +
                        '<button type="button" class="action" id="vt-rep-yes">Ersetzen</button>' +
                    '</div>' +
                '</div>');
            ov.setAttribute('role', 'dialog');
            ov.setAttribute('aria-modal', 'true');
            ov.setAttribute('aria-labelledby', 'vt-dlg-title');
            let over = false;
            /* Escape and the backdrop close it through overlay() - any way it goes away counts as "no" */
            const gone = new MutationObserver(() => { if (!ov.isConnected) end(false); });
            const end = (yes) => {
                if (over) return;
                over = true;
                gone.disconnect();
                closeOverlay();
                resolve(yes);
            };
            gone.observe(document.body, { childList: true });
            $('vt-rep-no').addEventListener('click', () => end(false));
            $('vt-rep-yes').addEventListener('click', () => end(true));
            $('vt-rep-no').focus();
        });
    }

    async function savePts(i, pos, role, n, lim) {
        const p = (sheetPts[i] || {})[role[0]];
        const sent = !!(bewIn[i] && bewIn[i][role[0]]);
        if (sent && !(p && p.manual) && !(await askReplace(i, pos, role, n, lim))) {
            setStatus('Nichts geändert.');
            if (!editing) render();
            return;
        }
        try {
            setStatus('speichere ' + role[1] + '-Punkte …');
            const t = list[pos] || {};
            const plain = JSON.stringify({
                lang: 'de', rows: {}, sos: '',
                got: n, max: lim.max, bonus: lim.bonus,
                topic: t.title || '', presenter: cardNames(i).join(', '),
                notiz: '', manual: true
            });
            const body = {
                plan: PLAN, klasse: KLASSE, idx: i, rolle: role[0],
                taken: true,
                name_enc: await svpCrypto.seal(HAND),
                data_enc: await svpCrypto.seal(plain),
                ts: new Date().toISOString()
            };
            /* the same upsert as the sheet's own send button (bewertungsmatrix.html sendSheet), through Doc's session */
            const res = await A().api(TABLE_BEW, {
                method: 'POST',
                headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
                body: JSON.stringify([body])
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const rows = await res.json();
            if (!rows.length) throw new Error('die Datenbank hat nichts angenommen');
            openCache.set(body.data_enc, plain);
            (sheetPts[i] = sheetPts[i] || {})[role[0]] = { got: n, max: lim.max, bonus: lim.bonus, manual: true };
            (bewIn[i] = bewIn[i] || {})[role[0]] = true;
            setStatus('☁ ' + role[1] + ': ' + n + ' von ' + lim.max + ' Punkten von Hand gespeichert (verschlüsselt)');
        } catch (e) {
            setStatus('☁ ' + role[1] + '-Punkte NICHT gespeichert: ' + e.message, true);
        }
        if (!editing) render();
    }

    const pctTxt = (p) => Math.round(p * 100) + ' %';

    /* Whole points on screen only (Doc, 26.11.2026: "da stehen immer noch .5 Pkte"). Since 25.11.2026 the
       sheet takes whole points only; sheets sent before may still hold halves. They are rounded half up
       HERE, for display - the stored sheet is never touched, and the computed mark below (noteCalc) keeps
       working from the stored points, so no mark moves because of this. */
    const wholePts = (n) => Math.round(n);

    /* Die Punkte des Bogens direkt hinter seinem Knopf (Doc, 21.09.2026).
       Der Platz steht IMMER da, auch leer - genau wie das Feld Note, das mit
       einem Gedankenstrich anfaengt (Doc: "zeig Pkt auch leer wie Note").
       Sonst huepfte die Zeile in dem Moment um, in dem der erste Bogen
       eintrifft. Zahlen gibt es nur angemeldet UND entsperrt: sheetPts wird
       von loadNoten() sonst gar nicht erst gefuellt. */
    function ptsHtml(i, role) {
        /* Doc unlocked: his decrypted sheet; everybody else with the class link: the published result */
        const p = (sheetPts[i] || {})[role[0]] || (pubRes[i] || {})[role[0]];
        const has = p && typeof p.got === 'number';
        const got = has ? wholePts(p.got) : null;
        const txt = has ? got + (typeof p.max === 'number' ? '/' + p.max : '') : '–';
        let t = has
            ? role[1] + ': ' + got + ' von ' + (p.max != null ? p.max : '?') + ' Punkten' + (p.manual ? ' — ' + HAND + ' eingetragen' : '')
            : 'Noch keine Punkte aus dem Bogen ' + role[1];
        /* Doc, logged in and unlocked: a click turns the box into a field (wirePts) */
        const edit = gradesVisible();
        if (edit) t += ' — klicken, um die Punkte ' + HAND + ' einzutragen';
        return '<span class="vt-pts' + (has ? '' : ' none') + (has && p.manual ? ' hand' : '') + (edit ? ' edit' : '') + '"' +
            (edit ? ' id="pts-' + role[0] + '-' + i + '" role="button" tabindex="0"' : '') +
            ' title="' + esc(t) + '">' + esc(txt) + '</span>' +
            /* the slot of the view icon (addBmView) - in every card wherever one can stand, so nothing moves */
            (edit || pubAny ? '<span class="vt-bmv" id="bmv-' + role[0] + '-' + i + '"></span>' : '');
    }

    /* Doc, 09.12.2026: "die Namen, die noch nicht vorgetragen haben, so leicht rot machen, dass man auf den ersten
       Blick sieht, wer fehlt" - a name field turns light red (svp-talks.css .vt-todo) while its talk has no grade:
       no mark (worked out from both sheets, or set by hand) and no Coach points. Marks are per talk, not per
       person, so all names of a card go together. Doc's view only (logged in and unlocked - only there the grades
       are known; nobody is marked in public), and only a real name: an empty field or a placeholder of an old
       sealed entry ("vergeben", "eingetragen") stays as it is. */
    function talkGraded(i) {
        return !!(noteCalc(i) || noteOver[i] || (sheetPts[i] || {}).coach);
    }
    function notPresented(i, j, el) {
        if (!gradesVisible() || talkGraded(i)) return false;
        const v = (el.value || '').trim();
        if (!v || /^(vergeben|eingetragen)$/i.test(v)) return false;
        return editable(i, j) || showsName(i, j);
    }

    function noteCalc(i) {
        const N = window.svpNoten;
        const s = sheetPts[i] || {};
        const pct = N ? N.combine(s.coach, s.publikum) : null;
        if (pct === null) return null;
        /* Notenpunkte for BGY 12/13, the mark 1-6 elsewhere (svp-noten.js mark; an older svp-noten.js: the mark) */
        const m = N.mark ? N.mark(pct, PLAN) : { np: false, value: N.note(pct), unit: 'Note', note: N.note(pct) };
        return { pct: pct, note: m.value, m: m };
    }

    /* Is there a mark for this talk? Both sheets in (then it is worked out)
       or Doc typed one - that much is readable without the key. */
    function noteGiven(i) {
        const s = bewIn[i];
        return !!(meta.noten[i] || (s && s.coach && s.publikum));
    }
    const NOTE_GIVEN = 'gesperrt – Note vergeben, zum Anzeigen entsperren (sehen kann sie nur Doc Alvers)';
    const NOTE_NONE = 'Noch keine Note vergeben';

    /* Everybody else sees the field as well, but only WHETHER a mark is
       given: *** or – (Doc, 12.09.2026), never the value. */
    function noteLockHtml(i) {
        const given = noteGiven(i);
        const t = given ? NOTE_GIVEN : NOTE_NONE;
        return '<span class="vt-note-box">' +
            '<span class="vt-grade-lbl vt-note-unit">' + gradeUnit() + '</span>' +
            '<span class="vt-note locked' + (given ? '' : ' none') + '" id="notelock-' + i + '"' +
            ' title="' + t + '" aria-label="' + t + '">' + (given ? '***' : '–') + '</span>' +
            '</span>';
    }

    /* The computed mark stands in its own box, the field beside it takes Doc's
       hand-set mark (Doc, 04.11.2026: "neben der automatisch ausgerechneten Note
       noch ein Feld, wo ich per Hand korrigieren kann"); left empty, the
       computed mark counts - the field shows it as a grey placeholder. */
    /* "NP" on the plans marked in Notenpunkte (BGY 12/13), "Note" elsewhere - svp-noten.js decides */
    function gradeUnit() {
        return window.svpNoten && svpNoten.scaleOf && svpNoten.scaleOf(PLAN) === 'np' ? 'NP' : 'Note';
    }
    function noteHtml(i, pos) {
        if (!gradesVisible()) return noteLockHtml(i);
        const c = noteCalc(i);
        const s = sheetPts[i] || {};
        const over = noteOver[i] || '';
        const W = window.svpNoten ? svpNoten.WEIGHT : null;
        const why = c
            ? 'Errechnet: ' + (c.m.np ? c.m.value + ' Notenpunkte (Note ' + c.m.note + ')' : 'Note ' + c.m.value) +
                ' aus ' + pctTxt(c.pct) +
                (W ? ' (Coach ×' + W.coach + ', Team ×' + W.publikum + ')' : '')
            : s.coach ? 'Der Team-Bogen fehlt noch'
            : s.publikum ? 'Der Coach-Bogen fehlt noch' : 'Noch kein Bogen abgegeben';
        return '<span class="vt-note-box">' +
            '<span class="vt-grade-lbl vt-note-unit">' + gradeUnit() + '</span>' +
            '<span class="vt-note calc' + (c ? '' : ' none') + '" title="' + esc(why) + '"' +
            ' aria-label="Errechnete ' + (gradeUnit() === 'NP' ? 'Notenpunkte' : 'Note') + ' für Thema ' + (pos + 1) + '">' +
            (c ? c.note : '–') + '</span>' +
            /* the slot stays even without a mark, so arrow, field, Abgabe and Meldung keep
               their place in every card (Doc, 26.11.2026: "alles x bündig") */
            '<span class="vt-note-pct">' + (c ? pctTxt(c.pct) : '') + '</span>' +
            /* an arrow, not a word: the row has to keep Abgabe and Meldung on one line */
            '<span class="vt-grade-lbl" title="Endnote">→</span>' +
            '<input type="text" class="vt-note' + (over ? ' over' : '') + '" id="note-' + i + '"' +
            ' value="' + esc(over) + '" placeholder="' + (c ? c.note : '–') + '"' +
            ' maxlength="4" autocomplete="off" spellcheck="false"' +
            ' title="' + esc((over ? 'Von Hand gesetzt' : 'Leer = errechnete Note') + ' — hier per Hand korrigieren, Feld leeren = errechnete Note') + '"' +
            ' aria-label="Endnote für Thema ' + (pos + 1) + '">' +
            '</span>';
    }

    /* Abgabe-Knopf an jeder Karte: er fuehrt in den UPLOAD-Ordner DIESER
       Lerngruppe (Doc, 21.09.2026: "jetzt ueberall den upload button").
       Gleiche Optik wie der Abgabe-Knopf in den Wochenzeilen des Plans -
       .badge.mat-upload steht zentral in svp-untis.css, hier wird nichts
       nachgebaut. Der Name der Schuelerin gehoert in den DATEInamen: der
       Ordner ist fuer die ganze Gruppe freigegeben, hochladende Personen
       sind in OneDrive anonym. */
    function uploadHtml() {
        const href = uploadFor();
        /* the drawn upload sign of the plan's Abgabe pill (Doc, 29.09.2026: "mach den bitte dann genauso") -
           Lucide "upload" (ISC) */
        const ico = '<svg class="mat-upload-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M17 8l-5-5-5 5' +
            'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" fill="none" stroke="currentColor" stroke-width="2"' +
            ' stroke-linecap="round" stroke-linejoin="round"/></svg>Abgabe';
        if (!href) {
            return '<span class="badge mat-upload vt-up off" ' +
                'title="Der Abgabe-Ordner ist noch nicht freigegeben">' + ico + '</span>';
        }
        return '<a class="badge mat-upload vt-up" href="' + esc(href) + '" target="_blank" rel="noopener" ' +
            'title="Vortrag hochladen &mdash; &ouml;ffnet den Abgabe-Ordner in OneDrive. ' +
            'Bitte den eigenen Namen in den Dateinamen schreiben.">' + ico + '</a>';
    }

    function wireMeta(i, pos) {
        const dIn = $('date-' + i);
        if (dIn) {
            /* Chrome opens the calendar only from its icon - hand it over */
            dIn.addEventListener('click', () => { try { dIn.showPicker(); } catch (e) { } });
            dIn.addEventListener('change', () => saveDate(pos, dIn.value));
        }
        const nIn = $('note-' + i);
        if (nIn) {
            nIn.addEventListener('change', () => saveNote(i, nIn.value.trim()));
            nIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); nIn.blur(); } });
        }
    }

    async function saveDate(pos, iso) {
        try {
            setStatus('speichere Datum …');
            await setMeta((m) => { m.dates[pos] = iso || ''; });
            setStatus('☁ Datum gespeichert');
        } catch (e) {
            await loadMeta();                     /* show what is really stored */
            setStatus('☁ Datum NICHT gespeichert: ' + e.message, true);
        }
        if (!editing) render();
    }

    async function saveNote(i, text) {
        if (text === (noteOver[i] || '')) return;
        try {
            setStatus('speichere Note …');
            const plain = JSON.stringify({ note: text });
            const blob = text ? await svpCrypto.seal(plain) : null;
            await setMeta((m) => { if (blob) m.noten[i] = blob; else delete m.noten[i]; });
            if (blob) openCache.set(blob, plain);
            if (text) noteOver[i] = text; else delete noteOver[i];
            setStatus(text ? '☁ Note gespeichert (verschlüsselt)' : '☁ Note zurück auf den errechneten Wert');
        } catch (e) {
            await loadMeta();
            setStatus('☁ Note NICHT gespeichert: ' + e.message, true);
        }
        if (!editing) render();
    }

    /* ---------- "Problem" (until 30.11.2026 "Stimmt was nicht?") -------
       Pupils can change their own entry for ten minutes only; after that
       they came to Doc and said that "everything" was wrong (Doc, 28.10.2026).
       Now every card carries a button for it: name, what should happen, a
       sentence - sealed against Doc's key like the names, into
       svp_vortrag_meldung (supabase/migrations/20261028_svp_vortrag_meldung.sql).
       Anonymous browsers may add a request and see THAT a card has an open
       one, never what it says. Logged in, Doc gets the requests and an
       automatic check of the list in one panel. Until the table exists the
       buttons simply stay away. */
    const MELD_TABLE = 'svp_vortrag_meldung';
    const MELD_ARTS = [
        ['austragen', 'Austragen', 'Wer soll ausgetragen werden? (freiwillig)'],
        ['wechseln', 'Anderes Thema', 'Welches Thema aus der Liste – und wer macht mit?'],
        ['wunsch', 'Wunschthema', 'Worum geht es? Eine Frage, die euer Vortrag beantwortet (freiwillig)'],
        ['name', 'Name falsch oder fehlt', 'Wie muss es richtig heißen?'],
        ['sonst', 'Etwas anderes', 'Was stimmt nicht?']
    ];
    const meldArt = (k) => MELD_ARTS.find((a) => a[0] === k) || MELD_ARTS[MELD_ARTS.length - 1];

    /* What a card asks its pupils (Doc, 28.10.2026: "be creative"). A card
       with names but no title asks by itself; anything else Doc puts on a
       card from his panel ("Klasse fragen"). Only the KEY is stored, in
       meta.fragen of the Lerngruppe - the words are here, and none of them
       carries a name: the pupils cannot read the names, the hint must not
       either. Each key also says what the form should start on. */
    const FRAGEN = {
        titel: ['wunsch', 'Euer Thema hat noch keinen Titel — wie heißt es?'],
        kurz: ['name', 'Ein Name auf dieser Karte ist unvollständig — bitte vollständig melden.'],
        unlesbar: ['name', 'Ein Name auf dieser Karte ist nicht lesbar — bitte neu melden.'],
        doppelt: ['sonst', 'Ein Name steht doppelt in der Liste — bitte melden, bei welchem Vortrag ihr wirklich seid.']
    };
    const ohneTitel = (e) => { const t = ((e && e.title) || '').trim(); return !t || /^neues thema$/i.test(t); };
    function frageOf(i) {
        const k = meta.fragen && meta.fragen[i];
        if (k) return FRAGEN[k] ? k : null;
        const e = list.find((x) => x.id === i);
        return e && rowTaken(i) && ohneTitel(e) ? 'titel' : null;
    }
    /* Lucide "flag" (ISC) - also the sign on the card's "Problem" button (meldBtn) */
    const FLAG_D = 'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7';
    const FLAG_SVG = '<svg class="vt-frage-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
        '<path d="' + FLAG_D + '" fill="none" stroke="currentColor"' +
        ' stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function frageHtml(i) {
        const k = meldOk ? frageOf(i) : null;
        return k ? '<div class="vt-frage">' + FLAG_SVG + '<span>' + esc(FRAGEN[k][1]) + '</span></div>' : '';
    }
    let meldOk = false;           /* the table answered - only then the buttons show */
    let meldGone = false;         /* 404: not created yet, stop asking for this page load */
    let meldungen = [];           /* rows of this Lerngruppe, newest first */
    const meldText = new Map();   /* id -> { name, text }, in memory only and only unlocked */

    async function loadMeldungen() {
        const a = A();
        if (!a || meldGone) return;
        const base = MELD_TABLE + '?' + QS + '&order=ts.desc&limit=200';
        let res = null;
        try {
            if (a.hasSession()) res = await a.api(base + '&select=id,idx,art,ts,done,done_at,msg_enc');
            if (!res || !res.ok) {
                res = await fetch(a.DB_URL + '/rest/v1/' + base + '&select=id,idx,art,ts,done,done_at', {
                    headers: { apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY }
                });
            }
        } catch (e) { return; }                   /* offline for a moment: keep what we had */
        if (res.status === 404) { meldGone = true; meldOk = false; meldungen = []; return; }
        if (!res.ok) return;
        meldungen = await res.json();
        meldOk = true;
        if (!unlocked()) { meldText.clear(); return; }
        for (const m of meldungen) {
            if (!m.msg_enc || meldText.has(m.id)) continue;
            try { meldText.set(m.id, JSON.parse(await openCached(m.msg_enc))); } catch (e) { meldText.set(m.id, null); }
        }
    }

    const meldOffen = (i) => meldungen.filter((m) => !m.done && (i === undefined || m.idx === i));

    async function sendMeldung(idx, art, name, text, titel) {
        const a = A();
        if (!a) throw new Error('Kein Cloud-Zugang');
        if (!window.svpCrypto || !(await svpCrypto.hasPublic())) throw new Error('Kein Schlüssel eingerichtet');
        const plain = { name: name, text: text };
        if (titel) plain.titel = titel;
        const blob = await svpCrypto.seal(JSON.stringify(plain));
        /* always as a pupil: the insert policy is the same for everybody, and
           return=minimal asks for nothing back that anon may not read */
        const res = await fetch(a.DB_URL + '/rest/v1/' + MELD_TABLE, {
            method: 'POST',
            headers: {
                apikey: a.DB_KEY, Authorization: 'Bearer ' + a.DB_KEY,
                'Content-Type': 'application/json', Prefer: 'return=minimal'
            },
            body: JSON.stringify({ plan: PLAN, klasse: KLASSE, idx: idx, art: art, msg_enc: blob })
        });
        /* the flood guard raises PT429, which PostgREST hands on as HTTP 429 */
        if (!res.ok) throw new Error(res.status === 429 ? 'Gerade kommen zu viele Meldungen — bitte später noch einmal' : 'HTTP ' + res.status);
    }

    /* the card a request belongs to, in words */
    function meldOrt(idx) {
        if (idx == null) return 'Allgemein';
        const p = list.findIndex((e) => e.id === idx);
        if (p >= 0) return 'Platz ' + (p + 1) + ' · ' + list[p].title;
        const t = catalogue.find((e) => e.id === idx);
        return t ? 'Fundus · ' + t.title : 'Nr. ' + idx + ' (keine Karte)';
    }

    /* The button at the end of a card's Bewerten line. Pupils see "Problem"
       and, once somebody has asked, "Gemeldet"; Doc sees how many requests are
       open for this card ("2 offen"). Short words, so the button fits into the
       Bewerten line instead of wrapping under it (Doc, 30.11.2026: "Stimmt was
       nicht? -> Problem (Button schmaler, so dass auf eine Zeile)"). */
    /* A sibling of the Abgabe button beside it (Doc, 27.11.2026: "höher als Abgabe
       und es stimmt auch im Design nicht"): the same .badge, a drawn sign of the
       same size (.mat-upload-svg) in front of the word - the flag of the hint
       above, Lucide "check" (ISC) once something is reported. The colours are
       those of Coach/Team (svp-talks.css .badge.vt-grade, .vt-meld). */
    function meldBtn(i, cls, title, ok, text) {
        return '<button type="button" class="badge vt-grade vt-meld' + cls + '" id="meld-' + i + '" title="' + title + '">' +
            '<svg class="mat-upload-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' +
            (ok ? 'M20 6 9 17l-5-5' : FLAG_D) + '" fill="none" stroke="currentColor" stroke-width="2"' +
            ' stroke-linecap="round" stroke-linejoin="round"/></svg>' + text + '</button>';
    }
    function meldHtml(i) {
        if (!meldOk) return '';
        const n = meldOffen(i).length;
        if (logged() && n) {
            /* the flag in front already says what is open - "2 offen" keeps the width of "Problem" */
            return meldBtn(i, ' hot', 'Offene Meldungen zu diesem Vortrag ansehen', false, n + ' offen');
        }
        const k = frageOf(i);
        if (k && !n) {
            /* the card is asking - the button answers, in the red of the hint; the hint above says what */
            return meldBtn(i, ' hot', esc(FRAGEN[k][1]), false, 'Melden');
        }
        return meldBtn(i, n ? ' sent' : '',
            n ? 'Für diesen Vortrag ist schon etwas gemeldet — weitere Meldung schicken' : 'Problem melden: austragen, Thema wechseln, Wunschthema – geht an Herrn Alvers',
            !!n, n ? 'Gemeldet' : 'Problem');
    }

    function wireMeld(i) {
        const b = $('meld-' + i);
        if (!b) return;
        b.addEventListener('click', () => {
            if (logged() && meldOffen(i).length) { meldPanel(i); return; }
            const k = frageOf(i);
            meldDialog(i, k ? FRAGEN[k][0] : undefined, k === 'titel' ? 'Wie heißt euer Thema?' : '');
        });
    }

    /* Doc's button in the bar: only logged in, only when there is something */
    function updateMeldBtn() {
        const b = $('btn-meld');
        const li = $('btn-meld-list');
        const neu = $('btn-meld-new');
        if (neu) neu.hidden = !meldOk;
        if (li) li.hidden = !(meldOk && logged());
        if (b) {
            const open = meldOk && logged() ? meldOffen().length : 0;
            const finds = logged() ? befunde().length : 0;
            b.hidden = !(open || finds);
            b.classList.toggle('hot', !!open);
            b.textContent = [
                open ? open + (open === 1 ? ' Meldung' : ' Meldungen') : '',
                finds ? finds + (finds === 1 ? ' Hinweis' : ' Hinweise') : ''
            ].filter(Boolean).join(' · ');
        }
        if (vtMenu) vtMenu.sync();
    }

    /* a taken slot without a readable name: an old entry not published yet */
    const unpublished = () => Object.keys(slotMap).some((id) => slotMap[id].some((s) => s.taken && s.name == null));

    /* What a look at the list turns up without anybody asking: the cases of
       28.10.2026 - names on a card that does not exist, a card still called
       "Neues Thema", a name of one or two letters - and a name twice. */
    /* Each finding says whether the class can be asked about it: `frage` is
       the key of FRAGEN, `ids` the cards that would carry the hint (only
       cards on the page - a card in the Fundus or no card at all is Doc's to
       fix). `selbst`: the card is asking already, without Doc. */
    function befunde() {
        const out = [];
        const known = new Set(catalogue.map((e) => e.id));
        const shown = (id) => list.some((e) => e.id === id);
        const nm = (s) => (s.name && s.name !== '??' && display(s.name) != null ? '„' + display(s.name) + '“' : 'Name');
        const ids = Object.keys(slotMap).map(Number).sort((a, b) => a - b);
        ids.forEach((id) => {
            const taken = slotMap[id].filter((s) => s.taken);
            if (!taken.length) return;
            const wer = taken.map(nm).join(', ');
            if (!known.has(id)) out.push({ idx: id, text: wer + ' an Nr. ' + id + ' — dazu gibt es keine Karte, auf der Seite unsichtbar' });
            else if (inFundus(id)) out.push({ idx: id, text: wer + ' im Fundus („' + catalogue.find((e) => e.id === id).title + '“) — die Karte ist ausgeblendet' });
        });
        list.forEach((e) => {
            if (rowTaken(e.id) && ohneTitel(e)) out.push({ idx: e.id, selbst: true, text: meldOrt(e.id) + ': Namen eingetragen, aber noch kein Titel' });
        });
        /* the names are plain text, so the checks below run without the key;
           only an old entry not published yet is skipped */
        const seen = new Map();
        ids.forEach((id) => slotMap[id].forEach((s) => {
            if (!s.taken || s.name == null) return;
            const ask = shown(id) ? [id] : [];
            if (s.name === '??') { out.push({ idx: id, frage: 'unlesbar', ids: ask, text: meldOrt(id) + ': ein Name lässt sich nicht entschlüsseln' }); return; }
            const shownName = display(s.name);
            if (shownName == null) return;        /* an id from the class list while the list is closed here */
            const k = shownName.trim().toLowerCase().replace(/\s+/g, ' ');
            if (k.length <= 2) out.push({ idx: id, frage: 'kurz', ids: ask, text: meldOrt(id) + ': sehr kurzer Name „' + shownName + '“ — Bruchstück?' });
            if (!seen.has(k)) seen.set(k, { name: shownName, at: [] });
            seen.get(k).at.push(id);
        }));
        seen.forEach((v) => {
            if (v.at.length > 1) out.push({ idx: v.at[0], frage: 'doppelt', ids: [...new Set(v.at)].filter(shown),
                text: '„' + v.name + '“ steht ' + v.at.length + '× in der Liste: ' + v.at.map(meldOrt).join(' und ') });
        });
        return out;
    }

    function zeit(iso) {
        const d = new Date(iso);
        const p = (n) => String(n).padStart(2, '0');
        return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '. ' + p(d.getHours()) + ':' + p(d.getMinutes());
    }

    /* one overlay at a time, closed by Escape, the backdrop or its own button */
    function overlay(html) {
        closeOverlay();
        const ov = document.createElement('div');
        ov.className = 'svp-gate-overlay vt-dlg';
        ov.id = 'vt-dlg';
        ov.innerHTML = html;
        document.body.appendChild(ov);
        ov.addEventListener('mousedown', (e) => { if (e.target === ov) closeOverlay(); });
        return ov;
    }
    function closeOverlay() { const o = $('vt-dlg'); if (o) o.remove(); }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('vt-dlg')) closeOverlay(); });

    /* The pupil's form. `art` preselects what should happen (the click on a
       name that can no longer be deleted opens it on "Austragen"), `head`
       replaces the heading when the card itself asked. A Wunschthema brings
       a title field of its own: that title is what Doc can take over onto
       the card with one click (meldPanel). */
    function meldDialog(idx, art, head) {
        let wahl = art || '';
        const ov = overlay(
            '<form class="svp-gate-card vt-dlg-card" id="vt-meld-form" autocomplete="off">' +
                '<div class="svp-gate-title" id="vt-dlg-title">' + esc(head || 'Problem melden') + '</div>' +
                '<div class="svp-gate-sub">' + esc(idx == null ? 'Allgemein — kein bestimmter Vortrag' : meldOrt(idx)) + '</div>' +
                '<label class="vt-dlg-lbl" for="vt-meld-name">Dein Name</label>' +
                '<input type="text" id="vt-meld-name" maxlength="60" spellcheck="false" autocomplete="off">' +
                '<div class="vt-dlg-lbl" id="vt-meld-arts-lbl">Was soll passieren?</div>' +
                '<div class="vt-meld-arts" role="radiogroup" aria-labelledby="vt-meld-arts-lbl">' +
                    MELD_ARTS.map((a) => '<button type="button" class="vt-meld-art" role="radio" aria-checked="false" data-art="' +
                        a[0] + '">' + esc(a[1]) + '</button>').join('') +
                '</div>' +
                '<div id="vt-meld-titel-box" hidden>' +
                    '<label class="vt-dlg-lbl" for="vt-meld-titel">Titel eures Themas</label>' +
                    '<input type="text" id="vt-meld-titel" maxlength="90" autocomplete="off">' +
                '</div>' +
                '<label class="vt-dlg-lbl" for="vt-meld-text" id="vt-meld-text-lbl">Was genau?</label>' +
                '<textarea id="vt-meld-text" rows="3" maxlength="600"></textarea>' +
                '<div class="svp-gate-row">' +
                    '<button type="button" class="action secondary" id="vt-meld-cancel">Abbrechen</button>' +
                    '<button type="submit" class="action green" id="vt-meld-go">Absenden</button>' +
                '</div>' +
                '<div class="svp-gate-err" id="vt-meld-err">&nbsp;</div>' +
                '<div class="vt-dlg-note">Verschlüsselt — lesen kann es nur Herr Alvers.</div>' +
            '</form>');
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-modal', 'true');
        ov.setAttribute('aria-labelledby', 'vt-dlg-title');
        const name = $('vt-meld-name');
        const text = $('vt-meld-text');
        const titel = $('vt-meld-titel');
        const err = $('vt-meld-err');
        const go = $('vt-meld-go');
        const pick = (k) => {
            wahl = k;
            ov.querySelectorAll('.vt-meld-art').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.art === k)));
            text.placeholder = k ? meldArt(k)[2] : '';
            $('vt-meld-titel-box').hidden = k !== 'wunsch';
            $('vt-meld-text-lbl').textContent = k === 'wunsch' ? 'Leitfrage' : 'Was genau?';
        };
        ov.querySelectorAll('.vt-meld-art').forEach((b) => b.addEventListener('click', () => { pick(b.dataset.art); err.innerHTML = '&nbsp;'; }));
        pick(wahl);
        $('vt-meld-cancel').addEventListener('click', closeOverlay);
        $('vt-meld-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            if (go.disabled) return;
            const n = name.value.trim();
            const t = text.value.trim();
            if (n.length < 2) { err.textContent = 'Bitte deinen Namen eintragen.'; name.focus(); return; }
            if (!wahl) { err.textContent = 'Bitte wählen, was passieren soll.'; return; }
            const ti = wahl === 'wunsch' ? titel.value.trim() : '';
            if (wahl === 'wunsch' && ti.length < 3) { err.textContent = 'Bitte den Titel eures Themas eintragen.'; titel.focus(); return; }
            if (!t && wahl !== 'austragen' && wahl !== 'wunsch') { err.textContent = 'Bitte kurz schreiben, was genau.'; text.focus(); return; }
            go.disabled = true;
            err.textContent = 'Sende …';
            try {
                await sendMeldung(idx, wahl, n, t, ti);
            } catch (x) {
                err.textContent = 'Nicht gesendet: ' + x.message;
                go.disabled = false;
                return;
            }
            $('vt-meld-form').innerHTML =
                '<div class="svp-gate-title">Danke!</div>' +
                '<div class="svp-gate-sub">Herr Alvers sieht deine Meldung, sobald er die Liste öffnet.</div>' +
                '<button type="button" class="action" id="vt-meld-ok">OK</button>';
            $('vt-meld-ok').addEventListener('click', closeOverlay);
            $('vt-meld-ok').focus();
            setStatus('Meldung verschlüsselt an Herrn Alvers geschickt.');
            await loadMeldungen();
            if (!editing) render();
        });
        name.focus();
    }

    /* A request is done: ticked off in the table, and the question on its
       card (if Doc asked one) is answered with it. */
    async function erledigen(m) {
        const res = await A().api(MELD_TABLE + '?id=eq.' + encodeURIComponent(m.id), {
            method: 'PATCH', headers: { Prefer: 'return=minimal' },
            body: JSON.stringify({ done: true, done_at: new Date().toISOString() })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        if (m.idx != null && meta.fragen[m.idx]) await setMeta((mm) => { delete mm.fragen[m.idx]; });
    }

    /* "Als Titel übernehmen": the pupils' title (and Leitfrage) onto their
       card - the same write as "Fertig" in edit mode, only for one card. */
    async function titelUebernehmen(m, tx) {
        if (editing) throw new Error('erst „Fertig“ drücken');
        const e = list.find((x) => x.id === m.idx);
        if (!e) throw new Error('die Karte steht nicht in der Liste');
        e.title = tx.titel.trim();
        if ((tx.text || '').trim()) e.sub = tx.text.trim();
        catalogue = mergeCatalogue(catalogue, list.concat(fundusTopics()));
        saveJSON(KEY_TOPICS, { v: 2, list: catalogue, ts: new Date().toISOString() });
        await queueCloud(() => postEdits(TOPICS_PAGE, { v: 2, list: catalogue }));
    }

    /* Doc's panel: the pupils' requests (decrypted once unlocked), the
       automatic check with "Klasse fragen", and the questions on the cards.
       `idx` puts that card's requests on top. */
    function meldPanel(idx) {
        const offen = meldOffen().slice().sort((a, b) => (b.idx === idx) - (a.idx === idx));
        const erledigt = meldungen.filter((m) => m.done).slice(0, 5);
        const finds = befunde();
        const gefragt = Object.keys(meta.fragen || {}).map(Number).filter((id) => FRAGEN[meta.fragen[id]]);
        const item = (m, done) => {
            const tx = meldText.get(m.id);
            const body = !unlocked() ? '<span class="vt-meld-lock">verschlüsselt — erst entsperren</span>'
                : tx ? '<b>' + esc(tx.name || '') + '</b>' + (tx.titel ? ' — „' + esc(tx.titel) + '“' : '') +
                    (tx.text ? ' — ' + esc(tx.text) : '')
                : '<span class="vt-meld-lock">nicht lesbar</span>';
            const take = !done && tx && tx.titel && list.some((e) => e.id === m.idx);
            return '<li class="vt-meld-item' + (done ? ' done' : '') + '">' +
                '<div class="vt-meld-head"><span class="vt-meld-when">' + zeit(m.ts) + '</span>' +
                    '<span class="vt-meld-kind">' + esc(meldArt(m.art)[1]) + '</span>' +
                    '<span class="vt-meld-where">' + esc(meldOrt(m.idx)) + '</span></div>' +
                '<div class="vt-meld-body">' + body + '</div>' +
                (done ? '<div class="vt-meld-donetag">erledigt ' + zeit(m.done_at || m.ts) + '</div>'
                    : '<div class="vt-meld-btns">' +
                        (take ? '<button type="button" class="action vt-meld-take" data-id="' + esc(m.id) + '" ' +
                            'title="Titel und Leitfrage auf die Karte schreiben und die Meldung abhaken">Als Titel übernehmen</button>' : '') +
                        '<button type="button" class="action green vt-meld-done" data-id="' + esc(m.id) + '">Erledigt</button>' +
                    '</div>') +
                '</li>';
        };
        const findItem = (f, n) => {
            let act = '';
            if (f.selbst) act = '<span class="vt-find-asked">die Karte fragt die Klasse selbst</span>';
            else if (f.frage && f.ids && f.ids.length) {
                act = f.ids.every((id) => meta.fragen[id] === f.frage)
                    ? '<span class="vt-find-asked">gefragt ✓</span>'
                    : '<button type="button" class="action vt-find-ask" data-n="' + n + '" ' +
                        'title="' + esc('An der Karte erscheint für die Schüler: ' + FRAGEN[f.frage][1]) + '">Klasse fragen</button>';
            }
            return '<li><span class="vt-find-text">' + esc(f.text) + '</span>' + act + '</li>';
        };
        const ov = overlay(
            '<div class="svp-gate-card vt-dlg-card vt-panel">' +
                '<div class="svp-gate-title" id="vt-dlg-title">Meldungen &amp; Prüfung</div>' +
                '<div class="svp-gate-sub">' + esc((PLAN_DEF.vor || '') + klasseLabel()) + '</div>' +
                (unlocked() ? '' : '<div class="vt-panel-lock">Die Texte der Meldungen sind verschlüsselt. ' +
                    '<button type="button" class="action" id="vt-panel-unlock">Entsperren</button></div>') +
                '<div class="vt-dlg-h">Von den Schülern · ' + offen.length + ' offen</div>' +
                (offen.length ? '<ul class="vt-meld-list">' + offen.map((m) => item(m, false)).join('') + '</ul>'
                    : '<div class="vt-dlg-empty">Keine offenen Meldungen.</div>') +
                (erledigt.length ? '<details class="vt-meld-old"><summary>Zuletzt erledigt</summary><ul class="vt-meld-list">' +
                    erledigt.map((m) => item(m, true)).join('') + '</ul></details>' : '') +
                '<div class="vt-dlg-h">Automatisch gefunden · ' + finds.length + '</div>' +
                (finds.length ? '<ul class="vt-find-list">' + finds.map(findItem).join('') + '</ul>'
                    : '<div class="vt-dlg-empty">Nichts Auffälliges.</div>') +
                (unlocked() || !unpublished() ? '' : '<div class="vt-dlg-note">Alte, noch nicht freigegebene Namen prüft die Liste erst entsperrt.</div>') +
                (gefragt.length ? '<div class="vt-dlg-h">An der Karte gefragt · ' + gefragt.length + '</div>' +
                    '<ul class="vt-find-list asked">' + gefragt.map((id) => '<li><span class="vt-find-text">' + esc(meldOrt(id)) +
                        ': ' + esc(FRAGEN[meta.fragen[id]][1]) + '</span><button type="button" class="action secondary vt-find-back" data-id="' +
                        id + '">Zurücknehmen</button></li>').join('') + '</ul>' : '') +
                '<div class="svp-gate-row"><button type="button" class="action secondary" id="vt-panel-close">Schließen</button></div>' +
            '</div>');
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-modal', 'true');
        ov.setAttribute('aria-labelledby', 'vt-dlg-title');
        $('vt-panel-close').addEventListener('click', closeOverlay);
        const un = $('vt-panel-unlock');
        if (un) un.addEventListener('click', () => {
            closeOverlay();
            svpCrypto.passDialog('unlock', async () => { await refresh(); meldPanel(idx); });
        });
        /* every button of the panel: do it, read back, redraw page and panel */
        const act = (sel, job, fail) => ov.querySelectorAll(sel).forEach((b) => b.addEventListener('click', async () => {
            ov.querySelectorAll('button').forEach((x) => { x.disabled = true; });
            try { await job(b); } catch (x) { setStatus(fail + ': ' + x.message, true); }
            await loadMeldungen();
            if (!editing) render();
            meldPanel(idx);
        }));
        const byId = (id) => meldungen.find((m) => String(m.id) === id);
        act('.vt-meld-done', (b) => erledigen(byId(b.dataset.id)), 'Meldung NICHT abgehakt');
        act('.vt-meld-take', async (b) => {
            const m = byId(b.dataset.id);
            await titelUebernehmen(m, meldText.get(m.id));
            await erledigen(m);
            setStatus('☁ Titel übernommen, Meldung abgehakt');
        }, 'Titel NICHT übernommen');
        act('.vt-find-ask', async (b) => {
            const f = finds[+b.dataset.n];
            await setMeta((m) => { f.ids.forEach((id) => { m.fragen[id] = f.frage; }); });
            setStatus('☁ An der Karte steht jetzt die Frage an die Klasse');
        }, 'Frage NICHT gespeichert');
        act('.vt-find-back', async (b) => {
            await setMeta((m) => { delete m.fragen[b.dataset.id]; });
            setStatus('☁ Frage zurückgenommen');
        }, 'Frage NICHT zurückgenommen');
        $('vt-panel-close').focus();
    }

    /* ---------- the page around the list -------------------------------
       Head, button bar and hint used to stand in each of the eight HTML files:
       82 lines apiece, 63 of them identical, so every change of wording meant
       eight edits (Doc, 04.09.2026). They are built from the plan entry now -
       a page carries nothing but its <head> and the script tag that says WHICH
       Lerngruppe it shows. A page that brings its own #list (the test rig) is
       left untouched. */
    const HINT = 'Klick auf <b>&#9998; Bearbeiten</b> macht Thema und Leitfrage editierbar &mdash; gespeichert wird beim Klick auf ' +
        '&bdquo;Fertig&ldquo;, in der Cloud (nur angemeldet). Themen und <b>Reihenfolge</b> gelten je Lerngruppe &mdash; ' +
        'jede Gruppe hat ihre eigene Liste; die Reihenfolge ist der Vortragsplan, das Datum h&auml;ngt am Platz. ' +
        /* shownOrder: calendar order on screen, place order while editing */
        'Angezeigt werden die Karten nach <b>Datum</b>, die Nummer bleibt der Platz; im Bearbeiten-Modus stehen sie nach Platz. ' +
        '<b>+ Vortrag hinzuf&uuml;gen</b> unter der Liste h&auml;ngt jederzeit ein weiteres Thema an &mdash; auch ohne Bearbeiten-Modus. ' +
        'Im Bearbeiten-Modus ist die <b>Nummer der Anfasser</b>: damit l&auml;sst sich die Reihenfolge ziehen. Die ' +
        '<b>rechte Maustaste</b> auf einer Karte dupliziert ein Thema, schiebt es eine Position h&ouml;her oder ' +
        'tiefer und nimmt eine Kopie wieder heraus. Eine Kopie bekommt <b>eigene, leere Namensfelder</b> &mdash; ' +
        'angemeldet, denn nur dann lassen sich die Pl&auml;tze daf&uuml;r anlegen. Umsortieren r&uuml;hrt keinen ' +
        'Namen an: die Namen h&auml;ngen am Thema, nicht an der Position. ' +
        'Die <b>Namen</b> stehen in der Cloud und sind f&uuml;r alle sichtbar &mdash; so sieht jeder, wer welchen ' +
        'Vortrag h&auml;lt. Eintragen kann sich jeder selbst, einen fremden Eintrag &auml;ndern kann nur Doc Alvers. ' +
        'Hat die Lerngruppe eine <b>Klassenliste</b>, wird nicht mehr getippt: man w&auml;hlt den eigenen vollen Namen aus ' +
        'ihr, ein Platz pro Person &mdash; und die Namen sieht nur, wer den Klassen-Link aus Teams ge&ouml;ffnet hat. ' +
        'Zwei Namen sind die Regel: <b>+</b> und <b>&minus;</b> am rechten ' +
        'Zeilenrand machen daraus ein Trio oder einen einzelnen Vortrag. Ein Feld, in dem schon ein Name steht, ' +
        'l&auml;sst sich nicht wegklappen; erst den Eintrag l&ouml;schen. ' +
        'Das <b>Datum</b> neben dem Titel setzt Doc Alvers angemeldet per Klick. Das Feld <b>Note</b> steht bei jedem ' +
        'Vortrag: <b>&ndash;</b> hei&szlig;t noch keine Note, <b>***</b> hei&szlig;t vergeben. Die Note selbst sieht nur er, ' +
        'angemeldet und entsperrt: links die aus Coach- und Team-Bogen errechnete, hinter dem Pfeil das Feld ' +
        'f&uuml;r die <b>Endnote</b> von Hand &mdash; Feld leeren stellt die errechnete wieder her. ' +
        'Den eigenen Eintrag &auml;ndern kann man nur in den ersten zehn Minuten. Danach &mdash; austragen, Thema ' +
        'wechseln, Wunschthema, Name falsch &mdash; an der Karte auf <b>Problem</b> klicken: die Meldung ' +
        'geht verschl&uuml;sselt an Doc Alvers, die Karte zeigt dann &bdquo;Gemeldet&ldquo;.';

    /* What this page is called in prose. On a data-groups page the real name
       only arrives with svp-map.json - until then the key stands in, with
       the underscores of a coupled group read back as a plus, exactly as
       buildSwitch will spell it. */
    function klasseLabel() {
        const hit = (PLAN_DEF.klassen || []).find((k) => k[0] === KLASSE);
        return hit ? hit[1] : KLASSE.replace(/_/g, ' + ');
    }

    function buildPage() {
        if ($('list')) return;                    /* the rig brings its own markup */
        const label = klasseLabel();
        document.title = 'Vortragsthemen ' + FACH + ' ' + label + ' | SJ 2026/27';
        /* Only the a/b pages get the two pills; where the Lerngruppen come from
           the timetable, buildSwitch fills this span with the dropdown. */
        const pills = GROUPS_SRC ? '' : (PLAN_DEF.klassen || []).map((k) =>
            '<a class="badge b-green' + (k[0] === KLASSE ? ' on' : '') + '" href="' +
            PLAN + k[0] + '-vortraege.html">' + esc(k[1]) + '</a>').join('');
        const head = document.createElement('header');
        head.className = 'page-head';
        head.innerHTML =
            '<a class="back-link" href="' + PLAN_DEF.page + '">&larr; Stoffverteilungsplan ' + esc(PLAN_DEF.back) + '</a>' +
            '<div class="head-row">' +
                '<div class="title-group">' +
                    '<h1>Vortragsthemen &middot; ' + esc(FACH) + ' &middot; ' + esc((PLAN_DEF.vor || '') + label) + '</h1>' +
                    '<span class="vt-switch" aria-label="' +
                        esc(GROUPS_SRC ? 'Lerngruppe wechseln' : (PLAN_DEF.switchLabel || 'Klasse wechseln')) +
                        '">' + pills + '</span>' +
                '</div>' +
                '<div class="head-btns">' +
                    '<button class="action secondary" id="btn-back" title="Zur&uuml;ck zum Stoffverteilungsplan">&larr; Zur&uuml;ck</button>' +
                    '<button class="action orange" id="btn-print">Drucken</button>' +
                '</div>' +
            '</div>' +
            /* Der Zusatz "zwei Namen pro Thema (dritter per + zuschaltbar)" ist
               am 21.09.2026 raus (Doc): die Feldzahl haengt inzwischen am Thema
               und wird gespeichert, "zwei" stimmte also gar nicht mehr. */
            '<div class="subtitle">' + PLAN_DEF.sub + '</div>';

        const bar = document.createElement('div');
        bar.className = 'vt-bar';
        /* #confirm keeps a TEXT node as its first child - buildSwitch rewrites
           exactly that when the Lerngruppe turns out to be called differently */
        /* Ein Knopf statt einer Reihe: alle Aktionen liegen in EINEM Menue
           (Doc, 21.09.2026). Das Dropdown selbst kommt aus svp-drop.js, damit
           es aussieht und sich verhaelt wie jedes andere Menue der Seite. */
        bar.innerHTML =
            '<div class="vt-count" id="count"></div>' +
            /* how to sign up with a class list, or why one cannot right now (updateRosterNote) */
            '<div class="vt-nl-note" id="vt-nl-note" hidden></div>' +
            '<div class="vt-actions">' +
                /* Doc's requests and findings, see updateMeldBtn() */
                '<button type="button" class="action vt-meld-btn" id="btn-meld" hidden ' +
                    'title="Meldungen der Sch&uuml;ler und automatische Pr&uuml;fung der Liste"></button>' +
                /* #confirm bleibt NEBEN dem Menue: die Rueckfrage soll stehen
                   bleiben, nachdem der Klick das Menue zugeklappt hat */
                '<div class="vt-confirm" id="confirm">Alle Namen ' + (PLAN_DEF.artikel || 'von') + ' ' + esc(label) + ' l&ouml;schen? ' +
                    '<button class="action" id="btn-wipe-yes">Ja</button>' +
                    '<button class="action secondary" id="btn-wipe-no">Nein</button>' +
                '</div>' +
            '</div>';

        const menu = window.svpDrop({ label: 'Aktionen', title: 'Bearbeiten, Entsperren, Namen zurücksetzen' });
        menu.item({ id: 'btn-edit', html: '&#9998; Bearbeiten', title: 'Thema und Leitfrage editierbar machen' });
        menu.item({ id: 'btn-orig', className: 'secondary', hidden: true,
            text: 'Themen: Original', title: 'Themen auf die eingebaute Liste zurücksetzen (Namen bleiben)' });
        /* btn-key wird von updateKeyBtn beschriftet und ein- oder ausgeblendet */
        menu.item({ id: 'btn-key', className: 'secondary', hidden: true, text: '' });
        menu.item({ id: 'btn-nl-link', className: 'secondary', hidden: true, text: 'Klassen-Link',
            title: 'Link mit dem Schlüssel der Namensliste für Teams, mit QR-Code' });
        menu.item({ id: 'btn-reset', className: 'secondary', text: 'Namen zurücksetzen' });
        menu.item({ id: 'btn-meld-new', className: 'secondary', hidden: true, text: 'Problem melden',
            title: 'Ein Problem melden, das keinen bestimmten Vortrag betrifft' });
        menu.item({ id: 'btn-meld-list', className: 'secondary', hidden: true, text: 'Meldungen & Prüfung',
            title: 'Meldungen der Schüler und automatische Prüfung der Liste' });
        bar.querySelector('.vt-actions').appendChild(menu.el);
        vtMenu = menu;

        /* Doc, 09.12.2026: "Bewertungsmatrix" as a plain button left of the menu, as tall as "Aktionen"
           (both are button.action, svp-toolbar.css) - "wie unter Mehr auch": it opens exactly what the
           nav entry Mehr > Bewertungsmatrix opens. The address and the tab are read off that very nav
           link at the click (svp-nav.js runs after this script), so there is no second place to keep;
           only a page without the nav falls back to the sheet address of this script (MATRIX). */
        const bmBtn = document.createElement('button');
        bmBtn.type = 'button';
        bmBtn.className = 'action vt-bm-btn';
        bmBtn.id = 'btn-bm';
        bmBtn.textContent = 'Bewertungsmatrix';
        bmBtn.title = 'Bewertungsmatrix Vortrag - Coach- und Publikumsbogen';
        bmBtn.addEventListener('click', function () {
            const a = document.querySelector('nav.quick-nav a[href$="/bewertungsmatrix.html"]');
            const url = a ? a.href : new URL(MATRIX, location.href).href;
            if (a && a.target) window.open(url, a.target, a.rel === 'noopener' ? 'noopener' : '');
            else location.href = url;
        });
        bar.querySelector('.vt-actions').insertBefore(bmBtn, menu.el);

        const box = document.createElement('div');
        box.className = 'vt-list';
        box.id = 'list';

        /* Under the last card, not in the button bar at the top: a new talk
           belongs at the end of the list, where the eye already is. */
        const addBox = document.createElement('div');
        addBox.className = 'vt-add';
        addBox.innerHTML =
            '<button class="action secondary" id="btn-add" ' +
            'title="Ein weiteres Thema unter das letzte h&auml;ngen">+ Vortrag hinzuf&uuml;gen</button>';

        /* Doc's Fundus, filled by renderFundus() */
        const fund = document.createElement('div');
        fund.className = 'vt-fundus';
        fund.id = 'fundus';
        fund.hidden = true;

        const hint = document.createElement('div');
        hint.className = 'vt-hint';
        hint.innerHTML = HINT;

        const frag = document.createDocumentFragment();
        [head, bar, box, addBox, fund, hint].forEach((el) => frag.appendChild(el));
        document.body.insertBefore(frag, document.body.firstChild);

        const go = (id, fn) => { const b = $(id); if (b) b.addEventListener('click', fn); };
        go('btn-back', () => { location.href = PLAN_DEF.page; });
        go('btn-print', () => window.print());
        go('btn-edit', () => window.vtToggleEdit());
        go('btn-orig', () => window.vtOriginal());
        /* Der Schluessel-Knopf haengte seinen Handler frueher selbst an, weil er
           sich auch selbst gebaut hat. Seit er im Aktionen-Menue steht, wird er
           hier gebaut - und der Handler muss hier mit dran (Doc, 21.09.2026:
           "Namen anzeigen geht nicht?"). */
        go('btn-key', () => onKeyBtn());
        go('btn-add', () => window.vtAddTopic());
        go('btn-reset', () => window.vtToggleConfirm(true));
        go('btn-wipe-yes', () => window.vtResetNames());
        go('btn-wipe-no', () => window.vtToggleConfirm(false));
        go('btn-meld', () => meldPanel());
        go('btn-meld-list', () => meldPanel());
        go('btn-meld-new', () => meldDialog(null));
        go('btn-nl-link', () => rosterLinkDialog());
    }

    buildPage();

    /* ---------- boot ---------- */
    function statusEl() {
        if ($('vt-status')) return;
        const bar = document.querySelector('.vt-bar');
        const count = $('count');
        if (!bar || !count) return;
        const el = document.createElement('div');
        el.id = 'vt-status';
        el.className = 'vt-status';
        count.parentNode.insertBefore(el, count.nextSibling);
    }

    async function refresh() {
        /* A write still on its way must land first. Otherwise the read comes
           back with the slot still free, the page forgets that the name was
           its own, and the next save is treated as a claim of a taken slot -
           "jemand anderem belegt" for one's own name (audit, 04.09.2026). */
        await Promise.all(Object.keys(chains).map((k) => chains[k]));
        try { await fetchSlots(); } catch (e) { setStatus('☁ Liste nicht geladen: ' + e.message, true); }
        await loadMeta();
        await openRoster();
        applyCloudList();
        await loadNoten();
        await loadResults();
        await publishResults();
        await loadMeldungen();
        /* Only the 20 s poll used to respect the open edit mode; coming back to
           the tab redrew regardless and swallowed the change that had not been
           confirmed with "Fertig" yet (Doc, 04.09.2026). The fresh slot data is
           in `slots` either way - the next render shows it. */
        if (editing) return;
        /* The 20 s poll only starts while nobody types - but a points field (wirePts) opened while the
           reads above were still running would be wiped by this render. The next round redraws. */
        const act = document.activeElement;
        if (act && act.classList && act.classList.contains('vt-pts-in')) return;
        render();
    }

    (async function boot() {
        statusEl();
        loadBewState();
        await buildSwitch();
        await nlReady;
        if (NL()) NL().takeHash(PLAN, KLASSE);      /* "#k=..." from the class link: kept, then gone from the address bar */
        render();                                   /* topics first, names follow */
        /* The names are plain text and need no WebCrypto; the key only opens
           marks, requests and old sealed names. So a browser without it (a page
           not served over https) still shows and takes names. */
        if (window.svpCrypto && svpCrypto.available) {
            await svpCrypto.ready;                  /* re-arm an unlocked key after a reload */
            try { keyExists = await svpCrypto.hasPublic(); } catch (e) { keyExists = false; }
        }
        await refresh();
        if (await migrateLocalNames()) render();
        /* Somebody else may have signed up meanwhile — but never discard a name
           that is still sitting unsaved in a field on this page. And leaving is
           where a phone loses a half-typed one: the tab is frozen long before
           the 800 ms debounce fires, so save on the way OUT too, not only on
           the way back (Doc, 04.09.2026). */
        document.addEventListener('visibilitychange', async () => {
            await flushAll();
            if (!document.hidden) refresh();
        });
        /* pagehide cannot be awaited, but starting the save still beats losing
           it - iOS fires this and nothing else when the tab goes away */
        window.addEventListener('pagehide', () => { flushAll(); });

        /* Logged in on notes.html in another tab or window, or the session ran out: what Doc may do on
           the cards changes (correct a taken name, Bearbeiten, Entsperren). The page used to see that only
           after a reload or a tab switch (Doc, 09.12.2026: "warum kann ich die Namen nicht ändern?") -
           now svp-auth.js says so and the cards are drawn again. */
        window.addEventListener('svp-auth-change', (e) => {
            const on = !!(e.detail && e.detail.loggedIn);
            setStatus(on ? 'Angemeldet — Namen lassen sich jetzt ändern.'
                : 'Nicht mehr angemeldet — oben rechts „Login“, dann lassen sich Namen wieder ändern.', !on);
            refresh();
        });

        /* A whole class signs up at the same minute, all sitting on the page.
           Without polling a slot taken elsewhere stays writable here until the
           tab is switched - so the field is only closed AFTER the overwrite was
           attempted. Every 20 s is enough for that, and it never runs while
           somebody is typing or a save is still pending. */
        window.setInterval(function () {
            if (document.hidden) return;
            if (editing) return;
            if (Object.keys(timers).length) return;
            if (saving) return;                   /* a write is still on its way */
            const act = document.activeElement;
            if (act && act.tagName === 'INPUT' && /^(name|note|date|pts)-/.test(act.id)) return;
            refresh();
        }, 20000);
    })();
})();
