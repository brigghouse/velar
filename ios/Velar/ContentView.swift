import SwiftUI
import UIKit

/// App de Velar para iPhone. Tres apartados: la extensión de Safari,
/// los ajustes del iPhone y el plan de privacidad. No hace ninguna petición de red.
struct ContentView: View {
    var body: some View {
        TabView {
            SafariTab()
                .tabItem { Label("Safari", systemImage: "safari") }
            DeviceTab()
                .tabItem { Label("iPhone", systemImage: "iphone") }
            PlanTab()
                .tabItem { Label(Texts.pick("Plan", "Plan"), systemImage: "checklist") }
        }
    }
}

private struct SafariTab: View {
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

                Section(Texts.pick("Activa Velar en Safari", "Turn Velar on in Safari")) {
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

                Section(Texts.pick("Qué hace en Safari", "What it does in Safari")) {
                    ForEach(Content.safariFeatures, id: \.self) { line in
                        Text(line).font(.subheadline)
                    }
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

private struct DeviceTab: View {
    @AppStorage("doneGuides") private var doneRaw: String = ""

    private var done: Set<String> { DoneSet.parse(doneRaw) }
    private var known: Set<String> { Set(Content.guides.map(\.id)) }

    var body: some View {
        NavigationStack {
            List {
                Section {
                    ProgressHeader(
                        title: Texts.pick("Ajustes del iPhone", "iPhone settings"),
                        done: done.intersection(known).count,
                        total: Content.guides.count
                    )
                } footer: {
                    Text(Texts.pick(
                        "iOS no deja que ninguna app lea ni cambie estos ajustes. Márcalos tú cuando los hayas revisado: la marca se guarda solo en este iPhone. Los nombres pueden variar un poco según tu versión de iOS.",
                        "iOS does not let any app read or change these settings. Tick them yourself once reviewed: the tick is stored only on this iPhone. Names may vary slightly with your iOS version."
                    ))
                }

                ForEach(Content.groups) { group in
                    Section(group.title) {
                        ForEach(Content.guides.filter { $0.group == group.id }) { guide in
                            CheckRow(
                                title: guide.title,
                                isDone: done.contains(guide.id),
                                toggle: { doneRaw = DoneSet.toggled(doneRaw, id: guide.id, known: known) }
                            ) {
                                Text(guide.path).font(.caption).foregroundStyle(.secondary)
                                Text(guide.why).font(.subheadline)
                            }
                        }
                    }
                }

                Section {
                    Button(Texts.pick("Abrir Ajustes", "Open Settings")) {
                        if let url = URL(string: UIApplication.openSettingsURLString) {
                            UIApplication.shared.open(url)
                        }
                    }
                }
            }
            .navigationTitle("iPhone")
        }
    }
}

private struct PlanTab: View {
    @AppStorage("donePlan") private var doneRaw: String = ""

    private var done: Set<String> { DoneSet.parse(doneRaw) }

    var body: some View {
        NavigationStack {
            if let file = PlanStore.file, let texts = PlanStore.language {
                PlanList(file: file, texts: texts, done: done) { id in
                    doneRaw = DoneSet.toggled(doneRaw, id: id, known: Set(file.steps.map(\.id)))
                }
                .navigationTitle(Texts.pick("Plan", "Plan"))
            } else {
                Text(Texts.pick("No se ha podido cargar el plan.", "The plan could not be loaded."))
                    .foregroundStyle(.secondary)
                    .navigationTitle(Texts.pick("Plan", "Plan"))
            }
        }
    }
}

private struct PlanList: View {
    let file: PlanFile
    let texts: PlanFile.Language
    let done: Set<String>
    let toggle: (String) -> Void

    private var known: Set<String> { Set(file.steps.map(\.id)) }

    var body: some View {
        List {
            Section {
                ProgressHeader(title: texts.title, done: done.intersection(known).count, total: file.steps.count)
            } footer: {
                Text(texts.intro)
            }

            ForEach(file.areas, id: \.self) { area in
                Section(texts.areas[area] ?? area) {
                    ForEach(file.steps.filter { $0.area == area }) { step in
                        PlanRow(step: step, copy: texts.items[step.id], texts: texts, isDone: done.contains(step.id)) {
                            toggle(step.id)
                        }
                    }
                }
            }
        }
    }
}

private struct PlanRow: View {
    let step: PlanFile.Step
    let copy: PlanFile.Copy?
    let texts: PlanFile.Language
    let isDone: Bool
    let toggle: () -> Void

    var body: some View {
        CheckRow(title: copy?.title ?? step.id, isDone: isDone, toggle: toggle) {
            Text(copy?.why ?? "").font(.subheadline)
            DisclosureGroup(texts.how) {
                VStack(alignment: .leading, spacing: 8) {
                    Text(copy?.how ?? "").font(.subheadline)
                    if let url = PlanStore.url(for: step) {
                        Link(texts.open, destination: url).font(.subheadline.weight(.semibold))
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .font(.subheadline.weight(.semibold))
        }
    }
}

#Preview {
    ContentView()
}
