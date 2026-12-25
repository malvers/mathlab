/*
 * DocFit on the web - the app's screens in the browser (Doc, 20.11.2026: "DocFit im Web = identisch zum Phone"):
 * Stoppuhr (exercise chips, Start / Stopp / Reset, the times), Schritte (today's steps and the days, as the phone synced
 * them - the page only reads them), Waage (person switch, the newest weigh-in with its tiles, range bars and fitness
 * score - a tap on it opens its course with the average bar -, the weigh-ins with waist and hip), Blutdruck (typed-in readings with the ESH
 * category), Blutzucker (typed-in values, mg/dL and mmol/L side by side, with their context), the fasting mode (a
 * banner while a fast runs, a card per fast with the day's weight, fasting glucose and blood pressure, the weight
 * against earlier fasts), Verlauf (the course of the running values over 4 weeks to everything, as on the phone - with
 * the fitness level over time under its average bar since 09.12.2026 and the phone's steps per day since 04.12.2026), and
 * the gear: Fasten, colour scheme, people, profile, method, account.
 * Numbers and readings come from docfit-core.js (the app's formulas, checked against the app's test values), the data
 * from docfit-data.js (the same private tables the phone syncs to). Voice control and the scale over Web Bluetooth are
 * the next steps (concept: konzept-web.html).
 */
