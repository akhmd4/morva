import AVFoundation
import CoreMotion
import StoreKit
import UIKit
import UserNotifications
import WebKit

final class MainController: UIViewController, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var web: WKWebView!
    private let haptics = Haptics()
    private lazy var store = Store { [weak self] m in
        guard let d = try? JSONSerialization.data(withJSONObject: m), let j = String(data: d, encoding: .utf8) else { return }
        self?.web.evaluateJavaScript("window.MorvaIOS&&MorvaIOS._store(" + j + ")")
    }
    private let motion = CMMotionManager()
    private var tilt = CGPoint(x: 9, y: 9)
    private let spinner = UIActivityIndicatorView(style: .large)

    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }   // بُر زدن با دو شست، بی بیرون پریدن از اپ

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = UIColor(named: "Night")
        try? AVAudioSession.sharedInstance().setCategory(.playback, options: [.mixWithOthers])   // صدای راهنما با کلید بی‌صدا هم شنیده می‌شود
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(WebFiles(), forURLScheme: "morva")
        c.allowsInlineMediaPlayback = true
        c.mediaTypesRequiringUserActionForPlayback = []
        c.userContentController.add(self, name: "morva")
        web = WKWebView(frame: view.bounds, configuration: c)
        web.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        web.navigationDelegate = self
        web.uiDelegate = self
        web.isOpaque = false
        web.backgroundColor = .clear
        web.scrollView.backgroundColor = .clear
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.allowsLinkPreview = false
        #if DEBUG
        if #available(iOS 16.4, *) { web.isInspectable = true }
        #endif
        view.addSubview(web)
        spinner.color = UIColor(red: 0.96, green: 0.85, blue: 0.55, alpha: 1)
        spinner.center = view.center
        spinner.autoresizingMask = [.flexibleTopMargin, .flexibleBottomMargin, .flexibleLeftMargin, .flexibleRightMargin]
        view.addSubview(spinner)
        haptics.start()
        NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.haptics.start(); self?.light(true) }
        NotificationCenter.default.addObserver(forName: UIApplication.willResignActiveNotification, object: nil, queue: .main) { [weak self] _ in self?.light(false) }
        open()
    }

    /// نورِ طلا و سنگ با کج‌شدن گوشی: فقط جهت جاذبه، روی خود دستگاه؛ چیزی ذخیره یا فرستاده نمی‌شود.
    private func light(_ on: Bool) {
        motion.stopDeviceMotionUpdates()
        guard on, motion.isDeviceMotionAvailable, !UIAccessibility.isReduceMotionEnabled else { return }
        motion.deviceMotionUpdateInterval = 1 / 30
        motion.startDeviceMotionUpdates(to: .main) { [weak self] d, _ in
            guard let self, let g = d?.gravity else { return }
            let p = CGPoint(x: max(-1, min(1, g.x * 1.9)), y: max(-1, min(1, (-g.y - 0.7) * -1.7)))
            guard abs(p.x - self.tilt.x) + abs(p.y - self.tilt.y) > 0.012 else { return }
            self.tilt = p
            self.web.evaluateJavaScript(String(format: "window.MorvaLive&&MorvaLive.tilt(%.3f,%.3f)", p.x, p.y))
        }
    }

    private func open() {
        spinner.startAnimating()
        Task { @MainActor in
            let s = await Session.ensure()
            let d = try! JSONSerialization.data(withJSONObject: ["token": s.token, "message": s.message, "bundle": Bundle.main.bundleIdentifier ?? "", "remind": true])
            let u = web.configuration.userContentController
            u.removeAllUserScripts()
            u.addUserScript(WKUserScript(source: "window.__MORVA_IOS__=" + String(data: d, encoding: .utf8)! + ";", injectionTime: .atDocumentStart, forMainFrameOnly: true))
            web.load(URLRequest(url: URL(string: "morva://app/index.html")!))
        }
    }

    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard m.frameInfo.isMainFrame, m.frameInfo.securityOrigin.protocol == "morva", let b = m.body as? [String: Any], let t = b["t"] as? String else { return }
        switch t {
        case "hap": haptics.hit(b["i"] as? Double ?? 0.5, b["k"] as? String ?? "medium")
        case "share":
            guard let s = b["s"] as? String, !s.isEmpty else { return }
            let a = UIActivityViewController(activityItems: [s], applicationActivities: nil)
            a.popoverPresentationController?.sourceView = view
            present(a, animated: true)
        case "file":   // برگهٔ زرین: فقط JPEG، حداکثر ۶ مگابایت
            guard let s = b["b"] as? String, s.count < 8_000_000, let d = Data(base64Encoded: s), d.starts(with: [0xFF, 0xD8, 0xFF]) else { return }
            let n = String((b["n"] as? String ?? "").filter { $0.isASCII && ($0.isLetter || $0.isNumber || $0 == "-") }.prefix(20))
            let u = FileManager.default.temporaryDirectory.appendingPathComponent((n.isEmpty ? "Morva" : n) + ".jpg")
            guard (try? d.write(to: u, options: .atomic)) != nil else { return }
            let a = UIActivityViewController(activityItems: [u], applicationActivities: nil)
            a.popoverPresentationController?.sourceView = view
            a.completionWithItemsHandler = { [weak self] _, done, _, _ in if done { self?.askRating() } }
            present(a, animated: true)
        case "remind": remind(b)
        case "awake": UIApplication.shared.isIdleTimerDisabled = b["on"] as? Bool ?? false
        case "store": store.handle(b)
        case "retry": open()
        case "reset": Session.clear(); open()
        case "log": NSLog("MORVA-JS %@", String(describing: b["s"] ?? ""))
        default: break
        }
    }

    /// یادآوری فقط به خواست کاربر: اعلان محلیِ همین گوشی. h=0 همه را پاک می‌کند؛ week=0 هر روز، وگرنه همان روز هفته.
    private func remind(_ b: [String: Any]) {
        let c = UNUserNotificationCenter.current(), h = b["h"] as? Int ?? 0
        func answer(_ ok: Bool) { DispatchQueue.main.async { self.web.evaluateJavaScript("window.MorvaIOS&&MorvaIOS._remind(\(ok))") } }
        c.removeAllPendingNotificationRequests()
        guard (6...22).contains(h), let body = b["body"] as? String, !body.isEmpty else { answer(true); return }
        c.requestAuthorization(options: [.alert, .sound]) { ok, _ in
            guard ok else { answer(false); return }
            func add(_ id: String, _ text: String, _ d: DateComponents, _ again: Bool) {
                let n = UNMutableNotificationContent()
                n.body = String(text.prefix(160)); n.sound = .default
                c.add(UNNotificationRequest(identifier: id, content: n, trigger: UNCalendarNotificationTrigger(dateMatching: d, repeats: again)))
            }
            var d = DateComponents(hour: h, minute: 0)
            if let w = b["week"] as? Int, (1...7).contains(w) { d.weekday = w }
            add("morva", body, d, true)
            for (i, x) in ((b["days"] as? [[String]]) ?? []).prefix(8).enumerated() where x.count == 2 {
                let p = x[0].split(separator: "-").compactMap { Int($0) }
                if p.count == 3 { var g = DateComponents(year: p[0], month: p[1], day: p[2], hour: h, minute: 0); g.calendar = Calendar(identifier: .gregorian); add("morva-\(i)", x[1], g, false) }
            }
            answer(true)
        }
    }

    /// درخواست امتیازِ خود اپل، فقط بعد از دومین برگه‌ای که ذخیره یا فرستاده شد؛ هر نسخه یک بار. متن و دکمهٔ اضافه ندارد.
    private func askRating() {
        let d = UserDefaults.standard, v = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
        let n = d.integer(forKey: "sheets") + 1
        d.set(n, forKey: "sheets")
        guard n >= 2, d.string(forKey: "rated") != v, let s = view.window?.windowScene else { return }
        d.set(v, forKey: "rated")
        DispatchQueue.main.asyncAfter(deadline: .now() + 1) { SKStoreReviewController.requestReview(in: s) }
    }

    func webView(_ w: WKWebView, didFinish n: WKNavigation!) { spinner.stopAnimating() }
    func webView(_ w: WKWebView, didFail n: WKNavigation!, withError e: Error) { spinner.stopAnimating() }
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) { open() }
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction, decisionHandler done: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let u = a.request.url else { return done(.cancel) }
        if u.scheme == "morva" || u.scheme == "about" || u.scheme == "blob" { return done(.allow) }
        if u.scheme == "https", a.navigationType == .linkActivated { UIApplication.shared.open(u) }
        done(.cancel)
    }
    /// خودِ iOS یک بار اجازه می‌گیرد؛ پرسش دومِ وب لازم نیست، چون صفحه مال خود اپ است.
    func webView(_ w: WKWebView, requestMediaCapturePermissionFor o: WKSecurityOrigin, initiatedByFrame f: WKFrameInfo, type: WKMediaCaptureType, decisionHandler done: @escaping (WKPermissionDecision) -> Void) {
        done(o.protocol == "morva" && type == .microphone ? .grant : .deny)
    }
}
