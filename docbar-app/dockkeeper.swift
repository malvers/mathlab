import Cocoa

/// Keeps the Dock on the LG ULTRAWIDE while it is connected (Doc, 01.12.2026: "das Dock soll immer auf dem LG
/// bleiben, wenn er dran ist").
///
/// macOS moves the Dock to another display when the pointer rests against that display's bottom edge and keeps
/// pushing for a moment. While the anchor display is connected, a pointer that reaches the last few points of any
/// other display's bottom edge is set back up a little, so it never rests there and the Dock stays where it is.
/// A fast pointer is caught one move early, and a push that goes on is set back further each time (measured: a
/// plain 10 pt set-back held slow pushes but not a fast one of 12 pt per 8 ms).
/// Tools like DockAnchor swallow those mouse events in an event tap instead, which needs Accessibility; a global
/// mouse monitor plus a cursor warp needs no approval at all. Without the anchor display, or with the Dock on a
/// side, nothing is watched and everything behaves as before. The Dock can still move *to* the anchor display.
///
/// Fetching (Doc, 01.12.2026: "Wenn ich den LG anstecke, sollte die Dock-Bar von Mac auf dem LG kommen, kommt nie"):
/// macOS leaves the Dock where it is when a display arrives. When the LG appears - plugged in, or already there when
/// DocBar starts - and the Dock sits on another display, DocBar waits until the LG has settled and the mouse is
/// still, pushes the pointer against the LG's bottom edge for a moment the way a hand would, and puts it back.
/// Posting those moves needs Accessibility, asked for once; without it nothing is fetched, as before.
final class DockKeeper {
    /// The display the Dock belongs to, matched against NSScreen.localizedName.
    static let anchorName = "LG ULTRAWIDE"
    /// How close to a guarded bottom edge counts as "at the edge", in points.
    static let edgeDepth: CGFloat = 3
    /// Where the pointer goes instead: this far above the edge, plus the look-ahead.
    static let setBack: CGFloat = 10
    /// Look-ahead: the pointer counts as at the edge this many of its last moves early (capped).
    static let aheadMoves: CGFloat = 2
    static let maxAhead: CGFloat = 40
    /// Set-backs closer together than this belong to one push; each doubles the jump, up to 2^maxStreak.
    static let streakWindow: TimeInterval = 0.5
    static let maxStreak = 2
    /// A hot corner needs the pointer to touch the corner itself, so near a corner the set-back waits a moment.
    static let cornerWidth: CGFloat = 6
    static let cornerDelay: TimeInterval = 0.05

    /// Open bottom-edge strips of the other displays in global CG coordinates (origin top left, y grows down).
    private(set) var zones: [CGRect] = []
    private var monitors: [Any] = []
    private var cornerPending = false
    private var lastSetBack = Date.distantPast
    private var streak = 0

    /// Fetching: the LG must have been there this long, then the mouse untouched this long (given up after
    /// `stillWait`); the push itself lasts about 0.75 s, and a second one follows only if the first did not work.
    static let settle: TimeInterval = 2
    static let stillFor: TimeInterval = 0.5
    static let stillWait: TimeInterval = 30
    static let askedKey = "dockFetchAskedAccessibility"
    private var anchorPresent = false
    /// Bumped by every new fetch request and when the LG leaves, so an older pending fetch gives up.
    private var fetchGeneration = 0
    /// While DocBar pushes the pointer itself, the edge guard stays out of the way.
    private var fetching = false

    func start() {
        // Fetching posts mouse moves, which needs Accessibility: ask once, never again on later starts.
        if !AXIsProcessTrusted(), !UserDefaults.standard.bool(forKey: Self.askedKey) {
            UserDefaults.standard.set(true, forKey: Self.askedKey)
            let prompt = kAXTrustedCheckOptionPrompt.takeUnretainedValue() as String
            _ = AXIsProcessTrustedWithOptions([prompt: true] as CFDictionary)
        }
        NotificationCenter.default.addObserver(
            forName: NSApplication.didChangeScreenParametersNotification, object: nil, queue: .main
        ) { [weak self] _ in self?.refresh() }
        // The Dock's orientation lives in its own preferences, which send no notification: look again now and then.
        let timer = Timer.scheduledTimer(withTimeInterval: 5, repeats: true) { [weak self] _ in self?.refresh() }
        timer.tolerance = 1
        refresh()
    }

