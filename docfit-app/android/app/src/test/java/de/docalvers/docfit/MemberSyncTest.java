package de.docalvers.docfit;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/**
 * The member mode of the sync (20261209_docfit_member.sql, Doc 09.12.2026: "ihre Daten unter Cutie, meine unter Doc,
 * aber einsehbar"): a member's phone (mine = 1) sends only her person's rows into Doc's household, never Doc's rows,
 * times or steps; another person's row always comes from the server; her first pull lets the server win everywhere.
 * Doc's own phone (mine = -1) behaves exactly as before. Made-up values and a made-up household id only.
 */
public class MemberSyncTest {
    private static final long T1 = 1_795_000_000_000L, T2 = T1 + 86_400_000L, T3 = T2 + 86_400_000L;
    private static final String HOUSE = "00000000-0000-4000-8000-000000000001";   // made up, no real account

    private static Map<String, SyncRows.Row> weighings(String docJson, String herJson) {
        Map<String, SyncRows.Row> m = new TreeMap<>();
        SyncRows.weighings(docJson, 0, m);
        SyncRows.weighings(herJson, 1, m);
        return m;
    }

    private static String w(long t, int centiKg) {
        return "[{\"time\":" + t + ",\"centiKg\":" + centiKg + ",\"ohm\":0}]";
    }

    @Test
    public void aMemberSendsOnlyHerOwnPersonsRows() {
        Map<String, SyncRows.Row> local = weighings(w(T1, 8550), w(T2, 6210));
        SyncPlan.Push p = SyncPlan.push(SyncRows.WEIGHING, local, new HashMap<>(), 1);
        assertEquals(1, p.upserts.size());
        assertEquals(1, p.upserts.get(0).num("person"));
        assertEquals(0, p.skipped);   // Doc's row is not "refused", simply not hers
        // Doc's own phone sends both, exactly as before
        assertEquals(2, SyncPlan.push(SyncRows.WEIGHING, local, new HashMap<>(), -1).upserts.size());
        assertEquals(2, SyncPlan.push(SyncRows.WEIGHING, local, new HashMap<>()).upserts.size());
    }

    @Test
    public void aMemberNeverSendsDocsTimesOrSteps() {
        Map<String, SyncRows.Row> runs = new TreeMap<>();
        SyncRows.runs("[{\"start\":" + T1 + ",\"duration\":61000,\"kind\":\"Planks\"}]", runs);
        assertEquals(0, SyncPlan.push(SyncRows.RUN, runs, new HashMap<>(), 1).size());
        Map<String, SyncRows.Row> steps = new TreeMap<>();
        SyncRows.steps("{\"2026-12-04\":7432}", steps);
        assertEquals(0, SyncPlan.push(SyncRows.STEPS, steps, new HashMap<>(), 1).size());
        // a time gone from her phone is no tombstone either
        Map<String, String> synced = new HashMap<>();
        synced.put(String.valueOf(T1), runs.get(String.valueOf(T1)).canon());
        assertEquals(0, SyncPlan.push(SyncRows.RUN, new TreeMap<>(), synced, 1).size());
        assertEquals(1, SyncPlan.push(SyncRows.RUN, new TreeMap<>(), synced, -1).tombstones.size());   // Doc: as before
    }

    @Test
    public void aMemberDeletesOnlyHerOwnRows() {
        Map<String, SyncRows.Row> both = weighings(w(T1, 8550), w(T2, 6210));
        Map<String, String> synced = new HashMap<>();
        for (SyncRows.Row r : both.values()) synced.put(r.key, r.canon());
        SyncPlan.Push p = SyncPlan.push(SyncRows.WEIGHING, new TreeMap<>(), synced, 1);   // both gone from her phone
        assertEquals(1, p.tombstones.size());
        assertEquals(1, p.tombstones.get(0).num("person"));
        assertTrue(p.upserts.isEmpty());
    }

