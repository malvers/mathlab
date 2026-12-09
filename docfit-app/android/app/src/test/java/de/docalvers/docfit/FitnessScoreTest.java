package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

/**
 * The fitness score (FitnessScore) at the borders of its bands: Gallagher's age groups (lower healthy limit = start of
 * the top band, as in the body-fat tile), ACE categories, the WHO BMI limits and the Janssen 2004 muscle limit. All
 * values are made up for the test - no one's real data.
 */
public class FitnessScoreTest {
    private static final char M = Profile.MALE, W = Profile.FEMALE;
    private static final double NAN = Double.NaN, BMI_OK = 22.0;

    /** Score from body fat with a normal BMI and no muscle value. */
    private static int score(double fat, int age, char sex) {
        return FitnessScore.of(fat, BMI_OK, NAN, 180, age, sex).score;
    }

    @Test
    public void wordsForTheScores() {
        assertEquals("grottenschlecht", FitnessScore.word(1));
        assertEquals("grottenschlecht", FitnessScore.word(2));
        assertEquals("ausbaufähig", FitnessScore.word(3));
        assertEquals("ausbaufähig", FitnessScore.word(4));
        assertEquals("solide", FitnessScore.word(5));
        assertEquals("solide", FitnessScore.word(6));
        assertEquals("fit", FitnessScore.word(7));
        assertEquals("fit", FitnessScore.word(8));
        assertEquals("Top-Athlet", FitnessScore.word(9));
        assertEquals("Top-Athlet", FitnessScore.word(10));
        assertEquals("", FitnessScore.word(0));
    }

    @Test
    public void theLabelBehindTheDateOfAWeighIn() {
        // Doc, 23.11.2026: "hinter das Datum die jeweilige Note, also '7 fit'"
        assertEquals("7 fit", FitnessScore.label(7));
        assertEquals("1 grottenschlecht", FitnessScore.label(1));
        assertEquals("10 Top-Athlet", FitnessScore.label(10));
        assertEquals("", FitnessScore.label(0));    // no score: nothing behind the date
        assertEquals("", FitnessScore.label(11));
    }

    @Test
    public void youngMenAtTheBorders() {
        assertEquals(7, score(5.9, 30, M));     // essential fat only
        assertEquals(7, score(6.0, 30, M));     // ACE athletes, but below Gallagher's healthy range
        assertEquals(7, score(7.9, 30, M));
        assertEquals(10, score(8.0, 30, M));    // Gallagher 20-39: healthy from 8 %
        assertEquals(10, score(10.9, 30, M));
        assertEquals(9, score(11.0, 30, M));
        assertEquals(9, score(13.9, 30, M));
        assertEquals(8, score(14.0, 30, M));    // ACE fitness from 14 %
        assertEquals(7, score(17.9, 30, M));
        assertEquals(6, score(18.0, 30, M));    // ACE average from 18 %
        assertEquals(5, score(19.9, 30, M));
        assertEquals(4, score(20.0, 30, M));    // Gallagher 20-39: healthy below 20 %
        assertEquals(3, score(24.9, 30, M));
        assertEquals(2, score(25.0, 30, M));    // Gallagher 20-39: obese from 25 %
        assertEquals(2, score(29.9, 30, M));
        assertEquals(1, score(30.0, 30, M));
    }

    @Test
    public void menFortyToFiftyNine() {
        assertEquals(7, score(10.9, 45, M));
        assertEquals(10, score(11.0, 45, M));   // Gallagher 40-59: healthy from 11 %
        assertEquals(9, score(15.9, 45, M));
        assertEquals(8, score(16.0, 45, M));
        assertEquals(6, score(20.0, 45, M));    // average moved up by 2
        assertEquals(5, score(21.9, 45, M));
        assertEquals(4, score(22.0, 45, M));    // Gallagher 40-59: healthy below 22 %
        assertEquals(2, score(28.0, 45, M));    // Gallagher 40-59: obese from 28 %
    }

    @Test
    public void menSixtyAndOlder() {
        assertEquals(7, score(6.0, 65, M));     // no "Top-Athlet" where the tile says "sehr wenig"
        assertEquals(7, score(12.9, 65, M));
        assertEquals(10, score(13.0, 65, M));   // Gallagher 60-79: healthy from 13 %
        assertEquals(10, score(15.9, 65, M));
        assertEquals(9, score(16.0, 65, M));
        assertEquals(9, score(18.9, 65, M));
        assertEquals(8, score(19.0, 65, M));
        assertEquals(6, score(23.0, 65, M));
        assertEquals(5, score(24.9, 65, M));
        assertEquals(4, score(25.0, 65, M));    // Gallagher 60-79: healthy below 25 %
        assertEquals(2, score(30.0, 65, M));    // Gallagher 60-79: obese from 30 %
        assertEquals(score(25.0, 65, M), score(25.0, 85, M));   // beyond 79 like 60-79
    }

