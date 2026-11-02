/* Server statico per provare l'app in locale (lo lancia avvia-test-locale.bat).
   Prende il posto di `python -m http.server`, che sotto carico tronca i file
   sopra i 64 KB e lascia l'app a metà. `no-store` evita che il browser tenga
   script vecchi fra una prova e l'altra.
   Uso: node tools/server_locale.js [porta]   (default 8000) */
const http = require("http"), fs = require("fs"), path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.argv[2]) || 8000;
const TIPI = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

http.createServer((req, res) => {
  let file;
  try {
    let u = decodeURIComponent(req.url.split("?")[0]);
    if (u.endsWith("/")) u += "index.html";
    file = path.join(ROOT, u);
  } catch (e) { file = null; }
  if (!file || !file.startsWith(ROOT + path.sep)) { res.writeHead(400); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }); return res.end("Non trovato"); }
    res.writeHead(200, {
      "Content-Type": TIPI[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    res.end(data);
  });
}).on("error", (e) => {
  console.error(e.code === "EADDRINUSE" ? "La porta " + PORT + " è già occupata: chiudi l'altro server o cambia PORT nel .bat." : e.message);
  process.exit(1);
}).listen(PORT, () => console.log("Server su http://localhost:" + PORT + "/ (cartella " + ROOT + ")"));
