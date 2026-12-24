import XCTest

/// Activa la extensión en Ajustes, la abre en Safari y comprueba que bloquea un rastreador.
/// Se ejecuta en el simulador en inglés. En cada paso guarda una captura y el árbol de
/// accesibilidad, para poder corregir la prueba cuando Apple cambia las pantallas.
final class SafariExtensionTests: XCTestCase {
    private let settings = XCUIApplication(bundleIdentifier: "com.apple.Preferences")
    private let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    private var testPage: String {
        ProcessInfo.processInfo.environment["VELAR_TEST_PAGE"] ?? "http://localhost:8765/prueba.html"
    }

    override func setUp() {
        continueAfterFailure = true
    }

    func testExtensionBlocksTrackerInSafari() {
        enableExtensionInSettings()
        let before = loadTestPage(step: "antes")
        XCTAssertTrue(before.contains("control:ok"), "la página de prueba no tiene red: \(before)")
        let fixed = fixEverythingFromPopup()
        let after = loadTestPage(step: "despues")
        if fixed {
            XCTAssertTrue(after.contains("tracker:blocked"), "el rastreador no se bloqueó: \(after)")
            XCTAssertTrue(after.contains("control:ok"), "se bloqueó una petición normal: \(after)")
        } else {
            XCTFail("no se pudo abrir la ventana de la extensión en Safari")
        }
    }

    // MARK: Ajustes

    private func enableExtensionInSettings() {
        settings.launch()
        record(settings, "ajustes-1-inicio")
        XCTAssertTrue(tap(in: settings, labels: ["Apps"]), "no aparece Apps en Ajustes")
        record(settings, "ajustes-2-apps")
        XCTAssertTrue(tap(in: settings, labels: ["Safari"]), "no aparece Safari")
        record(settings, "ajustes-3-safari")
        XCTAssertTrue(tap(in: settings, labels: ["Extensions"]), "no aparece Extensions")
        record(settings, "ajustes-4-extensiones")
        XCTAssertTrue(tap(in: settings, labels: ["Velar"]), "Velar no sale en la lista de extensiones")
        record(settings, "ajustes-5-velar")
        let toggle = settings.switches.firstMatch
        if toggle.waitForExistence(timeout: 5) {
            if (toggle.value as? String) != "1" { toggle.tap() }
        } else {
            XCTFail("no hay interruptor para activar la extensión")
        }
        sleep(1)
        record(settings, "ajustes-6-activada")
    }

    // MARK: Safari

    private func loadTestPage(step: String) -> String {
        safari.launch()
        dismissSafariIntro()
        let candidates: [XCUIElement] = [
            safari.textFields["TabBarItemTitle"],
            safari.buttons["TabBarItemTitle"],
            safari.textFields["Address"],
            safari.textFields["URL"],
            safari.otherElements["TabBarItemTitle"],
            safari.textFields.firstMatch,
        ]
        guard let field = candidates.first(where: { $0.waitForExistence(timeout: 3) }) else {
            record(safari, "safari-\(step)-sin-barra")
            XCTFail("no encuentro la barra de direcciones")
            return ""
        }
        field.tap()
        safari.typeText("\(testPage)?t=\(Int(Date().timeIntervalSince1970))\n")
        let result = safari.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'resultado '")).firstMatch
        _ = result.waitForExistence(timeout: 25)
        record(safari, "safari-\(step)")
        return result.exists ? result.label : ""
    }

    private func dismissSafariIntro() {
        for label in ["Continue", "Not Now", "Close"] {
            let button = safari.buttons[label]
            if button.waitForExistence(timeout: 1) { button.tap() }
        }
    }

    private func fixEverythingFromPopup() -> Bool {
        let menuCandidates: [XCUIElement] = [
            safari.buttons["PageFormatMenuButton"],
            safari.buttons["Page Menu"],
            safari.buttons["ExtensionsButton"],
            safari.buttons["More"],
        ]
        guard let menu = menuCandidates.first(where: { $0.waitForExistence(timeout: 3) }) else {
            record(safari, "safari-sin-menu")
            return false
        }
        menu.tap()
        sleep(1)
        record(safari, "safari-menu")
        let entry = safari.descendants(matching: .any)
            .matching(NSPredicate(format: "label == 'Velar' AND (elementType == %d OR elementType == %d OR elementType == %d)",
                                  XCUIElement.ElementType.button.rawValue,
                                  XCUIElement.ElementType.cell.rawValue,
                                  XCUIElement.ElementType.staticText.rawValue))
            .firstMatch
        guard entry.waitForExistence(timeout: 5) else {
            record(safari, "safari-menu-sin-velar")
            return false
        }
        entry.tap()
        sleep(2)
        record(safari, "safari-ventana")
        let fix = safari.buttons.matching(NSPredicate(format: "label IN %@",
            ["Fix everything recommended", "Arreglar todo lo recomendado"])).firstMatch
        guard fix.waitForExistence(timeout: 10) else {
            record(safari, "safari-ventana-sin-boton")
            return false
        }
        fix.tap()
        sleep(4)
        record(safari, "safari-arreglado")
        for label in ["Done", "Close"] {
            let button = safari.buttons[label]
            if button.exists { button.tap(); break }
        }
        return true
    }

    // MARK: Utilidades

    /// Busca un elemento por etiqueta, deslizando la pantalla si hace falta, y lo toca.
    private func tap(in app: XCUIApplication, labels: [String]) -> Bool {
        let predicate = NSPredicate(format: "label IN %@", labels)
        for _ in 0..<12 {
            for query in [app.cells, app.buttons, app.staticTexts] {
                let element = query.matching(predicate).firstMatch
                if element.exists && element.isHittable {
                    element.tap()
                    sleep(1)
                    return true
                }
            }
            app.swipeUp()
        }
        return false
    }

    private func record(_ app: XCUIApplication, _ name: String) {
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = "\(name).png"
        shot.lifetime = .keepAlways
        add(shot)
        let tree = XCTAttachment(string: app.debugDescription)
        tree.name = "\(name).txt"
        tree.lifetime = .keepAlways
        add(tree)
    }
}
