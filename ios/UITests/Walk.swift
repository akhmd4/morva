import XCTest

class Walk: XCTestCase {
    func shot(_ app: XCUIApplication, _ name: String) {
        let d = ProcessInfo.processInfo.environment["SHOTS"] ?? "/tmp/morva-shots"
        try? FileManager.default.createDirectory(atPath: d, withIntermediateDirectories: true)
        try? app.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: d + "/" + name + ".png"))
    }
    func tap(_ app: XCUIApplication, _ label: String, _ t: TimeInterval = 40) {
        let q = app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", label)).firstMatch
        if !q.waitForExistence(timeout: t) { shot(app, "missing-\(Int(Date().timeIntervalSince1970) % 100000)"); XCTFail("نبود: " + label); return }
        q.tap()
    }
    /// برگه‌ها پویانمایی دارند و لمس نخست گاهی نمی‌نشیند: تا بسته نشده، دوباره بزن.
    func close(_ app: XCUIApplication, _ label: String, _ t: TimeInterval = 60) {
        let b = app.webViews.buttons[label].firstMatch
        if !b.waitForExistence(timeout: t) { shot(app, "missing-\(Int(Date().timeIntervalSince1970) % 100000)"); XCTFail("نبود: " + label); return }
        for _ in 0..<4 { sleep(1); if !b.exists { return }; b.tap(); if b.waitForNonExistence(timeout: 3) { return } }
        shot(app, "missing-\(Int(Date().timeIntervalSince1970) % 100000)"); XCTFail("بسته نشد: " + label)
    }
}
