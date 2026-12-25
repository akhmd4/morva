import XCTest

final class WorldUITests: Walk {
    func testWalk() {
        continueAfterFailure = false
        for (l, no, back, full, light) in [("en", "Without AI", "English", "The full reading", "Touch the light"), ("de", "Ohne KI", "Deutsch", "Die große Legung", "Berühr das Licht"), ("fr", "Sans IA", "Français", "Le grand tirage", "Touche la lumière")] {
            let app = XCUIApplication()
            app.launchArguments = ["-AppleLanguages", "(\(l))", "-AppleLocale", l]
            app.launch()
            if app.webViews.buttons[no].firstMatch.waitForExistence(timeout: l == "en" ? 60 : 8) { close(app, no) }
            tap(app, full, 60); sleep(4); shot(app, "w-\(l)-light")
            XCTAssertTrue(app.webViews.buttons[light].firstMatch.waitForExistence(timeout: 20), "light " + l + back)
            app.terminate()
        }
    }
    /// فارسی در همان اپ: خانه، داده‌ها، کارت امروز، آیین و پاک کردن.
    func testPersian() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(fa)", "-AppleLocale", "fa"]
        app.launch()
        // تکرار آزمون از همان نصب ادامه می‌دهد: اگر اجازه قبلاً پرسیده شده، خانه مستقیم باز می‌شود
        let ask = app.webViews.buttons["بدون هوش مصنوعی"].firstMatch, home = app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", "فال کامل تاروت")).firstMatch
        for _ in 0..<90 where !ask.exists && !home.exists { sleep(2) }
        if ask.waitForExistence(timeout: 5) { close(app, "بدون هوش مصنوعی") }
        shot(app, "1-home")
        tap(app, "حریم خصوصی و داده‌ها", 60); sleep(1); shot(app, "2-data"); close(app, "بستن")
        tap(app, "کارت امروز"); sleep(6); shot(app, "3-daily-back")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).tap(); sleep(2); shot(app, "4-daily-front")
        app.terminate(); app.launch()
        tap(app, "فال کامل تاروت", 150); sleep(3); shot(app, "5-ritual")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4)).tap(); sleep(8); shot(app, "6-ritual-voice")
        app.terminate(); app.launch()
        tap(app, "حریم خصوصی و داده‌ها", 150); tap(app, "پاک کن"); sleep(1); tap(app, "بله، پاک کن")
        XCTAssertTrue(app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", "اجازه برای تفسیر")).firstMatch.waitForExistence(timeout: 60), "پس از پاک کردن از نو آغاز نشد")
        shot(app, "7-after-erase")
    }
}
