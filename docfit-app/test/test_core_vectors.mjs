// The web's DocFit core (HTML/docfit/docfit-core.js) against the app's shared test values (core-vectors.json, written
// by CoreVectorsTest.java from made-up people): every body value, fitness score, tile zone, girth ratio, stopwatch
// text, blood-pressure category, blood-glucose reading, fasting day / banner / hint, the charts' dates, readout days
// and summaries, and the steps card (points per day, Tagesdurchschnitt, distance, kcal) must come out the same as on
// the phone.
//     node docfit-app/test/test_core_vectors.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const C = require(join(here, '../../HTML/docfit/docfit-core.js'));
const V = JSON.parse(readFileSync(join(here, 'core-vectors.json'), 'utf8'));

let checks = 0, fails = 0;
function same(path, want, got) {
    checks++;
    if (want === null || got === null || want === undefined || got === undefined) {
        if (!(want == null && got == null)) fail(path, want, got);
        return;
    }
    if (typeof want === 'number' && typeof got === 'number') {
        if (Math.abs(want - got) > 1e-9) fail(path, want, got);
        return;
    }
    if (typeof want === 'object') {
        for (const k of Object.keys(want)) same(path + '.' + k, want[k], got[k]);
        if (!Array.isArray(want)) for (const k of Object.keys(got)) if (!(k in want)) fail(path + '.' + k, undefined, got[k]);
        return;
    }
    if (want !== got) fail(path, want, got);
}
function fail(path, want, got) {
    fails++;
    if (fails <= 20) console.log('FAIL', path, 'app:', JSON.stringify(want), 'web:', JSON.stringify(got));
}
const nn = v => (Number.isNaN(v) ? null : v);
function scale(s) {
    if (!s) return null;
    return {
        min: s.min, max: s.max, value: nn(s.value), note: s.note, unit: s.unit, decimals: s.decimals,
        bands: s.bands.map((b, i) => ({ from: b.from, to: b.to, zone: b.zone, word: b.word, span: s.span(i) })),
        zone: s.zone(), word: s.word(), at: s.hasValue() ? s.at(s.value) : null
    };
}

for (const [i, c] of V.body.entries()) {
    const p = { heightCm: c.in.heightCm, birthYear: c.in.birthYear, sex: c.in.sex };
    const w = { time: c.in.time, centiKg: c.in.centiKg, ohm: c.in.ohm };
    const bc = C.body(w, p);
    const fit = C.score(w, p);
    const age = C.Profile.ageIn(p, new Date(w.time).getFullYear());
    same('body[' + i + ']', c.out, {
        bmi: nn(bc.bmi), fat: nn(bc.fatPercent), water: nn(bc.waterPercent), muscle: nn(bc.muscleKg),
        gallagher: nn(bc.gallagherPercent), implausible: bc.fatImplausible, score: fit.score,
        scoreWord: C.word(fit.score), scoreText: fit.text,
        fatScale: scale(C.Ranges.fat(bc.fatPercent, p.sex, age)),
        waterScale: scale(C.Ranges.water(bc.waterPercent, p.sex)),
        muscleScale: scale(C.Ranges.muscle(bc.muscleKg, p.heightCm, p.sex)),
        bmiScale: scale(Number.isNaN(bc.bmi) ? null : C.Ranges.bmi(bc.bmi)),
        weightScale: scale(C.Ranges.weight(w.centiKg / 100, p.heightCm))
    });
}
for (const [i, c] of V.girths.entries()) {
    const whtr = C.Girths.waistToHeight(c.in.waistMm, c.in.heightCm), whr = C.Girths.waistToHip(c.in.waistMm, c.in.hipMm);
    same('girths[' + i + ']', c.out, {
        whtr, whr, waistCm: C.Girths.cm(c.in.waistMm), whtrText: C.Girths.ratio(whtr),
        waistScale: scale(C.Ranges.waist(c.in.waistMm, c.in.sex)),
        whtrScale: scale(C.Ranges.waistToHeight(whtr)),
        whrScale: scale(C.Ranges.waistToHip(whr, c.in.sex))
    });
}
for (const [i, c] of V.parseMm.entries()) same('parseMm[' + i + '] ' + JSON.stringify(c.in), c.out, C.Girths.parseMm(c.in));
for (const [i, c] of V.duration.entries()) same('duration[' + i + ']', c.out, C.Times.duration(c.in));
for (const [i, c] of V.bp.entries()) {
    same('bp[' + i + ']', c.out, C.Pressures.category(c.in[0], c.in[1]));
    same('bpCheck[' + i + ']', c.check, C.Pressures.check(c.in[0], c.in[1], 64));
}

const G = C.Glucose;
for (const [i, c] of V.glucose.entries()) {
    same('glucose[' + i + ']', { category: c.category, both: c.both }, { category: G.category(c.mgdl, c.context), both: G.both(c.mgdl) });
}
for (const [i, c] of V.glucoseTyped.entries()) {
    const v = G.parse(c.in);
    const unit = Number.isNaN(v) ? 'mmol' : G.detectUnit(v);
    const why = G.check(v, unit);
    same('glucoseTyped[' + i + '] ' + JSON.stringify(c.in), c, {
        in: c.in, value: Number.isNaN(v) ? null : v, unit, check: why,
        mgdl: why === null ? G.toMgdl(v, unit) : null,
        mgdlAsMmol: why === null ? G.toMgdl(v, unit === 'mmol' ? 'mgdl' : 'mmol') : null
    });
}

