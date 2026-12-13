// "WebUntis holen" - a small native macOS app (AppKit) that pulls the school
// year from WebUntis into HTML/svp/plandaten/ and shows real progress.
//
// Build (tools/webuntis-holen-app/build.command does exactly this):
//   swiftc -O -framework AppKit main.swift -o "WebUntis holen.app/Contents/MacOS/WebUntisHolen"
//
// It runs:  node tools/webuntis.js year && node tools/webuntis.js names
// and then tools/plan-diff.mjs, which says whether the fetched plan differs
// from the one of the last run. Progress comes from the "i/80  class" lines the
// year export prints, the verdict from plan-diff's single "--line" output.
//
// Since 06.09.2026 it also asks the classbook what is still missing
// ("webuntis.js plan --offen --dry --line" -> "KLASSENBUCH: ...") and shows that as a second
// line. Is anything open, an "Eintragen" button appears next to OK. Nothing is ever written
// without that click: Doc presses send himself, that was the deal (01.09.2026), and it keeps
// the timing plausible for the Untis server.
//
// Since 04.11.2026 a third line compares the tests: "webuntis.js pruefungen --line" ->
// "PRÜFUNGEN: ..." says whether WebUntis and the plan name the same tests for the next 14 days,
// and which tests the next school day has (Doc, 04.11.2026, after BGY 13 read an old Mini-Test
// date in WebUntis). Read-only, nothing to press.
//
// Since 05.11.2026 OK no longer closes quietly while the classbook line is red: a warning names
// the open lessons with the text the button would write ("OFFEN:" lines of the same check) and
// offers Eintragen once more. Doc had pressed OK at 18:00 and BGY24/BGY25 stayed empty ("Da muss
// also dringend eine Warnung kommen"). The window's close button goes the same way.
//
// Since 22.09.2026 nothing is cut off any more: every line wraps, each fact separated by " · "
// gets its own line, and the window grows to whatever it needs. Green rgb(121,158,49) means
// fine, red rgb(176,36,24) means something wants doing - the palette values as they are, on
// the labs' almost-black navy, so they look the same in light mode and dark.
//
// Since 16.11.2026 a run without its KLASSENBUCH line counts as failed, whatever the exit code
// says - in the check and in Eintragen alike. That evening the 18:00 check died on a network
// error; its exit code 1 passed the `test $? -le 1` wrapper as "something open", the window said
// "WebUntis geholt." in green, had no classbook line and no Eintragen button, and OK closed it
// without a word. webuntis.js now ends a crash with 3 (and retries its reads), and everything
// the run prints goes, with a time stamp, to ~/Library/Logs/webuntis-app.log - before, nothing
// was left to tell what the window had shown.
//
// Since 03.12.2026 a fourth line checks the talk lists: "tools/vortrag-abgleich.js --line" ->
// "VORTRÄGE: ..." says, Lerngruppe by Lerngruppe, who has no talk slot or two, compared with the class
// lists in klassenlisten/ (Doc, 03.12.2026: nine FO pupils without a slot, found six weeks before the
// grade stop - "Da muessen wir in Zukunft deutlichst peinlicher darauf achten"). Read-only, nothing to
// press; it never fails the run - a broken check says so in its own red line.
//
// Since 03.12.2026 a fifth line checks the returns: "tools/rueckgabe-abgleich.js --line" -> "RÜCKGABE: ..." says
// which tests still lack the corrected version + model solution for every graded pupil (send log of tk.py senden
// against the WebUntis exams and class lists; BGySO § 16: back within three weeks). Doc, 03.12.2026, after a pupil
// said she never got anything back: "Das darf auch nie wieder passieren." Green only for "alles zurückgegeben".
// Read-only, nothing to press; like VORTRÄGE it never fails the run.
//
// Since 10.12.2026 the window says each topic in ONE short line and keeps the lists for a page: "✓ Stundenplan: keine
// Änderungen", "⚠ Rückgabe: 6 über der 3-Wochen-Frist, älteste 35 Tage". Doc, 10.12.2026, on the two long red blocks
// (talk gaps with names, a run-on list of tests): "Also das Rote ist praktisch nicht zu lesen ... Viel zu viel Text."
// The text is near-white now; the palette only marks the state - φ green ✓ for fine, λ orange ⚠ for something to do,
// λ orange ✕ for a check that failed. Υ red rgb(176,36,24) is no longer used for anything to read: on the navy it has
// a contrast of 2.6:1 (orange 11:1, green 5.9:1, the text 16:1). The full lines - per group, per test, one item per
// line, names included - open with "Details" as a local HTML page in Chrome (~/Library/Caches/forloop/, written on
// the click, never in the repo). Heading Orbitron, text Arial 16 pt. What the checks print, how a line is coloured
// and what Eintragen writes are unchanged; the full line is still the tooltip of its row.
//
// Since the evening of 10.12.2026 the classbook takes two lines, each with its own mark - "✓ Klassenbuch: 0 Stunden ohne
// Lernstoff" and "⚠ Anwesenheit offen: 4" (Doc: "2 Zeilen draus machen") - and the marks are drawn, not typed: ⚠ is a
// real warning sign, a λ yellow triangle with a navy "!", a tick bigger than before; ✓ and ✕ sit in the same box so the
// rows look calm. Display only: the row's mark, the Eintragen button and the warning still go by the whole line.

import AppKit

let REPO = "/Users/malvers/IdeaProjects/forloop"
let NODE = "/usr/local/bin/node"

// Replay, for tests of the window only: plays a saved run from the app's log instead of starting node - nothing is
// fetched, nothing is written to WebUntis or Supabase, and nothing goes to the app's log.
//   WebUntisHolen --replay <log excerpt> [--snapshot <dir>]
// The excerpt holds a "START holen" ... "ENDE holen" run and may hold a "START eintragen" ... "ENDE eintragen" run,
// which then stands in for the Eintragen button. --snapshot renders the window into <dir>/fenster.png (after the
// Eintragen run, if there is one), writes the details page to <dir>/details.html and quits - without showing
// anything on screen.
let ARGS = CommandLine.arguments
func argValue(_ key: String) -> String? {
    guard let i = ARGS.firstIndex(of: key), i + 1 < ARGS.count else { return nil }
    return ARGS[i + 1]
}
let REPLAY = argValue("--replay")
let SNAPSHOT = argValue("--snapshot")

