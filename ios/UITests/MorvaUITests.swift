import XCTest

final class MorvaUITests: Walk {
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
