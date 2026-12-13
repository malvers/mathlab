/* "The Nobel Prize in Matchmaking" as a book on the desk (06.12.2026).
   PRIVATE: names a private person - never commit, publish or upload.
   Book frame and behaviour follow the diary (forloop/HTML/tagebuch/index.html): StPageFlip pages, the closed book with its
   clasp, tab flow (turns over the cover in two steps), the night sky; the sky code is copied from there. New here: the
   text is flowed into pages in the browser (paginate), read-only, two languages (English and Deutsch) in one book.
   Content: data.js (built by geschichte/build_web.py from the printed book's texts). */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.NOBEL;
  const stage = $('#stage'), host = $('#flipHost');
  const PHONE = matchMedia('(max-width: 700px) and (orientation: portrait), (max-width: 480px)');
  const LANGS = ['en', 'de'];
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const UI = {
    en: { ch: 'Ch.', pro: 'Prologue', epi: 'Epilogue', open: 'Open the book', close: 'Close the book', credits: 'Credits', contents: 'Contents' },
    de: { ch: 'Kap.', pro: 'Prolog', epi: 'Epilog', open: 'Buch öffnen', close: 'Buch schließen', credits: 'Nachweise', contents: 'Inhalt' },
  };
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  let pf = null, mode = null, idx = 0, state = 'read', seq = [], target = null, chain = null, claspHold = false, keyQueue = 0;
  let pageEls = [], ribTimer = 0, backIdx = null, turned = false, turnAfter = false, turnT = 0;
  let built = null;      // { seq, first: {lang: {key: idx}}, tab info } of the current mode

  /* ------------------------------------------------------------------ pagination */
  const toEls = html => { const t = document.createElement('template'); t.innerHTML = html; return [...t.content.children]; };
  const isFig = el => el.matches('figure.fig');
  const WS = '[ \\t\\n\\r]';
  /* split a paragraph's HTML after the k-th word: [head, tail]; open tags are closed in the head and reopened in the tail */
  function splitHtml(html, k) {
    const toks = html.match(new RegExp('<[^>]+>|' + WS + '+|[^<\\s]+|\\u00a0', 'g')) || [];
    const wordTok = t => t[0] !== '<' && !new RegExp('^' + WS + '+$').test(t);
    let n = 0, cutAt = -1;
    for (let i = 0; i < toks.length; i++) if (wordTok(toks[i]) && ++n === k) { cutAt = i; break; }
    if (cutAt < 0) return null;
    const stack = [];
    const track = t => { if (t[0] !== '<') return; if (t[1] === '/') stack.pop(); else if (!/\/>$/.test(t)) stack.push(t); };
    toks.slice(0, cutAt + 1).forEach(track);
    const head = toks.slice(0, cutAt + 1).join('') + stack.slice().reverse().map(t => '</' + t.match(/^<(\w+)/)[1] + '>').join('');
    let rest = toks.slice(cutAt + 1);
    while (rest.length && new RegExp('^' + WS + '+$').test(rest[0])) rest.shift();
    return [head, stack.join('') + rest.join('')];
  }
  const wordCount = html => (html.replace(/<[^>]+>/g, ' ').match(/\S+/g) || []).length;

  /* a hidden page of the real layout (same classes, same cqw/cqh units), in which the content is measured */
  function makeMeasure(m) {
    const w = m === 'phone' ? 400 : 500, h = m === 'phone' ? 640 : 700;
    const wrap = document.createElement('div');
    wrap.className = 'nb-measure' + (m === 'phone' ? ' portrait' : '');
    wrap.style.cssText = 'position:fixed;left:-30000px;top:0;visibility:hidden;pointer-events:none;width:' + w + 'px;height:' + h + 'px;';
    wrap.innerHTML = '<div class="stage ' + (m === 'phone' ? 'portrait' : '') + '" style="min-height:0;padding:0;background:none;display:block"><div class="pg paper" style="position:relative;width:' + w + 'px;height:' + h + 'px">' +
      '<div class="in" style="' + (m === 'phone' ? '' : 'inset:6.5cqh 7.5cqw 4.6cqh 9cqw') + '"><div class="nb-body"></div><div class="ft r"><span class="pn">00</span><span>x</span></div></div></div></div>';
    document.body.appendChild(wrap);
    const body = $('.nb-body', wrap);
    return { wrap, body, slack: h * 0.012 };
  }

  /* flow elements into pages (arrays of outerHTML); a figure that does not fit waits for the next page while text goes on */
  function flow(els, ms) {
    const { body, slack } = ms;
    const pages = [];
    let cur = [], pending = [];
    const fits = () => body.scrollHeight - slack <= body.clientHeight;
    const put = el => { body.appendChild(el); cur.push(el); };
    const unput = el => { body.removeChild(el); cur.pop(); };
    const newPage = () => {
      if (cur.length) pages.push(cur.map(e => e.outerHTML).join(''));
      body.innerHTML = ''; cur = [];
      const wait = pending; pending = [];
      wait.forEach(f => put(f));
    };
    const add = el => {
      el = el.cloneNode(true);
      put(el);
      if (fits()) return;
      unput(el);
      if (isFig(el)) {
        // a picture that is a little too big for the room left on the page is shrunk (to 66 % at most) before it waits
        if (cur.length && el.classList.contains('figure')) {
          const base = parseFloat(el.style.getPropertyValue('--hf') || '1');
          for (const f of [0.88, 0.76, 0.66, 0.56].filter(x => x < base)) {
            el.style.setProperty('--hf', f);
            put(el);
            if (fits()) return;
            unput(el);
          }
          if (base === 1) el.style.removeProperty('--hf'); else el.style.setProperty('--hf', base);
        }
        if (!cur.length) { put(el); return; }       // empty page: it has to go here
        pending.push(el); return;
      }
      if (el.tagName === 'P' && !el.classList.contains('src-note') || el.classList.contains('cr')) {
        const html = el.innerHTML, total = wordCount(html);
        let lo = 0, hi = total - 1;                    // largest head (in words) that fits
        const probe = k => { const parts = splitHtml(html, k); const p = el.cloneNode(false); p.innerHTML = parts[0]; put(p); const ok = fits(); unput(p); return ok; };
        const headMin = 14, tailMin = 8;
        if (cur.length && hi >= headMin + tailMin) {
          lo = 0;
          let a = headMin, b = total - tailMin, best = 0;
          while (a <= b) { const mid = (a + b) >> 1; if (probe(mid)) { best = mid; a = mid + 1; } else b = mid - 1; }
          if (best >= headMin) {
            const parts = splitHtml(html, best);
            const p1 = el.cloneNode(false); p1.innerHTML = parts[0]; p1.classList.add('cut'); put(p1);
            newPage();
            const p2 = el.cloneNode(false); p2.classList.remove('first'); p2.classList.add('cont'); p2.innerHTML = parts[1];
            add(p2);
            return;
          }
        }
      }
      if (cur.length) { newPage(); add(el); return; }
      put(el);                                         // alone on an empty page and still too big: let it be
    };
    els.forEach(el => {
      if (el.matches('header.ch-head')) { if (pending.length) { newPage(); } newPage(); }
      add(el);
    });
    if (pending.length) newPage();
    if (cur.length) {
      const last = cur[cur.length - 1], lh = parseFloat(getComputedStyle(body).lineHeight) || 20;
      pages.lastLines = (last.getBoundingClientRect().bottom - body.getBoundingClientRect().top) / lh;
    }
    newPage();
    return pages;
  }
  /* a chapter whose last page would carry only a few lines is flowed again with its pictures a little smaller (steps of --hf),
     so that it ends a page earlier; the chapter keeps the widest pictures that give it the shortest ending */
  const ORPHAN_LINES = 4.6;
  function flowChapters(els, ms, orphans) {
    const groups = [];
    els.forEach(el => { if (el.matches('header.ch-head') || !groups.length) groups.push([]); groups[groups.length - 1].push(el); });
    const out = [];
    groups.forEach(g => {
      let best = null, found = false;
      for (const base of [1, 0.88, 0.76, 0.66, 0.56]) {
        const cp = g.map(e => { const c = e.cloneNode(true); if (c.matches('figure.figure') && base < 1) c.style.setProperty('--hf', base); return c; });
        const pages = flow(cp, ms);
        const ok = pages.length < 2 || pages.lastLines > ORPHAN_LINES;
        if (!best || pages.length < best.length) best = pages;
        if (ok) { best = pages; if (base < 1) orphans.push(g[0].dataset.ch); found = true; break; }
      }
      if (!found) (orphans.left = orphans.left || []).push(g[0].dataset.ch);
      out.push(...best);
    });
    return out;
  }

  function tocRows(lang) {
    // contents rows as links (the library leaves <a> alone); folio numbers are filled in later
    const els = toEls('<ol>' + D[lang].toc.replace(/class="pg"/g, 'class="folio"') + '</ol>');
    return [...els[0].children].map(li => {
      const a = document.createElement('a');
      a.className = 'nb-toc-row' + (li.classList.contains('pro-entry') ? ' pro' : '');
      a.href = '#'; a.dataset.ch = li.dataset.ch === 'epilogue' ? 'epi' : li.dataset.ch;
      a.innerHTML = li.innerHTML;
      return a;
    }).concat([lang === 'en' && D.laud ? (() => {
      const a = document.createElement('a');
      a.className = 'nb-toc-row'; a.href = '#'; a.dataset.ch = 'laud';
      a.innerHTML = '<span class="n"></span><span class="t">' + esc(D.laud.title) + ' <i>(read aloud)</i></span><span class="folio"></span>';
      return a;
    })() : null, (() => {          // the image credits have no tab: a last row of the contents (and the key C)
      const a = document.createElement('a');
      a.className = 'nb-toc-row pro'; a.href = '#'; a.dataset.ch = 'cred';
      a.innerHTML = '<span class="n"></span><span class="t">' + esc(D[lang].credits) + '</span><span class="folio"></span>';
      return a;
    })(), (() => {               // and the settings spread (Doc, 06.12.2026: "Dann fehlt im Inhaltsverzeichnis noch die Seite für Einstellungen, oder?")
      const a = document.createElement('a');
      a.className = 'nb-toc-row pro'; a.href = '#'; a.dataset.ch = 'set';
      a.innerHTML = '<span class="n"></span><span class="t">' + (lang === 'de' ? 'Einstellungen' : 'Settings') + '</span><span class="folio"></span>';
      return a;
    })()].filter(Boolean));
  }

  /* the whole book for one screen mode: a list of page specs */
  function plan(m) {
    const ms = makeMeasure(m);
    const desk = m === 'desk';
    const out = [], first = {}, meta = {};
    const orphanLog = [];
    const push = spec => { out.push(spec); return out.length - 1; };
    const blank = () => push({ kind: 'blank' });
    push({ kind: 'cover' }); push({ kind: 'endpaper' });
    // front matter exactly as in the printed whole (nobel-gesamt-64): p1 plate (right), p2|p3 diploma, p4 section page | p5 English title
    push({ kind: 'plate' });
    first.x = { dip: out.length };
    push({ kind: 'dip', ch: 'dip', side: 'left', html: D.dip.left });
    push({ kind: 'dip', ch: 'dip', side: 'right', html: D.dip.right + (D.laud ? '<a class="dip-laud" href="#" data-laud>\u25B6 Laudation</a>' : '') });
    first.x.sec = push({ kind: 'sec', ch: 'sec' });
    LANGS.forEach(lang => {
      const d = D[lang];
      first[lang] = {};
      if (desk && out.length % 2) blank();           // the title is a right-hand page
      const t0 = out.length;
      first[lang].title = push({ kind: 'title', lang });

      // contents (rows get their folios when the chapters are placed)
      const toc = flow([toEls('<header class="ch-head"><div class="num">&#160;</div><h2>' + esc(d.contents) + '</h2><div class="rule"></div></header>')[0], ...tocRows(lang)], ms);
      first[lang].toc = out.length;
      toc.forEach(h => push({ kind: 'text', lang, html: h, ch: 'toc' }));
      // chapters: prologue, I-XII
      const els = toEls(d.flow);
      const pages = flowChapters(els, ms, orphanLog);
      const chOf = h => { const m1 = h.match(/<header class="ch-head" data-ch="(\d+)"/); return m1 ? m1[1] : null; };
      let curCh = '0';
      pages.forEach(h => {
        const c = chOf(h);
        if (c !== null) { curCh = c; if (first[lang][c] === undefined) first[lang][c] = out.length; }
        else { const m2 = h.match(/data-ch="(\d+)"/); if (m2) curCh = m2[1]; }
        push({ kind: 'text', lang, html: h, ch: curCh });
      });
      // frontispiece (left) facing the facts page (right)
      if (desk && out.length % 2 === 0) push({ kind: 'fill', fill: lang === 'en' ? 'landscape' : 'quote', lang, ch: 'fill' });
      push({ kind: 'front', lang, ch: 'epi' });
      const epiPages = flow(toEls(d.epi), ms);
      first[lang].epi = out.length;
      epiPages.forEach(h => push({ kind: 'text', lang, html: h, ch: 'epi' }));
      // the Laudation (English part only): the presentation speech, read aloud with karaoke (see "laudation" below)
      if (lang === 'en' && D.laud) {
        first.en.laud = out.length;
        flow(toEls(D.laud.html), ms).forEach(h => push({ kind: 'text', lang, html: h, ch: 'laud' }));
      }
      // image credits: each entry knows its page
      const credEls = toEls(d.cred);
      const items = [];
      credEls.forEach(el => { if (el.classList.contains('cr-list')) items.push(...el.children); else items.push(el); });
      first[lang].cred = out.length;
      const where = {};
      out.forEach((p, i) => { if (p.html && p.lang === lang) (p.html.match(/data-file="[^"]+"/g) || []).forEach(a => { const f = a.slice(11, -1); if (!(f in where)) where[f] = i - 1; }); });
      out.forEach((p, i) => { if (p.kind === 'front' && p.lang === lang) where[(d.front.match(/data-file="([^"]+)"/) || [])[1]] = i - 1; });
      items.forEach(el => { if (el.classList.contains('cr')) { const s = $('.pg', el); if (s) { s.className = 'folio'; s.textContent = where[el.dataset.file] ? d.pageWord + ' ' + where[el.dataset.file] : ''; } } });
      flow(items, ms).forEach(h => push({ kind: 'text', lang, html: h, ch: 'cred' }));
      meta[lang] = { t0, end: out.length - 1 };
    });
    // settings and controls: one spread after the last credits (the gear on the contents page, the tab and the key E lead here)
    if (desk && out.length % 2 === 0) push({ kind: 'fill', fill: 'seal', ch: 'fill' });
    first.x.set = out.length;
    push({ kind: 'set1', ch: 'set' }); push({ kind: 'set2', ch: 'set' });
    // the book's end: [blank] endpaper2 back (the library wants an even number of leaves with the cover alone on each end)
    if (desk) { if (out.length % 2) push({ kind: 'fill', fill: 'medal', ch: 'fill' }); push({ kind: 'endpaper2' }); }
    push({ kind: 'back' });
    ms.wrap.remove();
    // folios (numbering starts at each language's title) and the contents' page numbers
    out.forEach((p, i) => { const l = p.lang; if (l && p.kind !== 'blank') { p.folio = i - 1; } if (p.ch === 'set') p.folio = i - 1; });
    // every page's place in the book's one count (p1 = the first right page after the endpaper), printed folio or not - so
    // "1 Enter" reaches the engraving, "2 Enter" the diploma (Doc, 06.12.2026: "Ich drücke 1, Enter. This page is not available.")
    out.forEach((p, i) => { if (i >= 2 && p.kind !== 'endpaper2' && p.kind !== 'back') p.num = i - 1; });
    LANGS.forEach(lang => {
      out.forEach(p => {
        if (p.lang === lang && p.ch === 'toc') {
          const t = document.createElement('div'); t.innerHTML = p.html;
          $$('.nb-toc-row', t).forEach(a => { const f = first[lang][a.dataset.ch] ?? first.x[a.dataset.ch]; $('.folio', a).textContent = f === undefined ? '' : String(f - 1); });
          p.html = t.innerHTML;
        }
      });
    });
    out.forEach(p => {
      if (p.kind !== 'sec') return;
      const orn = '<div class="sec-orn"><div class="r"></div><svg viewBox="0 0 150 150" aria-hidden="true"><use href="#sealp" fill="currentColor"/></svg><div class="r"></div></div>';
      p.html = '<div class="sec"><a class="sec-link" href="#" data-lang="en"><span class="t-title">English</span><span class="sec-pg">page ' + (first.en.title - 1) + '</span></a>' + orn +
        '<a class="sec-link" href="#" data-lang="de"><span class="t-title">German</span><span class="sec-pg">Seite ' + (first.de.title - 1) + '</span></a></div>';
    });
    return { seq: out, first, meta, orphans: orphanLog };
  }

  /* ------------------------------------------------------------------ the pages' DOM */
  const FRONT_TITLE_ORN = '<svg viewBox="0 0 200 20" aria-hidden="true"><path d="M5 10 H80 M120 10 H195" stroke="#b07a14" stroke-width="1.2"/><path d="M100 3 L107 10 L100 17 L93 10 Z" fill="none" stroke="#b07a14" stroke-width="1.2"/><circle cx="86" cy="10" r="1.6" fill="#b07a14"/><circle cx="114" cy="10" r="1.6" fill="#b07a14"/></svg>';
  const shortTitle = t => t.replace(/<[^>]+>/g, '').replace(/^(Prologue|Prolog|Epilogue|Epilog):\s*/, '').replace(/^“?([^:?!”]{6,}).*$/, '$1');
  function leaf(spec, i) {
    const d = document.createElement('div');
    d.className = 'leaf p-' + spec.kind;
    if (['cover', 'endpaper', 'endpaper2', 'back'].includes(spec.kind)) d.dataset.density = 'hard';
    const right = mode === 'phone' ? true : i % 2 === 0;
    const tpl = k => document.getElementById('tpl-' + k).content.cloneNode(true);
    if (spec.kind === 'cover') d.appendChild(tpl('cover'));
    else if (spec.kind === 'endpaper') d.appendChild(tpl('endpaper'));
    else if (spec.kind === 'endpaper2') d.appendChild(tpl('endpaper2'));
    else if (spec.kind === 'back') d.appendChild(tpl('back'));
    else {
      const lang = spec.lang || 'en', dd = D[lang];
      const pg = document.createElement('div'); pg.className = 'pg paper'; pg.lang = dd.lang.slice(0, 2);
      let inner = '';
      const ft = (num, label) => '<div class="ft' + (right ? ' r' : '') + '"><a class="pn" href="#" data-turn="' + (right ? 1 : -1) + '">' + (num || '') + '</a><span>' + esc(label) + '</span></div>';
      if (spec.kind === 'blank') inner = '<div class="in"><div class="nb-body"></div></div>';
      else if (spec.kind === 'fill') inner = fillHtml(spec.fill, lang);
      else if (spec.kind === 'plate') inner = '<div class="dp dp-plate"><div class="plate">' + D.plate + '</div></div>';
      else if (spec.kind === 'sec') inner = '<div class="dp dp-sec">' + spec.html + '</div>';
      else if (spec.kind === 'dip') inner = '<div class="dp dp-' + spec.side + '">' + spec.html + '</div>';
      else if (spec.kind === 'set1') inner = setHtml(1, right, spec.folio);
      else if (spec.kind === 'set2') inner = setHtml(2, right, spec.folio);
      else if (spec.kind === 'title') {
        inner = '<div class="tp"><div class="t1">' + esc(dd.title) + '</div><div class="t2">' + esc(dd.subtitle.toUpperCase()) + '</div>' + FRONT_TITLE_ORN +
          '<figure class="tp-img"><img src="img/' + dd.titleImage + '" alt="Alfred Nobel"></figure>' + FRONT_TITLE_ORN.replace('<svg ', '<svg class="tp-end" ') +
          '<div class="t-foot">' + esc(dd.foot) + '</div></div>';
      } else if (spec.kind === 'front') {
        inner = '<div class="in"><div class="nb-body nb-front">' + dd.front + '</div>' + ft(spec.folio, dd.title) + '</div>';
      } else {
        let label = dd.title;
        if (right) { const m1 = spec.html.match(/<h2>(.*?)<\/h2>/); label = spec.ch === 'cred' ? dd.credits : spec.ch === 'toc' ? dd.contents : spec.ch === 'epi' ? UI[lang].epi : spec.ch === 'laud' ? D.laud.title : shortTitle(chTitle(lang, spec.ch) || (m1 ? m1[1] : dd.title)); }
        const gear = spec.ch === 'toc' ? '<button class="toc-gear" data-gear aria-label="Settings" title="Settings"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#gear-shape"/></svg></button>' : '';
        inner = '<div class="in">' + gear + '<div class="nb-body">' + spec.html + '</div>' + ft(spec.folio, label) + '</div>';
      }
      pg.innerHTML = inner;
      d.appendChild(pg);
    }
    return d;
  }
  const chTitle = (lang, ch) => { const li = toEls('<ol>' + D[lang].toc + '</ol>')[0].querySelector('li[data-ch="' + (ch === 'epi' ? 'epilogue' : ch) + '"] .t'); return li ? li.textContent : ''; };

  /* ------------------------------------------------------------------ filler pages (no empty pages: Doc, 06.12.2026)
     landscape = the print's Swedish line engraving, quote = Nobel's own words from the book's chapter on his will, seal = the VSB seal,
     medal = the medal of the Nobel Prize in Matchmaking (the figure that closes the prologue). Nothing here is new text. */
  function fillHtml(kind, lang) {
    if (kind === 'landscape') return '<div class="dp dp-plate"><div class="plate">' + D.plate2 + '</div></div>';
    if (kind === 'quote') {
      const qs = toEls(D[lang].flow).filter(e => e.tagName === 'BLOCKQUOTE' && e.dataset.ch === '3');
      const q = qs[1] || qs[0];
      const text = q ? $('p:not(.attrib)', q).innerHTML : '', by = q && $('.attrib', q) ? $('.attrib', q).innerHTML : '';
      return '<div class="dp dp-quote"><div class="q-mark">' + (lang === 'de' ? '\u201E' : '\u201C') + '</div><p class="q-text">' + text.replace(/^\u201c|\u201e/, '').replace(/[\u201d\u201c]$/, '') + '</p>' +
        '<div class="sec-orn"><div class="r"></div><svg viewBox="0 0 150 150" aria-hidden="true"><use href="#sealp" fill="currentColor"/></svg><div class="r"></div></div>' +
        '<p class="q-by">' + by + '</p></div>';
    }
    if (kind === 'seal') return '<div class="dp dp-seal"><div class="sec-orn"><div class="r"></div><svg viewBox="0 0 150 150" aria-hidden="true"><use href="#sealp" fill="currentColor"/></svg><div class="r"></div></div></div>';
    const med = toEls(D.en.flow).find(e => e.matches('figure.fig.medal'));
    return '<div class="dp dp-medal"><div class="medal-wrap">' + (med ? med.outerHTML : '') + '</div></div>';
  }

  /* ------------------------------------------------------------------ settings and controls (the diary's two pages, read-only edition) */
  const T = (en, de) => '<bdi data-en="' + en + '" data-de="' + de + '">' + en + '</bdi>';
  const kb = (...k) => k.map(x => '<kbd>' + x + '</kbd>').join('');
  const krow = (keys, en, de) => '<div><dt>' + keys + '</dt><dd>' + T(en, de) + '</dd></div>';
  const GEARBACK = '<button class="toc-gear on" data-gear-back aria-label="Contents" title="Contents"><svg viewBox="0 0 100 100" aria-hidden="true"><use href="#gear-shape"/></svg></button>';
  function setHtml(n, right, folio) {
    const ft = (en, de) => '<div class="ft' + (right ? ' r' : '') + '"><a class="pn" href="#" data-turn="' + (right ? 1 : -1) + '">' + (folio || '') + '</a>' + T(en, de) + '</div>';
    if (n === 1) {
      return '<div class="in toc setp"><h4 class="ih">' + T('Settings', 'Einstellungen') + '</h4>' +
        '<div class="lbl">' + T('Appearance', 'Aussehen') + '</div>' +
        '<div class="seg" data-set="scheme"><button data-v="klassisch">' + T('Classic', 'Klassisch') + '</button><button data-v="modern">Modern</button><button data-v="nacht">' + T('Night', 'Nacht') + '</button></div>' +
        '<div class="lbl">' + T('Page edge', 'Schnitt') + '</div>' +
        '<div class="seg" data-set="schnitt"><button data-v="gold">Gold</button><button data-v="papier">' + T('Paper', 'Papier') + '</button></div>' +
        '<div class="lbl">' + T('Text font', 'Schrift des Textes') + '</div>' +
        '<div class="seg" data-set="font"><button data-v="times">Times<span class="sample" style="font-family: \'Times New Roman\', Times, serif; font-size: calc(var(--u) * 3.8);">Alfred Nobel …</span></button>' +
        '<button data-v="arial">Arial<span class="sample" style="font-family: Arial, sans-serif; font-size: calc(var(--u) * 3.4);">Alfred Nobel …</span></button>' +
        '<button data-v="garamond">Garamond<span class="sample" style="font-family: \'EB Garamond\', Georgia, serif; font-size: calc(var(--u) * 3.8);">Alfred Nobel …</span></button></div>' +
        '<p class="set-note">' + T('The settings are kept in this browser only. Nothing is uploaded.', 'Die Einstellungen merkt sich nur dieser Browser. Nichts wird hochgeladen.') + '</p>' +
        ft('Settings', 'Einstellungen') + '</div>';
    }
    return '<div class="in toc setp">' + GEARBACK + '<h4 class="ih">' + T('Controls', 'Bedienung') + '</h4>' +
      '<div class="k-desk"><div class="lbl">' + T('Keyboard', 'Tastatur') + ' <span>' + T('– press a key again to go back', '– noch einmal gedrückt: zurück') + '</span></div><dl class="keys">' +
      krow(kb('←') + kb('→'), 'turn the page', 'umblättern') +
      krow(kb('⇧') + kb('← →'), 'next / previous chapter (Ctrl too)', 'nächstes / voriges Kapitel (auch Ctrl)') +
      krow(kb('⌥') + kb('← →'), 'title page / epilogue (Win: Alt)', 'Titelseite / Epilog (Win: Alt)') +
      krow(kb('C'), 'image credits', 'Bildnachweis') +
      krow(kb('D'), 'turn the closed book to the side (gilt edge)', 'Buch zur Seite drehen (Goldschnitt)') +
      krow(kb('E'), 'settings', 'Einstellungen') +
      krow(kb('Esc'), 'turn back / back to the page before', 'zurückdrehen / zurück zur Seite davor') +
      krow(kb('F'), 'full screen', 'Vollbild') +
      krow(kb('H'), 'start: title page', 'Anfang: Titelseite') +
      krow(kb('I'), 'contents – again: contents of the other language', 'Inhalt – noch einmal: Inhalt der anderen Sprache') +
      krow(kb('L'), 'other language, same chapter', 'andere Sprache, gleiches Kapitel') +
      krow(kb('P'), 'prologue', 'Prolog') +
      krow(kb('R'), 'back cover', 'Rückseite') +
      krow(kb('S'), 'close the book', 'Buch schließen') +
      krow(kb('U'), 'diploma', 'Urkunde') +
      krow(kb('V'), 'read the Laudation aloud (English part; again: pause)', 'Laudatio vorlesen (englischer Teil; noch einmal: Pause)') +
      krow(kb('1') + kb('2') + kb('Enter'), 'open page 12', 'Seite 12 aufschlagen') +
      '</dl></div>' +
      '<div class="lbl">' + T('Mouse and finger', 'Maus und Finger') + '</div><dl class="keys">' +
      '<div><dt>' + T('Arrows at the page number', 'Pfeile an der Seitenzahl') + '</dt><dd>' + T('one page forward or back', 'eine Seite vor oder zurück') + '</dd></div>' +
      '<div><dt>' + T('Drag a corner', 'Ecke ziehen') + '</dt><dd>' + T('turn the page like in a book', 'umblättern wie im Buch') + '</dd></div>' +
      '<div class="k-phone"><dt>' + T('Swipe', 'Wischen') + '</dt><dd>' + T('turn the page', 'umblättern') + '</dd></div>' +
      '<div class="k-desk"><dt>' + T('Clasp on the right', 'Lasche rechts am Einband') + '</dt><dd>' + T('open the book; open beside the book: close it', 'Buch öffnen; offen neben dem Buch: schließen') + '</dd></div>' +
      '<div><dt>' + T('Tabs on top', 'Reiter oben') + '</dt><dd>' + T('chapters on the right; contents, settings, diploma and the language being read on the left (click: the same place in the other language)', 'rechts die Kapitel; links Inhalt, Einstellungen, Urkunde und die gelesene Sprache (Klick: dieselbe Stelle in der anderen Sprache)') + '</dd></div>' +
      '<div><dt>' + T('Gear in the contents', 'Zahnrad im Inhalt') + '</dt><dd>' + T('these settings', 'diese Einstellungen') + '</dd></div></dl>' +
      ft('Controls', 'Bedienung') + '</div>';
  }
  /* settings: kept in this browser (own keys nobelbuch-*), applied as stage classes; the text font re-flows the book */
  const SET = { scheme: 'nacht', schnitt: 'gold', font: 'times' };
  Object.keys(SET).forEach(k => { try { const v = localStorage.getItem('nobelbuch-' + k); if (v) SET[k] = v; } catch (e) { } });
  function applySettings() {
    stage.classList.toggle('sch-modern', SET.scheme === 'modern');
    stage.classList.toggle('sch-nacht', SET.scheme === 'nacht');
    stage.classList.toggle('cut-paper', SET.schnitt === 'papier');
    $$('.seg').forEach(s => $$('button', s).forEach(b => b.classList.toggle('on', SET[s.dataset.set] === b.dataset.v)));
    if (SET.scheme === 'nacht') skyRun(); else skyCtx.clearRect(0, 0, sky.width, sky.height);
  }
  let uiLang = 'en';
  function setUiLang(l) {
    uiLang = l;
    $$('[data-en]').forEach(e => { e.textContent = e.dataset[l]; });
  }

  /* ------------------------------------------------------------------ position, tabs, navigation */
  const last = () => seq.length - 1;
  const stepFrom = (i, back) => mode === 'phone' ? (back ? Math.max(0, i - 1) : Math.min(last(), i + 1))
    : back ? Math.max(0, i - (i <= 1 ? 1 : 2)) : Math.min(last(), i + (i === 0 ? 1 : 2));
  const stepTarget = back => stepFrom(idx, back);
  /* what a page is: language, chapter key (toc / cred / epi / 0-12 / title) */
  function whereIs(i) {
    const p = seq[i] || {};
    if (!p.lang) return { lang: null, ch: p.ch || null };
    if (p.kind === 'title') return { lang: p.lang, ch: 'title' };
    return { lang: p.lang, ch: p.ch };
  }
  function visibleKeys(at) {
    const ks = [whereIs(at)];
    if (mode === 'desk' && at > 0) ks.push(whereIs(at % 2 ? at + 1 : at - 1));
    return ks;
  }
  const chapterKeys = lang => ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', 'epi'].concat(lang === 'en' && D.laud ? ['laud'] : []);
  function renderReg(lang, ch) {
    const keys = chapterKeys(lang);
    const cur = keys.indexOf(ch);
    const start = Math.max(0, Math.min(keys.length - 5, (cur < 0 ? 2 : cur) - 2));
    const u = UI[lang];
    $('#regIn').innerHTML = keys.slice(start, start + 5).map(k => {
      const long = k === '0' || k === 'epi' || k === 'laud';
      const top = k === '0' ? u.pro : k === 'epi' ? u.epi : k === 'laud' ? 'Laudation' : ROMAN[+k];
      const sub = u.ch;
      return '<button class="has' + (long ? ' long' : '') + (k === ch ? ' sel' : '') + '" data-ch="' + k + '" aria-label="' + esc(chTitle(lang, k)) + '">' + top + (long ? '' : '<span>' + esc(sub) + '</span>') + '</button>';
    }).join('');
  }
  let regLang = 'en';
  function markTabs(to) {
    const moving = target !== null && (state === 'flipping' || state === 'user_fold');
    const at = to !== undefined ? to : moving ? (chain !== null ? chain : target) : idx;
    const ks = visibleKeys(at);
    const has = f => ks.some(f);
    const sec = ks.find(k => k.lang) || { lang: regLang, ch: null };
    const l = sec.lang || regLang;
    if (sec.lang) regLang = sec.lang;
    $$('#regToc button').forEach(b => {
      const t = b.dataset.tab;
      if (t === 'lang') { b.classList.toggle('sel', has(k => !!k.lang)); return; }
      b.classList.toggle('sel', t === 'toc' ? has(k => k.ch === 'toc') : t === 'cred' ? has(k => k.ch === 'cred') : t === 'set' ? has(k => k.ch === 'set') : t === 'dip' ? has(k => k.ch === 'dip') : has(k => k.lang === t && k.ch !== 'toc' && k.ch !== 'cred'));
    });
    const chk = ks.slice().reverse().find(k => k.lang && /^(\d+|epi|laud)$/.test(k.ch));
    renderReg(l, chk ? chk.ch : null);
    $('#reg').classList.toggle('away', !!$('#regToc button.sel'));
    $('#tabToc').textContent = UI[l].contents;
    $('#tabSet').textContent = l === 'de' ? 'Einstellungen' : 'Settings'; $('#tabDip').textContent = l === 'de' ? 'Urkunde' : 'Diploma';
    // the tab names the language being read (gold while a page of it is open); a click goes to the same place in the other language
    $('#tabLang').textContent = l === 'de' ? 'Deutsch' : 'English';
    $('#tabLang').parentNode.setAttribute('aria-label', l === 'de' ? 'Deutsch – zur englischen Fassung wechseln' : 'English – switch to the German edition');
    if (l !== uiLang) setUiLang(l);
  }
  function updateStage() {
    markTabs();
    if (turned && (mode !== 'desk' || idx !== 0 || state !== 'read')) setTurn(false);
    if (turnAfter && state === 'read' && chain === null) {
      turnAfter = false;
      if (mode === 'desk' && idx === 0) setTimeout(() => { if (mode === 'desk' && idx === 0 && state === 'read') setTurn(true); }, 250);
    }
    const moving = target !== null && (state === 'flipping' || state === 'user_fold');
    stage.classList.toggle('closed-front', mode === 'desk' && (idx === 0 || (moving && target === 0)));
    stage.classList.toggle('closed-back', mode === 'desk' && (idx >= last() || (moving && target >= last())));
    stage.classList.toggle('cover-shown', mode === 'phone' && (idx === 0 || idx >= last()));
    stage.classList.toggle('clasp-off', idx >= last() || (moving && target >= last()));
    stage.classList.toggle('flipping', state !== 'read');
    const coverMoving = moving && idx === 0;
    $('#clasp').classList.toggle('open', idx !== 0 || coverMoving || claspHold);
    $('#claspBtn').setAttribute('aria-label', idx === 0 ? UI[regLang].open : UI[regLang].close);
    const frac = idx / Math.max(1, last());
    const bw = $('#bookwrap');
    bw.style.setProperty('--el', (0.2 + 0.8 * frac).toFixed(2) + 'cqw');
    bw.style.setProperty('--er', (0.2 + 0.8 * (1 - frac)).toFixed(2) + 'cqw');
    /* the ribbon lies under the cover on the closed front (only its tail hangs out), inside on the closed back; a turning board
       switches it half way through the turn - as in the diary */
    const ribbon = (under, hidden) => { stage.classList.toggle('rib-under', under); stage.classList.toggle('rib-hidden', hidden); };
    if (state === 'read') { clearTimeout(ribTimer); ribTimer = 0; ribbon(idx === 0 || (mode === 'phone' && idx >= last()), mode === 'desk' && idx >= last()); }
    else if (state === 'flipping' && !ribTimer && target !== null) {
      const closeF = target === 0, openF = idx === 0, closeB = mode === 'desk' && target >= last(), openB = mode === 'desk' && idx >= last();
      if (closeF || openF || closeB || openB) ribTimer = setTimeout(() => ribbon(closeF, closeB), (mode === 'desk' ? 950 : 850) * 0.5);
    }
    if (typeof playing !== 'undefined' && playing && state === 'read' && chain === null && !(arriving > Date.now()) && !onLaud()) pauseLaud();
    if (typeof playing !== 'undefined' && playing && onLaud()) arriving = 0;
    if (state === 'read' && chain === null) keepPage();
  }
  function keepPage() {
    try {
      const w = whereIs(idx);
      const at = idx <= 1 ? 'cover' : w.lang ? w.lang + ':' + (w.ch === 'title' ? 'title' : w.ch) : w.ch ? 'x:' + w.ch : '';
      sessionStorage.setItem('nobel-buch-at', at);
      if (idx > 1) sessionStorage.setItem('nobel-buch-last', at);      // the bookmark: where the ribbon's tail opens the book
    } catch (e) { }
  }
  /* D: the closed book turned to the side so that its gilt edge shows (CSS .turn3d / .turning / .turned, copied from the diary).
     Into 3D first, flat as before, then the turn; on the way back the 3D goes once the book is flat again. */
  function setTurn(on) {
    turnAfter = false;
    if (on === turned) return;
    turned = on;
    const wrap = $('#bookwrap');
    clearTimeout(turnT);
    if (on) {
      wrap.style.setProperty('--tp', Math.round(wrap.offsetWidth * 1.6) + 'px');
      stage.classList.add('turn3d');
      void wrap.offsetWidth;
      stage.classList.add('turning', 'turned');
    } else {
      stage.classList.remove('turned');
      turnT = setTimeout(() => { if (!turned) stage.classList.remove('turn3d', 'turning'); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 850);
    }
  }
  /* a jump across the cover goes in two steps: the board turns alone, the rest follows (as in the diary) */
  function go(t) {
    if (!pf || t === idx) { chain = null; return; }
    const lastI = last(), pre = lastI - (mode === 'desk' ? 2 : 1);
    if (idx === 0 && t > 1) { chain = t; t = stepTarget(false); }
    else if (t === 0 && idx > 1) { chain = 0; t = 1; }
    else if (t >= lastI && idx < pre) { chain = lastI; t = pre; }
    else if (idx >= lastI && t < pre) { chain = t; t = pre; }
    else chain = null;
    target = t;
    markTabs(chain !== null ? chain : t);
    if (t === stepTarget(false)) pf.flipNext(); else if (t === stepTarget(true)) pf.flipPrev(); else pf.flip(t);
    if (mode === 'phone' && t < idx && pf.getState() === 'read') {   // should the library refuse a turn back, a short fade instead
      const to = chain !== null ? chain : t;
      chain = null; target = null;
      stage.classList.add('fading');
      setTimeout(() => { pf.turnToPage(to); idx = to; updateStage(); stage.classList.remove('fading'); }, 170);
    }
  }
  const goTo = i => { if (pf && state === 'read' && i >= 0) go(i); };
  const leftIndexOf = i => mode === 'desk' && i > 1 && i % 2 === 0 ? i - 1 : i;     // the spread's left page
  function goKey(lang, key) {
    const f = built.first[lang][key] ?? built.first.x[key];   /* settings, diploma: one page for both languages */
    if (f !== undefined) goTo(leftIndexOf(f));
  }
  /* a letter key or tab: go there; the same again goes back to where it came from */
  function jumpTo(i) {
    if (i === undefined || !pf || state !== 'read') return;
    const t = leftIndexOf(i);
    if (idx === t && backIdx !== null) { const b = backIdx; backIdx = null; go(b); }
    else { if (idx !== t) backIdx = idx; go(t); }
  }
  function otherLang() {
    const vis = visibleKeys(idx).find(k => k.lang);
    if (vis) tabClick(vis.lang === 'en' ? 'de' : 'en'); else tabClick(regLang === 'en' ? 'de' : 'en');
  }
  function chapterStep(dir) {
    const vis = visibleKeys(idx).slice().reverse().find(k => k.lang && /^(\d+|epi|laud)$/.test(k.ch));
    const lang = vis ? vis.lang : regLang;
    const keys = chapterKeys(lang);
    let i = vis ? keys.indexOf(vis.ch) : -1;
    if (i < 0) i = dir > 0 ? -1 : keys.length;
    i = Math.max(0, Math.min(keys.length - 1, i + dir));
    goKey(lang, keys[i]);
  }
  let numBuf = '', numT = 0, toastT = 0;
  function toast(msg) {
    let el = $('#nbToast');
    if (!el) { el = document.createElement('div'); el.id = 'nbToast'; el.className = 'nb-toast'; stage.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600);
  }
  const curLang = () => (visibleKeys(idx).find(x => x.lang) || { lang: regLang }).lang;
  function tabClick(tab) {
    const cur = whereIs(idx), vis = visibleKeys(idx).find(k => k.lang) || { lang: regLang, ch: null };
    if (tab === 'toc') return goKey(vis.lang || regLang, 'toc');
    if (tab === 'cred') return goKey(vis.lang || regLang, 'cred');
    if (tab === 'set' || tab === 'dip') return jumpTo(built.first.x[tab]);
    if (tab === 'lang') return otherLang();
    // a language tab: the same chapter in that language, else its title page
    const same = vis.lang && vis.lang !== tab && /^(\d+|epi|laud|toc|cred)$/.test(vis.ch) && (vis.ch !== 'laud' || tab === 'en');
    goKey(tab, same ? vis.ch : 'title');
  }

  /* ------------------------------------------------------------------ the book */
  function startIndex(slot) {
    let at = '';
    try { at = sessionStorage.getItem(slot || 'nobel-buch-at') || ''; } catch (e) { }
    if (!at || at === 'cover') return 0;
    const [lang, key] = at.split(':');
    const f = built.first[lang] && built.first[lang][key];
    return f === undefined ? 0 : leftIndexOf(f);
  }
  function build() {
    mode = PHONE.matches ? 'phone' : 'desk';
    keyQueue = 0; target = null; chain = null;
    if (pf) { try { pf.destroy(); } catch (e) { } pf = null; }
    host.innerHTML = '';
    stage.classList.toggle('portrait', mode === 'phone');
    const root = document.createElement('div');
    host.appendChild(root);
    document.documentElement.dataset.font = SET.font;
    built = plan(mode); seq = built.seq;
    const pages = pageEls = seq.map(leaf);
    const start = startIndex();
    pf = new St.PageFlip(root, mode === 'desk'
      ? { width: 500, height: 700, size: 'stretch', minWidth: 150, maxWidth: 1000, minHeight: 200, maxHeight: 2000, usePortrait: false,
          showCover: true, showPageCorners: false, drawShadow: true, maxShadowOpacity: 0.6, flippingTime: 950, mobileScrollSupport: false, startPage: start }
      : { width: 400, height: 640, size: 'stretch', minWidth: 5000, maxWidth: 2000, minHeight: 200, maxHeight: 3000, usePortrait: true,
          showCover: true, showPageCorners: false, drawShadow: true, maxShadowOpacity: 0.55, flippingTime: 850, mobileScrollSupport: false, startPage: start });
    const me = pf;
    pf.on('flip', e => { if (me !== pf) return; idx = e.data; updateStage(); });
    pf.on('changeState', e => {
      state = e.data;
      if (state === 'read') {
        target = null;
        if (chain !== null) setTimeout(() => { if (state === 'read' && chain !== null) go(chain); }, 40);
        else if (keyQueue) setTimeout(drainKeys, 40);
      }
      updateStage();
    });
    pf.loadFromHTML(pages);
    const ui = pf.getUI && pf.getUI();
    if (ui) ui.swipeDistance = 1e9;     // the diary's own swipe (above) takes over
    if (mode === 'phone') root.style.minWidth = '0px';
    if (start > 0) { try { pf.turnToPage(start); } catch (e) { } }
    idx = start; state = 'read'; updateStage();
    applySettings(); setUiLang(uiLang);
    collectWords();
    stage.classList.remove('ready'); stage.classList.add('built');
    requestAnimationFrame(() => requestAnimationFrame(() => stage.classList.add('ready')));
    // the library may report a page of the old layout while it is being built: trust its own position once it has settled
    setTimeout(() => { if (pf === me && state === 'read' && chain === null && pf.getCurrentPageIndex() !== idx) { idx = pf.getCurrentPageIndex(); updateStage(); } }, 400);
  }

  /* arrow keys pressed during a turn are kept and worked off afterwards (as in the diary) */
  function drainKeys() {
    if (!pf || state !== 'read' || chain !== null) return;
    let n = keyQueue; keyQueue = 0;
    if (!n) return;
    let t = idx;
    for (let k = 0; k < Math.min(10, Math.abs(n)); k++) t = stepFrom(t, n < 0);
    go(t);
  }
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  function toggleFs() {
    if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const d = document.documentElement, req = d.requestFullscreen || d.webkitRequestFullscreen;
    try { const p = req.call(d, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => toast('Full screen is not available here.')); } catch (er) { toast('Full screen is not available here.'); }
  }
  /* a click anywhere puts the turned book back (as in the diary) */
  document.addEventListener('click', e => { if (turned && !e.target.closest('#claspBtn')) setTurn(false); }, true);
  /* swiping a page on the phone: the library's own swipe is switched off (see build), this one decides - as in the diary */
  let swipe = null;
  window.addEventListener('touchstart', e => {
    swipe = null;
    const el = e.target;
    if (!pf || e.touches.length !== 1 || !el.closest || !el.closest('#bookwrap') || el.closest('.reg, a, button')) return;
    swipe = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
  }, { capture: true, passive: true });
  window.addEventListener('touchend', e => {
    const s = swipe; swipe = null;
    if (!s || !pf || state !== 'read' || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y;
    if (Date.now() - s.t > 700 || Math.abs(dx) < 45 || Math.abs(dx) < 1.4 * Math.abs(dy)) return;
    pf.isUserTouch = false;
    go(stepTarget(dx > 0));
  }, { capture: true, passive: true });
  window.addEventListener('touchcancel', () => { swipe = null; }, { capture: true, passive: true });
  document.addEventListener('keydown', e => {
    if (e.metaKey || ((e.ctrlKey || e.altKey) && !/^Arrow(Left|Right)$/.test(e.key))) return;
    const k = e.key;
    const low = k.length === 1 ? k.toLowerCase() : '';
    if (k === 'Escape') {
      if (turned) { setTurn(false); return; }
      if (backIdx !== null && pf && state === 'read') { const b = backIdx; backIdx = null; go(b); }
      return;
    }
    if (turned && !e.metaKey && !e.ctrlKey && !/^(Shift|Control|Alt|Meta|CapsLock)$/.test(k)) { e.preventDefault(); setTurn(false); return; }
    if (low === 'f' && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); toggleFs(); return; }
    if (/^[0-9]$/.test(k)) {
      numBuf = (numBuf + k).replace(/^0+/, '').slice(-3);
      toast(numBuf ? (curLang() === 'de' ? 'Seite ' + numBuf + ' – Enter blättert hin' : 'Page ' + numBuf + ' – Enter to turn there') : '…');
      clearTimeout(numT); numT = setTimeout(() => { numBuf = ''; }, 3500); return;
    }
    if (k === 'Enter' && numBuf) {
      const n = +numBuf; numBuf = '';
      const lang = curLang();
      let i = seq.findIndex(p => p.folio === n);
      if (i < 0) i = seq.findIndex(p => p.num === n);   /* the front matter has no printed folio, but its place in the count */
      if (i >= 0) { e.preventDefault(); jumpTo(i); } else toast(lang === 'de' ? 'Diese Seite gibt es nicht.' : 'There is no such page.');
      return;
    }
    if (e.altKey && !e.shiftKey && !e.metaKey && (k === 'ArrowRight' || k === 'ArrowLeft')) { e.preventDefault(); goKey(curLang(), k === 'ArrowRight' ? 'epi' : 'title'); return; }
    if ((e.shiftKey || e.ctrlKey) && (k === 'ArrowRight' || k === 'ArrowLeft')) { e.preventDefault(); chapterStep(k === 'ArrowRight' ? 1 : -1); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (low === 'i') {
      // from any other page: the contents of the language being read; on a contents page: the other language's contents (back and forth);
      // Esc goes back to the page the reader came from before the first I
      const onToc = visibleKeys(idx).find(k => k.ch === 'toc');
      if (onToc && pf && state === 'read') goTo(leftIndexOf(built.first[onToc.lang === 'en' ? 'de' : 'en'].toc));
      else jumpTo(built.first[curLang()].toc);
      return;
    }
    if (low === 'c') { jumpTo(built.first[curLang()].cred); return; }
    if (low === 'e') { jumpTo(built.first.x.set); return; }
    if (low === 'u') { jumpTo(built.first.x.dip); return; }
    if (low === 'v') { e.preventDefault(); toggleLaud(); return; }
    if (low === 'p') { jumpTo(built.first[curLang()]['0']); return; }
    if (low === 'h') { jumpTo(built.first[curLang()].title); return; }
    if (low === 'r') { jumpTo(last()); return; }
    if (low === 's') { jumpTo(0); return; }
    if (low === 'l') { otherLang(); return; }
    if (low === 'd' && !e.shiftKey) {
      e.preventDefault();
      if (mode !== 'desk') return;
      if (idx === 0) setTurn(true); else { backIdx = idx; go(0); turnAfter = true; }
      return;
    }
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || k === ' ') { keyQueue = Math.min(10, keyQueue + 1); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { keyQueue = Math.max(-10, keyQueue - 1); }
    else if (k === 'Home') { e.preventDefault(); goTo(0); return; }
    else if (k === 'End') { e.preventDefault(); goTo(last()); return; }
    else return;
    e.preventDefault();
    if (pf && state === 'read' && chain === null) drainKeys();
  });
  $('#regToc').addEventListener('click', e => { const b = e.target.closest('button'); if (b && state === 'read') tabClick(b.dataset.tab); });
  $('#reg').addEventListener('click', e => { const b = e.target.closest('button'); if (b && state === 'read') goKey(regLang, b.dataset.ch); });
  host.addEventListener('click', e => {
    const wd = e.target.closest('a.w');
    if (wd) { e.preventDefault(); const w = LW[+wd.dataset.i]; if (w) seekLaud(w.s, true); return; }
    if (e.target.closest('.aud-btn')) { toggleLaud(); return; }
    const tr = e.target.closest('.aud-track');
    if (tr) { const r = tr.getBoundingClientRect(); seekLaud((e.clientX - r.left) / r.width * (au.duration || +(($('.aud') || { dataset: {} }).dataset.dur) || 0), true); return; }
    if (e.target.closest('a[data-laud]')) { e.preventDefault(); startLaud(); return; }
    const sb = e.target.closest('.seg button');
    if (sb) {
      const key = sb.parentNode.dataset.set, was = SET[key];
      SET[key] = sb.dataset.v;
      try { localStorage.setItem('nobelbuch-' + key, SET[key]); } catch (er) { }
      applySettings();
      if (key === 'font' && was !== SET.font) {
        keepPage();
        // measure with the real face: wait for it before the book is flowed again
        Promise.race([Promise.all(['16px "EB Garamond"', 'italic 16px "EB Garamond"', '600 16px "EB Garamond"'].map(f => document.fonts.load(f).catch(() => 0))), new Promise(r => setTimeout(r, 2000))]).then(() => build());
      }
      return;
    }
    if (e.target.closest('[data-gear]')) { jumpTo(built.first.x.set); return; }
    if (e.target.closest('[data-gear-back]')) { jumpTo(built.first[regLang].toc); return; }
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault();
    if (a.classList.contains('sec-link')) { if (state === 'read') goKey(a.dataset.lang, 'title'); return; }
    if (a.classList.contains('pn')) { if (state === 'read') go(stepTarget(a.dataset.turn < 0)); return; }
    if (a.classList.contains('nb-toc-row')) { const l = (a.closest('.pg') || {}).lang; goKey(l && l.slice(0, 2) === 'de' ? 'de' : 'en', a.dataset.ch); }
  });
  /* the ribbon's tail on the closed book: opens it at the bookmarked page (the one last read), else at the first spread */
  $('#ribTail').addEventListener('click', () => {
    if (!pf || state !== 'read' || idx !== 0) return;
    const to = startIndex('nobel-buch-last');
    go(to > 1 ? to : 1);
  });
  $('#claspBtn').addEventListener('click', () => {
    if (idx === 0) {
      if (!pf || state !== 'read' || claspHold) return;
      claspHold = true; updateStage(); go(1);
      setTimeout(() => { claspHold = false; updateStage(); }, 300);
    } else if (pf && state === 'read' && $('#clasp').classList.contains('open')) go(0);
  });
  let rsz = 0, lastPhone = PHONE.matches;
  PHONE.addEventListener('change', () => { if (PHONE.matches !== lastPhone) { lastPhone = PHONE.matches; build(); } });

  /* ------------------------------------------------------------------ the night sky (copied from the diary) */
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const sky = $('#sky'), skyCtx = sky.getContext('2d'), skyCalm = matchMedia('(prefers-reduced-motion: reduce)');
  let skyStars = [], skyRaf = 0, skyLast = 0, skyPrev = 0, skyW = 0, skyH = 0, skyDpr = 1, skyShoot = null, skyNextShoot = 0;
  const skyFar = st => { st.z = 1; st.x = (Math.random() - .5) * skyW * 1.1; st.y = (Math.random() - .5) * skyH * 1.1; };
  const skyT0 = performance.now();
  function skySize() {
    skyDpr = Math.min(2, window.devicePixelRatio || 1);
    skyW = stage.clientWidth; skyH = Math.max(stage.clientHeight, stage.scrollHeight);
    sky.width = Math.round(skyW * skyDpr); sky.height = Math.round(skyH * skyDpr); sky.style.height = skyH + 'px';
    const n = Math.round(Math.min(3960, skyW * skyH / 509)), rnd = mulberry32(11);
    skyStars = Array.from({ length: n }, () => {
      const z = .06 + rnd() * .94;
      return { z, x: (rnd() - .5) * skyW * 1.1 * z, y: (rnd() - .5) * skyH * 1.1 * z, s: .6 + rnd() * .8, v: .7 + rnd() * .6,
        b: .45 + rnd() * .55, tw: .5 + rnd() * 2, ph: rnd() * 6.28, c: rnd() };
    });
  }
  function skyDraw(now) {
    skyRaf = 0;
    if (document.hidden || !stage.classList.contains('sch-nacht')) return;
    skyRaf = requestAnimationFrame(skyDraw);
    if (now - skyLast < 33) return;
    skyLast = now;
    const calm = skyCalm.matches, t = (now - skyT0) / 1000, dt = skyPrev ? Math.min(.1, (now - skyPrev) / 1000) : 0;
    skyPrev = now;
    const cx = skyW / 2, cy = Math.min(skyH, innerHeight) / 2;
    skyCtx.setTransform(skyDpr, 0, 0, skyDpr, 0, 0);
    skyCtx.clearRect(0, 0, skyW, skyH);
    for (const st of skyStars) {
      if (!calm) st.z -= dt * .0051 * st.v;
      const x = cx + st.x / st.z, y = cy + st.y / st.z;
      if (st.z < .03 || x < -8 || y < -8 || x > skyW + 8 || y > skyH + 8) { skyFar(st); continue; }
      const near = 1 - st.z;
      skyCtx.globalAlpha = Math.min(1, .1 + near * 1.2) * st.b * (calm ? 1 : .8 + .2 * Math.sin(t * st.tw + st.ph));
      skyCtx.fillStyle = st.c < .12 ? '#ffe2b0' : st.c > .9 ? '#cddcff' : '#ffffff';
      skyCtx.beginPath(); skyCtx.arc(x, y, .3 + near * near * 1.05 * st.s, 0, 6.2832); skyCtx.fill();
    }
    if (!calm) {
      if (!skyShoot && now > skyNextShoot) {
        if (skyNextShoot) skyShoot = { x: skyW * (.25 + Math.random() * .7), y: skyH * Math.random() * .35, t0: now };
        skyNextShoot = now + 16000 + Math.random() * 24000;
      }
      if (skyShoot) {
        const k = (now - skyShoot.t0) / 900;
        if (k >= 1) skyShoot = null;
        else {
          const hx = skyShoot.x - .8 * k * 380, hy = skyShoot.y + .6 * k * 380, tx = hx + .8 * 150, ty = hy - .6 * 150;
          const g = skyCtx.createLinearGradient(hx, hy, tx, ty);
          g.addColorStop(0, 'rgba(255, 255, 255, ' + (1 - k).toFixed(2) + ')'); g.addColorStop(1, 'rgba(255, 255, 255, 0)');
          skyCtx.globalAlpha = 1; skyCtx.strokeStyle = g; skyCtx.lineWidth = 1.4;
          skyCtx.beginPath(); skyCtx.moveTo(hx, hy); skyCtx.lineTo(tx, ty); skyCtx.stroke();
        }
      }
    }
    skyCtx.globalAlpha = 1;
  }
  function skyRun() {
    if (skyRaf || document.hidden || !stage.classList.contains('sch-nacht')) return;
    if (!skyStars.length || Math.abs(stage.clientWidth - skyW) > 2) skySize();
    skyRaf = requestAnimationFrame(skyDraw);
  }
  window.addEventListener('resize', () => { clearTimeout(rsz); rsz = setTimeout(() => { skySize(); skyRun(); }, 200); });
  document.addEventListener('visibilitychange', skyRun);

  /* ------------------------------------------------------------------ the Laudation read aloud, with karaoke (English part)
     Words are <a class="w" data-i data-s> (data-s = start in seconds, from karaoke.html's timings for the same recording); the word
     being spoken is marked in gold, the spoken ones go calm, the pages turn when the speech goes on on the next page, a click on a
     word plays from there. Leaving the section, closing the book or hiding the tab pauses. Audio starts on a tap or key only. */
  const au = $('#nbAudio');
  let LW = [], playing = false, rafL = 0, curI = -1, arriving = 0;
  function collectWords() {
    LW = []; curI = -1;
    $$('a.w[data-i]').forEach(a => { const i = +a.dataset.i; (LW[i] = LW[i] || { els: [], s: +a.dataset.s, page: -1 }).els.push(a); });
    LW = LW.filter(Boolean);
  }
  const idxAt = t => { let lo = 0, hi = LW.length - 1, r = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (LW[m].s <= t) { r = m; lo = m + 1; } else hi = m - 1; } return r; };
  function paintWord(i) {
    if (i === curI) return;
    const a = Math.max(0, Math.min(curI < 0 ? 0 : curI, i) - 1), b = (Math.abs(i - curI) > 30 || curI < 0) ? LW.length - 1 : Math.max(curI, i);
    for (let k = a; k <= b; k++) LW[k].els.forEach(e => { e.classList.toggle('done', k < i); e.classList.toggle('cur', k === i); });
    curI = i;
  }
  const fmt = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  function paintUi() {
    const dur = au.duration || +(($('.aud') || { dataset: {} }).dataset.dur) || 1;
    $$('.aud-fill').forEach(f => { f.style.width = Math.min(100, au.currentTime / dur * 100) + '%'; });
    $$('.aud-time').forEach(f => { f.textContent = fmt(au.currentTime) + ' / ' + fmt(dur); });
  }
  const pageOfWord = i => {
    const w = LW[i]; if (!w) return -1;
    if (w.page < 0) { const lf = w.els.map(e => e.closest('.leaf')).find(Boolean); w.page = lf ? pageEls.indexOf(lf) : -1; }
    return w.page;
  };
  const onLaud = () => visibleKeys(idx).some(k => k.ch === 'laud');
  function tick() {
    rafL = 0;
    if (!playing) return;
    const i = idxAt(au.currentTime);
    if (i >= 0) {
      paintWord(i);
      // the speech goes on on another page: turn to it (when the book is at rest)
      const p = pageOfWord(i);
      if (p >= 0 && pf && state === 'read' && chain === null) {
        const vis = mode === 'desk' && idx > 0 ? [idx, idx + 1] : [idx];
        if (!vis.includes(p)) go(leftIndexOf(p));
      }
    }
    paintUi();
    rafL = requestAnimationFrame(tick);
  }
  function setPlaying(on) {
    playing = on;
    stage.classList.toggle('aud-on', on);
    $$('.aud-btn').forEach(b => b.setAttribute('aria-label', on ? 'Pause' : 'Read aloud'));
    if (on && !rafL) rafL = requestAnimationFrame(tick);
  }
  function playLaud() {
    if (!LW.length) collectWords();
    if (au.ended || au.currentTime >= (au.duration || 1e9) - .3) au.currentTime = 0;
    const p = au.play(); if (p && p.catch) p.catch(() => setPlaying(false));
    setPlaying(true);
  }
  function pauseLaud() { au.pause(); setPlaying(false); paintUi(); }
  function seekLaud(t, play) {
    if (!LW.length) collectWords();
    au.currentTime = Math.max(0, t);
    paintWord(idxAt(au.currentTime)); paintUi();
    if (play || playing) playLaud();
  }
  /* the Laudation from anywhere: to its page (the page of the word where it stopped), and play */
  function startLaud() {
    if (!LW.length) collectWords();
    if (!onLaud() && built.first.en.laud !== undefined) {
      const p = au.currentTime > 0 && !au.ended ? pageOfWord(Math.max(0, idxAt(au.currentTime))) : built.first.en.laud;
      arriving = Date.now() + 6000;
      if (pf && state === 'read') go(leftIndexOf(p >= 0 ? p : built.first.en.laud));
    }
    playLaud();
  }
  const toggleLaud = () => { if (playing) pauseLaud(); else if (onLaud()) playLaud(); else startLaud(); };
  au.addEventListener('ended', () => { setPlaying(false); paintUi(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pauseLaud(); });

  /* ------------------------------------------------------------------ start */
  const boot = () => {
    if (!window.St || !St.PageFlip) { document.body.insertAdjacentHTML('beforeend', '<p style="color:#ddd;padding:2em">The page-flip library could not be loaded.</p>'); return; }
    build(); skyRun();
    window.__nobel = { go, goTo, get idx() { return idx; }, get state() { return state; }, get seq() { return seq; }, get first() { return built.first; }, get mode() { return mode; }, get orphans() { return built.orphans; }, get orphansLeft() { return built.orphans.left || []; }, get cur() { return pf.getCurrentPageIndex(); } };   // handle for the head-less tests
  };
  const fontsReady = Promise.all((SET.font === 'garamond' ? ['16px "EB Garamond"', 'italic 16px "EB Garamond"', '600 16px "EB Garamond"'] : []).concat(['500 16px Orbitron', '700 16px Orbitron', '900 16px Orbitron', '16px "Great Vibes"', '500 16px "Cormorant Garamond"']).map(f => document.fonts.load(f).catch(() => 0)));
  Promise.race([fontsReady.then(() => document.fonts.ready), new Promise(r => setTimeout(r, 2500))]).then(boot);
})();
