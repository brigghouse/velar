import Foundation

/// Plan de privacidad. Los textos salen de la extensión: `tools/build.mjs --ios`
/// genera `plan.json` a partir de los mismos archivos, para no mantenerlos dos veces.
struct PlanFile: Decodable {
    struct Step: Decodable, Identifiable {
        let id: String
        let area: String
        let link: String?
    }

    struct Copy: Decodable {
        let title: String
        let why: String
        let how: String
    }

    struct Language: Decodable {
        let title: String
        let intro: String
        let how: String
        let open: String
        let areas: [String: String]
        let items: [String: Copy]
    }

    let areas: [String]
    let steps: [Step]
    let links: [String: String]
    /// Un bloque por idioma de la extensión: es, en, fr, it y pt.
    let languages: [String: Language]
}

enum PlanStore {
    static let file: PlanFile? = {
        guard let url = Bundle.main.url(forResource: "plan", withExtension: "json"),
              let data = try? Data(contentsOf: url) else { return nil }
        return try? JSONDecoder().decode(PlanFile.self, from: data)
    }()

    static var language: PlanFile.Language? {
        guard let file else { return nil }
        // La guía de la app está de momento en español e inglés; el plan usa el mismo idioma.
        return file.languages[Texts.spanish ? "es" : "en"] ?? file.languages["en"]
    }

    /// Solo se aceptan enlaces HTTPS de la lista generada.
    static func url(for step: PlanFile.Step) -> URL? {
        guard let key = step.link, let text = file?.links[key], let url = URL(string: text),
              url.scheme == "https" else { return nil }
        return url
    }
}
