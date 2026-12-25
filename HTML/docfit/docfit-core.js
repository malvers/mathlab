/*
 * DocFit core for the web - the SAME formulas as the Android app (docfit-app/android/.../docfit): BodyComposition,
 * FitnessScore, Ranges, Girths, Times, Pressures, ScoreBar, History and Trends (the "Verlauf" tab's series).
 * Doc, 20.11.2026: "DocFit im Web = identisch zum Phone".
 *
 * Kept identical by shared test values: CoreVectorsTest.java computes a grid of made-up people with the app's classes
 * into docfit-app/test/core-vectors.json, and docfit-app/test/test_core_vectors.mjs checks this file against it
 * (`node docfit-app/test/test_core_vectors.mjs`). Change a formula on the phone -> regenerate the file -> follow here.
 *
 * Every function mirrors its Java counterpart line by line (same order of operations, so the same doubles):
 * - body fat: Jebb 2000 (foot-to-foot, height in METRES), water 0.73 x fat-free mass, muscle Janssen 2000 (an
 *   estimate), BMI; plausibility against Gallagher 2000 (more than 8 points apart or below essential fat);
 * - fitness score 1-10 after Gallagher 2000 + ACE; tile zones (Ranges); WHtR / WHR (Girths); ESH categories;
 * - the steps per day from the phone (Steps: Tagesdurchschnitt, distance, walking kcal; Trends.steps for Verlauf).
 * Plain script, no dependencies: in the page it is window.DocFitCore, in node module.exports.
 */
