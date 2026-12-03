/* Genera files.json: l'elenco dei file dell'app con un'impronta (SHA-1) per
   ciascuno. Lo usa l'APK per aggiornarsi da solo: confronta il files.json
   pubblicato su GitHub Pages con il proprio e scarica solo i file cambiati.

   Va lanciato prima di ogni pubblicazione (push.bat lo fa da solo) e prima
   di ogni build dell'APK (Gradle lo fa da solo).
   Uso: node tools/build_manifest.js */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { execSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
// Solo ciò che serve all'app nel telefono: niente tools/, sync/, android/, PDF.
const INCLUDE = /^(index\.html|privacy\.html|termini\.html|manifest\.webmanifest|assets\/.+)$/;
const TESTO = /\.(html|js|css|json|webmanifest|svg|md|txt)$/;

// Gli stessi file che `git add -A` pubblicherà (tracciati + nuovi non ignorati).
const elenco = execSync("git ls-files --cached --others --exclude-standard", { cwd: ROOT, encoding: "utf8" })
  .split("\n").map((s) => s.trim()).filter((p) => INCLUDE.test(p) && fs.existsSync(path.join(ROOT, p))).sort();

const f = {};
for (const p of elenco) {
  let buf = fs.readFileSync(path.join(ROOT, p));
  // Fine riga normalizzate: con core.autocrlf la copia locale ha CRLF e quella
  // su GitHub LF; senza questo ogni file di testo sembrerebbe sempre cambiato.
  if (TESTO.test(p)) buf = Buffer.from(buf.toString("utf8").replace(/\r\n/g, "\n"), "utf8");
  f[p] = crypto.createHash("sha1").update(buf).digest("hex");
}

const gradle = fs.readFileSync(path.join(ROOT, "android/app/build.gradle.kts"), "utf8");
const code = Number((gradle.match(/versionCode\s*=\s*(\d+)/) || [])[1] || 0);

const v = crypto.createHash("sha1").update(JSON.stringify(f)).digest("hex").slice(0, 12);
const out = {
  v,
  t: Date.now(),  // l'APK si aggiorna solo in avanti (mai a un files.json più vecchio del suo)
  apk: { code, url: "https://github.com/contesamuele999-dev/kinesiology/releases/latest/download/kinesiology.apk" },
  f
};
fs.writeFileSync(path.join(ROOT, "files.json"), JSON.stringify(out, null, 0) + "\n");
console.log("files.json: " + elenco.length + " file, versione " + v + ", apk " + code);
