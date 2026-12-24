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
}
