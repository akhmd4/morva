import StoreKit

/// خرید با حساب اپل. هیچ خریدی «تمام» نمی‌شود تا سرور رسید امضاشده‌اش را ثبت کند؛ رسید ناتمام با هر باز شدن دوباره فرستاده می‌شود.
@MainActor final class Store {
    private let send: ([String: Any]) -> Void
    private var items: [String: Product] = [:]
    private var updates: Task<Void, Never>?

    init(_ send: @escaping ([String: Any]) -> Void) {
        self.send = send
        updates = Task { [weak self] in for await r in Transaction.updates { self?.push(r) } }
    }
    deinit { updates?.cancel() }

    func handle(_ b: [String: Any]) {
        switch b["op"] as? String {
        case "load": load(b["ids"] as? [String] ?? [])
        case "buy": buy(b["p"] as? String ?? "", b["a"] as? String ?? "")
        case "flush": Task { for await r in Transaction.unfinished { push(r) } }
        case "finish": finish(b["id"] as? String ?? "")
        default: break
        }
    }
    private func load(_ ids: [String]) {
        Task {
            let list = (try? await Product.products(for: ids)) ?? []
            for p in list { items[p.id] = p }
            send(["op": "products", "list": list.map { ["id": $0.id, "price": $0.displayPrice, "value": NSDecimalNumber(decimal: $0.price).doubleValue] as [String: Any] }])
        }
    }
    private func buy(_ id: String, _ tag: String) {
        guard let p = items[id], let u = UUID(uuidString: tag) else { return send(["op": "bought", "st": "price"]) }
        Task {
            do {
                switch try await p.purchase(options: [.appAccountToken(u)]) {
                case .success(let r): push(r)
                case .pending: send(["op": "bought", "st": "pending"])
                default: send(["op": "bought", "st": "cancelled"])
                }
            } catch { send(["op": "bought", "st": "cancelled"]) }
        }
    }
    private func push(_ r: VerificationResult<Transaction>) {
        guard case .verified(let t) = r else { return send(["op": "bought", "st": "cancelled"]) }
        send(["op": "tx", "id": String(t.id), "jws": r.jwsRepresentation])
    }
    private func finish(_ id: String) {
        Task { for await r in Transaction.unfinished where String(r.unsafePayloadValue.id) == id { await r.unsafePayloadValue.finish() } }
    }
}
