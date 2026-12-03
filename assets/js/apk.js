/* apk.js — ponte con l'app Android (android/). Nel browser non fa nulla.
   La WebView non sa scaricare un <a download> né stampare: qui i due casi
   vengono passati all'app, che apre «Salva con nome» e il dialogo di stampa. */
(function () {
  var A = window.KinApk;
  if (!A) return;
  document.documentElement.classList.add("is-apk");

  var MIME = { kin: "application/octet-stream", json: "application/json", ics: "text/calendar", txt: "text/plain" };
  var click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    var nome = this.getAttribute("download");
    if (nome === null || !/^blob:|^data:/.test(this.href)) return click.call(this);
    var ext = (nome.split(".").pop() || "").toLowerCase();
    fetch(this.href).then(function (r) { return r.blob(); }).then(function (b) {
      var fr = new FileReader();
      fr.onload = function () { A.save(nome, MIME[ext] || b.type || "", String(fr.result).split(",")[1] || ""); };
      fr.readAsDataURL(b);
    });
  };
  window.print = function () { A.print(); };
})();
