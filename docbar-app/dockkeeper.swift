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

    func start() {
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
        guard !zones.isEmpty, let p = CGEvent(source: nil)?.location else { return }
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

    private static func dockAtBottom() -> Bool {
        CFPreferencesAppSynchronize("com.apple.dock" as CFString)
        let orientation = CFPreferencesCopyAppValue("orientation" as CFString, "com.apple.dock" as CFString) as? String
        return (orientation ?? "bottom") == "bottom"
    }

    private static func displayID(_ screen: NSScreen) -> CGDirectDisplayID {
        (screen.deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber)?.uint32Value ?? 0
    }
}
