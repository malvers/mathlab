// Tests for slideshow.swift (a print's slideshow: height by the picture, top edge kept, crossfade pace, Ken Burns,
// order). Run from deskphoto-app/:
//     swiftc -parse-as-library -o /tmp/slideshow-test slideshow.swift tests/slideshow_test.swift && /tmp/slideshow-test

import Foundation

@main
enum SlideshowTest {
    static var failures = 0

    static func check(_ ok: Bool, _ what: String) {
        print((ok ? "ok    " : "FAIL  ") + what)
        if !ok { failures += 1 }
    }

    static func near(_ a: Double, _ b: Double, _ eps: Double = 1e-6) -> Bool { abs(a - b) <= eps }

    static func main() {
        // Height by the picture, the width kept (Doc: "wenn es länger ist, dann ist es halt länger")
        let w = 601.0
        check(near(SlideGeometry.height(width: w, aspect: 9.0 / 16), w * 16 / 9), "portrait picture: the print gets taller")
        check(near(SlideGeometry.height(width: w, aspect: 1.5), w / 1.5), "landscape picture: the print gets flatter")
        check(SlideGeometry.height(width: w, aspect: 0) > 0, "a broken aspect does not divide by zero")

        // The top edge stays where it is, whatever the picture
        let own = 1.086, top = (x: -1701.0, y: 1975.0)
        for aspect in [own, 9.0 / 16, 1.5, 0.75] {
            let h = SlideGeometry.height(width: w, aspect: aspect)
            let c = SlideGeometry.centre(top: top, height: h, angle: 0)
            let t = SlideGeometry.top(centre: c, height: h, angle: 0)
            check(near(c.x, top.x) && near(t.x, top.x) && near(t.y, top.y),
                  String(format: "aspect %.3f: the print hangs from the same top middle", aspect))
        }
        // ... also for a turned print, along its own up direction
        let a = 0.3, h = SlideGeometry.height(width: w, aspect: 0.75)
        let c = SlideGeometry.centre(top: top, height: h, angle: a)
        let back = SlideGeometry.top(centre: c, height: h, angle: a)
        check(near(back.x, top.x) && near(back.y, top.y), "turned print: centre and top middle convert both ways")

        // The recorded middle is that of the print with its own picture; the window's middle moves by the offset
        let rec = (x: -1701.0, y: 1698.0), hOwn = SlideGeometry.height(width: w, aspect: own)
        let ownTop = SlideGeometry.top(centre: rec, height: hOwn, angle: 0)
        for aspect in [9.0 / 16, 1.5] {
            let o = SlideGeometry.offset(width: w, ownAspect: own, aspect: aspect, angle: 0)
            let hh = SlideGeometry.height(width: w, aspect: aspect)
            let shown = SlideGeometry.top(centre: (rec.x + o.x, rec.y + o.y), height: hh, angle: 0)
            check(near(shown.x, ownTop.x) && near(shown.y, ownTop.y),
                  String(format: "offset for aspect %.3f keeps the recorded print's top edge", aspect))
        }
        let zero = SlideGeometry.offset(width: w, ownAspect: own, aspect: own, angle: 0.4)
        check(near(zero.x, 0) && near(zero.y, 0), "its own picture: no offset, photos.json means what it always meant")
        let ot = SlideGeometry.offset(width: w, ownAspect: own, aspect: 0.6, angle: a)
        let hT = SlideGeometry.height(width: w, aspect: 0.6)
        let recTop = SlideGeometry.top(centre: rec, height: hOwn, angle: a)
        let tT = SlideGeometry.top(centre: (rec.x + ot.x, rec.y + ot.y), height: hT, angle: a)
        check(near(tT.x, recTop.x) && near(tT.y, recTop.y), "offset keeps the top edge of a turned print too")

        // The crossfade: only fading, each picture at its own size; where both lie the print stays nearly opaque
        for c in [SlideFade.incoming, SlideFade.outgoing] {
            check(near(SlideFade.at(c, 0), 0) && near(SlideFade.at(c, 1), 1), "a fade curve starts at 0 and ends at 1")
            var rising = true, last = -1.0
            for i in 0...100 { let v = SlideFade.at(c, Double(i) / 100); if v < last - 1e-12 { rising = false }; last = v }
            check(rising, "a fade curve never goes back")
        }
        check(SlideFade.at(SlideFade.incoming, 0.3) > 0.3 && SlideFade.at(SlideFade.outgoing, 0.3) < 0.3,
              "the new picture rises early, the old one goes late")
        check(near(SlideFade.at(SlideFade.incoming, 0.5), 1 - SlideFade.at(SlideFade.outgoing, 0.5), 1e-6),
              "in and out mirror each other")
        var least = 1.0
        for i in 0...100 { least = min(least, SlideFade.covered(Double(i) / 100)) }
        check(least > 0.85, String(format: "where both pictures lie the print never thins below 85 %% (least %.3f)", least))
        check(near(SlideFade.covered(0), 1) && near(SlideFade.covered(1), 1), "fully opaque before and after")
        check(near(SlideFade.at(SlideFade.incoming, -1), 0) && near(SlideFade.at(SlideFade.incoming, 2), 1),
              "progress outside 0...1 is held at the ends")

        // Ken Burns: slight, alternating in and out, the side changing, the frame always filled
        var filled = true, sides = Set<Int>()
        for n in 0..<12 {
            let (pw, ph) = n % 3 == 0 ? (601.0, 1068.0) : (601.0, 400.0)
            let m = KenBurns.move(n, width: pw, height: ph)
            for i in 0...20 {
                let s = KenBurns.at(m, Double(i) / 20)
                if !KenBurns.covers(scale: s.scale, x: s.x, y: s.y, width: pw, height: ph) { filled = false }
            }
            let end = m.toScale > m.fromScale ? (m.toX, m.toY) : (m.fromX, m.fromY)
            sides.insert(Int((atan2(end.1, end.0) * 180 / Double.pi + 360).truncatingRemainder(dividingBy: 360) / 90))
        }
        check(filled, "Ken Burns never shows an edge of the picture")
        check(sides.count >= 3, "Ken Burns looks to different sides from picture to picture")
        let m0 = KenBurns.move(0, width: 601, height: 553), m1 = KenBurns.move(1, width: 601, height: 553)
        check(m0.fromScale == 1 && near(m0.toScale, 1.08) && near(m1.fromScale, 1.08) && m1.toScale == 1,
              "Ken Burns zooms in on one picture and out on the next, 1.0 to 1.08")
        check(!KenBurns.covers(scale: 1.0, x: 1, y: 0, width: 100, height: 100), "a shift without zoom would show an edge")

        // Order: at random without repeats until all came, or by name
        let pool = ["a", "b", "c", "d", "e"]
        var shown: Set<String> = ["a"], current = "a", seen: [String] = ["a"]
        var rng = SystemRandomNumberGenerator()
        for _ in 0..<4 {
            let n = SlideOrder.next(pool, current: current, shown: shown, shuffle: true) { Int.random(in: 0..<$0, using: &rng) }!
            seen.append(n.key); shown = n.shown; current = n.key
        }
        check(Set(seen) == Set(pool), "random: all five come once before any comes again")
        let n6 = SlideOrder.next(pool, current: current, shown: shown, shuffle: true) { _ in 0 }!
        check(n6.key != current && n6.shown == [current, n6.key], "random: a new round starts, never the last one at once")
        var noRepeat = true
        var s2: Set<String> = [], c2: String? = nil
        for _ in 0..<200 {
            let n = SlideOrder.next(pool, current: c2, shown: s2, shuffle: true) { Int.random(in: 0..<$0, using: &rng) }!
            if n.key == c2 { noRepeat = false }
            s2 = n.shown; c2 = n.key
        }
        check(noRepeat, "random: never the same picture twice in a row (200 picks)")
        check(SlideOrder.next(pool, current: "c", shown: [], shuffle: false) { _ in 0 }?.key == "d", "by name: the next one")
        check(SlideOrder.next(pool, current: "e", shown: [], shuffle: false) { _ in 0 }?.key == "a", "by name: round again after the last")
        check(SlideOrder.next(pool, current: "gone", shown: [], shuffle: false) { _ in 0 }?.key == "a",
              "by name: a picture that has gone starts at the first")
        check(SlideOrder.next(["a"], current: "a", shown: ["a"], shuffle: true) { _ in 0 }?.key == "a",
              "only one picture: it stays")
        check(SlideOrder.next([], current: "a", shown: [], shuffle: true) { _ in 0 } == nil, "no picture: nothing")
        let shrunk = SlideOrder.next(["b", "c"], current: "b", shown: ["a", "b", "x"], shuffle: true) { _ in 0 }!
        check(shrunk.key == "c", "random: keys that left the pool do not block the round")

        // Which pictures: photos yes, pure screenshots and cut-outs no, Doc's own choice wins
        check(SlidePick.include(own: true, choice: false, cutOut: true, textShare: 1), "the slideshow's own picture always")
        check(SlidePick.include(own: false, choice: nil, cutOut: false, textShare: 0), "a photo (no text) comes")
        check(!SlidePick.include(own: false, choice: nil, cutOut: false, textShare: 0.095), "a chat screenshot (0.095 text) stays out")
        check(!SlidePick.include(own: false, choice: nil, cutOut: true, textShare: 0), "a cut-out stays out")
        check(!SlidePick.include(own: false, choice: nil, cutOut: false, textShare: nil), "not measured yet: not yet")
        check(SlidePick.include(own: false, choice: true, cutOut: false, textShare: 0.4), "\"In der Diashow\" brings a screenshot in")
        check(!SlidePick.include(own: false, choice: false, cutOut: false, textShare: 0), "\"In der Diashow\" off takes a photo out")
        check(SlidePick.isPicture("IMG_0001.HEIC") && SlidePick.isPicture("a.jpeg") && SlidePick.isPicture("b.png"),
              "folder: jpg/jpeg/png/heic count, any case")
        check(!SlidePick.isPicture(".hidden.jpg") && !SlidePick.isPicture("notes.txt") && !SlidePick.isPicture("jpg"),
              "folder: hidden files, other files and names without a type do not")

        // Timing defaults and limits
        check(SlideTiming.interval(0) == 11 && SlideTiming.fade(0) == 2.5, "defaults: 11 s standing, 2.5 s crossfade")
        check(SlideTiming.interval(1) == 3 && SlideTiming.interval(20) == 20, "interval: at least 3 s, else as set")
        check(SlideTiming.fade(0.1) == 0.3 && SlideTiming.fade(30) == 10, "fade: between 0.3 and 10 s")

        print(failures == 0 ? "all passed" : "\(failures) failed")
        if failures > 0 { exit(1) }
    }
}
