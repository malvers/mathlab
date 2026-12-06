// DocBar — one menu bar icon for all of Doc's own tools.
// Each tool drops a small JSON menu into ~/Library/Application Support/DocBar/apps;
// DocBar renders them in a single popover panel and posts the click back to the tool.

import Cocoa

// MARK: - Look

private enum Style {
    static let width: CGFloat = 340
    static let rowHeight: CGFloat = 30
    static let headerHeight: CGFloat = 46
    static let inset: CGFloat = 14
    static let pad: CGFloat = 8
    static let icon = "d.circle"        // D as in Doc: letter drawn, ring only an outline
    static let iconFilled = "d.circle.fill" // reversed: white D punched out of a coloured disc
    static let iconOther = "exclamationmark.circle.fill"      // somebody else sits at the Mac (DocHere)
    // Lambda orange as the warning colour (Doc: "in einer anderen Farbe als grün ... ob gelb passt"). Measured
    // 13.11.2026: yellow on a light bar is only 1.4:1, so it is a yellow disc with a blue "!" - the decks' ink blue
    // 25,52,130, 6.8:1, readable on every bar - with or without caffeine (Doc: "blau auf Gelb nehmen").
    static let warnYellow = NSColor(red: 245 / 255, green: 194 / 255, blue: 66 / 255, alpha: 1)
    static let warnInk = NSColor(red: 25 / 255, green: 52 / 255, blue: 130 / 255, alpha: 1)
    static let hereGreen = NSColor(red: 121 / 255, green: 158 / 255, blue: 49 / 255, alpha: 1)
    static let alertRed = NSColor(red: 176 / 255, green: 36 / 255, blue: 24 / 255, alpha: 1)
    // Soft tones for the usage capsule (Doc, 26.11.2026: "Lindgrün, Lindorange", a red set apart from the D's red):
    // the palette colours mixed with white - phi and Upsilon half and half, lambda 45 % white. Ink-blue digits read
    // 6.8:1, 8.5:1 and 4.5:1 on them.
    static let softGreen = NSColor(red: 188 / 255, green: 207 / 255, blue: 152 / 255, alpha: 1)
    static let softOrange = NSColor(red: 250 / 255, green: 221 / 255, blue: 151 / 255, alpha: 1)
    static let softRed = NSColor(red: 216 / 255, green: 146 / 255, blue: 140 / 255, alpha: 1)
    static let font = NSFont.systemFont(ofSize: 13)
    static let nameFont = NSFont.systemFont(ofSize: 13, weight: .semibold)
    static let subFont = NSFont.systemFont(ofSize: 11)
}

/// A row that lights up under the pointer and reports the click.
final class RowView: NSView {
    private let action: () -> Void
    private var tracking: NSTrackingArea?
    private let highlight = CALayer()
    let rowHeight: CGFloat
    var enabled = true

    init(height: CGFloat, action: @escaping () -> Void) {
        self.rowHeight = height
        self.action = action
        super.init(frame: NSRect(x: 0, y: 0, width: Style.width, height: height))
        wantsLayer = true
        highlight.backgroundColor = NSColor.controlAccentColor.withAlphaComponent(0.85).cgColor
        highlight.cornerRadius = 6
        highlight.opacity = 0
        layer?.addSublayer(highlight)
    }

    required init?(coder: NSCoder) { fatalError() }

    override func layout() {
        super.layout()
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        highlight.frame = bounds.insetBy(dx: 6, dy: 2)
        CATransaction.commit()
    }

    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let t = tracking { removeTrackingArea(t) }
        let t = NSTrackingArea(rect: bounds, options: [.mouseEnteredAndExited, .activeAlways], owner: self)
        addTrackingArea(t)
        tracking = t
    }

    override func mouseEntered(with event: NSEvent) { if enabled { highlight.opacity = 1 } }
    override func mouseExited(with event: NSEvent) { highlight.opacity = 0 }
    override func mouseUp(with event: NSEvent) { if enabled { action() } }
}

// MARK: - Panel contents

final class PanelController: NSViewController {
    var onPick: ((DocBarMenu, DocBarItem) -> Void)?
    var onLaunch: ((DocBarMenu) -> Void)?
    var onQuit: (() -> Void)?
    var onUsage: (() -> Void)?
    var onTidy: (() -> Void)?
    var onFollowDock: (() -> Void)?

    private let stack = NSStackView()
    /// Sections the user folded away; remembered between openings.
    private var collapsed: Set<String> {
        get { Set(UserDefaults.standard.stringArray(forKey: "collapsed") ?? []) }
        set { UserDefaults.standard.set(Array(newValue), forKey: "collapsed") }
    }
    var onRelayout: (() -> Void)?
    /// Height the panel needs; the popover is set to exactly this before it opens.
    private(set) var contentHeight: CGFloat = 100

