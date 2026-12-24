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

    static let safariFeatures: [String] = [
        Texts.pick(
            "Bloquea rastreadores, servidores de anuncios y webs con malware o suplantación.",
            "Blocks trackers, ad servers and malware or phishing sites."
        ),
        Texts.pick(
            "Opcional: fuerza HTTPS, quita avisos de cookies y widgets sociales, envía la señal «no vendas mis datos» y limpia las etiquetas de seguimiento de los enlaces.",
            "Optional: forces HTTPS, removes cookie notices and social widgets, sends the “do not sell my data” signal and strips tracking tags from links."
        ),
        Texts.pick(
            "Te enseña qué datos de tu iPhone puede leer cualquier web.",
            "Shows you which facts about your iPhone any website can read."
        ),
        Texts.pick(
            "Puedes poner en pausa cualquier web que deje de funcionar.",
            "You can pause any site that stops working."
        ),
    ]

    static let groups: [GuideGroup] = [
        GuideGroup(id: "safari", title: Texts.pick("Safari", "Safari")),
        GuideGroup(id: "system", title: Texts.pick("Sistema", "System")),
        GuideGroup(id: "apps", title: Texts.pick("Apps", "Apps")),
        GuideGroup(id: "account", title: Texts.pick("Cuenta y dispositivo", "Account and device")),
    ]

    private static let safariPath = Texts.pick("Ajustes, Apps, Safari", "Settings, Apps, Safari")
    private static let safariAdvanced = Texts.pick("Ajustes, Apps, Safari, Avanzado", "Settings, Apps, Safari, Advanced")
    private static let privacyPath = Texts.pick("Ajustes, Privacidad y seguridad", "Settings, Privacy & Security")

    static let guides: [Guide] = [
        Guide(
            id: "crossSite", group: "safari",
            title: Texts.pick("Impedir seguimiento entre sitios", "Prevent Cross-Site Tracking"),
            path: safariPath,
            why: Texts.pick(
                "Evita que la misma empresa te reconozca en webs distintas. Debe estar activado.",
                "Stops the same company recognising you across different sites. It should be on."
            )
        ),
        Guide(
            id: "hideIP", group: "safari",
            title: Texts.pick("Ocultar dirección IP a los rastreadores", "Hide IP Address from Trackers"),
            path: Texts.pick("Ajustes, Apps, Safari, Ocultar dirección IP", "Settings, Apps, Safari, Hide IP Address"),
            why: Texts.pick(
                "Los rastreadores conocidos dejan de ver tu dirección IP.",
                "Known trackers stop seeing your IP address."
            )
        ),
        Guide(
            id: "fingerprint", group: "safari",
            title: Texts.pick("Protección avanzada contra rastreo y huella digital", "Advanced Tracking and Fingerprinting Protection"),
            path: safariAdvanced,
            why: Texts.pick(
                "Elige «Toda la navegación». Por defecto solo actúa en la navegación privada.",
                "Choose “All Browsing”. By default it only acts in Private Browsing."
            )
        ),
        Guide(
            id: "adMeasurement", group: "safari",
            title: Texts.pick("Medición de anuncios", "Ad measurement"),
            path: safariAdvanced,
            why: Texts.pick(
                "Desactívala para que Safari no informe a los anunciantes de si un anuncio funcionó.",
                "Turn it off so Safari does not tell advertisers whether an ad worked."
            )
        ),
        Guide(
            id: "searchSuggestions", group: "safari",
            title: Texts.pick("Sugerencias del buscador", "Search Engine Suggestions"),
            path: safariPath,
            why: Texts.pick(
                "Desactívalas para que lo que tecleas no se envíe letra a letra al buscador.",
                "Turn them off so what you type is not sent letter by letter to the search engine."
            )
        ),
        Guide(
            id: "searchEngine", group: "safari",
            title: Texts.pick("Buscador", "Search Engine"),
            path: Texts.pick("Ajustes, Apps, Safari, Buscador", "Settings, Apps, Safari, Search Engine"),
            why: Texts.pick(
                "Elige uno que no te perfile, como DuckDuckGo. Puedes poner otro distinto para la navegación privada.",
                "Pick one that does not profile you, such as DuckDuckGo. You can set a different one for Private Browsing."
            )
        ),
        Guide(
            id: "fraudWarning", group: "safari",
            title: Texts.pick("Aviso de sitio web fraudulento", "Fraudulent Website Warning"),
            path: safariPath,
            why: Texts.pick(
                "Déjalo activado. Te avisa antes de entrar en una web de suplantación.",
                "Leave it on. It warns you before you open a phishing site."
            )
        ),
        Guide(
            id: "privateLock", group: "safari",
            title: Texts.pick("Bloquear la navegación privada", "Lock Private Browsing"),
            path: safariPath,
            why: Texts.pick(
                "Pide Face ID para ver las pestañas privadas si alguien coge tu iPhone.",
                "Requires Face ID to see private tabs if someone picks up your iPhone."
            )
        ),
        Guide(
            id: "appTracking", group: "system",
            title: Texts.pick("Permitir que las apps soliciten rastrearte", "Allow Apps to Request to Track"),
            path: Texts.pick("Ajustes, Privacidad y seguridad, Rastreo", "Settings, Privacy & Security, Tracking"),
            why: Texts.pick(
                "Desactívalo y todas las apps recibirán un «no» sin preguntarte.",
                "Turn it off and every app gets a “no” without asking you."
            )
        ),
        Guide(
            id: "appleAds", group: "system",
            title: Texts.pick("Anuncios personalizados de Apple", "Apple Personalised Ads"),
            path: Texts.pick("Ajustes, Privacidad y seguridad, Publicidad de Apple", "Settings, Privacy & Security, Apple Advertising"),
            why: Texts.pick(
                "Desactívalos para que Apple no use tus datos para elegir anuncios.",
                "Turn them off so Apple does not use your data to choose ads."
            )
        ),
        Guide(
            id: "analytics", group: "system",
            title: Texts.pick("Análisis y mejoras", "Analytics & Improvements"),
            path: Texts.pick("Ajustes, Privacidad y seguridad, Análisis y mejoras", "Settings, Privacy & Security, Analytics & Improvements"),
            why: Texts.pick(
                "Desactiva el envío de datos de uso del iPhone y de Siri.",
                "Turn off sharing iPhone and Siri usage data."
            )
        ),
        Guide(
            id: "mailPrivacy", group: "system",
            title: Texts.pick("Protección de la privacidad de Mail", "Mail Privacy Protection"),
            path: Texts.pick("Ajustes, Apps, Mail, Protección de la privacidad", "Settings, Apps, Mail, Privacy Protection"),
            why: Texts.pick(
                "Actívala para que quien te escribe no sepa cuándo abres un correo ni desde dónde.",
                "Turn it on so senders cannot tell when you open an email or from where."
            )
        ),
        Guide(
            id: "wifiAddress", group: "system",
            title: Texts.pick("Dirección wifi privada", "Private Wi-Fi Address"),
            path: Texts.pick("Ajustes, Wi-Fi, la «i» de tu red", "Settings, Wi-Fi, the “i” next to your network"),
            why: Texts.pick(
                "Déjala en «Rotatoria» o «Fija» para que las redes no reconozcan tu iPhone por su dirección de fábrica.",
                "Keep it on “Rotating” or “Fixed” so networks cannot recognise your iPhone by its factory address."
            )
        ),
        Guide(
            id: "locationApps", group: "apps",
            title: Texts.pick("Ubicación por app", "Location per app"),
            path: Texts.pick("Ajustes, Privacidad y seguridad, Localización", "Settings, Privacy & Security, Location Services"),
            why: Texts.pick(
                "Deja «Al usar la app» o «Nunca», y quita «Ubicación exacta» donde no haga falta.",
                "Use “While Using” or “Never”, and turn off “Precise Location” where it is not needed."
            )
        ),
        Guide(
            id: "appPermissions", group: "apps",
            title: Texts.pick("Fotos, contactos, micrófono y cámara", "Photos, contacts, microphone and camera"),
            path: privacyPath,
            why: Texts.pick(
                "Repasa cada permiso y quita el acceso a las apps que no lo necesiten. En Fotos, elige «Acceso limitado».",
                "Go through each permission and remove access from apps that do not need it. For Photos, choose “Limited Access”."
            )
        ),
        Guide(
            id: "localNetwork", group: "apps",
            title: Texts.pick("Red local y Bluetooth", "Local Network and Bluetooth"),
            path: privacyPath,
            why: Texts.pick(
                "Con estos permisos una app puede ver qué otros aparatos hay en tu casa. Quítalos si la app no los necesita.",
                "With these permissions an app can see which other devices are in your home. Remove them if the app does not need them."
            )
        ),
        Guide(
            id: "safetyCheck", group: "account",
            title: Texts.pick("Comprobación de seguridad", "Safety Check"),
            path: Texts.pick("Ajustes, Privacidad y seguridad, Comprobación de seguridad", "Settings, Privacy & Security, Safety Check"),
            why: Texts.pick(
                "Revisa con quién compartes ubicación, fotos y accesos, y córtalo de una vez si hace falta.",
                "Review who you share location, photos and access with, and cut it all at once if needed."
            )
        ),
        Guide(
            id: "passcode", group: "account",
            title: Texts.pick("Código de seis cifras o más", "Passcode of six digits or more"),
            path: Texts.pick("Ajustes, Face ID y código", "Settings, Face ID & Passcode"),
            why: Texts.pick(
                "El código protege todo lo demás si pierdes el iPhone. Activa también la protección en caso de robo.",
                "The passcode protects everything else if you lose your iPhone. Turn on Stolen Device Protection too."
            )
        ),
        Guide(
            id: "advancedData", group: "account",
            title: Texts.pick("Protección de datos avanzada de iCloud", "Advanced Data Protection for iCloud"),
            path: Texts.pick("Ajustes, tu nombre, iCloud", "Settings, your name, iCloud"),
            why: Texts.pick(
                "Cifra de extremo a extremo tus copias, fotos y notas. Guarda bien la clave de recuperación: Apple no podrá ayudarte si la pierdes.",
                "Encrypts your backups, photos and notes end to end. Keep the recovery key safe: Apple cannot help if you lose it."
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
