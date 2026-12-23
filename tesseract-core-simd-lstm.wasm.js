// Chargeur léger : le moteur de lecture et son fichier .wasm sont hébergés à côté (fichiers séparés, plus légers)
(function(){
  var u = new URL(self.location.href.replace(/^blob:/, ""));
  var base = u.origin + (/github\.io$/.test(u.hostname) ? "/depenses-land" : "");
  importScripts(base + "/tesseract-core-simd-lstm.js");
  var orig = self.TesseractCore;
  self.TesseractCore = function(m){ m = m || {}; m.locateFile = function(p){ return base + "/" + p; }; return orig(m); };
})();