    override func loadView() {
        let effect = NSVisualEffectView(frame: NSRect(x: 0, y: 0, width: Style.width, height: 100))
        effect.material = .popover
        effect.blendingMode = .behindWindow
        effect.state = .active

        stack.orientation = .vertical
        stack.spacing = 0
        stack.alignment = .leading
        stack.edgeInsets = NSEdgeInsets(top: Style.pad, left: 0, bottom: Style.pad, right: 0)
        stack.translatesAutoresizingMaskIntoConstraints = false
        effect.addSubview(stack)
        // Pinned at the top and both sides, deliberately not at the bottom: the rows keep
        // their own heights, so nothing can fight over the height while the popover animates.
        NSLayoutConstraint.activate([
            stack.leadingAnchor.constraint(equalTo: effect.leadingAnchor),
            stack.trailingAnchor.constraint(equalTo: effect.trailingAnchor),
            stack.topAnchor.constraint(equalTo: effect.topAnchor),
            // Hard width: whatever the rows would like, the popover shows this much.
            effect.widthAnchor.constraint(equalToConstant: Style.width),
        ])
        view = effect
    }

    // MARK: row builders

    private func label(_ text: String, _ font: NSFont, _ color: NSColor) -> NSTextField {
        let t = NSTextField(labelWithString: text)
        t.font = font
        t.textColor = color
        t.lineBreakMode = .byTruncatingTail
        // Without this a long subtitle — "LG ULTRAWIDE: 12 windows" — makes the whole
        // panel wider than the popover shows, and everything on the right is cut off.
        t.setContentCompressionResistancePriority(.defaultLow, for: .horizontal)
        t.translatesAutoresizingMaskIntoConstraints = false
        return t
    }

    private func header(_ app: DocBarMenu, running: Bool) -> RowView {
        let row = RowView(height: Style.headerHeight) { [weak self] in
            if running {
                if let pid = app.primary { self?.onPick?(app, DocBarItem(pid, "")) }
            } else {
                self?.onLaunch?(app)
            }
        }
        row.enabled = !running || app.primary != nil

        let symbol = NSImage(systemSymbolName: app.symbol, accessibilityDescription: app.name)
            ?? NSImage(systemSymbolName: "app.dashed", accessibilityDescription: nil)!
        let icon = NSImageView(image: symbol)
        icon.symbolConfiguration = NSImage.SymbolConfiguration(pointSize: 16, weight: .regular)
        icon.contentTintColor = running ? .controlAccentColor : .tertiaryLabelColor
        icon.translatesAutoresizingMaskIntoConstraints = false

        let name = label(app.name, Style.nameFont, running ? .labelColor : .tertiaryLabelColor)
        let sub = label(running ? (app.status ?? "läuft") : "nicht aktiv — klicken zum Starten",
                        Style.subFont, .secondaryLabelColor)

        row.addSubview(icon)
        row.addSubview(name)
        row.addSubview(sub)
        NSLayoutConstraint.activate([
            icon.leadingAnchor.constraint(equalTo: row.leadingAnchor, constant: Style.inset),
            icon.centerYAnchor.constraint(equalTo: row.centerYAnchor),
            icon.widthAnchor.constraint(equalToConstant: 20),

            name.leadingAnchor.constraint(equalTo: icon.trailingAnchor, constant: 10),
            name.trailingAnchor.constraint(lessThanOrEqualTo: row.trailingAnchor, constant: -Style.inset - 26),
            name.topAnchor.constraint(equalTo: row.topAnchor, constant: 7),

            sub.leadingAnchor.constraint(equalTo: name.leadingAnchor),
            sub.trailingAnchor.constraint(lessThanOrEqualTo: row.trailingAnchor, constant: -Style.inset - 26),
            sub.topAnchor.constraint(equalTo: name.bottomAnchor, constant: 1),
        ])

        // A chevron folds the section away — WindowSets alone brings ten rows.
        let folded = collapsed.contains(app.id)
        let chevron = NSButton()
        chevron.isBordered = false
        chevron.bezelStyle = .inline
        chevron.title = ""
        chevron.image = NSImage(systemSymbolName: folded ? "chevron.forward" : "chevron.down",
                                accessibilityDescription: folded ? "aufklappen" : "zuklappen")
        chevron.contentTintColor = .secondaryLabelColor
        chevron.translatesAutoresizingMaskIntoConstraints = false
        chevron.target = self
        chevron.action = #selector(toggleSection(_:))
        chevron.identifier = NSUserInterfaceItemIdentifier(app.id)
        row.addSubview(chevron)
        NSLayoutConstraint.activate([
            chevron.trailingAnchor.constraint(equalTo: row.trailingAnchor, constant: -Style.inset),
            chevron.centerYAnchor.constraint(equalTo: row.centerYAnchor),
            chevron.widthAnchor.constraint(equalToConstant: 18),
        ])

        // An ON/OFF pill saves the tool from spelling its state out twice.
        if running, let on = app.toggle {
            // The label lives inside the pill and is centred there: a text field stretched
            // to the pill's height would draw its text along the top edge instead.
            let pill = NSView()
            pill.wantsLayer = true
            // Red where the tool also raises its alert flag, so the pill says the same
            // thing as the red D in the menu bar; plain green for a harmless switch.
            let onColor: NSColor = app.alert == true ? Style.alertRed : .systemGreen
            pill.layer?.backgroundColor = (on ? onColor : NSColor.tertiaryLabelColor).cgColor
            pill.layer?.cornerRadius = 8
            pill.translatesAutoresizingMaskIntoConstraints = false

            let text = label(on ? "ON" : "OFF", NSFont.systemFont(ofSize: 10, weight: .bold),
                             on ? .white : .secondaryLabelColor)
            text.alignment = .center
            pill.addSubview(text)
            row.addSubview(pill)
            NSLayoutConstraint.activate([
                text.centerXAnchor.constraint(equalTo: pill.centerXAnchor),
                text.centerYAnchor.constraint(equalTo: pill.centerYAnchor),

                pill.trailingAnchor.constraint(equalTo: chevron.leadingAnchor, constant: -8),
                pill.centerYAnchor.constraint(equalTo: chevron.centerYAnchor),
                pill.widthAnchor.constraint(equalToConstant: 38),
                pill.heightAnchor.constraint(equalToConstant: 16),
            ])
        }
        return row
    }