    /// Recomputes the guarded strips and starts or stops listening to the mouse accordingly.
    func refresh() {
        let screens = NSScreen.screens
        let anchor = screens.first { $0.localizedName.contains(Self.anchorName) }
        let present = anchor != nil && screens.count > 1
        if present != anchorPresent {
            anchorPresent = present
            if present { fetchDock(after: Self.settle) } else { fetchGeneration += 1 }
        }
        let newZones: [CGRect]
        if let anchor = anchor, screens.count > 1, Self.dockAtBottom() {
            let anchorBounds = CGDisplayBounds(Self.displayID(anchor))
            let all = screens.map { CGDisplayBounds(Self.displayID($0)) }
            newZones = all.filter { $0 != anchorBounds }.flatMap { Self.openBottomEdge(of: $0, among: all) }
        } else {
            newZones = []
        }
        guard newZones != zones else { return }
        zones = newZones
        if zones.isEmpty {
            monitors.forEach(NSEvent.removeMonitor)
            monitors = []
            NSLog("DocBar dock keeper off")
        } else {
            if monitors.isEmpty {
                // Global: moves over other apps; local: moves while DocBar's own panel is in front.
                if let global = NSEvent.addGlobalMonitorForEvents(matching: .mouseMoved, handler: { [weak self] event in
                    self?.pointerMoved(event)
                }) { monitors.append(global) }
                if let local = NSEvent.addLocalMonitorForEvents(matching: .mouseMoved, handler: { [weak self] event in
                    self?.pointerMoved(event)
                    return event
                }) { monitors.append(local) }
            }
            NSLog("DocBar dock keeper on: %@", zones.map { NSStringFromRect($0) }.joined(separator: ", "))
        }
    }

    /// The parts of a display's bottom edge where the pointer is stopped (no display directly below), each as a
    /// strip `edgeDepth` high. Pure, so it can be checked without displays.
    static func openBottomEdge(of display: CGRect, among all: [CGRect]) -> [CGRect] {
        var open: [(CGFloat, CGFloat)] = [(display.minX, display.maxX)]
        for other in all where other != display && abs(other.minY - display.maxY) < 1 {
            let lo = max(other.minX, display.minX), hi = min(other.maxX, display.maxX)
            guard lo < hi else { continue }
            open = open.flatMap { a, b -> [(CGFloat, CGFloat)] in
                guard lo < b, hi > a else { return [(a, b)] }
                return [(a, lo), (hi, b)].filter { $0.1 - $0.0 > 0 }
            }
        }
        return open.map { CGRect(x: $0.0, y: display.maxY - edgeDepth, width: $0.1 - $0.0, height: edgeDepth) }
    }

    private func pointerMoved(_ event: NSEvent) {
        guard !zones.isEmpty, !fetching, let p = CGEvent(source: nil)?.location else { return }
        // Downward speed in points per move (CG deltas grow downwards); the zone reaches up by `aheadMoves` such moves.
        let down = max(0, event.cgEvent?.getDoubleValueField(.mouseEventDeltaY) ?? 0)
        let ahead = min(down * Self.aheadMoves, Self.maxAhead)
        guard let zone = zones.first(where: {
            CGRect(x: $0.minX, y: $0.minY - ahead, width: $0.width, height: $0.height + ahead).contains(p)
        }) else { return }
        let nearCorner = p.x - zone.minX < Self.cornerWidth || zone.maxX - p.x < Self.cornerWidth
        guard nearCorner else { return setBack(p, in: zone, ahead: ahead) }
        // Let the corner register first (Mission Control, Desktop), then step away from the edge.
        guard !cornerPending else { return }
        cornerPending = true
        DispatchQueue.main.asyncAfter(deadline: .now() + Self.cornerDelay) { [weak self] in
            guard let self = self else { return }
            self.cornerPending = false
            if let p = CGEvent(source: nil)?.location, let zone = self.zones.first(where: { $0.contains(p) }) {
                self.setBack(p, in: zone, ahead: 0)
            }
        }
    }

    private func setBack(_ p: CGPoint, in zone: CGRect, ahead: CGFloat) {
        let now = Date()
        let run = now.timeIntervalSince(lastSetBack) < Self.streakWindow ? min(streak + 1, Self.maxStreak) : 0
        let y = zone.maxY - (Self.setBack + ahead) * CGFloat(1 << run)
        guard y < p.y else { return }   // already far enough up
        streak = run
        lastSetBack = now
        CGWarpMouseCursorPosition(CGPoint(x: p.x, y: y))
        // Re-associating right away avoids the short freeze of the pointer that can follow a warp.
        CGAssociateMouseAndMouseCursorPosition(1)
    }

    // MARK: fetching the Dock to the LG

