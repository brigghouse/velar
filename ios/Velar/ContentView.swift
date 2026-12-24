import SwiftUI
import UIKit

/// Pantalla única de la app. Explica cómo activar la extensión de Safari y guía
/// por los ajustes de privacidad del iPhone. No hace ninguna petición de red.
struct ContentView: View {
    @AppStorage("doneGuides") private var doneRaw: String = ""

    private var done: Set<String> {
        Set(doneRaw.split(separator: ",").map(String.init))
    }

    private func toggle(_ id: String) {
        var next = done
        if next.contains(id) {
            next.remove(id)
        } else {
            next.insert(id)
        }
        let known = Set(Content.guides.map(\.id))
        doneRaw = next.intersection(known).sorted().joined(separator: ",")
    }

    var body: some View {
        NavigationStack {
            List {
                Section {
                    VStack(alignment: .leading, spacing: 8) {
                        Text(Texts.pick("Tu navegador cuenta más de lo que crees", "Your browser says more about you than you think"))
                            .font(.title.weight(.heavy))
                            .fontWidth(.condensed)
                        Text(Texts.pick(
                            "Velar bloquea rastreadores en Safari y te guía por los ajustes de privacidad del iPhone. Gratis, de código abierto y sin enviar ningún dato.",
                            "Velar blocks trackers in Safari and walks you through the iPhone privacy settings. Free, open source and sends no data anywhere."
                        ))
                        .foregroundStyle(.secondary)
                    }
                    .padding(.vertical, 6)
                }

                Section(Texts.pick("1. Activa Velar en Safari", "1. Turn Velar on in Safari")) {
                    ForEach(Array(Content.enableSteps.enumerated()), id: \.offset) { index, step in
                        HStack(alignment: .firstTextBaseline, spacing: 12) {
                            Text("\(index + 1)")
                                .font(.body.weight(.heavy))
                                .foregroundStyle(Color.accentColor)
                                .frame(width: 20, alignment: .leading)
                            Text(step)
                        }
                    }
                    Button(Texts.pick("Abrir Ajustes", "Open Settings")) {
                        if let url = URL(string: UIApplication.openSettingsURLString) {
                            UIApplication.shared.open(url)
                        }
                    }
                }

                Section {
                    ForEach(Content.guides) { guide in
                        Button {
                            toggle(guide.id)
                        } label: {
                            HStack(alignment: .top, spacing: 12) {
                                Image(systemName: done.contains(guide.id) ? "checkmark.circle.fill" : "circle")
                                    .foregroundStyle(done.contains(guide.id) ? Color.accentColor : Color.secondary)
                                    .imageScale(.large)
                                VStack(alignment: .leading, spacing: 4) {
                                    Text(guide.title).font(.headline).foregroundStyle(Color.primary)
                                    Text(guide.path).font(.caption).foregroundStyle(.secondary)
                                    Text(guide.why).font(.subheadline).foregroundStyle(Color.primary)
                                }
                            }
                            .padding(.vertical, 4)
                        }
                        .accessibilityValue(done.contains(guide.id)
                            ? Texts.pick("Revisado", "Reviewed")
                            : Texts.pick("Pendiente", "Pending"))
                    }
                } header: {
                    Text(Texts.pick("2. Revisa estos ajustes del iPhone", "2. Review these iPhone settings"))
                } footer: {
                    Text(Texts.pick(
                        "iOS no deja que ninguna app lea ni cambie estos ajustes. Márcalos tú cuando los hayas revisado: la marca se guarda solo en este iPhone. Los nombres pueden variar un poco según tu versión de iOS.",
                        "iOS does not let any app read or change these settings. Tick them yourself once reviewed: the tick is stored only on this iPhone. Names may vary slightly with your iOS version."
                    ))
                }

                Section(Texts.pick("De qué no te protege Velar", "What Velar does not protect you from")) {
                    ForEach(Content.limits, id: \.self) { line in
                        Text(line).font(.subheadline)
                    }
                }

                Section {
                    Text(Texts.pick(
                        "Velar no tiene servidores, cuentas ni analítica. Esta app no se conecta a internet.",
                        "Velar has no servers, accounts or analytics. This app does not connect to the internet."
                    ))
                    .font(.footnote)
                    .foregroundStyle(.secondary)
                }
            }
            .navigationTitle("Velar")
        }
    }
}

#Preview {
    ContentView()
}
