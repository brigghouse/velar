import XCTest

/// Recoge los nombres reales de los ajustes de iOS en cada idioma de Velar.
/// No comprueba nada: abre Ajustes en cada idioma, entra en las pantallas que cita la guía
/// de la app y guarda el árbol de accesibilidad. Los ajustes tienen identificadores que no
/// cambian con el idioma, así que se puede emparejar cada identificador con su nombre.
final class SettingsLabelsTests: XCTestCase {
    /// Idiomas que se recogen, por ejemplo «de:de_DE,nl:nl_NL». Los pone el flujo de trabajo.
    private var languages: [(code: String, locale: String)] {
        let raw = ProcessInfo.processInfo.environment["VELAR_LANGS"] ?? "es:es_ES,en:en_GB"
        return raw.split(separator: ",").compactMap { item in
            let parts = item.split(separator: ":").map(String.init)
            return parts.count == 2 ? (code: parts[0], locale: parts[1]) : nil
        }
    }

    override func setUp() {
        continueAfterFailure = true
    }

    func testCollectSettingsLabels() {
        for language in languages {
            let settings = XCUIApplication(bundleIdentifier: "com.apple.Preferences")
            settings.launchArguments = ["-AppleLanguages", "(\(language.code))", "-AppleLocale", language.locale]
            settings.launch()
            sleep(2)
            dump(settings, "ajustes-\(language.code)-1-raiz", pages: 3)

            // Privacidad y seguridad, y sus apartados.
            settings.terminate()
            settings.launch()
            if open(settings, ids: ["com.apple.settings.privacyAndSecurity"]) {
                dump(settings, "ajustes-\(language.code)-2-privacidad", pages: 4)
            }

            // Apps, Safari y Avanzado.
            settings.terminate()
            settings.launch()
            if open(settings, ids: ["com.apple.settings.apps"]) {
                dump(settings, "ajustes-\(language.code)-3-apps", pages: 1)
                if open(settings, ids: ["com.apple.mobilesafari"], labels: ["Safari"]) {
                    dump(settings, "ajustes-\(language.code)-4-safari", pages: 6)
                    if open(settings, ids: ["ADVANCED"]) {
                        dump(settings, "ajustes-\(language.code)-5-avanzado", pages: 2)
                    }
                }
            }
            settings.terminate()
        }
    }

    /// Busca un elemento por identificador (o por nombre), deslizando si hace falta, y lo toca.
    private func open(_ app: XCUIApplication, ids: [String], labels: [String] = []) -> Bool {
        let predicate = NSPredicate(format: "identifier IN %@ OR label IN %@", ids, labels)
        for _ in 0..<14 {
            let element = app.descendants(matching: .any).matching(predicate).firstMatch
            if element.exists && element.isHittable {
                element.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
                sleep(2)
                return true
            }
            app.swipeUp()
        }
        XCTFail("no encuentro \(ids) \(labels)")
        return false
    }

    /// Guarda el árbol y una captura de la pantalla actual y de las siguientes al deslizar.
    private func dump(_ app: XCUIApplication, _ name: String, pages: Int) {
        for page in 1...pages {
            let tree = XCTAttachment(string: app.debugDescription)
            tree.name = "\(name)-\(page).txt"
            tree.lifetime = .keepAlways
            add(tree)
            let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
            shot.name = "\(name)-\(page).png"
            shot.lifetime = .keepAlways
            add(shot)
            if page < pages { app.swipeUp() }
        }
    }
}