    private func plainRow(_ title: String, color: NSColor, indent: CGFloat,
                          check: Bool, action: @escaping () -> Void) -> RowView {
        let row = RowView(height: Style.rowHeight, action: action)
        let t = label(title, Style.font, color)
        row.addSubview(t)
        NSLayoutConstraint.activate([
            t.leadingAnchor.constraint(equalTo: row.leadingAnchor, constant: indent),
            t.centerYAnchor.constraint(equalTo: row.centerYAnchor),
            t.trailingAnchor.constraint(lessThanOrEqualTo: row.trailingAnchor, constant: -34),
        ])
        if check {
            let mark = NSImageView(image: NSImage(systemSymbolName: "checkmark", accessibilityDescription: nil)!)
            mark.contentTintColor = .secondaryLabelColor
            mark.translatesAutoresizingMaskIntoConstraints = false
            row.addSubview(mark)
            NSLayoutConstraint.activate([
                mark.trailingAnchor.constraint(equalTo: row.trailingAnchor, constant: -Style.inset),
                mark.centerYAnchor.constraint(equalTo: row.centerYAnchor),
            ])
        }
        return row
    }

    @objc private func toggleSection(_ sender: NSButton) {
        guard let id = sender.identifier?.rawValue else { return }
        var set = collapsed
        if set.contains(id) { set.remove(id) } else { set.insert(id) }
        collapsed = set
        onRelayout?()
    }

    private func separator() -> NSView {
        let strip = NSView()
        let line = NSView()
        line.wantsLayer = true
        line.layer?.backgroundColor = NSColor.separatorColor.cgColor
        line.translatesAutoresizingMaskIntoConstraints = false
        strip.addSubview(line)
        NSLayoutConstraint.activate([
            line.leadingAnchor.constraint(equalTo: strip.leadingAnchor, constant: Style.inset),
            line.trailingAnchor.constraint(equalTo: strip.trailingAnchor, constant: -Style.inset),
            line.centerYAnchor.constraint(equalTo: strip.centerYAnchor),
            line.heightAnchor.constraint(equalToConstant: 1),
        ])
        return strip
    }

    /// Rebuilds the whole panel and lays it out top down; cheap enough to do on every opening.
    func show(apps: [DocBarMenu], running: (DocBarMenu) -> Bool, usage: String? = nil, followsDock: Bool = false) {
        stack.arrangedSubviews.forEach { $0.removeFromSuperview() }

        var plan: [(NSView, CGFloat)] = []

        // Weekly Claude usage on top; a click reads it again right away.
        if let line = usage {
            plan.append((plainRow(line, color: .labelColor, indent: Style.inset, check: false) { [weak self] in
                self?.onUsage?()
            }, Style.rowHeight))
            plan.append((separator(), 9))
        }

        if apps.isEmpty {
            let r = plainRow("Keine Werkzeuge gemeldet", color: .secondaryLabelColor,
                             indent: Style.inset, check: false) {}
            r.enabled = false
            plan.append((r, Style.rowHeight))
        }

        for (i, app) in apps.enumerated() {
            if i > 0 { plan.append((separator(), 9)) }
            let live = running(app)
            plan.append((header(app, running: live), Style.headerHeight))
            if live && !collapsed.contains(app.id) {
                for item in app.items {
                    let r = plainRow(item.title, color: .labelColor, indent: Style.inset + 30,
                                     check: item.state == true) { [weak self] in self?.onPick?(app, item) }
                    plan.append((r, Style.rowHeight))
                }
            }
        }

        plan.append((separator(), 9))
        // DocBar's own desktop job, right under DocPhoto: icons to the bottom edge (DesktopTidy).
        plan.append((plainRow("Aufräumen", color: .labelColor,
                              indent: Style.inset + 30, check: false) { [weak self] in self?.onTidy?() },
                     Style.rowHeight))
        // Switch with a tick: the row moves along with the Dock on the main display (see watchDock).
        plan.append((plainRow("Mit dem Dock mitgehen", color: .labelColor,
                              indent: Style.inset + 30, check: followsDock) { [weak self] in self?.onFollowDock?() },
                     Style.rowHeight))
        plan.append((plainRow("DocBar beenden", color: .labelColor,
                              indent: Style.inset + 30, check: false) { [weak self] in self?.onQuit?() },
                     Style.rowHeight))

        contentHeight = plan.reduce(Style.pad * 2) { $0 + $1.1 }
        for (v, h) in plan {
            v.translatesAutoresizingMaskIntoConstraints = false
            stack.addArrangedSubview(v)
            NSLayoutConstraint.activate([
                v.heightAnchor.constraint(equalToConstant: h),
                v.widthAnchor.constraint(equalTo: stack.widthAnchor),
            ])
        }
        preferredContentSize = NSSize(width: Style.width, height: contentHeight)
    }
}