for (const [i, c] of V.fasts.entries()) {
    const f = { start: c.start, end: null, planned: c.planned };
    same('fasts[' + i + ']', { day: c.day, hours: c.hours, banner: c.banner },
        { day: C.Fasting.dayOf(f, c.now), hours: C.Fasting.hours(f, c.now), banner: C.Fasting.banner(f, c.now) });
}
for (const [i, c] of V.fastSafety.entries()) same('fastSafety[' + i + ']', c.level, C.Fasting.safety(c.sys, c.glu));

const H = C.History;
for (const [i, c] of V.ticks.entries()) same('ticks[' + i + ']', c.out, H.ticks(c.from, c.to, c.perDay, 30, 26, 12));
for (const [i, c] of V.tipDays.entries()) same('tipDays[' + i + ']', c.out, H.tipDay(c.t, c.now, c.clock));
for (const [i, c] of V.summaries.entries()) {
    const sum = H.summary(c.in.map((v, k) => ({ time: k, value: v })));
    same('summaries[' + i + ']', c, {
        in: c.in, min: sum.min, max: sum.max, mean: sum.mean, change: sum.change,
        signedOne: H.signed(sum.change, v => C.fmt(v, 1)), signedWhole: H.signed(sum.change, v => C.fmt(v, 0)),
        signedClock: H.signed(sum.change, C.Trends.clock)
    });
}

// the steps card of Verlauf: points per day, the 7-day moving average, goal line, distance, walking kcal, weight of the day
const S = C.Steps, ST = V.steps;
for (const [i, c] of ST.series.entries()) {
    const days = c.days.map(d => ({ day: d.day, steps: d.steps }));
    if (c.weekMeans) {
        const by = Object.fromEntries(days.map(d => [d.day, d.steps]));
        for (const [k, m] of c.weekMeans.entries()) same('steps.series[' + i + '].weekMeans[' + k + ']', m.mean, S.weekMean(by, m.day));
        continue;
    }
    const pts = C.Trends.steps(days, c.today, c.live), means = C.Trends.stepMeans(days, c.today);
    same('steps.series[' + i + '].points', c.points, pts);
    same('steps.series[' + i + '].means', c.means, means);
    same('steps.series[' + i + '].lengths', [c.points.length, c.means.length], [pts.length, means.length]);
}
// the mean over all days and the gaps in the charts' lines (the same cases as StepsTest / HistoryTest)
same('steps.allMean', 6000, S.allMean({ '2026-12-25': 3000, '2026-12-24': 6000, '2026-12-23': 0, '2026-11-15': 9001 }));
same('steps.allMean none', -1, S.allMean(new Map()));
// how many days that mean is over ("Ø 7.420 · 41 Tage", the same cases as StepsTest)
same('steps.allDays', 3, S.allDays({ '2026-12-25': 3000, '2026-12-24': 6000, '2026-12-23': 0, '2026-11-15': 9001 }));
same('steps.allDays none', [0, 0, 1], [S.allDays(new Map()), S.allDays({ '2026-12-25': 0, '2026-12-24': null }),
    S.allDays(new Map([['2026-12-25', 12]]))]);
same('steps.daysText', ['1 Tag', '2 Tage', '41 Tage', '1.000 Tage'], [1, 2, 41, 1000].map(S.daysText));
same('steps.meanNames', ['⌀ 7 Tage (gleitend)', '⌀ 7 Tage'], [C.Trends.STEP_MEAN_LEGEND, C.Trends.STEP_MEAN_WORD]);
// the moving average's smooth line: the same slopes as the app's History.tangents
for (const [i, c] of ST.tangents.entries()) same('tangents[' + i + ']', c.m, H.tangents(c.x, c.y));
same('tangents count', 6, ST.tangents.length);
const at = (m, d, h) => new Date(2026, m - 1, d, h).getTime();
same('joined', [true, true, false, true], [H.joined(at(12, 24, 7), at(12, 24, 21)), H.joined(at(12, 23, 1), at(12, 24, 23)),
    H.joined(at(12, 22, 23), at(12, 24, 1)), H.joined(at(10, 25, 0), at(10, 26, 0))]);
same('steps.goal', ST.goal, C.Trends.stepGoal());
same('steps.goalSteps', ST.goalSteps, S.GOAL);
same('steps.reached', ST.reached, [S.reached(7999), S.reached(8000)]);
same('steps.ofGoal', ST.ofGoal, [S.ofGoal(0), S.ofGoal(7990), S.ofGoal(8000), S.ofGoal(20000)]);
for (const [i, c] of ST.texts.entries()) {
    const stepM = S.stepLength({ heightCm: c.heightCm, sex: c.sex });
    same('steps.texts[' + i + ']', c, {
        heightCm: c.heightCm, sex: c.sex, steps: c.steps, kg: c.kg, stepM, km: S.km(c.steps, stepM),
        kmText: S.kmText(c.steps, stepM), kcal: S.kcal(c.steps, stepM, c.kg), kcalText: S.kcalText(c.steps, stepM, c.kg),
        kcalLabelled: S.kcalLabelled(c.steps, stepM, c.kg), kcalHint: S.kcalHint(stepM, c.kg)
    });
}
for (const [i, c] of ST.numbers.entries()) same('steps.numbers[' + i + ']', c.out, S.number(c.in));
for (const [i, c] of ST.weightOn.entries()) same('steps.weightOn[' + i + '] ' + c.day, c.kg, S.weightOn(ST.weighIns, c.day));

console.log(`${checks} Vergleiche, ${fails} Abweichungen`);
process.exit(fails ? 1 : 0);
