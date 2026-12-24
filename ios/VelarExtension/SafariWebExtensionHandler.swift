import SafariServices

/// Punto de entrada nativo que Safari exige a toda extensión web.
/// Velar no usa mensajería nativa: responde vacío y no guarda ni envía nada.
final class SafariWebExtensionHandler: NSObject, NSExtensionRequestHandling {
    func beginRequest(with context: NSExtensionContext) {
        context.completeRequest(returningItems: [], completionHandler: nil)
    }
}