// MARK: - App

final class AppDelegate: NSObject, NSApplicationDelegate {
    private var statusItem: NSStatusItem!
    private let popover = NSPopover()
    private let panel = PanelController()
    /// Where the panel was nudged to; a resize would otherwise recentre it under the icon.
    private var panelOriginX: CGFloat?
    /// State the menu bar icon was last drawn for, so the 4 s timer only redraws on a change.
    private var iconKey = ""

    // MARK: weekly Claude usage

    /// Doc, 26.11.2026 (weekly limit at 97 %): the week's Claude usage permanently next to the D. Read every 60 s
    /// through the Claude Code CLI's local /usage (claude-usage.mjs in Resources, 0 $, ~3 s) off the main thread.
    /// A failed reading keeps the last value, faded and with "?"; the last good one survives a restart.
    private struct Usage { var pct: Double; var reset: String; var at: Date }
    private var usage: Usage? = {
        let d = UserDefaults.standard
        guard let at = d.object(forKey: "usageAt") as? Date else { return nil }
        return Usage(pct: d.double(forKey: "usagePct"), reset: d.string(forKey: "usageReset") ?? "", at: at)
    }()
    private var usageFailed = false
    private var usageBusy = false
    /// Old when the last attempt failed or the last good reading is over 5 minutes old (e.g. right after a start).
    private var usageStale: Bool { usageFailed || usage.map { Date().timeIntervalSince($0.at) > 300 } ?? true }

    /// The percentage DocBar shows: the CLI's value + 1, capped at 100. The CLI's /usage text rounds DOWN, while
    /// Claude's interactive /usage rounds UP, and the CLI gives no fraction to round ourselves - so the CLI always
    /// reads one point lower than what Doc sees (26.11.2026: CLI 0 -> /usage 1 right after the reset, CLI 1 -> 2 at
    /// 12:58). The capsule text, its colour thresholds, the tooltip and the menu line all use this value; the stored
    /// reading stays the CLI's own number.
    private func shownPct(_ u: Usage) -> Int { min(100, Int(u.pct.rounded(.up)) + 1) }

    /// "Woche 97 % · Reset So 21:00", plus the age of an old value.
    private var usageLine: String? {
        guard let u = usage else { return nil }
        var line = "Woche \(shownPct(u)) %"
        if !u.reset.isEmpty { line += " · Reset \(u.reset)" }
        if usageStale {
            let min = Int(Date().timeIntervalSince(u.at) / 60)
            line += min < 60 ? " · Stand vor \(min) min" : " · Stand vor \(min / 60) h"
        }
        return line
    }

    private func refreshUsage() {
        guard !usageBusy else { return }
        usageBusy = true
        DispatchQueue.global(qos: .utility).async { [weak self] in
            let reading = AppDelegate.readUsage()
            DispatchQueue.main.async {
                guard let self = self else { return }
                self.usageBusy = false
                if let r = reading {
                    self.usage = r
                    self.usageFailed = false
                    let d = UserDefaults.standard
                    d.set(r.pct, forKey: "usagePct")
                    d.set(r.reset, forKey: "usageReset")
                    d.set(r.at, forKey: "usageAt")
                } else {
                    self.usageFailed = true
                }
                if self.popover.isShown { self.rebuildPanel() } else { self.refreshIcon(self.loadApps()) }
            }
        }
    }

    /// Runs the bundled claude-usage.mjs with node and decodes its JSON line; nil on any failure.
    /// Blocks for a few seconds - never call it on the main thread.
    private static func readUsage() -> Usage? {
        guard let script = Bundle.main.path(forResource: "claude-usage", ofType: "mjs"),
              let node = ["/opt/homebrew/bin/node", "/usr/local/bin/node"]
                .first(where: { FileManager.default.isExecutableFile(atPath: $0) }) else { return nil }
        let p = Process()
        p.executableURL = URL(fileURLWithPath: node)
        p.arguments = [script]
        let out = Pipe()
        p.standardOutput = out
        p.standardError = FileHandle.nullDevice
        do { try p.run() } catch { return nil }
        // The script gives up by itself (2 x 40 s at worst); this only catches a hung node.
        let killer = DispatchWorkItem { if p.isRunning { p.terminate() } }
        DispatchQueue.global().asyncAfter(deadline: .now() + 100, execute: killer)
        let data = out.fileHandleForReading.readDataToEndOfFile()   // read before waiting: a full pipe would block
        p.waitUntilExit()
        killer.cancel()
        guard p.terminationStatus == 0,
              let j = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let pct = (j["pct"] as? NSNumber)?.doubleValue else { return nil }
        return Usage(pct: pct, reset: j["reset"] as? String ?? "", at: Date())
    }