(function (root) {
    'use strict';

    const MIN_HEIGHT = 100, MAX_HEIGHT = 250, MIN_YEAR = 1900;
    const MIN_OHM = 150, MAX_OHM = 1500;
    const MAX_GAP = 8, ESSENTIAL_WOMEN = 13, ESSENTIAL_MEN = 5;
    const BMI_UNDER = 18.5, BMI_OBESE = 30, BMI_OVER = 25;
    const SMI_LOW_MEN = 8.50, SMI_LOW_WOMEN = 5.75;
    const SMI_GOOD_MEN = 10.76, SMI_GOOD_WOMEN = 6.76;
    const WATER_MEN_LOW = 50, WATER_MEN_HIGH = 65, WATER_WOMEN_LOW = 45, WATER_WOMEN_HIGH = 60;
    const WAIST_MEN = 94, WAIST_MEN_HIGH = 102, WAIST_WOMEN = 80, WAIST_WOMEN_HIGH = 88;
    const WHTR_INCREASED = 50, WHTR_HIGH = 60, WHR_MEN = 90, WHR_WOMEN = 85;
    const GIRTH_MIN_MM = 500, GIRTH_MAX_MM = 2000;
    const WORDS = ['grottenschlecht', 'ausbaufähig', 'solide', 'fit', 'Top-Athlet'];
    const HINT_PROFILE = 'Fitness-Einordnung erst mit vollständigem Profil.';
    const HINT_FAT = 'Fitness-Einordnung erst, wenn die Waage Körperfett misst.';
    const HINT_IMPLAUSIBLE = 'Körperfett unplausibel – bitte noch einmal wiegen, barfuß und still stehen.';
    const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

    // ---- small helpers (Java's String.format(Locale.GERMANY, ...), Math.round, Math.nextUp) ----------------------

    /** "%.<d>f" with a decimal comma - exact half-up like Java's Formatter */
    const fmt = (v, d) => v.toFixed(d).replace('.', ',');
    const pad2 = n => (n < 10 ? '0' : '') + n;
    /** Java's Math.round(double): floor(x + 0.5) */
    const jround = x => Math.floor(x + 0.5);
    const tenth = v => (Number.isNaN(v) ? v : jround(v * 10) / 10);
    function nextUp(x) {
        if (Number.isNaN(x) || x === Infinity) return x;
        if (x === 0) return Number.MIN_VALUE;
        const b = new DataView(new ArrayBuffer(8));
        b.setFloat64(0, x);
        let hi = b.getUint32(0), lo = b.getUint32(4);
        if (x > 0) { lo = (lo + 1) >>> 0; if (lo === 0) hi = (hi + 1) >>> 0; }
        else { if (lo === 0) hi = (hi - 1) >>> 0; lo = (lo - 1) >>> 0; }
        b.setUint32(0, hi); b.setUint32(4, lo);
        return b.getFloat64(0);
    }
    const known = sex => sex === 'm' || sex === 'w';

    // ---- Times ----------------------------------------------------------------------------------------------------

    const Times = {
        /** stopwatch: "mm:ss", from an hour "h:mm:ss", seconds cut */
        duration(ms) {
            if (ms < 0) ms = 0;
            const s = Math.floor(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60);
            return h > 0 ? h + ':' + pad2(m % 60) + ':' + pad2(s % 60) : pad2(m) + ':' + pad2(s % 60);
        },
        day(when) {
            const d = new Date(when);
            return DAYS[d.getDay()] + ' ' + pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + d.getFullYear();
        },
        clock(when) {
            const d = new Date(when);
            return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
        },
        kg: kg => (Number.isNaN(kg) ? '–' : fmt(kg, 2) + ' kg'),
        one: (v, unit) => (Number.isNaN(v) ? '–' : fmt(v, 1) + (unit === '' ? '' : ' ' + unit))
    };

    // ---- Profile --------------------------------------------------------------------------------------------------

    /** { heightCm, birthYear, sex: 'm' | 'w' | '' } - 0 / '' = not entered */
    const Profile = {
        hasHeight: p => p.heightCm >= MIN_HEIGHT && p.heightCm <= MAX_HEIGHT,
        complete: p => Profile.hasHeight(p) && p.birthYear >= MIN_YEAR && known(p.sex),
        ageIn: (p, year) => (p.birthYear >= MIN_YEAR ? year - p.birthYear : 0)
    };

    // ---- BodyComposition ------------------------------------------------------------------------------------------

    const isMeasured = ohm => ohm >= MIN_OHM && ohm <= MAX_OHM;
    const plausible = (v, min, max) => (v > min && v < max ? v : NaN);

    function gallagher(bmi, age, male) {
        const sx = male ? 1 : 0;
        return 64.5 - 848 / bmi + 0.079 * age - 16.4 * sx + 0.05 * sx * age + 39.0 * sx / bmi;
    }

    function implausible(fat, gal, male) {
        if (Number.isNaN(fat)) return false;
        return fat < (male ? ESSENTIAL_MEN : ESSENTIAL_WOMEN) || (!Number.isNaN(gal) && Math.abs(fat - gal) > MAX_GAP);
    }

    /** { bmi, fatPercent, waterPercent, muscleKg, gallagherPercent, fatImplausible } - NaN where not computable */
    function bodyOf(weightKg, ohm, heightCm, age, sex) {
        const res = (bmi, fat, water, muscle, gal, imp) =>
            ({ bmi, fatPercent: fat, waterPercent: water, muscleKg: muscle, gallagherPercent: gal, fatImplausible: imp });
        if (weightKg <= 0 || heightCm < MIN_HEIGHT || heightCm > MAX_HEIGHT) return res(NaN, NaN, NaN, NaN, NaN, false);
        const m = heightCm / 100.0;
        const bmi = weightKg / (m * m);
        const male = sex === 'm';
        const isKnown = male || sex === 'w';
        const gal = isKnown && age > 0 ? gallagher(bmi, age, male) : NaN;
        if (!isMeasured(ohm) || age <= 0 || !isKnown) return res(bmi, NaN, NaN, NaN, gal, false);
        const lnH = Math.log(m);   // metres - see BodyComposition.java
        let fat = -156.1 - 89.1 * lnH + 45.6 * Math.log(weightKg) + 0.120 * age + 0.0494 * ohm
            + (male ? 0 : 19.6 * lnH);
        fat = plausible(fat, 0, 100);
        const water = Number.isNaN(fat) ? NaN : plausible(0.73 * (100 - fat), 0, 100);
        const h2r = heightCm * heightCm / ohm;
        const sm = 0.401 * h2r + (male ? 3.825 : 0) - 0.071 * age + 5.102;
        return res(bmi, fat, water, plausible(sm, 0, weightKg), gal, implausible(fat, gal, male));
    }

    /** one weigh-in { time, centiKg, ohm } with a profile: the age in the year of the weigh-in */
    function body(w, p) {
        return bodyOf(w.centiKg / 100.0, w.ohm, p.heightCm, Profile.ageIn(p, new Date(w.time).getFullYear()), p.sex);
    }

    // ---- FitnessScore ---------------------------------------------------------------------------------------------

    function limits(sex, age) {
        const g = age < 40 ? 0 : age < 60 ? 1 : 2;
        const male = sex === 'm';
        const lean = male ? [8, 11, 13] : [21, 23, 24];
        const healthy = male ? [20, 22, 25] : [33, 34, 36];
        const obese = male ? [25, 28, 30] : [39, 40, 42];
        const shift = healthy[g] - healthy[0];
        const who = male ? 'Männer' : 'Frauen';
        const ages = ['bis 39', 'von 40 bis 59', 'ab 60'];
        const average = (male ? 18 : 25) + shift;
        const fitness = Math.max((male ? 14 : 21) + shift, Math.floor((lean[g] + average) / 2));
        return { lean: lean[g], fitness, average, overweight: healthy[g], obese: obese[g], group: 'für ' + who + ' ' + ages[g] };
    }

    const halves = (v, from, to, best) => (v < (from + to) / 2 ? best : best - 1);

    function fatScore(fat, l) {
        if (fat < l.lean) return 7;
        if (fat < l.fitness) return halves(fat, l.lean, l.fitness, 10);
        if (fat < l.average) return halves(fat, l.fitness, l.average, 8);
        if (fat < l.overweight) return halves(fat, l.average, l.overweight, 6);
        if (fat < l.obese) return halves(fat, l.overweight, l.obese, 4);
        return halves(fat, l.obese, l.obese + 2 * (l.obese - l.overweight), 2);
    }

    const word = score => (score < 1 || score > 10 ? '' : WORDS[Math.floor((score - 1) / 2)]);
    const pct = v => fmt(v, 0) + ' %';

    function bmiWord(b) {
        if (b < BMI_UNDER) return 'Untergewicht';
        if (b < BMI_OVER) return 'Normalgewicht';
        if (b < BMI_OBESE) return 'Übergewicht';
        return 'Adipositas';
    }

    function fatWords(fat, l) {
        if (fat < l.lean) return 'sehr wenig – unter dem gesunden Bereich (ab ' + pct(l.lean) + '), auf Dauer zu wenig';
        if (fat < l.fitness) return l.group + ' im Bereich von Leistungssportlern';
        if (fat < l.average) return l.group + ' fit – Leistungssportler liegen unter ' + pct(l.fitness);
        if (fat < l.overweight) return l.group + ' im gesunden Bereich, Sportler liegen unter ' + pct(l.average);
        if (fat < l.obese) return l.group + ' etwas viel – gesund ist unter ' + pct(l.overweight);
        return l.group + ' deutlich zu viel – gesund ist unter ' + pct(l.overweight);
    }

    function scoreOf(fatPercent, bmi, muscleKg, heightCm, age, sex) {
        if (age <= 0 || heightCm <= 0 || !known(sex)) return { score: 0, text: HINT_PROFILE };
        if (Number.isNaN(fatPercent)) return { score: 0, text: HINT_FAT };
        const fat = jround(fatPercent * 10) / 10;
        const l = limits(sex, age);
        const score = fatScore(fat, l);
        let s = 'Körperfett ' + Times.one(fat, '%') + ': ' + fatWords(fat, l) + '.';
        let minus = '', points = 0;
        if (!Number.isNaN(bmi)) {
            const b = jround(bmi * 10) / 10;
            if (b < BMI_UNDER || b >= BMI_OBESE) {
                points++;
                minus += 'BMI ' + Times.one(b, '') + ' (WHO: ' + bmiWord(b) + ')';
            }
        }
        if (!Number.isNaN(muscleKg)) {
            const m = heightCm / 100.0;
            const smi = muscleKg / (m * m);
            if (smi <= (sex === 'm' ? SMI_LOW_MEN : SMI_LOW_WOMEN)) {
                points++;
                if (minus.length > 0) minus += ', ';
                minus += 'wenig Muskelmasse (' + Times.one(smi, 'kg/m²') + ')';
            }
        }
        if (points > 0) {
            s += (points === 1 ? ' Ein Punkt Abzug: ' : ' Je ein Punkt Abzug: ') + minus + '.';
        } else if (!Number.isNaN(bmi)) {
            const b = jround(bmi * 10) / 10;
            s += ' BMI ' + Times.one(b, '') + ' – laut WHO ' + bmiWord(b) + '.';
        }
        return { score: Math.max(1, Math.min(10, score - points)), text: s };
    }

    /** for one weigh-in, as FitnessScore.of(Weighing, Profile) */
    function score(w, p) {
        if (!Profile.complete(p)) return { score: 0, text: HINT_PROFILE };
        if (!isMeasured(w.ohm)) return { score: 0, text: HINT_FAT };
        const bc = body(w, p);
        if (bc.fatImplausible) return { score: 0, text: HINT_IMPLAUSIBLE };
        return scoreOf(bc.fatPercent, bc.bmi, bc.muscleKg, p.heightCm, Profile.ageIn(p, new Date(w.time).getFullYear()), p.sex);
    }

    /** ScoreBar.colorFor: red -> orange -> green over 1..10, colours as [r, g, b] */
    function scoreColor(s, low, mid, high) {
        const t = Math.max(0, Math.min(9, s - 1)) / 9;
        const mix = (a, b, u) => a.map((c, i) => jround(c + (b[i] - c) * Math.fround(u)));
        return t < 0.5 ? mix(low, mid, Math.fround(t * 2)) : mix(mid, high, Math.fround((t - 0.5) * 2));
    }

    // ---- the fitness course (FitnessScore.label / mean / rounded / number / meanLabel - Doc, 09.12.2026) -----------

    /** "8 fit": a score with its word; '' outside 1..10 (FitnessScore.label) */
    const scoreLabel = s => (s < 1 || s > 10 ? '' : s + ' ' + word(s));
    /** the mean of several scores [{ value }] as shown, to one decimal (FitnessScore.mean); NaN for none */
    function scoreMean(points) {
        if (!points || !points.length) return NaN;
        let sum = 0;
        for (const p of points) sum += p.value;
        return tenth(sum / points.length);
    }
    /** the whole score a mean stands for (7,5 -> 8), for its word; 0 for none (FitnessScore.rounded) */
    function scoreRounded(mean) {
        if (Number.isNaN(mean) || mean < 1) return 0;
        return Math.min(10, Math.floor(tenth(mean) + 0.5));
    }
    /** a score as a chart writes it: whole ones bare ("8"), a mean with its decimal ("7,4") (FitnessScore.number) */
    function scoreNumber(v) {
        const t = tenth(v);
        return Number.isInteger(t) ? fmt(t, 0) : fmt(t, 1);
    }
    /** the average bar's words: "Ø 7,4 fit" - always one decimal, the word of the whole score; '' for none */
    function scoreMeanLabel(mean) {
        const r = scoreRounded(mean);
        return r === 0 ? '' : 'Ø ' + fmt(tenth(mean), 1) + ' ' + word(r);
    }

    // ---- Ranges ---------------------------------------------------------------------------------------------------

    function Scale(min, max, value, note, unit, decimals, bands) {
        this.min = min; this.max = max; this.value = value; this.note = note; this.unit = unit;
        this.decimals = decimals; this.bands = bands;
    }
    Scale.prototype.hasValue = function () { return !Number.isNaN(this.value); };
    Scale.prototype.band = function () {
        if (!this.hasValue()) return null;
        for (const b of this.bands) if (this.value < b.to) return b;
        return this.bands[this.bands.length - 1];
    };
    Scale.prototype.word = function () { const b = this.band(); return b ? b.word : null; };
    Scale.prototype.zone = function () { const b = this.band(); return b ? b.zone : null; };
    Scale.prototype.span = function (i) {
        const b = this.bands[i], u = this.unit === '' ? '' : ' ' + this.unit, n = v => fmt(v, this.decimals);
        if (i === 0) return 'unter ' + n(b.to) + u;
        if (i === this.bands.length - 1) return 'ab ' + n(b.from) + u;
        return n(b.from) + '–' + n(b.to) + u;
    };
    /** where a value stands on the bar, 0..1 (a float like the app's) */
    Scale.prototype.at = function (v) { return Math.fround(Math.max(0, Math.min(1, (v - this.min) / (this.max - this.min)))); };

    const band = (from, to, zone, w) => ({ from, to, zone, word: w });
    const whole = v => fmt(v, 0);

    const Ranges = {
        fat(percent, sex, age) {
            if (!known(sex) || age <= 0) return null;
            const l = limits(sex, age);
            const min = sex === 'm' ? 0 : 10, max = min + 40;
            const ages = age < 40 ? 'bis 39' : age < 60 ? '40–59' : 'ab 60';
            return new Scale(min, max, tenth(percent), 'gesund ' + whole(l.lean) + '–' + whole(l.overweight) + ' % (' + ages + ')',
                '%', 0, [band(min, l.lean, 'BORDER', 'sehr wenig'), band(l.lean, l.overweight, 'GOOD', 'gesund'),
                    band(l.overweight, l.obese, 'BORDER', 'etwas viel'), band(l.obese, max, 'HIGH', 'zu viel')]);
        },
        water(percent, sex) {
            if (!known(sex)) return null;
            const male = sex === 'm';
            const lo = male ? WATER_MEN_LOW : WATER_WOMEN_LOW, hi = male ? WATER_MEN_HIGH : WATER_WOMEN_HIGH;
            return new Scale(35, 75, tenth(percent), 'typisch ' + whole(lo) + '–' + whole(hi) + ' %', '%', 0,
                [band(35, lo, 'BORDER', 'niedrig'), band(lo, hi, 'GOOD', 'typisch'), band(hi, 75, 'BORDER', 'hoch')]);
        },
        muscle(kg, heightCm, sex) {
            if (!known(sex) || heightCm < MIN_HEIGHT || heightCm > MAX_HEIGHT) return null;
            const male = sex === 'm';
            const m2 = heightCm / 100.0 * (heightCm / 100.0);
            const low = (male ? SMI_LOW_MEN : SMI_LOW_WOMEN) * m2;
            const good = (male ? SMI_GOOD_MEN : SMI_GOOD_WOMEN) * m2;
            const min = (male ? 6 : 4) * m2, max = (male ? 14 : 10) * m2;
            return new Scale(min, max, tenth(kg), 'gut ab ' + Times.one(tenth(good), 'kg'), 'kg', 1,
                [band(min, nextUp(low), 'HIGH', 'wenig'), band(nextUp(low), tenth(good), 'BORDER', 'mittel'),
                    band(tenth(good), max, 'GOOD', 'gut')]);
        },
        weight(kg, heightCm) {
            if (heightCm < MIN_HEIGHT || heightCm > MAX_HEIGHT) return null;
            const m2 = heightCm / 100.0 * (heightCm / 100.0);
            const under = tenth(BMI_UNDER * m2), over = tenth(BMI_OVER * m2);
            const obese = tenth(BMI_OBESE * m2), min = tenth(15 * m2), max = tenth(40 * m2);
            return new Scale(min, max, Number.isNaN(kg) ? kg : jround(kg * 100) / 100.0,
                'normal ' + Times.one(under, '') + '–' + Times.one(over, '') + ' kg', 'kg', 1,
                [band(min, under, 'BORDER', 'Untergewicht'), band(under, over, 'GOOD', 'normal'),
                    band(over, obese, 'BORDER', 'Übergewicht'), band(obese, max, 'HIGH', 'Adipositas')]);
        },
        bmi(b) {
            return new Scale(15, 40, tenth(b), 'normal 18,5–24,9', '', 1,
                [band(15, BMI_UNDER, 'BORDER', 'Untergewicht'), band(BMI_UNDER, BMI_OVER, 'GOOD', 'normal'),
                    band(BMI_OVER, BMI_OBESE, 'BORDER', 'Übergewicht'), band(BMI_OBESE, 40, 'HIGH', 'Adipositas')]);
        },
        waist(waistMm, sex) {
            if (!known(sex)) return null;
            const male = sex === 'm';
            const up = male ? WAIST_MEN : WAIST_WOMEN, high = male ? WAIST_MEN_HIGH : WAIST_WOMEN_HIGH;
            const min = male ? 60 : 55, max = male ? 130 : 120;
            return new Scale(min, max, waistMm > 0 ? waistMm / 10.0 : NaN, 'erhöht ab ' + whole(up) + ', hoch ab ' + whole(high),
                'cm', 0, [band(min, up, 'GOOD', 'gut'), band(up, high, 'BORDER', 'erhöht'), band(high, max, 'HIGH', 'hoch')]);
        },
        waistToHeight(h) {
            const inc = WHTR_INCREASED / 100.0, high = WHTR_HIGH / 100.0;
            return new Scale(0.35, 0.75, h > 0 ? h / 100.0 : NaN, 'gut unter 0,5, hoch ab 0,6', '', 2,
                [band(0.35, inc, 'GOOD', 'gut'), band(inc, high, 'BORDER', 'erhöht'), band(high, 0.75, 'HIGH', 'hoch')]);
        },
        waistToHip(h, sex) {
            if (!known(sex)) return null;
            const limit = sex === 'm' ? WHR_MEN : WHR_WOMEN;
            const min = limit / 100.0 - 0.2, lim = limit / 100.0, max = lim + 0.2;
            return new Scale(min, max, h > 0 ? h / 100.0 : NaN, 'erhöht ab ' + fmt(lim, 2), '', 2,
                [band(min, lim, 'GOOD', 'gut'), band(lim, max, 'BORDER', 'erhöht')]);
        }
    };

    // ---- Girths ---------------------------------------------------------------------------------------------------

    const Girths = {
        parseMm(typed) {
            if (typed == null) return 0;
            let s = String(typed).trim().toLowerCase();
            if (s.endsWith('cm')) s = s.substring(0, s.length - 2).trim();
            if (s === '') return 0;
            s = s.replace(/,/g, '.');
            if (!/^\d{1,3}(\.\d+)?$/.test(s)) return -1;
            const mm = jround(parseFloat(s) * 10);
            return mm >= GIRTH_MIN_MM && mm <= GIRTH_MAX_MM ? mm : -1;
        },
        cm: mm => (mm > 0 ? fmt(mm / 10.0, 1) + ' cm' : '–'),
        field: mm => (mm > 0 ? fmt(mm / 10.0, 1) : ''),
        ratio: h => (h > 0 ? fmt(h / 100.0, 2) : '–'),
        waistToHeight(waistMm, heightCm) {
            if (waistMm <= 0 || heightCm < MIN_HEIGHT || heightCm > MAX_HEIGHT) return 0;
            return Math.trunc(waistMm * 10 / heightCm);
        },
        waistToHip(waistMm, hipMm) {
            if (waistMm <= 0 || hipMm <= 0) return 0;
            return Math.trunc(waistMm * 100 / hipMm);
        }
    };

    // ---- Pressures (ESH 2023) -------------------------------------------------------------------------------------

    const CATEGORIES = ['optimal', 'normal', 'hoch-normal', 'Hypertonie Grad 1', 'Hypertonie Grad 2', 'Hypertonie Grad 3'];
    const Pressures = {
        SYS_MIN: 70, SYS_MAX: 250, DIA_MIN: 40, DIA_MAX: 150, PULSE_MIN: 30, PULSE_MAX: 220, NOTE_MAX: 200,
        /** index 0..5 into CATEGORIES: the higher of the systolic and the diastolic category */
        categoryIndex(sys, dia) {
            const s = sys < 120 ? 0 : sys < 130 ? 1 : sys < 140 ? 2 : sys < 160 ? 3 : sys < 180 ? 4 : 5;
            const d = dia < 80 ? 0 : dia < 85 ? 1 : dia < 90 ? 2 : dia < 100 ? 3 : dia < 110 ? 4 : 5;
            return Math.max(s, d);
        },
        category(sys, dia) { return CATEGORIES[Pressures.categoryIndex(sys, dia)]; },
        check(sys, dia, pulse) {
            const P = Pressures;
            if (sys < P.SYS_MIN || sys > P.SYS_MAX) return 'Systolisch zwischen ' + P.SYS_MIN + ' und ' + P.SYS_MAX + ' mmHg.';
            if (dia < P.DIA_MIN || dia > P.DIA_MAX) return 'Diastolisch zwischen ' + P.DIA_MIN + ' und ' + P.DIA_MAX + ' mmHg.';
            if (sys <= dia) return 'Der systolische Wert muss höher sein als der diastolische.';
            if (pulse < P.PULSE_MIN || pulse > P.PULSE_MAX) return 'Puls zwischen ' + P.PULSE_MIN + ' und ' + P.PULSE_MAX + ' pro Minute.';
            return null;
        }
    };

    // ---- Glucose (Glucoses.java: typed in, stored as whole mg/dL, shown in both units) --------------------------

    const MG_PER_MMOL = 18.016;
    const Glucose = {
        MG_PER_MMOL, MMOL_BELOW: 35, MMOL_MIN: 1.0, MMOL_MAX: 35, MGDL_MIN: 18, MGDL_MAX: 630, NOTE_MAX: 200,
        /** stable keys as stored, the words only in the UI */
        CONTEXTS: ['fasting', 'before_meal', 'after_meal_2h', 'other'],
        CONTEXT_WORDS: ['nüchtern', 'vor dem Essen', 'nach dem Essen (2 h)', 'sonstige'],
        contextIndex(c) { return Glucose.CONTEXTS.indexOf(c); },
        /** the unit a typed number most likely is in: below 35 mmol/L, else mg/dL */
        detectUnit: typed => (typed < 35 ? 'mmol' : 'mgdl'),
        /** a typed number in its unit as canonical whole mg/dL */
        toMgdl: (typed, unit) => jround(unit === 'mmol' ? typed * MG_PER_MMOL : typed),
        /** a typed text as a number (comma or point), NaN when it is none - like Double.parseDouble */
        parse(typed) {
            const s = String(typed == null ? '' : typed).trim().replace(/,/g, '.');
            if (s === '' || !/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?[fFdD]?$/.test(s)) return NaN;
            return parseFloat(s);
        },
        check(typed, unit) {
            if (Number.isNaN(typed)) return 'Bitte einen Wert eintragen, z. B. 5,6 (mmol/L) oder 101 (mg/dL).';
            if (unit === 'mmol' && (typed < 1.0 || typed > 35)) return 'In mmol/L zwischen 1,0 und 35,0.';
            if (unit === 'mgdl' && (typed < 18 || typed > 630)) return 'In mg/dL zwischen 18 und 630.';
            return null;
        },
        /** both units, always: "5,6 mmol/L · 101 mg/dL" */
        both: mgdl => fmt(mgdl / MG_PER_MMOL, 1) + ' mmol/L · ' + mgdl + ' mg/dL',
        /** the mmol/L alone: "5,6 mmol/L" (small under the mg/dL in the list) */
        mmol: mgdl => fmt(mgdl / MG_PER_MMOL, 1) + ' mmol/L',
        /** by context only: fasting 100 / 126, two hours after a meal 140 / 200 mg/dL; the others have no limits */
        category(mgdl, context) {
            if (context === 'fasting') return mgdl < 100 ? 'NORMAL' : mgdl < 126 ? 'RAISED' : 'HIGH';
            if (context === 'after_meal_2h') return mgdl < 140 ? 'NORMAL' : mgdl < 200 ? 'RAISED' : 'HIGH';
            return 'NONE';
        },
        word: c => ({ NORMAL: 'normal', RAISED: 'erhöht', HIGH: 'hoch' }[c] || '')
    };

    // ---- Fasting mode (Fasts.java: a time range [start, end) per person, every reading inside belongs to it) -----

    const DAY_MS = 86400000, HOUR_MS = 3600000;
    const midnight = t => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); };
    const Fasting = {
        SYS_RED: 90, SYS_ORANGE: 100, MG_RED: 60, MG_ORANGE: 70,
        midnight,
        /** the day of the fast a moment falls on: the calendar day of the start is day 1 (Fasts.dayOf) */
        dayOf: (f, t) => Math.round((midnight(t) - midnight(f.start)) / DAY_MS) + 1,
        /** whole hours since the start, up to the end or, while it runs, up to now (Fasts.hours) */
        hours: (f, now) => Math.max(0, Math.floor(((f.end || now) - f.start) / HOUR_MS)),
        /** "Fasten · Tag 3 von 5 · 62 h", without a plan "Fasten · Tag 3 · 62 h" (Fasts.banner) */
        banner: (f, now) => 'Fasten · Tag ' + Fasting.dayOf(f, now) + (f.planned > 0 ? ' von ' + f.planned : '') + ' · ' + Fasting.hours(f, now) + ' h',
        progress(f, now) {
            return { running: !f.end, day: Fasting.dayOf(f, f.end ? Math.max(f.start, f.end - 1) : now), hours: Fasting.hours(f, now), planned: f.planned || 0 };
        },
        /** from its start up to (not including) its end; a running fast takes everything from its start (Fast.contains) */
        inside: (f, t) => t >= f.start && (!f.end || t < f.end),
        /** the calendar days of a fast as local dates 'YYYY-MM-DD' (FastLive.fast: up to now, or to the moment before its end) */
        days(f, now) {
            const last = f.end ? Math.max(f.start, f.end - 1) : now;
            const n = Math.max(1, Fasting.dayOf(f, last));
            const out = [];
            for (let i = 0; i < Math.min(n, 400); i++) {
                const d = new Date(midnight(f.start));
                d.setDate(d.getDate() + i);
                out.push(Fasting.localDay(d.getTime() + 12 * HOUR_MS));
            }
            return out;
        },
        localDay: t => { const d = new Date(t); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); },
        /** the hint for one value, 'RED' | 'ORANGE' | null - red below sys 90 / glucose 60, orange below 100 / 70 */
        sysLevel: sys => (!sys ? null : sys < Fasting.SYS_RED ? 'RED' : sys < Fasting.SYS_ORANGE ? 'ORANGE' : null),
        gluLevel: mg => (!mg ? null : mg < Fasting.MG_RED ? 'RED' : mg < Fasting.MG_ORANGE ? 'ORANGE' : null),
        /** both together as Fasts.safety: the worse of the two, 'NONE' when all is well */
        safety(sys, mg) {
            const l = [Fasting.sysLevel(sys), Fasting.gluLevel(mg)];
            return l.includes('RED') ? 'RED' : l.includes('ORANGE') ? 'ORANGE' : 'NONE';
        }
    };

    // ---- ScaleTexts (the lines the scale tab shows) ---------------------------------------------------------------

    const NOTE_EMPTY = 'Barfuß draufstellen – dann misst sie auch den Körperfettanteil.';
    const NOTE_PROFILE = 'Profil fehlt – unter „Profil“ Größe, Geburtsjahr und Geschlecht eintragen.';
    const NOTE_NO_FAT = 'Kein Körperfett gemessen – barfuß auf alle vier Metallflächen stellen und '
        + 'stehen bleiben, bis „Fertig“ kommt.';
    const ScaleTexts = {
        when: w => (w ? (Times.day(w.time) + ' · ' + Times.clock(w.time) + ' Uhr').toUpperCase() : ''),
        note(last, p) {
            if (!last) return NOTE_EMPTY;
            if (!Profile.complete(p)) return NOTE_PROFILE;
            if (last.centiKg > 0 && !isMeasured(last.ohm)) return NOTE_NO_FAT;
            if (Number.isNaN(body(last, p).fatPercent)) return 'Widerstand ' + last.ohm + ' Ω unplausibel – barfuß, Füße auf die Elektroden?';
            return '';
        }
    };

    // ---- counted sets (Entries.java, 26.11.2026) -------------------------------------------------------------------

    /**
     * Bells (dumbbells; "Dumbbells" until the evening of 26.11.2026) and Legs count repetitions instead of time: such a
     * docfit_run row is one set - reps, weight_kg (for dumbbells ONE dumbbell; null = without), move ('Curls',
     * 'Lateral Raises'), duration_ms 0.
     */
    const Sets = {
        COUNTED: ['Bells', 'Legs'],
        isSet: r => r.reps > 0,
        /** "5 kg", "2,5 kg", "2,25 kg" (Entries.kgText) */
        kg: w => String(+(+w).toFixed(2)).replace('.', ',') + ' kg',
        /** "12 ×", with a weight "12 × 5 kg" (Entries.setText) */
        text: r => r.reps + ' ×' + (r.weight_kg > 0 ? ' ' + Sets.kg(r.weight_kg) : ''),
        /** the moves of a counted exercise in the order of their chips (Entries.MOVES); none for the others */
        MOVES: { Bells: ['Curls', 'Lateral Raises'], Legs: [] },
        moves: kind => (Sets.MOVES[kind] || []).slice()
    };
    /** an exercise under its current name: "Two Balls" is "Balls", "Dumbbells" is "Bells" since 26.11.2026 (renamed) */
    const renamed = kind => (kind === 'Two Balls' ? 'Balls' : kind === 'Dumbbells' ? 'Bells' : kind);
    const kindOf = r => renamed(r.kind == null ? '' : r.kind);
    const moveOf = r => (r.move == null ? '' : String(r.move).trim());

    // ---- History (History.java: the course of one scale value, for the detail sheets and the Verlauf tab) --------

    /**
     * Points { time, value }, oldest first. A weigh-in is { time, centiKg, ohm, waistMm, hipMm }; the values by the
     * tiles' keys: 'weight', 'fat', 'water', 'muscle', 'bmi', 'waist', 'hip', 'whtr', 'whr'.
     */
    const History = {
        /** the value of one weigh-in as its tile shows it; NaN where it has none */
        value(w, k, p) {
            const bc = body(w, p);
            switch (k) {
                case 'weight': return w.centiKg / 100.0;
                case 'fat': return bc.fatPercent;
                case 'water': return bc.waterPercent;
                case 'muscle': return bc.muscleKg;
                case 'bmi': return bc.bmi;
                case 'waist': return w.waistMm > 0 ? w.waistMm / 10.0 : NaN;
                case 'hip': return w.hipMm > 0 ? w.hipMm / 10.0 : NaN;
                case 'whtr': { const h = Girths.waistToHeight(w.waistMm, p.heightCm); return h > 0 ? h / 100.0 : NaN; }
                default: { const h = Girths.waistToHip(w.waistMm, w.hipMm); return h > 0 ? h / 100.0 : NaN; }
            }
        },
        /** the scale of one weigh-in's value (its zones), null where the value has none (hip) or lacks data */
        scale(w, k, p) {
            const v = History.value(w, k, p);
            switch (k) {
                case 'weight': return Ranges.weight(v, p.heightCm);
                case 'fat': return Ranges.fat(v, p.sex, Profile.ageIn(p, new Date(w.time).getFullYear()));
                case 'water': return Ranges.water(v, p.sex);
                case 'muscle': return Ranges.muscle(v, p.heightCm, p.sex);
                case 'bmi': return Number.isNaN(v) ? null : Ranges.bmi(v);
                case 'waist': return Ranges.waist(w.waistMm, p.sex);
                case 'whtr': return Profile.hasHeight(p) ? Ranges.waistToHeight(Girths.waistToHeight(w.waistMm, p.heightCm)) : null;
                case 'whr': return Ranges.waistToHip(Girths.waistToHip(w.waistMm, w.hipMm), p.sex);
                default: return null;
            }
        },
        /** all weigh-ins that have the value, oldest first (newestFirst as the lists keep them) */
        series(newestFirst, k, p) {
            const out = [];
            for (let i = newestFirst.length - 1; i >= 0; i--) {
                const v = History.value(newestFirst[i], k, p);
                if (!Number.isNaN(v)) out.push({ time: newestFirst[i].time, value: v });
            }
            return out;
        },
        /**
         * the fitness score (1-10) of every weigh-in that has one, oldest first, each named like the card ("8 fit") -
         * computed with the card's own function (score, the age in the year of that weigh-in), so course, card and list
         * never disagree; weigh-ins without a score (no body fat, an implausible one, no complete profile) are left out
         * (History.fitness)
         */
        fitness(newestFirst, p) {
            const out = [];
            for (let i = newestFirst.length - 1; i >= 0; i--) {
                const w = newestFirst[i], s = score(w, p).score;
                if (s > 0) out.push({ time: w.time, value: s, label: scoreLabel(s) });
            }
            return out;
        },
        /** the waist's goal lines from the profile: WHO red, WHO green and half the height; none for the others */
        goals(k, p) {
            if (k !== 'waist' || !known(p.sex)) return [];
            const male = p.sex === 'm';
            const red = male ? WAIST_MEN_HIGH : WAIST_WOMEN_HIGH, green = male ? WAIST_MEN : WAIST_WOMEN;
            const out = [{ value: red, label: '> ' + jround(red) + ' WHO rot' }, { value: green, label: '< ' + jround(green) + ' WHO grün' }];
            if (Profile.hasHeight(p)) {
                const half = p.heightCm * WHTR_INCREASED / 100.0;
                out.push({ value: half, label: '< ' + jround(half) + ' Bauch/Größe 0,5' });
            }
            return out;
        },
        /** the y axis [lo, hi]: points and goal lines, at least minSpan high, 12 % room above and below */
        yRange(points, goals, minSpan) {
            let lo = Number.MAX_VALUE, hi = -Number.MAX_VALUE;
            for (const pt of points) { lo = Math.min(lo, pt.value); hi = Math.max(hi, pt.value); }
            for (const g of goals || []) { lo = Math.min(lo, g.value); hi = Math.max(hi, g.value); }
            if (lo > hi) return [0, 1];
            const span = Math.max(hi - lo, minSpan), mid = (lo + hi) / 2;
            lo = Math.min(lo, mid - span / 2);
            hi = Math.max(hi, mid + span / 2);
            const pad = (hi - lo) * 0.12;
            return [lo - pad, hi + pad];
        },
        /** decimals on the axis and in the sheet: ratios two, everything else one */
        decimals: k => (k === 'whtr' || k === 'whr' ? 2 : 1),
        unit: k => ({ weight: 'kg', muscle: 'kg', fat: '%', water: '%', waist: 'cm', hip: 'cm' }[k] || ''),
        /** the smallest y stretch: a ratio 0.05, one decimal 2 units, whole numbers 4 */
        minSpan: d => (d >= 2 ? 0.05 : d === 1 ? 2 : 4),
        MONTHS: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
        /**
         * the dates under the time axis (Doc, 02.12.2026: "ein paar mehr Daten unten"), as many as fit without touching:
         * from .. to the moments at the ends, pxPerDay px a day, dayLabel the width of "00.00.", monthLabel that of the
         * widest month with its year ("Mär 2027"), gap the least room between two labels. Up to a few weeks a date
         * ("30.11.") every 1, 2, 3, 4, 5, 7 or 14 days, counted back from `to` at its time of day (the newest point has
         * its date under it); longer the months on their first every 1, 2, 3 or 6 months, the first one and every
         * January with the year ("Nov 2025", "Jan 2026", "Mär"), from 12 months on the years alone; a single moment its
         * date alone. [{ time, text }], oldest first (History.ticks, local time zone)
         */
        ticks(from, to, pxPerDay, dayLabel, monthLabel, gap) {
            if (!(to > from)) return [{ time: to, text: History.dayText(to) }];
            for (const step of DAY_STEPS) {
                if (step * pxPerDay < dayLabel + gap) continue;
                const a = new Date(to), out = [];
                for (let k = 0; ; k++) {
                    const t = new Date(a.getFullYear(), a.getMonth(), a.getDate() - k * step, a.getHours(), a.getMinutes(),
                        a.getSeconds(), a.getMilliseconds()).getTime();
                    if (t < from) break;
                    out.unshift({ time: t, text: History.dayText(t) });
                }
                return out;
            }
            let m = MONTH_STEPS[MONTH_STEPS.length - 1];
            for (const st of MONTH_STEPS) if (st * 28 * pxPerDay >= monthLabel + gap) { m = st; break; }
            const f = new Date(from), out = [];
            let d = new Date(f.getFullYear(), f.getMonth(), 1);
            if (d.getTime() < from) d = new Date(f.getFullYear(), f.getMonth() + 1, 1);
            for (; d.getTime() <= to; d = new Date(d.getFullYear(), d.getMonth() + 1, 1)) {
                if ((d.getFullYear() * 12 + d.getMonth()) % m !== 0) continue;
                const month = History.MONTHS[d.getMonth()], year = String(d.getFullYear());
                out.push({ time: d.getTime(), text: m >= 12 ? year : d.getMonth() === 0 || !out.length ? month + ' ' + year : month });
            }
            return out;
        },
        /** "30.11." */
        dayText(t) {
            const d = new Date(t);
            return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.';
        },
        /** the day in the readout: "Mo 30.11.", another year than now's "Mo 30.11.2025", with clock " · 07:12" */
        tipDay(t, now, clock) {
            const d = new Date(t);
            let s = DAYS[d.getDay()] + ' ' + History.dayText(t);
            if (d.getFullYear() !== new Date(now).getFullYear()) s += d.getFullYear();
            if (clock) s += ' · ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
            return s;
        },
        /**
         * whether a chart joins two neighbouring points: on the same day or on two days in a row - across a day without
         * a measurement there is no line, the days stay empty (Doc, 25.12.2026: "keinen Verbindungsstrich")
         */
        joined(a, b) {
            const day = t => { const d = new Date(t); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };
            return Math.abs(day(b) - day(a)) <= 86400000;
        },
        /**
         * the slopes of a smooth line through the points (xs rising) - the moving average as a curve, not a zigzag
         * (History.tangents): Steffen's monotone cubic (1990, as d3's curveMonotoneX), never above or below its
         * points - slope 0 at a top, a bottom and a flat stretch, at the ends the slope of the stretch there; each
         * piece the cubic Bézier with its control points a third of the way along the slopes
         */
        tangents(xs, ys) {
            const n = xs.length, m = new Array(n).fill(0);
            if (n < 2) return m;
            const s = [];
            for (let i = 0; i < n - 1; i++) { const h = xs[i + 1] - xs[i]; s.push(h === 0 ? 0 : (ys[i + 1] - ys[i]) / h); }
            m[0] = s[0];
            m[n - 1] = s[n - 2];
            for (let i = 1; i < n - 1; i++) {
                const h0 = xs[i] - xs[i - 1], h1 = xs[i + 1] - xs[i];
                const p = h0 + h1 === 0 ? 0 : (s[i - 1] * h1 + s[i] * h0) / (h0 + h1);
                m[i] = (Math.sign(s[i - 1]) + Math.sign(s[i])) * Math.min(Math.abs(s[i - 1]), Math.abs(s[i]), 0.5 * Math.abs(p));
            }
            return m;
        },
        sameDay(a, b) {
            const x = new Date(a), y = new Date(b);
            return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate();
        },
        /** { min, max, mean, change (last minus first) } of the points; null without any */
        summary(oldestFirst) {
            if (!oldestFirst || !oldestFirst.length) return null;
            let lo = Number.MAX_VALUE, hi = -Number.MAX_VALUE, sum = 0;
            for (const p of oldestFirst) { lo = Math.min(lo, p.value); hi = Math.max(hi, p.value); sum += p.value; }
            return { min: lo, max: hi, mean: sum / oldestFirst.length, change: oldestFirst[oldestFirst.length - 1].value - oldestFirst[0].value };
        },
        /** a change with its sign, the amount written by f: "+0,3", "−0,3" (a real minus), "±0,0" where it rounds to nothing */
        signed(delta, f) {
            const amount = f(Math.abs(delta));
            if (amount === f(0)) return '±' + amount;
            return (delta > 0 ? '+' : '\u2212') + amount;
        }
    };
    const DAY_STEPS = [1, 2, 3, 4, 5, 7, 14], MONTH_STEPS = [1, 2, 3, 6, 12, 24, 60];

    // ---- Steps (Steps.java, StepDays.java: the phone's steps per day, docfit_steps - Doc, 04.12.2026) ---------------

    /**
     * The phone counts the steps (Health Connect's sum per local calendar day) and syncs one docfit_steps row per day;
     * the web only reads them. A day is 'YYYY-MM-DD' in the local time zone, as the phone keeps it. The same numbers as
     * the app: the goal 8.000, "Ø 7.420 · 41 Tage" = the mean of all days with steps and how many, "Ø 7 Tage (gleitend)" = the
     * moving average of the seven days up to and with a day, only days with steps (Steps.weekMean), the step length from the profile's height and sex, the walking's net kcal (ACSM's
     * horizontal term, 0.5 kcal per kg and km - see Steps.java for the sources).
     */
    /**
     * Palette.stepColor and its OKLab mixing (Björn Ottosson 2020): the ink of a step count, `low` at 0, `mid` at half
     * the goal, `high` from the goal on, mixed in OKLab so the way from red over orange to green keeps its colour.
     * Colours as [r, g, b] 0..255.
     */
    const linear8 = c8 => { const c = c8 / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    const srgb8 = c => {
        c = Math.max(0, Math.min(1, c));
        return jround((c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055) * 255);
    };
    function oklab(c) {
        const r = linear8(c[0]), g = linear8(c[1]), b = linear8(c[2]);
        const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
        const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
        const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
        return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
    }
    function fromOklab(L, A, B) {
        let l = L + 0.3963377774 * A + 0.2158037573 * B;
        let m = L - 0.1055613458 * A - 0.0638541728 * B;
        let s = L - 0.0894841775 * A - 1.2914855480 * B;
        l = l * l * l; m = m * m * m; s = s * s * s;
        return [srgb8(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
            srgb8(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
            srgb8(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)];
    }
    function mixOklab(a, b, t) {
        if (t <= 0) return a.slice();
        if (t >= 1) return b.slice();
        const x = oklab(a), y = oklab(b);
        return fromOklab(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t);
    }
    function stepColor(steps, goal, low, mid, high) {
        const t = goal <= 0 ? 1 : Math.max(0, Math.min(1, steps / goal));
        return t <= 0.5 ? mixOklab(low, mid, t * 2) : mixOklab(mid, high, (t - 0.5) * 2);
    }

    const STEP_PER_HEIGHT_MEN = 0.415, STEP_PER_HEIGHT_WOMEN = 0.413;
    const O2_ML_PER_KG_M = 0.1, KCAL_PER_L_O2 = 5.0, KCAL_PER_KG_KM = O2_ML_PER_KG_M * KCAL_PER_L_O2;
    const dayParts = day => String(day).split('-').map(Number);
    const Steps = {
        GOAL: 8000, WEEK_DAYS: 7,
        /** a local day 'YYYY-MM-DD' moved by n days (a day of a clock change stays one day) */
        plusDays(day, n) {
            const [y, m, d] = dayParts(day);
            return Fasting.localDay(new Date(y, m - 1, d + n, 12).getTime());
        },
        /** the local midnight a day starts with, epoch ms - where the chart puts the day's point */
        midnight(day) {
            const [y, m, d] = dayParts(day);
            return new Date(y, m - 1, d).getTime();
        },
        /** today as the phone names its days */
        today: now => Fasting.localDay(now),
        /** Math.round(total / days); 0 without days */
        mean: (total, days) => (days <= 0 ? 0 : jround(total / days)),
        /**
         * the steps per day of the seven days up to and with `day`, from the stored days ({ 'YYYY-MM-DD': steps } or a
         * Map); a day without steps (not stored, or 0) is left out instead of counting as 0; -1 when none has steps
         */
        weekMean(stored, day) {
            const get = k => (stored instanceof Map ? stored.get(k) : stored[k]);
            let total = 0, n = 0;
            for (let i = 0; i < Steps.WEEK_DAYS; i++) {
                const v = get(Steps.plusDays(day, -i));
                if (v == null || v <= 0) continue;
                total += v;
                n++;
            }
            return n === 0 ? -1 : Steps.mean(total, n);
        },
        /**
         * the steps per day of all stored days ({ 'YYYY-MM-DD': steps } or a Map), today with them - "Tagesdurchschnitt"
         * (Doc, 25.12.2026: "über alle"); days without steps are left out as in weekMean; -1 without any
         */
        allMean(stored) {
            const v = [...(stored instanceof Map ? stored.values() : Object.values(stored))].filter(n => n > 0);
            return v.length ? Steps.mean(v.reduce((a, b) => a + b, 0), v.length) : -1;
        },
        /** how many days allMean is over: the stored days with steps (a 0 or nothing does not count) - "· 41 Tage" */
        allDays: stored => [...(stored instanceof Map ? stored.values() : Object.values(stored))].filter(n => n > 0).length,
        /** "1 Tag", "41 Tage" - after the mean on the tab: "Ø 7.420 · 41 Tage" (Doc, 25.12.2026: "wie viele Tage") */
        daysText: days => Steps.number(days) + (days === 1 ? ' Tag' : ' Tage'),
        reached: n => n >= Steps.GOAL,
        ofGoal: n => (n <= 0 ? 0 : Math.min(100, Math.floor(n * 100 / Steps.GOAL))),
        /** the ink of a step count between the scheme's readable low, mid and high inks [r, g, b] (Palette.stepInk) */
        color: (n, low, mid, high) => stepColor(n, Steps.GOAL, low, mid, high),
        /** the step length in metres from a profile { heightCm, sex }; 0 without a height - then no distance */
        stepLength(p) {
            if (!p || !Profile.hasHeight(p)) return 0;
            const f = p.sex === 'm' ? STEP_PER_HEIGHT_MEN : p.sex === 'w' ? STEP_PER_HEIGHT_WOMEN
                : (STEP_PER_HEIGHT_MEN + STEP_PER_HEIGHT_WOMEN) / 2;
            return p.heightCm * f / 100.0;
        },
        km: (steps, stepM) => (steps <= 0 || stepM <= 0 ? 0 : steps * stepM / 1000.0),
        /** "≈ 5,3 km"; '' without a step length */
        kmText: (steps, stepM) => (stepM <= 0 ? '' : '≈ ' + fmt(Steps.km(steps, stepM), 1) + ' km'),
        kcal: (steps, stepM, kg) => (kg <= 0 ? 0 : KCAL_PER_KG_KM * kg * Steps.km(steps, stepM)),
        /** "≈ 261 kcal"; '' without a step length or a weight */
        kcalText: (steps, stepM, kg) => (stepM <= 0 || kg <= 0 ? '' : '≈ ' + Steps.number(jround(Steps.kcal(steps, stepM, kg))) + ' kcal'),
        /** "≈ 261 kcal (Gehen)" - the walking's own kcal, not the day's total */
        kcalLabelled(steps, stepM, kg) {
            const k = Steps.kcalText(steps, stepM, kg);
            return k === '' ? '' : k + ' (Gehen)';
        },
        /** what is missing for the kcal, said instead of a made-up number; '' when both are there */
        kcalHint(stepM, kg) {
            if (kg <= 0) return 'kcal (Gehen): Gewicht fehlt – einmal auf die Waage';
            if (stepM <= 0) return 'kcal (Gehen): Größe fehlt – Zahnrad › Profil';
            return '';
        },
        /**
         * the weight for the kcal of `day`: the newest weigh-in before that day ended, before the first one the first
         * one; 0 without any. Weigh-ins { time, centiKg } in any order.
         */
        weightOn(weighings, day) {
            if (!weighings || !day) return 0;
            const end = Steps.midnight(Steps.plusDays(day, 1));
            let before = null, first = null;
            for (const w of weighings) {
                if (!w || !(w.centiKg > 0)) continue;
                if (w.time < end && (!before || w.time > before.time)) before = w;
                if (!first || w.time < first.time) first = w;
            }
            const pick = before || first;
            return pick ? pick.centiKg / 100.0 : 0;
        },
        /** "7.432", "-1.500" - German grouping, as Java's "%,d" */
        number(n) {
            const s = String(Math.abs(Math.trunc(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
            return (n < 0 ? '-' : '') + s;
        }
    };

    // ---- Trends (Trends.java: the data of the "Verlauf" tab) -------------------------------------------------------

    /**
     * The chosen stretch of time and one series per running value, all oldest first: blood pressure and pulse (docfit_bp
     * rows), the fasting glucose (docfit_glucose), the stopwatch times per exercise and the repetitions per set of the
     * counted exercises per move (docfit_run). The lists come in newest first, as DocFitData.list gives them.
     */
    const RANGE_DAYS = [28, 91, 365, 0];
    const Trends = {
        RANGE_WORDS: ['4 Wochen', '3 Monate', '1 Jahr', 'Alles'],
        DAY_MS, SYS: 0, DIA: 1, PULSE: 2,
        /** the first moment of a stretch (index into RANGE_WORDS); everything: -Infinity */
        from(range, now) {
            const r = Math.max(0, Math.min(range, RANGE_DAYS.length - 1));
            return RANGE_DAYS[r] === 0 ? -Infinity : now - RANGE_DAYS[r] * DAY_MS;
        },
        since: (oldestFirst, from) => oldestFirst.filter(p => p.time >= from),
        /** systolic, diastolic or pulse (readings without a pulse are left out) */
        pressure(newestFirst, which) {
            const out = [];
            for (let i = newestFirst.length - 1; i >= 0; i--) {
                const r = newestFirst[i], pulse = Math.max(0, r.pulse || 0);
                if (which === Trends.PULSE && pulse <= 0) continue;
                out.push({ time: r.measured_at, value: which === Trends.SYS ? r.sys : which === Trends.DIA ? r.dia : pulse });
            }
            return out;
        },
        /** the fasting glucose in mg/dL (other contexts are not comparable day to day) */
        fastingGlucose(newestFirst) {
            const out = [];
            for (let i = newestFirst.length - 1; i >= 0; i--) {
                const r = newestFirst[i];
                if (r.context === Glucose.CONTEXTS[0]) out.push({ time: r.measured_at, value: r.mg_dl });
            }
            return out;
        },
        /** the stopwatch times of one exercise in seconds (its counted sets are no times) */
        runs(newestFirst, kind) {
            const out = [];
            for (let i = newestFirst.length - 1; i >= 0; i--) {
                const r = newestFirst[i];
                if (kindOf(r) === kind && !Sets.isSet(r)) out.push({ time: r.started_at, value: r.duration_ms / 1000.0 });
            }
            return out;
        },
        /** the counted sets of one exercise made as move ('' = without a move), oldest first */
        sets(newestFirst, kind, move) {
            const out = [];
            for (let i = newestFirst.length - 1; i >= 0; i--) {
                const r = newestFirst[i];
                if (Sets.isSet(r) && kindOf(r) === kind && moveOf(r) === move) out.push(r);
            }
            return out;
        },
        /** the moves an exercise's sets were made as, one card each: its own moves in their order, then any other */
        setMoves(newestFirst, kind) {
            const seen = [];
            for (let i = newestFirst.length - 1; i >= 0; i--) {
                const r = newestFirst[i];
                if (Sets.isSet(r) && kindOf(r) === kind && !seen.includes(moveOf(r))) seen.push(moveOf(r));
            }
            const out = Sets.moves(kind).filter(m => seen.includes(m));
            for (const m of seen) if (!out.includes(m)) out.push(m);
            return out;
        },
        setsSince: (oldestFirst, from) => oldestFirst.filter(r => r.started_at >= from),
        /** the repetitions of sets as points, in their order */
        /** the repetitions of sets as points, a set with a weight named as such for the readout ("12 × 5 kg") */
        reps: sets => sets.map(r => ({ time: r.started_at, value: r.reps, label: r.weight_kg > 0 ? Sets.text(r) : null })),
        /**
         * the steps per day as points, oldest first: each day at its local midnight; `today` >= 0 replaces today's
         * stored value if it is higher (the phone's live number - the web passes -1); a day not stored gets no point.
         * Days [{ day: 'YYYY-MM-DD', steps }], oldest first (Trends.steps)
         */
        steps(oldestFirst, todayDay, today) {
            const out = [];
            let hadToday = false;
            for (const d of oldestFirst) {
                let n = d.steps;
                if (d.day === todayDay) {
                    hadToday = true;
                    if (today >= 0) n = Math.max(n, today);
                }
                out.push({ time: Steps.midnight(d.day), value: n });
            }
            if (!hadToday && today >= 0) out.push({ time: Steps.midnight(todayDay), value: today });
            return out;
        },
        /** the moving average's name in the legend under the steps chart and in the readout of a picked day */
        STEP_MEAN_LEGEND: 'Ø 7 Tage (gleitend)',
        STEP_MEAN_WORD: 'Ø 7 Tage',
        /**
         * the 7-day moving average of the steps (Trends.stepMeans - Doc, 25.12.2026: "In der Grafik 7 Tage gleitend"),
         * oldest first: at each day with steps the mean of the seven days up to and with it (Steps.weekMean, days
         * without steps left out, not counted as 0); from the seventh day after the first day with steps on, so each
         * point is a whole week; a day without steps gets no point (the line stops there); today gets one as it
         * stands (not stored yet: from the days before)
         */
        stepMeans(oldestFirst, todayDay) {
            const by = new Map(oldestFirst.map(d => [d.day, d.steps]));
            const withSteps = oldestFirst.filter(d => d.steps > 0).map(d => d.day).sort();
            if (!withSteps.length) return [];
            const start = Steps.plusDays(withSteps[0], Steps.WEEK_DAYS - 1);
            const days = oldestFirst.map(d => d.day);
            if (!by.has(todayDay)) days.push(todayDay);
            const out = [];
            for (const day of days) {
                const s = by.get(day);
                if (day < start || (!(s > 0) && day !== todayDay)) continue;
                const m = Steps.weekMean(by, day);
                if (m >= 0) out.push({ time: Steps.midnight(day), value: m });
            }
            return out;
        },
        /** the goal line of the steps card: "Ziel 8.000" */
        stepGoal: () => [{ value: Steps.GOAL, label: 'Ziel ' + Steps.number(Steps.GOAL) }],
        /** the newest value as shown in a card's head ("80,0 kg"); "–" without any */
        latest(oldestFirst, decimals, unit) {
            if (!oldestFirst.length) return '–';
            const n = fmt(oldestFirst[oldestFirst.length - 1].value, decimals);
            return unit === '' ? n : n + ' ' + unit;
        },
        /** seconds as the stopwatch shows them ("1:34") */
        clock(seconds) {
            const s = jround(seconds);
            return Math.floor(s / 60) + ':' + pad2(s % 60);
        }
    };

    /** the exercises in the order of their chips (Entries.KINDS): "Bells" last, away from "Balls" (Doc, 26.11.2026) */
    const KINDS = ['Planks', 'Balls', 'Legs', 'Bells'];
    /**
     * the exercise list a docfit_run row belongs to (Entries.listOf): one list per exercise (Doc, 26.11.2026); a row
     * from before there were exercises, or under a name no chip has any more, in the first one's
     */
    const listOf = r => { const k = kindOf(r || {}); return KINDS.includes(k) ? k : KINDS[0]; };

    const api = {
        Times, Profile, isMeasured, gallagher, implausible, bodyOf, body, limits, fatScore, word, bmiWord, scoreOf, score,
        scoreColor, scoreLabel, scoreMean, scoreRounded, scoreNumber, scoreMeanLabel, Scale, Ranges, Girths, Pressures, CATEGORIES, Glucose, Fasting, ScaleTexts, Sets, History, Trends, Steps,
        fmt, tenth, nextUp, Colors: { oklab, mixOklab, stepColor },
        HINTS: { HINT_PROFILE, HINT_FAT, HINT_IMPLAUSIBLE }, KINDS, listOf
    };
    root.DocFitCore = api;
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
