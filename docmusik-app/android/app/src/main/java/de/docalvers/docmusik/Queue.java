package de.docalvers.docmusik;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;

/**
 * What the player plays one after another: the history (or "Meine Liste", as shown) in its order from a given song
 * on, or all of it shuffled. A snapshot - songs recognised while it plays do not join it. "weiter" and the end of a
 * song move on; at the end of the queue the player stops.
 */
final class Queue {
    static final String HISTORY = "Verlauf", HISTORY_SHUFFLE = "Shuffle";
    static final String LIST = "Meine Liste", LIST_SHUFFLE = "Zufall";

    final List<Song> songs;
    final boolean shuffled;
    /** true = from "Meine Liste" (its hidden songs are skipped), false = from the history */
    final boolean fromList;
    private int pos;

    private Queue(List<Song> songs, boolean shuffled, boolean fromList, int pos) {
        this.songs = songs;
        this.shuffled = shuffled;
        this.fromList = fromList;
        this.pos = pos;
    }

    /** The history from {@code start} on, in its order ("Verlauf abspielen" = start 0, a tap on a song = its row). */
    static Queue inOrder(List<Song> history, int start) {
        return inOrder(history, start, false);
    }

    /** {@code songs} from {@code start} on, in their order; {@code fromList} = "Meine Liste" as it is shown. */
    static Queue inOrder(List<Song> songs, int start, boolean fromList) {
        List<Song> s = new ArrayList<>();
        for (int i = Math.max(0, start); i < songs.size(); i++) s.add(songs.get(i));
        return new Queue(s, false, fromList, 0);
    }

    /** Every song of the history once, in random order (Fisher-Yates via Collections.shuffle). */
    static Queue shuffled(List<Song> history, Random rnd) {
        return shuffled(history, rnd, false);
    }

    /** Every one of {@code songs} once, in random order ("Shuffle" of the history, "Zufall" of the list). */
    static Queue shuffled(List<Song> songs, Random rnd, boolean fromList) {
        List<Song> s = new ArrayList<>(songs);
        Collections.shuffle(s, rnd);
        return new Queue(s, true, fromList, 0);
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

    /** "Verlauf 3 / 27", "Shuffle 3 / 27", "Meine Liste 3 / 455" or "Zufall 3 / 455" */
    String label() {
        String name = fromList ? (shuffled ? LIST_SHUFFLE : LIST) : (shuffled ? HISTORY_SHUFFLE : HISTORY);
        return name + " " + place() + " / " + size();
    }

    /** what the bar says when the last song has played */
    String endText() {
        if (shuffled) return "Alle Lieder gespielt.";
        return fromList ? "Ende der Liste." : "Ende des Verlaufs.";
    }
}
