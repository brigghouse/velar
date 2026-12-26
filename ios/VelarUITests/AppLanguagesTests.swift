import XCTest

/// Abre la app en cada idioma y guarda una captura de sus tres apartados, para revisar que
/// los textos caben. Comprueba también que no queda ninguna clave sin traducir a la vista.
final class AppLanguagesTests: XCTestCase {
    private var languages: [String] {
        let raw = ProcessInfo.processInfo.environment["VELAR_LANGS"] ?? "es,en"
        return raw.split(separator: ",").map(String.init)
    }

    override func setUp() {
        continueAfterFailure = true
    }

    func testAppInEveryLanguage() {
        for code in languages {
            let app = XCUIApplication()
            app.launchArguments = ["-AppleLanguages", "(\(code))"]
            app.launch()
            let tabs = app.tabBars.buttons
            XCTAssertTrue(tabs.firstMatch.waitForExistence(timeout: 30), "la app no abre en \(code)")
            XCTAssertEqual(tabs.count, 3, "apartados en \(code)")
            for index in 0..<min(tabs.count, 3) {
                tabs.element(boundBy: index).tap()
                sleep(1)
                for key in ["heroTitle", "enableTitle", "deviceTitle", "tabPlan", "planError"] {
                    XCTAssertFalse(app.staticTexts[key].exists, "clave \(key) sin traducir en \(code)")
                }
                let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
                shot.name = "app-\(code)-\(index + 1).png"
                shot.lifetime = .keepAlways
                add(shot)
                // En alemán, con las palabras más largas, se mira la lista entera.
                guard code == "de" && index > 0 else { continue }
                for part in 1...5 {
                    app.swipeUp()
                    sleep(1)
                    let more = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
                    more.name = "app-de-\(index + 1)-lista-\(part).png"
                    more.lifetime = .keepAlways
                    add(more)
                }
            }
            app.terminate()
        }
    }
}
