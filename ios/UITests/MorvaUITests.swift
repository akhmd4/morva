import XCTest

final class MorvaUITests: XCTestCase {
    private func shot(_ app: XCUIApplication, _ name: String) {
        let d = ProcessInfo.processInfo.environment["SHOTS"] ?? "/tmp/morva-shots"
        try? FileManager.default.createDirectory(atPath: d, withIntermediateDirectories: true)
        try? app.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: d + "/" + name + ".png"))
    }
    private func tap(_ app: XCUIApplication, _ label: String, _ t: TimeInterval = 40) {
        let q = app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", label)).firstMatch
        if !q.waitForExistence(timeout: t) { shot(app, "missing"); XCTFail("نبود: " + label); return }
        q.tap()
    }
    /// برگه‌ها پویانمایی دارند و لمس نخست گاهی نمی‌نشیند: تا بسته نشده، دوباره بزن.
    private func close(_ app: XCUIApplication, _ label: String, _ t: TimeInterval = 60) {
        let b = app.webViews.buttons[label].firstMatch
        if !b.waitForExistence(timeout: t) { shot(app, "missing"); XCTFail("نبود: " + label); return }
        for _ in 0..<4 { sleep(1); if !b.exists { return }; b.tap(); if b.waitForNonExistence(timeout: 3) { return } }
        shot(app, "missing"); XCTFail("بسته نشد: " + label)
    }
    func testWalk() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()
        close(app, "بدون هوش مصنوعی")
        shot(app, "1-home")
        tap(app, "حریم خصوصی و داده‌ها"); sleep(1); shot(app, "2-data"); close(app, "بستن")
        tap(app, "کارت امروز"); sleep(6); shot(app, "3-daily-back")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).tap(); sleep(2); shot(app, "4-daily-front")
        app.terminate(); app.launch()
        tap(app, "فال کامل تاروت", 60); sleep(3); shot(app, "5-ritual")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).tap(); sleep(8); shot(app, "6-ritual-voice")
        app.terminate(); app.launch()                                  // پاک کردن داده‌ها
        tap(app, "حریم خصوصی و داده‌ها", 60); tap(app, "پاک کن"); sleep(1); tap(app, "بله، پاک کن")
        XCTAssertTrue(app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", "اجازه برای تفسیر")).firstMatch.waitForExistence(timeout: 60), "پس از پاک کردن از نو آغاز نشد")
        shot(app, "7-after-erase")
    }
}
