// DeskPhoto — lays photos on the real desktop: borderless windows at desktop-icon
// level, so a picture sits above the wallpaper and below every ordinary window.
// Each photo is drawn like a macOS widget (no margin, no shadow, rounded corners,
// straight) and can be dragged, scaled and rotated with the mouse; position and
// size are remembered. An image with transparent pixels is treated as a cut-out:
// nothing is clipped, the wallpaper shows through its own outline. Every picture
// is copied into ~/Library/Application Support/DeskPhoto/images when it is added.
// The photos show only on Doc's LG monitor (found by maker and model, any port) and only while DocHere sees him there;
// without the LG - laptop alone, beamer, board - none shows anywhere and the camera is not asked for (15.11.2026).
// Since 20.11.2026 only while he sits close, too: DocHere's "near" (its threshold is DocHere's user default nearCm).
// Since 22.11.2026 a photo can be cropped like in PowerPoint: right click → "Zuschneiden" shows black crop marks.
// Since 03.12.2026 a photo can be pinned (right click → "Anpinnen"): it belongs to the screen it lies on - typically
// the MacBook's own display - stays there on every Space and never wanders to another screen; while that screen is
// gone or mirrored it hides and comes back to its place with it. All other rules above still hold for it.
// Since 04.12.2026 the MacBook alone (no LG) shows exactly the prints pinned to its own display, still only while
// DocHere sees Doc close; the rest stay hidden at their places and come back with the LG (showrule.swift).
// Since 10.12.2026 a print can be a slideshow (right click → "Diashow"): it keeps its width and its top edge, each
// picture shows at its own height in its own rounded frame, the pictures cross-fade slowly (only fading, nothing grows)
// with a slight Ken Burns move inside the frame - by default the photos among the other prints, which rest hidden
// meanwhile, or the pictures of a folder (slideshow.swift, SlideShow below). All rules above hold for it too.

import Cocoa
import ImageIO
import ServiceManagement
import Vision

// MARK: - Model

/// The part of the picture that shows, in fractions of the whole picture: x from its left edge, y from its bottom edge
/// (Doc, 22.11.2026: crop like in PowerPoint). A photo without one shows all of its picture.
struct CropRect: Codable, Equatable {
    var x: Double
    var y: Double
    var w: Double
    var h: Double
}

struct PhotoRec: Codable {
    var id: String
    var path: String
    var centerX: Double      // screen coordinates, origin bottom-left of the primary display
    var centerY: Double
    var width: Double        // width of the image itself (of its cropped part, when cropped)
    var angle: Double        // radians, counter-clockwise
    var crop: CropRect? = nil   // nil: the whole picture; older photos.json files have no such key
    var pin: PinRec? = nil      // nil: not pinned, the print lives on the LG as before; older files have no such key
    var slideshow: SlideshowRec? = nil  // nil: an ordinary print; older files have no such key
    var inSlides: Bool? = nil   // in a slideshow of the desk's pictures: nil decides by itself (photos yes, see SlidePick)
}

/// A print that shows changing pictures (Doc, 10.12.2026, see slideshow.swift). Its centre, width, crop and pin in
/// PhotoRec stay those of its own picture; while another picture shows, it hangs from that picture's top edge.
struct SlideshowRec: Codable, Equatable {
    var folder: String? = nil   // a folder Doc chose; nil: the pictures of the prints on the desk
    var bookmark: Data? = nil   // that folder's (security-scoped) bookmark, so it can still be read after a restart
    var byName: Bool? = nil     // true: in the order of the file names; nil: at random, none twice before all came
}

/// A print pinned to one screen (Doc, 03.12.2026: "wenn Pin steht, wird das an diesem Bildschirm gepinnt und taucht
/// nirgendwo anders auf"). The screen is known by its display UUID - the built-in one also simply as "the built-in",
/// an external one also by maker, model and serial - never by its place in the arrangement. The print's middle is kept
/// relative to that screen's bottom-left corner, so it stays put whatever the other screens do.
struct PinRec: Codable, Equatable {
    var display: String      // CGDisplayCreateUUIDFromDisplayID of the screen
    var builtin: Bool        // the Mac's own display
    var vendor: UInt32
    var model: UInt32
    var serial: UInt32
    var name: String         // the screen's name as macOS shows it; only to read photos.json by eye
    var dx: Double           // the print's middle, from the screen's bottom-left corner, in points
    var dy: Double
}

// MARK: - Screens a print can be pinned to

enum PinScreens {
    /// Display UUIDs by display id, cleared whenever the screens change (AppDelegate.screensChanged).
    private static var uuids: [CGDirectDisplayID: String] = [:]
    static func forget() { uuids = [:] }

    static func displayID(_ s: NSScreen) -> CGDirectDisplayID? {
        (s.deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber).map { CGDirectDisplayID($0.uint32Value) }
    }

    static func uuid(_ id: CGDirectDisplayID) -> String? {
        if let u = uuids[id] { return u }
        guard let ref = CGDisplayCreateUUIDFromDisplayID(id)?.takeRetainedValue() else { return nil }
        let u = CFUUIDCreateString(nil, ref) as String
        uuids[id] = u
        return u
    }

    /// The screen under `centre`, or the one most of `box` lies on (screen coordinates).
    static func screen(at centre: NSPoint, box: NSRect) -> NSScreen? {
        NSScreen.screens.first { $0.frame.contains(centre) } ?? NSScreen.screens.max { a, b in
            let ia = a.frame.intersection(box), ib = b.frame.intersection(box)
            return ia.width * ia.height < ib.width * ib.height
        }
    }

    /// A pin to the screen `s`, the print's middle at `centre` (screen coordinates).
    static func pin(to s: NSScreen, centre: NSPoint) -> PinRec? {
        guard let id = displayID(s), let u = uuid(id) else { return nil }
        return PinRec(display: u, builtin: CGDisplayIsBuiltin(id) != 0, vendor: CGDisplayVendorNumber(id),
                      model: CGDisplayModelNumber(id), serial: CGDisplaySerialNumber(id), name: s.localizedName,
                      dx: Double(centre.x - s.frame.minX), dy: Double(centre.y - s.frame.minY))
    }

    /// The screen a pinned print belongs on, while it is connected and shows only its own picture. nil: not connected
    /// (unplugged, the lid closed) or mirrored - a beamer showing the same picture would show the print too.
    static func screen(for pin: PinRec) -> NSScreen? {
        let all = NSScreen.screens.compactMap { s in displayID(s).map { (screen: s, id: $0) } }
        let found = all.first { uuid($0.id) == pin.display }
            ?? (pin.builtin ? all.first { CGDisplayIsBuiltin($0.id) != 0 }
                            : all.first { CGDisplayIsBuiltin($0.id) == 0 && CGDisplayVendorNumber($0.id) == pin.vendor
                                          && CGDisplayModelNumber($0.id) == pin.model
                                          && CGDisplaySerialNumber($0.id) == pin.serial })
        guard let f = found, CGDisplayIsInMirrorSet(f.id) == 0 else { return nil }
        return f.screen
    }

    /// The moves along one axis that keep the span lo...hi inside flo...fhi; a span wider than that keeps its middle in.
    static func range(_ lo: CGFloat, _ hi: CGFloat, within flo: CGFloat, _ fhi: CGFloat) -> (CGFloat, CGFloat) {
        if hi - lo > fhi - flo { let mid = (lo + hi) / 2; return (flo - mid, fhi - mid) }
        return (flo - lo, fhi - hi)
    }

    /// How far `r` has to move to lie inside `frame` (zero when it does).
    static func fit(_ r: NSRect, in frame: NSRect) -> NSPoint {
        let x = range(r.minX, r.maxX, within: frame.minX, frame.maxX)
        let y = range(r.minY, r.maxY, within: frame.minY, frame.maxY)
        return NSPoint(x: min(max(0, x.0), x.1), y: min(max(0, y.0), y.1))
    }
}

final class Store {
    private(set) var recs: [PhotoRec] = []

    private var url: URL {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("DeskPhoto", isDirectory: true)
        try? FileManager.default.createDirectory(at: base, withIntermediateDirectories: true)
        return base.appendingPathComponent("photos.json")
    }

    init() {
        if let data = try? Data(contentsOf: url),
           let list = try? JSONDecoder().decode([PhotoRec].self, from: data) {
            recs = list
        }
    }

    func replace(_ list: [PhotoRec]) {
        recs = list
        let enc = JSONEncoder()
        enc.outputFormatting = [.prettyPrinted]
        if let data = try? enc.encode(recs) { try? data.write(to: url, options: .atomic) }
    }
}

// MARK: - Geometry helpers

/// Corner radius of a photo: one fixed size for every photo at every size, the one of the system widgets beside them
/// (about 19 pt). It used to grow with the photo (0.056 of its width), and a big photo got big round corners (Doc,
/// 15.11.2026: "dass die Rundungen von der Größe des Bildes abhängen. Nee, machen wir nie. Macht das bitte so, wie
/// die kleinen Rundungen rechts überall."). A very small photo keeps at most a sixth of its shorter side.
private let photoCorner: Double = 19
private func cornerRadius(for size: CGSize) -> CGFloat {
    CGFloat(min(photoCorner, Double(min(size.width, size.height)) / 6))
}

/// Padding around the photo inside its window, so the corner grips and a tilted
/// photo still fit.
private let shadowPad: Double = 40

/// True when the image has pixels that are not fully opaque. Probed on a small
/// RGBA rendering: a real cut-out keeps translucent pixels even at 256 px, while an
/// opaque photo that merely carries an alpha channel stays solid everywhere.
private func hasTransparency(_ cg: CGImage) -> Bool {
    switch cg.alphaInfo {
    case .none, .noneSkipLast, .noneSkipFirst: return false
    default: break
    }
    let n = 256
    guard let ctx = CGContext(data: nil, width: n, height: n, bitsPerComponent: 8, bytesPerRow: n * 4,
                              space: CGColorSpaceCreateDeviceRGB(),
                              bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue),
          let data = ctx.data else { return false }
    ctx.clear(CGRect(x: 0, y: 0, width: n, height: n))
    ctx.draw(cg, in: CGRect(x: 0, y: 0, width: n, height: n))
    let px = data.bindMemory(to: UInt8.self, capacity: n * n * 4)
    for i in stride(from: 3, to: n * n * 4, by: 4) where px[i] < 250 { return true }
    return false
}

// MARK: - Snapping to the other photos

/// A photo being moved or sized snaps to the edges and middles of the other photos when it comes within `reach`, and
/// is free again once it is pulled further (Doc, 15.11.2026: "dass die auf diese Höhe erstmal snappen, nur wenn man sie
/// wirklich rausdrängt. Dass sie dann frei beweglich sind. Nicht so hart, aber so vielleicht wie bei PowerPoint").
/// Every step is worked out from where the mouse alone would put it, so nothing sticks. Rectangles are the photos as
/// they stand on the screen (a turned one by its outline), in screen coordinates. Nothing is ever moved by itself.
enum Snap {
    static let reach: CGFloat = 8
    /// Sideways much softer, and only like with like - left on left, middle on middle, right on right - never a left
    /// edge onto a right one, so photos kept a few pixels apart are not pulled together (Doc, 15.11.2026: "der Snap
    /// nach links und rechts ist zu hart, weil wenn die ein paar Pixel zwischendrin haben, kann man nicht mehr fein
    /// justieren").
    static let reachX: CGFloat = 3

    private static func xs(_ r: NSRect) -> [CGFloat] { [r.minX, r.midX, r.maxX] }
    private static func ys(_ r: NSRect) -> [CGFloat] { [r.minY, r.midY, r.maxY] }

    /// A guide along x = v (vertical) or y = v, over the photo and every other photo with an edge or middle on it.
    private static func guide(vertical: Bool, at v: CGFloat, _ r: NSRect, _ others: [NSRect]) -> NSRect {
        let on = others.filter { o in (vertical ? xs(o) : ys(o)).contains { abs($0 - v) < 0.5 } } + [r]
        let pad: CGFloat = 10
        if vertical {
            let lo = on.map(\.minY).min()! - pad, hi = on.map(\.maxY).max()! + pad
            return NSRect(x: v - 0.5, y: lo, width: 1, height: hi - lo)
        }
        let lo = on.map(\.minX).min()! - pad, hi = on.map(\.maxX).max()! + pad
        return NSRect(x: lo, y: v - 0.5, width: hi - lo, height: 1)
    }

    /// Moving: the shift that lays one of the photo's edges or middles onto another photo's, per axis, and the guides.
    static func move(_ r: NSRect, among others: [NSRect], x: Bool, y: Bool) -> (dx: CGFloat, dy: CGFloat, guides: [NSRect]) {
        func best(_ pairs: [(CGFloat, CGFloat)], within limit: CGFloat) -> CGFloat? {
            var d: CGFloat? = nil
            for (a, b) in pairs where abs(b - a) <= limit && abs(b - a) < abs(d ?? .infinity) { d = b - a }
            return d
        }
        let sameKind = others.flatMap { o in zip(xs(r), xs(o)).map { ($0, $1) } }          // left-left, mid-mid, right-right
        let anyKind = others.flatMap { o in ys(r).flatMap { a in ys(o).map { (a, $0) } } }
        let dx = x ? best(sameKind, within: reachX) : nil
        let dy = y ? best(anyKind, within: reach) : nil
        let moved = r.offsetBy(dx: dx ?? 0, dy: dy ?? 0)
        var lines: [NSRect] = []
        if dx != nil, let v = xs(moved).enumerated().first(where: { i, a in others.contains { abs(xs($0)[i] - a) < 0.5 } })?.element {
            lines.append(guide(vertical: true, at: v, moved, others))
        }
        if dy != nil, let v = ys(moved).first(where: { a in others.flatMap(ys).contains { abs($0 - a) < 0.5 } }) {
            lines.append(guide(vertical: false, at: v, moved, others))
        }
        return (dx ?? 0, dy ?? 0, lines)
    }

    /// Sizing a straight photo of width `w` (shape kept: height w / aspect). With `anchor` the opposite corner stays and
    /// the corner (sx, sy) moves; without, it grows about `centre`. Returns the width whose moving edge lies on another
    /// photo's edge or middle, if one is within reach, and its guide.
    static func size(width w: CGFloat, aspect: CGFloat, anchor: NSPoint?, corner sx: CGFloat, _ sy: CGFloat,
                     centre: NSPoint, among others: [NSRect]) -> (width: CGFloat, guides: [NSRect]) {
        var bestW = w, bestD = reach + 1, line: (Bool, CGFloat)? = nil
        // a moving side edge only onto the same edge of another photo, and only within reachX (see reachX)
        let sides = anchor != nil ? others.map { sx > 0 ? $0.maxX : $0.minX } : others.flatMap { [$0.minX, $0.maxX] }
        for b in sides {
            let nw = anchor.map { (b - $0.x) / sx } ?? 2 * abs(b - centre.x)
            let d = anchor == nil ? abs(nw - w) / 2 : abs(nw - w)          // how far the moving edge has to go
            if nw >= 90, nw <= 2400, d <= reachX, d < bestD { bestW = nw; bestD = d; line = (true, b) }
        }
        for b in others.flatMap(ys) {
            let nh = anchor.map { (b - $0.y) / sy } ?? 2 * abs(b - centre.y)
            let d = anchor == nil ? abs(nh - w / aspect) / 2 : abs(nh - w / aspect)
            if nh * aspect >= 90, nh * aspect <= 2400, d < bestD { bestW = nh * aspect; bestD = d; line = (false, b) }
        }
        guard bestD <= reach, let (vertical, v) = line else { return (w, []) }
        let h = bestW / aspect
        let r: NSRect
        if let a = anchor {
            r = NSRect(x: min(a.x, a.x + sx * bestW), y: min(a.y, a.y + sy * h), width: bestW, height: h)
        } else {
            r = NSRect(x: centre.x - bestW / 2, y: centre.y - h / 2, width: bestW, height: h)
        }
        return (bestW, [guide(vertical: vertical, at: v, r, others)])
    }
}

/// The thin guide lines while a photo has snapped, in the palette's λ orange, just above the photos and still below
/// every ordinary window; they never take a click.
final class Guides {
    static let shared = Guides()
    private var lines: [NSPanel] = []

    func show(_ rects: [NSRect]) {
        while lines.count < rects.count {
            let p = NSPanel(contentRect: .zero, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
            p.isOpaque = false
            p.backgroundColor = NSColor(srgbRed: 245 / 255, green: 194 / 255, blue: 66 / 255, alpha: 0.95)
            p.hasShadow = false
            p.ignoresMouseEvents = true
            p.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopIconWindow)) + 2)
            p.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle, .fullScreenNone]
            lines.append(p)
        }
        for (i, p) in lines.enumerated() {
            if i < rects.count { p.setFrame(rects[i], display: true); p.orderFront(nil) } else { p.orderOut(nil) }
        }
    }

    func hide() { lines.forEach { $0.orderOut(nil) } }
}

/// The group box (Doc, 21.11.2026: several selected prints resize together, "as if grouped"): while two or more prints
/// are selected, a dashed φ-green frame around all of them with a grip at each corner. A grip scales the whole group
/// from the opposite corner (control: about its middle), just like a grip on one of the selected prints. Only the grips
/// take a click; the frame's transparent inside lets every click through to the prints below.
final class GroupFrame {
    private let panel: NSPanel
    private let view = GroupFrameView(frame: .zero)
    static let margin: CGFloat = 12     // between the prints' outline and the dashed line, outside their green rings
    static let pad: CGFloat = 10        // room for the grips around the line

