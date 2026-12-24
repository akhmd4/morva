package com.akhmd4.morva;

import android.app.Activity;

import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.ConsumeParams;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** خرید با Google Play. هیچ خریدی «مصرف» نمی‌شود تا سرور رسید امضاشده‌اش را ثبت کند؛ رسید ناتمام با هر باز شدن دوباره فرستاده می‌شود. */
final class Store {
    interface Out { void send(String json); }
    private final Activity act;
    private final Out out;
    private final BillingClient client;
    private final Map<String, ProductDetails> items = new HashMap<>();
    private final List<Runnable[]> waiting = new ArrayList<>();
    private boolean connecting, ready;

    Store(Activity a, Out o) {
        act = a; out = o;
        client = BillingClient.newBuilder(a).enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()).enableAutoServiceReconnection().setListener((r, list) -> {
            if (r.getResponseCode() == BillingClient.BillingResponseCode.OK && list != null) for (Purchase p : list) push(p, true);
            else if (r.getResponseCode() == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) flush();
            else bought(r.getResponseCode() == BillingClient.BillingResponseCode.USER_CANCELED ? "cancelled" : "failed");
        }).build();
    }
    /** همه چیز روی نخ اصلی؛ اتصال تنها یک بار و پیش از نخستین کار. */
    private void with(Runnable f, Runnable no) {
        act.runOnUiThread(() -> {
            if (ready) { f.run(); return; }
            waiting.add(new Runnable[]{f, no});
            if (connecting) return;
            connecting = true;
            client.startConnection(new BillingClientStateListener() {
                @Override public void onBillingSetupFinished(BillingResult r) { act.runOnUiThread(() -> {
                    connecting = false; ready = r.getResponseCode() == BillingClient.BillingResponseCode.OK;
                    List<Runnable[]> w = new ArrayList<>(waiting); waiting.clear();
                    for (Runnable[] x : w) if (x[ready ? 0 : 1] != null) x[ready ? 0 : 1].run();
                }); }
                @Override public void onBillingServiceDisconnected() { act.runOnUiThread(() -> connecting = false); }
            });
        });
    }
    void handle(JSONObject b) {
        switch (b.optString("op")) {
            case "load": load(b.optJSONArray("ids")); break;
            case "buy": buy(b.optString("p"), b.optString("a")); break;
            case "flush": flush(); break;
            case "finish": finish(b.optString("id")); break;
            default:
        }
    }
    private void load(JSONArray ids) {
        if (ids == null) return;
        List<QueryProductDetailsParams.Product> q = new ArrayList<>();
        for (int i = 0; i < ids.length(); i++) q.add(QueryProductDetailsParams.Product.newBuilder().setProductId(ids.optString(i)).setProductType(BillingClient.ProductType.INAPP).build());
        with(() -> client.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder().setProductList(q).build(), (r, res) -> act.runOnUiThread(() -> {
            JSONArray a = new JSONArray();
            if (r.getResponseCode() == BillingClient.BillingResponseCode.OK) for (ProductDetails d : res.getProductDetailsList()) {
                ProductDetails.OneTimePurchaseOfferDetails o = d.getOneTimePurchaseOfferDetails();
                if (o == null) continue;
                items.put(d.getProductId(), d);
                try { a.put(new JSONObject().put("id", d.getProductId()).put("price", o.getFormattedPrice()).put("value", o.getPriceAmountMicros() / 1e6)); } catch (Exception ignored) { }
            }
            products(a);
        })), () -> products(new JSONArray()));
    }
    private void products(JSONArray a) { try { out.send(new JSONObject().put("op", "products").put("list", a).toString()); } catch (Exception ignored) { } }
    private void buy(String id, String tag) {
        ProductDetails d = items.get(id);
        ProductDetails.OneTimePurchaseOfferDetails o = d == null ? null : d.getOneTimePurchaseOfferDetails();
        if (o == null || !tag.matches("[0-9a-f-]{36}")) { bought("price"); return; }
        BillingFlowParams.ProductDetailsParams.Builder p = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d);
        if (o.getOfferToken() != null && !o.getOfferToken().isEmpty()) p.setOfferToken(o.getOfferToken());
        with(() -> {
            BillingResult r = client.launchBillingFlow(act, BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(p.build())).setObfuscatedAccountId(tag).build());
            if (r.getResponseCode() == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) flush();
            else if (r.getResponseCode() != BillingClient.BillingResponseCode.OK) bought("failed");
        }, () -> bought("price"));
    }
    void flush() {
        with(() -> client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(), (r, list) -> { for (Purchase p : list) push(p, false); }), null);
    }
    private void push(Purchase p, boolean fresh) {
        if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) { if (fresh) bought("pending"); return; }
        if (p.getPurchaseState() != Purchase.PurchaseState.PURCHASED) return;
        try { out.send(new JSONObject().put("op", "tx").put("id", p.getPurchaseToken()).put("data", p.getOriginalJson()).put("sig", p.getSignature()).toString()); } catch (Exception ignored) { }
    }
    private void finish(String token) {
        if (!token.isEmpty()) with(() -> client.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(token).build(), (r, t) -> { }), null);
    }
    private void bought(String st) { try { out.send(new JSONObject().put("op", "bought").put("st", st).toString()); } catch (Exception ignored) { } }
    void end() { client.endConnection(); }
}
