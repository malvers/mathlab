// The slideshow of a print (Doc, 10.12.2026: "dass in der Mitte oben, wo jetzt das eine Bild ist, dort
// wechselnd die Bilder kommen. So breit wie das; wenn es vom Seitenverhältnis länger ist, dann ist es halt länger,
// wenn es schmaler ist, halt schmaler. Als Modus, als Slideshow. Schön ineinander überblenden, langsam. Und dann immer
// so einen leichten Ken-Burns-Effekt rein.") - plain arithmetic without AppKit, so that tests/slideshow_test.swift can
// check it on its own. main.swift (SlideShow) drives the layers, the timers and the window with it.

import Foundation

/// How long a picture stands and how long a crossfade takes, in seconds; both read at every picture, so a change needs
/// no restart:
///     defaults write de.docalvers.deskphoto slideInterval -float 11
///     defaults write de.docalvers.deskphoto slideFade -float 2.5
enum SlideTiming {
    static let interval = 11.0      // a picture stands this long between two crossfades
    static let fade = 2.5           // the slow crossfade

    /// The stored value, or the default when there is none (0); never under 3 s.
    static func interval(_ stored: Double) -> Double { stored > 0 ? max(3, stored) : interval }

    /// The stored value, or the default when there is none (0); between 0.3 and 10 s.
    static func fade(_ stored: Double) -> Double { stored > 0 ? min(10, max(0.3, stored)) : fade }
}

/// The print keeps its width and hangs from the middle of its top edge; its height follows the picture it shows.
/// Points are (x, y) in screen coordinates, y up; `angle` turns the print counter-clockwise, as PhotoRec.angle.
enum SlideGeometry {
    /// The height of a print `width` wide that shows a picture of `aspect` (width / height).
    static func height(width: Double, aspect: Double) -> Double { width / max(aspect, 1e-6) }

    /// The middle of the top edge of a print `height` high whose middle is `centre`.
    static func top(centre c: (x: Double, y: Double), height h: Double, angle a: Double) -> (x: Double, y: Double) {
        (c.x - h / 2 * sin(a), c.y + h / 2 * cos(a))
    }

    /// The middle of a print `height` high that hangs from `top`, the middle of its top edge.
    static func centre(top t: (x: Double, y: Double), height h: Double, angle a: Double) -> (x: Double, y: Double) {
        (t.x + h / 2 * sin(a), t.y - h / 2 * cos(a))
    }

    /// How far the print's middle lies from the middle it has with its own picture (`ownAspect`, the one recorded in
    /// photos.json) while it shows a picture of `aspect`: the top edge stays, so a taller picture reaches further down.
    static func offset(width w: Double, ownAspect: Double, aspect: Double, angle a: Double) -> (x: Double, y: Double) {
        let d = (height(width: w, aspect: ownAspect) - height(width: w, aspect: aspect)) / 2
        return (-d * sin(a), d * cos(a))
    }
}

/// The crossfade (Doc, 10.12.2026: "Blend einfach nur ein- und ausblenden, nicht die Größe von dem anderen Bild
/// irgendwie vorher verändern"): each picture at its own size, in its own rounded frame; the old one on top fades out
/// while the new one beneath fades in. The new one rises early (Core Animation's easeOut), the old one goes late
/// (easeIn), so where both lie the print stays nearly opaque - with two straight fades it would thin out to 75 %.
enum SlideFade {
    /// Cubic Bézier control points (x1, y1, x2, y2), as CAMediaTimingFunction(controlPoints:) takes them.
    static let incoming = (0.0, 0.0, 0.58, 1.0)     // easeOut
    static let outgoing = (0.42, 0.0, 1.0, 1.0)     // easeIn

    /// The curve `c` at `progress` (0...1): how far the fade has got.
    static func at(_ c: (Double, Double, Double, Double), _ progress: Double) -> Double {
        let p = min(1, max(0, progress))
        func bezier(_ t: Double, _ a: Double, _ b: Double) -> Double {
            3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t
        }
        var lo = 0.0, hi = 1.0
        for _ in 0..<40 {                       // x(t) rises monotonically: find the t whose x is p
            let mid = (lo + hi) / 2
            if bezier(mid, c.0, c.2) < p { lo = mid } else { hi = mid }
        }
        return bezier((lo + hi) / 2, c.1, c.3)
    }

    /// How opaque the print is at `progress` where the new picture (beneath, fading in) and the old one (on top,
    /// fading out) lie over each other.
    static func covered(_ progress: Double) -> Double {
        let new = at(incoming, progress), old = 1 - at(outgoing, progress)
        return old + new * (1 - old)
    }
}