(() => {
    'use strict';
    const C = window.DocFitCore, D = window.DocFitData, auth = window.svpAuth;
    const $ = id => document.getElementById(id);
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const X = '<svg viewBox="0 -960 960 960" aria-hidden="true"><path d="m249-207-42-42 231-231-231-231 42-42 231 231 231-231 42 42-231 231 231 231-42 42-231-231-231 231Z"/></svg>';
    // Material Symbols "edit" (Apache 2.0), as the app's pen for waist and hip
    const PEN = '<svg viewBox="0 -960 960 960" aria-hidden="true"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>';
    const LS = { tab: 'docfit-web-tab', kind: 'docfit-web-kind', run: 'docfit-web-run', last: 'docfit-web-last', person: 'docfit-web-person',
        hist: 'docfit-web-hist-range' };
    const ls = {
        get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
        set(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
    };
    const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    const hexRgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(h); const n = m ? parseInt(m[1], 16) : 0; return [n >> 16, (n >> 8) & 255, n & 255]; };
    const rgb = a => `rgb(${a[0]}, ${a[1]}, ${a[2]})`;
    /** the fitness bar's red, orange and green of the scheme as [r, g, b] (ScoreBar's scoreLow / Mid / High) */
    const scoreCols = () => ['--s-low', '--s-mid', '--s-high'].map(v => hexRgb(css(v)));
    /** the score's readable text inks of the scheme (Palette scoreInk*), between which a step count is coloured */
    const stepInks = () => ['--ink-low', '--ink-mid', '--ink-high'].map(v => hexRgb(css(v)));

    let tab = ls.get(LS.tab, 'watch');
    let kind = C.listOf({ kind: ls.get(LS.kind, '') });   // an old name ("Dumbbells") under its new one
    let runStart = +ls.get(LS.run, 0) || 0;
    let last = null;   // the last stopped run { start, duration }, shown until the next start or a reset
    try { last = JSON.parse(ls.get(LS.last, 'null')); } catch (e) { last = null; }
    let person = +ls.get(LS.person, 0) || 0;
    let pickedWeigh = 0;   // measured_at of the weigh-in shown at the top of Waage, 0 = the newest
    // the sticky top bar's height, for what sticks right under it (Waage: the chosen weigh-in's values)
    const topBar = document.querySelector('.top');
    if (topBar && window.ResizeObserver) new ResizeObserver(() =>
        document.documentElement.style.setProperty('--top-h', topBar.offsetHeight + 'px')).observe(topBar);
    let tick = null;

    // ---- small helpers --------------------------------------------------------------------------------------------

    function zoneColor(s) {
        const z = s ? s.zone() : null;
        if (!z) return 'var(--text)';
        return z === 'GOOD' ? 'var(--phi)' : z === 'BORDER' ? 'var(--s-mid)' : 'var(--alarm)';
    }
    const zoneVar = z => (z === 'GOOD' ? 'var(--s-high)' : z === 'BORDER' ? 'var(--s-mid)' : 'var(--s-low)');

    /** the small range bar of a tile (RangeBar.java): zones, the value's own full, the others faded, a round marker */
    function bar(s) {
        if (!s) return '<svg class="bar" viewBox="0 0 100 12" preserveAspectRatio="none"></svg>';
        const cur = s.zone(), inset = 5, w = 100 - 2 * inset, gap = 1.2;
        let out = '';
        s.bands.forEach((b, i) => {
            const x0 = inset + s.at(b.from) * w + (i === 0 ? 0 : gap / 2);
            const x1 = inset + s.at(b.to) * w - (i === s.bands.length - 1 ? 0 : gap / 2);
            if (x1 <= x0) return;
            out += `<rect x="${x0.toFixed(2)}" y="4" width="${(x1 - x0).toFixed(2)}" height="4" rx="2" fill="${zoneVar(b.zone)}" opacity="${!cur || cur === b.zone ? 1 : .43}"/>`;
        });
        let mark = '';
        if (s.hasValue()) {
            const x = inset + s.at(s.value) * w;
            mark = `<span style="position:absolute;left:${x}%;top:50%;width:11px;height:11px;margin:-5.5px 0 0 -5.5px;border-radius:50%;background:var(--text);border:2px solid var(--card)"></span>`;
        }
        return `<span style="position:relative;display:block"><svg class="bar" viewBox="0 0 100 12" preserveAspectRatio="none">${out}</svg>${mark}</span>`;
    }

    let undoT = null;
    function offerUndo(text, undo) {
        $('undoText').textContent = text;
        $('undo').hidden = false;
        $('undoBtn').onclick = () => { $('undo').hidden = true; clearTimeout(undoT); undo(); };
        clearTimeout(undoT);
        undoT = setTimeout(() => { $('undo').hidden = true; }, 6000);
    }

    /** a dialog in the page's colours: title, body HTML, wired by the caller */
    function dialog(title, html) {
        const d = $('dlg');
        $('dlgBody').innerHTML = `<h3><span>${esc(title)}</span><button type="button" class="x" data-close aria-label="Schließen">${X}</button></h3>${html}`;
        $('dlgBody').querySelectorAll('[data-close]').forEach(b => { b.onclick = () => d.close(); });
        if (!d.open) d.showModal();
        return $('dlgBody');
    }
    $('dlg').addEventListener('click', e => { if (e.target === $('dlg')) $('dlg').close(); });

    function people() {
        return [0, 1].map(i => D.profile(i)).map((p, i) => Object.assign(p, { i }));
    }
    function activePeople() {
        const ps = people().filter(p => p.active);
        return ps.length ? ps : [people()[0]];
    }
    function personChips(box, onPick) {
        const on = activePeople();
        if (!on.some(p => p.i === person)) person = on[0].i;
        box.innerHTML = '';
        box.hidden = on.length < 2;
        for (const p of on) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip person' + (p.i === person ? ' on' : '');
            b.textContent = p.name;
            b.onclick = () => { person = p.i; ls.set(LS.person, String(person)); onPick(); };
            box.appendChild(b);
        }
    }

    // ---- tabs -----------------------------------------------------------------------------------------------------

    function showTab(t) {
        const before = tab;
        tab = ['watch', 'steps', 'scale', 'bp', 'glucose', 'history', 'fast'].includes(t) ? t : 'watch';
        if (tab !== 'fast') ls.set(LS.tab, tab);   // the fasting view is opened, not a tab of its own
        document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
        document.querySelectorAll('[data-page]').forEach(s => { s.hidden = s.dataset.page !== tab; });
        render();
        // another tab opens at its top, not as far down as the one before was scrolled (Doc, 26.11.2026)
        if (tab !== before) window.scrollTo(0, 0);
    }
    document.querySelectorAll('#tabs button').forEach(b => { b.onclick = () => showTab(b.dataset.tab); });

    // ---- Stoppuhr -------------------------------------------------------------------------------------------------

    function renderKinds() {
        const box = $('kinds');
        box.innerHTML = '';
        C.KINDS.forEach(k => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip kind' + (k === kind ? ' on' : '');   // grey, chosen phi green (Doc, 21.11.2026)
            b.textContent = k;
            b.onclick = () => { kind = k; ls.set(LS.kind, k); renderKinds(); renderRuns(); };
            box.appendChild(b);
        });
    }

    function renderWatch() {
        const running = runStart > 0;
        const el = $('digits');
        const shown = running ? Date.now() - runStart : last ? last.duration : 0;
        CyberClock.digits(el, C.Times.duration(shown));
        // whose times they are, under the clock as under the weight (Doc, 26.11.2026); the times are the first person's
        $('watchWho').textContent = people()[0].name;
        el.classList.toggle('run', running);
        el.classList.toggle('stopped', !running && !!last);
        $('startBtn').disabled = running;
        $('stopBtn').disabled = !running;
        $('resetBtn').disabled = running || !last;
        $('say').hidden = true;   // "DocFit Start" / "DocFit Stopp" once the browser listens (next step)
        if (running && !tick) tick = setInterval(renderWatch, 250);
        if (!running && tick) { clearInterval(tick); tick = null; }
    }

    function renderRuns() {
        const box = $('runs');
        // one list per exercise, as on the phone (Doc, 26.11.2026): only the chosen chip's times or sets, the head
        // names it ("ZEITEN · PLANKS", "SÄTZE · BELLS")
        const counted = C.Sets.COUNTED.includes(kind);
        $('runsHead').textContent = (counted ? 'SÄTZE · ' : 'ZEITEN · ') + kind.toUpperCase();
        const list = D.list('run').filter(r => C.listOf(r) === kind);
        box.innerHTML = list.length ? '' : `<li class="empty">${counted ? 'Noch keine Sätze.' : 'Noch keine Zeiten.'}</li>`;
        for (const r of list) {
            const li = document.createElement('li');
            li.className = 'row';
            // the day with the start in one line; the exercise stands in the head, so a row no longer repeats it; a
            // counted set (Bells, Legs) as on the phone: its move and weight under the day, "12 ×" right
            const set = C.Sets.isSet(r);
            const sub = set ? [r.move ? esc(r.move) : '', r.weight_kg > 0 ? C.Sets.kg(r.weight_kg) : ''].filter(Boolean).join(' · ') : '';
            const num = set ? r.reps + ' ×' : C.Times.duration(r.duration_ms);
            // a set keeps its second line even when empty, so every row of a list of sets is as high as the others
            li.innerHTML = `<div class="when"><b>${C.Times.day(r.started_at)} · ${C.Times.clock(r.started_at)}</b>${set ? `<span>${sub || '&nbsp;'}</span>` : ''}</div>`
                + `<div class="num">${num}</div>`
                + `<button type="button" class="x" aria-label="Löschen">${X}</button>`;
            li.querySelector('.x').onclick = () => {
                const gone = D.remove('run', r.started_at);
                if (last && last.start === r.started_at) { last = null; ls.set(LS.last, null); }
                offerUndo('Gelöscht: ' + (set ? C.Sets.text(r) : C.Times.duration(r.duration_ms)), () => D.put('run', gone));
            };
            box.appendChild(li);
        }
    }

    $('startBtn').onclick = () => {
        if (runStart) return;
        runStart = Date.now();
        last = null;
        ls.set(LS.run, String(runStart));
        ls.set(LS.last, null);
        renderWatch();
    };
    $('stopBtn').onclick = () => {
        if (!runStart) return;
        const duration = Date.now() - runStart;
        D.put('run', { started_at: runStart, duration_ms: duration, kind });
        last = { start: runStart, duration };
        runStart = 0;
        ls.set(LS.run, null);
        ls.set(LS.last, JSON.stringify(last));
        renderWatch();
    };
    $('resetBtn').onclick = () => {
        last = null;
        ls.set(LS.last, null);
        renderWatch();
    };

    // ---- Schritte (the app's "Schritte" tab: MainActivity.buildStepsPage / paintStepsHead / StepsAdapter) -----------

    /**
     * Today's steps big - red over orange to green at the goal (Palette.stepInk), gold and glittering from the goal on -
     * with the distance and the walking's kcal (or what is missing for them), the goal and "Ø 7.420 · 41 Tage"
     * (Steps.allMean / allDays: over all days with steps); below one row per day, newest first: the date ("· heute"), "Ziel erreicht" with a gold star or
     * how much of the goal, the steps in their ink and small under them km and kcal at the weight of that day. The
     * phone counts (Health Connect) and syncs one docfit_steps row per day; the page only reads, so today is the
     * phone's last sum - the line at the bottom says when it came. The steps are Doc's (person 0), like the stopwatch.
     */
    function renderSteps() {
        const S = C.Steps, p0 = D.profile(0);
        const days = D.list('steps');   // newest first ('YYYY-MM-DD')
        const today = S.today(Date.now());
        const stored = Object.fromEntries(days.map(r => [r.day, +r.steps || 0]));
        const todayRow = days.find(r => r.day === today) || null;
        const n = todayRow ? +todayRow.steps || 0 : -1;
        const stepM = S.stepLength(p0);
        const weigh0 = D.list('weighing', r => r.person === 0).map(asW);
        const inks = stepInks();
        const gold = n >= 0 && S.reached(n);
        const big = $('stepsN');
        CyberClock.digits(big, n >= 0 ? S.number(n) : '–',
            { style: { color: n < 0 ? 'var(--muted)' : gold ? 'var(--gold)' : rgb(S.color(n, ...inks)) } });
        big.classList.toggle('gold', gold);
        const km = n >= 0 ? S.kmText(n, stepM) : '';
        let kcal = '', hint = false;
        if (n >= 0) {
            const kg = S.weightOn(weigh0, today);
            kcal = S.kcalLabelled(n, stepM, kg);
            if (!kcal) { kcal = S.kcalHint(stepM, kg); hint = true; }
        }
        // km and kcal in one line; what is missing for the kcal stands under it
        const facts = [km, hint ? '' : kcal].filter(Boolean).join(' · ');
        $('stepsKm').textContent = facts;
        $('stepsKm').hidden = !facts;
        $('stepsKcal').textContent = hint ? kcal : '';
        $('stepsKcal').hidden = !hint || !kcal;
        $('stepsKcal').classList.toggle('hint', hint);
        // "Ø 7.420 · 41 Tage": the mean over all days with steps and how many they are (Doc, 25.12.2026)
        const mean = S.allMean(stored);
        $('stepsMeanRow').hidden = mean < 0;
        if (mean >= 0) {
            CyberClock.digits($('stepsMean'), S.number(mean), { style: { color: rgb(S.color(mean, ...inks)) } });
            $('stepsMeanDays').textContent = '· ' + S.daysText(S.allDays(stored));
        }
        $('stepsLine').textContent = 'Ziel ' + S.number(S.GOAL);
        // where the number comes from: the web cannot count, it shows the phone's last sum of today
        $('stepsFrom').textContent = todayRow
            ? 'vom Phone' + (todayRow._updated ? ' · Stand ' + C.Times.clock(todayRow._updated) + ' Uhr' : '')
            : days.length ? 'Heute noch nichts vom Phone – die Zahl kommt, sobald DocFit dort offen ist.'
                : 'Die Schritte zählt das Phone – sie erscheinen hier nach dem ersten Abgleich.';

        const box = $('stepDays');
        box.innerHTML = days.length ? '' : '<li class="empty">Noch keine Tage gesammelt.</li>';
        for (const r of days) {
            const steps = +r.steps || 0, reached = S.reached(steps);
            const kmT = S.kmText(steps, stepM), kcT = S.kcalText(steps, stepM, S.weightOn(weigh0, r.day));
            // the km for the whole list or not at all (no height), the kcal only with a weigh-in
            const under = !kmT ? '' : kcT ? kmT + ' · ' + kcT : kmT;
            const li = document.createElement('li');
            li.className = 'row';
            li.innerHTML = `<div class="when"><b>${C.Times.day(S.midnight(r.day))}${r.day === today ? ' · heute' : ''}</b>`
                + `<span style="color:${reached ? 'var(--phi)' : 'var(--muted)'}">${reached
                    ? '<span style="color:var(--gold)">✦</span> Ziel erreicht' : S.ofGoal(steps) + ' % vom Ziel'}</span></div>`
                + `<div class="num" style="color:${rgb(S.color(steps, ...inks))}">${S.number(steps)}${under ? `<small>${esc(under)}</small>` : ''}</div>`;
            box.appendChild(li);
        }
    }

    // ---- Waage ----------------------------------------------------------------------------------------------------

    const TILES = [
        ['fat', 'KÖRPERFETT'], ['water', 'WASSER'], ['muscle', 'MUSKELMASSE'], ['bmi', 'BMI'],
        ['waist', 'BAUCH'], ['whtr', 'BAUCH/GRÖSSE'], ['hip', 'HÜFTE'], ['whr', 'BAUCH/HÜFTE']
    ];

    function weighList() {
        return D.list('weighing', r => r.person === person);
    }
    const asW = r => ({ time: r.measured_at, centiKg: r.centi_kg, ohm: r.ohm || 0, waistMm: r.waist_mm || 0, hipMm: r.hip_mm || 0 });

    /** what each tile shows for the newest weigh-in - MainActivity.refreshScale / showGirths */
    function tileValues(w, p) {
        const t = {};
        const show = (text, s) => ({ text, scale: s && s.hasValue() ? s : null, note: s && s.hasValue() ? s.note : '' });
        const offer = what => ({ text: '–', scale: null, note: what, offer: what.startsWith('+') });
        if (!w) { for (const [k] of TILES) t[k] = show('–', null); return t; }
        const bc = C.body(w, p);
        const age = C.Profile.ageIn(p, new Date(w.time).getFullYear());
        t.fat = bc.fatImplausible
            ? { text: C.Times.one(bc.fatPercent, '%'), scale: null, note: 'unplausibel – bitte wiederholen', warn: true }
            : show(C.Times.one(bc.fatPercent, '%'), C.Ranges.fat(bc.fatPercent, p.sex, age));
        t.water = show(C.Times.one(bc.waterPercent, '%'), C.Ranges.water(bc.waterPercent, p.sex));
        t.muscle = show(C.Times.one(bc.muscleKg, 'kg'), C.Ranges.muscle(bc.muscleKg, p.heightCm, p.sex));
        t.bmi = show(C.Times.one(bc.bmi, ''), Number.isNaN(bc.bmi) ? null : C.Ranges.bmi(bc.bmi));
        t.waist = w.waistMm > 0 ? show(C.Girths.cm(w.waistMm), C.Ranges.waist(w.waistMm, p.sex)) : offer('Bauch eintragen');
        t.hip = w.hipMm > 0 ? Object.assign(show(C.Girths.cm(w.hipMm), null), { note: 'für Bauch/Hüfte' }) : offer('Hüfte eintragen');
        const whtr = C.Girths.waistToHeight(w.waistMm, p.heightCm);
        t.whtr = whtr > 0 ? show(C.Girths.ratio(whtr), C.Ranges.waistToHeight(whtr))
            : offer(w.waistMm > 0 ? 'Größe im Profil fehlt' : 'Bauch eintragen');
        const whr = C.Girths.waistToHip(w.waistMm, w.hipMm);
        t.whr = whr > 0 ? show(C.Girths.ratio(whr), C.Ranges.waistToHip(whr, p.sex))
            : offer(w.waistMm > 0 ? 'Hüfte eintragen' : 'Bauch eintragen');
        return t;
    }

    function renderScale() {
        personChips($('scalePersons'), renderScale);
        const p = D.profile(person);
        const list = weighList();
        // the top shows the weigh-in tapped in the list, else the newest (Doc, 26.11.2026)
        const shownRow = list.find(r => r.measured_at === pickedWeigh) || list[0];
        const shown = shownRow ? asW(shownRow) : null;
        $('whenLabel').textContent = shown ? C.ScaleTexts.when(shown) : 'NOCH KEINE MESSUNG';
        const wd = $('weightDigits');
        if (shown) {
            wd.innerHTML = '<span class="dg"></span><span style="font-family:var(--display);font-weight:700;font-size:20px;margin-left:8px;color:var(--accent)">kg</span>';
            // the widget sets its own defaults on its element, so the look goes in per call
            CyberClock.digits(wd.querySelector('.dg'), C.fmt(shown.centiKg / 100, 2),
                { style: { size: '44px', color: 'var(--accent)', digitWidth: '.74em', sepWidth: '.2em' } });
        } else {
            wd.innerHTML = '<span style="font-family:var(--display);font-size:36px;color:var(--muted)">–</span>';
        }
        // whose weigh-in it is, big at the right of the weight: the person chips scroll away, the values stay (Doc, 26.11.2026)
        $('weightWho').textContent = p.name;
        const vals = tileValues(shown, p);
        $('tiles').innerHTML = TILES.map(([k, label]) => {
            const v = vals[k];
            const color = v.warn ? 'var(--s-mid)' : v.offer ? 'var(--muted)' : v.scale ? zoneColor(v.scale) : 'var(--text)';
            return `<div class="tile" data-k="${k}"><span class="label">${label}</span>`
                + `<div class="tile-v" style="color:${color}">${esc(v.text)}</div>${bar(v.scale)}`
                + `<div class="note${v.offer ? ' offer' : ''}" style="${v.warn ? 'color:var(--s-mid)' : ''}">${esc(v.note || '')}</div></div>`;
        }).join('');
        $('tiles').querySelectorAll('.tile').forEach(el => {
            el.onclick = () => {
                if (!shown) return;
                const k = el.dataset.k, v = vals[k];
                if (v.offer || ((k === 'waist' || k === 'hip') && !v.scale && v.text === '–')) editGirths(shownRow);
                else openInfo(k, label(k));
            };
        });
        $('weightPill').onclick = () => { if (shown) openInfo('weight', 'GEWICHT'); };

        // fitness 1-10
        const fit = shown ? C.score(shown, p) : null;
        $('fitness').hidden = !shown;
        if (fit) {
            const lowC = hexRgb(css('--s-low')), midC = hexRgb(css('--s-mid')), highC = hexRgb(css('--s-high'));
            $('segs').innerHTML = Array.from({ length: 10 }, (_, i) =>
                `<i class="${fit.score > 0 && i < fit.score ? 'on' : ''}" style="background:${rgb(C.scoreColor(i + 1, lowC, midC, highC))}"></i>`).join('');
            const col = fit.score > 0 ? rgb(C.scoreColor(fit.score, lowC, midC, highC)) : 'var(--muted)';
            $('scoreN').textContent = fit.score > 0 ? fit.score : '';
            $('scoreN').style.color = col;
            $('scoreW').textContent = fit.score > 0 ? C.word(fit.score) : fit.text;
            $('scoreW').style.color = fit.score > 0 ? col : 'var(--muted)';
            $('segs').hidden = fit.score === 0;
        }
        // a tap opens the course of the score with the average bar (Doc, 09.12.2026), as the tiles open theirs
        $('fitness').onclick = () => { if (fit && fit.score > 0) openFitness(); };
        const note = C.ScaleTexts.note(shown, p);
        $('scaleNote').textContent = note;
        $('scaleNote').classList.toggle('warn', !!shown && C.Profile.complete(p) && shown.centiKg > 0 && !C.isMeasured(shown.ohm));

        const box = $('weighings');
        box.innerHTML = list.length ? '' : '<li class="empty">Noch keine Wiegung – gewogen wird mit dem Phone (Waage am Mac kommt).</li>';
        for (const r of list) {
            const w = asW(r);
            const bc = C.body(w, p);
            const fat = !C.isMeasured(w.ohm) ? 'nur Gewicht' : bc.fatImplausible ? 'Fett unplausibel' : 'Fett ' + C.Times.one(bc.fatPercent, '%');
            // fat and waist, as on the phone - the hip stands in its tile once the row is tapped
            const girth = w.waistMm ? 'Bauch ' + C.Girths.cm(w.waistMm) : '';
            const li = document.createElement('li');
            li.className = 'row tap' + (pickedWeigh && r.measured_at === pickedWeigh ? ' picked' : '');
            li.innerHTML = `<div class="when"><b>${C.Times.day(w.time)} · ${C.Times.clock(w.time)}</b><span>${esc(fat)}${girth ? ' · ' + esc(girth) : ''}</span></div>`
                + `<div class="num">${C.Times.kg(w.centiKg / 100)}</div>`
                + `<button type="button" class="x pen" aria-label="Bauch und Hüfte">${PEN}</button>`
                + `<button type="button" class="x del" aria-label="Löschen">${X}</button>`;
            // a tap shows the weigh-in at the top, a second tap goes back to the newest; the pen edits waist and hip
            li.onclick = e => {
                if (e.target.closest('.x')) return;
                pickedWeigh = pickedWeigh === r.measured_at ? 0 : r.measured_at;
                renderScale();
            };
            li.querySelector('.pen').onclick = () => editGirths(r);
            li.querySelector('.del').onclick = () => {
                const gone = D.remove('weighing', r.measured_at);
                offerUndo('Gelöscht: ' + C.Times.kg(r.centi_kg / 100), () => D.put('weighing', gone));
            };
            box.appendChild(li);
        }
    }
    const label = k => (TILES.find(t => t[0] === k) || [k, k])[1];

    /** waist and hip of one weigh-in (and moving it to the other person) */
    function editGirths(r) {
        if (!r) return;
        const other = people().find(p => p.i !== r.person && p.active);
        const body = dialog('Bauch und Hüfte', `
            <p>${C.Times.day(r.measured_at)} · ${C.Times.clock(r.measured_at)} Uhr · ${C.Times.kg(r.centi_kg / 100)}</p>
            <div class="two">
              <label class="fld"><span class="label">BAUCHUMFANG IN CM</span><input id="gWaist" inputmode="decimal" value="${C.Girths.field(r.waist_mm || 0)}"></label>
              <label class="fld"><span class="label">HÜFTUMFANG IN CM</span><input id="gHip" inputmode="decimal" value="${C.Girths.field(r.hip_mm || 0)}"></label>
            </div>
            <p>Bauch: in Höhe des Nabels, locker ausgeatmet. Hüfte: an der breitesten Stelle des Gesäßes.</p>
            <div class="err" id="gErr"></div>
            <div class="acts">${other ? `<button type="button" id="gMove">Zu ${esc(other.name)}</button>` : ''}<button type="button" data-close>Abbrechen</button><button type="button" class="main" id="gSave">Speichern</button></div>`);
        body.querySelectorAll('[data-close]').forEach(b => { b.onclick = () => $('dlg').close(); });
        $('gSave').onclick = () => {
            const wm = C.Girths.parseMm($('gWaist').value), hm = C.Girths.parseMm($('gHip').value);
            if (wm < 0 || hm < 0) { $('gErr').textContent = 'Bitte in cm zwischen 50 und 200, z. B. 94,5.'; return; }
            D.put('weighing', Object.assign({}, r, { waist_mm: wm || null, hip_mm: hm || null }));
            $('dlg').close();
        };
        if (other) $('gMove').onclick = () => {
            const before = Object.assign({}, r);
            D.put('weighing', Object.assign({}, r, { person: other.i }));
            $('dlg').close();
            offerUndo('Verschoben zu ' + other.name, () => D.put('weighing', before));
        };
        $('gWaist').focus();
    }

    /** a tile's sheet: value and word, the zones, the course over all weigh-ins (TileInfo / HistoryChart, short) */
    function openInfo(k, title) {
        const p = D.profile(person);
        const list = weighList().slice().reverse();   // oldest first
        const point = r => {
            const w = asW(r), bc = C.body(w, p), age = C.Profile.ageIn(p, new Date(w.time).getFullYear());
            switch (k) {
                case 'weight': return { v: w.centiKg / 100, s: C.Ranges.weight(w.centiKg / 100, p.heightCm) };
                case 'fat': return { v: bc.fatImplausible ? NaN : bc.fatPercent, s: C.Ranges.fat(bc.fatPercent, p.sex, age) };
                case 'water': return { v: bc.waterPercent, s: C.Ranges.water(bc.waterPercent, p.sex) };
                case 'muscle': return { v: bc.muscleKg, s: C.Ranges.muscle(bc.muscleKg, p.heightCm, p.sex) };
                case 'bmi': return { v: bc.bmi, s: Number.isNaN(bc.bmi) ? null : C.Ranges.bmi(bc.bmi) };
                case 'waist': return { v: w.waistMm ? w.waistMm / 10 : NaN, s: C.Ranges.waist(w.waistMm, p.sex) };
                case 'hip': return { v: w.hipMm ? w.hipMm / 10 : NaN, s: null };
                case 'whtr': { const h = C.Girths.waistToHeight(w.waistMm, p.heightCm); return { v: h ? h / 100 : NaN, s: C.Ranges.waistToHeight(h) }; }
                case 'whr': { const h = C.Girths.waistToHip(w.waistMm, w.hipMm); return { v: h ? h / 100 : NaN, s: C.Ranges.waistToHip(h, p.sex) }; }
            }
            return { v: NaN, s: null };
        };
        const pts = list.map(r => Object.assign({ t: r.measured_at }, point(r))).filter(x => !Number.isNaN(x.v));
        const now = pts[pts.length - 1];
        const s = now ? now.s : null;
        const dec = s ? s.decimals : 1;
        const valueText = now ? C.fmt(now.v, k === 'weight' ? 2 : Math.max(dec, 1)) + (s && s.unit ? ' ' + s.unit : k === 'hip' ? ' cm' : '') : '–';
        const wordText = s && s.word() ? ' · ' + s.word() : '';
        let bands = '';
        if (s) bands = '<ul class="bands">' + s.bands.map((b, i) => `<li><i style="background:${zoneVar(b.zone)}"></i><span>${esc(s.span(i))}</span><span style="color:var(--muted)">${esc(b.word)}</span></li>`).join('') + '</ul>';
        dialog(title, `<div style="font-family:var(--display);font-weight:700;font-size:22px;color:${s ? zoneColor(s) : 'var(--text)'}">${esc(valueText + wordText)}</div>`
            + (s ? `<p>${esc(s.note)}</p>` : k === 'hip' ? '<p>Die Hüfte hat keinen eigenen Grenzwert – sie zählt für Bauch/Hüfte.</p>' : '')
            // the app's sheet: its axis around the values, the waist's goal lines, drawn in the dialog's own width
            + bands + chart(pts.map(q => ({ time: q.t, value: q.v })), s, {
                goals: C.History.goals(k, p), decimals: C.History.decimals(k), unit: s && s.unit ? s.unit : k === 'hip' ? 'cm' : '',
                width: Math.min(520, document.documentElement.clientWidth - 32) - 40
            })
            + (pts.length < 2 ? '<p>Verlauf erscheint ab der zweiten Messung.</p>' : '')
            + '<p style="font-size:12px">Orientierung, keine ärztliche Bewertung.</p>');
    }

    /**
     * The average bar over the fitness course (MainActivity.fitnessMean - Doc, 09.12.2026: "die Bar, so wie sie da
     * ist, oben drüber in bunt, aber als Durchschnitt von allen"): "Ø 7,4 fit" in the colour of the mean on the bar's
     * scale, how many weigh-ins it is made of, and the FITNESS card's ten segments lit up to the mean (the last one in
     * part). Points [{ value }] of all the person's weigh-ins with a score; '' for none.
     */
    function fitnessMean(all) {
        if (!all.length) return '';
        const mean = C.scoreMean(all), cols = scoreCols();
        const segs = Array.from({ length: 10 }, (_, i) => {
            const lit = Math.max(0, Math.min(1, mean - i)), c = rgb(C.scoreColor(i + 1, ...cols));
            return lit >= 1 ? `<i class="on" style="background:${c}"></i>`
                : lit > 0 ? `<i class="part" style="--c:${c};--p:${Math.round(lit * 100)}%"></i>` : `<i style="background:${c}"></i>`;
        }).join('');
        return `<div class="fmean"><div class="fmean-head"><span class="fmean-v" style="color:${rgb(C.scoreColor(mean, ...cols))}">${esc(C.scoreMeanLabel(mean))}</span>`
            + `<span class="fmean-of">${all.length === 1 ? 'aus 1 Messung' : 'aus allen ' + all.length + ' Messungen'}</span></div>`
            + `<div class="segs" role="img" aria-label="${esc(C.scoreNumber(mean))} von 10">${segs}</div></div>`;
    }

    /**
     * A chart of fitness scores (MainActivity.fitnessChart): the fixed scale 1 to 10 - a 6 always at the same height -,
     * each point and piece of line in its colour on the bar's red-to-green scale, whole scores bare ("8", a mean "7,4").
     */
    function fitnessOpt(more) {
        const cols = scoreCols();
        return Object.assign({ axis: [0.5, 10.5], marks: [1, 4, 7, 10], decimals: 0, fmt: C.scoreNumber,
            tint: v => rgb(C.scoreColor(v, ...cols)) }, more);
    }

    /**
     * The FITNESS card's sheet (MainActivity.openFitness, a tap on it like the tiles): the score of the weigh-in on the
     * card, the average bar over all weigh-ins, the course of the score over every weigh-in that has one (History.fitness,
     * the card's own function), the five steps with the card's marked, and the disclaimer.
     */
    function openFitness() {
        const p = D.profile(person), list = weighList();
        const points = C.History.fitness(list.map(asW), p);
        if (!points.length) return;
        const shownRow = list.find(r => r.measured_at === pickedWeigh) || list[0];
        const sc = shownRow ? C.score(asW(shownRow), p).score : 0;
        const cols = scoreCols();
        const levels = [10, 8, 6, 4, 2].map(top => {
            const here = sc === top || sc === top - 1;
            return `<li${here ? ' class="here"' : ''}><i style="background:${rgb(C.scoreColor(top, ...cols))}"></i>`
                + `<span>${esc(C.word(top))}${here ? '\u00a0\u00a0← jetzt' : ''}</span><span>${top - 1}–${top}</span></li>`;
        }).join('');
        dialog('Fitness', (sc > 0 ? `<div style="font-family:var(--display);font-weight:700;font-size:22px;color:${rgb(C.scoreColor(sc, ...cols))}">${esc(C.scoreLabel(sc))}</div>` : '')
            + `<div class="sec"><div class="label">DURCHSCHNITT</div><div style="margin-top:6px">${fitnessMean(points)}</div></div>`
            + `<div class="sec"><div class="label">VERLAUF</div>`
            + chart(points, null, fitnessOpt({ width: Math.min(520, document.documentElement.clientWidth - 32) - 40 }))
            + (points.length < 2 ? '<p>Verlauf erscheint ab der zweiten Messung.</p>' : '') + '</div>'
            + `<div class="sec"><div class="label">STUFEN</div><ul class="fit-levels">${levels}</ul></div>`
            + '<p style="font-size:12px">Orientierung, keine ärztliche Bewertung.</p>');
    }

    /**
     * The charts' background, to compare side by side (Doc, 03.12.2026, on the grey-green and grey-blue areas of the
     * Verlauf cards: "Irgendwie gefällt mir der Hintergrund nie"), chosen by the address: ?bg=1 no area of its own -
     * the card with fine grid lines; ?bg=2 the same grid, the zones only as a thin rail at the left edge; ?bg=3 the
     * same grid on one calm panel (--plot), no zone colours; ?bg=0 the zones as faint bands, as before.
     * Without the parameter 3 - Doc's choice (04.12.2026: "HG 3"); the others stay reachable by the address.
     * Only the drawing changes - values, axis, readout and lines stay.
     */
    const CHART_BG = (() => {
        const v = new URLSearchParams(location.search).get('bg');
        return ['0', '1', '2', '3'].includes(v) ? +v : 3;
    })();

    // what each chart was drawn from (points, scale, options), by its data-zoom number, so a click can draw it anew
    // big (zoomOpen); charts no longer on the page are forgotten now and then
    const zoomArgs = new Map();
    let zoomSeq = 0;
    function zoomKeep(pts, s, opt) {
        if (zoomArgs.size > 120) {
            for (const k of [...zoomArgs.keys()]) if (!document.querySelector(`[data-zoom="${k}"]`)) zoomArgs.delete(k);
        }
        zoomArgs.set(++zoomSeq, [pts, s, opt]);
        return zoomSeq;
    }

    /**
     * The course of a value as a small SVG line chart, drawn like the app's HistoryChart (the detail sheets and the
     * Verlauf tab alike): one calm panel behind the plot with a fine grid (CHART_BG, "HG 3"), three values on
     * the axis, goal lines with their labels at the right (solid: Doc does not like dashes), the points joined over
     * time (not across days without a measurement, History.joined), the newest one ringed, below as many dates as fit without touching (History.ticks - Doc, 02.12.2026: "ein
     * paar mehr Daten unten") and, from two points on, a row with lowest, highest, mean and change of the stretch.
     * It answers the pointer (chartPick below): every point carries its readout - day, value, change from the one
     * before. Points { time, value, label? }, oldest first.
     * opt: goals [{ value, label }], second (a second series in phi green under the first, e.g. the diastolic - the
     * readout and the row write both as "128/82"), secondWord (the second series is a thing of its own, named by this
     * word in the readout - the steps' "Ø 7 Tage" -, so no "a/b" and the row only for the first; an average, so a
     * stronger, smooth line over the first series, without dots), decimals (of
     * the axis values, as History.decimals), fmt (how a value
     * is written without its unit; decimals without), unit ("kg", "mmHg"; none without), width / height (the drawn size
     * in px, so text and dots are not stretched; 480 x 170 without), axis ([lo, hi]: a fixed y axis instead of one fitted
     * to the points) with marks (its values on the axis - the fitness scale 1, 4, 7, 10), tint (value -> colour: each
     * point and piece of line in the colour of its value, the line blending between two - the fitness course).
     * The background follows CHART_BG: one calm panel without zone colours ("HG 3"), ?bg=0/1/2 for the others.
     */
    function chart(pts, s, opt) {
        if (!pts.length) return '';
        const o = opt || {};
        const W = Math.max(160, Math.round(o.width || 480)), H = o.height || 170;
        const dec = o.decimals == null ? 1 : o.decimals, goals = o.goals || [];
        const second = o.second && o.second.length ? o.second : null;
        const sw = second && o.secondWord ? o.secondWord : null;
        const all = second ? pts.concat(second) : pts;
        const [lo, hi] = o.axis || C.History.yRange(all, goals, C.History.minSpan(dec));
        const num = v => C.fmt(v, dec), f = v => v.toFixed(1);
        const tint = o.tint || null;
        // the values on the axis: the fixed axis' own marks, else three spread over the range
        const marks = o.marks || [0, 1, 2].map(i => lo + (hi - lo) * (0.1 + 0.4 * i));
        const bg = CHART_BG, rail = bg === 2 && !!s;
        // room for the values at the left (10px Arial: a digit about 5.6px) and the dates below; the zone rail (?bg=2)
        // stands between the values and the plot, so they step 4px aside for it
        const L = Math.max(num(hi).length, num(lo).length, ...marks.map(m => num(m).length)) * 5.6 + (rail ? 14 : 10), R = W - 4, T = 4, B = H - 18;
        const w = R - L, h = B - T, r = 3.5, valueX = rail ? L - 8 : L - 4;
        const y = v => T + (hi - v) / (hi - lo) * h;
        let t0 = Infinity, t1 = -Infinity;
        for (const q of all) { t0 = Math.min(t0, q.time); t1 = Math.max(t1, q.time); }
        const x = t => (t1 === t0 ? L + w / 2 : L + r + (w - 2 * r) * (t - t0) / (t1 - t0));
        // the dates below: as many as fit (History.ticks); with a quiet background (?bg=1/2/3) each also gets a fine
        // vertical grid line, so the card carries a grid instead of a coloured area
        const perDay = t1 === t0 ? 0 : (w - 2 * r) / ((t1 - t0) / C.Trends.DAY_MS);
        const from = t1 === t0 ? t0 : t0 - r / perDay * C.Trends.DAY_MS;
        const monthW = Math.max(...C.History.MONTHS.map(m => textWidth(m + ' 2027')));
        const ticks = C.History.ticks(from, t1, perDay, textWidth('00.00.'), monthW, 12);
        const grid = (x1, x2, y1, y2) =>
            `<line x1="${f(x1)}" x2="${f(x2)}" y1="${f(y1)}" y2="${f(y2)}" stroke="var(--muted)" stroke-opacity=".2"/>`;
        let g = '';
        // ?bg=3: one calm panel behind the plot, a shade between card and page - no zone colours in the area
        if (bg === 3) g += `<rect x="${f(L)}" y="${f(T)}" width="${f(w)}" height="${f(h)}" rx="6" fill="var(--plot)"/>`;
        if (s) for (const b of s.bands) {
            const a = Math.max(b.from, lo), z = Math.min(b.to, hi);
            if (z <= a) continue;
            // as before: each zone a faint band across the plot
            if (bg === 0) g += `<rect x="${f(L)}" y="${f(y(z))}" width="${f(w)}" height="${f(y(a) - y(z))}" fill="${zoneVar(b.zone)}" opacity=".18"/>`;
            // ?bg=2: the zones only as a thin rail at the plot's left edge, the area itself stays the card
            else if (rail) g += `<rect x="${f(L - 5)}" y="${f(y(z) + 0.5)}" width="3" height="${f(Math.max(0, y(a) - y(z) - 1))}" rx="1.5" fill="${zoneVar(b.zone)}"/>`;
        }
        for (const v of marks) {
            g += grid(L, R, y(v), y(v)) + `<text x="${f(valueX)}" y="${f(y(v) + 3.3)}" text-anchor="end">${num(v)}</text>`;
        }
        if (bg) for (const tk of ticks) { const tx = x(tk.time); if (tx >= L && tx <= R) g += grid(tx, tx, T, B); }
        for (const gl of goals) {
            g += `<line x1="${f(L)}" x2="${f(R)}" y1="${f(y(gl.value))}" y2="${f(y(gl.value))}" stroke="var(--text)" stroke-opacity=".55"/>`
                + `<text class="goal" x="${f(R - 2)}" y="${f(y(gl.value) - 4)}" text-anchor="end">${esc(gl.label)}</text>`;
        }
        // a line leads from the point before to point i - never across a day without a measurement
        const linked = (ps, i) => i > 0 && i < ps.length && C.History.joined(ps[i - 1].time, ps[i].time);
        // the line through a series' points, a run of joined points at a time: straight from point to point, or for
        // a mean a smooth curve (History.tangents: never above or below its points)
        const trace = (ps, smooth) => {
            const px = ps.map(q => x(q.time)), py = ps.map(q => y(q.value));
            let d = '';
            for (let a = 0, b; a < ps.length; a = b) {
                for (b = a + 1; b < ps.length && linked(ps, b);) b++;
                d += 'M' + f(px[a]) + ',' + f(py[a]);
                const m = smooth ? C.History.tangents(px.slice(a, b), py.slice(a, b)) : null;
                for (let i = a + 1; i < b; i++) {
                    if (!m) { d += 'L' + f(px[i]) + ',' + f(py[i]); continue; }
                    const k = (px[i] - px[i - 1]) / 3;
                    d += 'C' + f(px[i - 1] + k) + ',' + f(py[i - 1] + m[i - 1 - a] * k) + ' ' + f(px[i] - k) + ','
                        + f(py[i] - m[i - a] * k) + ' ' + f(px[i]) + ',' + f(py[i]);
                }
            }
            return d;
        };
        // mean: a stronger, smooth line, dots only where no line touches the point
        const series = (ps, color, mean) =>
            `<path d="${trace(ps, mean)}" fill="none" stroke="${color}" stroke-width="${mean ? 3 : 2}" stroke-linejoin="round" stroke-linecap="round"/>`
            + ps.filter((q, i) => !mean || !(linked(ps, i) || linked(ps, i + 1))).map(q => `<circle cx="${f(x(q.time))}" cy="${f(y(q.value))}" r="${r}" fill="${color}"/>`).join('');
        // in the colours of its values: each piece of line a gradient from its start's colour to its end's
        const tinted = ps => {
            let defs = '', out = '';
            ps.forEach((q, i) => {
                if (!linked(ps, i)) return;
                const a = ps[i - 1], ca = tint(a.value), cb = tint(q.value);
                const x1 = f(x(a.time)), y1 = f(y(a.value)), x2 = f(x(q.time)), y2 = f(y(q.value));
                let stroke = cb;
                if (ca !== cb) {
                    const id = 'fg' + (++gradSeq);
                    defs += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">`
                        + `<stop offset="0" stop-color="${ca}"/><stop offset="1" stop-color="${cb}"/></linearGradient>`;
                    stroke = `url(#${id})`;
                }
                out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2" stroke-linecap="round"/>`;
            });
            return (defs ? `<defs>${defs}</defs>` : '') + out
                + ps.map(q => `<circle cx="${f(x(q.time))}" cy="${f(y(q.value))}" r="${r}" fill="${tint(q.value)}"/>`).join('');
        };
        if (second && !sw) g += series(second, 'var(--phi)');
        g += tint ? tinted(pts) : series(pts, 'var(--accent)');
        if (sw) g += series(second, 'var(--phi)', true);
        const newest = pts[pts.length - 1];
        g += `<circle cx="${f(x(newest.time))}" cy="${f(y(newest.value))}" r="${r + 2}" fill="none" stroke="var(--text)" stroke-width="2"/>`;
        // the dates below, each centred under its moment and kept inside the chart
        for (const tk of ticks) {
            const half = textWidth(tk.text) / 2, cx = Math.max(half + 1, Math.min(W - half - 1, x(tk.time)));
            g += `<text x="${f(cx)}" y="${H - 3}" text-anchor="middle">${tk.text}</text>`;
        }

        // what the pointer reads at each point: its day, its value (both series: "128/82"), the change from the one before
        const fv = o.fmt || num, unit = o.unit ? ' ' + o.unit : '', now = Date.now();
        const at2 = new Map((second || []).map(q => [q.time, q]));
        const pair = (a, b) => (b == null ? a : a + '/' + b);
        const signed = d => C.History.signed(d, fv);
        const read = pts.map((q, i) => {
            const q2 = at2.get(q.time), prev = pts[i - 1], next = pts[i + 1], p2 = prev && at2.get(prev.time);
            const crowded = (prev && C.History.sameDay(prev.time, q.time)) || (next && C.History.sameDay(next.time, q.time));
            const paired = !!q2 && !sw;   // one reading in two numbers ("128/82"), else the second line names its own
            return {
                x: +f(x(q.time)), y: +f(y(q.value)), y2: q2 ? +f(y(q2.value)) : null, col: tint ? tint(q.value) : null,
                d: C.History.tipDay(q.time, now, !!crowded),
                v: q.label || pair(fv(q.value), paired ? fv(q2.value) : null) + unit,
                s: q2 && sw ? sw + ' ' + fv(q2.value) + unit : '',
                c: prev ? pair(signed(q.value - prev.value), paired && p2 ? signed(q2.value - p2.value) : null) + unit + ' seit '
                    + (C.History.sameDay(prev.time, q.time) ? C.Times.clock(prev.time) : C.History.dayText(prev.time)) : ''
            };
        });
        g += '<g class="chart-hover" visibility="hidden"><line stroke="var(--text)" stroke-opacity=".45" stroke-width="1"/>'
            + '<circle class="h2" r="5.5" fill="var(--phi)" stroke="var(--card)" stroke-width="2"/>'
            + '<circle class="h1" r="5.5" fill="var(--accent)" stroke="var(--card)" stroke-width="2"/></g>';

        // the row under it: lowest, highest, mean and change of the stretch (both series side by side)
        let row = '';
        if (pts.length > 1) {
            const a = C.History.summary(pts), b = sw ? null : C.History.summary(second);
            const cell = (k, v) => `<div><span class="label">${k}</span><b>${esc(v)}</b></div>`;
            row = '<div class="cstats">' + cell('Min', pair(fv(a.min), b && fv(b.min))) + cell('Max', pair(fv(a.max), b && fv(b.max)))
                + cell('Ø', pair(fv(a.mean), b && fv(b.mean))) + cell('Änderung', pair(signed(a.change), b && signed(b.change))) + '</div>';
        }
        return `<div class="chart-box" data-zoom="${zoomKeep(pts, s, opt)}" data-chart="${esc(JSON.stringify({ w: W, h: H, t: T, b: B, p: read }))}">`
            + `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="height:${H}px" tabindex="0" role="img" `
            + `aria-label="Verlauf – mit den Pfeiltasten eine Messung wählen">${g}</svg><div class="chart-tip" hidden></div>${row}</div>`;
    }

    let gradSeq = 0;   // the tinted charts' gradients, one id each

    /** the width of a text in the charts' 10px Arial (their dates), measured once per text */
    const textWidth = (() => {
        const seen = new Map();
        let ctx = null;
        return t => {
            if (!seen.has(t)) {
                ctx = ctx || document.createElement('canvas').getContext('2d');
                ctx.font = '10px Arial, Helvetica, sans-serif';
                seen.set(t, ctx.measureText(t).width);
            }
            return seen.get(t);
        };
    })();

    // ---- the charts answer the pointer (Doc, 02.12.2026: "mach die Grafiken hover, interaktiv") --------------------

    /**
     * One set of listeners for every chart (they are drawn anew with each render): the pointer - a mouse moving, a
     * finger tapping or wiping across - snaps to the nearest measurement in time. A thin vertical line, the point
     * lifted (both series), a small readout beside it with the day, the value and the change from the measurement
     * before, always inside the chart; the card's big number shows the picked value meanwhile and springs back after.
     * A mouse lets go when it leaves the chart, a finger's pick stays until the next touch elsewhere (wiping up or down
     * scrolls the page and lets go). Keys on a focused chart: ← → to the neighbours, Pos1 / Ende, Esc.
     */
    let picked = null;   // { box, i, touch }
    const chartOf = el => (el && el.closest ? el.closest('.chart-box') : null);
    const chartData = box => box._d || (box._d = JSON.parse(box.dataset.chart));
    function nearestPoint(box, clientX) {
        const d = chartData(box), rect = box.querySelector('svg').getBoundingClientRect();
        const at = (clientX - rect.left) * d.w / rect.width;
        let best = 0;
        d.p.forEach((q, i) => { if (Math.abs(q.x - at) < Math.abs(d.p[best].x - at)) best = i; });
        return best;
    }
    function chartPick(box, i, touch) {
        if (picked && picked.box !== box) chartLetGo();
        const d = chartData(box), q = d.p[i], svg = box.querySelector('svg'), hov = svg.querySelector('.chart-hover');
        const line = hov.querySelector('line'), h1 = hov.querySelector('.h1'), h2 = hov.querySelector('.h2');
        line.setAttribute('x1', q.x); line.setAttribute('x2', q.x); line.setAttribute('y1', d.t); line.setAttribute('y2', d.b);
        h1.setAttribute('cx', q.x); h1.setAttribute('cy', q.y);
        h1.setAttribute('fill', q.col || 'var(--accent)');   // a tinted chart lifts the point in its own colour
        h2.setAttribute('visibility', q.y2 == null ? 'hidden' : 'inherit');
        if (q.y2 != null) { h2.setAttribute('cx', q.x); h2.setAttribute('cy', q.y2); }
        hov.setAttribute('visibility', 'visible');

        const tip = box.querySelector('.chart-tip');
        tip.replaceChildren();
        for (const [tag, cls, text] of [['span', 'd', q.d], ['b', '', q.v], ['span', 's', q.s], ['span', 'c', q.c]]) {
            if (!text) continue;
            const el = document.createElement(tag);
            if (cls) el.className = cls;
            el.textContent = text;
            tip.appendChild(el);
        }
        tip.hidden = false;
        // where the point stands in the box; the readout beside it (a finger: above it, out from under the finger)
        const br = box.getBoundingClientRect(), sr = svg.getBoundingClientRect();
        const sx = sr.width / d.w, sy = sr.height / d.h, ox = sr.left - br.left, oy = sr.top - br.top;
        const px = ox + q.x * sx, py = oy + Math.min(q.y, q.y2 == null ? q.y : q.y2) * sy;
        const tw = tip.offsetWidth, th = tip.offsetHeight, bw = box.clientWidth;
        const top0 = oy, top1 = oy + sr.height - th;
        let left, top;
        if (touch && py - th - 18 >= top0) {
            left = px - tw / 2;
            top = py - th - 18;
        } else {
            const gap = touch ? 26 : 14;
            left = px + gap + tw <= bw ? px + gap : px - gap - tw;
            top = py - th / 2;
        }
        tip.style.left = Math.max(0, Math.min(bw - tw, left)) + 'px';
        tip.style.top = Math.max(top0, Math.min(top1, top)) + 'px';

        const head = chartHead(box);
        if (head) {
            if (head.dataset.was == null) head.dataset.was = head.textContent;
            head.textContent = q.v;
            head.classList.add('picked');
        }
        picked = { box, i, touch };
    }
    function chartLetGo() {
        if (!picked) return;
        const box = picked.box;
        picked = null;
        const hov = box.querySelector('.chart-hover'), tip = box.querySelector('.chart-tip');
        if (hov) hov.setAttribute('visibility', 'hidden');
        if (tip) tip.hidden = true;
        const head = chartHead(box);
        if (head && head.dataset.was != null) {
            head.textContent = head.dataset.was;
            delete head.dataset.was;
            head.classList.remove('picked');
        }
    }
    /** the big number of the card a chart stands in (Verlauf), if any */
    function chartHead(box) {
        const host = box.closest('[data-chart-host]');
        return host ? host.querySelector('[data-chart-head]') : null;
    }
    document.addEventListener('pointerdown', e => {
        const box = chartOf(e.target);
        if (box && e.target.closest('svg')) chartPick(box, nearestPoint(box, e.clientX), e.pointerType !== 'mouse');
        else if (picked && picked.touch) chartLetGo();
    });
    document.addEventListener('pointermove', e => {
        const box = chartOf(e.target);
        if (box && e.target.closest('svg')) {
            if (e.pointerType === 'mouse' || (picked && picked.box === box)) {
                const i = nearestPoint(box, e.clientX);
                if (!picked || picked.box !== box || picked.i !== i) chartPick(box, i, e.pointerType !== 'mouse');
            }
        } else if (picked && !picked.touch && e.pointerType === 'mouse') chartLetGo();
    });
    document.addEventListener('pointerout', e => {
        if (picked && !picked.touch && e.pointerType === 'mouse' && !chartOf(e.relatedTarget)) chartLetGo();
    });
    // the page took over the finger (wiping up or down scrolls): let go
    document.addEventListener('pointercancel', () => { if (picked && picked.touch) chartLetGo(); });
    document.addEventListener('keydown', e => {
        const box = chartOf(e.target);
        if (!box || e.target.tagName.toLowerCase() !== 'svg') return;
        const n = chartData(box).p.length, cur = picked && picked.box === box ? picked.i : n;
        const to = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: n - 1 }[e.key];
        if (e.key === 'Escape') { chartLetGo(); return; }
        if (e.key === 'Enter' && !box.closest('#zoom')) { e.preventDefault(); zoomOpen(box); return; }
        if (to == null) return;
        e.preventDefault();
        chartPick(box, Math.max(0, Math.min(n - 1, to)), false);
    });
    document.addEventListener('focusout', e => { if (picked && !picked.touch && chartOf(e.target) === picked.box) chartLetGo(); });

    // ---- a chart big (Doc, 04.12.2026: "Wenn ich DocFit im Browser klicke auf dem Chart, soll der bitte ganz groß
    // werden") ------------------------------------------------------------------------------------------------------

    /**
     * A click or tap on any chart (Enter on a focused one) opens it big: a sheet over nearly the whole window - on a
     * phone the whole screen, upright or turned - with the card's name, its value (the readout shows the picked point
     * there as in the card), the line under it and the legend, the chart drawn anew for that size from the same values
     * (zoomArgs; not a stretched picture), with the same background and the same pointer and keys. The mouse still
     * reads the small charts by hovering; a finger's tap opens the big one, where the values are read. X, Esc, a click
     * beside the sheet or the browser's back closes it; turning the phone or resizing the window draws it anew.
     */
    let zoomFrom = null;   // [pts, s, opt] of the chart shown big
    function zoomOpen(box) {
        const a = zoomArgs.get(+box.dataset.zoom), z = $('zoom');
        if (!a || z.open) return;
        chartLetGo();
        // the card it stands in (Verlauf) or the sheet (a tile's course): name, value, the line under it, legend
        const host = box.closest('[data-chart-host]'), sheet = box.closest('.dlg');
        const title = host ? host.querySelector('.label') : sheet ? sheet.querySelector('h3 span') : null;
        const head = host && host.querySelector('[data-chart-head]');
        const under = host && host.querySelector('.hcard-under'), lg = host && host.querySelector('.lg');
        const above = host && host.querySelector('.fmean');   // the fitness card's average bar
        $('zoomBody').innerHTML = `<div class="zoom-top"><span class="label">${esc(title ? title.textContent : 'Verlauf')}</span>`
            + (head ? `<span class="hcard-v" data-chart-head>${esc(head.textContent)}</span>` : '')
            + `<button type="button" class="x" data-close aria-label="Schließen">${X}</button></div>`
            + (under ? under.outerHTML : '') + (above ? above.outerHTML : '') + '<div class="zoom-chart"></div>' + (lg ? lg.outerHTML : '');
        $('zoomBody').querySelector('[data-close]').onclick = () => z.close();
        zoomFrom = a;
        z.showModal();
        history.pushState({ docfitZoom: true }, '');   // the browser's back closes it
        zoomDraw();
    }
    /** the big chart for the room the sheet has: first at the room's height, then less by the row under it */
    function zoomDraw() {
        const slot = $('zoomBody').querySelector('.zoom-chart');
        if (!slot || !zoomFrom) return;
        if (picked && $('zoom').contains(picked.box)) chartLetGo();
        const [pts, s, opt] = zoomFrom;
        const draw = h => { slot.innerHTML = chart(pts, s, Object.assign({}, opt, { width: slot.clientWidth, height: h })); };
        const room = slot.clientHeight, first = Math.max(120, room);
        draw(first);
        draw(Math.max(120, first - (slot.scrollHeight - room)));
    }
    document.addEventListener('click', e => {
        const box = chartOf(e.target);
        if (box && e.target.closest('svg') && !box.closest('#zoom')) zoomOpen(box);
    });
    $('zoom').addEventListener('click', e => { if (e.target === $('zoom')) $('zoom').close(); });
    $('zoom').addEventListener('close', () => {
        if (picked && $('zoom').contains(picked.box)) chartLetGo();
        $('zoomBody').replaceChildren();
        zoomFrom = null;
        if (history.state && history.state.docfitZoom) history.back();
    });
    window.addEventListener('popstate', () => { if ($('zoom').open) $('zoom').close(); });
    window.addEventListener('resize', () => { if ($('zoom').open) zoomDraw(); });

    // ---- Blutdruck ------------------------------------------------------------------------------------------------

    const bpColor = i => (i <= 1 ? 'var(--phi)' : i === 2 ? 'var(--s-mid)' : 'var(--alarm)');

    function renderBp() {
        personChips($('bpPersons'), renderBp);
        const p = D.profile(person);
        $('bpTitle').textContent = 'MESSUNGEN · ' + p.name.toUpperCase();
        const box = $('readings');
        const list = D.list('bp', r => r.person === person);
        box.innerHTML = list.length ? '' : '<li class="empty">Noch keine Messung.</li>';
        for (const r of list) {
            const ci = C.Pressures.categoryIndex(r.sys, r.dia);
            const li = document.createElement('li');
            li.className = 'row';
            // the category in its colour first (a narrow window cuts the end of the line, never the category), where
            // it came from, a note at the end (whole on hover); the pulse small under the numbers (Doc, 30.11.2026), as
            // on the phone - its line stays when empty: every row alike
            li.innerHTML = `<div class="when"><b>${C.Times.day(r.measured_at)} · ${C.Times.clock(r.measured_at)}</b>`
                + `<span${r.note ? ` title="${esc(r.note)}"` : ''}><span class="bp-cat" style="color:${bpColor(ci)}">${esc(C.CATEGORIES[ci])}</span> · ${r.source === 'omron' ? 'Omron' : 'von Hand'}${r.note ? ' · ' + esc(r.note) : ''}</span></div>`
                + `<div class="num" style="color:${bpColor(ci)}">${r.sys}/${r.dia}<small>${r.pulse ? 'Puls ' + r.pulse : '&nbsp;'}</small></div>`
                + `<button type="button" class="x" aria-label="Löschen">${X}</button>`;
            li.querySelector('.x').onclick = () => {
                const gone = D.remove('bp', r.measured_at);
                offerUndo('Gelöscht: ' + r.sys + '/' + r.dia, () => D.put('bp', gone));
            };
            box.appendChild(li);
        }
    }

    $('bpAdd').onclick = () => {
        const now = new Date();
        const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
        dialog('Blutdruck eintragen', `
            <div class="two">
              <label class="fld"><span class="label">SYSTOLISCH</span><input id="bSys" inputmode="numeric" maxlength="3"></label>
              <label class="fld"><span class="label">DIASTOLISCH</span><input id="bDia" inputmode="numeric" maxlength="3"></label>
              <label class="fld"><span class="label">PULS</span><input id="bPulse" inputmode="numeric" maxlength="3"></label>
            </div>
            <label class="fld"><span class="label">WANN</span><input id="bWhen" type="datetime-local" value="${local}"></label>
            <label class="fld"><span class="label">NOTIZ (OPTIONAL)</span><input id="bNote" maxlength="${C.Pressures.NOTE_MAX}"></label>
            <div class="err" id="bErr"></div>
            <div class="acts"><button type="button" data-close>Abbrechen</button><button type="button" class="main" id="bSave">Speichern</button></div>`)
            .querySelectorAll('[data-close]').forEach(b => { b.onclick = () => $('dlg').close(); });
        const num = id => { const v = $(id).value.trim(); return /^\d{1,3}$/.test(v) ? +v : -1; };
        $('bSave').onclick = () => {
            const sys = num('bSys'), dia = num('bDia'), pulse = num('bPulse');
            const err = C.Pressures.check(sys, dia, pulse);
            if (err) { $('bErr').textContent = err; return; }
            let t = Date.parse($('bWhen').value);
            if (Number.isNaN(t)) t = Date.now();
            while (D.get('bp', t)) t += 1;   // the moment is the key: never over another reading
            const note = $('bNote').value.trim();
            D.put('bp', { measured_at: t, person, sys, dia, pulse, source: 'hand', note: note || null });
            $('dlg').close();
        };
        $('bSys').focus();
    };

    // ---- Blutzucker (Glucoses.java) ------------------------------------------------------------------------------

    const gluColor = c => (c === 'NORMAL' ? 'var(--phi)' : c === 'RAISED' ? 'var(--s-mid)' : c === 'HIGH' ? 'var(--alarm)' : 'var(--text)');

    function renderGlucose() {
        personChips($('gluPersons'), renderGlucose);
        const p = D.profile(person);
        $('gluTitle').textContent = 'MESSUNGEN · ' + p.name.toUpperCase();
        const box = $('glucoses');
        const list = D.list('glucose', r => r.person === person);
        box.innerHTML = list.length ? '' : '<li class="empty">Noch keine Messung.</li>';
        for (const r of list) {
            const G = C.Glucose, c = G.category(r.mg_dl, r.context), k = G.contextIndex(r.context), w = G.word(c);
            // the day with the time; where there are limits the reading's word in its colour first, then the context;
            // where it came from only when that tells something (every value is typed in so far); a note at the end
            // (whole on hover); both units, the mmol/L small under the mg/dL
            const head = (k >= 0 ? G.CONTEXT_WORDS[k] : '') + (r.source === 'hand' ? '' : ' · Messgerät');
            const li = document.createElement('li');
            li.className = 'row';
            li.innerHTML = `<div class="when"><b>${C.Times.day(r.measured_at)} · ${C.Times.clock(r.measured_at)}</b>`
                + `<span${r.note ? ` title="${esc(r.note)}"` : ''}>${w ? `<span class="bp-cat" style="color:${gluColor(c)}">${w}</span> · ` : ''}${esc(head)}${r.note ? ' · ' + esc(r.note) : ''}</span></div>`
                + `<div class="num" style="color:${gluColor(c)}">${r.mg_dl} mg/dL<small>${G.mmol(r.mg_dl)}</small></div>`
                + `<button type="button" class="x" aria-label="Löschen">${X}</button>`;
            li.querySelector('.x').onclick = () => {
                const gone = D.remove('glucose', r.measured_at);
                offerUndo('Gelöscht: ' + r.mg_dl + ' mg/dL', () => D.put('glucose', gone));
            };
            box.appendChild(li);
        }
    }

    /** one number - its unit found by itself (below 35 mmol/L, else mg/dL), a chip to override -, the context, time, note */
    $('gluAdd').onclick = () => {
        const G = C.Glucose;
        const now = new Date();
        const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
        let unit = 'mmol', fixed = false;
        let context = 0;   // always "nüchtern" to start with, like the app (Doc, 21.11.2026)
        dialog('Blutzucker eintragen', `
            <label class="fld"><span class="label">WERT</span><input id="gVal" inputmode="decimal" maxlength="6" placeholder="z. B. 5,6 oder 101"></label>
            <div class="chips" style="margin-top:8px" id="gUnit"></div>
            <p id="gBoth">&nbsp;</p>
            <div class="label" style="margin-top:12px">WANN GEMESSEN</div>
            <div class="chips grid2" style="margin-top:8px" id="gCtx"></div>
            <label class="fld"><span class="label">ZEIT</span><input id="gWhen" type="datetime-local" value="${local}"></label>
            <label class="fld"><span class="label">NOTIZ (OPTIONAL)</span><input id="gNote" maxlength="${G.NOTE_MAX}"></label>
            <div class="err" id="gErr2"></div>
            <div class="acts"><button type="button" data-close>Abbrechen</button><button type="button" class="main" id="gSave2">Speichern</button></div>`)
            .querySelectorAll('[data-close]').forEach(b => { b.onclick = () => $('dlg').close(); });
        const chips = (id, items, cur, pick) => {
            const box = $(id);
            box.innerHTML = '';
            items.forEach(([k, n]) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'chip kind' + (k === cur ? ' on' : '');
                b.style.flex = '1';
                b.textContent = n;
                b.onclick = () => pick(k);
                box.appendChild(b);
            });
        };
        const paintUnit = () => {
            chips('gUnit', [['mmol', 'mmol/L'], ['mgdl', 'mg/dL']], unit, k => { unit = k; fixed = true; paintUnit(); });
            const v = G.parse($('gVal').value);
            $('gBoth').textContent = Number.isNaN(v) || G.check(v, unit) ? '\u00a0' : '= ' + G.both(G.toMgdl(v, unit));
        };
        const paintCtx = () => chips('gCtx', G.CONTEXTS.map((c, i) => [i, G.CONTEXT_WORDS[i]]), context, k => { context = k; paintCtx(); });
        $('gVal').oninput = () => {
            const v = G.parse($('gVal').value);
            if (!fixed && !Number.isNaN(v)) unit = G.detectUnit(v);
            paintUnit();
        };
        paintUnit();
        paintCtx();
        $('gSave2').onclick = () => {
            const typed = G.parse($('gVal').value);
            const why = G.check(typed, unit);
            if (why) { $('gErr2').textContent = why; return; }
            let t = Date.parse($('gWhen').value);
            if (Number.isNaN(t)) t = Date.now();
            while (D.get('glucose', t)) t += 1;   // the moment is the key: never over another reading
            const note = $('gNote').value.trim();
            D.put('glucose', { measured_at: t, person, mg_dl: G.toMgdl(typed, unit), context: G.CONTEXTS[context], source: 'hand', note: note || null });
            $('dlg').close();
        };
        $('gVal').focus();
    };

    // ---- Fasten (fasting mode) --------------------------------------------------------------------------------------

    const F = C.Fasting;
    const asFast = r => ({ start: r.started_at, end: r.ended_at || null, planned: r.planned_days || 0 });
    const fastsOf = who => D.list('fast', r => r.person === who);
    const runningFast = who => fastsOf(who).find(r => !r.ended_at) || null;
    let historic = null, historicAsked = false;
    const levelColor = l => (l === 'RED' ? 'var(--alarm)' : l === 'ORANGE' ? 'var(--s-mid)' : '');

    function renderBanner() {
        const f = $('app').hidden ? null : runningFast(person);
        $('fastBanner').hidden = !f;
        if (f) {
            const two = people().filter(p => p.active).length > 1;
            $('fastBannerText').textContent = F.banner(asFast(f), Date.now()) + (two ? ' · ' + D.profile(person).name : '');
        }
    }
    $('fastBannerText').onclick = () => showTab('fast');
    $('fastEndBtn').onclick = () => { const f = runningFast(person); if (f) endFast(f); };
    setInterval(() => { renderBanner(); if (tab === 'fast') renderFast(); }, 60000);

    /** what a fast's days hold: the first weigh-in of the day, the first fasting glucose, the first blood pressure */
    function fastDays(r) {
        const f = asFast(r), now = Date.now();
        const inside = x => F.inside(f, x);
        const ws = D.list('weighing', x => x.person === r.person && inside(x.measured_at)).reverse();
        const gs = D.list('glucose', x => x.person === r.person && x.context === 'fasting' && inside(x.measured_at)).reverse();
        const bs = D.list('bp', x => x.person === r.person && inside(x.measured_at)).reverse();
        const first = (list, day) => list.find(x => F.localDay(x.measured_at) === day) || null;
        return F.days(f, now).map((day, i) => ({ n: i + 1, day, w: first(ws, day), g: first(gs, day), b: first(bs, day) }));
    }

    /** weight change against the first weigh-in of the fast, per fasting day - for the overlay */
    function weightLine(days) {
        const w0 = (days.find(d => d.w) || {}).w;
        if (!w0) return [];
        return days.filter(d => d.w).map(d => ({ n: d.n, v: (d.w.centi_kg - w0.centi_kg) / 100 }));
    }
    /** the same for the earlier fasts of Doc's workbook (docfit_fasting), once that document is there */
    function historicLines() {
        if (!historic || !historic.fasts || !historic.days) return [];
        return historic.fasts.map(h => {
            const pts = [];
            let w0 = null;
            for (let n = 1; n <= (h.days || 0); n++) {
                const d = new Date(h.start + 'T12:00:00');
                d.setDate(d.getDate() + n - 1);
                const day = historic.days[F.localDay(d.getTime())];
                const v = day && day.v ? day.v.weight : null;
                if (v == null) continue;
                if (w0 == null) w0 = v;
                pts.push({ n, v: v - w0 });
            }
            return { label: h.label || h.start, color: h.color || 'var(--muted)', pts };
        }).filter(l => l.pts.length > 1);
    }

    function overlay(series) {
        const all = series.flatMap(s => s.pts);
        if (all.length < 2) return '<p class="sub">Der Gewichtsverlauf erscheint ab dem zweiten Tag mit Wiegung.</p>';
        const W = 480, H = 170, L = 40, R = 8, T = 8, B = 18;
        const maxN = Math.max(2, ...all.map(p => p.n));
        let lo = Math.min(0, ...all.map(p => p.v)), hi = Math.max(0, ...all.map(p => p.v));
        if (hi - lo < 1) { lo -= .5; hi += .5; }
        const x = n => L + (n - 1) / (maxN - 1) * (W - L - R), y = v => T + (1 - (v - lo) / (hi - lo)) * (H - T - B);
        let g = `<line x1="${L}" x2="${W - R}" y1="${y(0).toFixed(1)}" y2="${y(0).toFixed(1)}" stroke="var(--line)"/>`;
        for (const s of series.slice().reverse()) {
            if (!s.pts.length) continue;
            const d = s.pts.map((p, i) => (i ? 'L' : 'M') + x(p.n).toFixed(1) + ',' + y(p.v).toFixed(1)).join(' ');
            g += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="${s.main ? 3 : 1.6}" opacity="${s.main ? 1 : .8}"/>`;
            if (s.main) g += s.pts.map(p => `<circle cx="${x(p.n).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="3" fill="${s.color}"/>`).join('');
        }
        const lab = v => (v > 0 ? '+' : '') + C.fmt(v, 1);
        return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${g}`
            + `<text x="2" y="${T + 8}">${lab(hi)} kg</text><text x="2" y="${H - B}">${lab(lo)} kg</text>`
            + `<text x="${L}" y="${H - 3}">Tag 1</text><text x="${W - R}" y="${H - 3}" text-anchor="end">Tag ${maxN}</text></svg>`
            + '<div class="lg">' + series.filter(s => s.pts.length).map(s => `<span><i style="background:${s.color}"></i>${esc(s.label)}</span>`).join('') + '</div>';
    }

    function fastCard(r, others) {
        const f = asFast(r), now = Date.now(), p = F.progress(f, now);
        const days = fastDays(r);
        const w0 = (days.find(d => d.w) || {}).w;
        const range = C.Times.day(r.started_at).slice(3) + (r.ended_at ? ' – ' + C.Times.day(r.ended_at).slice(3) : ' – läuft');
        const rows = days.slice().reverse().map(d => {
            const delta = w0 && d.w && d.w !== w0 ? ` <small>(${(d.w.centi_kg >= w0.centi_kg ? '+' : '') + C.fmt((d.w.centi_kg - w0.centi_kg) / 100, 2)})</small>` : '';
            const wt = d.w ? C.Times.kg(d.w.centi_kg / 100) + delta : '<small>–</small>';
            const gl = d.g ? `<span style="color:${levelColor(F.gluLevel(d.g.mg_dl))}">${d.g.mg_dl} mg/dL</span> <small>${C.Glucose.both(d.g.mg_dl).split(' · ')[0]}</small>` : '<small>–</small>';
            const bp = d.b ? `<span style="color:${levelColor(F.sysLevel(d.b.sys))}">${d.b.sys}/${d.b.dia}</span>${d.b.pulse ? ' <small>Puls ' + d.b.pulse + '</small>' : ''}` : '<small>–</small>';
            return `<tr><td>Tag ${d.n}<br><small>${C.Times.day(new Date(d.day + 'T12:00:00').getTime()).slice(0, 9)}</small></td><td>${wt}</td><td>${gl}</td><td>${bp}</td></tr>`;
        }).join('');
        // the safety hints, from the newest blood pressure and fasting glucose of a running fast
        const lastB = days.slice().reverse().find(d => d.b), lastG = days.slice().reverse().find(d => d.g);
        let safety = '';
        if (p.running) {
            const sl = lastB ? F.sysLevel(lastB.b.sys) : null, gl = lastG ? F.gluLevel(lastG.g.mg_dl) : null;
            if (sl) safety += `<div class="safety" style="color:${levelColor(sl)}">${sl === 'RED' ? 'Blutdruck sehr niedrig' : 'Blutdruck niedrig'} (sys ${lastB.b.sys}) – langsam aufstehen, genug trinken; bei Schwindel das Fasten beenden und ärztlich abklären.</div>`;
            if (gl) safety += `<div class="safety" style="color:${levelColor(gl)}">${gl === 'RED' ? 'Unterzucker-Bereich' : 'Zucker niedrig'} (${lastG.g.mg_dl} mg/dL) – ${gl === 'RED' ? 'etwas Zuckerhaltiges nehmen und das Fasten beenden.' : 'auf Zeichen von Unterzucker achten.'}</div>`;
        }
        const series = [{ label: 'dieses Fasten', color: 'var(--accent)', main: true, pts: weightLine(days) }]
            .concat(others.map((o, i) => ({ label: C.Times.day(o.started_at).slice(3), color: ['#9085e9', '#3987e5', '#d55181', '#199e70'][i % 4], pts: weightLine(fastDays(o)) })))
            .concat(historicLines());
        const head = p.running ? 'Tag ' + p.day + (p.planned ? ' von ' + p.planned : '') + ' · ' + p.hours + ' h'
            : days.length + (days.length === 1 ? ' Tag' : ' Tage') + (p.planned ? ' (geplant ' + p.planned + ')' : '');
        const el = document.createElement('div');
        el.className = 'fcard';
        el.innerHTML = `<h3><span>${esc(range)}</span><span style="color:var(--muted);font-family:var(--read);font-weight:400;font-size:13px">${esc(head)}</span></h3>`
            + (r.note ? `<div class="sub">${esc(r.note)}</div>` : '') + safety
            + `<div class="tbl-scroll"><table class="ftable"><thead><tr><th>TAG</th><th>GEWICHT</th><th>ZUCKER NÜCHTERN</th><th>BLUTDRUCK</th></tr></thead><tbody>${rows}</tbody></table></div>`
            + overlay(series)
            + `<div class="acts">${p.running ? '<button type="button" class="main" data-a="end">Fasten beenden</button>' : ''}<button type="button" data-a="edit">Ändern</button><button type="button" data-a="del">Löschen</button></div>`;
        el.querySelectorAll('[data-a]').forEach(b => {
            b.onclick = () => {
                if (b.dataset.a === 'end') endFast(r);
                if (b.dataset.a === 'edit') editFast(r);
                if (b.dataset.a === 'del') {
                    const gone = D.remove('fast', r.fast_id);
                    offerUndo('Fasten gelöscht', () => D.put('fast', gone));
                }
            };
        });
        return el;
    }

    function renderFast() {
        personChips($('fastPersons'), () => { renderFast(); renderBanner(); });
        const list = fastsOf(person);
        $('fastStart').hidden = !!list.find(r => !r.ended_at);
        const box = $('fastCards');
        box.innerHTML = '';
        if (!list.length) box.innerHTML = '<p class="empty">Noch kein Fasten. Alles, was du während eines Fastens misst – Gewicht, Zucker nüchtern, Blutdruck – gehört von selbst dazu.</p>';
        list.forEach(r => box.appendChild(fastCard(r, list.filter(o => o !== r && o.started_at < r.started_at))));
        if (!historicAsked) {
            historicAsked = true;
            D.historic().then(doc => { historic = doc; if (doc && tab === 'fast') renderFast(); });
        }
        if (historic && historic.fasts && historic.fasts.length && person === 0) {
            const old = document.createElement('div');
            old.innerHTML = '<div class="head"><h2>FRÜHERE FASTEN</h2></div><div class="old">'
                + historic.fasts.slice().sort((a, b) => String(a.start).localeCompare(String(b.start)))
                    .map(h => `<div style="--c:${esc(h.color || '#8a93a6')}"><b>${esc(h.label || h.start)}</b>${h.days} Tage${h.endSure === false ? ' · Ende nicht eingetragen' : ''}</div>`).join('') + '</div>';
            box.appendChild(old);
        }
    }

    function fastDialog(title, r, onSave) {
        const toLocal = t => { const d = new Date(t); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16); };
        dialog(title, `
            <label class="fld"><span class="label">BEGINN</span><input id="fStart" type="datetime-local" value="${toLocal(r ? r.started_at : Date.now())}"></label>
            ${r && r.ended_at ? `<label class="fld"><span class="label">ENDE</span><input id="fEnd" type="datetime-local" value="${toLocal(r.ended_at)}"></label>` : ''}
            <label class="fld"><span class="label">GEPLANTE TAGE (OPTIONAL)</span><input id="fDays" inputmode="numeric" maxlength="2" value="${r && r.planned_days ? r.planned_days : ''}"></label>
            <label class="fld"><span class="label">NOTIZ (OPTIONAL)</span><input id="fNote" maxlength="200" value="${esc(r && r.note ? r.note : '')}"></label>
            <p>Alles, was du in dieser Zeit misst, gehört von selbst zu diesem Fasten.</p>
            <div class="err" id="fErr"></div>
            <div class="acts"><button type="button" data-close>Abbrechen</button><button type="button" class="main" id="fSave">${r ? 'Speichern' : 'Fasten starten'}</button></div>`)
            .querySelectorAll('[data-close]').forEach(b => { b.onclick = () => $('dlg').close(); });
        $('fSave').onclick = () => {
            const start = Date.parse($('fStart').value);
            const end = $('fEnd') ? Date.parse($('fEnd').value) : null;
            const dv = $('fDays').value.trim();
            const days = dv ? +dv : 0;
            if (Number.isNaN(start)) { $('fErr').textContent = 'Bitte den Beginn eintragen.'; return; }
            if (end !== null && (Number.isNaN(end) || end < start)) { $('fErr').textContent = 'Das Ende liegt vor dem Beginn.'; return; }
            if (dv && !(/^\d{1,2}$/.test(dv) && days >= 1 && days <= 90)) { $('fErr').textContent = 'Geplante Tage zwischen 1 und 90.'; return; }
            onSave({ started_at: start, ended_at: end, planned_days: days || null, note: $('fNote').value.trim() || null });
            $('dlg').close();
        };
    }
    $('fastStart').onclick = () => fastDialog('Fasten starten', null, v => {
        // a UUID like the app's Fasts (its id never changes, also when the start is corrected)
        const id = window.crypto && crypto.randomUUID ? crypto.randomUUID() : 'w' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
        D.put('fast', Object.assign({ fast_id: id, person }, v, { ended_at: null }));
        renderBanner();
    });
    function editFast(r) {
        fastDialog('Fasten ändern', r, v => D.put('fast', Object.assign({}, r, v, r.ended_at ? {} : { ended_at: null })));
    }
    function endFast(r) {
        const now = Date.now();
        dialog('Fasten beenden', `<p>${esc(F.banner(asFast(r), now))} – jetzt beenden?</p>
            <div class="acts"><button type="button" data-close>Abbrechen</button><button type="button" class="main" id="fEndGo">Beenden</button></div>`)
            .querySelectorAll('[data-close]').forEach(b => { b.onclick = () => $('dlg').close(); });
        $('fEndGo').onclick = () => {
            D.put('fast', Object.assign({}, r, { ended_at: Math.max(now, r.started_at) }));
            $('dlg').close();
            renderBanner();
        };
    }

    // ---- Verlauf (Trends.java, MainActivity.refreshHist) -----------------------------------------------------------

    // the stretch of time, an index into Trends.RANGE_WORDS - 3 Monate to start with, then the last one chosen
    let histRange = (() => {
        const v = parseInt(ls.get(LS.hist, '1'), 10);
        return Number.isNaN(v) ? 1 : Math.max(0, Math.min(v, C.Trends.RANGE_WORDS.length - 1));
    })();
    let histWidth = 0;   // the width the charts were drawn for: drawn anew when the column gets narrower or wider

    /**
     * The "Verlauf" tab as on the phone: the person switch, the stretch of time (4 Wochen / 3 Monate / 1 Jahr / Alles)
     * and a card per value with its newest value and its course - Gewicht, Körperfett, Muskel (Doc, 09.12.2026: "ja,
     * Web auch"), Bauch (zones and goal lines as in the detail sheets), Blutdruck (systolic and diastolic in one
     * chart), Puls, Blutzucker nüchtern and, for the first person (the stopwatch and the phone's steps are Doc's, they
     * have no person), the steps per day (stepsCard), the times per exercise and the repetitions per set of the counted
     * exercises, one card per move. A card appears once its value was measured at all; a stretch without values says
     * so.
     */
    function renderHistory() {
        const host = $('histCards');
        if (!host) return;
        personChips($('histPersons'), renderHistory);
        const rb = $('histRanges');
        rb.innerHTML = '';
        C.Trends.RANGE_WORDS.forEach((word, i) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip kind' + (i === histRange ? ' on' : '');   // grey, chosen phi green - the app's paintPick
            b.textContent = word;
            b.onclick = () => { histRange = i; ls.set(LS.hist, String(i)); renderHistory(); };
            rb.appendChild(b);
        });

        const T = C.Trends, H = C.History, p = D.profile(person);
        const from = T.from(histRange, Date.now());
        const cards = [];
        const card = (title, ever, c) => {
            if (ever.length) cards.push(Object.assign({ title, scale: null, goals: [], second: null, decimals: 0, unit: '', fmt: null }, c));
        };
        const weigh = weighList().map(asW);   // newest first
        // the fitness score over time under the average bar of all the person's weigh-ins (Doc, 09.12.2026: "eine
        // Grafik mit dem Fitness-Level, wie der sich entwickelt"); the Ø under the chart is the chosen stretch's
        const fitAll = H.fitness(weigh, p), fitPts = T.since(fitAll, from);
        card('Fitness', fitAll, fitnessOpt({
            pts: fitPts, now: fitPts.length ? C.scoreLabel(fitPts[fitPts.length - 1].value) : '–', above: fitnessMean(fitAll)
        }));
        // fat and muscle side by side, as on the phone: both come from the scale's resistance
        for (const [k, title] of [['weight', 'Gewicht'], ['fat', 'Körperfett'], ['muscle', 'Muskelmasse'],
            ['waist', 'Bauch']]) {
            const ever = H.series(weigh, k, p), pts = T.since(ever, from), dec = H.decimals(k);
            card(title, ever, {
                pts, now: T.latest(pts, dec, H.unit(k)), decimals: dec, goals: H.goals(k, p), unit: H.unit(k),
                scale: weigh.length ? H.scale(weigh[0], k, p) : null   // the zones of the newest weigh-in
            });
        }
        const bp = D.list('bp', r => r.person === person);
        const sysEver = T.pressure(bp, T.SYS), sys = T.since(sysEver, from), dia = T.since(T.pressure(bp, T.DIA), from);
        card('Blutdruck', sysEver, {
            pts: sys, second: dia, legend: [['var(--accent)', 'Sys'], ['var(--phi)', 'Dia']], unit: 'mmHg',
            now: sys.length ? Math.round(sys[sys.length - 1].value) + '/' + Math.round(dia[dia.length - 1].value) + ' mmHg' : '–'
        });
        const pulseEver = T.pressure(bp, T.PULSE), pulse = T.since(pulseEver, from);
        card('Puls', pulseEver, { pts: pulse, now: T.latest(pulse, 0, '/min'), unit: '/min' });
        const gluEver = T.fastingGlucose(D.list('glucose', r => r.person === person)), glu = T.since(gluEver, from);
        card('Blutzucker nüchtern', gluEver, { pts: glu, now: T.latest(glu, 0, 'mg/dL'), unit: 'mg/dL' });
        if (person === 0) {
            const st = stepsCard(from, p);
            if (st) card('Schritte', st.ever, st);
        }
        if (person === 0) {
            const runs = D.list('run');
            for (const k of C.KINDS) {
                const ever = T.runs(runs, k), pts = T.since(ever, from);
                card(k + ' · Sekunden', ever, { pts, now: pts.length ? T.clock(pts[pts.length - 1].value) : '–', fmt: T.clock });
                // a counted exercise: the repetitions per set, one card per move, the newest set on top ("12 × 5 kg")
                for (const m of T.setMoves(runs, k)) {
                    const sets = T.sets(runs, k, m), shown = T.setsSince(sets, from);
                    card(m || k, sets, { pts: T.reps(shown), now: shown.length ? C.Sets.text(shown[shown.length - 1]) : '–', unit: 'Wdh.' });
                }
            }
        }

        // built anew; the column keeps its height meanwhile, so the page does not jump when it is scrolled down
        host.style.minHeight = host.offsetHeight + 'px';
        host.innerHTML = cards.length ? '' : '<p class="empty">Noch keine Werte – der Verlauf füllt sich mit jeder Messung.</p>';
        histWidth = host.clientWidth;
        for (const c of cards) {
            const el = document.createElement('div');
            el.className = 'card hcard';
            el.dataset.chartHost = '';   // its big number shows the point a finger or the mouse picks in the chart
            // under the head a small muted line where the head is full (the steps' kcal); a legend of [colour, word]
            el.innerHTML = `<div class="hcard-head"><span class="label">${esc(c.title)}</span><span class="hcard-v" data-chart-head>${esc(c.now)}</span></div>`
                + (c.under ? `<div class="hcard-under">${esc(c.under)}</div>` : '') + (c.above || '')
                + (c.pts.length ? '<div class="hcard-chart"></div>' : '<p class="hcard-none">Keine Werte in diesem Zeitraum.</p>')
                + (c.pts.length && c.legend
                    ? '<div class="lg">' + c.legend.map(([col, w]) => `<span><i style="background:${col}"></i>${esc(w)}</span>`).join('') + '</div>' : '');
            host.appendChild(el);
            const slot = el.querySelector('.hcard-chart');
            if (slot) slot.innerHTML = chart(c.pts, c.scale, { goals: c.goals, second: c.second, secondWord: c.secondWord,
                decimals: c.decimals, fmt: c.fmt, unit: c.unit, axis: c.axis, marks: c.marks, tint: c.tint,
                width: slot.clientWidth, height: 150 });
        }
        host.style.minHeight = '';
    }
    /**
     * The steps card of Verlauf, as the app's (MainActivity.refreshHist; Doc, 04.12.2026: the step counter online too):
     * the phone's steps per day (docfit_steps - the phone counts and syncs them, the web only reads), the
     * 7-day moving average "Ø 7 Tage (gleitend)" as a smooth second line (Trends.stepMeans: the seven days up to and
     * with each day, only days with steps, from the seventh day on), the goal 8.000 as a solid line; on top the newest day with its distance, under it its walking kcal at
     * the weight of that day - both from Doc's profile and weigh-ins, as on the phone (or what is missing for them).
     * The legend names the average's newest value. A finished day with 0 counts as not measured: a gap. Null without any step row.
     * Today's row is the phone's last Health Connect sum - it follows whenever DocFit is open on the phone.
     */
    function stepsCard(from, p) {
        const T = C.Trends, S = C.Steps;
        const days = D.list('steps').reverse().map(r => ({ day: r.day, steps: +r.steps || 0 }));   // oldest first
        if (!days.length) return null;
        const today = S.today(Date.now());
        const ever = T.steps(days, today, -1).filter(q => q.value > 0 || q.time >= S.midnight(today));
        const measured = new Set(ever.map(q => q.time));
        const pts = T.since(ever, from), means = T.since(T.stepMeans(days, today), from).filter(q => measured.has(q.time));
        const stepM = S.stepLength(p);
        let now = '–', under = '';
        if (pts.length) {
            const last = pts[pts.length - 1], n = Math.round(last.value), km = S.kmText(n, stepM);
            now = S.number(n) + (km ? ' · ' + km : '');
            const kg = S.weightOn(D.list('weighing', r => r.person === 0).map(asW), C.Fasting.localDay(last.time));
            under = S.kcalLabelled(n, stepM, kg) || S.kcalHint(stepM, kg);
        }
        const mean = means.length ? means[means.length - 1].value : -1;
        return {
            ever, pts, second: means.length ? means : null, secondWord: T.STEP_MEAN_WORD, now, under,
            goals: T.stepGoal(), decimals: 0, fmt: v => S.number(Math.round(v)),
            legend: [['var(--accent)', 'Tage'], ['var(--phi)', T.STEP_MEAN_LEGEND + (mean >= 0 ? ' ' + S.number(mean) : '')]]
        };
    }

    // the column narrower or wider (window, phone turned): the charts drawn anew for their width
    if ($('histCards') && window.ResizeObserver) new ResizeObserver(() => {
        const w = $('histCards').clientWidth;
        if (tab === 'history' && w && w !== histWidth) renderHistory();
    }).observe($('histCards'));

    // ---- settings -------------------------------------------------------------------------------------------------

    function theme() {
        const r = document.documentElement;
        return r.classList.contains('svp-light') ? 'light' : r.classList.contains('svp-grey') ? 'grey' : 'dark';
    }
    function setTheme(t) {
        const r = document.documentElement;
        r.classList.toggle('svp-light', t === 'light');
        r.classList.toggle('svp-grey', t === 'grey');
        ls.set('svp-theme', t);
        const m = document.querySelector('meta[name="theme-color"]');
        if (m) m.content = css('--bg');
        render();
    }

    $('gear').onclick = openSettings;
    function openSettings() {
        const ps = people();
        const body = dialog('Einstellungen', `
            <div class="sec"><button type="button" class="menu-row" id="sFast"><span>Fasten</span><span style="color:var(--muted)">›</span></button></div>
            <div class="sec"><div class="label">FARBSCHEMA</div><div class="chips" style="margin-top:8px" id="sTheme"></div></div>
            <div class="sec"><div class="label">PERSONEN</div><div class="chips" style="margin-top:8px" id="sPeople"></div>
              <p id="sPeopleHint">Aus: nicht im Umschalter – die Daten bleiben gespeichert.</p></div>
            <div class="sec"><div class="label">PROFIL</div><div class="chips" style="margin-top:8px" id="sProfiles"></div></div>
            <div class="sec"><div class="label">MESSMETHODE</div><p>Die Waage misst Gewicht und den Widerstand zwischen den Füßen. Daraus geschätzt: Körperfett nach Jebb 2000 (Fuß-zu-Fuß-Waagen), Wasser als 73 % der fettfreien Masse, Muskel nach Janssen 2000 (eine Schätzung), Fitness nach Gallagher 2000 und ACE. Zur Kontrolle das Körperfett aus BMI, Alter und Geschlecht (Gallagher 2000): mehr als 8 Punkte auseinander heißt unplausibel. Dieselben Formeln wie in der App.</p></div>
            <div class="sec"><div class="label">KONTO</div><p>Angemeldet als ${esc(auth.whoami() || '–')}. Die Werte liegen in deiner privaten Supabase-Ablage – dieselbe wie die der App.</p>
              <div class="acts" style="justify-content:flex-start"><button type="button" id="sLogout">Abmelden (alle Seiten mit diesem Login)</button></div></div>`);
        body.querySelector('#sFast').onclick = () => { $('dlg').close(); showTab('fast'); };
        const th = body.querySelector('#sTheme');
        [['dark', 'Blau'], ['grey', 'Grau'], ['light', 'Hell']].forEach(([k, n]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip pick' + (theme() === k ? ' on' : '');
            b.textContent = n;
            b.style.flex = '1';
            b.onclick = () => { setTheme(k); openSettings(); };
            th.appendChild(b);
        });
        const pe = body.querySelector('#sPeople');
        ps.forEach(p => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip person' + (p.active ? ' on' : '');
            b.textContent = p.name;
            b.onclick = () => {
                const onCount = people().filter(x => x.active).length;
                if (p.active && onCount <= 1) { body.querySelector('#sPeopleHint').textContent = 'Mindestens eine Person bleibt an.'; return; }
                putProfile(p.i, { active: !p.active });
                openSettings();
            };
            pe.appendChild(b);
        });
        const pr = body.querySelector('#sProfiles');
        ps.forEach(p => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'chip';
            b.style.flex = '1';
            b.textContent = p.name + ' …';
            b.onclick = () => editProfile(p.i);
            pr.appendChild(b);
        });
        body.querySelector('#sLogout').onclick = () => {
            auth.storeSession(null);
            $('dlg').close();
            location.reload();
        };
    }

    function putProfile(i, change) {
        const cur = D.get('profile', i) || { person: i, name: null, height_cm: null, birth_year: null, sex: null, active: true };
        D.put('profile', Object.assign({}, cur, change, { person: i }));
    }

    function editProfile(i) {
        const p = D.profile(i), raw = D.get('profile', i) || {};
        const year = new Date().getFullYear();
        dialog('Profil · ' + p.name, `
            ${i === 0 ? '' : `<label class="fld"><span class="label">NAME</span><input id="pName" maxlength="40" value="${esc(raw.name || '')}"></label>`}
            <div class="two">
              <label class="fld"><span class="label">GRÖSSE IN CM</span><input id="pHeight" inputmode="numeric" maxlength="3" value="${p.heightCm || ''}"></label>
              <label class="fld"><span class="label">GEBURTSJAHR</span><input id="pYear" inputmode="numeric" maxlength="4" value="${p.birthYear || ''}"></label>
            </div>
            <div class="label" style="margin-top:12px">GESCHLECHT</div>
            <div class="chips" style="margin-top:8px" id="pSex"></div>
            <div class="err" id="pErr"></div>
            <div class="acts"><button type="button" data-close>Abbrechen</button><button type="button" class="main" id="pSave">Speichern</button></div>`)
            .querySelectorAll('[data-close]').forEach(b => { b.onclick = () => $('dlg').close(); });
        let sex = p.sex;
        const box = $('pSex');
        const paint = () => {
            box.innerHTML = '';
            [['m', 'männlich'], ['w', 'weiblich']].forEach(([k, n]) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'chip pick' + (sex === k ? ' on' : '');
                b.style.flex = '1';
                b.textContent = n;
                b.onclick = () => { sex = sex === k ? '' : k; paint(); };
                box.appendChild(b);
            });
        };
        paint();
        $('pSave').onclick = () => {
            const h = $('pHeight').value.trim(), y = $('pYear').value.trim();
            const hv = h ? +h : 0, yv = y ? +y : 0;
            if (h && !(/^\d+$/.test(h) && hv >= 100 && hv <= 250)) { $('pErr').textContent = 'Größe zwischen 100 und 250 cm.'; return; }
            if (y && !(/^\d{4}$/.test(y) && yv >= 1900 && yv <= year)) { $('pErr').textContent = 'Geburtsjahr vierstellig, zwischen 1900 und ' + year + '.'; return; }
            const change = { height_cm: hv || null, birth_year: yv || null, sex: sex || null };
            if (i > 0) { const n = $('pName').value.trim(); change.name = n || null; }
            putProfile(i, change);
            $('dlg').close();
        };
    }
    $('profileBtn').onclick = () => editProfile(person);

    // ---- start ----------------------------------------------------------------------------------------------------

    function render() {
        if ($('app').hidden) return;
        if (tab === 'watch') { renderKinds(); renderWatch(); renderRuns(); }
        if (tab === 'steps') renderSteps();
        if (tab === 'scale') renderScale();
        if (tab === 'bp') renderBp();
        if (tab === 'glucose') renderGlucose();
        if (tab === 'history') renderHistory();
        if (tab === 'fast') renderFast();
        renderBanner();
    }

    D.onChange(render);
    D.onStatus(s => {
        const el = $('state');
        el.textContent = s.text;
        el.className = 'state' + (s.kind ? ' ' + s.kind : '');
    });

    async function showApp() {
        $('gate').hidden = true;
        $('state').textContent = 'lädt …';
        try {
            await D.load();
        } catch (e) {
            $('state').textContent = e.message;
            $('state').className = 'state err';
            if (/Zugriff|abgelaufen|angemeldet/.test(e.message)) { $('gate').hidden = false; return; }
        }
        $('state').textContent = '';
        $('app').hidden = false;
        $('tabs').hidden = false;
        $('gear').hidden = false;
        showTab(tab);
        // what the phone did meanwhile: on focus and every minute while the page is visible
        const pull = () => { if (document.visibilityState === 'visible') D.pull().catch(() => { }); };
        document.addEventListener('visibilitychange', pull);
        window.addEventListener('focus', pull);
        window.addEventListener('online', () => D.flush());
        setInterval(pull, 60000);
    }

    $('loginBtn').onclick = () => auth.loginDialog(showApp, 'Anmelden für DocFit');
    if (auth.hasSession()) showApp(); else $('gate').hidden = false;
})();
