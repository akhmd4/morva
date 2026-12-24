import Foundation
import Security

/// ورود بی‌نام: سرور برای هر نصب یک نشان امضاشده می‌دهد و نشان فقط در Keychain همین گوشی می‌ماند.
enum Session {
    static let api = URL(string: "https://script.google.com/macros/s/AKfycbzLs0ZfyMacIL5bJ9oXfrTowFPSgnhNyzaOzMicvEIRDzachNvvLoF1ScYVXcRNgtgUow/exec?api=1")!
    private static let query: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: Bundle.main.bundleIdentifier ?? "com.akhmd4.morva", kSecAttrAccount as String: "token"]

    static var token: String? {
        var q = query, out: CFTypeRef?
        q[kSecReturnData as String] = true
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let d = out as? Data else { return nil }
        return String(data: d, encoding: .utf8)
    }
    /// پیام به زبان همان اپ؛ در نسخهٔ خارجی زبانِ گوشی.
    private static func say(_ fa: String, _ en: String, _ de: String, _ fr: String) -> String {
        guard Bundle.main.object(forInfoDictionaryKey: "MorvaWeb") as? String == "web-world" else { return fa }
        switch Bundle.main.preferredLocalizations.first?.prefix(2) { case "de": return de; case "fr": return fr; case "fa": return fa; default: return en }
    }
    static func clear() { SecItemDelete(query as CFDictionary) }
    private static func save(_ t: String) {
        clear()
        var q = query
        q[kSecValueData as String] = Data(t.utf8)
        q[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
        SecItemAdd(q as CFDictionary, nil)
    }
    /// نشان موجود یا یک نشان تازه؛ در خطا پیام قابل نمایش برمی‌گردد.
    static func ensure() async -> (token: String, message: String) {
        if let t = token { return (t, "") }
        var r = URLRequest(url: api, timeoutInterval: 30)
        r.httpMethod = "POST"
        r.setValue("text/plain;charset=utf-8", forHTTPHeaderField: "Content-Type")
        r.httpBody = Data("{\"ios_new\":1}".utf8)
        do {
            let (d, _) = try await URLSession.shared.data(for: r)
            let j = try JSONSerialization.jsonObject(with: d) as? [String: Any]
            if let t = j?["token"] as? String { save(t); return (t, "") }
            return ("", j?["msg"] as? String ?? say("سرور پاسخ درستی نداد.", "The server gave no valid answer.", "Der Server hat nicht richtig geantwortet.", "Le serveur n’a pas répondu correctement."))
        } catch { return ("", say("به اینترنت یا سرور نرسیدم.", "No connection to the internet or the server.", "Keine Verbindung zum Internet oder zum Server.", "Pas de connexion à internet ou au serveur.")) }
    }
}