/// The slow move on each picture: a layer as large as the picture, scaled about its middle and shifted.
struct KenBurnsMove: Equatable {
    var fromScale: Double, fromX: Double, fromY: Double
    var toScale: Double, toX: Double, toY: Double
}

enum KenBurns {
    static let zoom = 1.08

    /// The n-th picture's move on a picture `width` × `height`: in from 1.0 to `zoom` for even n, out for odd n. The
    /// zoomed end looks a little to one side, the side turned on by the golden angle from picture to picture, never
    /// more than 80 % of the margin the zoom leaves, so the picture fills its frame at every moment of the move.
    static func move(_ n: Int, width w: Double, height h: Double, zoom z: Double = zoom) -> KenBurnsMove {
        let turn = Double(n) * 137.508 * Double.pi / 180
        let x = cos(turn) * 0.8 * (z - 1) / 2 * w
        let y = sin(turn) * 0.8 * (z - 1) / 2 * h
        return n % 2 == 0 ? KenBurnsMove(fromScale: 1, fromX: 0, fromY: 0, toScale: z, toX: x, toY: y)
                          : KenBurnsMove(fromScale: z, fromX: x, fromY: y, toScale: 1, toX: 0, toY: 0)
    }

    /// True when a layer `width` × `height`, scaled by `scale` about its middle and shifted by (x, y), still covers
    /// the frame it had: no wallpaper shows at any edge.
    static func covers(scale s: Double, x: Double, y: Double, width w: Double, height h: Double) -> Bool {
        s >= 1 && abs(x) <= (s - 1) * w / 2 + 1e-9 && abs(y) <= (s - 1) * h / 2 + 1e-9
    }

    /// The move at `t` (0...1), as Core Animation interpolates it: scale and shift each in a straight line.
    static func at(_ m: KenBurnsMove, _ t: Double) -> (scale: Double, x: Double, y: Double) {
        (m.fromScale + (m.toScale - m.fromScale) * t, m.fromX + (m.toX - m.fromX) * t, m.fromY + (m.toY - m.fromY) * t)
    }
}

/// Which picture comes next.
enum SlideOrder {
    /// The next of `pool` (keys, already in the order of their names) after `current`. `shuffle` false: the one after
    /// `current`, round again after the last. `shuffle` true: one at random among those not shown yet in this round
    /// (`shown`), so none comes twice before all have come, and never `current` again at once while there is another.
    /// Returns the pick and the round's shown keys with it; nil for an empty pool. `random(n)` gives 0..<n.
    static func next(_ pool: [String], current: String?, shown: Set<String>, shuffle: Bool,
                     random: (Int) -> Int) -> (key: String, shown: Set<String>)? {
        guard !pool.isEmpty else { return nil }
        if !shuffle {
            let i = current.flatMap { pool.firstIndex(of: $0) }.map { ($0 + 1) % pool.count } ?? 0
            return (pool[i], shown.union([pool[i]]))
        }
        var round = shown.intersection(pool)
        var open = pool.filter { !round.contains($0) && $0 != current }
        if open.isEmpty {                                  // all through: a new round, still not `current` at once
            round = current.map { [$0] } ?? []
            open = pool.filter { $0 != current }
        }
        guard !open.isEmpty else { return (pool[0], round.union([pool[0]])) }   // only `current` itself
        let pick = open[min(open.count - 1, max(0, random(open.count)))]
        return (pick, round.union([pick]))
    }
}

/// Which pictures go into a slideshow.
enum SlidePick {
    /// A picture counts as a photo when recognised text covers less than this share of it. Doc's photos measure 0, the
    /// screenshots of chats, notes and quotes on his desk 0.095 and more (measured 10.12.2026).
    static let textShareMax = 0.03

    /// Whether a print's picture goes into a slideshow of the desk's pictures: the slideshow's own picture always;
    /// otherwise the print's own choice (right click "In der Diashow"), else only a photo - not a cut-out and not mostly
    /// text (Doc, 10.12.2026: "Fotos ja, reine Screenshots weglassen"). `textShare` nil: not measured yet, so not yet.
    static func include(own: Bool, choice: Bool?, cutOut: Bool, textShare: Double?) -> Bool {
        if own { return true }
        if let c = choice { return c }
        guard let t = textShare else { return false }
        return !cutOut && t < textShareMax
    }

    /// Picture files a slideshow takes from a folder.
    static let fileTypes: Set<String> = ["jpg", "jpeg", "png", "heic", "heif"]

    /// Whether the file `name` is one of them (hidden files never).
    static func isPicture(_ name: String) -> Bool {
        guard !name.hasPrefix("."), let dot = name.lastIndex(of: ".") else { return false }
        return fileTypes.contains(name[name.index(after: dot)...].lowercased())
    }
}
