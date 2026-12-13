// DesktopTidy — DocBar's "Aufräumen" (Doc, 29.11.2026).
// Finder's own Clean Up leaves the bottom row of desktop icons well above the edge. This lays every
// icon in the lower half of the main display in one row along its bottom edge, right-aligned, in the
// order they stand in now; when a row is full, the next one starts above it. Icons in the upper half
// (the right-hand column under the menu bar) stay exactly where they are.
// Only positions change: no file is moved, renamed or deleted.
// When the Dock sits at the bottom of the main display, the row goes right above it instead, labels
// whole; DocBar watches the Dock and moves the row along when it comes or goes (Doc, 29.11.2026).

import AppKit
import CoreServices

enum DesktopTidy {
    struct Icon {
        let name: String
        var x: Int
        var y: Int
    }

    // Finder's grid at icon size 60 (measured 29.11.2026): columns 78 pt apart, rows 92 pt, and the
    // right-hand column sits with its centre 43 pt from the screen's right edge.
    static let stepX = 78
    static let stepY = 92
    static let edgeX = 43
    /// A hidden Dock still keeps a sliver of a few points at the bottom of visibleFrame; below this it
    /// counts as no Dock.
    static let minDockInset = 20

    /// Space from an icon's centre (Finder's "desktop position") down to the screen edge, so the
    /// one-line label below it stays whole, descenders included. Measured at icon size 60 and
    /// text size 12: the label's glyphs end 52 pt below the centre, which leaves 4 pt to the edge.
    static func bottomReserve(iconSize: Int, textSize: Int) -> Int {
        iconSize / 2 + 2 * textSize + 2
    }

    /// Points the Dock takes from the bottom of the main display; 0 when it is not there - on another
    /// display, at the left or right, or hidden. Main thread only (NSScreen).
    static func dockInset() -> Int {
        let main = CGMainDisplayID()
        guard let screen = NSScreen.screens.first(where: {
            ($0.deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber)?.uint32Value == main
        }) else { return 0 }
        let inset = Int((screen.visibleFrame.minY - screen.frame.minY).rounded())
        return inset >= minDockInset ? inset : 0
    }

    /// The new place of every icon that moves. Pure, so it can be checked without a Finder.
    /// `width`/`height` are the main display's size in points; Finder's desktop coordinates
    /// start at its top-left corner and grow downwards. `bottomInset` is the Dock's height when it
    /// sits at the bottom of that display (dockInset), so the row goes right above it.
    static func layout(_ icons: [Icon], width: Int, height: Int, iconSize: Int, textSize: Int,
                       bottomInset: Int = 0) -> [Icon] {
        // Only the lower half of the main display; other displays and the upper half stay as they are.
        let lower = icons.filter { $0.x >= 0 && $0.x < width && $0.y >= height / 2 && $0.y < height }
        guard !lower.isEmpty else { return [] }

        // Reading order: rows from top to bottom (icons less than half a row apart share a row),
        // each from left to right - so running it twice changes nothing.
        var rows: [[Icon]] = []
        for icon in lower.sorted(by: { $0.y < $1.y }) {
            if let first = rows.last?.first, icon.y - first.y < stepY / 2 {
                rows[rows.count - 1].append(icon)
            } else {
                rows.append([icon])
            }
        }
        let ordered = rows.flatMap { $0.sorted { $0.x < $1.x } }

        let rightX = width - edgeX
        let perRow = max(1, (rightX - edgeX) / stepX + 1)
        let bottomY = height - bottomInset - bottomReserve(iconSize: iconSize, textSize: textSize)

        // Filled from the end: the last icons make the full bottom row, the first ones the row above,
        // both right-aligned, so the order still reads left to right, top to bottom.
        var moved: [Icon] = []
        for (i, icon) in ordered.enumerated() {
            let fromEnd = ordered.count - 1 - i
            let x = rightX - (fromEnd % perRow) * stepX
            let y = bottomY - (fromEnd / perRow) * stepY
            if x != icon.x || y != icon.y { moved.append(Icon(name: icon.name, x: x, y: y)) }
        }
        return moved
    }

