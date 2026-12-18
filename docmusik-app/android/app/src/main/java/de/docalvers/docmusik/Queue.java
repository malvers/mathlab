package de.docalvers.docmusik;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

/**
 * What the player plays one after another: the history in its order (newest first) from a given song on, or all of
 * it shuffled. A snapshot - songs recognised while it plays do not join it. "weiter" and the end of a song move on;
 * at the end of the queue the player stops.
 */
final class Queue {
    final List<Song> songs;
    final boolean shuffled;
    private int pos;

    private Queue(List<Song> songs, boolean shuffled, int pos) {
        this.songs = songs;
        this.shuffled = shuffled;
        this.pos = pos;
    }

    /** The history from {@code start} on, in its order ("Verlauf abspielen" = start 0, a tap on a song = its row). */
    static Queue inOrder(List<Song> history, int start) {
        List<Song> s = new ArrayList<>();
        for (int i = Math.max(0, start); i < history.size(); i++) s.add(history.get(i));
        return new Queue(s, false, 0);
    }

    /** Every song of the history once, in random order (Fisher-Yates via Collections.shuffle). */
    static Queue shuffled(List<Song> history, Random rnd) {
        List<Song> s = new ArrayList<>(history);
        Collections.shuffle(s, rnd);
        return new Queue(s, true, 0);
    }

    boolean isEmpty() {
        return songs.isEmpty();
    }

    Song current() {
        return pos < songs.size() ? songs.get(pos) : null;
    }

    /** Moves to the next song and returns it; null (and nothing changes) at the end. */
    Song advance() {
        if (pos + 1 >= songs.size()) return null;
        pos++;
        return songs.get(pos);
    }

    /** The song {@code k} places after the current one (k = 1: the next), or null. */
    Song peek(int k) {
        int i = pos + k;
        return i >= 0 && i < songs.size() ? songs.get(i) : null;
    }

    /** 1-based place of the current song, for "3 / 27". */
    int place() {
        return pos + 1;
    }

    int size() {
        return songs.size();
    }

    /** "Verlauf 3 / 27" or "Shuffle 3 / 27" */
    String label() {
        return (shuffled ? "Shuffle " : "Verlauf ") + place() + " / " + size();
    }
}
