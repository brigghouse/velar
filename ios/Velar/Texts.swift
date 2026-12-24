import Foundation

/// Textos de la app en español e inglés, sin servicios externos de traducción.
enum Texts {
    static let spanish: Bool = {
        guard let first = Locale.preferredLanguages.first else { return false }
        return first.lowercased().hasPrefix("es")
    }()

    static func pick(_ es: String, _ en: String) -> String {
        spanish ? es : en
    }
}

struct Guide: Identifiable {
    let id: String
    let title: String
    let path: String
    let why: String
}

enum Content {
    static let enableSteps: [String] = [
        Texts.pick("Abre Ajustes y entra en Apps, Safari.", "Open Settings and go to Apps, Safari."),
        Texts.pick("Toca Extensiones y activa Velar.", "Tap Extensions and turn Velar on."),
        Texts.pick(
            "En Safari, toca el botón de la barra de direcciones, luego Gestionar extensiones, y abre Velar.",
            "In Safari, tap the address bar button, then Manage Extensions, and open Velar."
        ),
        Texts.pick(
            "Pulsa «Arreglar todo lo recomendado». Safari aplicará el bloqueo por su cuenta.",
            "Tap “Fix everything recommended”. Safari applies the blocking by itself."
        ),
    ]

    static let guides: [Guide] = [
        Guide(
            id: "crossSite",
            title: Texts.pick("Impedir seguimiento entre sitios", "Prevent Cross-Site Tracking"),
            path: Texts.pick("Ajustes, Apps, Safari", "Settings, Apps, Safari"),
            why: Texts.pick(
                "Evita que la misma empresa te reconozca en webs distintas. Debe estar activado.",
                "Stops the same company recognising you across different sites. It should be on."
            )
        ),
        Guide(
            id: "hideIP",
            title: Texts.pick("Ocultar dirección IP a los rastreadores", "Hide IP Address from Trackers"),
            path: Texts.pick("Ajustes, Apps, Safari, Ocultar dirección IP", "Settings, Apps, Safari, Hide IP Address"),
            why: Texts.pick(
                "Los rastreadores conocidos dejan de ver tu dirección IP.",
                "Known trackers stop seeing your IP address."
            )
        ),
        Guide(
            id: "fingerprint",
            title: Texts.pick("Protección avanzada contra rastreo y huella digital", "Advanced Tracking and Fingerprinting Protection"),
            path: Texts.pick("Ajustes, Apps, Safari, Avanzado", "Settings, Apps, Safari, Advanced"),
            why: Texts.pick(
                "Elige «Toda la navegación». Por defecto solo actúa en la navegación privada.",
                "Choose “All Browsing”. By default it only acts in Private Browsing."
            )
        ),
        Guide(
            id: "adMeasurement",
            title: Texts.pick("Medición de anuncios", "Ad measurement"),
            path: Texts.pick("Ajustes, Apps, Safari, Avanzado", "Settings, Apps, Safari, Advanced"),
            why: Texts.pick(
                "Desactívala para que Safari no informe a los anunciantes de si un anuncio funcionó.",
                "Turn it off so Safari does not tell advertisers whether an ad worked."
            )
        ),
        Guide(
            id: "searchSuggestions",
            title: Texts.pick("Sugerencias del buscador", "Search Engine Suggestions"),
            path: Texts.pick("Ajustes, Apps, Safari", "Settings, Apps, Safari"),
            why: Texts.pick(
                "Desactívalas para que lo que tecleas no se envíe letra a letra al buscador.",
                "Turn them off so what you type is not sent letter by letter to the search engine."
            )
        ),
        Guide(
            id: "appTracking",
            title: Texts.pick("Permitir que las apps soliciten rastrearte", "Allow Apps to Request to Track"),
            path: Texts.pick("Ajustes, Privacidad y seguridad, Rastreo", "Settings, Privacy & Security, Tracking"),
            why: Texts.pick(
                "Desactívalo y todas las apps recibirán un «no» sin preguntarte.",
                "Turn it off and every app gets a “no” without asking you."
            )
        ),
        Guide(
            id: "appleAds",
            title: Texts.pick("Anuncios personalizados de Apple", "Apple Personalised Ads"),
            path: Texts.pick("Ajustes, Privacidad y seguridad, Publicidad de Apple", "Settings, Privacy & Security, Apple Advertising"),
            why: Texts.pick(
                "Desactívalos para que Apple no use tus datos para elegir anuncios.",
                "Turn them off so Apple does not use your data to choose ads."
            )
        ),
    ]

    static let limits: [String] = [
        Texts.pick(
            "No oculta tu dirección IP a las webs que visitas. Para eso hace falta una VPN de confianza o Tor.",
            "It does not hide your IP address from the sites you visit. That needs a trustworthy VPN or Tor."
        ),
        Texts.pick(
            "No te hace anónimo frente a alguien que te vigile de forma dirigida.",
            "It does not make you anonymous to someone targeting you."
        ),
        Texts.pick(
            "Solo actúa en Safari. No ve ni bloquea lo que hacen otras apps.",
            "It only acts in Safari. It cannot see or block what other apps do."
        ),
        Texts.pick(
            "No protege lo que tú mismo entregas al iniciar sesión o rellenar formularios.",
            "It does not protect what you hand over yourself when you sign in or fill in forms."
        ),
    ]
}
