import SwiftUI

@main
struct VelarApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView()
                .environment(\.layoutDirection, Texts.isRightToLeft ? .rightToLeft : .leftToRight)
        }
    }
}
