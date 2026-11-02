/* test_manuali.js — i dati dei manuali dei corsi si disegnano tutti.
   Controlla: id unici, meridiani esistenti, ogni scheda si apre senza
   errori, nessun markup iniettato. Uso: node tools/test_manuali.js */
"use strict";
const path = require("path");
const JS = path.join(__dirname, "..", "assets", "js");
let H = "";
global.window = {};
global.document = { getElementById: () => ({ addEventListener() {}, set innerHTML(v) { H = v; }, get innerHTML() { return H; } }) };
["meridiani_data", "data", "punti_data", "costituzioni_data", "links"].forEach((f) => require(path.join(JS, f + ".js")));
require("fs").readdirSync(path.join(JS, "manuali")).forEach((f) => require(path.join(JS, "manuali", f)));
require(path.join(JS, "manuali.js"));

const L = window.Links, M = window.Manuali;
let ok = 0, ko = 0;
function check(cond, msg) { if (cond) ok++; else { ko++; console.log("✗ " + msg); } }

const idMan = new Set();
window.MANUALI.forEach((m) => {
  check(!idMan.has(m.id), "manuale duplicato " + m.id); idMan.add(m.id);
  const ids = new Set();
  (m.capitoli || []).forEach((c) => (c.schede || []).forEach((s) => {
    check(/^[-a-z0-9]+$/.test(s.id), m.id + ": id non valido «" + s.id + "»");
    check(!ids.has(s.id), m.id + ": scheda duplicata " + s.id); ids.add(s.id);
    check(!!s.titolo, m.id + "/" + s.id + ": manca il titolo");
    (s.meridiani || []).forEach((id) => check(!!L.mer(id), m.id + "/" + s.id + ": meridiano sconosciuto " + id));
    let err = null;
    try { M.show("#man/" + m.id + "/" + s.id); } catch (e) { err = e; }
    check(!err, m.id + "/" + s.id + ": " + (err && err.message));
    check(H.indexOf("<h2>") !== -1 && H.indexOf("<script") === -1, m.id + "/" + s.id + ": rendering anomalo");
  }));
  M.show("#man/" + m.id);
  check(H.indexOf(m.titolo.replace(/&/g, "&amp;")) !== -1, m.id + ": indice del manuale");
});
check(M.perMeridiano("rene").length > 0, "collegamenti inversi dal meridiano Rene");

/* Nessun collegamento rotto: ogni href delle schede porta a qualcosa che esiste
   (scheda, coordinata, punto della mappa compresi i rami, punto d'allarme, costituzione). */
const MER = window.MERIDIANI.meridiani, sigle = new Set();
MER.forEach((m) => (m.nodi || []).concat(m.ramo || []).forEach((n) => n.sigla && sigle.add(m.id + "/" + n.sigla)));
const coord = new Set(window.COORDINATE.map((c) => c.id));
const pa = new Set(window.PUNTI_INDICATORI.punti.map((p) => p.id));
const cost = new Set(window.COSTITUZIONI.costituzioni.map((c) => c.id).concat(window.COSTITUZIONI.biotipi.map((b) => b.id)));
const man = new Set();
window.MANUALI.forEach((m) => { man.add(m.id); m.capitoli.forEach((c) => c.schede.forEach((s) => man.add(m.id + "/" + s.id))); });
function valido(h) {
  let x;
  if ((x = /^#punti\/mer\/([^/]+)(?:\/(.+))?$/.exec(h))) return !!L.mer(x[1]) && (!x[2] || sigle.has(x[1] + "/" + decodeURIComponent(x[2])));
  if ((x = /^#punti\/p\/(.+)$/.exec(h))) return pa.has(decodeURIComponent(x[1]));
  if ((x = /^#\/([^+]+)(?:\+(.+))?$/.exec(h))) return coord.has(x[1]) && (!x[2] || coord.has(x[2]));
  if ((x = /^#cost\/(?:costituzione|biotipo)\/(.+)$/.exec(h))) return cost.has(x[1]);
  if ((x = /^#man\/([-a-z0-9]+)(?:\/([-a-z0-9]+))?$/.exec(h))) return man.has(x[1] + (x[2] ? "/" + x[2] : ""));
  return h === "#punti";
}
const PAG = {};
window.MANUALI.forEach((m) => m.capitoli.forEach((c) => c.schede.forEach((s) => {
  M.show("#man/" + m.id + "/" + s.id); PAG[m.id + "/" + s.id] = H;
  [...H.matchAll(/<a class="x(?:ref|link[^"]*)" href="([^"]+)"/g)].forEach((a) => {
    const h = a[1].replace(/&amp;/g, "&");
    check(valido(h), m.id + "/" + s.id + ": collegamento rotto " + h);
  });
})));

/* Vocabolario fra manuali: i titoli valgono anche fuori dal loro manuale,
   ma il manuale aperto ha la precedenza. */
const tutte = Object.values(PAG).join("\n");
const inMan = (id) => Object.keys(PAG).filter((k) => k.indexOf(id + "/") === 0).map((k) => PAG[k]).join("\n");
check(inMan("basi-vita").indexOf('href="#man/occhi/procedura-meridiani"') !== -1, "Basi della Vita → «Procedura dei meridiani» degli Occhi");
check(inMan("sindromi").indexOf('class="xref" href="#man/atteggiamenti/circuito"') !== -1, "Sindromi: «in circuito» → teoria del circuito");
check(inMan("cuore").indexOf('class="xref" href="#man/cuore/chong-mai"') !== -1, "9 Dolori: «Chong Mai» resta nel proprio manuale");
check(inMan("cuore").indexOf('class="xref" href="#man/basi-vita/chong-mai"') === -1, "9 Dolori: «Chong Mai» non scappa alle Basi della Vita");
check(inMan("occhi").indexOf('class="xref" href="#man/occhi/divergenti-tecnica"') !== -1, "Occhi: «meridiani divergenti» resta negli Occhi");
check(tutte.indexOf('class="xref" href="#punti"') !== -1, "«punto d'allarme» → sezione Punti");
check(/class="xref" href="#man\/occhi\/procedura-generale"/.test(inMan("cuore")) === false, "titolo generico «Procedura generale» non attraversa i manuali");
check(PAG["atteggiamenti/circuito"].indexOf("Citata in") !== -1, "Il circuito: elenco «Citata in»");
check(PAG["cuore/chong-mai"].indexOf('href="#man/basi-vita/chong-mai"') !== -1, "Chong Mai: stesso argomento nelle Basi della Vita");
check(L.autolink("Chapman, ICAK").indexOf("#man/monitoraggio/neurolinfatici") !== -1, "autolink fuori dai manuali: Chapman → neurolinfatici");
check(!!M.rif("monitoraggio", "neurolinfatici") && M.rif("x", "y") === null, "Manuali.rif");
check(M.perTermine("Tai Yang").some((r) => r.href === "#man/neurogastro/tai-yang"), "Manuali.perTermine: livello Tai Yang");

console.log((ko ? "✗" : "✓") + " test_manuali: " + ok + " passati, " + ko + " falliti");
process.exit(ko ? 1 : 0);