// The app's own log: every line the run prints, plus start, end and what was pressed.
let LOG = URL(fileURLWithPath: NSHomeDirectory() + "/Library/Logs/webuntis-app.log")
let logStamp: DateFormatter = {
    let f = DateFormatter()
    f.locale = Locale(identifier: "en_US_POSIX")
    f.dateFormat = "yyyy-MM-dd HH:mm:ss"
    return f
}()
func appLog(_ text: String) {
    if REPLAY != nil { return }        // a replay must not look like a real run in the log
    guard let data = "\(logStamp.string(from: Date()))  \(text)\n".data(using: .utf8) else { return }
    if let h = try? FileHandle(forWritingTo: LOG) {
        defer { try? h.close() }
        _ = try? h.seekToEnd()
        try? h.write(contentsOf: data)
    } else {
        try? data.write(to: LOG)       // first line: the file does not exist yet
    }
}

// The forloop palette, exactly as CLAUDE.md and the labs use it - no lightened variants (Doc, 22.09.2026).
// They only mark a state; what is to be read is near-white on the navy.
let docGreen = NSColor(srgbRed: 121 / 255, green: 158 / 255, blue: 49 / 255, alpha: 1)     // φ - fine
let docOrange = NSColor(srgbRed: 245 / 255, green: 194 / 255, blue: 66 / 255, alpha: 1)    // λ - to do / failed
// almost black, never black: the labs' --bg from HTML/js/viewer-base.css
let docNavy = NSColor(srgbRed: 8 / 255, green: 20 / 255, blue: 42 / 255, alpha: 1)
let docText = NSColor(srgbRed: 238 / 255, green: 242 / 255, blue: 248 / 255, alpha: 1)    // 16:1 on the navy
let docDim = NSColor(srgbRed: 168 / 255, green: 180 / 255, blue: 198 / 255, alpha: 1)     // 8.8:1, secondary text

// Doc's fonts: Orbitron for the heading, Arial for the text; the system font only if one is missing.
func orbitron(_ size: CGFloat) -> NSFont { NSFont(name: "Orbitron-Bold", size: size) ?? .boldSystemFont(ofSize: size) }
func arial(_ size: CGFloat, bold: Bool = false) -> NSFont {
    NSFont(name: bold ? "Arial-BoldMT" : "ArialMT", size: size) ?? (bold ? .boldSystemFont(ofSize: size) : .systemFont(ofSize: size))
}

// window geometry - one place, the layout below derives everything from it
let WIN: CGFloat = 580          // window width
let PAD: CGFloat = 22           // side margin
let COL = WIN - 2 * PAD         // text width
let ROW: CGFloat = 16           // text size of the topic lines
let INDENT: CGFloat = 30        // where a topic's text starts, right of its mark
let GAP: CGFloat = 10           // between two lines of the list - two topics, or the two lines of the classbook
let MARK_W: CGFloat = 24        // the box every mark is drawn in; the triangle fills about 20 x 18 of it -
let MARK_H: CGFloat = 20        // a tick bigger than the typed Arial 17 pt glyph before (about 16 x 14)

// ---------- the short line per topic ----------

enum Mark { case ok, todo, failed }

// The " · " parts of a check line, without its "PREFIX: ".
func parts(_ line: String, _ prefix: String) -> [String] {
    var body = line
    if body.hasPrefix(prefix) { body = String(body.dropFirst(prefix.count)) }
    return body.trimmingCharacters(in: .whitespaces).components(separatedBy: " \u{00b7} ")
}

