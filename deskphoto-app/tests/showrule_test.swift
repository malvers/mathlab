// Tests for showrule.swift (which prints may show, by the screens that are there). Run from deskphoto-app/:
//     swiftc -parse-as-library -o /tmp/showrule-test showrule.swift tests/showrule_test.swift && /tmp/showrule-test

import Foundation

@main
enum ShowRuleTest {
    static var failures = 0

    static func check(_ ok: Bool, _ what: String) {
        print((ok ? "ok    " : "FAIL  ") + what)
        if !ok { failures += 1 }
    }

    static func main() {
        // LG and MacBook: everything as before, a pinned print on its own screen
        check(ShowRule.canShow(.loose, ownScreen: false, lg: true), "LG there: a loose print shows")
        check(ShowRule.canShow(.pinnedToMac, ownScreen: true, lg: true), "LG there: a print pinned to the MacBook shows")
        check(ShowRule.canShow(.pinnedElsewhere, ownScreen: true, lg: true), "LG there: a print pinned to the LG shows")
        check(!ShowRule.canShow(.pinnedToMac, ownScreen: false, lg: true),
              "LG there, lid closed or MacBook mirrored: its pinned print hides")

        // MacBook alone (Doc, 04.12.2026): only the prints pinned to it
        check(ShowRule.canShow(.pinnedToMac, ownScreen: true, lg: false), "MacBook alone: a print pinned to it shows")
        check(!ShowRule.canShow(.loose, ownScreen: false, lg: false), "MacBook alone: a loose print (it lives on the LG) hides")
        check(!ShowRule.canShow(.pinnedElsewhere, ownScreen: false, lg: false), "MacBook alone: a print pinned to the LG hides")
        check(!ShowRule.canShow(.pinnedToMac, ownScreen: false, lg: false),
              "MacBook mirrored to a beamer: the print pinned to it hides")
        check(!ShowRule.canShow(.pinnedElsewhere, ownScreen: true, lg: false),
              "without the LG a print pinned to a further monitor hides, even while that monitor is there")

        // DocHere's camera only while something can show
        check(ShowRule.anyCanShow(lg: true, prints: []), "LG there, no print yet: camera asked for, as before")
        check(!ShowRule.anyCanShow(lg: false, prints: [(.loose, false), (.pinnedElsewhere, false)]),
              "MacBook alone without a print pinned to it: no camera, as before")
        check(ShowRule.anyCanShow(lg: false, prints: [(.loose, false), (.pinnedToMac, true)]),
              "MacBook alone with a print pinned to it: camera asked for")
        check(!ShowRule.anyCanShow(lg: false, prints: [(.pinnedToMac, false)]),
              "MacBook mirrored: its pinned print cannot show, no camera")
        check(!ShowRule.anyCanShow(lg: false, prints: [(.pinnedElsewhere, true)]),
              "a print pinned to a further monitor does not ask for the camera without the LG")

        // A slideshow running (Doc, 10.12.2026): only the slideshow print shows, the others rest
        check(ShowRule.showsInMode(isSlideshow: false, anySlideshow: false), "no slideshow: every print as before")
        check(ShowRule.showsInMode(isSlideshow: true, anySlideshow: true), "slideshow on: the slideshow print shows")
        check(!ShowRule.showsInMode(isSlideshow: false, anySlideshow: true), "slideshow on: every other print rests")
        let slideOnLG = ShowRule.canShow(.loose, ownScreen: false, lg: false)
            && ShowRule.showsInMode(isSlideshow: true, anySlideshow: true)
        let macPinnedRests = ShowRule.canShow(.pinnedToMac, ownScreen: true, lg: false)
            && ShowRule.showsInMode(isSlideshow: false, anySlideshow: true)
        check(!slideOnLG && !macPinnedRests,
              "MacBook alone, slideshow on: the slideshow (on the LG) hides, the print pinned to the MacBook rests too")
        check(!ShowRule.anyCanShow(lg: false, prints: []),
              "MacBook alone, slideshow on: nothing left to show, so no camera (only showing prints are passed)")

        print(failures == 0 ? "all passed" : "\(failures) failed")
        if failures > 0 { exit(1) }
    }
}
