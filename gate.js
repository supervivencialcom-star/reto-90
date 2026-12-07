// Pantalla de contraseña de RETO 90: la app solo se carga tras acertar.
(function () {
  var HASH = "fdb85d1184105a6fa52db522f5c9764289c78ae9590c5334b0f07837592db24c";
  var KEY = "reto90_acceso";
  var APP = "./assets/index-B2d6ad_M.js";

  function startApp() {
    var gate = document.getElementById("gate");
    if (gate) gate.remove();
    var s = document.createElement("script");
    s.type = "module";
    s.crossOrigin = "";
    s.src = APP;
    document.head.appendChild(s);
  }

  function sha256(text) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }

  function showGate() {
    var css = document.createElement("style");
    css.textContent =
      "#gate{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;" +
      "background:radial-gradient(circle at 30% 20%,#10b98133,transparent 60%),#0b1220;z-index:99999;" +
      "font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e5e7eb}" +
      "#gate form{width:100%;max-width:340px;text-align:center}" +
      "#gate img{width:96px;height:96px;border-radius:22px;box-shadow:0 10px 30px #0008;margin-bottom:20px}" +
      "#gate h1{font-size:22px;margin:0 0 6px}" +
      "#gate p{font-size:14px;color:#9ca3af;margin:0 0 22px}" +
      "#gate input{width:100%;box-sizing:border-box;padding:14px 16px;font-size:17px;border-radius:12px;" +
      "border:1px solid #334155;background:#111a2e;color:#fff;outline:none}" +
      "#gate input:focus{border-color:#10b981}" +
      "#gate button{width:100%;margin-top:12px;padding:14px;font-size:16px;font-weight:600;border:0;" +
      "border-radius:12px;background:#10b981;color:#062016;cursor:pointer}" +
      "#gate .err{color:#f87171;font-size:14px;min-height:20px;margin-top:12px}" +
      "#gate.shake form{animation:gs .35s}" +
      "@keyframes gs{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}";
    document.head.appendChild(css);

    var gate = document.createElement("div");
    gate.id = "gate";
    gate.innerHTML =
      '<form autocomplete="off">' +
      '<img src="./icons/icon-192.png" alt="">' +
      "<h1>RETO 90</h1>" +
      "<p>Introduce la contraseña para entrar</p>" +
      '<input type="password" placeholder="Contraseña" aria-label="Contraseña" autofocus>' +
      '<button type="submit">Entrar</button>' +
      '<div class="err" role="alert"></div>' +
      "</form>";
    document.body.appendChild(gate);

    var form = gate.querySelector("form");
    var input = gate.querySelector("input");
    var err = gate.querySelector(".err");
    input.focus();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sha256(input.value.trim()).then(function (h) {
        if (h === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (x) {}
          startApp();
        } else {
          err.textContent = "Contraseña incorrecta";
          input.value = "";
          gate.classList.remove("shake");
          void gate.offsetWidth;
          gate.classList.add("shake");
          input.focus();
        }
      });
    });
  }

  var ok = false;
  try { ok = localStorage.getItem(KEY) === HASH; } catch (x) {}
  if (ok) startApp();
  else if (document.body) showGate();
  else document.addEventListener("DOMContentLoaded", showGate);
})();
