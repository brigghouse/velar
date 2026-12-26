import Foundation

/// Textos de la app en español, inglés, francés, italiano y portugués.
/// Salen de `ios/textos.mjs`: `tools/build.mjs --ios` genera `textos.json`.
struct TextsFile: Decodable {
    struct GuideCopy: Decodable {
        let title: String
        let path: String
        let why: String
    }

    struct GuideRef: Decodable {
        let id: String
        let group: String
    }

    struct Language: Decodable {
        let ui: [String: String]
        let enableSteps: [String]
        let safariFeatures: [String]
        let groups: [String: String]
        let guides: [String: GuideCopy]
        let limits: [String]
    }

    let groups: [String]
    let guides: [GuideRef]
    let languages: [String: Language]
}

enum Texts {
    static let supported = ["es", "en", "fr", "it", "pt", "ca", "de", "nl", "sv", "pl", "cs", "ro", "tr", "uk", "ru", "ar", "hi", "id", "zh", "ja", "ko"]

    static let isRightToLeft = code == "ar"

    /// Idioma de la app: el primero de los preferidos del iPhone que Velar tenga; si no, inglés.
    static let code: String = {
        for preferred in Locale.preferredLanguages {
            let base = preferred.lowercased().split(whereSeparator: { $0 == "-" || $0 == "_" }).first.map(String.init) ?? ""
            if supported.contains(base) { return base }
        }
        return "en"
    }()

    static let file: TextsFile? = {
        guard let url = Bundle.main.url(forResource: "textos", withExtension: "json"),
              let data = try? Data(contentsOf: url) else { return nil }
        return try? JSONDecoder().decode(TextsFile.self, from: data)
    }()

    static let language: TextsFile.Language? = {
        guard let file = Texts.file else { return nil }
        return file.languages[code] ?? file.languages["en"]
    }()

    static func ui(_ key: String) -> String {
        language?.ui[key] ?? key
    }

    static func progress(done: Int, total: Int) -> String {
        ui("progress")
            .replacingOccurrences(of: "{done}", with: String(done))
            .replacingOccurrences(of: "{total}", with: String(total))
    }
}

struct Guide: Identifiable {
    let id: String
    let group: String
    let title: String
    let path: String
    let why: String
}

struct GuideGroup: Identifiable {
    let id: String
    let title: String
}

enum Content {
    static let enableSteps: [String] = Texts.language?.enableSteps ?? []
    static let safariFeatures: [String] = Texts.language?.safariFeatures ?? []
    static let limits: [String] = Texts.language?.limits ?? []

    static let groups: [GuideGroup] = (Texts.file?.groups ?? []).map { id in
        GuideGroup(id: id, title: Texts.language?.groups[id] ?? id)
    }

    static let guides: [Guide] = (Texts.file?.guides ?? []).compactMap { ref in
        guard let copy = Texts.language?.guides[ref.id] else { return nil }
        return Guide(id: ref.id, group: ref.group, title: copy.title, path: copy.path, why: copy.why)
    }
}

/// Conjunto de identificadores marcados, guardado como texto en UserDefaults.
enum DoneSet {
    static func parse(_ raw: String) -> Set<String> {
        Set(raw.split(separator: ",").map(String.init))
    }

    static func toggled(_ raw: String, id: String, known: Set<String>) -> String {
        var next = parse(raw)
        if next.contains(id) {
            next.remove(id)
        } else {
            next.insert(id)
        }
        return next.intersection(known).sorted().joined(separator: ",")
    }
}
