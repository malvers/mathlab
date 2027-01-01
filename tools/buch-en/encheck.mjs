// encheck.mjs - check of an English edition in the browser: JS errors, KaTeX errors, raw $, empty widgets, overflow
// (1280 + 390), and German left over - in the visible text, in title/aria-label/placeholder, and on the canvases.
// With --poke every widget button is clicked once and every slider moved.
// usage: node tools/buch-en/encheck.mjs <book> [--poke] [file1.html …]   (no files: every page of the book)
// A Spanish edition (<book>-es, package ES0) is checked the same way; there a decimal comma on a canvas is right.
// The same for an Italian edition (<book>-it, package IT0), a French one (<book>-fr, package FR0) and a Swahili one
// (<book>-sw, package SW0, decimal point as in English: a decimal comma on a canvas is wrong there too), and a Portuguese,
// Dutch or Turkish one (<book>-pt, -nl, -tr, package arch3: decimal comma; ö and ü are Dutch and Turkish letters there).
// The button "Türkçe baskı" on every BGY 11 start page is not German.
// A Ukrainian one (<book>-uk, package UK0, 20.12.2026: decimal comma) also lists every line with a Latin word of five letters
// or more that is no allowed name ("Latin:") - German left over shows up there even without an umlaut.
// A Dari one (<book>-prs, package PRS0, 25.12.2026, right to left) the same, plus "Latin digits:" - text with a digit in a
// font that js/buch-prs.css does not give Persian digits (a system font) - and overflow to the left counts as well.
// A Chinese edition (<book>-zh, package ZH0, 20.12.2026): decimal point as in English, so a decimal comma on a canvas is wrong;
// it lists the "Latin:" lines as Ukrainian does (names and school names stay Latin there).
// needs the local server (python3 serve.py, http://localhost:8765; PORT=… to change)
import pw from '../../videopipeline/node_modules/playwright/index.js';
import fs from 'fs';
const PORT = process.env.PORT || 8765;
const args = process.argv.slice(2);
const book = args.shift();
const poke = args.includes('--poke');
const given = args.filter(a => !a.startsWith('--'));
const files = given.length ? given : fs.readdirSync(new URL('../../HTML/buch/' + book + '/', import.meta.url)).filter(f => f.endsWith('.html') && f !== 'druck.html').sort();
const browser = await pw.chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
const LANG = book.endsWith('-es') ? 'es' : book.endsWith('-it') ? 'it' : book.endsWith('-fr') ? 'fr' : book.endsWith('-sw') ? 'sw' :
  book.endsWith('-pt') ? 'pt' : book.endsWith('-nl') ? 'nl' : book.endsWith('-tr') ? 'tr' : book.endsWith('-uk') ? 'uk' : book.endsWith('-prs') ? 'prs' : book.endsWith('-ar') ? 'ar' : book.endsWith('-zh') ? 'zh' : 'en';
