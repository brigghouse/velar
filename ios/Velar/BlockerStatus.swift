import SafariServices
import SwiftUI

/// Prepara las reglas del bloqueador nativo desde la app y dice en qué punto está.
/// Si Safari se cierra mientras las compila, iOS deja la lista a medias y el bloqueador no
/// funciona aunque salga encendido; hecho desde aquí, no depende de Safari.
@MainActor
final class BlockerStatus: ObservableObject {
    enum State: String {
        case off, preparing, ready, failed
    }

    static let identifier = "app.velar.ios.bloqueador"
    private static let readyKey = "bloqueador.preparado"

    @Published private(set) var state: State = .off
    private var working = false

    private var version: String {
        let info = Bundle.main.infoDictionary
        return "\(info?["CFBundleShortVersionString"] ?? "")-\(info?["CFBundleVersion"] ?? "")"
    }

    /// Las reglas solo cambian con cada versión de la app, así que se preparan una vez por versión.
    func refresh(force: Bool = false) async {
        guard !working else { return }
        working = true
        defer { working = false }
        let store = UserDefaults.standard
        guard await isEnabled() else {
            store.removeObject(forKey: Self.readyKey)
            state = .off
            return
        }
        if !force && store.string(forKey: Self.readyKey) == version {
            state = .ready
            return
        }
        state = .preparing
        if await reloadWithRetries() {
            store.set(version, forKey: Self.readyKey)
            state = .ready
        } else {
            store.removeObject(forKey: Self.readyKey)
            state = .failed
        }
    }

    private func isEnabled() async -> Bool {
        await withCheckedContinuation { continuation in
            SFContentBlockerManager.getStateOfContentBlocker(withIdentifier: Self.identifier) { state, _ in
                continuation.resume(returning: state?.isEnabled ?? false)
            }
        }
    }

    /// Justo después de encenderlo en Ajustes el primer intento puede fallar aunque el bloqueador
    /// acabe funcionando, así que se reintenta antes de decir que algo va mal.
    private func reloadWithRetries() async -> Bool {
        for pause in [10, 20, 30, 0] {
            if await reload() { return true }
            if pause > 0 { try? await Task.sleep(for: .seconds(pause)) }
        }
        return false
    }

    private func reload() async -> Bool {
        await withCheckedContinuation { continuation in
            SFContentBlockerManager.reloadContentBlocker(withIdentifier: Self.identifier) { error in
                if let error { print("VELAR bloqueador: \(error)") }
                continuation.resume(returning: error == nil)
            }
        }
    }
}

/// Fila con el estado del bloqueador, siempre con palabras y no solo con un color.
struct BlockerStatusRow: View {
    @StateObject private var status = BlockerStatus()
    @Environment(\.scenePhase) private var scenePhase

    private var symbol: String {
        switch status.state {
        case .off: return "circle"
        case .preparing: return "hourglass"
        case .ready: return "checkmark.circle.fill"
        case .failed: return "exclamationmark.triangle"
        }
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Label(Texts.ui("blocker_\(status.state.rawValue)"), systemImage: symbol)
                .font(.subheadline.weight(.semibold))
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityIdentifier("bloqueador-\(status.state.rawValue)")
            if status.state == .failed {
                Button(Texts.ui("blocker_retry")) {
                    Task { await status.refresh(force: true) }
                }
            }
        }
        .onChange(of: scenePhase, initial: true) { _, phase in
            guard phase == .active else { return }
            Task { await status.refresh() }
        }
    }
}
