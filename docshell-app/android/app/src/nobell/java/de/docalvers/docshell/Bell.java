package de.docalvers.docshell;

/**
 * DocCal and DocTagebuch have no bell: the silent stand-in of src/docdo/.../Bell.java (same methods), so MainActivity
 * stays one for all three apps and these two stay without Firebase. The page sees available: false and offers nothing.
 */
final class Bell {
    private Bell() {
    }

    static String state(MainActivity a, String error) {
        return "{\"available\":false}";
    }

    static void enable(MainActivity a) {
        a.bellResult(state(a, null));
    }

    static void onPermission(MainActivity a, boolean granted) {
    }

    static void disable(MainActivity a) {
    }

    static void openSettings(MainActivity a) {
    }
}
