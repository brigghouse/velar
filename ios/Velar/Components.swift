import SwiftUI

/// Tira de casillas, como en la extensión: azul lo hecho, amarillo lo pendiente.
struct TallyStrip: View {
    let done: Int
    let total: Int

    var body: some View {
        HStack(spacing: 3) {
            ForEach(0..<max(total, 1), id: \.self) { index in
                Rectangle()
                    .fill(index < done ? Color.accentColor : Color("Marker"))
                    .frame(height: 12)
                    .overlay(Rectangle().stroke(index < done ? Color.accentColor : Color.primary, lineWidth: 1))
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Texts.progress(done: done, total: total))
    }
}

/// Fila con casilla cuadrada. El título pendiente lleva rotulador amarillo.
struct CheckRow<Detail: View>: View {
    let title: String
    let isDone: Bool
    let toggle: () -> Void
    @ViewBuilder let detail: () -> Detail

    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            Button(action: toggle) {
                Image(systemName: isDone ? "checkmark.square.fill" : "square")
                    .font(.title3)
                    .foregroundStyle(isDone ? Color.accentColor : Color.primary)
                    .frame(width: 30, height: 30)
            }
            .buttonStyle(.plain)
            .accessibilityLabel(title)
            .accessibilityValue(isDone ? Texts.ui("done") : Texts.ui("pending"))

            VStack(alignment: .leading, spacing: 5) {
                Text(title)
                    .font(.headline)
                    .foregroundStyle(isDone ? Color.secondary : Color("MarkerInk"))
                    .strikethrough(isDone)
                    .padding(.horizontal, isDone ? 0 : 4)
                    .background(isDone ? Color.clear : Color("Marker"))
                detail()
            }
        }
        .padding(.vertical, 4)
    }
}

struct ProgressHeader: View {
    let title: String
    let done: Int
    let total: Int

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(title)
                .font(.title2.weight(.heavy))
                .fontWidth(.condensed)
            TallyStrip(done: done, total: total)
            Text(Texts.progress(done: done, total: total))
                .font(.subheadline.weight(.semibold))
        }
        .padding(.vertical, 6)
    }
}

extension Text {
    /// Ocupa todo el ancho y todas las líneas que necesite. Si el texto se ajusta a su propio
    /// ancho, la lista puede medirlo con menos líneas de las que luego usa y recortarlo.
    func wrapping() -> some View {
        // Sin separación por sílabas: en alemán la lista medía el texto partiendo palabras y
        // luego lo dibujaba sin partirlas, con una línea de menos.
        typesettingLanguage(Locale.Language(identifier: "en"), isEnabled: Texts.code == "de")
            .lineLimit(nil)
            .multilineTextAlignment(.leading)
            .frame(maxWidth: .infinity, alignment: .leading)
            .fixedSize(horizontal: false, vertical: true)
    }
}
