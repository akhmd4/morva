import XCTest

final class HafezUITests: Walk {
    func testWalk() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()
        close(app, "بدون هوش مصنوعی"); sleep(3)
        shot(app, "h1-home")
        tap(app, "فال حافظ"); sleep(3); shot(app, "h2-light")
        tap(app, "نور را لمس کن"); sleep(25); shot(app, "h3-voice")   // آمادگی پنج دقیقه است؛ ادامه در آزمون وب سنجیده می‌شود
        XCTAssertFalse(app.webViews.buttons["نور را لمس کن"].exists, "نور لمس را نگرفت")
    }
}
