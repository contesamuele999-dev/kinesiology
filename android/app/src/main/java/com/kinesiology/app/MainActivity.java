package com.kinesiology.app;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.CancellationSignal;
import android.os.ParcelFileDescriptor;
import android.print.PageRange;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.util.Base64;
import android.util.Log;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLConnection;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;

/**
 * Guscio Android della web app.
 *
 * Offline: tutti i file dell'app sono dentro l'APK (assets/web) e vengono serviti
 * su https://appassets.androidplatform.net, un'origine sicura: WebCrypto e
 * IndexedDB (l'area pazienti cifrata) funzionano come nel browser.
 *
 * Aggiornamento automatico: a ogni avvio, se c'è rete, si scarica il files.json
 * pubblicato su GitHub Pages e si scaricano SOLO i file cambiati in files/web.
 * Quei file hanno la precedenza su quelli dell'APK. Senza rete non succede
 * niente e l'app usa l'ultima versione scaricata. Se esce un APK nuovo
 * (versionCode più alto in files.json) si propone di scaricarlo.
 */
public class MainActivity extends Activity {
    static final String HOST = "appassets.androidplatform.net";
    static final String START = "https://" + HOST + "/index.html";
    static final String REMOTE = BuildConfig.REMOTE;
    static final int REQ_FILE = 1, REQ_SAVE = 2;

    WebView web;
    File webDir;
    SharedPreferences prefs;
    ValueCallback<Uri[]> fileCb;
    byte[] pendingSave;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        prefs = getSharedPreferences("kin", MODE_PRIVATE);
        webDir = new File(getFilesDir(), "web");
        // APK nuovo installato: i suoi file sono più recenti della copia scaricata.
        if (prefs.getInt("apkCode", -1) != BuildConfig.VERSION_CODE) {
            deleteRec(webDir);
            prefs.edit().putInt("apkCode", BuildConfig.VERSION_CODE).apply();
        }

