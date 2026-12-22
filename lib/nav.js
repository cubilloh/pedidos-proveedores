/* Botones flotantes: volver a Proveedores y subir arriba.
   Aparecen al bajar en la página; se ubican encima de la barra inferior del pedido. */
(function () {
  if (window.__navFlotante) return; window.__navFlotante = true;
  var css = document.createElement("style");
  css.textContent =
    ".navf{position:fixed;right:12px;z-index:35;display:flex;flex-direction:row;gap:8px;" +
    "opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .2s,transform .2s}" +
    ".navf.on{opacity:1;transform:none;pointer-events:auto}" +
    ".navf a,.navf button{display:flex;align-items:center;justify-content:center;gap:6px;min-width:48px;height:48px;" +
    "padding:0 14px;border:0;border-radius:24px;background:rgba(20,20,24,.88);color:#fff;" +
    "font:600 14px/1 -apple-system,system-ui,sans-serif;text-decoration:none;cursor:pointer;" +
    "box-shadow:0 4px 14px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);" +
    "-webkit-tap-highlight-color:transparent}" +
    ".navf button{padding:0;width:48px;font-size:20px}" +
    "@media print{.navf{display:none}}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.className = "navf";
  box.innerHTML = '<a href="../" aria-label="Volver a proveedores">🏠 Proveedores</a>' +
    '<button type="button" aria-label="Subir al inicio">↑</button>';
  function add() { document.body.appendChild(box); place(); }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);

  box.querySelector("button").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: window.scrollY > 2500 ? "auto" : "smooth" });
  });

  function barHeight() {
    var h = 0, els = document.body.children;
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e === box) continue;
      var s = getComputedStyle(e);
      if (s.position === "fixed" && s.display !== "none" && !e.hidden) {
        var r = e.getBoundingClientRect();
        if (r.height > 0 && r.height < 220 && r.bottom >= innerHeight - 2 && r.top > innerHeight / 2) h = Math.max(h, r.height);
      }
    }
    return h;
  }
  function place() {
    box.style.bottom = "calc(" + (barHeight() + 12) + "px + " + (barHeight() ? "0px" : "env(safe-area-inset-bottom,0px)") + ")";
  }
  var tick = false;
  function onScroll() {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      tick = false;
      box.classList.toggle("on", window.scrollY > 400);
      place();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", place);
})();
