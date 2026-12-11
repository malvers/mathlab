// Which prints DeskPhoto may show, by the screens that are there - plain logic without AppKit, so that
// tests/showrule_test.swift can check it on its own. main.swift asks it for every print; "Fotos zeigen" and
// DocHere's "Doc is here" come on top of it.

/// What a print is tied to.
enum PrintTie {
    case loose              // not pinned: it lives on the LG
    case pinnedToMac        // pinned to the Mac's own display
    case pinnedElsewhere    // pinned to another screen: the LG itself or a further monitor
}

enum ShowRule {
    /// Whether a print may show. `ownScreen`: a pinned print's own screen is connected and not mirrored (not used for a
    /// loose print); `lg`: Doc's LG is connected. With the LG every print shows as before, a pinned one only on its own
    /// screen; without it only the prints pinned to the Mac's own display (Doc, 04.12.2026, asked whether pinned prints
    /// should show on the MacBook alone: "Nein, nur die, die auf dem MacBook angepinnt sind. Die auf dem LG nicht.
    /// Die sind ja auch nicht angepinnt.").
    static func canShow(_ tie: PrintTie, ownScreen: Bool, lg: Bool) -> Bool {
        switch tie {
        case .loose: return lg
        case .pinnedToMac: return ownScreen
        case .pinnedElsewhere: return ownScreen && lg
        }
    }

    /// Whether a print may show while slideshows run: a slideshow print yes, any other only while there is no slideshow
    /// at all - it rests, hidden at its place (Doc, 10.12.2026: "Wenn wir in dem Modus sind, dass die Bilder geloopt
    /// werden, sollen natürlich die anderen nicht sichtbar sein, sondern nur das in der Mitte."). Comes on top of
    /// canShow: a slideshow print that lives on the LG still shows only with the LG.
    static func showsInMode(isSlideshow: Bool, anySlideshow: Bool) -> Bool { isSlideshow || !anySlideshow }

    /// Whether anything can show anywhere - only then is DocHere's camera asked for. With the LG always (as before,
    /// even with no print yet); without it only while a print pinned to the Mac's own display has its screen.
    static func anyCanShow(lg: Bool, prints: [(tie: PrintTie, ownScreen: Bool)]) -> Bool {
        lg || prints.contains { canShow($0.tie, ownScreen: $0.ownScreen, lg: lg) }
    }
}