        FrameLayout root = new FrameLayout(this);
        web = new WebView(this);
        root.addView(web);
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            // Android 15+ disegna sotto le barre di sistema: lasciamo lo spazio.
            root.setOnApplyWindowInsetsListener((v, in) -> {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }

        if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        s.setUserAgentString(s.getUserAgentString() + " KinesiologyApk/" + BuildConfig.VERSION_NAME);
        web.addJavascriptInterface(new Bridge(), "KinApk");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return serve(r.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOST.equals(r.getUrl().getHost())) return false;
                apriFuori(r.getUrl());   // WhatsApp, mailto:, siti esterni
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                boolean img = p.getAcceptTypes().length > 0;
                for (String t : p.getAcceptTypes()) img &= t.startsWith("image/");
                Intent i = new Intent(Intent.ACTION_GET_CONTENT)
                        .addCategory(Intent.CATEGORY_OPENABLE)
                        .setType(img ? "image/*" : "*/*");
                try {
                    startActivityForResult(i, REQ_FILE);
                } catch (ActivityNotFoundException e) {
                    fileCb = null;
                    return false;
                }
                return true;
            }
        });

        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::indietro);
        }
        if (state == null || web.restoreState(state) == null) web.loadUrl(START);
        new Thread(this::checkUpdate, "update").start();
    }

    void indietro() {
        if (web.canGoBack()) web.goBack(); else finish();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() { indietro(); }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    // ---------------------------------------------------------------- file locali

    WebResourceResponse serve(Uri u) {
        if (!HOST.equals(u.getHost())) return null;
        String p = u.getPath();
        if (p == null || p.equals("/")) p = "/index.html";
        p = p.substring(1);
        if (p.contains("..")) return vuoto(404);
        try {
            File f = new File(webDir, p);
            InputStream in = f.isFile() ? new FileInputStream(f) : getAssets().open("web/" + p);
            String m = mime(p);
            WebResourceResponse r = new WebResourceResponse(m, m.startsWith("text/") || m.contains("json") || m.contains("svg") ? "utf-8" : null, in);
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", "no-store");
            r.setResponseHeaders(h);
            return r;
        } catch (IOException e) {
            return vuoto(404);
        }
    }

    static WebResourceResponse vuoto(int code) {
        return new WebResourceResponse("text/plain", "utf-8", code, "Not Found",
                Collections.emptyMap(), new java.io.ByteArrayInputStream(new byte[0]));
    }

    static String mime(String p) {
        String e = p.substring(p.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        switch (e) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "json": return "application/json";
            case "webmanifest": return "application/manifest+json";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "jpg": case "jpeg": return "image/jpeg";
            case "webp": return "image/webp";
            default:
                String g = URLConnection.guessContentTypeFromName(p);
                return g != null ? g : "application/octet-stream";
        }
    }

    // ---------------------------------------------------------------- ponte JS

    /** Chiamato da assets/js/apk.js: salvataggi (backup, export) e stampa. */
    class Bridge {
        @JavascriptInterface
        public void save(String name, String mime, String b64) {
            pendingSave = Base64.decode(b64, Base64.DEFAULT);
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE)
                        .setType(mime == null || mime.isEmpty() ? "application/octet-stream" : mime)
                        .putExtra(Intent.EXTRA_TITLE, name);
                try {
                    startActivityForResult(i, REQ_SAVE);
                } catch (ActivityNotFoundException e) {
                    toast("Nessuna app per salvare il file.");
                }
            });
        }

        @JavascriptInterface
        public void print() {
            runOnUiThread(() -> {
                PrintManager pm = (PrintManager) getSystemService(PRINT_SERVICE);
                pm.print("Kinesiology", new FinePrint(web.createPrintDocumentAdapter("Kinesiology")), null);
            });
        }

        @JavascriptInterface
        public String version() { return BuildConfig.VERSION_NAME + " · " + prefs.getString("webV", "apk"); }
    }

    /** Toglie la classe di stampa quando il dialogo di stampa si chiude. */
    class FinePrint extends PrintDocumentAdapter {
        final PrintDocumentAdapter a;
        FinePrint(PrintDocumentAdapter a) { this.a = a; }
        @Override public void onStart() { a.onStart(); }
        @Override public void onLayout(PrintAttributes o, PrintAttributes n, CancellationSignal c, LayoutResultCallback cb, Bundle b) { a.onLayout(o, n, c, cb, b); }
        @Override public void onWrite(PageRange[] p, ParcelFileDescriptor d, CancellationSignal c, WriteResultCallback cb) { a.onWrite(p, d, c, cb); }
        @Override public void onFinish() {
            a.onFinish();
            web.evaluateJavascript("document.body.classList.remove('pz-printing')", null);
        }
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req == REQ_FILE) {
            if (fileCb != null) fileCb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
            fileCb = null;
        } else if (req == REQ_SAVE) {
            byte[] b = pendingSave;
            pendingSave = null;
            if (res != RESULT_OK || data == null || data.getData() == null || b == null) return;
            try (OutputStream o = getContentResolver().openOutputStream(data.getData())) {
                o.write(b);
                toast("File salvato.");
            } catch (Exception e) {
                toast("Salvataggio non riuscito.");
            }
        }
    }

    void apriFuori(Uri u) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (ActivityNotFoundException e) {
            toast("Nessuna app per aprire questo collegamento.");
        }
    }

    void toast(String t) { Toast.makeText(this, t, Toast.LENGTH_SHORT).show(); }

    // ---------------------------------------------------------------- aggiornamento

    void checkUpdate() {
        try {
            JSONObject r = new JSONObject(http(REMOTE + "files.json?t=" + System.currentTimeMillis()));
            JSONObject apk = r.optJSONObject("apk");
            if (apk != null && apk.optInt("code") > BuildConfig.VERSION_CODE) {
                String oggi = new SimpleDateFormat("yyyyMMdd", Locale.ROOT).format(new Date());
                if (!oggi.equals(prefs.getString("apkAsk", ""))) {
                    prefs.edit().putString("apkAsk", oggi).apply();
                    runOnUiThread(() -> chiediApk(apk.optString("url")));
                }
            }

            JSONObject local = manifest();
            // Solo in avanti: un APK appena compilato può essere più nuovo di Pages.
            if (r.getString("v").equals(local.getString("v")) || r.optLong("t") <= local.optLong("t")) return;

            JSONObject rf = r.getJSONObject("f");
            JSONObject bf = new JSONObject(leggi(getAssets().open("web/files.json"))).getJSONObject("f");
            JSONObject lf = local.getJSONObject("f");
            File stage = new File(getFilesDir(), "web.tmp");
            deleteRec(stage);
            List<String> nuovi = new ArrayList<>(), tolti = new ArrayList<>();
            for (Iterator<String> it = rf.keys(); it.hasNext(); ) {
                String p = it.next(), h = rf.getString(p);
                if (p.contains("..")) continue;
                if (h.equals(bf.optString(p))) { tolti.add(p); continue; }          // uguale all'APK
                if (h.equals(lf.optString(p)) && new File(webDir, p).isFile()) continue; // già scaricato
                scarica(REMOTE + codifica(p), new File(stage, p));
                nuovi.add(p);
            }
            // Tutto scaricato: solo ora si tocca la copia in uso.
            for (String p : nuovi) {
                File d = new File(webDir, p);
                d.getParentFile().mkdirs();
                d.delete();
                if (!new File(stage, p).renameTo(d)) throw new IOException("rename " + p);
            }
            for (String p : tolti) new File(webDir, p).delete();
            webDir.mkdirs();
            File tmp = new File(webDir, "files.json.tmp");
            try (OutputStream o = new FileOutputStream(tmp)) { o.write(r.toString().getBytes(StandardCharsets.UTF_8)); }
            if (!tmp.renameTo(new File(webDir, "files.json"))) throw new IOException("files.json");
            deleteRec(stage);
            prefs.edit().putString("webV", r.getString("v")).apply();
            Log.i("Kin", "aggiornati " + nuovi.size() + " file");
            runOnUiThread(this::chiediRicarica);
        } catch (Exception e) {
            Log.i("Kin", "nessun aggiornamento: " + e);   // offline o Pages irraggiungibile: va bene così
        }
    }

    /** Il files.json in uso: quello scaricato se c'è, altrimenti quello dell'APK. */
    JSONObject manifest() throws Exception {
        File f = new File(webDir, "files.json");
        return new JSONObject(leggi(f.isFile() ? new FileInputStream(f) : getAssets().open("web/files.json")));
    }

    void chiediRicarica() {
        if (isFinishing()) return;
        new AlertDialog.Builder(this)
                .setTitle("App aggiornata")
                .setMessage("È stata scaricata una versione nuova dei contenuti. Ricaricare adesso?\n\nI dati dei pazienti restano dove sono.")
                .setPositiveButton("Ricarica", (d, w) -> web.reload())
                .setNegativeButton("Più tardi", null)
                .show();
    }

    void chiediApk(String url) {
        if (isFinishing() || url.isEmpty()) return;
        new AlertDialog.Builder(this)
                .setTitle("Nuova versione dell'app")
                .setMessage("È disponibile un nuovo APK. Scaricarlo e installarlo ora?\n\nI dati dei pazienti restano: si installa sopra quella attuale.")
                .setPositiveButton("Scarica", (d, w) -> apriFuori(Uri.parse(url)))
                .setNegativeButton("Più tardi", null)
                .show();
    }

    static String codifica(String p) throws IOException {
        StringBuilder b = new StringBuilder();
        for (String seg : p.split("/")) {
            if (b.length() > 0) b.append('/');
            b.append(URLEncoder.encode(seg, "UTF-8").replace("+", "%20"));
        }
        return b.toString();
    }

    static HttpURLConnection apri(String url) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(8000);
        c.setReadTimeout(30000);
        c.setUseCaches(false);
        if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode() + " " + url);
        return c;
    }

    static String http(String url) throws IOException {
        HttpURLConnection c = apri(url);
        try (InputStream in = c.getInputStream()) { return leggi(in); }
    }

    static void scarica(String url, File dest) throws IOException {
        dest.getParentFile().mkdirs();
        HttpURLConnection c = apri(url);
        try (InputStream in = c.getInputStream(); OutputStream o = new FileOutputStream(dest)) {
            byte[] buf = new byte[65536];
            for (int n; (n = in.read(buf)) > 0; ) o.write(buf, 0, n);
        }
    }

    static String leggi(InputStream in) throws IOException {
        try (InputStream i = in) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] buf = new byte[65536];
            for (int n; (n = i.read(buf)) > 0; ) o.write(buf, 0, n);
            return o.toString("UTF-8");
        }
    }

    static void deleteRec(File f) {
        File[] k = f.listFiles();
        if (k != null) for (File c : k) deleteRec(c);
        f.delete();
    }
}
