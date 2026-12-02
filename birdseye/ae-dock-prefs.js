/* DOCK SETTINGS (Anthony, Nov 27 2026, 5:06 PM, showing the Mac's Desktop & Dock panel: "i'd like some of these setting available
   in our dock"; 5:09 PM: "all of it"). The bar already moved to any edge, swelled under the mouse and hid. This adds the rest of what
   fits from the Mac panel, each one remembered in this browser:
     Size · Magnification (Off to Large) · Position · Automatically hide and show · dots under the rooms you have open ·
     your recent rooms beside the bar.
   Open it: right-click the bar (press and hold on a phone), "Bar settings" at the top of More, or the Bar card in Settings.
   One file, the same in every office; the shell loads it. It never rebuilds the bar, it only dresses the one the shell paints. */
(function () {
  if (window.BirdseyeDock) return;
  var KEY = "bs-dock-prefs", DEF = { size: 1, mag: 1.7, auto: false, dots: true, recent: true };
  function load() { var p = {}; try { p = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {} var o = {}; for (var k in DEF) o[k] = (k in p) ? p[k] : DEF[k];
    o.size = Math.max(.8, Math.min(1.35, +o.size || 1)); o.mag = Math.max(1, Math.min(2.2, +o.mag || 1)); return o; }
  var P = load(), H = document.documentElement;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} apply(); }
  var D = window.BirdseyeDock = { get mag() { return P.mag; }, prefs: function () { return load(); }, open: openPanel };
  function BS() { return window.BirdseyeShell || {}; }
  function C() { return window.BIRDSEYE || {}; }
  function dock() { return document.getElementById("bsDock"); }
  function wide() { var b = BS(); return b.wideNow ? b.wideNow() : (window.innerWidth >= 1000); }
  function edge() { var e = "bottom"; ["left", "right", "top"].forEach(function (k) { if (H.classList.contains("bs-dk-" + k)) e = k; }); return wide() ? e : "bottom"; }
  function appId() { return (C().id || location.pathname.split("/").slice(0, -1).join("/") || "hub"); }
  function here() { var b = BS(), f = location.pathname.split("/").pop() || "index.html", k = null; try { k = b.roomForHref ? b.roomForHref(f) : null; } catch (e) {} return k; }

  /* ---------- the look ---------- */
  var st = document.createElement("style"); st.id = "bsDockPrefs";
  st.textContent =
    "#bsDock{zoom:var(--bs-dkz,1)}" +
    "html.bs-dk-left #bsDock.bs-wide,html.bs-dk-right #bsDock.bs-wide{top:calc((var(--bs-toph,64px) + 12px) / var(--bs-dkz,1));bottom:calc(12px / var(--bs-dkz,1))}" +
    /* automatically hide and show: the bar slides off its own edge and comes back when the mouse reaches that edge */
    "html.bs-dk-auto #bsDock{transition:translate .28s cubic-bezier(.3,.8,.3,1),opacity .2s}" +
    "html.bs-dk-auto.bs-dk-away #bsDock{translate:0 calc(100% + 40px);opacity:.01}" +
    "html.bs-dk-auto.bs-dk-away.bs-dk-top #bsDock.bs-wide{translate:0 calc(-100% - 90px)}" +
    "html.bs-dk-auto.bs-dk-away.bs-dk-left #bsDock.bs-wide{translate:calc(-100% - 40px) 0}" +
    "html.bs-dk-auto.bs-dk-away.bs-dk-right #bsDock.bs-wide{translate:calc(100% + 40px) 0}" +
    "#bsDkHot{position:fixed;z-index:49;display:none}html.bs-dk-auto #bsDkHot{display:block}" +
    /* the dot under a room you have open */
    "#bsDock a[data-k]{position:relative}#bsDock .bs-odot{position:absolute;left:50%;bottom:2px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:currentColor;opacity:.85;pointer-events:none}" +
    "html.bs-dk-left #bsDock.bs-wide .bs-odot{left:3px;bottom:50%;margin:0 0 -2px 0}html.bs-dk-right #bsDock.bs-wide .bs-odot{left:auto;right:3px;bottom:50%;margin:0 0 -2px 0}" +
    "html.bs-dk-top #bsDock.bs-wide .bs-odot{bottom:auto;top:2px}" +
    /* recent rooms: a small pod past the end of the bar */
    "#bsDkRecent{position:fixed;z-index:50;display:none;gap:6px;padding:6px;border-radius:18px;background:var(--bs-char,#16202b);border:1px solid rgba(255,255,255,.22);box-shadow:0 8px 24px rgba(0,0,0,.25);transition:opacity .2s}" +
    "#bsDkRecent.on{display:flex}#bsDkRecent.v{flex-direction:column}html.bs-dk-auto.bs-dk-away #bsDkRecent{opacity:0;pointer-events:none}" +
    "#bsDkRecent a{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;color:#fbf6ea;text-decoration:none}#bsDkRecent a:hover{background:rgba(255,255,255,.12)}" +
    "#bsDkRecent a img,#bsDkRecent a svg{width:28px;height:28px;display:block}#bsDkRecent a span{display:none}" +
    ".bs-dkrc{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 12px;padding:0 0 12px;border-bottom:1px solid rgba(128,128,128,.25)}" +
    ".bs-dkrc b{font:700 11px/1 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.7;margin-right:4px}" +
    ".bs-dkrc a{display:inline-flex;gap:6px;align-items:center;padding:6px 10px;border-radius:999px;border:1px solid rgba(128,128,128,.35);font:600 13px/1 system-ui,sans-serif;color:inherit;text-decoration:none;white-space:nowrap}" +
    ".bs-dkrc a img,.bs-dkrc a svg{width:20px;height:20px}.bs-dkrc .bs-dkset{margin-left:auto;cursor:pointer;background:none}" +
    /* the panel: always light, plain words */
    "#bsDkPanel{position:fixed;inset:0;z-index:2147483000;display:none;place-items:center;background:rgba(20,24,30,.38);font:15px/1.4 system-ui,-apple-system,'Segoe UI',sans-serif}#bsDkPanel.on{display:grid}" +
    "#bsDkPanel .bx{width:min(440px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;background:#fffdf8;color:#1d2126;border-radius:20px;border:1px solid #e3dccb;box-shadow:0 24px 70px rgba(0,0,0,.3);padding:18px 18px 14px}" +
    "#bsDkPanel h3{margin:0 0 2px;font:700 20px/1.2 Georgia,'Times New Roman',serif;color:#1d2126}#bsDkPanel .sub{margin:0 0 14px;color:#6a6f76;font-size:13px}" +
    "#bsDkPanel .row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:11px 0;border-top:1px solid #eee7d8}" +
    "#bsDkPanel .row{flex-wrap:nowrap!important}#bsDkPanel .row>span:first-child{flex:1 1 0;min-width:0}#bsDkPanel .sw{flex:0 0 52px!important;width:52px!important;min-width:52px!important;max-width:52px!important;min-height:32px!important;margin:0!important}#bsDkPanel .row.pos{flex-wrap:wrap!important;row-gap:8px}#bsDkPanel .row.pos>span:first-child{flex:1 1 150px}#bsDkPanel .row.pos .seg{flex:0 0 auto}@media(max-width:520px){#bsDkPanel .row.pos>span:first-child{flex:1 1 100%}#bsDkPanel .row.pos .seg{justify-content:flex-start}}#bsDkPanel .row>span{font-weight:600}#bsDkPanel .row small{display:block;font-weight:400;color:#6a6f76;font-size:12.5px;margin-top:2px}" +
    "#bsDkPanel .sl{display:block;padding:11px 0;border-top:1px solid #eee7d8}#bsDkPanel .sl b{display:flex;justify-content:space-between;font-weight:600}#bsDkPanel .sl b i{font-style:normal;font-weight:400;color:#6a6f76}" +
    "#bsDkPanel input[type=range]{width:100%;margin:8px 0 2px;accent-color:#2f6f9f;height:28px}#bsDkPanel .ends{display:flex;justify-content:space-between;color:#6a6f76;font-size:12px}" +
    "#bsDkPanel .sw{flex:none;position:relative;width:52px;height:32px;border-radius:999px;border:0;background:#cfd3d8;cursor:pointer;padding:0;transition:background .15s}" +
    "#bsDkPanel .sw::after{content:'';position:absolute;top:3px;left:3px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:left .15s}" +
    "#bsDkPanel .sw[aria-checked=true]{background:#2f6f9f}#bsDkPanel .sw[aria-checked=true]::after{left:23px}" +
    "#bsDkPanel .seg{display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end}#bsDkPanel .seg button{min-height:36px;padding:0 12px;border-radius:10px;border:1px solid #d9d2c1;background:#fff;color:#1d2126;font:600 13px/1 system-ui,sans-serif;cursor:pointer}" +
    "#bsDkPanel .seg button[aria-pressed=true]{background:#1d2126;color:#fff;border-color:#1d2126}" +
    "#bsDkPanel .ft{display:flex;justify-content:space-between;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid #eee7d8}" +
    "#bsDkPanel .ft button{min-height:42px;padding:0 16px;border-radius:12px;border:1px solid #d9d2c1;background:#fff;color:#1d2126;font:600 14px/1 system-ui,sans-serif;cursor:pointer}#bsDkPanel .ft .ok{background:#1d2126;color:#fff;border-color:#1d2126}";
  (document.head || H).appendChild(st);

  /* ---------- apply ---------- */
  var hot = null, pod = null, awayT = 0, inside = false, lastY = 0;
  function away(on) { clearTimeout(awayT); if (!P.auto) { H.classList.remove("bs-dk-away"); return; }
    if (!on) { H.classList.remove("bs-dk-away"); return; }
    awayT = setTimeout(function () { var d = dock(); if (inside || (d && d.contains(document.activeElement)) || document.querySelector(".bs-sheet.on,#bsDkPanel.on")) return; H.classList.add("bs-dk-away"); }, 700); }
  function placeHot() { if (!hot) return; var e = edge(), s = hot.style; s.left = s.right = s.top = s.bottom = s.width = s.height = "";
    if (e === "left") { s.left = "0"; s.top = "0"; s.bottom = "0"; s.width = "8px"; } else if (e === "right") { s.right = "0"; s.top = "0"; s.bottom = "0"; s.width = "8px"; }
    else if (e === "top") { s.left = "0"; s.right = "0"; s.top = "0"; s.height = "8px"; } else { s.left = "0"; s.right = "0"; s.bottom = "0"; s.height = "10px"; } }
  function visits() { var v = []; try { v = JSON.parse(localStorage.getItem("bs-dock-recent:" + appId()) || "[]") || []; } catch (e) {} return v; }
  function opened() { var v = []; try { v = JSON.parse(sessionStorage.getItem("bs-dock-open:" + appId()) || "[]") || []; } catch (e) {} return v; }
  function note() { var k = here(); if (!k) return; var v = visits().filter(function (x) { return x !== k; }); v.unshift(k); v = v.slice(0, 12);
    try { localStorage.setItem("bs-dock-recent:" + appId(), JSON.stringify(v)); } catch (e) {}
    var o = opened(); if (o.indexOf(k) < 0) { o.push(k); try { sessionStorage.setItem("bs-dock-open:" + appId(), JSON.stringify(o)); } catch (e) {} } }
  function shown(el) { if (!el) return false; var b = BS(); if (b.dockHidden && b.dockHidden(el)) return false; return el.offsetParent !== null || el.getClientRects().length > 0; }
  function recents() { var d = dock(), b = BS(), k0 = here(), out = [];
    visits().forEach(function (k) { if (out.length >= 3 || k === k0) return; var r = b.room ? b.room(k) : null; if (!r || r.hidden === true && !b.canOpen) return;
      try { if (b.canOpen && !b.canOpen(k)) return; } catch (e) {}
      var it = d && d.querySelector('a[data-k="' + k + '"]'); if (it && shown(it)) return; out.push(k); }); return out; }
  function link(k, withName) { var b = BS(), r = b.room(k) || {}, nm = r.short || r.label || k, ic = ""; try { ic = b.icon ? b.icon(k, "bs-dic") : ""; } catch (e) {}
    var a = document.createElement("a"); a.href = b.href ? b.href(k) : (r.href || "#"); a.title = r.label || nm; a.setAttribute("aria-label", "Recent room: " + (r.label || nm)); a.innerHTML = ic + "<span>" + String(nm).replace(/</g, "&lt;") + "</span>"; if (withName) a.className = "nm"; return a; }
  var busy = false;
  function dress() { var d = dock(); if (!d || busy) return; busy = true;
    try {
      d.querySelectorAll(".bs-odot").forEach(function (x) { x.remove(); });
      if (P.dots) { var o = opened(); d.querySelectorAll("a[data-k]").forEach(function (a) { var k = a.getAttribute("data-k"); if (o.indexOf(k) >= 0 && !a.classList.contains("bs-prime")) { var i = document.createElement("i"); i.className = "bs-odot"; i.setAttribute("aria-hidden", "true"); a.appendChild(i); } }); }
      placePod();
    } catch (e) {}
    setTimeout(function () { busy = false; }, 0); }
  function placePod() { var d = dock(); if (!pod) { pod = document.createElement("nav"); pod.id = "bsDkRecent"; pod.setAttribute("aria-label", "Recent rooms"); document.body.appendChild(pod); }
    var ks = (P.recent && wide() && d && !d.classList.contains("hide")) ? recents() : []; pod.innerHTML = ""; pod.classList.remove("on");
    if (!ks.length) return; ks.forEach(function (k) { pod.appendChild(link(k)); });
    var e = edge(), q = d.getBoundingClientRect(), v = e === "left" || e === "right", len = ks.length * 46 + 12, s = pod.style; s.left = s.top = s.right = s.bottom = "";
    pod.classList.toggle("v", v);
    if (v) { if (q.bottom + 8 + len > window.innerHeight - 6) return; s.top = (q.bottom + 8) + "px"; s.left = (q.left + (q.width - 54) / 2) + "px"; }
    else { if (q.right + 8 + len > window.innerWidth - 6) return; s.left = (q.right + 8) + "px"; s.top = (q.top + (q.height - 54) / 2) + "px"; }
    pod.classList.add("on"); }
  function sheetRow() { var sh = document.getElementById("bsSheet"); if (!sh || sh.querySelector(".bs-dkrc")) return;
    var row = document.createElement("div"); row.className = "bs-dkrc", ks = P.recent ? recents() : [];
    if (ks.length) { var b = document.createElement("b"); b.textContent = "Recent"; row.appendChild(b); ks.forEach(function (k) { row.appendChild(link(k, true)); }); row.querySelectorAll("a span").forEach(function (x) { x.style.display = "inline"; }); }
    var g = document.createElement("a"); g.className = "bs-dkset"; g.href = "#"; g.setAttribute("role", "button"); g.textContent = "Bar settings"; g.addEventListener("click", function (ev) { ev.preventDefault(); try { BS().openSheet && BS().openSheet(false); } catch (e) {} openPanel(); }); row.appendChild(g);
    var grab = sh.querySelector("#bsGrab,.bs-grab"); if (grab && grab.parentNode === sh) sh.insertBefore(row, grab.nextSibling); else sh.insertBefore(row, sh.firstChild); row.style.margin = "4px 16px 12px"; }
  function apply() {
    H.style.setProperty("--bs-dkz", String(P.size)); H.classList.toggle("bs-dk-auto", !!P.auto); if (!P.auto) H.classList.remove("bs-dk-away");
    if (!hot) { hot = document.createElement("div"); hot.id = "bsDkHot"; hot.setAttribute("aria-hidden", "true"); document.body.appendChild(hot);
      hot.addEventListener("pointerenter", function () { away(false); }); hot.addEventListener("click", function () { away(false); }); }
    placeHot(); dress(); if (P.auto && !inside) away(true); }

  /* ---------- the panel ---------- */
  var panel = null;
  function openPanel() { if (!panel) { panel = document.createElement("div"); panel.id = "bsDkPanel"; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-label", "Bar settings"); document.body.appendChild(panel);
      panel.addEventListener("click", function (ev) { if (ev.target === panel) closePanel(); var t = ev.target.closest ? ev.target.closest("[data-a]") : null; if (!t) return; var a = t.getAttribute("data-a");
        if (a === "close") return closePanel();
        if (a === "reset") { P = {}; for (var k in DEF) P[k] = DEF[k]; save(); return paintPanel(); }
        if (a === "edge") { try { BS().setDockEdge && BS().setDockEdge(t.getAttribute("data-v")); } catch (e) {} setTimeout(function () { apply(); paintPanel(); }, 60); return; }
        if (a === "auto" || a === "dots" || a === "recent") { P[a] = !P[a]; save(); paintPanel(); } });
      panel.addEventListener("input", function (ev) { var t = ev.target; if (!t.matches || !t.matches("input[type=range]")) return;
        if (t.name === "size") P.size = +t.value; if (t.name === "mag") P.mag = +t.value <= 1.04 ? 1 : +t.value; save(); var o = panel.querySelector('[data-o="' + t.name + '"]'); if (o) o.textContent = t.name === "size" ? pct(P.size) : magWord(P.mag); });
      document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && panel.classList.contains("on")) closePanel(); }); }
    paintPanel(); panel.classList.add("on"); away(false); var f = panel.querySelector("input"); if (f) try { f.focus({ preventScroll: true }); } catch (e) {} }
  function closePanel() { if (panel) panel.classList.remove("on"); if (P.auto) away(true); }
  function pct(v) { return Math.round(v * 100) + "%"; }
  function magWord(v) { return v <= 1.04 ? "Off" : v < 1.45 ? "Small" : v < 1.9 ? "Medium" : "Large"; }
  function sw(a, on, label) { return '<button type="button" class="sw" role="switch" data-a="' + a + '" aria-checked="' + (on ? "true" : "false") + '" aria-label="' + label + '"></button>'; }
  function paintPanel() { var e = edge(), w = wide();
    panel.innerHTML = '<div class="bx"><h3>Bar settings</h3><p class="sub">How the bar of rooms looks and behaves. Saved on this device.</p>' +
      '<label class="sl"><b>Size <i data-o="size">' + pct(P.size) + '</i></b><input type="range" name="size" min="0.8" max="1.35" step="0.05" value="' + P.size + '" aria-label="Size"><span class="ends"><span>Small</span><span>Large</span></span></label>' +
      '<label class="sl"><b>Magnification <i data-o="mag">' + magWord(P.mag) + '</i></b><input type="range" name="mag" min="1" max="2.2" step="0.05" value="' + P.mag + '" aria-label="Magnification"><span class="ends"><span>Off</span><span>Large</span></span><small style="color:#6a6f76;font-size:12.5px">The icons swell under the mouse. On a computer.</small></label>' +
      '<div class="row pos"><span>Position on screen' + (w ? "" : "<small>On a phone the bar stays at the bottom.</small>") + '</span><span class="seg">' + ["left", "bottom", "top", "right"].map(function (k) { return '<button type="button" data-a="edge" data-v="' + k + '" aria-pressed="' + (e === k ? "true" : "false") + '"' + (w ? "" : " disabled") + ">" + k.charAt(0).toUpperCase() + k.slice(1) + "</button>"; }).join("") + "</span></div>" +
      '<div class="row"><span>Automatically hide and show the bar<small>' + (w ? "It slides away. Move the mouse to its edge to bring it back." : "It slides away when you scroll down and comes back when you scroll up.") + "</small></span>" + sw("auto", P.auto, "Automatically hide and show the bar") + "</div>" +
      '<div class="row"><span>Show dots for open rooms<small>A dot under each room you have opened this visit.</small></span>' + sw("dots", P.dots, "Show dots for open rooms") + "</div>" +
      '<div class="row"><span>Show recent rooms<small>Your last few rooms that are not on the bar, beside it and at the top of More.</small></span>' + sw("recent", P.recent, "Show recent rooms") + "</div>" +
      '<div class="ft"><button type="button" data-a="reset">Back to the usual</button><button type="button" class="ok" data-a="close">Done</button></div></div>'; }

  /* ---------- wiring ---------- */
  function wire() { var d = dock(); if (!d) return false; if (d.dataset.dkp) return true; d.dataset.dkp = "1";
    note();
    d.addEventListener("contextmenu", function (ev) { ev.preventDefault(); openPanel(); });
    var lp = 0; d.addEventListener("touchstart", function (ev) { clearTimeout(lp); if (ev.target.closest && ev.target.closest(".bs-move")) return; lp = setTimeout(function () { d.dataset.dklp = "1"; openPanel(); }, 650); }, { passive: true });
    ["touchend", "touchmove", "touchcancel"].forEach(function (n) { d.addEventListener(n, function () { clearTimeout(lp); }, { passive: true }); });
    d.addEventListener("click", function (ev) { if (d.dataset.dklp) { delete d.dataset.dklp; ev.preventDefault(); ev.stopPropagation(); } }, true);
    d.addEventListener("pointerenter", function () { inside = true; away(false); }); d.addEventListener("pointerleave", function () { inside = false; away(true); });
    d.addEventListener("focusin", function () { away(false); }); d.addEventListener("focusout", function () { away(true); });
    new MutationObserver(function () { if (!busy) { dress(); } }).observe(d, { childList: true, attributes: true, attributeFilter: ["class"] });
    new MutationObserver(function () { placeHot(); setTimeout(placePod, 320); }).observe(H, { attributes: true, attributeFilter: ["class"] });
    var sh = document.getElementById("bsSheet"); if (sh) new MutationObserver(function () { sheetRow(); }).observe(sh, { childList: true });
    window.addEventListener("resize", function () { placeHot(); placePod(); });
    window.addEventListener("scroll", function () { if (!P.auto || wide()) return; var y = window.scrollY || 0; if (y > lastY + 8 && y > 80) H.classList.add("bs-dk-away"); else if (y < lastY - 8 || y < 40) H.classList.remove("bs-dk-away"); lastY = y; }, { passive: true });
    apply(); setTimeout(apply, 600); return true; }
  /* the bar is painted a moment after the page loads. Watch for it instead of only polling: a tab in the background slows timers to a crawl. */
  var tries = 0; (function go() { if (wire() || ++tries > 80) return; setTimeout(go, 150); })();
  if (!dock()) { try { var seen = new MutationObserver(function () { if (wire()) seen.disconnect(); }); seen.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {} }
  document.addEventListener("DOMContentLoaded", wire); window.addEventListener("load", wire);
  /* the Bar card in Settings: any page can drop <div data-dock-settings></div> and gets the button */
  document.addEventListener("click", function (ev) { var t = ev.target.closest ? ev.target.closest("[data-dock-settings]") : null; if (t) { ev.preventDefault(); openPanel(); } });
})();