    @Test
    public void aRowThatIsDocsOnTheServerIsNeverSentByHer() {
        // the server (as last synced) has the weigh-in as Doc's; on her phone it reads as hers (it cannot happen through
        // the screen, but the database would refuse it and hold back the whole table)
        Map<String, SyncRows.Row> docs = weighings(w(T1, 8550), null);
        Map<String, String> synced = new HashMap<>();
        synced.put(String.valueOf(T1), docs.get(String.valueOf(T1)).canon());
        Map<String, SyncRows.Row> local = weighings(null, w(T1, 8550));
        assertEquals(0, SyncPlan.push(SyncRows.WEIGHING, local, synced, 1).size());
    }

    @Test
    public void anotherPersonsRowAlwaysComesFromTheServer() {
        // Doc's weigh-in on her phone differs from what was synced (and from the server): the server's version wins
        Map<String, SyncRows.Row> docsThen = weighings(w(T1, 8550), null);
        Map<String, String> synced = new HashMap<>();
        synced.put(String.valueOf(T1), docsThen.get(String.valueOf(T1)).canon());
        Map<String, SyncRows.Row> local = weighings(w(T1, 8000), null);
        SyncRows.Row server = SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T1, "person", 0, "centi_kg", 8500,
                "ohm", 0);
        SyncPlan.Pull p = SyncPlan.pull(local, synced, new ArrayList<>(Arrays.asList(server)), 1, false);
        assertEquals(8500, p.put.get(String.valueOf(T1)).num("centi_kg"));
        // on Doc's phone the same situation keeps the phone's change (as always)
        Map<String, String> synced2 = new HashMap<>();
        synced2.put(String.valueOf(T1), docsThen.get(String.valueOf(T1)).canon());
        assertFalse(SyncPlan.pull(local, synced2, new ArrayList<>(Arrays.asList(server)), -1, false).changesPhone());
    }

    @Test
    public void aDocsRowMissingOnHerPhoneComesBackEvenUnchanged() {
        Map<String, SyncRows.Row> docs = weighings(w(T1, 8550), null);
        SyncRows.Row server = docs.get(String.valueOf(T1));
        Map<String, String> synced = new HashMap<>();
        synced.put(server.key, server.canon());
        SyncPlan.Pull p = SyncPlan.pull(new TreeMap<>(), synced, new ArrayList<>(Arrays.asList(server)), 1, false);
        assertTrue(p.put.containsKey(server.key));
    }

    @Test
    public void herOwnChangeIsKeptLikeOnDocsPhone() {
        Map<String, SyncRows.Row> then = weighings(null, w(T2, 6210));
        Map<String, String> synced = new HashMap<>();
        SyncPlan.pushed(SyncPlan.push(SyncRows.WEIGHING, then, synced, 1), synced);
        Map<String, SyncRows.Row> local = weighings(null, "[{\"time\":" + T2 + ",\"centiKg\":6210,\"ohm\":0,\"waistMm\":800}]");
        SyncRows.Row server = SyncRows.row(SyncRows.WEIGHING, false, "measured_at", T2, "person", 1, "centi_kg", 6200,
                "ohm", 0);
        assertFalse(SyncPlan.pull(local, synced, new ArrayList<>(Arrays.asList(server)), 1, false).changesPhone());
        assertEquals(1, SyncPlan.push(SyncRows.WEIGHING, local, synced, 1).upserts.size());
    }

    @Test
    public void theFirstPullNeverLetsAnEmptyProfileOverwriteHers() {
        // her fresh phone: an empty profile for person 1; the household has her name and height
        Map<String, SyncRows.Row> local = new TreeMap<>();
        SyncRows.Row empty = SyncRows.profile(1, null, 0, 0, "", true);
        local.put(empty.key, empty);
        SyncRows.Row hers = SyncRows.profile(1, "Gast", 170, 1970, "w", true);   // made-up values
        Map<String, String> synced = new HashMap<>();
        SyncPlan.Pull p = SyncPlan.pull(local, synced, new ArrayList<>(Arrays.asList(hers)), 1, true);
        assertEquals(170, p.put.get("1").num("height_cm"));
        assertEquals(hers.canon(), synced.get("1"));
        // without the first-pull rule the phone's empty profile would have won and gone up
        Map<String, String> synced2 = new HashMap<>();
        assertFalse(SyncPlan.pull(local, synced2, new ArrayList<>(Arrays.asList(hers)), 1, false).changesPhone());
        assertEquals(1, SyncPlan.push(SyncRows.PROFILE, local, synced2, 1).upserts.size());
    }

    @Test
    public void aTombstoneOfDocsRowRemovesItFromHerPhone() {
        Map<String, SyncRows.Row> local = weighings(w(T1, 8000), null);   // even if it reads differently there
        SyncRows.Row gone = SyncRows.row(SyncRows.WEIGHING, true, "measured_at", T1, "person", 0, "centi_kg", 8550, "ohm", 0);
        SyncPlan.Pull p = SyncPlan.pull(local, new HashMap<>(), new ArrayList<>(Arrays.asList(gone)), 1, false);
        assertTrue(p.remove.contains(String.valueOf(T1)));
    }

    @Test
    public void docsTimesAndStepsComeDownOntoHerPhone() {
        SyncRows.Row run = SyncRows.row(SyncRows.RUN, false, "started_at", T3, "duration_ms", 61000, "kind", "Planks");
        SyncPlan.Pull p = SyncPlan.pull(new TreeMap<>(), new HashMap<>(), new ArrayList<>(Arrays.asList(run)), 1, false);
        assertTrue(p.put.containsKey(String.valueOf(T3)));
        SyncRows.Row day = SyncRows.row(SyncRows.STEPS, false, "day", "2026-12-04", "steps", 7432);
        List<SyncRows.Row> remote = new ArrayList<>(Arrays.asList(day));
        assertTrue(SyncPlan.pull(new TreeMap<>(), new HashMap<>(), remote, 1, false).put.containsKey("2026-12-04"));
    }

    @Test
    public void aMembersRowNamesTheHouseholdDocsDoesNot() throws Exception {
        SyncRows.Row r = weighings(null, w(T2, 6210)).get(String.valueOf(T2));
        JSONObject hers = r.wire(null, HOUSE);
        assertEquals(HOUSE, hers.getString("user_id"));
        JSONObject docs = r.wire(null);
        assertFalse(docs.has("user_id"));   // Doc's phone: exactly the columns as before, the database takes his uid
        assertEquals(docs.toString(), r.wire(null, null).toString());
        assertTrue(r.wire(T3, HOUSE).has("deleted_at"));
    }

    @Test
    public void personsOfTables() {
        assertTrue(SyncRows.hasPerson(SyncRows.WEIGHING));
        assertTrue(SyncRows.hasPerson(SyncRows.PROFILE));
        assertTrue(SyncRows.hasPerson(SyncRows.FAST));
        assertFalse(SyncRows.hasPerson(SyncRows.RUN));
        assertFalse(SyncRows.hasPerson(SyncRows.STEPS));
        assertEquals(-1, SyncRows.personOf(SyncRows.row(SyncRows.RUN, false, "started_at", T1, "duration_ms", 1000,
                "kind", "")));
    }

    @Test
    public void theServerSaysWhoIsAMember() throws Exception {
        assertNull(SyncClient.member(null));
        assertNull(SyncClient.member("null"));
        assertNull(SyncClient.member(" "));
        SyncClient.Member m = SyncClient.member("{\"person\":1,\"household\":\"" + HOUSE + "\"}");
        assertEquals(1, m.person);
        assertEquals(HOUSE, m.household);
        assertNull(SyncClient.member("{\"person\":0,\"household\":\"" + HOUSE + "\"}"));   // never Doc's person
        assertNull(SyncClient.member("{\"person\":1,\"household\":\"x\"}"));
    }
}
