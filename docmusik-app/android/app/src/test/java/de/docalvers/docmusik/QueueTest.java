package de.docalvers.docmusik;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertNotEquals;
import static org.junit.Assert.assertNull;
import static org.junit.Assert.assertSame;
import static org.junit.Assert.assertTrue;

import org.junit.Test;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

/** "Verlauf abspielen" (history order from a song on), "Shuffle" (every song once), "weiter" and the end. */
public class QueueTest {

    /** a history as the app keeps it: newest first (t = 10, 9, ..., 1) */
    private static List<Song> history(int n) {
        List<Song> h = new ArrayList<>();
        for (int i = n; i >= 1; i--) h.add(new Song(i, "s" + i, "A", "", "", "", "", new ArrayList<>()));
        return h;
    }

    @Test
    public void historyInOrderNewestFirstUntilTheEnd() {
        List<Song> h = history(4);
        Queue q = Queue.inOrder(h, 0);
        assertFalse(q.shuffled);
        assertEquals(4, q.size());
        assertSame(h.get(0), q.current());
        assertEquals("Verlauf 1 / 4", q.label());
        assertSame(h.get(1), q.peek(1));
        assertSame(h.get(2), q.peek(2));
        assertSame(h.get(1), q.advance());
        assertSame(h.get(2), q.advance());
        assertSame(h.get(3), q.advance());
        assertEquals("Verlauf 4 / 4", q.label());
        assertNull(q.peek(1));
        assertNull(q.advance());          // the end: nothing more, the current song stays
        assertSame(h.get(3), q.current());
    }

    @Test
    public void aTapOnARowPlaysFromThatSongOn() {
        List<Song> h = history(5);
        Queue q = Queue.inOrder(h, 2);
        assertEquals(3, q.size());
        assertSame(h.get(2), q.current());
        assertSame(h.get(3), q.advance());
        assertSame(h.get(4), q.advance());
        assertNull(q.advance());
        assertTrue(Queue.inOrder(h, 9).isEmpty());
        assertTrue(Queue.inOrder(new ArrayList<>(), 0).isEmpty());
        assertNull(Queue.inOrder(new ArrayList<>(), 0).current());
        assertEquals(5, Queue.inOrder(h, -3).size());
    }

    @Test
    public void shufflePlaysEverySongExactlyOnce() {
        List<Song> h = history(30);
        Queue q = Queue.shuffled(h, new Random(17));
        assertTrue(q.shuffled);
        assertEquals(30, q.size());
        assertTrue(q.label().startsWith("Shuffle 1 / 30"));
        Set<Long> seen = new HashSet<>();
        Song s = q.current();
        while (s != null) {
            assertTrue("twice: " + s.t, seen.add(s.t));
            s = q.advance();
        }
        assertEquals(30, seen.size());
        // the history itself is left alone
        assertEquals(30, h.get(0).t);
        assertEquals(1, h.get(29).t);
    }

    @Test
    public void shuffleIsReallyMixedAndRepeatableWithTheSameSeed() {
        List<Song> h = history(30);
        List<Long> a = order(Queue.shuffled(h, new Random(5)));
        List<Long> b = order(Queue.shuffled(h, new Random(5)));
        List<Long> c = order(Queue.shuffled(h, new Random(6)));
        assertEquals(a, b);
        assertNotEquals(a, c);
        assertNotEquals(order(Queue.inOrder(h, 0)), a);
        // tiny histories
        assertEquals(1, Queue.shuffled(history(1), new Random(1)).size());
        assertTrue(Queue.shuffled(new ArrayList<>(), new Random(1)).isEmpty());
    }

    private static List<Long> order(Queue q) {
        List<Long> out = new ArrayList<>();
        for (Song s = q.current(); s != null; s = q.advance()) out.add(s.t);
        return out;
    }
}