    init(owner: AppDelegate) {
        panel = NSPanel(contentRect: .zero, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = false
        panel.hidesOnDeactivate = false
        panel.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopIconWindow)) + 2)   // above the prints
        panel.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle, .fullScreenNone]
        view.owner = owner
        panel.contentView = view
    }

    var window: NSWindow { panel }

    /// `outline`: the union of the selected prints' outlines in screen coordinates; nil hides the frame.
    func show(_ outline: NSRect?) {
        guard let r = outline else { if panel.isVisible { panel.orderOut(nil) }; return }
        let line = r.insetBy(dx: -GroupFrame.margin, dy: -GroupFrame.margin)
        let f = line.insetBy(dx: -GroupFrame.pad, dy: -GroupFrame.pad)
        panel.setFrame(f, display: false)
        view.frame = NSRect(origin: .zero, size: f.size)
        view.line = NSRect(x: GroupFrame.pad, y: GroupFrame.pad, width: line.width, height: line.height)
        view.needsDisplay = true
        if !panel.isVisible { panel.orderFront(nil) }
    }
}

final class GroupFrameView: NSView {
    weak var owner: AppDelegate?
    var line: NSRect = .zero                     // the dashed frame, in this view's coordinates
    private let gripRadius: CGFloat = 5.5
    private let grab: CGFloat = 14               // distance around a grip that counts as grabbing it
    private var scaling = false

    var corners: [NSPoint] {
        [NSPoint(x: line.minX, y: line.minY), NSPoint(x: line.maxX, y: line.minY),
         NSPoint(x: line.maxX, y: line.maxY), NSPoint(x: line.minX, y: line.maxY)]
    }

    private func corner(at p: NSPoint) -> NSPoint? { corners.first { hypot($0.x - p.x, $0.y - p.y) <= grab } }

    override func draw(_ dirtyRect: NSRect) {
        let frame = NSBezierPath(rect: line)
        frame.lineWidth = 1.5
        frame.setLineDash([6, 4], count: 2, phase: 0)
        PhotoView.phi.setStroke()
        frame.stroke()
        for c in corners {
            let dot = NSBezierPath(ovalIn: NSRect(x: c.x - gripRadius, y: c.y - gripRadius, width: gripRadius * 2, height: gripRadius * 2))
            NSColor.white.setFill()
            dot.fill()
            dot.lineWidth = 1.5
            dot.stroke()
        }
    }

    override func hitTest(_ point: NSPoint) -> NSView? {
        let p = superview.map { convert(point, from: $0) } ?? point
        return corner(at: p) != nil ? self : nil
    }

    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }

    override func mouseDown(with event: NSEvent) {
        guard let c = corner(at: convert(event.locationInWindow, from: nil)) else { return }
        let towards = NSPoint(x: c.x > line.midX ? 1 : -1, y: c.y > line.midY ? 1 : -1)
        owner?.beginChange()
        scaling = owner?.beginGroupScale(towards: towards, mouse: NSEvent.mouseLocation) ?? false
        if scaling { NSCursor.crosshair.set() }
    }

    override func mouseDragged(with event: NSEvent) {
        guard scaling else { return }
        owner?.groupScale(to: NSEvent.mouseLocation, aboutMiddle: event.modifierFlags.contains(.control))
    }

    override func mouseUp(with event: NSEvent) {
        if scaling { owner?.endGroupScale() }
        scaling = false
        owner?.endChange()
        NSCursor.arrow.set()
    }
}

// MARK: - The view that draws one print

final class PhotoView: NSView {
    var paperSize: CGSize = .zero
    var angle: Double = 0
    private var rounded = false           // photo with widget corners; a cut-out keeps its own outline

    private let paper = CALayer()
    private let photo = CALayer()         // the visible part: clips the picture to the cut, with the widget corners
    private let picture = CALayer()       // the whole picture inside `ownBox`, shifted so the cut shows
    /// The print's own picture in `photo`: as large as the cut, hanging from the top edge; carries the Ken Burns move
    /// while the print is a slideshow (Doc, 10.12.2026), otherwise it simply fills the print.
    let ownBox = CALayer()
    /// The slideshow's other pictures, on top of `ownBox`, each as large as its picture at the print's width, hanging
    /// from the top edge; the newest last. Empty while the print shows its own picture.
    private var foreign: [(layer: CALayer, aspect: Double)] = []
    /// The own picture's height while the print shows another picture's (PhotoItem.apply); nil: the print's height.
    var ownHeight: CGFloat? = nil
    private var handles: [CALayer] = []
    /// Edge handles (Doc, 06.12.2026: "bei Doc-Fotos im Bearbeiten-Modus ... auch Handles dran machen, wie im Tagebuch,
    /// dass man das Bild croppen kann"): small pills in the middle of each edge, order bottom, right, top, left (as
    /// `cropHandle`'s spots). While selected, a drag on one crops that side at once, without the crop mode.
    private var edgeHandles: [CALayer] = []
    private var edgeGood: (cut: CGRect, width: Double, centre: NSPoint)? = nil   // last cut that fitted a pinned print's screen

    /// Cropping (Doc, 22.11.2026: "dass die Bilder ... auch gekroppt werden können ... wie bei PowerPoint dann so
    /// Crop-Ecken"). While on, the whole picture shows faded around the cut (`ghost`), black crop marks sit on the cut's
    /// corners and edges (`cropMarks`): a mark moves its edge(s), a drag on the picture slides it under the cut, control
    /// moves the opposite edge too. Return, Esc, a double click or a click elsewhere ends it (AppDelegate.endCrop).
    var crop = CGRect(x: 0, y: 0, width: 1, height: 1)   // set by PhotoItem.apply, see CropRect
    private(set) var cropping = false
    private let ghost = CALayer()
    private let cropMarks = CAShapeLayer()
    private let cropGrab: Double = 16             // distance around a crop mark that counts as grabbing it
    private let cropMin: Double = 30              // the cut never gets narrower or lower than this, in points
    private var cropStart = CGRect.zero           // the cut at mouse down
    private var cropFull = CGSize.zero            // the whole picture's size on the screen at mouse down
    private var cropImageOrigin = NSPoint.zero    // its bottom-left corner on the screen at mouse down
    private var cropEdge = (x: 0, y: 0)           // the edges a crop mark moves: -1 left/bottom, 1 right/top, 0 none

    weak var item: PhotoItem?

    /// Distance in points around a corner that counts as grabbing the handle.
    private let handleGrab: Double = 22
    private let handleRadius: CGFloat = 5.5

    private enum Mode { case none, move, transform, cropEdge, cropPan }
    private var mode: Mode = .none
    private var dragged = false           // set as soon as the mouse really moves

    private var startMouse: NSPoint = .zero       // screen coordinates
    private var startOrigin: NSPoint = .zero
    private var startCenter: NSPoint = .zero      // screen coordinates, fixed while transforming
    private var startWidth: Double = 0
    private var startAngle: Double = 0
    private var startVector: Double = 0           // angle of centre → mouse at grab time
    private var startDistance: Double = 1
    private var corner = NSPoint(x: 1, y: 1)       // the grabbed corner in the paper's frame: (±1, ±1)
    private var anchor: NSPoint = .zero           // screen coordinates of the opposite corner, fixed while scaling

    private var selected = false
    var isSelected: Bool { selected }

    /// Several prints can be selected and moved together (Doc, 20.11.2026: shift + click adds a print, a drag moves
    /// every selected one by the same distance). Set at mouse down, used until mouse up.
    private var group: [(item: PhotoItem, origin: NSPoint)] = []
    private var wasSelected = false               // the print was selected before this mouse down
    private var shiftClick = false                // shift was held at mouse down

    /// The selection's mark: a ring in Doc's φ green (rgb 121, 158, 49) with a soft glow around the print, so a
    /// selected print stands out among the others; the corner grips carry the same green.
    private let ring = CALayer()
    static let phi = NSColor(srgbRed: 121 / 255, green: 158 / 255, blue: 49 / 255, alpha: 1)
    private var groupScaling = false              // a grip of a print in a selection of several scales the whole group

    override init(frame: NSRect) {
        super.init(frame: frame)
        wantsLayer = true
        layer?.backgroundColor = NSColor.clear.cgColor

        // The paper layer only carries the photo and its grips, so both turn together;
        // it draws nothing itself.
        paper.backgroundColor = nil
        paper.masksToBounds = false

        photo.masksToBounds = true
        photo.cornerCurve = .continuous     // the squircle of the system widgets
        picture.contentsGravity = .resize   // its frame always has the picture's own shape
        ownBox.addSublayer(picture)
        photo.addSublayer(ownBox)
        paper.addSublayer(photo)

        // The whole picture, faded, under the cut while cropping
        ghost.contentsGravity = .resize
        ghost.borderColor = NSColor.white.cgColor
        ghost.borderWidth = 1
        ghost.opacity = 0
        paper.insertSublayer(ghost, below: photo)

        // The selection ring, just outside the photo, turning with it; it lies under the photo, so its glow shines
        // outwards only and never tints the picture
        ring.backgroundColor = nil
        ring.borderColor = PhotoView.phi.cgColor
        ring.borderWidth = 3
        ring.cornerCurve = .continuous
        ring.shadowColor = PhotoView.phi.cgColor
        ring.shadowOpacity = 0.85
        ring.shadowRadius = 7
        ring.shadowOffset = .zero
        ring.opacity = 0
        paper.insertSublayer(ring, below: photo)

        // Corner grips, sitting inside the paper layer so they turn along with the photo.
        for _ in 0..<4 {
            let h = CALayer()
            h.backgroundColor = NSColor.white.cgColor
            h.borderColor = PhotoView.phi.cgColor
            h.borderWidth = 1.5
            h.cornerRadius = handleRadius
            h.bounds = CGRect(x: 0, y: 0, width: handleRadius * 2, height: handleRadius * 2)
            h.shadowColor = NSColor.black.cgColor
            h.shadowOpacity = 0.35
            h.shadowRadius = 2
            h.shadowOffset = CGSize(width: 0, height: -1)
            h.opacity = 0
            paper.addSublayer(h)
            handles.append(h)
        }

        for _ in 0..<4 {
            let h = CALayer()
            h.backgroundColor = NSColor.white.cgColor
            h.borderColor = PhotoView.phi.cgColor
            h.borderWidth = 1.5
            h.cornerRadius = handleRadius - 1.5
            h.shadowColor = NSColor.black.cgColor
            h.shadowOpacity = 0.35
            h.shadowRadius = 2
            h.shadowOffset = CGSize(width: 0, height: -1)
            h.opacity = 0
            paper.addSublayer(h)
            edgeHandles.append(h)
        }

        // PowerPoint's crop marks: black, with a thin white edge so they show on any picture
        cropMarks.fillColor = NSColor.black.cgColor
        cropMarks.strokeColor = NSColor.white.cgColor
        cropMarks.lineWidth = 1
        cropMarks.lineJoin = .miter
        cropMarks.opacity = 0
        paper.addSublayer(cropMarks)

        layer?.addSublayer(paper)
    }

    required init?(coder: NSCoder) { fatalError() }

    /// A photo looks like the widgets beside it: no white margin, no shadow, rounded
    /// corners (Doc, 10.11.2026: "nicht, dass das so einen weißen Rand kriegt ... mit so
    /// runden Ecken"). A cut-out is not clipped, it sits on the wallpaper as its own outline.
    func setImage(_ image: CGImage, borderless: Bool) {
        picture.contents = image
        ghost.contents = image
        rounded = !borderless
    }

    /// Crop mode on or off; PhotoItem.setCropping lays the window out for it afterwards.
    func setCropping(_ on: Bool) {
        cropping = on
        mode = .none
        updateMarks()
    }

    /// The whole picture in the paper's turned frame, measured from the middle of the cut.
    private var fullRect: CGRect { fullRect(of: paperSize) }

    /// The whole picture around a cut of size `s`, measured from the middle of the cut.
    private func fullRect(of s: CGSize) -> CGRect {
        let fw = s.width / max(crop.width, 1e-6), fh = s.height / max(crop.height, 1e-6)
        return CGRect(x: -s.width / 2 - crop.minX * fw, y: -s.height / 2 - crop.minY * fh, width: fw, height: fh)
    }

    /// The black marks on the cut of size `s`: an L in each corner and a bar in the middle of each edge, inside the cut.
    private func cropMarkPath(_ s: CGSize) -> CGPath {
        let p = CGMutablePath()
        let len = min(18, s.width / 3, s.height / 3), t = min(4.5, len / 2)
        let corners: [(CGFloat, CGFloat)] = [(0, 0), (s.width, 0), (s.width, s.height), (0, s.height)]
        for (cx, cy) in corners {
            let dx: CGFloat = cx == 0 ? 1 : -1, dy: CGFloat = cy == 0 ? 1 : -1
            p.addLines(between: [CGPoint(x: cx, y: cy), CGPoint(x: cx + dx * len, y: cy),
                                 CGPoint(x: cx + dx * len, y: cy + dy * t), CGPoint(x: cx + dx * t, y: cy + dy * t),
                                 CGPoint(x: cx + dx * t, y: cy + dy * len), CGPoint(x: cx, y: cy + dy * len)])
            p.closeSubpath()
        }
        p.addRect(CGRect(x: s.width / 2 - len / 2, y: 0, width: len, height: t))
        p.addRect(CGRect(x: s.width / 2 - len / 2, y: s.height - t, width: len, height: t))
        p.addRect(CGRect(x: 0, y: s.height / 2 - len / 2, width: t, height: len))
        p.addRect(CGRect(x: s.width - t, y: s.height / 2 - len / 2, width: t, height: len))
        return p
    }

    /// Ring and grips while selected, crop marks and the faded picture while cropping. The edge handles crop the own
    /// picture, so they show only while it does, not while a slideshow shows another one.
    func updateMarks() {
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        let grips = selected && !cropping
        for h in handles { h.opacity = grips ? 1 : 0 }
        for h in edgeHandles { h.opacity = grips && foreign.isEmpty ? 1 : 0 }
        ring.opacity = grips ? 1 : 0
        cropMarks.opacity = cropping ? 1 : 0
        ghost.opacity = cropping ? 0.4 : 0
        photo.cornerRadius = rounded && !cropping ? cornerRadius(for: paperSize) : 0
        CATransaction.commit()
    }

    /// Re-lays the print for the current window size; called after every scale or rotate.
    func relayout() {
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        paper.bounds = CGRect(origin: .zero, size: paperSize)
        paper.position = CGPoint(x: bounds.midX, y: bounds.midY)
        paper.transform = CATransform3DMakeRotation(CGFloat(angle), 0, 0, 1)
        photo.frame = paper.bounds
        photo.cornerRadius = rounded && !cropping ? cornerRadius(for: paperSize) : 0   // a plain rectangle while cropping
        // the own picture's box hangs from the top edge (bounds and position, never frame: it may carry a Ken Burns
        // transform); without a slideshow it is exactly the paper
        let own = CGSize(width: paperSize.width, height: ownHeight ?? paperSize.height)
        ownBox.bounds = CGRect(origin: .zero, size: own)
        ownBox.position = CGPoint(x: own.width / 2, y: paperSize.height - own.height / 2)
        // the whole picture, in the box's coordinates, shifted so that the cut lies on the box
        picture.frame = fullRect(of: own).offsetBy(dx: own.width / 2, dy: own.height / 2)
        ghost.frame = fullRect.offsetBy(dx: paperSize.width / 2, dy: paperSize.height / 2)
        for f in foreign {
            let h = CGFloat(SlideGeometry.height(width: Double(paperSize.width), aspect: f.aspect))
            f.layer.bounds = CGRect(x: 0, y: 0, width: paperSize.width, height: h)
            f.layer.position = CGPoint(x: paperSize.width / 2, y: paperSize.height - h / 2)
        }
        cropMarks.frame = paper.bounds
        cropMarks.path = cropMarkPath(paperSize)
        ring.frame = paper.bounds.insetBy(dx: -3, dy: -3)
        ring.cornerRadius = (rounded ? cornerRadius(for: paperSize) : 0) + 3
        for (i, h) in handles.enumerated() {
            let x: CGFloat = (i == 0 || i == 3) ? 0 : paperSize.width
            let y: CGFloat = (i < 2) ? 0 : paperSize.height
            h.position = CGPoint(x: x, y: y)
        }
        // pills across the edges' middles: wide on top and bottom, tall on the sides
        let long = handleRadius * 2 + 6, thin = handleRadius * 2 - 3
        for (i, h) in edgeHandles.enumerated() {
            let horizontal = i == 0 || i == 2
            h.bounds = CGRect(x: 0, y: 0, width: horizontal ? long : thin, height: horizontal ? thin : long)
            h.position = [CGPoint(x: paperSize.width / 2, y: 0), CGPoint(x: paperSize.width, y: paperSize.height / 2),
                          CGPoint(x: paperSize.width / 2, y: paperSize.height), CGPoint(x: 0, y: paperSize.height / 2)][i]
        }
        CATransaction.commit()
    }

    // MARK: slideshow (Doc, 10.12.2026; SlideShow drives these)

    /// True while the print shows another picture than its own.
    var showsForeign: Bool { !foreign.isEmpty }

    /// `image` (nil: the own picture) becomes the print's only picture, invisible until `fadeIn`; the one before goes
    /// at once (SlideShow has laid a still copy of it on top, which fades out). PhotoItem.hang then gives the print
    /// the picture's size; the rounded frame (`photo`) is the picture's own, never stretched.
    @discardableResult
    func showSlide(_ image: CGImage?, aspect: Double) -> CALayer {
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        foreign.forEach { $0.layer.removeFromSuperlayer() }
        foreign = []
        let l: CALayer
        if let image = image {
            l = CALayer()
            l.contents = image
            l.contentsGravity = .resize
            l.minificationFilter = .trilinear
            photo.addSublayer(l)
            foreign = [(l, aspect)]
            ownBox.isHidden = true
        } else {
            l = ownBox
            ownBox.isHidden = false
        }
        l.removeAnimation(forKey: "fade")
        l.opacity = 0                    // never a frame at full strength before its fade begins
        CATransaction.commit()
        if image != nil { stillKenBurns(ownBox) }
        updateMarks()
        return l
    }

    /// The picture showing now: the other one, or the own one.
    var slideLayer: CALayer { foreign.last?.layer ?? ownBox }