// Every language: the Saxon places of the training book (Prüfungstraining, 28.11.2026) - Görlitz, Königstein, Kriebstein,
// Bastei, Lilienstein - are names, not German words (in capitals too: the review headings are set in upper case)
// Spanish: the names of the other editions, names and titles quoted on purpose (Graßmann, mathe12-es 5.1), and Spanish words
// with ü (pingüino, bilingüe), are not German
const ALLOW_ES = /Doc Alvers Mathe-Labor|Graßmann|Die lineale Ausdehnungslehre(?:, ein neuer Zweig der Mathematik)?|Edición alemana|English edition|Türkçe baskı|Berufliches Gymnasium|Görlitz|GÖRLITZ|Königstein|KÖNIGSTEIN|Kriebstein|Bastei|Lilienstein|Gauß|Mathe-Labor|Doc Alvers|Möbius|Schütz|Müller|[a-záéíóúñ]*gü[eiéí][a-záéíóúñ]*|[A-ZÁÉÍÓÚÑ]*GÜ[EIÉÍ][A-ZÁÉÍÓÚÑ]*/g;
// Italian: the same names, the buttons of the other editions
const ALLOW_IT = /Doc Alvers Mathe-Labor|Graßmann|Die lineale Ausdehnungslehre(?:, ein neuer Zweig der Mathematik)?|Edizione tedesca|English edition|Edición española|Türkçe baskı|Berufliches Gymnasium|Görlitz|GÖRLITZ|Königstein|KÖNIGSTEIN|Kriebstein|Bastei|Lilienstein|Gauß|Mathe-Labor|Doc Alvers|Möbius|Schütz|Müller/g;
// French: the same names, the buttons of the other editions, the second school name of the FOS books
const ALLOW_FR = /Doc Alvers Mathe-Labor|Graßmann|Die lineale Ausdehnungslehre(?:, ein neuer Zweig der Mathematik)?|Édition allemande|English edition|Edición española|Edizione italiana|Türkçe baskı|Berufliches Gymnasium|Görlitz|GÖRLITZ|Königstein|KÖNIGSTEIN|Kriebstein|Bastei|Lilienstein|Fachoberschule|Gauß|Mathe-Labor|Doc Alvers|Möbius|Schütz|Müller/g;
// Swahili: the same names, the buttons of the other editions, the photographers and places with umlauts in the photo credits
const ALLOW_SW = /Doc Alvers Mathe-Labor|Graßmann|Die lineale Ausdehnungslehre(?:, ein neuer Zweig der Mathematik)?|Süßen|Mücke|Müngsten|Franz Xaver von Zach|Edition allemande|Toleo la Kijerumani|Deutsche Ausgabe|English edition|Edición española|Edizione italiana|Édition française|Türkçe baskı|Berufliches Gymnasium|Görlitz|GÖRLITZ|Königstein|KÖNIGSTEIN|Kriebstein|Bastei|Lilienstein|Gauß|Mathe-Labor|Doc Alvers|Möbius|Schütz|Müller/g;
// Portuguese, Dutch, Turkish (package arch3): the same names and photo credits, the buttons of the other editions
const ALLOW_PT = /Doc Alvers Mathe-Labor|Graßmann|Die lineale Ausdehnungslehre(?:, ein neuer Zweig der Mathematik)?|Süßen|Mücke|Müngsten|Franz Xaver von Zach|English edition|Edición española|Edizione italiana|Édition française|Toleo la Kiswahili|Edição portuguesa|Nederlandse editie|Türkçe baskı|Berufliches Gymnasium|Görlitz|GÖRLITZ|Königstein|KÖNIGSTEIN|Kriebstein|Bastei|Lilienstein|Gauß|Mathe-Labor|Doc Alvers|Möbius|Schütz|Müller/g;
// Ukrainian (package UK0) and Chinese (package ZH0): the same names, the buttons of the other editions
const ALLOW_UK = new RegExp(ALLOW_PT.source.replace('|Türkçe baskı|', '|Türkçe baskı|Deutsche Ausgabe|Українське видання|'), 'g');
// Dari (package PRS0): the same names, the buttons of the other editions
const ALLOW_PRS = new RegExp(ALLOW_UK.source.replace('|Українське видання|', '|Українське видання|Ukrainian edition|'), 'g');
// Arabic (package AR0): as Dari; Chinese (package ZH0): as Ukrainian (names and school names stay Latin)
const ALLOW = (LANG === 'prs' || LANG === 'ar') ? ALLOW_PRS : LANG === 'uk' || LANG === 'zh' ? ALLOW_UK : ['pt', 'nl', 'tr'].includes(LANG) ? ALLOW_PT : LANG === 'sw' ? ALLOW_SW : LANG === 'es' ? ALLOW_ES : LANG === 'it' ? ALLOW_IT : LANG === 'fr' ? ALLOW_FR : /Doc Alvers Mathe-Labor|Deutsche Ausgabe|Berufliches Gymnasium|Görlitz|GÖRLITZ|Königstein|KÖNIGSTEIN|Kriebstein|Bastei|Lilienstein|Gauß|Mathe-Labor|Doc Alvers|Würfel(?=\b)|Türkçe baskı|Möbius|Schütz|Müller/g;
const GERMAN_DE = /[äöüÄÖÜß]|\b(der|die|das|und|nicht|ist|mit|von|für|auf|eine?|einer|wird|sind|oder|zum|zur|bei|wie|auch|noch|nach|aus|Lösung|Aufgabe|Ergebnis|Zeile|Schritt|Funktion|Gerade|Seite|Zurück|Neue|keine|Anzahl|Summe|Wahrscheinlichkeit)\b/;
// French: word boundaries that know accented letters (\b alone finds "mit" in "extrémités" and "der" in "procéder")
// Swahili: "bei" is a Swahili word (bei ya tiketi, the price of the ticket)
// Portuguese, Dutch, Turkish (package arch3): "das" is Portuguese, "die", "wie", "noch" are Dutch, ö and ü are Dutch (coördinaat)
// and Turkish letters (bölüm); word boundaries that know accented letters, as for French ("biçim" is no German "im")
const GERMAN_NEW = () => {
  let src = GERMAN_DE.source;
  if (LANG === 'pt') src = src.replace('|das|', '|');
  if (LANG === 'nl') src = src.replace('|die|', '|').replace('|wie|', '|').replace('|noch|', '|');
  if (LANG === 'nl' || LANG === 'tr') src = src.replace('[äöüÄÖÜß]', '[äÄß]');
  return new RegExp(src.replace('\\b(', '(?<![\\p{L}\\p{N}_])(').replace(/\)\\b$/, ')(?![\\p{L}\\p{N}_])'), 'u');
};
const GERMAN = ['pt', 'nl', 'tr', 'uk', 'prs', 'ar'].includes(LANG) ? GERMAN_NEW() : LANG === 'sw' ? new RegExp(GERMAN_DE.source.replace('|bei|', '|')) : LANG === 'fr' ? new RegExp(GERMAN_DE.source.replace('\\b(', '(?<![\\p{L}\\p{N}_])(').replace(/\)\\b$/, ')(?![\\p{L}\\p{N}_])'), 'u') : GERMAN_DE;
for (const f of files) {
  for (const w of [1280, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, isMobile: w < 500, hasTouch: w < 500 });
    await ctx.addInitScript(() => {
      window.__cv = new Set();
      const C = CanvasRenderingContext2D.prototype, o = C.fillText;
      C.fillText = function (s, ...r) { try { window.__cv.add(String(s)); } catch (_) { } return o.call(this, s, ...r); };
    });
    const page = await ctx.newPage();
    const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/favicon|404|ERR_/.test(m.text())) errs.push(m.text()); });
    // a busy machine (several checks at once): WAIT=load TIMEOUT=240000 node tools/buch-en/encheck.mjs …
    await page.goto('http://localhost:' + PORT + '/buch/' + book + '/' + f, { waitUntil: process.env.WAIT || 'networkidle', timeout: +process.env.TIMEOUT || 30000 });
    await page.waitForTimeout(1200);
    if (poke && w === 1280) {
      await page.evaluate(async () => {
        const sleep = ms => new Promise(r => setTimeout(r, ms));
        for (const box of document.querySelectorAll('[data-widget]')) {
          const btns = [...box.querySelectorAll('button')].filter(b => !b.closest('.b-titel'));
          for (const b of btns) { try { b.click(); } catch (_) { } await sleep(15); }
          for (const r of box.querySelectorAll('input[type=range]')) { r.value = r.max; r.dispatchEvent(new Event('input', { bubbles: true })); await sleep(10); r.value = r.min; r.dispatchEvent(new Event('input', { bubbles: true })); }
        }
        // tasks and self-checks: open everything
        document.querySelectorAll('.b-reveal').forEach(x => x.classList.add('open'));
        await sleep(400);
      });
    }
    const r = await page.evaluate((src) => {
      const GERMAN = new RegExp(src.g, src.gf), ALLOW = new RegExp(src.a, 'g');
      const empty = [...document.querySelectorAll('[data-widget]')].filter(el => !el.children.length && !el.closest('.b-titel')).map(el => el.dataset.widget);
      const wide = [...document.querySelectorAll('.b-main *')].filter(el => { const b = el.getBoundingClientRect(); return (b.right > innerWidth + 1 || (src.rtl && b.left < -1)) && b.width > 0 && !el.closest('.katex-display, .b-table-wrap, .b-svgbox, .katex, .b-scroll'); }).slice(0, 3).map(el => el.tagName + '.' + el.className);
      // visible text without the MathML copies of KaTeX
      const clone = document.body.cloneNode(true);
      clone.querySelectorAll('.katex-mathml, script, style, .b-meld, .b-solita-panel').forEach(e => e.remove());
      const lines = clone.innerText.split(/\n+/).map(s => s.trim()).filter(Boolean);
      const de = [...new Set(lines.filter(l => GERMAN.test(l.replace(ALLOW, ''))))];
      const attrs = [...document.querySelectorAll('[title],[aria-label],[placeholder],[alt]')].flatMap(e => ['title', 'aria-label', 'placeholder', 'alt'].map(a => e.getAttribute(a)).filter(Boolean))
        .filter(v => GERMAN.test(v.replace(ALLOW, '')));
      const cv = [...window.__cv].filter(v => GERMAN.test(v) || (src.en && /\d,\d/.test(v)));
      // Ukrainian: a line with a Latin word of five letters or more outside the maths and the allowed names
      const lat = src.uk ? [...new Set(lines.filter(l => /(?<![\p{L}])[A-Za-zÄÖÜäöüß]{5,}(?![\p{L}])/u.test(l.replace(ALLOW, '').replace(/Solita|Claude|Anthropic|Wikimedia|Commons|YouTube|docalvers|Orbitron|Raleway|English|edition|Edición|española|Edizione|italiana|Édition|française|Edição|portuguesa|Nederlandse|editie|Türkçe|baskı|Oberschule|Gymnasium|Berufliches|Fachoberschule|Abitur|Hauptschulabschluss|Realschulabschluss|Lernbereich|Wahlbereich/g, ''))))] : [];
      // Dari: digits in a font without the Persian digits of js/buch-prs.css stay 0-9 on the page. The texts are grouped by
      // their font (family list, weight, style); one element of each group gets a probe "0123456789" after this evaluate,
      // and CDP says which face draws it (CSS.getPlatformFontsForNode) - the family name alone does not tell: a sheet
      // loaded later that redefines Raleway (js/solita-frage.css) brought Raleway's own digits back (prs-e, 26.12.2026).
      // Without a probe (an SVG element that is no text) the first family decides, as before.
      const FD = /^["']?(Lab Ziffern|Dari Ziffern|Arabic Ziffern|Raleway|Orbitron|Outfit|KaTeX_\w+)["']?$/;
      const ld = [], keys = new Map();
      if (src.rtl) {
        const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n; (n = tw.nextNode());) {
          const el = n.parentElement;
          if (!/\d/.test(n.data) || !el || el.closest('script, style, .katex-mathml, .b-meld, .b-solita-panel, pre, code') || !el.getClientRects().length) continue;
          const cs = getComputedStyle(el), first = cs.fontFamily.split(',')[0].trim();
          const key = [cs.fontFamily, cs.fontWeight, cs.fontStyle, cs.fontStretch].join('|');
          if (!keys.has(key)) {
            const host = !(el instanceof SVGElement) || /^(text|tspan|textPath)$/.test(el.localName);
            if (host) el.setAttribute('data-ld-key', keys.size);
            keys.set(key, { id: keys.size, fd: FD.test(first), host, lines: [] });
          }
          keys.get(key).lines.push(first + ': ' + n.data.trim().slice(0, 60));
        }
      }
      return { ld, ldk: [...keys.values()], lat, kerr: document.querySelectorAll('.katex-error').length, raw$: (document.querySelector('.b-main')?.innerText.match(/\$[^$\n]{1,40}\$/g) || []).slice(0, 2), empty, sw: document.documentElement.scrollWidth, wide, de, attrs: [...new Set(attrs)], cv };
    }, { g: GERMAN.source, gf: GERMAN.flags, a: ALLOW.source, en: LANG === 'en' || LANG === 'sw' || LANG === 'zh', uk: LANG === 'uk' || LANG === 'prs' || LANG === 'ar' || LANG === 'zh', rtl: LANG === 'prs' || LANG === 'ar' });
    // Dari: the probes (above) - which face draws 0-9 in each font group of the page
    if ((LANG === 'prs' || LANG === 'ar') && w === 1280 && r.ldk.length) {
      await page.evaluate(async () => {
        document.querySelectorAll('[data-ld-key]').forEach(el => {
          const p = el instanceof SVGElement ? document.createElementNS('http://www.w3.org/2000/svg', 'tspan') : document.createElement('span');
          p.textContent = '0123456789'; p.setAttribute('data-ld-probe', el.getAttribute('data-ld-key')); el.appendChild(p);
        });
        await document.fonts.ready; await new Promise(res => setTimeout(res, 300)); await document.fonts.ready;
      });
      const face = {};
      try {
        const cdp = await ctx.newCDPSession(page);
        await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
        const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
        const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-ld-probe]' });
        for (const nodeId of nodeIds) {
          const { attributes: a } = await cdp.send('DOM.getAttributes', { nodeId });
          const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
          if (fonts.length) face[a[a.indexOf('data-ld-probe') + 1]] = fonts.filter(x => !(LANG === 'ar' ? /vazirmatn ad/i : /vazirmatn/i).test(x.familyName)).map(x => x.familyName).join(', ');
        }
      } catch (e) { errs.push('CDP probe: ' + e.message); }
      for (const k of r.ldk) {
        const latin = k.id in face ? face[k.id] : (k.fd ? '' : '?');
        if (latin) k.lines.forEach(l => r.ld.push(latin === '?' ? l : l.replace(': ', ' [' + latin + ']: ')));
      }
      r.ld = [...new Set(r.ld)];
    }
    const bad = r.kerr || r.raw$.length || r.empty.length || r.sw > w + 1 || errs.length;
    console.log((bad ? 'XX ' : 'ok ') + f + ' @' + w, JSON.stringify({ kerr: r.kerr, raw$: r.raw$, empty: r.empty, sw: r.sw, wide: r.wide }), errs.slice(0, 3).join(' | ').slice(0, 300));
    if (w === 1280) {
      if (r.de.length) console.log('   DE text:\n     ' + r.de.slice(0, 60).map(s => s.slice(0, 170)).join('\n     '));
      if (r.attrs.length) console.log('   DE attr: ' + r.attrs.slice(0, 30).join(' | '));
      if (r.cv.length) console.log('   DE canvas: ' + r.cv.slice(0, 30).join(' | '));
      if (r.lat && r.lat.length) console.log('   Latin:\n     ' + r.lat.slice(0, 40).map(s => s.slice(0, 170)).join('\n     '));
      if (r.ld && r.ld.length) console.log('   Latin digits:\n     ' + r.ld.slice(0, 30).join('\n     '));
    }
    await ctx.close();
  }
}
await browser.close();