    /// The D and the usage as ONE capsule (Doc, 26.11.2026): the D's circle is its rounded left end, the capsule
    /// runs on to the right, as high as the circle, with "NN %" in ink blue - soft green below 90 %, soft orange from
    /// 90 %, a soft red from 98 % that stays apart from the red disc (Style.soft*). Always as wide as "88 %", so it
    /// never jumps. The circle keeps every state it has; a faded
    /// capsule marks an old value (the age is in the tooltip). Returns the image and whether it may stay a template.
    private func withUsage(_ icon: NSImage?, iconTemplate: Bool, ink: NSColor) -> (NSImage?, Bool) {
        guard let icon = icon, let u = usage else { return (icon, iconTemplate) }
        let pct = shownPct(u)   // CLI + 1, see shownPct
        let stale = usageStale
        let fill: NSColor = pct >= 98 ? Style.softRed : pct >= 90 ? Style.softOrange : Style.softGreen
        let template = false   // the run is always coloured
        let alpha: CGFloat = stale ? 0.5 : 1
        let back = fill.withAlphaComponent(alpha)
        let color = Style.warnInk
        let font = NSFont.monospacedDigitSystemFont(ofSize: 12, weight: .bold)
        let text = NSAttributedString(string: "\(pct) %",
                                      attributes: [.font: font, .foregroundColor: color.withAlphaComponent(alpha)])
        let ts = text.size()
        // Fixed width: the widest everyday case, two digits and the sign (only 100 % is wider).
        let slot = max(ceil(NSAttributedString(string: "88 %", attributes: [.font: font]).size().width), ceil(ts.width))

        // Where the circle really sits inside the symbol's padded image.
        let circle = AppDelegate.inkBounds(icon)
        let r = max(circle.width, circle.height) / 2
        let cx = circle.midX, cy = circle.midY
        let textX = circle.maxX + 3
        let right = max(textX + slot + 6, circle.maxX + r)
        let out = NSImage(size: NSSize(width: max(icon.size.width, right), height: icon.size.height))
        out.lockFocus()
        // The run from the circle's centre to a rounded right end; the circle itself is cut out again (a little
        // less than its full size, so the run tucks under the ring without a seam).
        let run = NSBezierPath()
        run.move(to: NSPoint(x: cx, y: cy - r))
        run.line(to: NSPoint(x: right - r, y: cy - r))
        run.appendArc(withCenter: NSPoint(x: right - r, y: cy), radius: r, startAngle: 270, endAngle: 90)
        run.line(to: NSPoint(x: cx, y: cy + r))
        run.close()
        back.set()
        run.fill()
        NSGraphicsContext.current?.compositingOperation = .copy
        NSColor.clear.set()
        NSBezierPath(ovalIn: circle.insetBy(dx: 0.8, dy: 0.8)).fill()
        NSGraphicsContext.current?.compositingOperation = .sourceOver
        // The D on top; a template D inside a coloured image gets the bar's ink, as the system would give it.
        let iconRect = NSRect(origin: .zero, size: icon.size)
        if iconTemplate && !template {
            let inked = NSImage(size: icon.size)
            inked.lockFocus()
            icon.draw(in: iconRect)
            ink.set()
            iconRect.fill(using: .sourceAtop)
            inked.unlockFocus()
            inked.draw(in: iconRect)
        } else {
            icon.draw(in: iconRect)
        }
        text.draw(at: NSPoint(x: textX + (slot - ts.width) / 2, y: cy - ts.height / 2))
        out.unlockFocus()
        return (out, template)
    }