    /// Fetches the Dock to the LG after `delay` once the mouse is still; also the debug trigger
    /// (de.docalvers.docbar.fetchdock). Does nothing when the Dock is there already.
    func fetchDock(after delay: TimeInterval) {
        fetchGeneration += 1
        let generation = fetchGeneration
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in
            self?.fetchWhenStill(generation, since: Date(), attempt: 1)
        }
    }

    private func fetchWhenStill(_ generation: Int, since: Date, attempt: Int) {
        guard generation == fetchGeneration, !fetching,
              let anchor = NSScreen.screens.first(where: { $0.localizedName.contains(Self.anchorName) }),
              NSScreen.screens.count > 1, Self.dockAtBottom(), !Self.dockHides() else { return }
        guard !Self.dockIsOn(anchor) else { return }
        guard AXIsProcessTrusted() else { return NSLog("DocBar dock fetch skipped: no Accessibility") }
        guard Self.mouseIdle() >= Self.stillFor else {
            guard Date().timeIntervalSince(since) < Self.stillWait else { return NSLog("DocBar dock fetch: mouse never still") }
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) { [weak self] in
                self?.fetchWhenStill(generation, since: since, attempt: attempt)
            }
            return
        }
        let bounds = CGDisplayBounds(Self.displayID(anchor))
        fetching = true
        DispatchQueue.global(qos: .userInteractive).async {
            Self.pushAgainstBottom(of: bounds)
            // The Dock slides over in about half a second; then look whether it arrived.
            DispatchQueue.main.asyncAfter(deadline: .now() + 1.2) { [weak self] in
                guard let self = self else { return }
                self.fetching = false
                // Look the LG up afresh: the Dock moving changes the screens, and NSScreen objects may be new.
                let lg = NSScreen.screens.first { $0.localizedName.contains(Self.anchorName) }
                if let lg = lg, Self.dockIsOn(lg) {
                    NSLog("DocBar dock fetched to the LG (attempt %d)", attempt)
                } else if attempt < 2 {
                    self.fetchWhenStill(generation, since: Date(), attempt: attempt + 1)
                } else {
                    NSLog("DocBar dock fetch failed twice")
                }
            }
        }
    }

    /// Moves the pointer from 60 pt above the bottom edge down to it and keeps pushing (about 0.75 s in all; in the
    /// tests 1 s at the edge moved the Dock every time), then puts the pointer back where it was.
    private static func pushAgainstBottom(of b: CGRect) {
        guard let saved = CGEvent(source: nil)?.location else { return }
        let source = CGEventSource(stateID: .hidSystemState)
        func move(to p: CGPoint, dy: Int64) {
            guard let e = CGEvent(mouseEventSource: source, mouseType: .mouseMoved,
                                  mouseCursorPosition: p, mouseButton: .left) else { return }
            e.setIntegerValueField(.mouseEventDeltaY, value: dy)
            e.post(tap: .cghidEventTap)
        }
        var p = CGPoint(x: b.midX, y: b.maxY - 60)
        CGWarpMouseCursorPosition(p)
        move(to: p, dy: 0)
        for step in 0..<90 {
            let dy: CGFloat = step < 10 ? 6 : 3   // 10 moves to reach the edge, then 80 pushing against it
            p.y = min(p.y + dy, b.maxY - 1)
            move(to: p, dy: Int64(dy))
            usleep(8_000)
        }
        CGWarpMouseCursorPosition(saved)
        move(to: saved, dy: 0)
    }

    /// Seconds since the last mouse move, click or scroll.
    private static func mouseIdle() -> TimeInterval {
        let kinds: [CGEventType] = [.mouseMoved, .leftMouseDown, .rightMouseDown, .leftMouseDragged, .scrollWheel]
        return kinds.map { CGEventSource.secondsSinceLastEventType(.combinedSessionState, eventType: $0) }.min() ?? 0
    }

    /// The Dock sits on this display when it takes room off its bottom (the same test as DesktopTidy.dockInset).
    private static func dockIsOn(_ screen: NSScreen) -> Bool {
        screen.visibleFrame.minY - screen.frame.minY >= CGFloat(DesktopTidy.minDockInset)
    }

    /// A hiding Dock takes no room anywhere, so where it sits cannot be told: then nothing is fetched.
    private static func dockHides() -> Bool {
        CFPreferencesAppSynchronize("com.apple.dock" as CFString)
        return CFPreferencesGetAppBooleanValue("autohide" as CFString, "com.apple.dock" as CFString, nil)
    }

    private static func dockAtBottom() -> Bool {
        CFPreferencesAppSynchronize("com.apple.dock" as CFString)
        let orientation = CFPreferencesCopyAppValue("orientation" as CFString, "com.apple.dock" as CFString) as? String
        return (orientation ?? "bottom") == "bottom"
    }

    private static func displayID(_ screen: NSScreen) -> CGDirectDisplayID {
        (screen.deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber)?.uint32Value ?? 0
    }
}