    @Test
    public void youngWomenAtTheBorders() {
        assertEquals(7, score(13.9, 30, W));
        assertEquals(7, score(14.0, 30, W));    // ACE athletes, but below Gallagher's healthy range
        assertEquals(7, score(20.9, 30, W));
        assertEquals(10, score(21.0, 30, W));   // Gallagher 20-39: healthy from 21 %
        assertEquals(9, score(22.0, 30, W));
        assertEquals(8, score(23.0, 30, W));    // fitness: middle of 21 and ACE average 25
        assertEquals(6, score(25.0, 30, W));    // ACE average from 25 %
        assertEquals(5, score(32.9, 30, W));
        assertEquals(4, score(33.0, 30, W));    // Gallagher 20-39: healthy below 33 %
        assertEquals(2, score(39.0, 30, W));    // Gallagher 20-39: obese from 39 %
        assertEquals(1, score(45.0, 30, W));
    }

    @Test
    public void olderWomen() {
        assertEquals(7, score(22.9, 50, W));
        assertEquals(10, score(23.0, 50, W));   // Gallagher 40-59: healthy from 23 %
        assertEquals(9, score(23.5, 50, W));
        assertEquals(8, score(24.0, 50, W));    // fitness: middle of 23 and ACE average 26, whole
        assertEquals(6, score(26.0, 50, W));
        assertEquals(4, score(34.0, 50, W));    // Gallagher 40-59
        assertEquals(2, score(40.0, 50, W));
        assertEquals(7, score(23.9, 70, W));
        assertEquals(10, score(24.0, 70, W));   // Gallagher 60-79: healthy from 24 %
        assertEquals(8, score(26.0, 70, W));    // fitness: middle of 24 and ACE average 28
        assertEquals(6, score(28.0, 70, W));    // ACE average moved up by 3
        assertEquals(4, score(36.0, 70, W));    // Gallagher 60-79
        assertEquals(2, score(42.0, 70, W));
    }

    @Test
    public void shownValueDecides() {
        assertEquals(4, score(19.96, 30, M));   // shown as "20,0 %"
    }

    @Test
    public void bmiCorrectsByOnePoint() {
        assertEquals(9, FitnessScore.of(8.0, 18.4, NAN, 180, 30, M).score);   // WHO underweight
        assertEquals(10, FitnessScore.of(8.0, 18.5, NAN, 180, 30, M).score);
        assertEquals(6, FitnessScore.of(18.0, 29.9, NAN, 180, 30, M).score);  // overweight by BMI costs nothing
        assertEquals(5, FitnessScore.of(18.0, 30.0, NAN, 180, 30, M).score);  // WHO obese
        assertEquals(1, FitnessScore.of(30.0, 35.0, NAN, 180, 30, M).score);  // never below 1
    }

    @Test
    public void lowMuscleCorrectsByOnePoint() {
        // 1.80 m: 8.50 kg/m² = 27.54 kg
        assertEquals(7, FitnessScore.of(14.0, BMI_OK, 27.5, 180, 30, M).score);
        assertEquals(8, FitnessScore.of(14.0, BMI_OK, 27.6, 180, 30, M).score);
        // 1.60 m: 5.75 kg/m² = 14.72 kg
        assertEquals(7, FitnessScore.of(23.0, BMI_OK, 14.7, 160, 30, W).score);
        assertEquals(8, FitnessScore.of(23.0, BMI_OK, 14.8, 160, 30, W).score);
        // both corrections
        FitnessScore both = FitnessScore.of(14.0, 31.0, 27.0, 180, 30, M);
        assertEquals(6, both.score);
        assertTrue(both.text, both.text.contains("Je ein Punkt Abzug: BMI 31,0 (WHO: Adipositas), wenig Muskelmasse"));
    }

    @Test
    public void noScoreWithoutFatOrProfile() {
        FitnessScore noFat = FitnessScore.of(NAN, BMI_OK, NAN, 180, 30, M);
        assertEquals(0, noFat.score);
        assertEquals(FitnessScore.HINT_FAT, noFat.text);
        assertEquals(FitnessScore.HINT_PROFILE, FitnessScore.of(20, BMI_OK, NAN, 180, 0, M).text);
        assertEquals(FitnessScore.HINT_PROFILE, FitnessScore.of(20, BMI_OK, NAN, 180, 30, Profile.UNSET).text);
        assertEquals(0, FitnessScore.of(20, BMI_OK, NAN, 180, 30, Profile.UNSET).score);
    }

    @Test
    public void weighInWithoutResistanceOrProfileHasNoScore() {
        Weighings.Weighing weightOnly = new Weighings.Weighing(1_700_000_000_000L, 8000, 0);
        Profile full = new Profile(180, 1990, M);
        assertEquals(FitnessScore.HINT_FAT, FitnessScore.of(weightOnly, full).text);
        Weighings.Weighing measured = new Weighings.Weighing(1_700_000_000_000L, 8000, 500);
        assertEquals(FitnessScore.HINT_PROFILE, FitnessScore.of(measured, new Profile(180, 0, M)).text);
        assertTrue(FitnessScore.of(measured, full).score > 0);
    }

