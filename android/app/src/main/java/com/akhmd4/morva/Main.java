package com.akhmd4.morva;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.util.Base64;
import android.util.Log;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/** پوستهٔ اندروید: صفحه‌ها، کارت‌ها و صداها داخل خود اپ‌اند؛ همان پلی که آیفون دارد (window.webkit.messageHandlers.morva). */
public final class Main extends Activity implements SensorEventListener {
    static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html";
    private static final String API = "https://script.google.com/macros/s/AKfycbzLs0ZfyMacIL5bJ9oXfrTowFPSgnhNyzaOzMicvEIRDzachNvvLoF1ScYVXcRNgtgUow/exec?api=1";
    private static final Map<String, String> MIME = new HashMap<>();
    static {
        String[] m = {"html", "text/html", "js", "text/javascript", "css", "text/css", "webp", "image/webp", "jpg", "image/jpeg", "png", "image/png", "mp3", "audio/mpeg", "woff2", "font/woff2"};
        for (int i = 0; i < m.length; i += 2) MIME.put(m[i], m[i + 1]);
    }
    private FrameLayout root;
    private WebView web;
    private Store store;
    private Vibrator vib;
    private SensorManager sensors;
    private PermissionRequest mic;
    private float tx = 9, ty = 9;
    private volatile String boot = "{}";

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        vib = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
        sensors = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        root = new FrameLayout(this);
        root.setBackgroundResource(R.color.night);
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, in) -> {
            Insets s = in.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(s.left, s.top, s.right, s.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
        setContentView(root);
        store = new Store(this, m -> js("window.MorvaIOS&&MorvaIOS._store(" + m + ")"));
        open();
    }

    private void makeWeb() {
        if (web != null) { root.removeView(web); web.destroy(); }
        web = new WebView(this);
        web.setBackgroundColor(0xFF04081C);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setTextZoom(100);
        WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        web.addJavascriptInterface(new Bridge(), "MorvaNative");
        web.setWebViewClient(new Files());
        web.setWebChromeClient(new WebChromeClient() {
            @Override public void onPermissionRequest(PermissionRequest r) {
                boolean ok = HOST.equals(r.getOrigin().getHost()) && r.getResources().length == 1 && PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r.getResources()[0]);
                if (!ok) { r.deny(); return; }
                if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); return; }
                if (mic != null) mic.deny();
                mic = r;
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 1);
            }
        });
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    }
    @Override public void onRequestPermissionsResult(int code, String[] p, int[] g) {
        if (code != 1 || mic == null) return;
        if (g.length > 0 && g[0] == PackageManager.PERMISSION_GRANTED) mic.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE}); else mic.deny();
        mic = null;
    }

    /** نشان بی‌نام: سرور برای هر نصب یک نشان امضاشده می‌دهد؛ فقط در حافظهٔ خصوصی همین اپ می‌ماند. */
    private SharedPreferences prefs() { return getSharedPreferences("morva", MODE_PRIVATE); }
    private void open() {
        makeWeb();
        new Thread(() -> {
            String t = prefs().getString("token", ""), msg = "";
            if (t.isEmpty()) {
                try {
                    JSONObject j = new JSONObject(post(API, "{\"ios_new\":1,\"os\":\"android\"}"));
                    t = j.optString("token", "");
                    if (t.isEmpty()) msg = j.optString("msg", getString(R.string.bad)); else prefs().edit().putString("token", t).apply();
                } catch (IOException e) { msg = getString(R.string.off); } catch (Exception e) { msg = getString(R.string.bad); }
            }
            try { boot = new JSONObject().put("token", t).put("message", msg).put("bundle", getPackageName()).put("os", "android").toString().replace("<", "\\u003c"); } catch (Exception ignored) { }
            runOnUiThread(() -> { if (!isDestroyed()) web.loadUrl(HOME); });
        }).start();
    }
    private static String post(String url, String body) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(30000); c.setReadTimeout(30000); c.setRequestMethod("POST"); c.setDoOutput(true);
        c.setRequestProperty("Content-Type", "text/plain;charset=utf-8");
        c.getOutputStream().write(body.getBytes(StandardCharsets.UTF_8));
        try (InputStream in = c.getInputStream()) { return new String(all(in), StandardCharsets.UTF_8); } finally { c.disconnect(); }
    }
    private static byte[] all(InputStream in) throws IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536];
        for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n);
        return o.toByteArray();
    }
    private void js(String s) { runOnUiThread(() -> { if (web != null && !isDestroyed()) web.evaluateJavascript(s, null); }); }

    /** همهٔ فایل‌ها از دل اپ؛ هیچ صفحهٔ دیگری در این پنجره باز نمی‌شود. */
    private final class Files extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            String p = String.valueOf(u.getPath()).substring(1), ext = p.substring(p.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT), type = MIME.get(ext);
            try {
                if (type == null || p.contains("..")) throw new IOException(p);
                byte[] d;
                try (InputStream in = getAssets().open("web/" + p)) { d = all(in); }
                if ("html".equals(ext)) d = new String(d, StandardCharsets.UTF_8).replaceFirst("<head>", java.util.regex.Matcher.quoteReplacement("<head><script>window.__MORVA_IOS__=" + boot + ";window.webkit={messageHandlers:{morva:{postMessage:function(o){MorvaNative.post(JSON.stringify(o))}}}};</script>")).getBytes(StandardCharsets.UTF_8);
                Map<String, String> h = new HashMap<>(); h.put("Cache-Control", "no-store"); h.put("Content-Length", String.valueOf(d.length));
                String range = r.getRequestHeaders() == null ? null : r.getRequestHeaders().get("Range");
                if (range != null && range.matches("bytes=\\d+-\\d*")) {
                    String[] q = range.substring(6).split("-", -1); int a = (int) Math.min(Long.parseLong(q[0]), d.length - 1), z = q[1].isEmpty() ? d.length - 1 : (int) Math.min(Long.parseLong(q[1]), d.length - 1);
                    if (z < a) z = a;
                    h.put("Content-Range", "bytes " + a + "-" + z + "/" + d.length); h.put("Content-Length", String.valueOf(z - a + 1)); h.put("Accept-Ranges", "bytes");
                    return new WebResourceResponse(type, null, 206, "Partial Content", h, new ByteArrayInputStream(d, a, z - a + 1));
                }
                return new WebResourceResponse(type, type.startsWith("text/") ? "utf-8" : null, 200, "OK", h, new ByteArrayInputStream(d));
            } catch (IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream(new byte[0])); }
        }
        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (HOST.equals(u.getHost()) && "https".equals(u.getScheme())) return false;
            if (r.hasGesture() && ("https".equals(u.getScheme()) || "mailto".equals(u.getScheme()))) try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
            return true;
        }
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { open(); return true; }
    }

    private final class Bridge {
        @JavascriptInterface public void post(String s) {
            try { JSONObject o = new JSONObject(s); runOnUiThread(() -> handle(o)); } catch (Exception ignored) { }
        }
    }
    private void handle(JSONObject b) {
        if (isDestroyed()) return;
        switch (b.optString("t")) {
            case "hap": buzz(b.optDouble("i", 0.5), b.optString("k", "medium")); break;
            case "share": share(b.optString("s")); break;
            case "file": file(b.optString("b"), b.optString("n")); break;
            case "awake": if (b.optBoolean("on")) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); break;
            case "store": store.handle(b); break;
            case "retry": open(); break;
            case "reset": prefs().edit().remove("token").apply(); open(); break;
            case "log": Log.w("MORVA-JS", b.optString("s")); break;
            default:
        }
    }
    private void buzz(double i, String k) {
        if (vib == null || !vib.hasVibrator()) return;
        double v = Math.min(1, Math.max(0.12, i));
        int ms = (int) Math.round(("soft".equals(k) ? 34 : "heavy".equals(k) ? 42 : "rigid".equals(k) ? 14 : 22) * (0.6 + 0.6 * v));
        vib.vibrate(VibrationEffect.createOneShot(Math.max(8, ms), vib.hasAmplitudeControl() ? (int) Math.max(1, Math.round(255 * v)) : VibrationEffect.DEFAULT_AMPLITUDE));
    }
    private void share(String s) {
        if (s.isEmpty()) return;
        startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, s), null));
    }
    /** برگهٔ زرین: فقط JPEG، حداکثر ۶ مگابایت. */
    private void file(String b64, String name) {
        try {
            if (b64.length() > 8_000_000) return;
            byte[] d = Base64.decode(b64, Base64.DEFAULT);
            if (d.length < 4 || (d[0] & 255) != 0xFF || (d[1] & 255) != 0xD8 || (d[2] & 255) != 0xFF) return;
            String n = name.replaceAll("[^A-Za-z0-9-]", ""); n = n.isEmpty() ? "Morva" : n.substring(0, Math.min(20, n.length()));
            File dir = new File(getCacheDir(), "sheet"), f = new File(dir, n + ".jpg");
            if (!dir.isDirectory() && !dir.mkdirs()) return;
            try (FileOutputStream o = new FileOutputStream(f)) { o.write(d); }
            Uri u = FileProvider.getUriForFile(this, "com.akhmd4.morva.files", f);
            Intent i = new Intent(Intent.ACTION_SEND).setType("image/jpeg").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            i.setClipData(android.content.ClipData.newRawUri("", u));
            startActivity(Intent.createChooser(i, null));
        } catch (Exception e) { Log.w("MORVA", "file " + e); }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("(function(){var q=[].slice.call(document.querySelectorAll('.shop .x')).concat([].slice.call(document.querySelectorAll('#b-back'))).filter(function(b){return b.getClientRects().length&&!b.classList.contains('hidden')});if(q.length){q[0].click();return 1}if(/ritual/.test(location.pathname)){location.replace('index.html');return 1}return 0})()", r -> { if (!"1".equals(r)) finish(); });
    }

    /** نور طلا با کج شدن گوشی: فقط روی خود دستگاه؛ چیزی ذخیره یا فرستاده نمی‌شود. */
    @Override protected void onResume() {
        super.onResume(); web.onResume(); store.flush();
        Sensor g = sensors.getDefaultSensor(Sensor.TYPE_GRAVITY);
        if (g != null && Settings.Global.getFloat(getContentResolver(), Settings.Global.ANIMATOR_DURATION_SCALE, 1f) > 0) sensors.registerListener(this, g, SensorManager.SENSOR_DELAY_UI);
    }
    @Override protected void onPause() { sensors.unregisterListener(this); web.onPause(); super.onPause(); }
    @Override protected void onDestroy() { store.end(); root.removeAllViews(); web.destroy(); web = null; super.onDestroy(); }
    @Override public void onSensorChanged(SensorEvent e) {
        float x = clamp(-e.values[0] / 9.81f * 1.9f), y = clamp((e.values[1] / 9.81f - 0.7f) * -1.7f);
        if (Math.abs(x - tx) + Math.abs(y - ty) < 0.012f) return;
        tx = x; ty = y; js(String.format(Locale.ROOT, "window.MorvaLive&&MorvaLive.tilt(%.3f,%.3f)", x, y));
    }
    @Override public void onAccuracyChanged(Sensor s, int a) { }
    private static float clamp(float v) { return Math.max(-1, Math.min(1, v)); }
}