    /// Fades `l` in from nothing over `fade` seconds; it rises early (SlideFade.incoming).
    func fadeIn(_ l: CALayer, over fade: Double) {
        let c = SlideFade.incoming
        let a = CABasicAnimation(keyPath: "opacity")
        a.fromValue = 0
        a.toValue = 1
        a.duration = fade
        a.timingFunction = CAMediaTimingFunction(controlPoints: Float(c.0), Float(c.1), Float(c.2), Float(c.3))
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        l.opacity = 1
        l.add(a, forKey: "fade")
        CATransaction.commit()
    }

    /// A still copy of what the print shows now - its picture in its own rounded frame, the Ken Burns move held where
    /// it is - laid out for a window of this view's size: SlideShow's fading overlay. No ring, no grips.
    func stillCopy() -> CALayer {
        let root = CALayer()
        root.frame = bounds
        let p = CALayer()
        p.bounds = paper.bounds
        p.position = paper.position
        p.transform = paper.transform
        let clip = CALayer()
        clip.frame = photo.frame
        clip.masksToBounds = true
        clip.cornerCurve = .continuous
        clip.cornerRadius = photo.cornerRadius
        let src = slideLayer
        let box = CALayer()
        box.bounds = src.bounds
        box.position = src.position
        box.transform = src.presentation()?.transform ?? src.transform
        if src === ownBox {
            let pic = CALayer()
            pic.contents = picture.contents
            pic.contentsGravity = .resize
            pic.frame = picture.frame
            box.addSublayer(pic)
        } else {
            box.contents = src.contents
            box.contentsGravity = .resize
            box.minificationFilter = .trilinear
        }
        clip.addSublayer(box)
        p.addSublayer(clip)
        root.addSublayer(p)
        return root
    }

    /// The slow Ken Burns move on `l` over `duration` seconds, at an even pace; it stays at its end afterwards.
    func kenBurns(_ l: CALayer, _ m: KenBurnsMove, duration: Double) {
        func t(_ s: Double, _ x: Double, _ y: Double) -> CATransform3D {
            CATransform3DConcat(CATransform3DMakeScale(CGFloat(s), CGFloat(s), 1), CATransform3DMakeTranslation(CGFloat(x), CGFloat(y), 0))
        }
        let a = CABasicAnimation(keyPath: "transform")
        a.fromValue = NSValue(caTransform3D: t(m.fromScale, m.fromX, m.fromY))
        a.toValue = NSValue(caTransform3D: t(m.toScale, m.toX, m.toY))
        a.duration = duration
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        l.transform = t(m.toScale, m.toX, m.toY)
        l.add(a, forKey: "kenBurns")
        CATransaction.commit()
    }

    /// `l` without its Ken Burns move: straight and at its own size, as when cropping.
    func stillKenBurns(_ l: CALayer) {
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        l.removeAnimation(forKey: "kenBurns")
        l.transform = CATransform3DIdentity
        CATransaction.commit()
    }

    /// A fade-in is over (or cut short): the picture at full strength.
    func settleSlides() {
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        slideLayer.removeAnimation(forKey: "fade")
        slideLayer.opacity = 1
        CATransaction.commit()
    }

    /// The slideshow ends: the own picture alone, still, at full strength and running.
    func endSlides() {
        showSlide(nil, aspect: 1)
        settleSlides()
        stillKenBurns(ownBox)
        thawSlides()
    }

    /// Every move in the print stops where it is, while nobody can see it (Apple's QA1673: a paused layer tree).
    func freezeSlides() {
        guard photo.speed != 0 else { return }
        let now = photo.convertTime(CACurrentMediaTime(), from: nil)
        photo.speed = 0
        photo.timeOffset = now
    }

    /// ... and goes on from there.
    func thawSlides() {
        guard photo.speed == 0 else { return }
        let paused = photo.timeOffset
        photo.speed = 1
        photo.timeOffset = 0
        photo.beginTime = 0
        photo.beginTime = photo.convertTime(CACurrentMediaTime(), from: nil) - paused
    }

    // MARK: selection

    /// Driven by the app's global mouse monitor rather than a tracking area: while another
    /// app owns the cursor — "show desktop" puts a catcher over the wallpaper — a tracking
    /// area on a desktop-level window stops firing, and the grips would never appear.
    /// Grips show on the print that was clicked, not on the one under the pointer: a
    /// desktop full of photos should stay quiet while the mouse only travels across it.
    /// Selected: the green ring and the grips.
    func showHandles(_ on: Bool) {
        guard on != selected else { return }
        selected = on
        updateMarks()
        item?.owner?.refreshGroupFrame()
    }

    /// True when the point, in screen coordinates, lies on the print.
    func covers(screenPoint p: NSPoint) -> Bool {
        guard let win = window else { return false }
        let local = NSPoint(x: p.x - win.frame.origin.x, y: p.y - win.frame.origin.y)
        return containsLocal(local)
    }

    // MARK: geometry

    /// Point in the paper's own, un-rotated coordinate system, measured from its centre.
    private func paperLocal(_ viewPoint: NSPoint) -> NSPoint {
        let dx = Double(viewPoint.x - bounds.midX)
        let dy = Double(viewPoint.y - bounds.midY)
        let ca = cos(-angle), sa = sin(-angle)
        return NSPoint(x: dx * ca - dy * sa, y: dx * sa + dy * ca)
    }

    private func isOnHandle(_ event: NSEvent) -> Bool {
        let p = paperLocal(convert(event.locationInWindow, from: nil))
        let hw = Double(paperSize.width) / 2, hh = Double(paperSize.height) / 2
        return hypot(abs(p.x) - hw, abs(p.y) - hh) <= handleGrab
    }

    /// Only the print and its corner grips are clickable — the shadow padding is not.
    override func hitTest(_ point: NSPoint) -> NSView? {
        let p = superview.map { convert(point, from: $0) } ?? point
        return containsLocal(p) ? self : nil
    }

    /// Point in this view's own coordinates on the print, grips included.
    private func containsLocal(_ point: NSPoint) -> Bool {
        let p = paperLocal(point)
        let slack = handleGrab * 0.6
        if cropping { return fullRect.insetBy(dx: -slack, dy: -slack).contains(p) }   // the faded part takes clicks too
        return abs(p.x) <= Double(paperSize.width) / 2 + slack
            && abs(p.y) <= Double(paperSize.height) / 2 + slack
    }

    /// The crop mark at `p` (paper frame, from the cut's middle) as the edges it moves: a corner, an edge's bar, or
    /// anywhere along an edge. nil: no mark there.
    private func cropHandle(at p: NSPoint) -> (x: Int, y: Int)? {
        let hw = Double(paperSize.width) / 2, hh = Double(paperSize.height) / 2
        let px = Double(p.x), py = Double(p.y)
        let spots: [(x: Int, y: Int)] = [(-1, -1), (1, -1), (1, 1), (-1, 1), (0, -1), (1, 0), (0, 1), (-1, 0)]
        for s in spots where hypot(px - Double(s.x) * hw, py - Double(s.y) * hh) <= cropGrab { return s }
        if abs(abs(px) - hw) <= 6, abs(py) <= hh { return (px < 0 ? -1 : 1, 0) }
        if abs(abs(py) - hh) <= 6, abs(px) <= hw { return (0, py < 0 ? -1 : 1) }
        return nil
    }

    /// The edge handle at `p` (paper frame): the edge it crops as (x, y), one of them 0. Only while selected; a corner
    /// grip wins (isOnHandle is asked first).
    private func edgeHandle(at p: NSPoint) -> (x: Int, y: Int)? {
        guard selected, foreign.isEmpty else { return nil }      // not on a slideshow's other picture
        let hw = Double(paperSize.width) / 2, hh = Double(paperSize.height) / 2
        for s in [(x: 0, y: -1), (x: 1, y: 0), (x: 0, y: 1), (x: -1, y: 0)]
        where hypot(Double(p.x) - Double(s.x) * hw, Double(p.y) - Double(s.y) * hh) <= cropGrab { return s }
        return nil
    }

    /// Moves one edge of the cut along one axis by `d` (fractions of the picture, + right/up): `edge` -1 is the low
    /// edge, 1 the high one; `both` moves the opposite edge the other way. The cut stays inside the picture and at
    /// least `m` wide.
    private static func moveEdge(_ lo: Double, _ hi: Double, edge e: Int, by d: Double, both: Bool, min m: Double) -> (Double, Double) {
        var inward = e < 0 ? d : -d                                   // how far the edge goes into the cut
        let out = min(e < 0 ? lo : 1 - hi, both ? (e < 0 ? 1 - hi : lo) : .infinity)
        let inMax = max(0, both ? (hi - lo - m) / 2 : hi - lo - m)
        inward = min(max(inward, -out), inMax)
        var nlo = lo, nhi = hi
        if e < 0 || both { nlo += inward }
        if e > 0 || both { nhi -= inward }
        return (nlo, nhi)
    }

    private func cropMouseDown(_ event: NSEvent) {
        guard let win = window, let item = item else { return }
        if event.clickCount == 2 { item.owner?.endCrop(); return }
        item.owner?.beginChange()
        dragged = false
        startMouse = NSEvent.mouseLocation
        startCenter = NSPoint(x: win.frame.midX, y: win.frame.midY)
        cropStart = crop
        let full = fullRect
        cropFull = full.size
        cropImageOrigin = onScreen(startCenter, Double(full.minX), Double(full.minY))
        let p = paperLocal(convert(event.locationInWindow, from: nil))
        if let e = cropHandle(at: p) {
            cropEdge = e
            mode = .cropEdge
            NSCursor.crosshair.set()
        } else if full.contains(p) {
            mode = .cropPan                 // as in PowerPoint: the picture slides under the cut, the cut stays
            NSCursor.closedHand.set()
        } else {
            mode = .none
        }
    }

    private func cropDrag(to now: NSPoint, both: Bool) {
        guard let item = item else { return }
        let sx = Double(now.x - startMouse.x), sy = Double(now.y - startMouse.y)
        let ca = cos(-angle), sa = sin(-angle)
        let fw = Double(cropFull.width), fh = Double(cropFull.height)
        let du = (sx * ca - sy * sa) / fw, dv = (sx * sa + sy * ca) / fh   // the mouse in fractions of the picture
        var x0 = Double(cropStart.minX), x1 = Double(cropStart.maxX)
        var y0 = Double(cropStart.minY), y1 = Double(cropStart.maxY)
        if mode == .cropPan {
            let w = x1 - x0, h = y1 - y0
            x0 = min(max(x0 - du, 0), 1 - w)
            y0 = min(max(y0 - dv, 0), 1 - h)
            item.setCrop(CGRect(x: x0, y: y0, width: w, height: h), width: item.rec.width, center: startCenter)
            return
        }
        if cropEdge.x != 0 { (x0, x1) = PhotoView.moveEdge(x0, x1, edge: cropEdge.x, by: du, both: both, min: cropMin / fw) }
        if cropEdge.y != 0 { (y0, y1) = PhotoView.moveEdge(y0, y1, edge: cropEdge.y, by: dv, both: both, min: cropMin / fh) }
        // the picture stays where it lies; the cut's middle moves with its edges
        let centre = onScreen(cropImageOrigin, (x0 + x1) / 2 * fw, (y0 + y1) / 2 * fh)
        let cut = CGRect(x: x0, y: y0, width: x1 - x0, height: y1 - y0)
        item.setCrop(cut, width: (x1 - x0) * fw, center: centre)
        // outside the crop mode a pinned print grows only up to its own screen's edge: the last cut that fitted stays
        if !cropping, item.exceedsPinScreen, let g = edgeGood {
            item.setCrop(g.cut, width: g.width, center: g.centre)
        } else if !cropping {
            edgeGood = (cut, (x1 - x0) * fw, centre)
        }
    }

    /// The point `(x, y)` away from `origin` in the paper's turned frame, in screen coordinates.
    private func onScreen(_ origin: NSPoint, _ x: Double, _ y: Double, angle a: Double? = nil) -> NSPoint {
        let t = a ?? angle, ca = cos(t), sa = sin(t)
        return NSPoint(x: Double(origin.x) + x * ca - y * sa, y: Double(origin.y) + x * sa + y * ca)
    }

    // MARK: mouse

