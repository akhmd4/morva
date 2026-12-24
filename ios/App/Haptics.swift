import CoreHaptics
import UIKit

/// هر ضربه با شدت پیوسته (۰ تا ۱) و جنس خودش؛ چیزی که صفحهٔ وب در آیفون ندارد.
final class Haptics {
    private var engine: CHHapticEngine?
    private let fallback = UIImpactFeedbackGenerator(style: .medium)
    private static let sharp: [String: Float] = ["soft": 0.05, "light": 0.35, "medium": 0.5, "rigid": 0.9, "heavy": 0.2]

    func start() {
        guard CHHapticEngine.capabilitiesForHardware().supportsHaptics else { return }
        if engine == nil {
            engine = try? CHHapticEngine()
            engine?.playsHapticsOnly = true
            engine?.resetHandler = { [weak self] in try? self?.engine?.start() }
        }
        try? engine?.start()
    }
    func hit(_ intensity: Double, _ kind: String) {
        let v = Float(min(1, max(0.12, intensity)))
        guard let e = engine else { fallback.impactOccurred(intensity: CGFloat(v)); return }
        let p = [CHHapticEventParameter(parameterID: .hapticIntensity, value: v), CHHapticEventParameter(parameterID: .hapticSharpness, value: Haptics.sharp[kind] ?? 0.5)]
        let events = [CHHapticEvent(eventType: .hapticTransient, parameters: p, relativeTime: 0), CHHapticEvent(eventType: .hapticContinuous, parameters: p, relativeTime: 0, duration: 0.03 + 0.05 * Double(v))]
        do {
            let player = try e.makePlayer(with: CHHapticPattern(events: events, parameters: []))
            do { try player.start(atTime: 0) } catch { try e.start(); try player.start(atTime: 0) }
        } catch { fallback.impactOccurred(intensity: CGFloat(v)) }
    }
}