    /// Reads the desktop, lays it out above `bottomInset` (dockInset, taken on the main thread) and
    /// writes the new positions back through Finder. Blocks for a moment (two osascript runs) - call it
    /// off the main thread. `mayAsk` false: when Doc has not yet let DocBar control Finder, give up
    /// quietly instead of asking (the automatic runs ask once, not on every Dock move).
    /// Returns nil on success, otherwise a message for Doc.
    static func run(bottomInset: Int = 0, mayAsk: Bool = true) -> String? {
        // The display with the menu bar; its top-left corner is Finder's (0, 0). NSScreen.main would
        // be the display with the key window, which moves around with the focus.
        let screen = CGDisplayBounds(CGMainDisplayID())
        let width = Int(screen.width), height = Int(screen.height)

        if let refused = askToControlFinder(ask: mayAsk) { return refused }

        let read = """
            tell application "Finder"
                set {theNames, thePositions} to {name, desktop position} of every item of desktop
                set opts to icon view options of window of desktop
                set out to ((icon size of opts) as text) & tab & ((text size of opts) as text) & linefeed
            end tell
            repeat with i from 1 to count of theNames
                set p to item i of thePositions
                set out to out & (item i of theNames) & tab & ((item 1 of p) as text) & tab & ((item 2 of p) as text) & linefeed
            end repeat
            return out
            """
        let (ok, output) = osascript(read)
        guard ok else { return output }

        var lines = output.split(separator: "\n", omittingEmptySubsequences: true).map(String.init)
        guard !lines.isEmpty else { return "Finder hat nichts geantwortet." }
        let sizes = lines.removeFirst().split(separator: "\t").compactMap { number(String($0)) }
        let iconSize = sizes.first ?? 60, textSize = sizes.count > 1 ? sizes[1] : 12

        let icons: [Icon] = lines.compactMap { line in
            // Name, x, y; a tab inside a name only ever adds fields in front.
            var fields = line.components(separatedBy: "\t")
            guard fields.count >= 3, let y = number(fields.removeLast()), let x = number(fields.removeLast())
            else { return nil }
            return Icon(name: fields.joined(separator: "\t"), x: x, y: y)
        }

        let moved = layout(icons, width: width, height: height, iconSize: iconSize, textSize: textSize,
                           bottomInset: bottomInset)
        guard !moved.isEmpty else { return nil }

        let write = "tell application \"Finder\"\n"
            + moved.map { "set desktop position of item \(literal($0.name)) of desktop to {\($0.x), \($0.y)}\n" }.joined()
            + "end tell\n"
        let (written, error) = osascript(write)
        return written ? nil : error
    }

    /// Controlling Finder needs Doc's OK once (macOS asks: "DocBar möchte Finder steuern"; every rebuild
    /// is a new ad-hoc signature, so it may ask again after one). Asking here, before osascript runs,
    /// waits for his answer however long it takes instead of running into an Apple event timeout.
    /// Measured 29.11.2026: while that dialog is open, Finder answers no Apple events at all - other
    /// scripts that talk to Finder time out (-1712) until Doc clicks; Finder's own windows keep working.
    /// `ask` false only checks: no dialog, -1744 while Doc has not answered yet.
    /// Returns nil when allowed, otherwise a message.
    private static func askToControlFinder(ask: Bool) -> String? {
        var target = AEAddressDesc()
        let finder = "com.apple.finder"
        let made = finder.withCString { AECreateDesc(typeApplicationBundleID, $0, strlen($0), &target) }
        guard made == noErr else { return nil }   // cannot ask: let osascript try and report
        defer { AEDisposeDesc(&target) }
        switch AEDeterminePermissionToAutomateTarget(&target, typeWildCard, typeWildCard, ask) {
        case noErr, OSStatus(procNotFound):
            return nil
        case OSStatus(errAEEventNotPermitted):
            return "DocBar darf den Finder nicht steuern (-1743)."
        case OSStatus(errAEEventWouldRequireUserConsent):
            return "DocBar darf den Finder noch nicht steuern (-1744)."
        case let status:
            return "Finder-Freigabe nicht klar (\(status))."
        }
    }

    /// "1667" or "1667.0" as an Int.
    private static func number(_ s: String) -> Int? {
        Double(s.trimmingCharacters(in: .whitespaces)).map { Int($0.rounded()) }
    }

    /// A Swift string as an AppleScript string literal.
    private static func literal(_ s: String) -> String {
        let escaped = s
            .replacingOccurrences(of: "\\", with: "\\\\")
            .replacingOccurrences(of: "\"", with: "\\\"")
            .replacingOccurrences(of: "\n", with: "\\n")
            .replacingOccurrences(of: "\r", with: "\\r")
            .replacingOccurrences(of: "\t", with: "\\t")
        return "\"\(escaped)\""
    }

    /// Runs an AppleScript in /usr/bin/osascript; returns (success, stdout or the error text).
    private static func osascript(_ source: String) -> (Bool, String) {
        let p = Process()
        p.executableURL = URL(fileURLWithPath: "/usr/bin/osascript")
        p.arguments = ["-e", source]
        let out = Pipe(), err = Pipe()
        p.standardOutput = out
        p.standardError = err
        do { try p.run() } catch { return (false, error.localizedDescription) }
        // Read before waiting: a full pipe would block the script.
        let data = out.fileHandleForReading.readDataToEndOfFile()
        let errData = err.fileHandleForReading.readDataToEndOfFile()
        p.waitUntilExit()
        if p.terminationStatus == 0 { return (true, String(decoding: data, as: UTF8.self)) }
        let message = String(decoding: errData, as: UTF8.self).trimmingCharacters(in: .whitespacesAndNewlines)
        return (false, message.isEmpty ? "osascript endete mit \(p.terminationStatus)" : message)
    }
}