    /// The first click on a print whose panel does not have the keys counts as a click, not only as taking the keys:
    /// before, the click on another print only cleared the old selection and a second click selected it (Doc,
    /// 20.11.2026: "mit demselben Klick").
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }

    /// Selecting, as in PowerPoint (Doc, 20.11.2026): a click selects exactly this print, at once, and a drag moves
    /// it; shift + click adds it to the selection or, when it was selected, takes it out again; a drag on a selected
    /// print moves every selected print by the same distance (shift while dragging keeps the height, as before). A
    /// click that moved nothing on the only selected print puts its grips away, as before. A click anywhere else
    /// clears the selection (AppDelegate.clearSelection).
    override func mouseDown(with event: NSEvent) {
        item?.slideshow?.settle()      // a slideshow's crossfade ends at once, so the drag starts from where it stays
        if cropping { cropMouseDown(event); return }
        if event.clickCount == 2 { item?.openOriginal(); return }
        guard let win = window, let item = item else { return }
        item.owner?.beginChange()      // whatever this drag changes, ⌘Z takes back in one step

        dragged = false
        startMouse = NSEvent.mouseLocation
        startOrigin = win.frame.origin
        startCenter = NSPoint(x: win.frame.midX, y: win.frame.midY)
        wasSelected = selected
        shiftClick = event.modifierFlags.contains(.shift)
        if !wasSelected {
            if shiftClick { showHandles(true) } else { item.owner?.selectOnly(item) }
        }
        group = []
        groupScaling = false

        let localHit = paperLocal(convert(event.locationInWindow, from: nil))
        if !isOnHandle(event), let e = edgeHandle(at: localHit) {
            // an edge handle crops that side directly, with the crop mode's own drag (cropDrag)
            mode = .cropEdge
            cropEdge = e
            cropStart = crop
            let full = fullRect
            cropFull = full.size
            cropImageOrigin = onScreen(startCenter, Double(full.minX), Double(full.minY))
            edgeGood = (crop, item.rec.width, startCenter)
            NSCursor.crosshair.set()
        } else if isOnHandle(event) {
            mode = .transform
            startWidth = item.rec.width
            startAngle = angle
            let dx = Double(startMouse.x - startCenter.x)
            let dy = Double(startMouse.y - startCenter.y)
            startVector = atan2(dy, dx)
            startDistance = max(8, hypot(dx, dy))
            let local = paperLocal(convert(event.locationInWindow, from: nil))
            corner = NSPoint(x: local.x >= 0 ? 1 : -1, y: local.y >= 0 ? 1 : -1)
            anchor = onScreen(startCenter, -Double(corner.x) * Double(paperSize.width) / 2,
                              -Double(corner.y) * Double(paperSize.height) / 2)
            // one of several selected prints: its grip scales the whole group from the group's opposite corner
            let towards = NSPoint(x: startMouse.x >= startCenter.x ? 1 : -1, y: startMouse.y >= startCenter.y ? 1 : -1)
            groupScaling = item.owner?.beginGroupScale(from: item, towards: towards, mouse: startMouse) ?? false
            NSCursor.crosshair.set()
        } else {
            mode = .move
            // every selected print moves along, each from where it lies now
            let selection = item.owner?.selectedItems() ?? []
            group = (selection.contains { $0 === item } ? selection : [item]).map { ($0, $0.window.frame.origin) }
            NSCursor.closedHand.set()
        }
    }

    override func mouseDragged(with event: NSEvent) {
        let now = NSEvent.mouseLocation
        if hypot(now.x - startMouse.x, now.y - startMouse.y) > 2 { dragged = true }
        let mods = event.modifierFlags
        switch mode {
        case .move:
            // shift: only sideways, the height stays exactly (Doc, 15.11.2026: "wenn ich das Bild bewege und Shift
            // gedrückt habe, soll es bitte in Y gleich bleiben"); shift + option: only up and down, x stays exactly
            // (Doc, 29.11.2026: "wenn ich Shift Option drücke, soll bitte x konstant bleiben"). Read at every step of
            // the drag, so pressing or letting go of a key mid-drag switches at the next mouse move.
            // The grabbed print snaps to the prints that stay; the others of the selection follow it by the same distance.
            guard let win = window else { break }
            let keepX = mods.contains(.shift) && mods.contains(.option)
            let keepY = mods.contains(.shift) && !keepX
            let dx = keepX ? 0 : now.x - startMouse.x, dy = keepY ? 0 : now.y - startMouse.y
            let moving = group.map { $0.item }
            let snap = Snap.move(NSRect(origin: NSPoint(x: startOrigin.x + dx, y: startOrigin.y + dy), size: win.frame.size)
                                    .insetBy(dx: shadowPad, dy: shadowPad),
                                 among: item?.owner?.photoRects(except: moving) ?? [], x: !keepX, y: !keepY)
            // a pinned print goes only as far as the edge of its own screen (Doc, 03.12.2026)
            let wanted = NSPoint(x: dx + snap.dx, y: dy + snap.dy)
            let d = item?.owner?.pinnedLimit(group, wanted) ?? wanted
            for g in group {
                g.item.window.setFrameOrigin(NSPoint(x: g.origin.x + d.x, y: g.origin.y + d.y))
            }
            Guides.shared.show(d == wanted ? snap.guides : [])
            item?.owner?.refreshGroupFrame()
        case .transform where groupScaling && !mods.contains(.option):
            // several selected: all of them scale as one group (AppDelegate.groupScale); option still turns this one
            Guides.shared.hide()
            item?.owner?.groupScale(to: now, aboutMiddle: mods.contains(.control))
        case .transform:
            // A corner scales the print from the opposite corner, which stays where it is; control scales it about its
            // middle instead; option turns it about its middle, the size kept. The shape always stays (Doc, 15.11.2026:
            // "nicht zentral gezoomt ..., sondern wirklich pro Ecke. Und nur wenn ich noch die Control-Taste gedrückt
            // halte, dann soll es sozusagen zentral zoomen").
            let dx = Double(now.x - startCenter.x)
            let dy = Double(now.y - startCenter.y)
            let others = item.map { $0.owner?.photoRects(except: [$0]) ?? [] } ?? []
            let straight = abs(startAngle) < 0.001                    // a turned photo sizes freely, without snapping
            let aspectNow = paperSize.height > 0 ? paperSize.width / paperSize.height : 1
            if mods.contains(.option) {
                Guides.shared.hide()
                item?.setTransform(width: startWidth, angle: startAngle + (atan2(dy, dx) - startVector))
            } else if mods.contains(.control) {
                var width = CGFloat(startWidth * max(8, hypot(dx, dy)) / startDistance)
                var lines: [NSRect] = []
                if straight {
                    (width, lines) = Snap.size(width: width, aspect: aspectNow, anchor: nil, corner: corner.x, corner.y,
                                               centre: startCenter, among: others)
                }
                Guides.shared.show(lines)
                item?.setTransform(width: Double(width), angle: startAngle)
            } else {
                // the mouse seen from the fixed corner, in the paper's frame, projected onto the diagonal
                let ax = Double(now.x - anchor.x), ay = Double(now.y - anchor.y)
                let ca = cos(-startAngle), sa = sin(-startAngle)
                let lx = ax * ca - ay * sa, ly = ax * sa + ay * ca
                let aspect = paperSize.height > 0 ? Double(paperSize.width / paperSize.height) : 1
                let w = (Double(corner.x) * lx + Double(corner.y) * ly / aspect) / (1 + 1 / (aspect * aspect))
                var width = min(2400, max(90, w))
                var lines: [NSRect] = []
                if straight {
                    let snapped = Snap.size(width: CGFloat(width), aspect: CGFloat(aspect), anchor: anchor,
                                            corner: corner.x, corner.y, centre: startCenter, among: others)
                    width = Double(snapped.width)
                    lines = snapped.guides
                }
                Guides.shared.show(lines)
                let centre = onScreen(anchor, Double(corner.x) * width / 2, Double(corner.y) * width / aspect / 2,
                                      angle: startAngle)
                item?.setTransform(width: width, angle: startAngle, center: centre)
            }
        case .cropEdge, .cropPan:
            cropDrag(to: now, both: mods.contains(.control))
        case .none:
            break
        }
    }

    override func mouseUp(with event: NSEvent) {
        if cropping {
            mode = .none
            dragged = false
            NSCursor.arrow.set()
            item?.commit()
            item?.owner?.endChange()
            return
        }
        // A click that moved nothing: with shift it takes a print that was selected out of the selection; without, on
        // a selected print, it leaves only this one selected - or, when it was the only one, puts its grips away, so
        // the same print takes them back (clicking the wallpaper instead would reveal the desktop).
        if !dragged && event.clickCount == 1, wasSelected, let item = item {
            if shiftClick {
                showHandles(false)
            } else if (item.owner?.selectedItems().count ?? 1) > 1 {
                item.owner?.selectOnly(item)
            } else {
                showHandles(false)
            }
        }
        mode = .none
        dragged = false
        Guides.shared.hide()
        NSCursor.arrow.set()
        if groupScaling {
            groupScaling = false
            item?.owner?.endGroupScale()
        } else if group.isEmpty {
            item?.commit()
        } else {
            group.forEach { $0.item.commit() }
        }
        group = []
        item?.owner?.endChange()
    }

    /// Option + scrolling turns the print. Scrolling alone no longer zooms - the size changes only at the corners (Doc,
    /// 15.11.2026: "den Zoom mit dem Wheel rausnehmen") - and goes on to whatever lies behind, unswallowed.
    override func scrollWheel(with event: NSEvent) {
        guard let item = item, event.modifierFlags.contains(.option) else { super.scrollWheel(with: event); return }
        item.owner?.wheelTurn(item, by: Double(event.scrollingDeltaY) * 0.004)
    }

    /// The menu acts on every selected print; a right click on a print that is not selected selects just that one.
    override func rightMouseDown(with event: NSEvent) {
        item?.slideshow?.settle()
        item.map { $0.owner?.showMenu(for: $0, at: event) }
    }

    /// ⌘Z takes back the last change - a drag, a corner, the arrow keys or a menu command (AppDelegate.undo).
    /// ⌘A selects every print on the desk (Doc, 29.11.2026: "wenn einer selektiert ist und ich sage Command A, sollen
    /// bitte alle selektiert werden") - then a drag, the arrow keys, the corners and the right-click menu act on all.
    override func performKeyEquivalent(with event: NSEvent) -> Bool {
        let m = event.modifierFlags.intersection([.command, .shift, .option, .control])
        if m == .command, let owner = item?.owner {
            switch event.charactersIgnoringModifiers?.lowercased() {
            case "z": owner.undo(); return true
            case "a": owner.selectAll(); return true
            default: break
            }
        }
        return super.performKeyEquivalent(with: event)
    }

    // MARK: keys

    /// The arrow keys move the selected print by a point, with shift by ten, as in PowerPoint and Keynote - no
    /// snapping, saved like a drag (Doc, 15.11.2026: "wenn das Bild selektiert ist, möchte ich das auch mit den
    /// Pfeiltasten pixelgenau positionieren können"). Only while a print has the keys - after a click on it; any other
    /// app's typing never comes here.
    override var acceptsFirstResponder: Bool { true }
    override var needsPanelToBecomeKey: Bool { true }

    /// With several prints selected, the arrow keys move all of them.
    override func keyDown(with event: NSEvent) {
        // Return, Enter or Esc ends cropping
        if cropping, [36, 76, 53].contains(event.keyCode) { item?.owner?.endCrop(); return }
        guard selected, let item = item else { return }
        let step: CGFloat = event.modifierFlags.contains(.shift) ? 10 : 1
        var d = NSPoint.zero
        switch event.keyCode {
        case 123: d.x = -step       // left
        case 124: d.x = step        // right
        case 125: d.y = -step       // down
        case 126: d.y = step        // up
        default: return
        }
        item.owner?.beginChange()
        let moving = (item.owner?.selectedItems() ?? [item]).map { (item: $0, origin: $0.window.frame.origin) }
        d = item.owner?.pinnedLimit(moving, d) ?? d          // a pinned print stays on its own screen
        for m in moving {
            m.item.window.setFrameOrigin(NSPoint(x: m.origin.x + d.x, y: m.origin.y + d.y))
            m.item.commit()
        }
        item.owner?.endChange()
    }
}

// MARK: - One photo: window + view + record

/// A borderless panel cannot take the keyboard by itself; a print's must, for the arrow keys. It stays a non-activating
/// panel: a click on a print gives it the keys without bringing DocPhoto to the front, a click elsewhere takes them back.
final class PhotoPanel: NSPanel {
    override var canBecomeKey: Bool { true }
}


final class PhotoItem {
    private(set) var rec: PhotoRec
    let window: NSPanel
    let view: PhotoView
    private let imageAspect: Double       // width / height of the whole picture
    /// width / height of the own picture as it shows: the cropped part, or the whole picture
    var ownAspect: Double { imageAspect * Double(crop.width) / Double(max(crop.height, 1e-6)) }
    /// width / height of what shows: the own picture, or the one a slideshow shows
    private var aspect: Double { slideAspect ?? ownAspect }
    /// The shape a slideshow gives the print while it shows another picture; nil: its own picture (SlideShow).
    private(set) var slideAspect: Double? = nil
    /// The slideshow, while the print is one (Doc, 10.12.2026); see SlideshowRec.
    private(set) var slideshow: SlideShow?
    /// How far the window's middle lies from the recorded one while a slideshow shows another picture: the recorded
    /// place is that of the own picture, and every picture hangs from the same top edge (SlideGeometry.offset).
    private var slideOffset: NSPoint {
        guard slideAspect != nil else { return .zero }
        let o = SlideGeometry.offset(width: rec.width, ownAspect: ownAspect, aspect: aspect, angle: rec.angle)
        return NSPoint(x: o.x, y: o.y)
    }
    let borderless: Bool                  // cut-out, drawn unclipped, see hasTransparency
    weak var owner: AppDelegate?
    /// Centre of the window while the print lies somewhere else for the moment, because its own place (rec) is on
    /// a screen that is not connected right now - a monitor unplugged, only the laptop, a beamer instead.
    /// nil: it lies at its own place. Never saved; see place(home:shift:nudge:).
    private var stand: NSPoint? = nil
    /// How far the LG lies from where it lay when the places were recorded (another screen arrangement, e.g. the LG
    /// alone as the main screen): every print moves with it, so it keeps its place on the LG. Never saved.
    private var shift = NSPoint.zero

    init?(rec: PhotoRec, owner: AppDelegate, visible: Bool = true) {
        guard let image = NSImage(contentsOfFile: rec.path),
              let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil),
              cg.height > 0 else { return nil }

        self.rec = rec
        self.owner = owner
        self.imageAspect = Double(cg.width) / Double(cg.height)
        self.borderless = hasTransparency(cg)

        let panel = PhotoPanel(contentRect: NSRect(x: 0, y: 0, width: 10, height: 10),
                            styleMask: [.borderless, .nonactivatingPanel],
                            backing: .buffered, defer: false)
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = false                 // flat like a widget, no window shadow
        panel.isMovableByWindowBackground = false
        panel.hidesOnDeactivate = false
        panel.becomesKeyOnlyIfNeeded = true
        // One step above the desktop icons: at the icon level itself Finder's desktop window
        // takes the front spot whenever it redraws, and then it swallows every click on a print.
        // Still far below any ordinary window, so a print never covers real work.
        panel.level = NSWindow.Level(rawValue: Int(CGWindowLevelForKey(.desktopIconWindow)) + 1)
        panel.collectionBehavior = [.canJoinAllSpaces, .stationary, .ignoresCycle, .fullScreenNone]
        self.window = panel

        view = PhotoView(frame: .zero)
        view.setImage(cg, borderless: borderless)
        panel.contentView = view
        view.item = self

        apply()
        if visible { panel.orderFront(nil) }
        if rec.slideshow != nil { slideshow = SlideShow(item: self) }
    }

    /// Rebuilds the window geometry from the record, keeping the photo centred (at `centre` while a corner drags it).
    private func apply(at centre: NSPoint? = nil) {
        let w = rec.width
        let paper = CGSize(width: w, height: w / aspect)

        let ca = abs(cos(rec.angle)), sa = abs(sin(rec.angle))
        var boxW = Double(paper.width) * ca + Double(paper.height) * sa
        var boxH = Double(paper.width) * sa + Double(paper.height) * ca
        let cut = crop
        if view.cropping {
            // while cropping the whole picture shows around the cut: the window takes all of it in, still centred on
            // the cut, so the cut's middle stays the window's middle as always
            let fw = Double(paper.width) / Double(cut.width), fh = Double(paper.height) / Double(cut.height)
            let x0 = -Double(paper.width) / 2 - Double(cut.minX) * fw, y0 = -Double(paper.height) / 2 - Double(cut.minY) * fh
            let ct = cos(rec.angle), st = sin(rec.angle)
            var hx = 0.0, hy = 0.0
            for (x, y) in [(x0, y0), (x0 + fw, y0), (x0, y0 + fh), (x0 + fw, y0 + fh)] {
                hx = max(hx, abs(x * ct - y * st))
                hy = max(hy, abs(x * st + y * ct))
            }
            boxW = 2 * hx
            boxH = 2 * hy
        }

        let winW = boxW + 2 * shadowPad
        let winH = boxH + 2 * shadowPad
        // a stand-in place stays while it lasts; a pinned print sits on its screen; another picture of a slideshow
        // hangs from the own picture's top edge
        let home = pinnedCentre ?? NSPoint(x: rec.centerX + Double(shift.x), y: rec.centerY + Double(shift.y))
        let off = slideOffset
        let c = centre ?? stand ?? NSPoint(x: home.x + off.x, y: home.y + off.y)
        var frame = NSRect(x: Double(c.x) - winW / 2, y: Double(c.y) - winH / 2, width: winW, height: winH)
        if rec.slideshow != nil, rec.angle == 0 {
            // a slideshow: every picture's top edge on the same whole pixel - the window server puts windows on whole
            // pixels, and a picture of another height would otherwise sit one pixel higher or lower
            let px = max(1, window.backingScaleFactor)
            let top = (frame.maxY * px).rounded() / px
            frame.size.height = (frame.height * px).rounded() / px
            frame.origin.y = top - frame.height
        }
        window.setFrame(frame, display: true)

        view.frame = NSRect(origin: .zero, size: CGSize(width: winW, height: winH))
        view.crop = cut
        view.ownHeight = slideAspect == nil ? nil : CGFloat(SlideGeometry.height(width: w, aspect: ownAspect))
        view.paperSize = paper
        view.angle = rec.angle
        view.relayout()
    }

    /// Sets size and angle in one go, keeping the print centred where it lies - or around `center` (screen
    /// coordinates; a corner drag keeps the opposite corner still). commit() writes the place afterwards.
    func setTransform(width: Double, angle: Double, center: NSPoint? = nil) {
        rec.width = min(2400, max(90, width))
        rec.angle = angle
        if let c = center { stand = nil; apply(at: c) } else { apply(at: NSPoint(x: window.frame.midX, y: window.frame.midY)) }
    }

    func scale(by factor: Double) {
        rec.width = min(2400, max(90, rec.width * factor))
        apply()
        commit()
    }

    func rotate(by delta: Double) {
        rec.angle += delta
        apply()
        commit()
    }

    func straighten() {
        rec.angle = 0
        apply()
        commit()
    }

    func select(_ on: Bool) { view.showHandles(on) }

    var isSelected: Bool { view.isSelected }

    // MARK: cropping (see PhotoView.cropping; AppDelegate.startCrop / endCrop)

    /// The part of the picture that shows, in fractions of it (see CropRect); the whole picture when not cropped.
    var crop: CGRect {
        rec.crop.map { CGRect(x: $0.x, y: $0.y, width: $0.w, height: $0.h) } ?? CGRect(x: 0, y: 0, width: 1, height: 1)
    }

    var isCropped: Bool { rec.crop != nil }

    /// Crop mode on or off. On, the print takes the keys, so Return or Esc can end it.
    func setCropping(_ on: Bool) {
        guard view.cropping != on else { return }
        view.setCropping(on)
        apply(at: NSPoint(x: window.frame.midX, y: window.frame.midY))
        if on {
            window.makeKey()
            window.makeFirstResponder(view)
        }
    }

    /// A new cut `r` (fractions of the picture), shown `width` points wide with its middle at `center` on the screen.
    /// commit() saves.
    func setCrop(_ r: CGRect, width: Double, center: NSPoint) {
        let whole = r.minX < 1e-6 && r.minY < 1e-6 && r.maxX > 1 - 1e-6 && r.maxY > 1 - 1e-6
        rec.crop = whole ? nil : CropRect(x: Double(r.minX), y: Double(r.minY), w: Double(r.width), h: Double(r.height))
        rec.width = width
        stand = nil
        if slideshow != nil { view.stillKenBurns(view.ownBox) }   // the cut is set on the picture as it lies
        apply(at: center)
    }

    /// True when this pinned print's outline reaches over its own screen (only un-cropping outwards can do that).
    var exceedsPinScreen: Bool {
        guard let s = pinScreen else { return false }
        let d = PinScreens.fit(outline, in: s.frame)
        return abs(d.x) > 0.5 || abs(d.y) > 0.5
    }

    /// The whole picture again, at the size it has now and where it lies now (commit() saves).
    func resetCrop() {
        guard isCropped else { return }
        let cut = crop
        let fw = rec.width / Double(cut.width), fh = rec.width / ownAspect / Double(cut.height)
        // the middle of the whole picture, seen from the cut's middle, turned onto the screen
        let fx = Double(0.5 - cut.midX) * fw, fy = Double(0.5 - cut.midY) * fh
        let t = rec.angle
        let middle = NSPoint(x: Double(window.frame.midX) + fx * cos(t) - fy * sin(t),
                             y: Double(window.frame.midY) + fx * sin(t) + fy * cos(t))
        setCrop(CGRect(x: 0, y: 0, width: 1, height: 1), width: min(2400, fw), center: middle)
    }

    func covers(_ p: NSPoint) -> Bool { view.covers(screenPoint: p) }

    func openOriginal() { NSWorkspace.shared.open(URL(fileURLWithPath: rec.path)) }

    // MARK: pinned to one screen (Doc, 03.12.2026), see PinRec

    var isPinned: Bool { rec.pin != nil }

    /// The screen a pinned print belongs on, while it is there and not mirrored; nil for an unpinned print.
    var pinScreen: NSScreen? { rec.pin.flatMap(PinScreens.screen(for:)) }

    /// What the print is tied to: nothing (it lives on the LG), the Mac's own display or another screen.
    var tie: PrintTie { rec.pin.map { $0.builtin ? .pinnedToMac : .pinnedElsewhere } ?? .loose }

    /// Whether the print may show with (`lg`) or without the LG: a loose one only on the LG, a pinned one only while
    /// its own screen is there - without the LG only one pinned to the Mac's own display (ShowRule, Doc 04.12.2026).
    func canShow(lg: Bool) -> Bool { ShowRule.canShow(tie, ownScreen: pinScreen != nil, lg: lg) }

    /// A pinned print's middle on the screen, from its pin; nil when it is not pinned or its screen is not there.
    private var pinnedCentre: NSPoint? {
        guard let p = rec.pin, let s = PinScreens.screen(for: p) else { return nil }
        return NSPoint(x: Double(s.frame.minX) + p.dx, y: Double(s.frame.minY) + p.dy)
    }

    /// Pins the print to the screen it lies on now, or lets it go; commit() records and saves. Let go, it is an
    /// ordinary print again, its place where it lies now. False when no screen could be found to pin it to.
    @discardableResult
    func setPinned(_ on: Bool) -> Bool {
        guard on else { rec.pin = nil; commit(); return true }
        let f = window.frame, off = slideOffset, c = NSPoint(x: f.midX - off.x, y: f.midY - off.y)
        guard let s = PinScreens.screen(at: c, box: outline), let p = PinScreens.pin(to: s, centre: c) else { return false }
        rec.pin = p
        stand = nil
        commit()
        return true
    }

    /// Moves the print back onto `frame` when part of it has gone over the edge.
    private func keepInside(_ frame: NSRect) {
        let d = PinScreens.fit(outline, in: frame)
        if d.x != 0 || d.y != 0 { move(by: d) }
    }

    /// Puts a pinned print at its place on its own screen (moved back inside, should that screen have become smaller;
    /// the record stays). While its screen is not there it stays where it is, hidden (AppDelegate.applyVisibility), and
    /// never goes onto another screen. `shift`: the LG's, nil without the LG (the last one stays).
    func placePinned(shift: NSPoint?) {
        if let shift = shift { self.shift = shift }
        stand = nil
        guard let s = pinScreen else { return }
        apply()
        keepInside(s.frame)
    }

    /// Writes the live window position back into the record and saves. On a stand-in place only a real move by
    /// hand counts as a new place; resizing or turning it there keeps its own place for when the monitor is back.
    /// A pinned print is first kept on its own screen and records its place relative to that screen.
    func commit() {
        owner?.refreshGroupFrame()
        let off = slideOffset         // a slideshow's other picture: the place recorded is that of the own picture
        if let p = rec.pin {
            if let s = PinScreens.screen(for: p) {
                keepInside(s.frame)
                let f = window.frame
                rec.pin?.dx = Double(f.midX - off.x - s.frame.minX)
                rec.pin?.dy = Double(f.midY - off.y - s.frame.minY)
                rec.centerX = Double(f.midX - off.x) - Double(shift.x)   // kept up to date too, for older builds and letting go
                rec.centerY = Double(f.midY - off.y) - Double(shift.y)
            }
            owner?.save()
            return
        }
        let f = window.frame
        if let s = stand, abs(Double(f.midX - s.x)) < 1, abs(Double(f.midY - s.y)) < 1 {
            owner?.save()                                     // size/angle changed, the place stays its own
            return
        }
        stand = nil
        rec.centerX = Double(f.midX - off.x) - Double(shift.x)   // recorded in the arrangement the places were made in
        rec.centerY = Double(f.midY - off.y) - Double(shift.y)
        owner?.save()
    }

    /// Puts the print at its own place on the LG (moved along by `shift`). A print whose place is not on the LG - laid
    /// on the laptop screen once - goes onto the LG for the moment (offset by `nudge` steps, so several do not hide each
    /// other), and the record is NOT changed. Returns true when it had to take a stand-in place.
    @discardableResult
    func place(home: NSScreen, shift: NSPoint, nudge: Int) -> Bool {
        self.shift = shift
        stand = nil
        apply()
        let f = window.frame
        guard !home.frame.contains(NSPoint(x: f.midX, y: f.midY)) else { return false }
        let vis = home.visibleFrame, step = 28.0 * Double(nudge)
        stand = NSPoint(x: Double(vis.midX) + step, y: Double(vis.midY) - step)
        apply()
        return true
    }

    func close() {
        slideshow?.end(now: true)
        window.orderOut(nil)
    }

    /// Shows or hides the print without touching its record: position, size and angle stay.
    func setVisible(_ on: Bool) {
        if on { window.orderFront(nil) } else { select(false); window.orderOut(nil) }
        slideshow?.update()          // a slideshow stands still while nobody can see it
    }

    // MARK: slideshow (Doc, 10.12.2026), see SlideShow

    var isCropping: Bool { view.cropping }

    /// The middle of the print's top edge on the screen, as it lies now.
    var topMiddle: NSPoint {
        let t = SlideGeometry.top(centre: (Double(window.frame.midX), Double(window.frame.midY)), height: photoHeight,
                                  angle: rec.angle)
        return NSPoint(x: t.x, y: t.y)
    }

    /// The print in the shape `aspect` (nil: its own picture's), hanging from `top`, the middle of its top edge on the
    /// screen; nothing is recorded - the recorded place stays that of the own picture (slideOffset).
    func hang(aspect: Double?, top: NSPoint) {
        slideAspect = aspect
        let c = SlideGeometry.centre(top: (Double(top.x), Double(top.y)), height: photoHeight, angle: rec.angle)
        let centre = NSPoint(x: c.x, y: c.y)
        if stand != nil { stand = centre }     // on a stand-in place it stays there, just as tall as the picture
        apply(at: centre)
    }

    /// The print becomes a slideshow with `s`, or an ordinary print again (nil); saved at once.
    func setSlideshow(_ s: SlideshowRec?) {
        if s != nil, slideshow?.isEnding == true { slideshow?.end(now: true) }   // still fading back: done at once
        rec.slideshow = s
        if s != nil {
            if slideshow == nil { slideshow = SlideShow(item: self) } else { slideshow?.sourceChanged() }
        } else {
            slideshow?.end(now: false)
        }
        owner?.save()
    }

    /// The slideshow has ended and has given the print back its own picture.
    func slideshowEnded() { slideshow = nil }

    /// A folder's bookmark that macOS renewed (SlideShow.folder); saved, nothing else changes.
    func refreshFolderBookmark(_ data: Data, path: String) {
        guard rec.slideshow?.folder != nil else { return }
        rec.slideshow?.bookmark = data
        rec.slideshow?.folder = path
        owner?.save()
    }

    /// Whether this print's picture goes into a slideshow of the desk's pictures (nil: decides by itself); saved.
    func setInSlides(_ on: Bool?) {
        rec.inSlides = on
        owner?.save()
    }

    // MARK: for the menu's commands and ⌘Z (AppDelegate)

    /// The print's outline on the screen: its turned box, without the window's padding.
    var outline: NSRect { window.frame.insetBy(dx: shadowPad, dy: shadowPad) }

    /// The photo's own height (its width is rec.width), whatever its angle.
    var photoHeight: Double { rec.width / aspect }

    /// Same angle, this height, the middle where it is (commit() saves).
    func setHeight(_ h: Double) { setTransform(width: h * aspect, angle: rec.angle) }

    /// Moved by `d` on the screen (commit() saves).
    func move(by d: NSPoint) {
        let o = window.frame.origin
        window.setFrameOrigin(NSPoint(x: o.x + d.x, y: o.y + d.y))
    }

    /// Back to an earlier size, angle and place (⌘Z); the caller saves.
    func restore(_ old: PhotoRec) {
        rec.centerX = old.centerX
        rec.centerY = old.centerY
        rec.width = old.width
        rec.angle = old.angle
        rec.crop = old.crop
        rec.pin = old.pin
        stand = nil
        apply()
    }
}

