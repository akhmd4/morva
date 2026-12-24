import XCTest

final class HafezUITests: Walk {
    func testWalk() {
        continueAfterFailure = false
        let app = XCUIApplication()
        app.launch()
        close(app, "بدون هوش مصنوعی"); sleep(3)
        shot(app, "h1-home")
        tap(app, "فال حافظ"); sleep(2); shot(app, "h2-niyat")
        tap(app, "عشق"); tap(app, "دیوان را بیاور"); sleep(8); shot(app, "h3-book")
        app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.35)).press(forDuration: 2.5); sleep(8); shot(app, "h4-ghazal")
        XCTAssertTrue(app.webViews.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", "غزل")).firstMatch.waitForExistence(timeout: 30), "غزل نیامد")
    }
}
