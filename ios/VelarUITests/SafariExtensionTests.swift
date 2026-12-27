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
        guard fixed else {
            XCTFail("no se pudo abrir la ventana de la extensión en Safari")
            return
        }
        // Dos medidas distintas: Safari ya abierto tras arreglar, y Safari recién arrancado.
        let after = loadTestPage(step: "despues", relaunch: false, wait: 300)
        print("VELAR tras arreglar: \(after)")
        XCTAssertTrue(after.contains("tracker:blocked"), "el rastreador no se bloqueó: \(after)")
        XCTAssertTrue(after.contains("control:ok"), "se bloqueó una petición normal: \(after)")
        for round in 1...2 {
            let cold = loadTestPage(step: "arranque-\(round)", wait: 300)
            print("VELAR Safari recién abierto, \(round): \(cold)")
            XCTAssertTrue(cold.contains("tracker:blocked"), "sin bloqueo tras reabrir Safari: \(cold)")
        }
    }

    /// El bloqueador nativo. Si antes ha corrido la prueba de la extensión, están los dos encendidos,
    /// que es como se usa de verdad.
    func testNativeBlockerFromTheFirstLoad() {
        openExtensionsInSettings()
        // iOS lo enseña con el nombre de la app; el identificador es lo único que lo distingue.
        let row = settings.descendants(matching: .any).matching(identifier: "app.velar.ios.bloqueador").firstMatch
        if !row.waitForExistence(timeout: 40) {
            // En versiones sin identificador, la fila del bloqueador es la que se llama «Velar» a secas.
            record(settings, "ajustes-bloqueador-sin-id")
        }
        let target = row.exists ? row
            : settings.cells.matching(NSPredicate(format: "label == 'Velar'")).firstMatch
        record(settings, "ajustes-bloqueador")
        guard target.exists else {
            XCTFail("el bloqueador nativo no sale en Ajustes")
            return
        }
        // Según la versión, la fila es ya un interruptor o abre una pantalla que lo tiene.
        var toggle = target
        if target.elementType != .switch {
            let inside = target.switches.firstMatch
            if inside.exists {
                toggle = inside
            } else {
                press(target)
                sleep(2)
                toggle = settings.switches.firstMatch
            }
        }
        guard toggle.waitForExistence(timeout: 10) else {
            record(settings, "ajustes-bloqueador-sin-interruptor")
            XCTFail("no hay interruptor para el bloqueador nativo")
            return
        }
        if (toggle.value as? String) != "1" {
            toggle.coordinate(withNormalizedOffset: CGVector(dx: 0.92, dy: 0.5)).tap()
        }
        sleep(3)
        record(settings, "ajustes-bloqueador-activado")
        XCTAssertEqual(toggle.value as? String, "1", "el bloqueador no quedó activado")
        // La app prepara las reglas y avisa cuando están; hasta entonces no se mide nada.
        let velar = XCUIApplication(bundleIdentifier: "app.velar.ios")
        velar.launch()
        let started = Date()
        let ready = velar.descendants(matching: .any).matching(identifier: "bloqueador-ready").firstMatch
        // Un solo gesto corto: con más, la fila del estado se queda por encima de la pantalla.
        velar.swipeUp(velocity: .slow)
        record(velar, "app-bloqueador-preparando")
        let prepared = ready.waitForExistence(timeout: 420)
        for state in ["off", "preparing", "failed"] where velar.descendants(matching: .any)
            .matching(identifier: "bloqueador-\(state)").firstMatch.exists {
            print("VELAR estado que enseña la app: \(state)")
        }
        record(velar, "app-bloqueador")
        print("VELAR bloqueador preparado: \(prepared), segundos: \(Int(Date().timeIntervalSince(started)))")
        XCTAssertTrue(prepared, "la app no dice que el bloqueador esté listo")
        for round in 1...4 {
            let cold = loadTestPage(step: "nativo-\(round)", wait: 300)
            print("VELAR nativo, Safari recién abierto, \(round): \(cold)")
            XCTAssertTrue(cold.contains("tracker:blocked control:ok cargas:1 "), "hubo carga sin bloqueo: \(cold)")
        }
        recordPauseOptions()
    }

    /// Guarda cómo se apagan los bloqueadores en una sola web, para citar bien los nombres de iOS.
    private func recordPauseOptions() {
        let reload = safari.buttons.matching(NSPredicate(format: "identifier == 'ReloadButton' OR label IN {'Reload', 'reload'}")).firstMatch
        if reload.waitForExistence(timeout: 5) {
            reload.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).press(forDuration: 1.5)
            sleep(2)
            record(safari, "safari-pausa-recargar")
            safari.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.12)).tap()
            sleep(1)
        }
        let menu = safari.buttons["PageFormatMenuButton"]
        if menu.waitForExistence(timeout: 5) {
            press(menu)
            sleep(2)
            record(safari, "safari-pausa-menu")
        }
        settings.launch()
        guard tap(in: settings, labels: ["Apps"]), tap(in: settings, labels: ["Safari"]) else { return }
        guard tap(in: settings, labels: ["Content Blockers"]) else {
            record(settings, "ajustes-pausa-sin-bloqueadores")
            return
        }
        record(settings, "ajustes-pausa")
    }

    // MARK: Ajustes

    private func openExtensionsInSettings() {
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
    }

    private func enableExtensionInSettings() {
        openExtensionsInSettings()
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
            // En simuladores lentos el primer toque se pierde a veces.
            if (toggle.value as? String) != "1" {
                toggle.coordinate(withNormalizedOffset: CGVector(dx: 0.92, dy: 0.5)).tap()
                sleep(4)
            }
            XCTAssertEqual(toggle.value as? String, "1", "la extensión no quedó activada")
        } else {
            XCTFail("no hay interruptor para activar la extensión")
        }
        record(settings, "ajustes-6-activada")
    }

    // MARK: Safari

    private func loadTestPage(step: String, relaunch: Bool = true, wait: Int = 0) -> String {
        if relaunch { safari.launch() } else { safari.activate() }
        dismissSafariIntro()
        // La dirección se abre desde el sistema: teclearla perdía letras en simuladores lentos.
        guard let url = URL(string: "\(testPage)?t=\(Int(Date().timeIntervalSince1970))&esperar=\(wait)") else {
            XCTFail("dirección de prueba no válida")
            return ""
        }
        XCUIDevice.shared.system.open(url)
        XCTAssertTrue(safari.wait(for: .runningForeground, timeout: 30), "Safari no se abre con la página de prueba")
        let result = safari.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'resultado '")).firstMatch
        _ = result.waitForExistence(timeout: TimeInterval(wait + 40))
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
            format: "label BEGINSWITH 'Because of a Safari bug' OR label BEGINSWITH 'Por un fallo de Safari'")).firstMatch
        XCTAssertTrue(delayNotice.waitForExistence(timeout: 10), "falta el aviso de los primeros segundos sin protección")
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
        // En Ajustes, «Velar» a secas es el bloqueador nativo; en el menú de Safari es la extensión.
        let byName = app == settings ? "label BEGINSWITH 'Velar:'" : "label BEGINSWITH 'Velar'"
        return app.descendants(matching: .any).matching(NSPredicate(
            format: "(identifier == 'app.velar.ios.extension' OR \(byName)) AND elementType IN %@", types)).firstMatch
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