// MARK: - A print's slideshow (Doc, 10.12.2026), see slideshow.swift

/// One picture a slideshow can show: a print's picture (key: the print's id, with its cut) or a file of a folder
/// (key: its path).
struct SlideSource: Equatable {
    var key: String
    var path: String
    var crop: CGRect?
    var own: Bool                 // the slideshow print's own picture: shown by its own layer, cut and all
    var name: String { (path as NSString).lastPathComponent }
}

/// The share of a picture that recognised text covers (0: none, 1: all of it), measured on a small copy - a photo
/// against a screenshot of a chat, a note or a quote (SlidePick.textShareMax). nil: the picture could not be read.
func textShare(of path: String) -> Double? {
    let opts: [CFString: Any] = [kCGImageSourceCreateThumbnailFromImageAlways: true,
                                 kCGImageSourceCreateThumbnailWithTransform: true,
                                 kCGImageSourceThumbnailMaxPixelSize: 1024]
    guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil),
          let cg = CGImageSourceCreateThumbnailAtIndex(src, 0, opts as CFDictionary) else { return nil }
    let request = VNRecognizeTextRequest()
    request.recognitionLevel = .fast
    do { try VNImageRequestHandler(cgImage: cg).perform([request]) } catch { return nil }
    let area = (request.results ?? []).reduce(0.0) { $0 + Double($1.boundingBox.width * $1.boundingBox.height) }
    return min(1, area)
}

/// Drives one print's slideshow (Doc, 10.12.2026: "wechselnd die Bilder ... schön ineinander überblenden, langsam. Und
/// dann immer so einen leichten Ken-Burns-Effekt rein."). Every `slideInterval` seconds the next picture comes
/// (SlideTiming): a still copy of the old one is laid in a click-through window right above the print, the print takes
/// the new picture at once at its own size - width kept, hanging from the same top edge, in its own rounded frame - and
/// over `slideFade` seconds the new one fades in beneath while the copy fades out (SlideFade). Nothing grows or
/// stretches (Doc: "Blend einfach nur ein- und ausblenden, nicht die Größe von dem anderen Bild irgendwie vorher
/// verändern"). Each picture moves slowly inside its rounded frame the whole time it shows (KenBurns); the frame itself
/// stays still. Everything runs in Core Animation. While nobody can see the print - hidden (no LG, Doc away, "Fotos
/// zeigen" off) or covered by windows - everything stands still; while Doc has the print selected or crops it, the
/// picture stays, so nothing moves under his hands.
final class SlideShow: NSObject {
    private unowned let item: PhotoItem
    private var current: SlideSource
    private var shown: Set<String>               // this round's pictures (SlideOrder)
    private var count = 0                        // pictures shown: the Ken Burns move alternates and turns with it
    private var running = false                  // someone can see the print: it moves and changes
    private var started = false                  // the own picture's first Ken Burns move has begun
    private var timer: Timer?
    private var due: Date?                       // when the next picture comes, while running
    private var left: TimeInterval?              // while standing still: the time that was left
    private var ticket = 0                       // a picture on its way (folder listing, decoding) is dropped when it changes
    private var fades = 0                        // crossfades so far: a late callback of an old one does nothing
    private var folderURL: URL?
    private var folderResolved = false
    private var folderAccess = false             // a security-scoped folder being read
    private(set) var isEnding = false

    private struct Crossfade {
        let id: Int
        let top: NSPoint                         // the middle of the top edge, which stays
        let to: SlideSource
        let image: CGImage?                      // nil: the own picture
        let aspect: Double
        let fade: Double
        var swapped: Bool                        // the print shows the new picture (beneath the fading copy)
        let done: (() -> Void)?                  // instead of the next picture (the slideshow ends)
    }
    private var crossfade: Crossfade?

    /// How long the still copy lies on top before the print changes beneath it: a few frames, so the window server
    /// shows the copy first and no frame shows neither picture.
    private static let coverTime = 0.08

    /// The click-through window above the print that holds the old picture's still copy while it fades out.
    private lazy var overlay: NSPanel = {
        let p = NSPanel(contentRect: NSRect(x: 0, y: 0, width: 10, height: 10), styleMask: [.borderless, .nonactivatingPanel],
                        backing: .buffered, defer: false)
        p.isOpaque = false
        p.backgroundColor = .clear
        p.hasShadow = false
        p.ignoresMouseEvents = true              // a click goes through to the print beneath
        p.hidesOnDeactivate = false
        p.animationBehavior = .none              // no zoom when it comes and goes: the copy must lie exactly on the print
        p.level = item.window.level
        p.collectionBehavior = item.window.collectionBehavior
        let v = NSView(frame: .zero)
        v.layer = CALayer()
        v.wantsLayer = true
        p.contentView = v
        return p
    }()

    private var interval: Double { SlideTiming.interval(UserDefaults.standard.double(forKey: "slideInterval")) }
    private var fade: Double { SlideTiming.fade(UserDefaults.standard.double(forKey: "slideFade")) }

    init(item: PhotoItem) {
        self.item = item
        current = SlideSource(key: item.rec.id, path: item.rec.path, crop: nil, own: true)
        shown = [item.rec.id]
        super.init()
        NotificationCenter.default.addObserver(self, selector: #selector(occlusionChanged),
                                               name: NSWindow.didChangeOcclusionStateNotification, object: item.window)
        item.hang(aspect: nil, top: item.topMiddle)      // its top edge on a whole pixel, as for every picture to come
        item.owner?.measurePictures()
        update()
    }

    @objc private func occlusionChanged() { update() }

    /// Runs while someone can see the print (shown and not quite covered), stands still otherwise.
    func update() {
        let visible = item.window.isVisible && item.window.occlusionState.contains(.visible)
        guard visible != running, !isEnding || !visible else { return }
        running = visible
        if visible {
            item.view.thawSlides()
            if !started {
                started = true
                item.view.kenBurns(item.view.ownBox, KenBurns.move(0, width: item.rec.width, height: item.photoHeight),
                                   duration: interval + fade)
            }
            schedule(after: left ?? interval)
            left = nil
        } else {
            settle()
            left = due.map { max(1, $0.timeIntervalSinceNow) } ?? interval
            timer?.invalidate()
            timer = nil
            due = nil
            item.view.freezeSlides()
        }
    }

    private func schedule(after t: TimeInterval) {
        timer?.invalidate()
        due = Date().addingTimeInterval(t)
        timer = Timer.scheduledTimer(withTimeInterval: t, repeats: false) { [weak self] _ in self?.advance(force: false) }
    }

    /// The next picture. Held while Doc has the print selected or crops it, unless `force` ("Nächstes Bild").
    func advance(force: Bool) {
        guard running, !isEnding, crossfade == nil else { return }
        if !force && (item.isSelected || item.isCropping) { schedule(after: 1); return }
        timer?.invalidate()
        timer = nil
        due = nil
        ticket += 1
        let mine = ticket
        pool { [weak self] pool in
            guard let self = self, mine == self.ticket, self.running else { return }
            let byName = self.item.rec.slideshow?.byName == true
            let sorted = pool.sorted { $0.name.localizedStandardCompare($1.name) == .orderedAscending }
            guard let n = SlideOrder.next(sorted.map(\.key), current: self.current.key, shown: self.shown,
                                          shuffle: !byName, random: { Int.random(in: 0..<$0) }) else {
                self.schedule(after: self.interval)
                return
            }
            self.shown = n.shown
            guard n.key != self.current.key, let next = sorted.first(where: { $0.key == n.key }) else {
                self.schedule(after: self.interval)          // nothing else to show
                return
            }
            self.show(next, ticket: mine)
        }
    }

    /// The pictures to choose from: a chosen folder's (listed anew each time, so new ones come along), else - and when
    /// the folder cannot be read or is empty - the photos among the desk's prints (AppDelegate.deskSlides).
    private func pool(_ done: @escaping ([SlideSource]) -> Void) {
        let desk = item.owner?.deskSlides(for: item) ?? []
        guard let folder = folder() else { done(desk); return }
        DispatchQueue.global(qos: .utility).async {
            let files = SlideShow.pictures(in: folder)
            DispatchQueue.main.async { done(files.isEmpty ? desk : files) }
        }
    }

    /// Decodes the picture away from the main thread, just large enough for the print on its screen, then fades it in.
    private func show(_ s: SlideSource, ticket mine: Int) {
        if s.own { transition(to: s, image: nil, aspect: item.ownAspect, done: nil); return }
        let pixels = item.rec.width * Double(item.window.backingScaleFactor) * KenBurns.zoom
        DispatchQueue.global(qos: .userInitiated).async {
            let image = SlideShow.decode(s.path, crop: s.crop, pixelsAcross: pixels)
            DispatchQueue.main.async { [weak self] in
                guard let self = self, mine == self.ticket, self.running, !self.isEnding else { return }
                guard let image = image, image.height > 0 else { self.schedule(after: 1); return }   // unreadable: the next one
                self.transition(to: s, image: image, aspect: Double(image.width) / Double(image.height), done: nil)
            }
        }
    }

    /// The crossfade to `s`, first step: the old picture as it is now, still, in the overlay right above the print.
    private func transition(to s: SlideSource, image: CGImage?, aspect: Double, done: (() -> Void)?) {
        settle()
        fades += 1
        let id = fades
        let panel = overlay
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        panel.contentView?.layer?.sublayers?.forEach { $0.removeFromSuperlayer() }
        panel.setFrame(item.window.frame, display: false)
        panel.contentView?.layer?.addSublayer(item.view.stillCopy())
        CATransaction.commit()
        panel.order(.above, relativeTo: item.window.windowNumber)
        CATransaction.flush()
        crossfade = Crossfade(id: id, top: item.topMiddle, to: s, image: image, aspect: aspect, fade: fade,
                              swapped: false, done: done)
        DispatchQueue.main.asyncAfter(deadline: .now() + SlideShow.coverTime) { [weak self] in
            guard let self = self, self.crossfade?.id == id else { return }
            self.changeOver(animated: true)
        }
    }

    /// Second step: the print takes the new picture at its own size beneath the copy and fades it in, the copy fades
    /// out; both in their own rounded frames, neither changes its size.
    private func changeOver(animated: Bool) {
        guard var c = crossfade, !c.swapped else { return }
        c.swapped = true
        crossfade = c
        let view = item.view
        let layer = view.showSlide(c.image, aspect: c.aspect)
        item.hang(aspect: c.to.own ? nil : c.aspect, top: c.top)
        current = c.to
        count += 1
        view.kenBurns(layer, KenBurns.move(count, width: item.rec.width, height: item.photoHeight),
                      duration: c.fade + interval + c.fade)
        item.owner?.refreshGroupFrame()
        guard animated else { view.settleSlides(); return }
        view.fadeIn(layer, over: c.fade)
        if let copy = overlay.contentView?.layer?.sublayers?.first {
            let o = SlideFade.outgoing
            let a = CABasicAnimation(keyPath: "opacity")
            a.fromValue = 1
            a.toValue = 0
            a.duration = c.fade
            a.timingFunction = CAMediaTimingFunction(controlPoints: Float(o.0), Float(o.1), Float(o.2), Float(o.3))
            CATransaction.begin()
            CATransaction.setDisableActions(true)
            copy.opacity = 0
            copy.add(a, forKey: "fade")
            CATransaction.commit()
        }
        let id = c.id
        DispatchQueue.main.asyncAfter(deadline: .now() + c.fade) { [weak self] in
            guard let self = self, self.crossfade?.id == id else { return }
            self.finish()
        }
    }

    /// The crossfade is over (or cut short): the new picture alone at full strength, the overlay gone; then the next
    /// picture is due.
    private func finish() {
        guard let c = crossfade else { return }
        if !c.swapped { changeOver(animated: false) }
        crossfade = nil
        item.view.settleSlides()
        hideOverlay()
        if let done = c.done { done() } else if running { schedule(after: interval) }
    }

