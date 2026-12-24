import XCTest

final class HafezUITests: Walk {
    func testWalk() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()
        close(app, "بدون هوش مصنوعی"); sleep(3)
        shot(app, "h1-home")
        tap(app, "نیت کن، غزلت را بگیر"); sleep(4); shot(app, "h2-shop")
        XCTAssertTrue(app.webViews.staticTexts["نیت کن؛ حافظ بخواند"].waitForExistence(timeout: 20), "فروشگاه باز نشد")
    }
}
