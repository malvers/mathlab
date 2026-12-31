/**
 * Reference dramaturgy (German). Maintain narrative content only in this file.
 * Translations: intro-dramaturgy/intro_<lang>.js — sync after edits here.
 * Open intro: ?lang=en (also es, fr, it, pt, nl, tr). Standard DE / gespeicherte Sprache (cyber-lab-lang).
 * Swahili (intro_sw.js) is not offered since 20.12.2026: ?lang=sw plays the English intro (see intro.html).
 *
 * In dramaturgy text only: line «#notranslate» = following section (until next #)
 * is not translated / copied from this file for other languages (same as a # section break).
 *
 * Dynamic count: line «#numberlabs» (after optional «200pt» etc.) → LABS_DATA.length when intro loads js/labs-config.js.
 * «%numlanguages» in running text → number of supported intro languages (same as ?lang= codes).
 *
 * @locale de
 */
window.__INTRO_DRAMATURGIE_TXT = `

#notranslate
80pt
DOC ALVERS 
120pt
MATHE-
LABORE
16pt
von Dr. Michael R. Alvers

#
200pt
#numberlabs
60pt
Interaktive Mathematik
Labore
%purplepulsating and counting


#
120pt
%numlanguages Sprachen
20pt
%purplepulsating and counting
30pt
deutsch 🇩🇪
englisch 🇬🇧
spanisch 🇪🇸
französisch 🇫🇷
italienisch 🇮🇹
portugiesisch 🇵🇹
niederländisch 🇳🇱
türkisch 🇹🇷
ukrainisch 🇺🇦

#
// es werden alle screenshots gezeigt
%pause 500
%screenshots
%pause 500

# 
90pt
17 Programmiersprachen
60pt
%spacer
hypertext markup language
cascading styles sheets
apple script
java script
type script
python
kotlin
Latex
swift
JAVA
bash
JSON
GLSL
REST
SQL
C++
C

#notranslate 
60pt
Artificial Intelligence 
40pt
fully vibe coded

# 
200pt
%loc
60pt
Programmzeilen
%purplepulsating and counting

#
für Euch!
%picture resources/kids.jpeg
%sound resources/kids.wav
//%video https://coverr.co/videos/welcome-back-to-school-classrooms-first-lesson

#
100pt
das crazy!
180pt
%emoji 😎

#
120pt
docalvers.de
%button index Zur Übersicht

%stop

`.trim();