    @Test
    public void sentencesSayWhatTheValuesMean() {
        assertEquals("Körperfett 24,0 %: für Männer ab 60 im gesunden Bereich, Sportler liegen unter 23 %. "
                + "BMI 22,0 – laut WHO Normalgewicht.", FitnessScore.of(24.0, BMI_OK, NAN, 180, 65, M).text);
        assertEquals("Körperfett 12,0 %: für Männer bis 39 im Bereich von Leistungssportlern. "
                + "BMI 26,0 – laut WHO Übergewicht.", FitnessScore.of(12.0, 26.0, NAN, 180, 30, M).text);
        assertEquals("Körperfett 36,0 %: für Frauen von 40 bis 59 etwas viel – gesund ist unter 34 %. "
                + "Ein Punkt Abzug: BMI 30,5 (WHO: Adipositas).", FitnessScore.of(36.0, 30.5, NAN, 165, 50, W).text);
        assertTrue(FitnessScore.of(4.0, BMI_OK, NAN, 180, 30, M).text.contains("auf Dauer zu wenig"));
        assertEquals("Körperfett 10,0 %: sehr wenig – unter dem gesunden Bereich (ab 13 %), auf Dauer zu wenig. "
                + "BMI 22,0 – laut WHO Normalgewicht.", FitnessScore.of(10.0, BMI_OK, NAN, 180, 65, M).text);
    }

    /** The score and the body-fat tile (Ranges.fat) read the same: "Top-Athlet" only inside the green band. */
    @Test
    public void topAthleteOnlyWhereTheTileIsGreen() {
        for (char sex : new char[]{M, W}) {
            for (int age : new int[]{25, 45, 65, 85}) {
                boolean top = false;
                for (int tenth = 0; tenth <= 600; tenth++) {
                    double fat = tenth / 10.0;
                    int s = score(fat, age, sex);
                    Ranges.Zone z = Ranges.fat(fat, sex, age).zone();
                    if (s >= 9) {
                        assertEquals(sex + " " + age + " " + fat, Ranges.Zone.GOOD, z);
                        top = true;
                    }
                }
                assertTrue("no top band for " + sex + " " + age, top);   // 9-10 reachable for everyone
            }
        }
    }
    private static java.util.List<History.Point> scores(int... s) {
        java.util.List<History.Point> out = new java.util.ArrayList<>();
        for (int i = 0; i < s.length; i++) out.add(new History.Point(i, s[i], FitnessScore.label(s[i])));
        return out;
    }

    @Test
    public void theMeanOfAllScoresAsTheAverageBarShowsIt() {
        // Doc, 09.12.2026: "die Bar ... als Durchschnitt von allen" - to one decimal, as shown
        assertEquals(7.4, FitnessScore.mean(scores(8, 7, 7, 8, 7)), 1e-9);
        assertEquals(8.0, FitnessScore.mean(scores(8)), 1e-9);
        assertEquals(6.7, FitnessScore.mean(scores(6, 7, 7)), 1e-9);              // 6.666... shown as 6,7
        assertTrue(Double.isNaN(FitnessScore.mean(scores())));
        assertTrue(Double.isNaN(FitnessScore.mean(null)));
        assertEquals("Ø 7,4 fit", FitnessScore.meanLabel(7.4));
        assertEquals("Ø 8,0 fit", FitnessScore.meanLabel(8.0));                   // always one decimal
        assertEquals("Ø 8,5 Top-Athlet", FitnessScore.meanLabel(8.5));            // the word of the score it rounds to
        assertEquals("Ø 6,4 solide", FitnessScore.meanLabel(6.4));
        assertEquals("Ø 1,0 grottenschlecht", FitnessScore.meanLabel(1.0));
        assertEquals("", FitnessScore.meanLabel(Double.NaN));
        assertEquals("", FitnessScore.meanLabel(0));
        assertEquals(10, FitnessScore.rounded(9.96));
        assertEquals(0, FitnessScore.rounded(Double.NaN));
    }

    @Test
    public void scoresOnTheChartAreBareWholesOrOneDecimal() {
        assertEquals("8", FitnessScore.number(8));
        assertEquals("7,4", FitnessScore.number(7.4));
        assertEquals("7", FitnessScore.number(7.04));    // rounds to a whole on screen
        assertEquals("10", FitnessScore.number(10));
    }

    @Test
    public void aMeanTakesTheColourBetweenItsNeighbours() {
        int low = 0xFFB02418, mid = 0xFFF5C242, high = 0xFF799E31;
        assertEquals(ScoreBar.colorFor(7, low, mid, high), ScoreBar.colorFor(7.0, low, mid, high));
        assertEquals(low, ScoreBar.colorFor(1.0, low, mid, high));
        assertEquals(high, ScoreBar.colorFor(10.0, low, mid, high));
        int c74 = ScoreBar.colorFor(7.4, low, mid, high), c7 = ScoreBar.colorFor(7, low, mid, high);
        int c8 = ScoreBar.colorFor(8, low, mid, high);
        int g = (c74 >> 8) & 0xFF;   // the green channel moves monotonically from mid to high here
        assertTrue(Math.min((c7 >> 8) & 0xFF, (c8 >> 8) & 0xFF) <= g && g <= Math.max((c7 >> 8) & 0xFF, (c8 >> 8) & 0xFF));
    }
}