// "WebUntis = Plan (0 Tests bis Do 24.12.)" -> "WebUntis = Plan"
func noParen(_ s: String) -> String {
    s.replacingOccurrences(of: #"\s*\([^()]*\)\s*$"#, with: "", options: .regularExpression)
}

// first match of a pattern, with its groups ("" for a group that did not take part)
func match(_ s: String, _ pattern: String) -> [String]? {
    guard let re = try? NSRegularExpression(pattern: pattern),
          let m = re.firstMatch(in: s, range: NSRange(s.startIndex..., in: s)) else { return nil }
    return (0..<m.numberOfRanges).map { i in Range(m.range(at: i), in: s).map { String(s[$0]) } ?? "" }
}

// last line of defence: one topic, one line
func clip(_ s: String, _ n: Int = 70) -> String { s.count > n ? String(s.prefix(n - 1)) + "…" : s }

// Splits "a (x, y), b" at the commas outside brackets -> ["a (x, y)", "b"].
func splitTop(_ s: String) -> [String] {
    var out: [String] = [], cur = "", depth = 0
    let chars = Array(s)
    var i = 0
    while i < chars.count {
        let c = chars[i]
        if c == "(" { depth += 1 } else if c == ")" { depth = max(0, depth - 1) }
        if c == ",", depth == 0, i + 1 < chars.count, chars[i + 1] == " " {
            out.append(cur.trimmingCharacters(in: .whitespaces)); cur = ""; i += 2; continue
        }
        cur.append(c); i += 1
    }
    if !cur.trimmingCharacters(in: .whitespaces).isEmpty { out.append(cur.trimmingCharacters(in: .whitespaces)) }
    return out
}

let failedWords = ["FEHLGESCHLAGEN", "nicht geprüft", "keine Rückmeldung"]
func failed(_ line: String) -> Bool { failedWords.contains { line.contains($0) } }

// plan-diff: "KEINE ÄNDERUNGEN AM STUNDENPLAN" | "ÄNDERUNGEN AM STUNDENPLAN: 2 neu, 1 geändert · 1 bei dir" | "ERSTER LAUF: ..."
func shortPlan(_ line: String) -> (String, Mark) {
    if line.hasPrefix("KEINE ÄNDERUNGEN") { return ("keine Änderungen", .ok) }
    if line.hasPrefix("ERSTER LAUF:") { return (clip(parts(line, "ERSTER LAUF:").joined(separator: ", ")), .ok) }
    return (clip(parts(line, "ÄNDERUNGEN AM STUNDENPLAN:").joined(separator: ", ")), .todo)
}

// "KLASSENBUCH: 8 Stunden ohne Lernstoff · Anwesenheit offen: 4 Stunden · FOS25-2, BGY24, BGY25 · PLAN OHNE TEXT: ..."
// -> ["8 Stunden ohne Lernstoff", "Anwesenheit offen: 4"] - the class list and the lesson lists go to the page.
func bookParts(_ line: String) -> [String] {
    var out: [String] = []
    for p in parts(line, "KLASSENBUCH:") {
        if p.range(of: #"^[A-Za-z0-9+-]+(,\s?[A-Za-z0-9+-]+)*$"#, options: .regularExpression) != nil { continue }  // classes
        if p.hasPrefix("PLAN OHNE TEXT") { out.append("Plan ohne Text"); continue }
        if let r = p.range(of: ", PLAN OHNE TEXT") { out.append(String(p[..<r.lowerBound]) + " (Plan ohne Text)"); continue }
        if let r = p.range(of: "FEHLGESCHLAGEN:") { out.append(String(p[..<r.lowerBound]) + "fehlgeschlagen"); continue }
        // "Anwesenheit offen: 4 Stunden" -> "Anwesenheit offen: 4" - keeps the line on one line
        out.append(noParen(p).replacingOccurrences(of: #"^(Anwesenheit offen: \d+) Stunden?$"#, with: "$1", options: .regularExpression))
    }
    return out
}

// The whole classbook line in one: "8 Stunden ohne Lernstoff, Anwesenheit offen: 4" - the details page and the row's mark.
func shortBook(_ line: String) -> (String, Mark) {
    let mark: Mark = failed(line) ? .failed : line.contains("ohne Lernstoff") ? .todo : .ok
    return (clip(bookParts(line).joined(separator: ", ")), mark)
}

// One line of the window: its mark, a bold name, the short text.
struct Line { let mark: Mark; let name: String; let text: String }

// The classbook in the window: the lesson topics and the attendance tick in a line each, each with its own mark
// (Doc, 10.12.2026: "2 Zeilen draus machen").
//   "0 Stunden ohne Lernstoff · Anwesenheit offen: 4 Stunden" -> ✓ Klassenbuch: 0 Stunden ohne Lernstoff / ⚠ Anwesenheit offen: 4
//   "0 Stunden eingetragen · Anwesenheit kontrolliert: 4"    -> ✓ Klassenbuch: 0 Stunden eingetragen / ✓ Anwesenheit kontrolliert: 4
// ✓ when nothing is left in that line, ⚠ for empty lessons (N > 0) or open ticks, ✕ for a check or a write that failed.
// Display only - the "0 Stunden ohne Lernstoff" that webuntis.js prints to get the button stays ⚠ for the row's mark,
// the Eintragen button and the warning (shortBook, showBook).
func bookLines(_ line: String) -> [Line] {
    var topics: [String] = [], out: [Line] = []
    for p in bookParts(line) {
        if let m = match(p, #"^(Anwesenheit (?:offen|kontrolliert)): (\d+)$"#) {
            out.append(Line(mark: m[1].hasSuffix("offen") && m[2] != "0" ? .todo : .ok, name: m[1], text: m[2]))
        } else {
            topics.append(p)
        }
    }
    let mark: Mark = failed(line) ? .failed
        : line.range(of: #"\b[1-9]\d* Stunden? ohne Lernstoff"#, options: .regularExpression) != nil ? .todo : .ok
    if !topics.isEmpty || out.isEmpty {
        out.insert(Line(mark: mark, name: "Klassenbuch", text: clip(topics.joined(separator: ", "))), at: 0)
    }
    return out
}

// "PRÜFUNGEN: WebUntis = Plan (0 Tests bis Do 24.12.) · morgen: kein Test" -> "WebUntis = Plan, morgen: kein Test"
func shortExams(_ line: String) -> (String, Mark) {
    let p = parts(line, "PRÜFUNGEN:")
    var out = [noParen(p[0])]
    if p.count > 1, let last = p.last, let m = match(last, #"^(morgen|[A-Z][a-z] \d\d\.\d\d\.): (.*)$"#) {
        // one test is named, several are counted - the page lists them
        let tests = splitTop(m[2])
        out.append(tests.count > 1 ? "\(m[1]): \(tests.count) Tests" : last)
    }
    let mark: Mark = failed(line) ? .failed : line.contains("Abweichung") ? .todo : .ok
    return (clip(out.joined(separator: ", ")), mark)
}

// "VORTRÄGE: 6 von 11 Gruppen mit Lücken (11 ohne Platz, 4 doppelt) · <group>: ..." -> "11 ohne Platz, 4 doppelt – in 6 von 11 Gruppen"
func shortTalks(_ line: String) -> (String, Mark) {
    let head = parts(line, "VORTRÄGE:")[0]
    let mark: Mark = line.contains("vollständig") ? .ok : failed(line) ? .failed : .todo
    if let m = match(head, #"^(\d+) von (\d+) Gruppen mit Lücken(?: \((.*)\))?$"#) {
        return (m[3].isEmpty ? "\(m[1]) von \(m[2]) Gruppen mit Lücken" : "\(m[3]) – in \(m[1]) von \(m[2]) Gruppen", mark)
    }
    return (clip(noParen(head)), mark)
}

// "RÜCKGABE: 8 Bögen freigeben, 21 Papier-PDF offen, 1 unklar – älteste 05.11. (35 Tage), 3 zurückgegeben
//  · 6 über der 3-Wochen-Frist (BGySO § 16) · ..." -> "6 über der 3-Wochen-Frist, älteste 35 Tage"
func shortReturns(_ line: String) -> (String, Mark) {
    let p = parts(line, "RÜCKGABE:")
    let head = p[0]
    if line.contains("alles zurückgegeben") { return ("alles zurückgegeben", .ok) }
    if failed(line) { return (clip(noParen(head)), .failed) }
    let oldest = match(head, #"älteste [0-9.]+ \((\d+ Tage?)\)"#).map { "älteste \($0[1])" }
    let todo = head.components(separatedBy: " – ").first ?? head
    let lead = p.first { $0.contains("über der 3-Wochen-Frist") }.map(noParen) ?? todo
    return (clip([lead, oldest].compactMap { $0 }.joined(separator: ", ")), .todo)
}

// The marks, drawn and not typed, all in the same box so the rows sit calm (Doc, 10.12.2026: the warning with
// "gelber Hintergrund, dunkles Ausrufezeichen", a tick bigger). ⚠ is a real warning sign: SF Symbol
// exclamationmark.triangle.fill in palette colours - a navy "!" on a λ yellow triangle; ✓ φ green, ✕ λ orange.
// Drawn into plain (non-template) images, so the label never tints them with the text colour.
let MARKS: [Mark: NSImage] = {
    var out: [Mark: NSImage] = [:]
    // scale: relative to the symbol's picture fitted into the box - the picture has a margin of about 8 % around the ink,
    // so the triangle may overrun the box by that margin; ✓ and ✕ are drawn smaller than the solid triangle
    for (mark, name, colours, scale) in [
        (Mark.ok, "checkmark", [docGreen], CGFloat(0.82)),
        (Mark.todo, "exclamationmark.triangle.fill", [docNavy, docOrange], CGFloat(1.05)),   // layer 1 the "!", layer 2 the triangle
        (Mark.failed, "xmark", [docOrange], CGFloat(0.78)),
    ] {
        let config = NSImage.SymbolConfiguration(pointSize: MARK_H, weight: .heavy)
            .applying(NSImage.SymbolConfiguration(paletteColors: colours))
        guard let symbol = NSImage(systemSymbolName: name, accessibilityDescription: nil)?.withSymbolConfiguration(config) else { continue }
        let image = NSImage(size: NSSize(width: MARK_W, height: MARK_H), flipped: false) { box in
            // the symbol centred in the box, its proportions kept
            let k = scale * min(box.width / symbol.size.width, box.height / symbol.size.height)
            let w = symbol.size.width * k, h = symbol.size.height * k
            symbol.draw(in: NSRect(x: (box.width - w) / 2, y: (box.height - h) / 2, width: w, height: h))
            return true
        }
        image.isTemplate = false
        out[mark] = image
    }
    return out
}()

// A mark as the first character of a line, centred on the text's capital height. Should a symbol ever be missing,
// the typed glyph of before stands in.
func markText(_ mark: Mark) -> NSAttributedString {
    let font = arial(ROW)
    guard let image = MARKS[mark] else {
        let (glyph, colour): (String, NSColor) = {
            switch mark { case .ok: return ("✓", docGreen); case .todo: return ("\u{26A0}\u{FE0E}", docOrange); case .failed: return ("✕", docOrange) }
        }()
        return NSAttributedString(string: glyph, attributes: [.font: arial(ROW + 1, bold: true), .foregroundColor: colour])
    }
    let a = NSTextAttachment()
    a.image = image
    a.bounds = NSRect(x: 0, y: ((font.capHeight - MARK_H) / 2).rounded(), width: MARK_W, height: MARK_H)
    let s = NSMutableAttributedString(attachment: a)
    s.addAttribute(.font, value: font, range: NSRange(location: 0, length: s.length))
    return s
}

// One topic in one or more lines: mark, name, short text - the full line stays the tooltip.
func rowText(_ lines: [Line]) -> NSAttributedString {
    let s = NSMutableAttributedString()
    for (i, l) in lines.enumerated() {
        let last = i == lines.count - 1
        let p = NSMutableAttributedString(attributedString: markText(l.mark))
        p.append(NSAttributedString(string: "\t" + l.name + ": ", attributes: [.font: arial(ROW, bold: true), .foregroundColor: docText]))
        p.append(NSAttributedString(string: l.text + (last ? "" : "\n"), attributes: [.font: arial(ROW), .foregroundColor: docText]))
        let para = NSMutableParagraphStyle()
        para.tabStops = [NSTextTab(textAlignment: .left, location: INDENT)]
        para.headIndent = INDENT            // a wrapped line starts under the text, not under the mark
        para.lineBreakMode = .byWordWrapping
        para.paragraphSpacing = last ? 0 : GAP   // two lines of one topic stand as far apart as two topics
        p.addAttribute(.paragraphStyle, value: para, range: NSRange(location: 0, length: p.length))
        s.append(p)
    }
    return s
}

final class Row {
    let name: String
    let field = NSTextField(labelWithString: "")
    var raw = ""                        // the line as the check printed it - for the page, the warning, the tooltip
    var mark = Mark.ok
    init(_ name: String) { self.name = name }
    var isEmpty: Bool { raw.isEmpty }
    // short: the one-line text and the row's mark; lines: what the window shows instead, if the topic takes more lines
    func set(_ line: String, _ short: (String, Mark), lines: [Line]? = nil) {
        raw = line
        mark = short.1
        field.attributedStringValue = rowText(lines ?? [Line(mark: short.1, name: name, text: short.0)])
        field.toolTip = line
    }
}

// The window's ground: navy, also when the view is drawn into a picture (--snapshot).
final class Ground: NSView {
    override func draw(_ dirtyRect: NSRect) { docNavy.setFill(); dirtyRect.fill() }
}

// ---------- the details page ----------

func esc(_ s: String) -> String {
    s.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "<", with: "&lt;")
        .replacingOccurrences(of: ">", with: "&gt;").replacingOccurrences(of: "\"", with: "&quot;")
}

let DETAILS_CSS = """
:root { --bg: rgb(8, 20, 42); --card: rgb(14, 36, 78); --text: rgb(238, 242, 248); --dim: rgb(168, 180, 198);
  --green: rgb(121, 158, 49); --orange: rgb(245, 194, 66); }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--text); font: 18px/1.5 Arial, Helvetica, sans-serif; }
main { max-width: 1000px; margin: 0 auto; padding: 28px clamp(14px, 4vw, 40px) 48px; }
h1, h2 { font-family: 'Orbitron', Arial, sans-serif; font-weight: 700; letter-spacing: .02em; }
h1 { font-size: clamp(22px, 3.2vw, 30px); margin: 0 0 4px; }
.stand { color: var(--dim); margin: 0 0 24px; }
section { border-top: 1px solid rgba(255, 255, 255, .14); padding: 18px 0 8px; }
h2 { font-size: 20px; margin: 0 0 6px; display: flex; gap: 12px; align-items: baseline; }
.mark { font-family: Arial, sans-serif; font-size: 22px; width: 1.2em; }
.ok .mark { color: var(--green); } .todo .mark, .failed .mark { color: var(--orange); }
.sum { margin: 0 0 12px; font-weight: 700; }
ul { margin: 4px 0 14px; padding-left: 1.3em; } li { margin: 3px 0; }
h3 { font-size: 18px; margin: 14px 0 4px; }
.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 14px; }
.card { background: var(--card); border-radius: 10px; padding: 12px 16px; }
.card h3 { margin-top: 0; }
.card p { margin: 6px 0 2px; color: var(--dim); }
.late { color: var(--orange); font-weight: 700; }
.badge { display: inline-block; margin-left: 8px; padding: 0 8px; border-radius: 8px; background: var(--orange);
  color: var(--bg); font-size: 14px; font-weight: 700; }
.when { font-weight: 700; }
footer { margin-top: 28px; color: var(--dim); font-size: 15px; }
code { font-size: 15px; }
"""

func section(_ row: Row, _ summary: String, _ body: String) -> String {
    let (glyph, cls): (String, String) = {
        switch row.mark { case .ok: return ("✓", "ok"); case .todo: return ("⚠\u{FE0E}", "todo"); case .failed: return ("✕", "failed") }
    }()
    return "<section class=\"\(cls)\"><h2><span class=\"mark\">\(glyph)</span>\(esc(row.name))</h2>"
        + "<p class=\"sum\">\(esc(summary))</p>\(body)</section>\n"
}

func list(_ items: [String]) -> String {
    items.isEmpty ? "" : "<ul>" + items.map { "<li>\($0)</li>" }.joined() + "</ul>"
}

// The talk line, group by group: "<group>: 3 ohne Platz (A, B, C), 2 doppelt (D, E), 2 unbekannt, 1 prüfen".
func talksBody(_ line: String) -> String {
    let p = parts(line, "VORTRÄGE:")
    var cards: [String] = [], loose: [String] = []
    for seg in p.dropFirst() {
        guard let r = seg.range(of: ": ") else { loose.append(esc(seg)); continue }
        var card = "<div class=\"card\"><h3>\(esc(String(seg[..<r.lowerBound])))</h3>"
        for bit in splitTop(String(seg[r.upperBound...])) {
            if let m = match(bit, #"^(\d+) (ohne Platz|doppelt) \((.*)\)$"#) {
                card += "<p>\(esc(m[2])) (\(m[1])):</p>" + list(splitTop(m[3]).map(esc))
            } else {
                card += "<p>\(esc(bit))</p>"
            }
        }
        cards.append(card + "</div>")
    }
    return (cards.isEmpty ? "" : "<div class=\"cards\">" + cards.joined() + "</div>") + list(loose)
}

// The return line, list by list: "Bogen freigeben: <test> (35 Tage), <test> (31 Tage) · Papier-PDF: ...".
func returnsBody(_ line: String) -> String {
    let p = parts(line, "RÜCKGABE:")
    var html = list([esc(p[0])] + p.dropFirst().filter { $0.contains("über der 3-Wochen-Frist") }.map { "<span class=\"late\">\(esc($0))</span>" })
    var loose: [String] = []
    for seg in p.dropFirst() where !seg.contains("über der 3-Wochen-Frist") {
        guard let r = seg.range(of: ": "),
              ["Bogen freigeben", "Bogen geplant", "Papier-PDF", "unklar"].contains(String(seg[..<r.lowerBound])) else {
            loose.append(esc(seg)); continue
        }
        let items = splitTop(String(seg[r.upperBound...]))
        html += "<h3>\(esc(String(seg[..<r.lowerBound]))) (\(items.count))</h3>"
        html += list(items.map { item in
            let days = match(item, #"(\d+) Tage?\)$"#).flatMap { Int($0[1]) } ?? 0
            return days >= 21 ? "<span class=\"late\">\(esc(item))</span><span class=\"badge\">über 3 Wochen</span>" : esc(item)
        })
    }
    return html + list(loose)
}

// The classbook line plus the lessons the check found empty ("OFFEN: 09.12. 08:00 FOS25-2 – <topic>").
func bookBody(_ line: String, pending: [String], written: Bool) -> String {
    var html = list(parts(line, "KLASSENBUCH:").map(esc))
    if !pending.isEmpty {
        html += "<h3>\(written ? "Beim Abruf leer" : "Würde eingetragen") (\(pending.count) Stunden)</h3>"
        html += list(pending.map { p in
            guard let r = p.range(of: " – ") else { return esc(p) }
            return "<span class=\"when\">\(esc(String(p[..<r.lowerBound])))</span> – \(esc(String(p[r.upperBound...])))"
        })
    }
    return html
}

final class App: NSObject, NSApplicationDelegate, NSWindowDelegate {
    var window: NSWindow!
    let title = NSTextField(labelWithString: "WebUntis: Stundenplan holen")
    let status = NSTextField(labelWithString: "Anmelden …")
    let bar = NSProgressIndicator()
    let verdict = Row("Stundenplan")
    let book = Row("Klassenbuch")
    let exams = Row("Prüfungen")
    let talks = Row("Vorträge")
    let returns = Row("Rückgabe")
    var rows: [Row] { [verdict, book, exams, talks, returns] }
    let ok = NSButton(title: "OK", target: nil, action: nil)
    let fill = NSButton(title: "Eintragen", target: nil, action: nil)
    let details = NSButton(title: "Details", target: nil, action: nil)
    var summary: [String] = []
    var buffer = ""
    var writing = false          // second phase: the classbook is being filled
    var pending: [String] = []   // "OFFEN:" lines - what Eintragen would write, for the warning
    var sawBook = false          // a KLASSENBUCH line arrived in this phase - without it, no success
    var checkedAt = Date()       // when the check ran - the page says so
    var replayFill: [String] = []   // replay: the saved Eintragen run
    var fetched: [String] = []   // the check's summary lines (hours, weeks, Supabase) - the window shows the first
    func applicationDidFinishLaunching(_ n: Notification) {
        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: WIN, height: 212),
                          styleMask: [.titled, .closable], backing: .buffered, defer: false)
        window.title = "WebUntis holen"
        window.delegate = self
        // Always dark, whatever the system does - the palette is made for a dark ground.
        window.appearance = NSAppearance(named: .darkAqua)
        window.backgroundColor = docNavy
        window.contentView = Ground()
        window.center()
        let v = window.contentView!

        title.font = orbitron(17)
        title.textColor = docText
        v.addSubview(title)

        bar.style = .bar
        bar.minValue = 0; bar.maxValue = 80
        bar.isIndeterminate = true
        bar.startAnimation(nil)
        v.addSubview(bar)

        status.font = arial(13)
        status.textColor = docDim
        v.addSubview(status)

        // one line per topic: plan-diff, classbook, tests, talk slots, returns - each stays empty until its check spoke
        for r in rows { v.addSubview(r.field) }

        // every label wraps instead of truncating - the window makes room for it
        for f in [title, status] + rows.map({ $0.field }) {
            f.usesSingleLineMode = false
            f.cell?.wraps = true
            f.cell?.isScrollable = false
            f.lineBreakMode = .byWordWrapping
            f.preferredMaxLayoutWidth = COL
        }

        // the full lists, as a page - only once there is something to show
        details.bezelStyle = .rounded
        details.target = self; details.action = #selector(openDetails)
        details.isHidden = true
        v.addSubview(details)

        // Only shown when something is actually open - and it is the ONLY thing that writes.
        fill.bezelStyle = .rounded
        fill.target = self; fill.action = #selector(fillBook)
        fill.isHidden = true
        v.addSubview(fill)

        ok.bezelStyle = .rounded
        ok.keyEquivalent = "\r"
        ok.target = self; ok.action = #selector(quit)
        ok.isHidden = true
        v.addSubview(ok)

        relayout()
        if SNAPSHOT == nil {
            window.makeKeyAndOrderFront(nil)
            NSApp.activate(ignoringOtherApps: true)
        }
        if let file = REPLAY { replay(file) } else { run() }
    }

    // How tall a wrapped label needs to be at COL points - an empty one takes no room at all.
    func height(_ f: NSTextField) -> CGFloat {
        guard !f.stringValue.isEmpty, let cell = f.cell else { return 0 }
        return ceil(cell.cellSize(forBounds: NSRect(x: 0, y: 0, width: COL, height: 10_000)).height)
    }

    // Stacks the rows top down and resizes the window to fit, keeping its top edge where it is
    // so the dialog grows downwards instead of jumping around under the pointer.
    func relayout() {
        let tH = height(title), sH = height(status), barH: CGFloat = bar.isHidden ? 0 : 20
        let rH = rows.map { height($0.field) }
        var total: CGFloat = 18 + tH + (barH > 0 ? 12 + barH : 0) + 10 + sH
        let shown = rH.filter { $0 > 0 }
        if !shown.isEmpty { total += 16 + shown.reduce(0, +) + CGFloat(shown.count - 1) * GAP }
        total += 20 + 28 + 16

        var fr = window.frameRect(forContentRect: NSRect(x: 0, y: 0, width: WIN, height: total))
        fr.origin.x = window.frame.origin.x
        fr.origin.y = window.frame.maxY - fr.height
        window.setFrame(fr, display: true)

        var y = total - 18 - tH
        title.frame = NSRect(x: PAD, y: y, width: COL, height: tH)
        if barH > 0 { y -= 12 + barH; bar.frame = NSRect(x: PAD, y: y, width: COL, height: barH) }
        y -= 10 + sH
        status.frame = NSRect(x: PAD, y: y, width: COL, height: sH)
        var gap: CGFloat = 16
        for (r, h) in zip(rows, rH) where h > 0 {
            y -= gap + h
            r.field.frame = NSRect(x: PAD, y: y, width: COL, height: h)
            gap = GAP
        }
        y -= 20 + 28
        ok.frame = NSRect(x: WIN - PAD - 80, y: y, width: 80, height: 28)
        fill.frame = NSRect(x: WIN - PAD - 80 - 10 - 120, y: y, width: 120, height: 28)
        details.frame = NSRect(x: PAD, y: y, width: 100, height: 28)
    }

    func run() {
        // plan-diff and the classbook check both answer 1 for "there is something", which is
        // not a failure - hence the test wrappers, or the app would go red every time. A crash
        // of webuntis.js ends with 3 since 16.11.2026, so the wrapper no longer lets it through.
        appLog("START holen")
        launch("cd \"\(REPO)\" && \"\(NODE)\" tools/webuntis.js year && \"\(NODE)\" tools/webuntis.js names"
            + " && { \"\(NODE)\" tools/plan-diff.mjs --save --line; test $? -le 1; }"
            + " && { \"\(NODE)\" tools/webuntis.js plan --offen --dry --line; test $? -le 1; }"
            + " && { \"\(NODE)\" tools/webuntis.js pruefungen --line; test $? -le 1; }"
            + " && { \"\(NODE)\" tools/vortrag-abgleich.js --line; true; }"
            + " && { \"\(NODE)\" tools/rueckgabe-abgleich.js --line; true; }")
    }

    // Replay (see REPLAY above): splits the excerpt into its two runs and plays the first; the second waits for
    // Eintragen. Log stamps are cut off; the app's own lines (START, ENDE, geschlossen, Warnung) are not output.
    func replay(_ file: String) {
        let text = (try? String(contentsOfFile: file, encoding: .utf8)) ?? ""
        var check: [String] = [], phase = 0, checkCode: Int32 = 0
        for raw in text.components(separatedBy: "\n") {
            var line = raw
            if let r = line.range(of: #"^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d  "#, options: .regularExpression) {
                if phase == 1, let d = logStamp.date(from: String(line[r].prefix(19))) { checkedAt = d }   // ends at ENDE holen
                line.removeSubrange(r)
            }
            if line.hasPrefix("START holen") { phase = 1; check.removeAll(); continue }
            if line.hasPrefix("START eintragen") { phase = 2; replayFill.removeAll(); continue }
            if line.hasPrefix("ENDE ") {
                if phase == 1, let c = match(line, #"Code (\d+)"#).flatMap({ Int32($0[1]) }) { checkCode = c }
                replayFill.append(line)
                if phase == 1 { phase = 0 }
                continue
            }
            if line.hasPrefix("geschlossen") || line.hasPrefix("Warnung beim") || line.isEmpty { continue }
            if phase == 1 { check.append(line) } else if phase == 2 { replayFill.append(line) }
        }
        replayFill = replayFill.filter { !$0.hasPrefix("ENDE holen") }
        for l in check { consume(l + "\n") }
        finish(code: checkCode)
        guard let dir = SNAPSHOT else { return }
        if replayFill.contains(where: { $0.hasPrefix("ENDE eintragen") }) { fillBook() }
        snapshot(dir)
    }

    // --snapshot: the window as a picture plus the details page, then quit.
    func snapshot(_ dir: String) {
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        let v = window.contentView!
        v.layoutSubtreeIfNeeded()
        if let rep = v.bitmapImageRepForCachingDisplay(in: v.bounds) {
            v.cacheDisplay(in: v.bounds, to: rep)
            try? rep.representation(using: .png, properties: [:])?.write(to: URL(fileURLWithPath: dir + "/fenster.png"))
        }
        try? detailsHTML().write(toFile: dir + "/details.html", atomically: true, encoding: .utf8)
        NSApp.terminate(nil)
    }

    // One way to run a phase (fetch or Eintragen): bash -lc, output streamed into consume().
    // At the end the pipe is drained BEFORE finish() runs - the KLASSENBUCH line of Eintragen is
    // the very last thing printed, and finish() now treats a missing one as a failure.
    func launch(_ script: String) {
        let p = Process()
        p.executableURL = URL(fileURLWithPath: "/bin/bash")
        p.arguments = ["-lc", script]
        let pipe = Pipe()
        p.standardOutput = pipe; p.standardError = pipe
        pipe.fileHandleForReading.readabilityHandler = { h in
            let d = h.availableData
            if d.isEmpty { return }
            let s = String(decoding: d, as: UTF8.self)
            DispatchQueue.main.async { self.consume(s) }
        }
        p.terminationHandler = { proc in
            let h = pipe.fileHandleForReading
            h.readabilityHandler = nil
            let rest = String(decoding: h.readDataToEndOfFile(), as: UTF8.self)
            DispatchQueue.main.async {
                if !rest.isEmpty { self.consume(rest) }
                if !self.buffer.isEmpty { self.consume("\n") }   // a last line without newline
                self.finish(code: proc.terminationStatus)
            }
        }
        do { try p.run() } catch {
            status.stringValue = "Konnte node nicht starten: \(error.localizedDescription)"
            appLog("FEHLER: node nicht gestartet: \(error.localizedDescription)")
            finish(code: 1)
        }
    }

    // progress lines arrive as "\r  37/80  FOG25-1     "; summaries end with "\n"
    func consume(_ s: String) {
        buffer += s
        let parts = buffer.components(separatedBy: CharacterSet(charactersIn: "\r\n"))
        buffer = parts.last ?? ""
        for raw in parts.dropLast() {
            let line = raw.trimmingCharacters(in: .whitespaces)
            if line.isEmpty { continue }
            appLog(line)
            if line.hasPrefix("KEINE ÄNDERUNGEN") || line.hasPrefix("ÄNDERUNGEN")
                || line.hasPrefix("ERSTER LAUF:") {
                showVerdict(line)
                continue
            }
            if line.hasPrefix("OFFEN:") {
                pending.append(String(line.dropFirst(6)).trimmingCharacters(in: .whitespaces))
                continue
            }
            if line.hasPrefix("KLASSENBUCH:") {
                showBook(line)
                continue
            }
            if line.hasPrefix("PRÜFUNGEN:") {
                showExams(line)
                continue
            }
            if line.hasPrefix("VORTRÄGE:") {
                showTalks(line)
                continue
            }
            if line.hasPrefix("RÜCKGABE:") {
                showReturns(line)
                continue
            }
            // "... 100/262 Stundeninhalte gelesen" is progress, not a result for the end
            if (line.contains("Stunden") || line.contains("Namen")) && !line.hasPrefix("...") { summary.append(line) }
            show(line)
        }
        let live = buffer.trimmingCharacters(in: .whitespaces)
        if !live.isEmpty { show(live) }
    }

    func show(_ line: String) {
        status.stringValue = line
        relayout()
        // While writing there is no 80-class scale to fill - the bar keeps sweeping, and the
        // "120/767 Stundeninhalte gelesen" lines of the status refresh must not drive it.
        if writing { return }
        // "37/80  FOG25-1" -> 37
        if let slash = line.firstIndex(of: "/"), let n = Int(line[..<slash].trimmingCharacters(in: .whitespaces)) {
            if bar.isIndeterminate { bar.isIndeterminate = false; bar.stopAnimation(nil) }
            bar.doubleValue = Double(n)
        }
        if line.contains("Namen") || line.contains("Schuljahr") {
            if !bar.isIndeterminate { bar.doubleValue = line.contains("Namen") ? 80 : bar.doubleValue }
        }
    }

    // ✓ when nothing moved, ⚠ when it did - readable at a glance from across the room,
    // which is the whole point of the line.
    func showVerdict(_ line: String) {
        verdict.set(line, shortPlan(line))
        relayout()
    }

    // Same idea one line down, for the classbook: ✓ means nothing is missing, ⚠ means
    // lessons are still empty - and only then does the Eintragen button appear.
    func showBook(_ line: String) {
        sawBook = true
        book.set(line, shortBook(line), lines: bookLines(line))
        // ⚠ only when there is something to DO: empty lessons, or a write that failed.
        // "7 Stunden eingetragen" after a successful run is good news, not a warning.
        let open = line.contains("ohne Lernstoff") || line.contains("FEHLGESCHLAGEN")
        fill.isHidden = !open || writing
        relayout()
    }

    // Third line, the tests: ⚠ when WebUntis and the plan disagree, ✕ when the check failed.
    // Nothing to press - a test is moved by hand in WebUntis, after Doc's yes.
    func showExams(_ line: String) {
        exams.set(line, shortExams(line))
        relayout()
    }

    // Fourth line, the talk slots: ✓ only when every group is complete, ⚠ for a gap or an entry to check, ✕ for a
    // check that failed. Nothing to press - a slot is changed on the talk page, after Doc's yes.
    func showTalks(_ line: String) {
        talks.set(line, shortTalks(line))
        relayout()
    }

    // Fifth line, the returns: ✓ only when every graded pupil has the corrected test + model solution, ⚠ for anything
    // open, ✕ for a check that failed. Nothing to press - sending is tk.py senden, after Doc's yes.
    func showReturns(_ line: String) {
        returns.set(line, shortReturns(line))
        relayout()
    }

    func finish(code: Int32) {
        bar.isIndeterminate = false; bar.stopAnimation(nil)
        bar.isHidden = true              // done - the bar has nothing left to say
        if !writing { checkedAt = REPLAY == nil ? Date() : checkedAt }
        // Safety net (16.11.2026): no KLASSENBUCH line means the classbook was NOT checked - or,
        // after Eintragen, that nobody knows what got written. That is a failure even with exit
        // code 0; the status keeps the last line the run printed (usually the error), and there
        // is no Eintragen button on a check that never happened.
        if !sawBook {
            let line = writing ? "KLASSENBUCH: keine Rückmeldung – ob eingetragen wurde, ist unklar"
                : "KLASSENBUCH: nicht geprüft – die Abfrage ist abgebrochen"
            book.set(line, (String(line.dropFirst("KLASSENBUCH: ".count)), .failed))
            fill.isHidden = true
        }
        // Eintragen whose own line reports failed lessons is not "gefüllt" either.
        let partly = writing && book.raw.contains("FEHLGESCHLAGEN")
        if code == 0 && sawBook && !partly {
            bar.doubleValue = 80
            title.stringValue = writing ? "Klassenbuch gefüllt." : "WebUntis geholt."
            if !writing {
                // one dim line in the window ("791 Stunden, 41 Wochen, 136 Lehrkräfte"), all of them on the page
                fetched = summary.map { $0.components(separatedBy: " -> ").first ?? $0 }
                status.stringValue = clip(fetched.first ?? "")
            }
        } else {
            title.stringValue = partly ? "Eintragen teilweise fehlgeschlagen"
                : code == 0 ? "Fehlgeschlagen (keine Klassenbuch-Antwort)" : "Fehlgeschlagen (Code \(code))"
            title.textColor = docOrange
            status.textColor = docOrange
        }
        // a fetch that got through but brought no VORTRÄGE line did not check the talks - say so, never stay quiet
        if !writing && code == 0 && sawBook && talks.isEmpty {
            showTalks("VORTRÄGE: nicht geprüft – der Abgleich hat nichts gemeldet")
        }
        if !writing && code == 0 && sawBook && returns.isEmpty {
            showReturns("RÜCKGABE: nicht geprüft – der Abgleich hat nichts gemeldet")
        }
        appLog("ENDE \(writing ? "eintragen" : "holen"): Code \(code) · \(title.stringValue)")
        details.isHidden = rows.allSatisfy { $0.isEmpty }
        ok.isHidden = false
        ok.isEnabled = true
        relayout()
        window.makeFirstResponder(ok)
        if SNAPSHOT == nil { NSApp.activate(ignoringOtherApps: true) }
    }

    // The page behind "Details": every line in full, one item per line. Names stay on this Mac - the file lives in
    // ~/Library/Caches/forloop/, is written only on the click, and nothing of it goes near the repo.
    func detailsHTML() -> String {
        let when = DateFormatter()
        when.locale = Locale(identifier: "de_DE")
        when.dateFormat = "EEEE, dd.MM.yyyy, HH:mm 'Uhr'"
        var html = "<!DOCTYPE html>\n<html lang=\"de\"><head><meta charset=\"utf-8\">"
            + "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
            + "<title>WebUntis holen – Details</title><style>\(DETAILS_CSS)</style></head><body><main>\n"
            + "<h1>WebUntis holen – Details</h1><p class=\"stand\">Abruf \(esc(when.string(from: checkedAt)))"
            + (writing ? " · danach eingetragen" : "") + " · nur auf diesem Mac</p>\n"
            + (fetched.isEmpty ? "" : "<section class=\"ok\"><h2><span class=\"mark\">✓</span>Abruf</h2>"
                + list(fetched.map(esc)) + "</section>\n")
        let shortOf: [String: (String) -> (String, Mark)] = [
            "Stundenplan": shortPlan, "Klassenbuch": shortBook, "Prüfungen": shortExams, "Vorträge": shortTalks, "Rückgabe": shortReturns,
        ]
        for r in rows where !r.isEmpty {
            let sum = shortOf[r.name].map { $0(r.raw).0 } ?? r.raw
            let body: String
            switch r.name {
            case "Klassenbuch": body = bookBody(r.raw, pending: pending, written: writing)
            case "Vorträge": body = talksBody(r.raw)
            case "Rückgabe": body = returnsBody(r.raw)
            default:
                let p = r.raw.hasPrefix("KEINE") ? [r.raw] : parts(r.raw, r.raw.components(separatedBy: ": ").first.map { $0 + ":" } ?? "")
                body = p.count > 1 || r.mark != .ok ? list(p.map(esc)) : ""   // "keine Änderungen" needs no list
            }
            html += section(r, sum, body)
        }
        html += "<footer>Volle Listen mit ganzen Namen: <code>node tools/vortrag-abgleich.js --voll</code> · "
            + "<code>node tools/rueckgabe-abgleich.js --voll</code></footer>\n</main></body></html>\n"
        return html
    }

    @objc func openDetails() {
        let dir = NSHomeDirectory() + "/Library/Caches/forloop"
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        let url = URL(fileURLWithPath: dir + "/webuntis-holen-details.html")
        do { try detailsHTML().write(to: url, atomically: true, encoding: .utf8) } catch {
            status.stringValue = "Details nicht geschrieben: \(error.localizedDescription)"
            relayout()
            return
        }
        appLog("Details geöffnet")
        let chrome = URL(fileURLWithPath: "/Applications/Google Chrome.app")
        if FileManager.default.fileExists(atPath: chrome.path) {
            NSWorkspace.shared.open([url], withApplicationAt: chrome, configuration: NSWorkspace.OpenConfiguration())
        } else {
            NSWorkspace.shared.open(url)
        }
    }

    // The one place that writes. Runs the same check again WITHOUT --dry, so what gets written is
    // exactly what the line above just announced; the tool itself reads every entry back and
    // refuses to touch a lesson whose text was changed by hand.
    @objc func fillBook() {
        writing = true
        fill.isHidden = true
        ok.isEnabled = false
        title.stringValue = "Klassenbuch füllen …"
        status.textColor = docDim
        status.stringValue = "Stundeninhalte werden eingetragen …"
        bar.isHidden = false
        bar.isIndeterminate = true
        bar.startAnimation(nil)
        summary.removeAll()
        buffer = ""
        sawBook = false              // the check's line does not count for the write
        relayout()

        if REPLAY != nil {           // a replay never writes: it plays the saved Eintragen run, or nothing
            let saved = replayFill.filter { !$0.hasPrefix("ENDE ") }
            let code = replayFill.last { $0.hasPrefix("ENDE eintragen") }.flatMap { match($0, #"Code (\d+)"#) }.flatMap { Int32($0[1]) } ?? 0
            for l in saved { consume(l + "\n") }
            finish(code: code)
            return
        }
        appLog("START eintragen")
        launch("cd \"\(REPO)\" && { \"\(NODE)\" tools/webuntis.js plan --offen --line; test $? -le 1; }")
    }

    // OK and the close button both ask here first. While lessons are still empty and nothing was
    // written in this run, leaving takes a second word: the warning lists what is open and offers
    // Eintragen again. After an Eintragen run (writing) it never asks - a failure is marked already.
    func mayLeave() -> Bool {
        guard !writing, !fill.isHidden else { return true }
        let a = NSAlert()
        a.alertStyle = .critical
        // no OFFEN line = only the attendance tick or plan gaps are left, not a topic
        a.messageText = pending.isEmpty ? "Klassenbuch ist noch nicht fertig!"
            : "Klassenbuch ist noch NICHT eingetragen!"
        let shown = pending.prefix(8).map { $0.count > 110 ? String($0.prefix(110)) + " …" : $0 }
        let more = pending.count > shown.count ? ["… und \(pending.count - shown.count) weitere"] : []
        var text = book.raw.replacingOccurrences(of: "KLASSENBUCH: ", with: "")
            .components(separatedBy: " \u{00b7} ").joined(separator: "\n")
        if !shown.isEmpty {
            text += "\n\nDas würde eingetragen:\n" + (shown + more).joined(separator: "\n")
                + "\n\nStimmt das für jede Stunde? (Test geschrieben, Stunde anders gelaufen?)"
        }
        a.informativeText = text
        a.addButton(withTitle: "Eintragen")
        a.addButton(withTitle: "Nicht eintragen")
        a.buttons[1].keyEquivalent = "\u{1b}"   // Esc = leave without writing
        NSApp.activate(ignoringOtherApps: true)
        if a.runModal() == .alertFirstButtonReturn {
            appLog("Warnung beim Schließen: Eintragen gewählt")
            fillBook()
            return false
        }
        appLog("Warnung beim Schließen: Nicht eintragen gewählt")
        return true
    }

    @objc func quit() { if mayLeave() { appLog("geschlossen (OK)"); NSApp.terminate(nil) } }
    func windowShouldClose(_ sender: NSWindow) -> Bool {
        let leave = mayLeave()
        if leave { appLog("geschlossen (Fenster)") }
        return leave
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ s: NSApplication) -> Bool { true }
}

let app = NSApplication.shared
app.setActivationPolicy(SNAPSHOT == nil ? .regular : .accessory)
let delegate = App()
app.delegate = delegate
app.run()