    private func hideOverlay() {
        overlay.orderOut(nil)
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        overlay.contentView?.layer?.sublayers?.forEach { $0.removeFromSuperlayer() }
        CATransaction.commit()
    }

    /// A running crossfade ends at once (before a drag, when the print hides).
    func settle() { if crossfade != nil { finish() } }

    /// The own picture at once and still - cropping works on it (AppDelegate.startCrop); the slideshow goes on later.
    func showOwnNow() {
        settle()
        if !current.own {
            let top = item.topMiddle
            item.view.showSlide(nil, aspect: item.ownAspect)
            item.view.settleSlides()
            item.hang(aspect: nil, top: top)
            current = SlideSource(key: item.rec.id, path: item.rec.path, crop: nil, own: true)
        }
        item.view.stillKenBurns(item.view.ownBox)
    }

    /// The source or the order changed (PhotoItem.setSlideshow): a new round, the folder looked up anew.
    func sourceChanged() {
        if folderAccess { folderURL?.stopAccessingSecurityScopedResource() }
        folderURL = nil
        folderResolved = false
        folderAccess = false
        shown = [current.key]
        ticket += 1                                   // a picture on its way from the old source is dropped
        if running, crossfade == nil { schedule(after: 2) }   // the new source shows soon
    }

    /// The slideshow ends: the own picture comes back - with a crossfade while someone sees the print, else at once.
    func end(now: Bool) {
        guard !isEnding else { if now { settle() }; return }
        ticket += 1
        settle()
        timer?.invalidate()
        timer = nil
        due = nil
        isEnding = true
        let own = SlideSource(key: item.rec.id, path: item.rec.path, crop: nil, own: true)
        if !now, running, !current.own {
            transition(to: own, image: nil, aspect: item.ownAspect) { [weak self] in self?.teardown() }
        } else {
            teardown()
        }
    }

    private func teardown() {
        crossfade = nil
        timer?.invalidate()
        timer = nil
        hideOverlay()
        NotificationCenter.default.removeObserver(self)
        let top = item.topMiddle
        item.view.endSlides()
        item.hang(aspect: nil, top: top)
        if folderAccess { folderURL?.stopAccessingSecurityScopedResource() }
        folderAccess = false
        item.slideshowEnded()
    }

    // MARK: pictures

    /// The chosen folder, opened once per source (its bookmark first, so it can be read after a restart). nil: the
    /// slideshow shows the desk's pictures.
    private func folder() -> URL? {
        guard let s = item.rec.slideshow, let path = s.folder else { return nil }
        if folderResolved { return folderURL }
        folderResolved = true
        var url = URL(fileURLWithPath: path, isDirectory: true)
        if let data = s.bookmark {
            var stale = false
            if let u = try? URL(resolvingBookmarkData: data, options: [.withSecurityScope, .withoutUI], relativeTo: nil,
                                bookmarkDataIsStale: &stale) {
                url = u
                folderAccess = u.startAccessingSecurityScopedResource()
            } else if let u = try? URL(resolvingBookmarkData: data, options: [.withoutUI], relativeTo: nil,
                                       bookmarkDataIsStale: &stale) {
                url = u
            }
            if stale, let fresh = SlideShow.bookmark(url) { item.refreshFolderBookmark(fresh, path: url.path) }
        }
        folderURL = url
        return url
    }

    /// A bookmark of the folder Doc chose: security-scoped if macOS gives one, else a plain one.
    static func bookmark(_ url: URL) -> Data? {
        (try? url.bookmarkData(options: [.withSecurityScope], includingResourceValuesForKeys: nil, relativeTo: nil))
            ?? (try? url.bookmarkData(options: [], includingResourceValuesForKeys: nil, relativeTo: nil))
    }

    /// The picture files directly in `url` (jpg, jpeg, png, heic; SlidePick.isPicture).
    static func pictures(in url: URL) -> [SlideSource] {
        let names = (try? FileManager.default.contentsOfDirectory(atPath: url.path)) ?? []
        return names.filter(SlidePick.isPicture).map { n in
            let p = url.appendingPathComponent(n).path
            return SlideSource(key: p, path: p, crop: nil, own: false)
        }
    }

    /// The picture at `path`, turned upright, cut to `crop` (fractions, y from the bottom as CropRect), decoded only as
    /// large as `pixelsAcross` pixels across the cut need - not the camera's full 4032 pixels.
    static func decode(_ path: String, crop: CGRect?, pixelsAcross: Double) -> CGImage? {
        guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil),
              let props = CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [CFString: Any],
              var pw = (props[kCGImagePropertyPixelWidth] as? NSNumber)?.doubleValue,
              var ph = (props[kCGImagePropertyPixelHeight] as? NSNumber)?.doubleValue, pw > 0, ph > 0 else { return nil }
        if let o = (props[kCGImagePropertyOrientation] as? NSNumber)?.intValue, o >= 5 { swap(&pw, &ph) }   // turned
        let cut = crop ?? CGRect(x: 0, y: 0, width: 1, height: 1)
        let wholeW = pixelsAcross / Double(max(cut.width, 0.05))          // the whole picture's width the cut needs
        let longest = min(max(pw, ph), wholeW * max(pw, ph) / pw)
        let opts: [CFString: Any] = [kCGImageSourceCreateThumbnailFromImageAlways: true,
                                     kCGImageSourceCreateThumbnailWithTransform: true,
                                     kCGImageSourceShouldCacheImmediately: true,
                                     kCGImageSourceThumbnailMaxPixelSize: max(64, Int(longest.rounded(.up)))]
        guard let img = CGImageSourceCreateThumbnailAtIndex(src, 0, opts as CFDictionary) else { return nil }
        guard crop != nil else { return img }
        let w = Double(img.width), h = Double(img.height)
        let r = CGRect(x: Double(cut.minX) * w, y: (1 - Double(cut.maxY)) * h,            // CGImage counts y from the top
                       width: Double(cut.width) * w, height: Double(cut.height) * h).integral
        return img.cropping(to: r) ?? img
    }
}

// MARK: - App

final class AppDelegate: NSObject, NSApplicationDelegate {
    private var bar: DocBarClient!
    private let store = Store()
    private var items: [PhotoItem] = []

    private var startsAtLogin: Bool { SMAppService.mainApp.status == .enabled }

    /// "Fotos zeigen": off hides every print at once (13.11.2026, Doc: things on the desk
    /// others should not see) without putting anything away; photos.json stays as it is.
    /// Remembered in the user defaults, so a hidden desk stays hidden after a restart or login.
    private static let shownKey = "photosShown"
    private var shown: Bool {
        get { UserDefaults.standard.object(forKey: AppDelegate.shownKey) as? Bool ?? true }
        set { UserDefaults.standard.set(newValue, forKey: AppDelegate.shownKey) }
    }

    /// Doc sits at the Mac, confirmed by DocHere's camera ("doc"). The photos show only then (13.11.2026, Doc: "Wenn ich
    /// hier nicht da bin, sollen die verschwinden" - "natürlich sollen sie nur auftauchen, wenn ich hier sitze"). Off at
    /// start, on lock, screen saver and sleep, and for every other answer (away, other, unknown, no answer): rather
    /// hidden once too often than shown once too many. "Fotos zeigen" stays the master switch; off, no camera at all.
    private var present = false
    private var misses = 0                       // answers in a row that were not "doc" and near
    private var missSince: Date?                 // the first of them
    /// Seconds of "not doc or not near" before the photos go, 0 = at once (Doc, 20.11.2026: 10 s was "sehr
    /// irritierend", he wants to see it react). DocHere steadies its answers itself. Read on every answer:
    ///     defaults write de.docalvers.deskphoto hideDelay -float 2
    private var hideDelay: Double { max(0, UserDefaults.standard.double(forKey: "hideDelay")) }
    private var lastAnswer = Date.distantPast    // DocHere's heartbeat: no answer for 15 s counts as not Doc

    /// The print shows now: "Fotos zeigen" on, Doc at the Mac, and a screen it may show on (ShowRule): a loose print
    /// only with the LG, a pinned one on its own screen - without the LG only one pinned to the Mac's own display.
    /// While a print is a slideshow, it alone shows (Doc, 10.12.2026: "Wenn wir in dem Modus sind, dass die Bilder
    /// geloopt werden, sollen natürlich die anderen nicht sichtbar sein, sondern nur das in der Mitte."): every other
    /// print only hides - its place, size and cut stay in photos.json - and comes back when the slideshow ends.
    private func showsInMode(_ item: PhotoItem) -> Bool {
        ShowRule.showsInMode(isSlideshow: item.rec.slideshow != nil, anySlideshow: items.contains { $0.rec.slideshow != nil })
    }

    private func shows(_ item: PhotoItem) -> Bool {
        shown && present && item.canShow(lg: home != nil) && showsInMode(item)
    }

    /// Something can show somewhere: the LG is there, or a print pinned to the Mac's own display has its screen
    /// (04.12.2026). Only then is DocHere's camera asked for; without either, as before, no camera at all. A print
    /// resting for a slideshow does not count (without the LG the camera stays off then).
    private var deskThere: Bool {
        ShowRule.anyCanShow(lg: home != nil, prints: items.filter(showsInMode).map { (tie: $0.tie, ownScreen: $0.pinScreen != nil) })
    }

    /// The one screen the photos live on (15.11.2026, Doc: "dass die nur gezeigt werden, wenn der LG dran ist, nicht auf
    /// dem Mac selbst"): his LG UltraWide, recognised by maker and model as the monitor reports them (EDID vendor 0x1e6d,
    /// model 0x77e9), never by its place or its port - he plugs it into either. Without it - on the road, in a classroom
    /// with a beamer or the Promethean board, the MacBook alone - no photo shows anywhere, and DocHere's camera is not
    /// asked for - except the prints pinned to the Mac's own display (04.12.2026, ShowRule).
    /// Another monitor: `defaults write de.docalvers.deskphoto homeDisplay <vendor hex>:<model hex>`.
    private var home: NSScreen?
    private static func findHome() -> NSScreen? {
        let parts = (UserDefaults.standard.string(forKey: "homeDisplay") ?? "1e6d:77e9").split(separator: ":")
        guard parts.count == 2, let vendor = UInt32(parts[0], radix: 16), let model = UInt32(parts[1], radix: 16) else { return nil }
        return NSScreen.screens.first { s in
            guard let n = s.deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber else { return false }
            let id = CGDirectDisplayID(n.uint32Value)
            return CGDisplayIsBuiltin(id) == 0 && CGDisplayVendorNumber(id) == vendor && CGDisplayModelNumber(id) == model
        }
    }
    /// Where the LG's corner lay when the places were recorded; remembered the first time it is seen. See PhotoItem.shift.
    private var homeOrigin: NSPoint {
        get {
            let d = UserDefaults.standard
            if d.object(forKey: "homeOriginX") == nil, let h = home {
                d.set(Double(h.frame.minX), forKey: "homeOriginX")
                d.set(Double(h.frame.minY), forKey: "homeOriginY")
            }
            return NSPoint(x: d.double(forKey: "homeOriginX"), y: d.double(forKey: "homeOriginY"))
        }
    }

    func applicationDidFinishLaunching(_ note: Notification) {
        bar = DocBarClient(id: "de.docalvers.deskphoto", name: "DocPhoto",
                           symbol: "photo.on.rectangle.angled") { [weak self] item in
            self?.handle(item)
        }

        home = AppDelegate.findHome()
        for rec in store.recs {
            if let item = PhotoItem(rec: rec, owner: self, visible: false) { items.append(item) }
        }
        measurePictures()   // which prints are photos, for a slideshow of the desk's pictures
        save()   // drops records whose file has gone
        placeAll()   // every print to its place on the LG, a pinned one on its own screen; the rest hidden without the LG
        publishMenu()

        // A click anywhere but on a print clears the selection: the global monitor sees clicks that go to other apps
        // (the wallpaper, any window), the local one those to our own windows. A click on a print is the print's own
        // business (PhotoView.mouseDown: select it, add it with shift, move the selection).
        NSEvent.addGlobalMonitorForEvents(matching: [.leftMouseDown, .rightMouseDown]) { [weak self] _ in
            self?.clearSelection()
        }
        NSEvent.addLocalMonitorForEvents(matching: [.leftMouseDown, .rightMouseDown]) { [weak self] e in
            if let self = self, !self.items.contains(where: { $0.window === e.window }), e.window !== self.groupFrame.window {
                self.clearSelection()
            }
            if let self = self, let c = self.cropItem, e.window !== c.window { self.endCrop() }   // a click on another print
            return e
        }

        NotificationCenter.default.addObserver(self, selector: #selector(screensChanged),
                                               name: NSApplication.didChangeScreenParametersNotification, object: nil)
        watchPresence()
    }

    // MARK: Doc at the Mac? (DocHere)