    /// Bounding box of the drawn pixels (alpha > 10 %) - the symbol image carries padding around its circle.
    private static func inkBounds(_ image: NSImage) -> NSRect {
        let scale: CGFloat = 4
        let w = Int(image.size.width * scale), h = Int(image.size.height * scale)
        let whole = NSRect(origin: .zero, size: image.size)
        guard w > 0, h > 0, let rep = NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4,
            hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)
        else { return whole }
        rep.size = image.size
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
        image.draw(in: whole)
        NSGraphicsContext.restoreGraphicsState()
        guard let data = rep.bitmapData else { return whole }
        var minX = w, maxX = -1, minY = h, maxY = -1
        for y in 0..<h {
            for x in 0..<w where data[y * rep.bytesPerRow + x * 4 + 3] > 25 {
                minX = min(minX, x); maxX = max(maxX, x); minY = min(minY, y); maxY = max(maxY, y)
            }
        }
        guard maxX >= 0 else { return whole }
        // Bitmap rows run top down, the image's y bottom up.
        return NSRect(x: CGFloat(minX) / scale, y: CGFloat(h - 1 - maxY) / scale,
                      width: CGFloat(maxX - minX + 1) / scale, height: CGFloat(maxY - minY + 1) / scale)
    }

    /// Companion tools that belong to the toolbox: bring them up with the bar,
    /// so a single login item (DocBar) restores the whole set after a reboot.
    /// openApplication is a no-op for apps that already run, so always safe.
    private func launchCompanionTools() {
        for path in ["/Applications/WindowSets.app",
                     "/Applications/DeskPhoto.app",
                     "/Applications/SleepSwitch.app",
                     "/Applications/DocClock.app"]
        where FileManager.default.fileExists(atPath: path) {
            let cfg = NSWorkspace.OpenConfiguration()
            cfg.activates = false
            NSWorkspace.shared.openApplication(at: URL(fileURLWithPath: path),
                                               configuration: cfg)
        }
    }

    func applicationDidFinishLaunching(_ note: Notification) {
        statusItem = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        if let button = statusItem.button {
            button.image = NSImage(systemSymbolName: Style.icon, accessibilityDescription: "DocBar")?
                .withSymbolConfiguration(NSImage.SymbolConfiguration(pointSize: 20, weight: .light))
            button.image?.isTemplate = true
            button.action = #selector(toggle)
            button.target = self
        }

        popover.behavior = .transient
        popover.contentViewController = panel
        panel.onPick = { [weak self] app, item in
            DistributedNotificationCenter.default().postNotificationName(
                DocBarClient.actionNotification, object: app.id,
                userInfo: ["item": item.id], deliverImmediately: true)
            self?.popover.performClose(nil)
        }
        panel.onLaunch = { [weak self] app in
            NSWorkspace.shared.openApplication(at: URL(fileURLWithPath: app.launchPath),
                                               configuration: NSWorkspace.OpenConfiguration())
            self?.popover.performClose(nil)
        }
        panel.onQuit = { NSApp.terminate(nil) }
        panel.onRelayout = { [weak self] in self?.rebuildPanel() }
        panel.onUsage = { [weak self] in self?.refreshUsage() }
        panel.onTidy = { [weak self] in
            self?.popover.performClose(nil)
            self?.tidyDesktop()
        }
        panel.onFollowDock = { [weak self] in
            guard let self = self else { return }
            self.followsDock.toggle()
            // Switched on: look at the Dock afresh, so the row goes where it belongs now.
            if self.followsDock { self.handledInset = nil; self.checkDock() }
            self.rebuildPanel()   // the panel stays open and shows the new tick
        }

        // Lets the panel be opened without the mouse — handy for a hotkey later.
        DistributedNotificationCenter.default().addObserver(
            forName: Notification.Name("de.docalvers.docbar.open"), object: nil, queue: .main
        ) { [weak self] _ in self?.toggle() }
        // "Aufräumen" without the mouse, the same way.
        DistributedNotificationCenter.default().addObserver(
            forName: Notification.Name("de.docalvers.docbar.tidy"), object: nil, queue: .main
        ) { [weak self] _ in self?.tidyDesktop() }
        // Fetching the Dock to the LG without plugging it in again (test / debug trigger).
        DistributedNotificationCenter.default().addObserver(
            forName: Notification.Name("de.docalvers.docbar.fetchdock"), object: nil, queue: .main
        ) { [weak self] _ in self?.dockKeeper.fetchDock(after: 0.3) }

        launchCompanionTools()
        refreshIcon(loadApps())
        Timer.scheduledTimer(withTimeInterval: 4, repeats: true) { [weak self] _ in
            guard let self = self else { return }
            let apps = self.loadApps()
            self.reviveCrashedTools(apps)
            if !self.popover.isShown { self.refreshIcon(apps) }
        }
        refreshUsage()
        let usageTimer = Timer.scheduledTimer(withTimeInterval: 60, repeats: true) { [weak self] _ in
            self?.refreshUsage()
        }
        usageTimer.tolerance = 10
        watchDock()
        dockKeeper.start()
    }

    /// Keeps the Dock on the LG while it is connected (DockKeeper); with the Dock staying put, the desktop row stays too.
    private let dockKeeper = DockKeeper()

    /// A tool that asks to be kept alive (keepAlive in its menu file) but no longer runs did not quit on purpose - a
    /// tool that quits says so in its file first - so it crashed or was killed: start it again, in the background, at
    /// most once a minute so a tool that dies at start cannot loop (DocClock, 21.11.2026).
    private var lastRevive: [String: Date] = [:]
    private func reviveCrashedTools(_ apps: [DocBarMenu]) {
        for app in apps where app.keepAlive == true && !isRunning(app) {
            if let t = lastRevive[app.id], Date().timeIntervalSince(t) < 60 { continue }
            guard FileManager.default.fileExists(atPath: app.launchPath) else { continue }
            lastRevive[app.id] = Date()
            let cfg = NSWorkspace.OpenConfiguration()
            cfg.activates = false
            NSWorkspace.shared.openApplication(at: URL(fileURLWithPath: app.launchPath), configuration: cfg)
        }
    }

    /// "Aufräumen": desktop icons to the bottom edge of the main display, or right above the Dock when it sits
    /// there (DesktopTidy), off the main thread - the first run waits for Doc to let DocBar control Finder.
    /// Silent when it works, an alert when not; `auto` (the Dock watcher) stays silent either way and asks Doc
    /// about Finder at most once per launch.
    private var tidyBusy = false
    private func tidyDesktop(auto: Bool = false) {
        guard !tidyBusy else { return }
        tidyBusy = true
        let inset = DesktopTidy.dockInset()
        let mayAsk = !auto || !autoAsked
        if auto { autoAsked = true }
        DispatchQueue.global(qos: .userInitiated).async { [weak self] in
            let error = DesktopTidy.run(bottomInset: inset, mayAsk: mayAsk)
            DispatchQueue.main.async {
                guard let self = self else { return }
                self.tidyBusy = false
                if error == nil { self.appliedInset = inset }
                guard let error = error else { return }
                NSLog("DocBar tidy failed (%@): %@", auto ? "auto" : "manual", error)
                if auto { return }
                let alert = NSAlert()
                alert.messageText = "Aufräumen ging nicht"
                alert.informativeText = error + (error.contains("-1743")
                    ? "\n\nDocBar darf den Finder nicht steuern: Systemeinstellungen › Datenschutz & Sicherheit › Automation › DocBar › Finder einschalten."
                    : "")
                NSApp.activate(ignoringOtherApps: true)
                alert.runModal()
            }
        }
    }

    // MARK: desktop row follows the Dock

    /// Doc, 29.11.2026: with the Dock at the bottom of the main display the row of desktop icons sat behind it.
    /// Now the row goes right above the Dock while it is there and back to the bottom edge when it leaves (moved
    /// to the other display, hidden, put at a side). Switch in the panel, on by default.
    private var followsDock: Bool {
        get { UserDefaults.standard.object(forKey: "tidyFollowsDock") as? Bool ?? true }
        set { UserDefaults.standard.set(newValue, forKey: "tidyFollowsDock") }
    }
    /// Dock inset of the last arrangement that went through; kept across launches, so a launch only moves the
    /// row when the Dock changed meanwhile. Arrangements before this existed were all made at inset 0.
    private var appliedInset: Int {
        get { UserDefaults.standard.integer(forKey: "tidyDockInset") }
        set { UserDefaults.standard.set(newValue, forKey: "tidyDockInset") }
    }
    /// The settled inset the watcher last acted on; nil = look afresh. A run that fails is not retried until
    /// the Dock changes again - no loop of attempts.
    private var handledInset: Int?
    private var sampledInset = -1
    private var sampledAt = Date()
    /// The watcher asks Doc about Finder only once per launch (signed with a real certificate, a rebuild keeps the answer).
    private var autoAsked = false

    /// One cheap look per second (NSScreen only, no AppleScript) plus every screen change; Finder is only
    /// asked when the inset has settled on a new value.
    private func watchDock() {
        NotificationCenter.default.addObserver(
            forName: NSApplication.didChangeScreenParametersNotification, object: nil, queue: .main
        ) { [weak self] _ in self?.checkDock() }
        // Starts a few seconds late: right after login the Dock and Finder are still settling.
        DispatchQueue.main.asyncAfter(deadline: .now() + 5) { [weak self] in
            let timer = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in self?.checkDock() }
            timer.tolerance = 0.2
            self?.checkDock()
        }
    }

    private func checkDock() {
        guard followsDock else { return }
        let inset = DesktopTidy.dockInset()
        let now = Date()
        if inset != sampledInset { sampledInset = inset; sampledAt = now; return }
        // Settled: the same for about a second - the Dock slides in and out, follows the pointer to the other
        // display or is being resized; the row should not chase every frame of that.
        guard now.timeIntervalSince(sampledAt) >= 0.9, inset != handledInset, !tidyBusy else { return }
        handledInset = inset
        guard inset != appliedInset else { return }
        NSLog("DocBar dock inset %d -> %d: tidying", appliedInset, inset)
        tidyDesktop(auto: true)
    }

    /// Reads every published menu; entries whose file is stale are still listed so the
    /// tool can be started again from the panel.
    private func loadApps() -> [DocBarMenu] {
        let fm = FileManager.default
        let urls = (try? fm.contentsOfDirectory(at: DocBarClient.folder,
                                                includingPropertiesForKeys: nil)) ?? []
        return urls
            .filter { $0.pathExtension == "json" }
            .compactMap { try? JSONDecoder().decode(DocBarMenu.self, from: Data(contentsOf: $0)) }
            .sorted {
                let a = $0.rank ?? 100, b = $1.rank ?? 100
                if a != b { return a < b }
                return $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending
            }
    }

    private func isRunning(_ app: DocBarMenu) -> Bool { kill(app.pid, 0) == 0 || errno == EPERM }

    /// Two states that read apart: the disc is red whenever a running tool has raised its
    /// alert flag, the letter is green while Doc sits here.
    private func refreshIcon(_ apps: [DocBarMenu]) {
        guard let button = statusItem.button else { return }
        let alerting = apps.contains { $0.alert == true && isRunning($0) }
        // Doc, 13.11.2026: "wenn hier jemand anders sitzt, dass da irgendwie ein Ausrufezeichen sitzt. Dass man
        // sofort sieht, ich bin das nicht." The "!" replaces the D, the colours stay as they are.
        let other = apps.contains { $0.other == true && isRunning($0) }
        let here = !other && apps.contains { $0.here == true && isRunning($0) }
        // Bigger than the system default: the D is the one icon of ours left up there.
        // The ring is drawn thin so it matches the fine frames of the neighbouring
        // status items (measured: their frame is a single point, semibold is 2.5).
        func symbol(_ name: String, _ weight: NSFont.Weight, _ colors: [NSColor]? = nil) -> NSImage? {
            var config = NSImage.SymbolConfiguration(pointSize: 20, weight: weight)
            if let colors = colors {
                config = config.applying(NSImage.SymbolConfiguration(paletteColors: colors))
            }
            return NSImage(systemSymbolName: name, accessibilityDescription: "DocBar")?
                .withSymbolConfiguration(config)
        }
        // Layers centred over each other, as their sizes differ by weight, then grown by a
        // point at the top, which pushes the glyph that far down in the bar.
        func loweredByOne(_ layers: [NSImage?]) -> NSImage? {
            let sizes = layers.compactMap { $0?.size }
            guard let width = sizes.map({ $0.width }).max(),
                  let height = sizes.map({ $0.height }).max() else { return nil }
            let out = NSImage(size: NSSize(width: width, height: height + 1))
            out.lockFocus()
            for case let image? in layers {
                image.draw(in: NSRect(x: (width - image.size.width) / 2, y: (height - image.size.height) / 2,
                                      width: image.size.width, height: image.size.height))
            }
            out.unlockFocus()
            return out
        }

        // Every new image is a round trip to Control Center, which hosts the status items
        // since macOS 26 — the log showed two every 4 s while nothing changed. Only redraw
        // when the state or the bar's ink does.
        let bar = button.effectiveAppearance.bestMatch(from: [.aqua, .vibrantLight, .darkAqua, .vibrantDark])
        let tip = usageLine
        if button.toolTip != tip { button.toolTip = tip }
        let usageKey = usage.map { "\(shownPct($0))-\(usageStale)" } ?? ""
        let key = "\(alerting)-\(here)-\(other)-\(bar?.rawValue ?? "")-\(usageKey)"
        guard key != iconKey else { return }
        iconKey = key

        let ink: NSColor = bar == .darkAqua || bar == .vibrantDark ? .white : .black
        let layers: [NSImage?]
        if other {
            // always blue on the yellow disc, with caffeine too (Doc: "Ich fand das Blau auf Gelb besser")
            layers = [symbol(Style.iconOther, .semibold, [Style.warnInk, Style.warnYellow])]
        } else if alerting && here {
            // Phi green on red is only 2.2:1, so this D is bolder than the white one. The disc
            // has its own D filled in red, else the clear letter would let the bar show through.
            layers = [symbol(Style.iconFilled, .semibold, [Style.alertRed, Style.alertRed]),
                      symbol(Style.iconFilled, .bold, [Style.hereGreen, .clear])]
        } else if alerting {
            // Palette instead of hierarchical: hierarchical punches the D out of the disc,
            // so the wallpaper shows through it instead of white.
            layers = [symbol(Style.iconFilled, .semibold, [.white, Style.alertRed])]
        } else if here {
            // Colours rule out a template, so the ring takes its ink from the bar it sits in.
            layers = [symbol(Style.icon, .light, [.clear, ink]),
                      symbol(Style.icon, .semibold, [Style.hereGreen, .clear])]
        } else {
            layers = [symbol(Style.icon, .light)]
        }
        let (image, template) = withUsage(loweredByOne(layers), iconTemplate: !alerting && !here && !other, ink: ink)
        button.image = image
        button.image?.isTemplate = template
        blink(other ? button.image : nil)
    }

    /// The "!" pulses calmly, about once a second (Doc: "Das Ausrufezeichen kann man blinken lassen"): the full
    /// image and a faint copy take turns. The button's alpha would be cheaper, but since macOS 26 Control Center
    /// draws the status items and ignores it (measured 13.11.2026: five frames, all the same) - so two images, and
    /// only while somebody else sits there.
    private var blinkTimer: Timer?
    private func blink(_ full: NSImage?) {
        blinkTimer?.invalidate(); blinkTimer = nil
        guard let full = full, let button = statusItem.button else { return }
        let faint = NSImage(size: full.size)
        faint.lockFocus()
        full.draw(in: NSRect(origin: .zero, size: full.size), from: .zero, operation: .sourceOver, fraction: 0.3)
        faint.unlockFocus()
        var bright = true
        blinkTimer = Timer.scheduledTimer(withTimeInterval: 0.5, repeats: true) { [weak button] _ in
            bright.toggle()
            button?.image = bright ? full : faint
        }
    }

    /// Redraws the panel and resizes the popover to what the panel now needs.
    private func rebuildPanel() {
        let apps = loadApps()
        refreshIcon(apps)
        panel.show(apps: apps, running: isRunning, usage: usageLine, followsDock: followsDock)
        // Explicit, so the popover never keeps a height from an earlier opening.
        popover.contentSize = NSSize(width: Style.width, height: panel.contentHeight)
        // Folding a section resizes the popover, and NSPopover then recentres it under
        // the icon — which would make the panel jump sideways. Put it back, but only
        // while it is open: on a fresh opening the x of the last one moved the panel away
        // from the D that was clicked — onto the other display or off screen when that D
        // sat in the other menu bar. The click looked dead, the second closed the unseen
        // panel, only the third showed it (log 10.11.2026 18:08:30-32: open, close, open).
        if popover.isShown, let x = panelOriginX, let w = popover.contentViewController?.view.window {
            DispatchQueue.main.async { w.setFrameOrigin(NSPoint(x: x, y: w.frame.origin.y)) }
        }
    }

    @objc private func toggle() {
        if popover.isShown { popover.performClose(nil); return }
        guard let button = statusItem.button else { return }
        rebuildPanel()
        // Centred under the icon, so the arrow points at the D itself.
        popover.show(relativeTo: button.bounds, of: button, preferredEdge: .maxY)
        if let w = popover.contentViewController?.view.window {
            panelOriginX = w.frame.origin.x
        }
        popover.contentViewController?.view.window?.makeKey()
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.accessory)
app.run()
