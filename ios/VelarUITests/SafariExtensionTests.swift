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
        // Safari prepara las listas por su cuenta y puede tardar en aplicarlas: se recarga hasta
        // que corta el rastreador y se anota cuánto ha tardado desde que Velar dijo «3 de 3».
        let start = Date()
        var after = loadTestPage(step: "despues")
        var loads = 1
        while fixed && !after.contains("tracker:blocked") && Date().timeIntervalSince(start) < 180 {
            sleep(5)
            loads += 1
            after = loadTestPage(step: "despues-\(loads)")
        }
        print("VELAR cargas: \(loads), segundos: \(Int(Date().timeIntervalSince(start))), resultado: \(after)")
        if fixed {
            XCTAssertTrue(after.contains("tracker:blocked"), "el rastreador no se bloqueó: \(after)")
            XCTAssertTrue(after.contains("control:ok"), "se bloqueó una petición normal: \(after)")
        } else {
            XCTFail("no se pudo abrir la ventana de la extensión en Safari")
        }
    }

    // MARK: Ajustes

    private func enableExtensionInSettings() {
        // Abrir la app una vez asegura que el sistema ya conoce su extensión.
        let velar = XCUIApplication()
        velar.launch()
        sleep(3)
        record(velar, "app-velar")
        velar.terminate()

        settings.launch()
        record(settings, "ajustes-1-inicio")
        XCTAssertTrue(tap(in: settings, labels: ["Apps"]), "no aparece Apps en Ajustes")
        XCTAssertTrue(tap(in: settings, labels: ["Safari"]), "no aparece Safari")
        record(settings, "ajustes-3-safari")
        XCTAssertTrue(tap(in: settings, labels: ["Extensions"]), "no aparece Extensions")
        var entry = velarEntry(in: settings)
        if !entry.waitForExistence(timeout: 20) {
            // A veces la lista tarda: se sale y se vuelve a entrar una vez.
            record(settings, "ajustes-4-sin-velar")
            settings.navigationBars.buttons.firstMatch.tap()
            sleep(5)
            _ = tap(in: settings, labels: ["Extensions"])
            entry = velarEntry(in: settings)
            _ = entry.waitForExistence(timeout: 20)
        }
        record(settings, "ajustes-4-extensiones")
        guard entry.exists else {
            XCTFail("Velar no sale en la lista de extensiones de Safari")
            return
        }
        press(entry)
        sleep(2)
        record(settings, "ajustes-5-velar")
        let toggle = settings.switches.firstMatch
        if toggle.waitForExistence(timeout: 8) {
            // En iOS 26 el interruptor ocupa toda la fila: hay que tocar su extremo derecho.
            if (toggle.value as? String) != "1" {
                toggle.coordinate(withNormalizedOffset: CGVector(dx: 0.92, dy: 0.5)).tap()
            }
            sleep(2)
            XCTAssertEqual(toggle.value as? String, "1", "la extensión no quedó activada")
        } else {
            XCTFail("no hay interruptor para activar la extensión")
        }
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
        // En simuladores lentos el teclado llega tarde y el primer toque se pierde.
        if !safari.keyboards.firstMatch.waitForExistence(timeout: 10) {
            press(field)
            _ = safari.keyboards.firstMatch.waitForExistence(timeout: 10)
        }
        safari.typeText("\(testPage)?t=\(Int(Date().timeIntervalSince1970))\n")
        let result = safari.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'resultado '")).firstMatch
        _ = result.waitForExistence(timeout: 25)
        record(safari, "safari-\(step)")
        return result.exists ? result.label : ""
    }

    private func dismissSafariIntro() {
        for label in ["Continue", "Not Now", "Close"] {
            // Un aviso puede desaparecer solo entre la comprobación y el toque: se toca por
            // coordenadas, que no da error si el botón ya no está.
            let button = safari.buttons[label]
            if button.waitForExistence(timeout: 1) && button.isHittable { _ = pressIfPresent(button) }
        }
    }

    private func fixEverythingFromPopup() -> Bool {
        // El menú donde aparece la extensión cambia de sitio entre versiones de iOS.
        var opened = false
        for (index, name) in ["PageFormatMenuButton", "More"].enumerated() {
            let menu = safari.buttons[name]
            guard menu.waitForExistence(timeout: 3) else { continue }
            press(menu)
            sleep(2)
            var entry = velarEntry(in: safari)
            if !entry.exists && safari.cells.count == 0 && safari.collectionViews.count == 0 {
                // Si el toque corto no abre nada, se prueba con uno algo más largo.
                menu.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).press(forDuration: 0.3)
                sleep(2)
                entry = velarEntry(in: safari)
            }
            record(safari, "safari-menu-\(index + 1)")
            if entry.waitForExistence(timeout: 4) {
                press(entry)
                opened = true
                break
            }
            // Cerrar este menú antes de probar el siguiente.
            safari.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.12)).tap()
            sleep(1)
        }
        guard opened else {
            record(safari, "safari-menu-sin-velar")
            return false
        }
        sleep(4)
        record(safari, "safari-ventana")
        let fix = safari.buttons.matching(NSPredicate(format: "label IN %@",
            ["Fix everything recommended", "Arreglar todo lo recomendado"])).firstMatch
        guard fix.waitForExistence(timeout: 15) else {
            record(safari, "safari-ventana-sin-boton")
            return false
        }
        // Se espera al resultado que enseña Velar, no a un tiempo fijo: el simulador va lento.
        // Si el toque se pierde, el botón sigue activo y se repite; queda anotado en el registro.
        let score = safari.staticTexts.matching(NSPredicate(
            format: "label BEGINSWITH '3 of 3 ' OR label BEGINSWITH '3 de 3 '")).firstMatch
        var taps = 0
        let deadline = Date().addingTimeInterval(150)
        while !score.exists && Date() < deadline {
            if taps < 4 && fix.exists && fix.isEnabled {
                _ = pressIfPresent(fix)
                taps += 1
                print("VELAR toque \(taps) en «Fix everything recommended»")
            }
            _ = score.waitForExistence(timeout: 25)
        }
        record(safari, "safari-arreglado")
        print("VELAR toques: \(taps), protegido: \(score.exists)")
        XCTAssertTrue(score.exists, "Velar no llegó a 3 de 3 tras \(taps) toques")
        let delayNotice = safari.staticTexts.matching(NSPredicate(
            format: "label BEGINSWITH 'Safari can take' OR label BEGINSWITH 'Safari puede tardar'")).firstMatch
        XCTAssertTrue(delayNotice.waitForExistence(timeout: 10), "falta el aviso de que Safari tarda en aplicar los cambios")
        for label in ["Done", "Close"] {
            let button = safari.buttons[label]
            if button.exists && pressIfPresent(button) { break }
        }
        return true
    }

    // MARK: Utilidades

    /// La fila o el botón de Velar: por su identificador o porque su nombre empieza por «Velar».
    private func velarEntry(in app: XCUIApplication) -> XCUIElement {
        let types = [XCUIElement.ElementType.cell, .button, .staticText].map { NSNumber(value: $0.rawValue) }
        return app.descendants(matching: .any).matching(NSPredicate(
            format: "(identifier == 'app.velar.ios.extension' OR label BEGINSWITH 'Velar') AND elementType IN %@", types)).firstMatch
    }

    /// Toca por coordenadas: algunos botones de Safari no admiten el toque normal de accesibilidad.
    /// Para botones de Safari que pueden desaparecer solos justo antes del toque: si ya no
    /// está, devuelve false en vez de hacer fallar la prueba.
    private func pressIfPresent(_ element: XCUIElement) -> Bool {
        guard let frame = try? element.snapshot().frame, !frame.isEmpty else { return false }
        safari.coordinate(withNormalizedOffset: .zero)
            .withOffset(CGVector(dx: frame.midX, dy: frame.midY)).tap()
        return true
    }

    private func press(_ element: XCUIElement) {
        element.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
    }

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
