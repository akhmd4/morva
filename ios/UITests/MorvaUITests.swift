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
    func testWalk() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()
        tap(app, "بدون هوش مصنوعی", 60)
        shot(app, "1-home")
        tap(app, "حریم خصوصی و داده‌ها"); sleep(1); shot(app, "2-data"); tap(app, "بستن")
        tap(app, "فال امروز"); sleep(6); shot(app, "3-daily-back")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).tap(); sleep(2); shot(app, "4-daily-front")
        app.terminate(); app.launch()
        tap(app, "آیین تاروت", 60); sleep(3); shot(app, "5-ritual")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).tap(); sleep(8); shot(app, "6-ritual-voice")
        app.terminate(); app.launch()                                  // پاک کردن داده‌ها
        tap(app, "حریم خصوصی و داده‌ها", 60); tap(app, "پاک کن"); sleep(1); tap(app, "بله، پاک کن")
        XCTAssertTrue(app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", "اجازه برای تفسیر")).firstMatch.waitForExistence(timeout: 60), "پس از پاک کردن از نو آغاز نشد")
        shot(app, "7-after-erase")
    }
}