    /// DocHere keeps its camera on for us while we ask for it (one steady green light, one look per second on mains,
    /// every 5 s on battery) and sends each answer. One "doc" that is also near shows the photos; two other answers in a
    /// row hide them, so a single unclear frame does not make them flicker. Since 20.11.2026 DocHere's answers are steady
    /// themselves (sticky Doc, near with hysteresis), so any other answer hides them at once - or after `hideDelay`
    /// seconds if set; an empty chair ("away") always at once. One "doc" that is near shows them again at once. "near" is DocHere's own steadied closeness
    /// (20.11.2026, Doc: "nur, wenn ich gefühlt wirklich davor sitze" - a metre away still showed them); a DocHere
    /// without it sends no "near", which counts as near. Lock, screen saver and sleep hide them at once; DocHere
    /// stops its camera there by itself. Doc, 13.11.2026: "Aber eben durchgehend laufen lassen. Was blöde wäre, wenn
    /// das immer grün blinkt."
    private func watchPresence() {
        let dnc = DistributedNotificationCenter.default()
        dnc.addObserver(forName: Notification.Name("de.docalvers.dochere.who"), object: nil, queue: .main) { [weak self] n in
            let info = n.userInfo
            self?.answered((info?["answer"] as? String) ?? "", near: (info?["near"] as? String).map { $0 == "1" } ?? true)
        }
        for name in ["com.apple.screenIsLocked", "com.apple.screensaver.didstart"] {
            dnc.addObserver(forName: Notification.Name(name), object: nil, queue: .main) { [weak self] _ in self?.absent() }
        }
        for name in ["com.apple.screenIsUnlocked", "com.apple.screensaver.didstop"] {
            dnc.addObserver(forName: Notification.Name(name), object: nil, queue: .main) { [weak self] _ in self?.request() }
        }
        let ws = NSWorkspace.shared.notificationCenter
        for name in [NSWorkspace.screensDidSleepNotification, NSWorkspace.willSleepNotification,
                     NSWorkspace.sessionDidResignActiveNotification] {
            ws.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in self?.absent() }
        }
        for name in [NSWorkspace.screensDidWakeNotification, NSWorkspace.didWakeNotification,
                     NSWorkspace.sessionDidBecomeActiveNotification] {
            ws.addObserver(forName: name, object: nil, queue: .main) { [weak self] _ in self?.request() }
        }
        Timer.scheduledTimer(withTimeInterval: 5, repeats: true) { [weak self] _ in self?.heartbeat() }
        request()
    }

    /// Asks DocHere to keep watching (renewed every 5 s; DocHere stops 30 s after the last request) - or to stop.
    private func request() {
        DistributedNotificationCenter.default().postNotificationName(
            Notification.Name("de.docalvers.dochere.watch"), object: "de.docalvers.deskphoto",
            userInfo: ["on": shown && deskThere ? "1" : "0"], deliverImmediately: true)
    }

    private func heartbeat() {
        if shown && deskThere { request() }
        else if present { absent(); request() }     // nothing can show any more (the last pin let go): camera off
        if present && Date().timeIntervalSince(lastAnswer) > 15 { absent() }   // DocHere silent: hide
    }

    private func answered(_ answer: String, near: Bool) {
        lastAnswer = Date()
        guard shown, deskThere else { return }          // nothing can show anywhere, whatever the camera says
        let here = answer == "doc" && near
        if here { misses = 0; missSince = nil } else { misses += 1; if missSince == nil { missSince = Date() } }
        let gone = answer == "away" || (missSince.map { Date().timeIntervalSince($0) >= hideDelay } ?? false)
        let now = here ? true : (gone ? false : present)
        if now != present { present = now; applyVisibility() }
    }

    private func absent() {
        misses = 2
        guard present else { return }
        present = false
        applyVisibility()
    }

    private func applyVisibility() {
        if let c = cropItem, !shows(c) { endCrop() }
        items.forEach { $0.setVisible(shows($0)) }      // a pinned print only on its own screen
        refreshGroupFrame()
        publishMenu()
    }

    // MARK: menu

    private func publishMenu() {
        var items: [DocBarItem] = []
        if !self.items.isEmpty || !shown { items.append(DocBarItem("show", "Fotos zeigen", state: shown)) }
        items.append(DocBarItem("add", "Foto ablegen …"))
        if !self.items.isEmpty { items.append(DocBarItem("clear", "Alle Fotos wegräumen")) }
        items.append(DocBarItem("login", "Beim Anmelden starten", state: startsAtLogin))

        let n = self.items.count
        let fotos = n == 1 ? "1 Foto" : "\(n) Fotos"
        let mac = home == nil ? self.items.filter { $0.canShow(lg: false) && showsInMode($0) }.count : 0   // pinned to the MacBook, LG gone
        let resting = self.items.filter { !showsInMode($0) }.count       // hidden while a slideshow runs
        let status = n == 0 ? "kein Foto abgelegt"
                   : !shown ? "\(fotos) ausgeblendet"
                   : home == nil && mac == 0 ? "\(fotos) – nur am LG-Monitor"
                   : !present ? "\(fotos) – nur sichtbar, wenn du da bist"
                   : home == nil ? "\(mac) angepinnt am MacBook, \(n - mac) nur am LG"
                   : resting > 0 ? "Diashow – \(resting) weitere Fotos ruhen"
                   : "\(fotos) auf dem Schreibtisch"
        bar.publish(status: status, items: items)
    }

    private func handle(_ item: String) {
        switch item {
        case "show": toggleShown()
        case "add": addPhoto()
        case "clear": removeAll()
        case "login": toggleLogin()
        case "quit": quit()
        default: break
        }
    }

    @objc private func addPhoto() {
        let panel = NSOpenPanel()
        panel.allowsMultipleSelection = true
        panel.canChooseDirectories = false
        panel.allowedContentTypes = [.image]
        panel.prompt = "Ablegen"
        NSApp.activate(ignoringOtherApps: true)
        guard panel.runModal() == .OK else { return }

        for url in panel.urls {
            let id = UUID().uuidString
            let path = ownCopy(of: url, id: id).path
            let width = 340.0
            let size = NSImage(contentsOfFile: path)?.size ?? NSSize(width: 4, height: 3)
            let height = size.width > 0 ? width * Double(size.height / size.width) : width * 0.75
            let spot = newSpot(width: width, height: height)
            let rec = PhotoRec(id: id, path: path,
                               centerX: Double(spot.x), centerY: Double(spot.y),
                               width: width,
                               angle: 0)     // straight, like the widgets beside it
            // A photo added while the desk is hidden stays hidden too: hiding is for privacy.
            if let item = PhotoItem(rec: rec, owner: self, visible: false) {
                items.append(item)
                // Pinned from the start, to the screen it lands on (Doc, 06.12.2026: "ein Bild auf Desktop abgelegt mit
                // Docfoto ... ungepinnt, weil nicht auf dem Mac-Bildschirm sichtbar. Kann man das bitte per Default
                // pinnen?"). No screen found: it stays loose as before. Right click "Anpinnen" lets it go again.
                item.setPinned(true)
                if shows(item) { item.setVisible(true) }
            }
        }
        save()
        measurePictures()    // a new photo joins a slideshow of the desk's pictures
        publishMenu()
    }

    /// Where a new photo goes: right beside the photo added last, top edges aligned, so
    /// it lands where Doc keeps his photos and can see them. The middle of the screen is
    /// nearly always covered by windows, and a desktop photo lies below every window
    /// (10.11.2026: a screenshot landed in the middle of the LG, behind his windows —
    /// "kommt aber nicht aufs Desktop"). No room on the right: below it; no room there
    /// either: slightly offset on top of it. Without any photo yet: the middle of the
    /// screen under the mouse. Several pictures from one dialog line up one after another.
    private func newSpot(width w: Double, height h: Double) -> NSPoint {
        let gap = 24.0
        // Beside a print that shows on a connected screen now (Doc, 06.12.2026: the new print landed beside a loose one
        // at LG coordinates, off the Mac's screen): with the LG one on the LG (loose or pinned there), without it one
        // pinned to the Mac's own display - never beside a print pinned to another screen.
        let lgOn = home != nil
        let homeID = home.flatMap(PinScreens.displayID)      // compared by display id, not by NSScreen instance
        let anchor = items.last { lgOn ? (!$0.isPinned || ($0.pinScreen.flatMap(PinScreens.displayID).map { $0 == homeID } ?? false))
                                       : ($0.pinScreen != nil && $0.canShow(lg: false)) }
        if let last = anchor {
            // The window is the photo plus shadowPad on every side.
            let f = last.window.frame.insetBy(dx: shadowPad, dy: shadowPad)
            let vis = (NSScreen.screens.first { $0.frame.contains(NSPoint(x: f.midX, y: f.midY)) }
                       ?? NSScreen.main)?.visibleFrame ?? f
            let right = NSPoint(x: Double(f.maxX) + gap + w / 2, y: Double(f.maxY) - h / 2)
            if right.x + w / 2 <= Double(vis.maxX) && right.y - h / 2 >= Double(vis.minY) { return right }
            let below = NSPoint(x: Double(f.minX) + w / 2, y: Double(f.minY) - gap - h / 2)
            if below.y - h / 2 >= Double(vis.minY) && below.x + w / 2 <= Double(vis.maxX) { return below }
            return NSPoint(x: f.midX + 34, y: f.midY - 28)
        }
        let mouse = NSEvent.mouseLocation
        let builtin = NSScreen.screens.first { PinScreens.displayID($0).map { CGDisplayIsBuiltin($0) != 0 } ?? false }
        let vis = (home ?? (lgOn ? nil : builtin) ?? NSScreen.screens.first { NSMouseInRect(mouse, $0.frame, false) }
                   ?? NSScreen.main)?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
        return NSPoint(x: vis.midX, y: vis.midY)
    }

    @objc private func removeAll() {
        endCrop()
        let paths = items.map { $0.rec.path }
        items.forEach { $0.close() }
        items.removeAll()
        save()
        paths.forEach(trashOwnCopy)
        publishMenu()
    }

    @objc private func toggleShown() {
        shown.toggle()
        present = false             // on: they show after DocHere's first "doc"; off: DocHere's camera goes off
        request()
        applyVisibility()
    }

    @objc private func toggleLogin() {
        do {
            if startsAtLogin { try SMAppService.mainApp.unregister() }
            else { try SMAppService.mainApp.register() }
        } catch {
            let a = NSAlert()
            a.messageText = "DocPhoto"
            a.informativeText = "Der Anmeldeeintrag ließ sich nicht ändern: \(error.localizedDescription)"
            a.runModal()
        }
        publishMenu()
    }

    @objc private func quit() { NSApp.terminate(nil) }

    func applicationWillTerminate(_ note: Notification) {
        bar.withdraw()
        DistributedNotificationCenter.default().postNotificationName(      // DocHere's camera off
            Notification.Name("de.docalvers.dochere.watch"), object: "de.docalvers.deskphoto",
            userInfo: ["on": "0"], deliverImmediately: true)
    }

    // MARK: the right-click menu (Doc, 21.11.2026): it acts on every selected print

    private var menuTargets: [PhotoItem] = []    // the prints the open menu acts on
    private weak var menuClicked: PhotoItem?     // the one that was right-clicked

    /// The menu for a right click on `item`: when it is selected, for the whole selection; when not, it alone becomes
    /// the selection. "Größer"/"Kleiner" are gone (the corners do that); "Ausrichten" lines up two or more prints, as in
    /// Keynote and PowerPoint. Every command can be taken back (⌘Z or "Rückgängig").
    func showMenu(for item: PhotoItem, at event: NSEvent) {
        if !item.isSelected { selectOnly(item) }
        let targets = selectedItems().isEmpty ? [item] : selectedItems()
        menuTargets = targets
        menuClicked = item
        let n = targets.count, several = n >= 2
        func entry(_ title: String, _ action: Selector, tag: Int = 0, enabled: Bool = true) -> NSMenuItem {
            let it = NSMenuItem(title: title, action: action, keyEquivalent: "")
            it.target = self
            it.tag = tag
            it.isEnabled = enabled
            return it
        }
        let menu = NSMenu()
        menu.autoenablesItems = false
        let undoItem = entry("Rückgängig", #selector(menuUndo(_:)), enabled: !undoStack.isEmpty)
        undoItem.keyEquivalent = "z"
        undoItem.keyEquivalentModifierMask = .command
        menu.addItem(undoItem)
        menu.addItem(.separator())
        menu.addItem(entry(several ? "Gerade ausrichten (\(n) Fotos)" : "Gerade ausrichten", #selector(menuStraighten(_:))))
        if !several {
            // cropping, one print at a time (Doc, 22.11.2026)
            menu.addItem(entry(cropItem === item ? "Zuschneiden beenden" : "Zuschneiden", #selector(menuCrop(_:))))
            if item.isCropped { menu.addItem(entry("Zuschnitt zurücksetzen", #selector(menuResetCrop(_:)))) }
        }
        if several {
            let w = item.rec.width, h = item.photoHeight
            let avgW = targets.map { $0.rec.width }.reduce(0, +) / Double(n)
            let avgH = targets.map { $0.photoHeight }.reduce(0, +) / Double(n)
            let align = NSMenu()
            align.autoenablesItems = false
            align.addItem(entry(String(format: "Gleiche Breite wie dieses Foto (%.0f pt)", w), #selector(menuSameWidth(_:)), tag: 0))
            align.addItem(entry(String(format: "Gleiche Breite – Durchschnitt (%.0f pt)", avgW), #selector(menuSameWidth(_:)), tag: 1))
            align.addItem(entry(String(format: "Gleiche Höhe wie dieses Foto (%.0f pt)", h), #selector(menuSameHeight(_:)), tag: 0))
            align.addItem(entry(String(format: "Gleiche Höhe – Durchschnitt (%.0f pt)", avgH), #selector(menuSameHeight(_:)), tag: 1))
            align.addItem(.separator())
            align.addItem(entry("Oben bündig", #selector(menuAlign(_:)), tag: 0))
            align.addItem(entry("Unten bündig", #selector(menuAlign(_:)), tag: 1))
            align.addItem(entry("Links bündig", #selector(menuAlign(_:)), tag: 2))
            align.addItem(entry("Rechts bündig", #selector(menuAlign(_:)), tag: 3))
            align.addItem(.separator())
            align.addItem(entry("Horizontal gleich verteilen", #selector(menuDistribute(_:)), tag: 0, enabled: n >= 3))
            align.addItem(entry("Vertikal gleich verteilen", #selector(menuDistribute(_:)), tag: 1, enabled: n >= 3))
            let alignItem = NSMenuItem(title: "Ausrichten", action: nil, keyEquivalent: "")
            alignItem.submenu = align
            menu.addItem(alignItem)
        }
        // pinned to the screen it lies on (Doc, 03.12.2026); ticked when every target is pinned, a dash when some are
        let pinned = targets.filter { $0.isPinned }
        let pinItem = entry(several ? "Anpinnen (\(n) Fotos)" : "Anpinnen", #selector(menuPin(_:)))
        pinItem.state = pinned.count == n ? .on : pinned.isEmpty ? .off : .mixed
        if let p = item.rec.pin { pinItem.toolTip = "Angepinnt an: \(p.name)" }
        menu.addItem(pinItem)
        // the slideshow (Doc, 10.12.2026), one print at a time; its settings while it is one
        if !several {
            let slides = entry("Diashow", #selector(menuSlideshow(_:)))
            slides.state = item.rec.slideshow != nil ? .on : .off
            menu.addItem(slides)
            if let s = item.rec.slideshow {
                let sub = NSMenu()
                sub.autoenablesItems = false
                let desk = entry("Fotos auf dem Schreibtisch", #selector(menuSlideDesk(_:)))
                desk.state = s.folder == nil ? .on : .off
                sub.addItem(desk)
                if let f = s.folder {
                    let folder = entry("Ordner „\((f as NSString).lastPathComponent)“", #selector(menuSlideFolder(_:)))
                    folder.state = .on
                    folder.toolTip = f
                    sub.addItem(folder)
                }
                sub.addItem(entry("Diashow-Ordner wählen …", #selector(menuSlideFolder(_:))))
                // which of the resting prints come in (photos by themselves, SlidePick), each with a little picture
                if s.folder == nil {
                    let pick = NSMenu()
                    pick.autoenablesItems = false
                    for it in items where it !== item {
                        let e = entry(slideLabel(it), #selector(menuInSlides(_:)))
                        e.representedObject = it.rec.id
                        e.state = inSlides(it) ? .on : .off
                        e.image = thumbnail(it.rec.path)
                        pick.addItem(e)
                    }
                    let pickItem = NSMenuItem(title: "Bilder der Diashow", action: nil, keyEquivalent: "")
                    pickItem.submenu = pick
                    pickItem.isEnabled = !pick.items.isEmpty
                    sub.addItem(pickItem)
                }
                sub.addItem(.separator())
                let shuffle = entry("Zufällige Reihenfolge", #selector(menuSlideShuffle(_:)))
                shuffle.state = s.byName == true ? .off : .on
                sub.addItem(shuffle)
                sub.addItem(.separator())
                sub.addItem(entry("Nächstes Bild", #selector(menuSlideNext(_:)), enabled: item.window.isVisible))
                let subItem = NSMenuItem(title: "Diashow-Einstellungen", action: nil, keyEquivalent: "")
                subItem.submenu = sub
                menu.addItem(subItem)
            }
        }
        menu.addItem(.separator())
        menu.addItem(entry("Original öffnen", #selector(menuOpen(_:))))
        menu.addItem(entry(several ? "\(n) Fotos vom Schreibtisch nehmen" : "Vom Schreibtisch nehmen", #selector(menuRemove(_:))))
        NSMenu.popUpContextMenu(menu, with: event, for: item.window.contentView!)
    }

    /// One command on the prints, as one step for ⌘Z, every place saved.
    private func change(_ act: () -> Void) {
        beginChange()
        act()
        menuTargets.forEach { $0.commit() }
        endChange()
    }

    @objc func menuUndo(_ sender: NSMenuItem) { undo() }

    @objc func menuStraighten(_ sender: NSMenuItem) { change { menuTargets.forEach { $0.straighten() } } }

    @objc func menuCrop(_ sender: NSMenuItem) {
        guard let item = menuClicked else { return }
        if cropItem === item { endCrop() } else { startCrop(item) }
    }

    @objc func menuResetCrop(_ sender: NSMenuItem) {
        menuClicked?.slideshow?.showOwnNow()      // a slideshow's own picture is the one cropped
        change { menuClicked?.resetCrop() }
    }

    /// Pins every target to the screen it lies on - or, when all of them are pinned already, lets them go. One step for ⌘Z.
    @objc func menuPin(_ sender: NSMenuItem) {
        let on = !menuTargets.allSatisfy { $0.isPinned }
        change {
            for it in menuTargets where it.isPinned != on {
                if !it.setPinned(on) { NSSound.beep() }
            }
        }
        applyVisibility()       // without the LG a print let go is a loose one again and hides until the LG is back
    }

    // MARK: slideshow (Doc, 10.12.2026), see SlideShow

    /// Which pictures were measured for text (textShare(of:)), by path; measured once per picture and start.
    private var textShares: [String: Double] = [:]
    private var measuring: Set<String> = []
    private let measureQueue = DispatchQueue(label: "de.docalvers.deskphoto.measure", qos: .utility)

    /// Measures, one after another and away from the main thread, how much text each print's picture holds - only
    /// while some print is a slideshow.
    func measurePictures() {
        guard items.contains(where: { $0.rec.slideshow != nil }) else { return }
        for path in Set(items.map { $0.rec.path }) where textShares[path] == nil && !measuring.contains(path) {
            measuring.insert(path)
            measureQueue.async {
                let share = textShare(of: path) ?? 1          // unreadable: not taken
                DispatchQueue.main.async { [weak self] in
                    self?.textShares[path] = share
                    self?.measuring.remove(path)
                }
            }
        }
    }

    /// Whether `item`'s picture comes in a slideshow of the desk's pictures (SlidePick.include).
    private func inSlides(_ item: PhotoItem, for show: PhotoItem? = nil) -> Bool {
        SlidePick.include(own: item === show, choice: item.rec.inSlides, cutOut: item.borderless,
                          textShare: textShares[item.rec.path])
    }

    /// The desk's pictures for the slideshow of `show` (Doc, 10.12.2026: "die Bilder auf dem Schreibtisch" - the other
    /// prints, photos yes, pure screenshots no), each with its print's cut; `show`'s own picture always.
    func deskSlides(for show: PhotoItem) -> [SlideSource] {
        items.filter { inSlides($0, for: show) }.map { it in
            SlideSource(key: it.rec.id, path: it.rec.path, crop: it.isCropped ? it.crop : nil, own: it === show)
        }
    }

    /// On: this print alone shows and changes its pictures, the others rest; off: they all come back at their places.
    @objc func menuSlideshow(_ sender: NSMenuItem) {
        guard let item = menuClicked else { return }
        item.setSlideshow(item.rec.slideshow == nil ? SlideshowRec() : nil)
        clearSelection()     // a selected slideshow holds its picture; on, it starts at once
        request()            // without the LG the camera may no longer (or again) be needed
        applyVisibility()
    }

    /// A print's name in the list "Bilder der Diashow": its kind and the day it was taken, from the file name
    /// ("pxl_20261113_…" → "Foto vom 13.11.2026"); else the file name.
    private func slideLabel(_ item: PhotoItem) -> String {
        let name = ((item.rec.path as NSString).lastPathComponent as NSString).deletingPathExtension
        let photo = !item.borderless && (textShares[item.rec.path] ?? 1) < SlidePick.textShareMax
        let kind = photo ? "Foto" : "Screenshot"
        for pattern in ["(20\\d\\d)(\\d\\d)(\\d\\d)", "(20\\d\\d)-(\\d\\d)-(\\d\\d)"] {
            if let m = name.range(of: pattern, options: .regularExpression) {
                let digits = name[m].filter(\.isNumber)
                let y = digits.prefix(4), mo = digits.dropFirst(4).prefix(2), d = digits.dropFirst(6).prefix(2)
                return "\(kind) vom \(d).\(mo).\(y)"
            }
        }
        return name
    }

    /// Small pictures for the list "Bilder der Diashow", made once per picture.
    private var thumbnails: [String: NSImage] = [:]
    private func thumbnail(_ path: String) -> NSImage? {
        if let t = thumbnails[path] { return t }
        let opts: [CFString: Any] = [kCGImageSourceCreateThumbnailFromImageIfAbsent: true,
                                     kCGImageSourceCreateThumbnailWithTransform: true,
                                     kCGImageSourceThumbnailMaxPixelSize: 128]
        guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil),
              let cg = CGImageSourceCreateThumbnailAtIndex(src, 0, opts as CFDictionary), cg.height > 0 else { return nil }
        let h: CGFloat = 40, w = min(72, h * CGFloat(cg.width) / CGFloat(cg.height))
        let t = NSImage(cgImage: cg, size: NSSize(width: w, height: w * CGFloat(cg.height) / CGFloat(cg.width)))
        thumbnails[path] = t
        return t
    }

    @objc func menuSlideDesk(_ sender: NSMenuItem) {
        guard let item = menuClicked, var s = item.rec.slideshow, s.folder != nil else { return }
        s.folder = nil
        s.bookmark = nil
        item.setSlideshow(s)
    }

    /// A folder for the slideshow: from then on its pictures, at random or by name, instead of the desk's.
    @objc func menuSlideFolder(_ sender: NSMenuItem) {
        guard let item = menuClicked, var s = item.rec.slideshow else { return }
        let panel = NSOpenPanel()
        panel.canChooseDirectories = true
        panel.canChooseFiles = false
        panel.allowsMultipleSelection = false
        panel.prompt = "Wählen"
        panel.message = "Ordner mit Fotos für die Diashow (jpg, png, heic)"
        if let f = s.folder { panel.directoryURL = URL(fileURLWithPath: f, isDirectory: true) }
        NSApp.activate(ignoringOtherApps: true)
        guard panel.runModal() == .OK, let url = panel.url else { return }
        s.folder = url.path
        s.bookmark = SlideShow.bookmark(url)
        item.setSlideshow(s)
    }

    @objc func menuSlideShuffle(_ sender: NSMenuItem) {
        guard let item = menuClicked, var s = item.rec.slideshow else { return }
        s.byName = s.byName == true ? nil : true
        item.setSlideshow(s)
    }

    @objc func menuSlideNext(_ sender: NSMenuItem) { menuClicked?.slideshow?.advance(force: true) }

    /// One print's picture in or out of the slideshow of the desk's pictures (list "Bilder der Diashow").
    @objc func menuInSlides(_ sender: NSMenuItem) {
        guard let id = sender.representedObject as? String, let it = items.first(where: { $0.rec.id == id }) else { return }
        it.setInSlides(!inSlides(it))
    }

    // MARK: cropping (Doc, 22.11.2026: "wie bei PowerPoint dann so Crop-Ecken"); see PhotoView.cropping

    private weak var cropItem: PhotoItem?        // the print being cropped, if any - never more than one

    /// Crop mode for this print alone; any other print's crop mode ends.
    func startCrop(_ item: PhotoItem) {
        if cropItem !== item { endCrop() }
        selectOnly(item)
        item.slideshow?.showOwnNow()      // a slideshow crops its own picture; it waits while the crop is open
        cropItem = item
        item.setCropping(true)
    }

    /// Ends crop mode, the cut kept (every crop drag has saved itself already).
    func endCrop() {
        guard let item = cropItem else { return }
        cropItem = nil
        item.setCropping(false)
    }

    /// tag 0: the right-clicked photo's width, tag 1: the average; each keeps its shape and its middle
    @objc func menuSameWidth(_ sender: NSMenuItem) {
        let w = sender.tag == 0 ? (menuClicked?.rec.width ?? 0)
                                : menuTargets.map { $0.rec.width }.reduce(0, +) / Double(max(1, menuTargets.count))
        guard w > 0 else { return }
        change { menuTargets.forEach { $0.setTransform(width: w, angle: $0.rec.angle) } }
    }

    @objc func menuSameHeight(_ sender: NSMenuItem) {
        let h = sender.tag == 0 ? (menuClicked?.photoHeight ?? 0)
                                : menuTargets.map { $0.photoHeight }.reduce(0, +) / Double(max(1, menuTargets.count))
        guard h > 0 else { return }
        change { menuTargets.forEach { $0.setHeight(h) } }
    }

    /// tag 0 top, 1 bottom, 2 left, 3 right: every outline onto the outermost edge of the selection
    @objc func menuAlign(_ sender: NSMenuItem) {
        let boxes = menuTargets.map { $0.outline }
        guard !boxes.isEmpty else { return }
        change {
            for (it, b) in zip(menuTargets, boxes) {
                switch sender.tag {
                case 0: it.move(by: NSPoint(x: 0, y: boxes.map { $0.maxY }.max()! - b.maxY))
                case 1: it.move(by: NSPoint(x: 0, y: boxes.map { $0.minY }.min()! - b.minY))
                case 2: it.move(by: NSPoint(x: boxes.map { $0.minX }.min()! - b.minX, y: 0))
                default: it.move(by: NSPoint(x: boxes.map { $0.maxX }.max()! - b.maxX, y: 0))
                }
            }
        }
    }

    /// tag 0 horizontally, 1 vertically: the outer two stay, the gaps between the outlines become equal
    @objc func menuDistribute(_ sender: NSMenuItem) {
        let across = sender.tag == 0
        let sorted = menuTargets.sorted { across ? $0.outline.midX < $1.outline.midX : $0.outline.midY < $1.outline.midY }
        guard sorted.count >= 3, let first = sorted.first?.outline, let last = sorted.last?.outline else { return }
        let span = across ? last.maxX - first.minX : last.maxY - first.minY
        let sizes = sorted.map { across ? $0.outline.width : $0.outline.height }
        let gap = (span - sizes.reduce(0, +)) / CGFloat(sorted.count - 1)
        change {
            var at = across ? first.minX : first.minY
            for (it, size) in zip(sorted, sizes) {
                let b = it.outline
                it.move(by: across ? NSPoint(x: at - b.minX, y: 0) : NSPoint(x: 0, y: at - b.minY))
                at += size + gap
            }
        }
    }

    @objc func menuOpen(_ sender: NSMenuItem) { menuClicked?.openOriginal() }

    /// Every selected print off the desk (their copies go to the Trash); this one cannot be taken back with ⌘Z.
    @objc func menuRemove(_ sender: NSMenuItem) {
        let gone = menuTargets
        if gone.contains(where: { $0 === cropItem }) { endCrop() }
        for item in gone {
            item.close()
            items.removeAll { $0 === item }
        }
        save()
        gone.forEach { trashOwnCopy($0.rec.path) }
        refreshGroupFrame()
        if gone.contains(where: { $0.rec.slideshow != nil }) { request(); applyVisibility() }   // the others come back
        publishMenu()
    }

    // MARK: ⌘Z (Doc, 21.11.2026: every change undoable)

    private var undoStack: [[PhotoRec]] = []     // the desk before each change, newest last
    private var changeStart: [PhotoRec]?
    private var lastWheel = Date.distantPast

    /// A change begins (mouse down on a print or a grip, a key, a menu command): the desk as it is now.
    func beginChange() {
        if changeStart == nil { changeStart = items.map { $0.rec } }
    }

    /// The change is over: when it moved, sized or turned anything, the desk before it goes on the undo stack.
    func endChange() {
        guard let before = changeStart else { return }
        changeStart = nil
        let now = Dictionary(items.map { ($0.rec.id, $0.rec) }, uniquingKeysWith: { a, _ in a })
        let moved = before.contains { b in
            guard let n = now[b.id] else { return false }
            return abs(n.centerX - b.centerX) > 0.01 || abs(n.centerY - b.centerY) > 0.01
                || abs(n.width - b.width) > 0.01 || abs(n.angle - b.angle) > 0.0001 || n.crop != b.crop || n.pin != b.pin
        }
        guard moved else { return }
        undoStack.append(before)
        if undoStack.count > 50 { undoStack.removeFirst() }
    }

    /// Option + wheel turns a print; one turning, until the wheel rests for 1.5 s, is one step for ⌘Z.
    func wheelTurn(_ item: PhotoItem, by delta: Double) {
        if Date().timeIntervalSince(lastWheel) > 1.5 {
            beginChange()
            item.rotate(by: delta)
            endChange()
        } else {
            item.rotate(by: delta)
        }
        lastWheel = Date()
    }

    /// Takes back the last change: every print back to its size, angle and place before it (a removed print stays gone).
    func undo() {
        guard let before = undoStack.popLast() else { NSSound.beep(); return }
        for item in items {
            if let old = before.first(where: { $0.id == item.rec.id }) { item.restore(old) }
        }
        // a pin taken back or brought back can show or hide a print whose screen is not there
        for item in items where item.window.isVisible != shows(item) { item.setVisible(shows(item)) }
        save()
        refreshGroupFrame()
    }

    // MARK: own copies

    /// DeskPhoto's own folder of pictures; reading it needs no permission.
    private var imagesFolder: URL {
        let url = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("DeskPhoto/images", isDirectory: true)
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        return url
    }

    /// True when the file lies directly in DeskPhoto's own folder.
    private func isOwnCopy(_ url: URL) -> Bool {
        url.standardizedFileURL.deletingLastPathComponent().path == imagesFolder.standardizedFileURL.path
    }

    /// Copies a picture Doc picked into DeskPhoto's own folder and returns the copy.
    /// Reading ~/Desktop or ~/Downloads needs a macOS permission, and every ad-hoc signed
    /// rebuild voids it: on the next start the original could not be read, macOS asked
    /// again, and a refused or missed prompt dropped the photo from photos.json
    /// (10.11.2026). The copy needs no permission. Falls back to the original if the
    /// copy fails, so adding a photo never breaks because of it.
    private func ownCopy(of url: URL, id: String) -> URL {
        if isOwnCopy(url) { return url }
        let base = url.deletingPathExtension().lastPathComponent.lowercased()
            .replacingOccurrences(of: " ", with: "-")
        let ext = url.pathExtension.lowercased()
        let name = "\(base)-\(id.prefix(8).lowercased())" + (ext.isEmpty ? "" : ".\(ext)")
        let dest = imagesFolder.appendingPathComponent(name)
        do {
            try FileManager.default.copyItem(at: url, to: dest)
            return dest
        } catch {
            return url
        }
    }

    /// Moves DeskPhoto's own copy to the Trash once its photo has left the desktop —
    /// the Trash, not deleted, so it can still be brought back. Files outside the own
    /// folder (the originals) and copies another photo still shows are never touched.
    private func trashOwnCopy(_ path: String) {
        let url = URL(fileURLWithPath: path)
        guard isOwnCopy(url), !items.contains(where: { $0.rec.path == path }) else { return }
        try? FileManager.default.trashItem(at: url, resultingItemURL: nil)
    }

    // MARK: housekeeping

    /// A monitor came or went: with the LG there every print goes to its own place on it; without it they all stay
    /// hidden - never on the laptop, a beamer or the board - and DocHere's camera is let go. No restart needed.
    /// A pinned print goes back to its own screen, or hides while that screen is gone or mirrored (03.12.2026).
    /// Since 04.12.2026 the prints pinned to the Mac's own display stay on it without the LG, and so do DocHere's camera
    /// and "Doc is here" - they do not flicker when the LG is unplugged. No record changes with the screens.
    @objc private func screensChanged() {
        PinScreens.forget()
        home = AppDelegate.findHome()
        placeAll()
        if !deskThere { present = false; misses = 2 }    // nothing can show anywhere: no camera, so no "Doc is here"
        request()
        applyVisibility()
    }

    private func placeAll() {
        let shift = home.map { h -> NSPoint in
            let o = homeOrigin
            return NSPoint(x: h.frame.minX - o.x, y: h.frame.minY - o.y)
        }
        var away = 0
        for item in items {
            if item.isPinned { item.placePinned(shift: shift); continue }    // its own screen, never the LG instead
            guard let h = home, let s = shift else { continue }             // a loose print only on the LG
            if item.place(home: h, shift: s, nudge: away) { away += 1 }
        }
    }

    /// A move by `d` of prints that start at their `origin`, cut short so that every pinned one among them stays on
    /// its own screen (Doc, 03.12.2026: a pinned print is dragged only within its screen). Unpinned prints alone move
    /// freely, as before.
    func pinnedLimit(_ moving: [(item: PhotoItem, origin: NSPoint)], _ d: NSPoint) -> NSPoint {
        var lo = NSPoint(x: -CGFloat.infinity, y: -CGFloat.infinity), hi = NSPoint(x: CGFloat.infinity, y: CGFloat.infinity)
        for m in moving {
            guard let s = m.item.pinScreen?.frame else { continue }
            let r = NSRect(origin: m.origin, size: m.item.window.frame.size).insetBy(dx: shadowPad, dy: shadowPad)
            let x = PinScreens.range(r.minX, r.maxX, within: s.minX, s.maxX)
            let y = PinScreens.range(r.minY, r.maxY, within: s.minY, s.maxY)
            lo = NSPoint(x: max(lo.x, x.0), y: max(lo.y, y.0))
            hi = NSPoint(x: min(hi.x, x.1), y: min(hi.y, y.1))
        }
        func clamp(_ v: CGFloat, _ l: CGFloat, _ h: CGFloat) -> CGFloat { l <= h ? min(max(v, l), h) : 0 }
        return NSPoint(x: clamp(d.x, lo.x, hi.x), y: clamp(d.y, lo.y, hi.y))
    }

    // MARK: selection (see PhotoView.mouseDown)

    /// Exactly this print selected, every other one not.
    func selectOnly(_ chosen: PhotoItem) {
        if cropItem !== chosen { endCrop() }
        for item in items { item.select(item === chosen) }
    }

    func clearSelection() {
        endCrop()
        for item in items { item.select(false) }
    }

    /// Every print that can be seen selected (⌘A); hidden ones stay out, as in selectedItems().
    func selectAll() {
        endCrop()
        for item in items { item.select(item.window.isVisible) }
    }

    /// The selected prints that can be seen, in their order on the desk.
    func selectedItems() -> [PhotoItem] {
        items.filter { $0.isSelected && $0.window.isVisible }
    }

    // MARK: several selected prints scale as one group (Doc, 21.11.2026: "as if grouped")

    private lazy var groupFrame = GroupFrame(owner: self)
    private var groupScaling: GroupScaling?

    /// What a group scaling starts from: the group's outline, both possible fixed points, where the mouse took hold, and
    /// each print's width and middle.
    private struct GroupScaling {
        let outline: NSRect
        let corner: NSPoint          // the group's corner opposite the grabbed grip: stays where it is
        let middle: NSPoint          // with control the group scales about its middle instead
        let start: NSPoint
        let members: [(item: PhotoItem, width: Double, centre: NSPoint)]
    }

    /// The union of the selected prints' outlines (their turned boxes), or nil while fewer than two are selected.
    private func groupOutline() -> NSRect? {
        let selection = selectedItems()
        guard selection.count >= 2 else { return nil }
        let outlines = selection.map { $0.window.frame.insetBy(dx: shadowPad, dy: shadowPad) }
        return outlines.dropFirst().reduce(outlines[0]) { $0.union($1) }
    }

    /// The dashed group box follows the selection: shown around two or more selected prints, hidden otherwise.
    func refreshGroupFrame() { groupFrame.show(groupOutline()) }

    /// A grip was taken - of the group box, or of a print (`from`) that is one of several selected. `towards`: the grip's
    /// side, (±1, ±1) on the screen. False when there is no group to scale; the print then scales alone, as before.
    func beginGroupScale(from item: PhotoItem? = nil, towards: NSPoint, mouse: NSPoint) -> Bool {
        let selection = selectedItems()
        guard let outline = groupOutline(), item.map({ i in selection.contains { $0 === i } }) ?? true else { return false }
        groupScaling = GroupScaling(
            outline: outline,
            corner: NSPoint(x: towards.x > 0 ? outline.minX : outline.maxX, y: towards.y > 0 ? outline.minY : outline.maxY),
            middle: NSPoint(x: outline.midX, y: outline.midY),
            start: mouse,
            members: selection.map { ($0, $0.rec.width, NSPoint(x: $0.window.frame.midX, y: $0.window.frame.midY)) })
        return true
    }

    /// Scales every selected print by one factor about the fixed point: its width and its distance from that point, so
    /// the group keeps its arrangement and each print its shape. The factor is how far the mouse has gone along the line
    /// from the fixed point through the place it took hold. No print gets narrower than 90 or wider than 2400 points,
    /// and a growing group stops at the edge of its screen.
    func groupScale(to mouse: NSPoint, aboutMiddle: Bool) {
        guard let g = groupScaling else { return }
        let a = aboutMiddle ? g.middle : g.corner
        let ux = Double(g.start.x - a.x), uy = Double(g.start.y - a.y)
        let reach = ux * ux + uy * uy
        guard reach > 4 else { return }
        var s = (Double(mouse.x - a.x) * ux + Double(mouse.y - a.y) * uy) / reach
        let smallest = g.members.map { 90 / $0.width }.max() ?? 0
        var largest = g.members.map { 2400 / $0.width }.min() ?? 1
        if let screen = (NSScreen.screens.first { $0.frame.contains(a) } ?? NSScreen.main)?.visibleFrame {
            var fit = Double.infinity
            for (p, lo, hi, at) in [(g.outline.minX, screen.minX, screen.maxX, a.x), (g.outline.maxX, screen.minX, screen.maxX, a.x),
                                    (g.outline.minY, screen.minY, screen.maxY, a.y), (g.outline.maxY, screen.minY, screen.maxY, a.y)] {
                let d = Double(p - at)
                if d > 0.5 { fit = min(fit, Double(hi - at) / d) } else if d < -0.5 { fit = min(fit, Double(lo - at) / d) }
            }
            largest = min(largest, max(1, fit))      // a group already past the edge may still shrink, not grow
        }
        s = min(max(s, smallest), max(smallest, largest))
        for m in g.members {
            let c = NSPoint(x: Double(a.x) + s * Double(m.centre.x - a.x), y: Double(a.y) + s * Double(m.centre.y - a.y))
            m.item.setTransform(width: m.width * s, angle: m.item.rec.angle, center: c)
        }
        refreshGroupFrame()
    }

    /// The group scaling ends: every print's new size and place is saved.
    func endGroupScale() {
        guard let g = groupScaling else { return }
        groupScaling = nil
        g.members.forEach { $0.item.commit() }
        refreshGroupFrame()
    }

    func save() { store.replace(items.map { $0.rec }) }

    /// The other photos as they stand on the screen (their outline, without the window's padding), to snap to - all
    /// but the ones that are being moved.
    func photoRects(except moving: [PhotoItem]) -> [NSRect] {
        items.filter { item in !moving.contains { $0 === item } && item.window.isVisible }
            .map { $0.window.frame.insetBy(dx: shadowPad, dy: shadowPad) }
    }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.accessory)
app.run()
