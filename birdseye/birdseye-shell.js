/* =============================================================================
   THE BIRDSEYE SHELL — one drop-in, framework-free home screen for every
   Accelerated Operating System. Accelerated Experiences LLC · Oct 11 2026.

   Generalized from Steak n Eggs OS (os.js dock / sheet / glide / grab, birdseye.js
   floor plan + at-a-glance, rooms-standard.js skins) and AE Remote Work OS (the
   original Birdseye, the helper tab on the right edge). Depends on nothing else.

   Driven entirely by one config object, window.BIRDSEYE (see MACHINE.md for the schema):
     brand{name, short, icon, aos, aeMark, version, versionLine, line, store},   versionLine (Oct 16 2026, Anthony): the version on its own line UNDER the name, e.g. "Birdseye Founder 1.0" id, engine, routing,
     home, glanceRoute, houseName, houseNoun, wings[], rooms[], seats{}, defaultSeat,
     figures{}, center(), glance(), needs(), bus(), helper{}, skins, defaultSkin, today()

   Mount:   BirdseyeShell.mount({config, mode:'home'|'room'|'glance', mountEl, active})
   Legacy:  BirdseyeShell.adopt({config, active, content})   — wraps a showroom engine's mount()
            BirdseyeShell.replaceLegacy([selectors])          — hides a legacy topbar/sidebar/mobile bar
   Nothing here sends, spends, publishes or deletes. A figure comes from the system's own
   data or the cell shows its blurb — never an invented number.
   ============================================================================= */
/* THE BIRDSEYE ICON (Anthony, Oct 16 2026): the middle square and the dock's Birdseye button wear the Phoenix — his crimson-and-gold bird — in every system; brand.birdseyeIcon overrides. */
(function () {
  "use strict";
  var BS = window.BirdseyeShell = { version: "1.0" };
  /* THE APP-SHELL SCROLL (Oct 11 2026): on phones and tablets the document never scrolls — the page lives in one
     scroller and the dock, sheet, drawer, toasts and modals stay outside it, so an installed home-screen app's
     bounce can never drag the dock. One shared file beside this one: ae-app-scroll.js. */
  (function () {
    if (window.AEAppScroll || document.getElementById("aeAppScrollJs")) return;
    var me = document.currentScript, src = me && me.src ? me.src.replace(/[^\/]*(\?.*)?$/, "") + "ae-app-scroll.js" : "birdseye/ae-app-scroll.js";
    var s = document.createElement("script"); s.id = "aeAppScrollJs"; s.src = src; (document.head || document.documentElement).appendChild(s);
  })();
  /* THE ICON SKIN MACHINE (Anthony, Oct 20 2026): "not individual switches, actual whole icon skin swipe outs."
     An icon skin swaps EVERY room icon and the system's own product icon at once. House (the drawn library) is the
     default and is never touched. The sets live beside this file: iconsets/sets.json lists the sets this system
     carries in full, and iconsets/<set>/<room key>.webp + os-icon.webp hold the art. A missing file falls back to
     the House icon on its own (data-house). The Phoenix on Birdseye is a mark and never swaps. */
  var ICONBASE = (function () { var me = document.currentScript; return me && me.src ? me.src.replace(/[^\/]*(\?.*)?$/, "") + "iconsets/" : "birdseye/iconsets/"; })();
  BS.iconBase = ICONBASE;
  var C = null, E = null, built = false, mode = "home", active = null, mountEl = null;
  var els = {};

  /* ---------------- tiny helpers ---------------- */
  /* American spelling in everything the shell draws (house rule) — legacy seed text is British in places */
  var US = [[/\blicenc(e|es|ed|ing)\b/g, "licens$1"], [/\bLicenc(e|es|ed|ing)\b/g, "Licens$1"], [/sterilis/g, "steriliz"], [/Sterilis/g, "Steriliz"], [/\benrolment/g, "enrollment"], [/\bEnrolment/g, "Enrollment"],
    [/colour/g, "color"], [/Colour/g, "Color"], [/organis/g, "organiz"], [/recognis/g, "recogniz"], [/authoris/g, "authoriz"], [/Authoris/g, "Authoriz"], [/customis/g, "customiz"], [/\bcentre/g, "center"], [/\bprogramme/g, "program"], [/labelled/g, "labeled"], [/cancelled/g, "canceled"], [/fulfil\b/g, "fulfill"], [/instalment/g, "installment"],
    [/\bCentre/g, "Center"], [/\bProgramme/g, "Program"], [/Organis/g, "Organiz"], [/Recognis/g, "Recogniz"], [/Customis/g, "Customiz"], [/Cancelled/g, "Canceled"], [/cancelling/g, "canceling"], [/Instalment/g, "Installment"],
    [/\bcatalogue/g, "catalog"], [/\bCatalogue/g, "Catalog"], [/behaviour/g, "behavior"], [/Behaviour/g, "Behavior"], [/\bfavour/g, "favor"], [/\bFavour/g, "Favor"], [/\bhonour/g, "honor"], [/\bHonour/g, "Honor"],
    [/\blabour/g, "labor"], [/\bLabour/g, "Labor"], [/judgement/g, "judgment"], [/Judgement/g, "Judgment"], [/\benrol\b/g, "enroll"], [/\benrols\b/g, "enrolls"], [/\bfulfilment/g, "fulfillment"], [/\bFulfilment/g, "Fulfillment"], [/\bfulfils\b/g, "fulfills"],
    [/\bpractis(e|es|ed|ing)\b/g, "practic$1"], [/\banalys(e|ed|ing)\b/g, "analyz$1"], [/travelled/g, "traveled"], [/modelling/g, "modeling"], [/\bdefence/g, "defense"], [/aluminium/g, "aluminum"], [/\bcheque/g, "check"], [/sterilis/gi, function (m) { return m[0] === "S" ? "Steriliz" : "steriliz"; }]];
  function us(s) { s = String(s); for (var i = 0; i < US.length; i++) s = s.replace(US[i][0], US[i][1]); return s.replace(/Custom Color\b/g, "Custom Colour"); }  /* a company's own name keeps its spelling (WHCC) */
  /* attributes (href, src, data-k) keep their exact bytes — americanizing "licences.html" breaks the link */
  function attr(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function esc(s) { return us(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function fnOr(v) { return typeof v === "function" ? v : function () { return v; }; }
  function n(x, one, many) { return x + " " + (x === 1 ? one : (many || one + "s")); }
  BS.n = n;
  BS.money = function (v) { v = Number(v) || 0; return "$" + Math.round(v).toLocaleString("en-US"); };
  BS.pct = function (v, dp) { return (Number(v) || 0).toFixed(dp || 0) + "%"; };
  function isoLocal(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var H = { n: n, money: BS.money, pct: BS.pct, esc: esc, iso: isoLocal,
    /* the system's own "today" — showrooms pin a demo date (E.TODAY); a live house uses the wall clock */
    day: function (E) { return E && E.TODAY instanceof Date ? isoLocal(E.TODAY) : isoLocal(new Date()); },
    /* a KPI out of an engine's kpis() list ({k|label, value|v}) */
    k: function (list, key) { var x = (list || []).filter(function (o) { return o && (o.k === key || o.label === key); })[0]; return x ? (x.value !== undefined ? x.value : x.v) : undefined; },
    cnt: function (a, f) { return (a || []).filter(f || Boolean).length; },
    sum: function (a, f) { return (a || []).reduce(function (s, x) { return s + (Number(f ? f(x) : x) || 0); }, 0); },
    days: function (E, iso) { var t = new Date(H.day(E) + "T12:00:00"), d = new Date(String(iso).slice(0, 10) + "T12:00:00"); return Math.round((d - t) / 86400000); },
    date: function (iso) { if (!iso) return ""; var d = new Date(String(iso).slice(0, 10) + "T12:00:00"); return isNaN(d) ? String(iso) : d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); },
    p: function (c, t) { return c + " " + plur(t, c); },
    hm: function (s) { var p = String(s || "").split(":"); if (p.length < 2) return String(s || ""); var h = +p[0], ap = h >= 12 ? "pm" : "am"; return (h % 12 || 12) + ":" + p[1] + ap; } };
  BS.H = H;
  function bad(v) { return v === undefined || v === null || (typeof v === "number" && !isFinite(v)) || /\b(undefined|NaN|Infinity|Invalid Date|null)\b/.test(String(v)); }
  function data() { try { return E && E.db ? E.db() : null; } catch (e) { return null; } }
  function call(f, a, b) { try { return typeof f === "function" ? f(E, data(), H, a, b) : f; } catch (e) { if (window.console) console.warn("[birdseye]", e); return undefined; } }

  /* ---------------- config ---------------- */
  function room(k) { return (C.rooms || []).filter(function (r) { return r.k === k; })[0] || null; }
  BS.room = function (k) { return room(k); };
  function seatKey() { var s = ls("birdseye:" + C.id + ":seat"); return s && C.seats[s] ? s : (C.defaultSeat && C.seats[C.defaultSeat] ? C.defaultSeat : Object.keys(C.seats)[0]); }
  function seat() { return C.seats[seatKey()] || {}; }
  BS.seat = function () { return seatKey(); };
  BS.setSeat = function (k) { if (!C.seats[k]) return; ls("birdseye:" + C.id + ":seat", k); paintAll(); toast("Now viewing as " + C.seats[k].label + "."); };
  function canOpen(k) { if (k === "__home" || k === "__glance") return true; var s = seat().sees; if (!s || s === "*") return true; return s.indexOf(k) >= 0; }
  BS.canOpen = canOpen;
  function seesMoney() { return seat().money !== false; }
  /* PRIVILEGE: money only reaches seats that hold money. A line carrying a dollar figure never reaches a
     seat with money:false — even if a profile's needs/glance/bus/helper forgot to mark it. */
  var MONEY = /\$\s?\d|\d\s?USD\b/;
  function moneyOK(s) { return seesMoney() || !MONEY.test(String(s == null ? "" : s)); }
  BS.moneyOK = moneyOK;
  /* the legacy dashboard under the plan is the owner's full picture: only an all-rooms seat or a money seat gets it */
  function legacyOK() { var s = seat(); return s.money === true || ((!s.sees || s.sees === "*") && s.money !== false); }
  BS.legacyOK = legacyOK;
  function hrefOf(k) {
    if (k === "__home") return C.routing === "hash" ? (C.homeRoute || "#/desk") : C.home;
    if (k === "__glance") return C.routing === "hash" ? (C.glanceRoute || "#/eye") : C.home + "#glance";
    var r = room(k); if (!r) return "#";
    return C.routing === "hash" ? (r.route || "#/" + r.k) : (r.href || "#");
  }
  BS.href = hrefOf;
  /* THE HOUSE NAME: the business's own name, on every room. The owner's own setting wins; then the name in the
     system's data; then "Your <noun>" — never an invented business name. Tap it in the header to set it. */
  function houseName() { var o = ls("birdseye:" + C.id + ":house"); if (o && o.trim()) return o.trim(); var v = call(C.houseName); return (v && String(v).trim()) || ("Your " + (C.houseNoun || "business")); }
  BS.renameHouse = function () {
    modal("<h3>The " + esc(C.houseNoun || "business") + "'s name</h3><p class=\"bs-mut\">It shows at the top of every room, on Birdseye and on the tab.</p><form id=\"bsHN\"><input class=\"bs-input\" id=\"bsHNi\" maxlength=\"60\" aria-label=\"Name\" value=\"" + esc(houseName()) + "\"><div class=\"bs-row\"><button class=\"bs-btn bs-a\" type=\"submit\">Save the name</button></div></form>", function (box) {
      var i = box.querySelector("#bsHNi"); setTimeout(function () { i.focus(); i.select(); }, 60);
      box.querySelector("#bsHN").onsubmit = function (e) { e.preventDefault(); var v = i.value.trim(); if (!v) return; ls("birdseye:" + C.id + ":house", v); closeModal(); paintAll(); toast("Every room now says " + v + "."); };
    });
  };
  BS.houseName = houseName;
  function label(r) { return String(r.label || r.k).replace(/^The /, ""); }
  /* PORCELAIN IS THE DEFAULT (Anthony, Oct 26 2026: "change all of the OS systems default to porcelain, make the house and
     paperworks alternate … anything that is a logo does not change"). A system with no choice saved wears C.iconDefault
     ("porcelain" unless its config says otherwise; "house" where the set is not drawn yet). Choosing House is saved as
     "house". C.iconKeep lists keys that never swap because they are logos (e.g. ["os-icon"] where the app icon is a mark). */
  function iconDefault() { var c = C || window.BIRDSEYE || {}; return c.iconDefault === undefined ? "porcelain" : (c.iconDefault || "house"); }   /* Nov 20 2026: the Skins room asks before the shell is mounted */
  function iconSet() { var k = ls("birdseye:" + ((C || window.BIRDSEYE || {}).id) + ":icons"); if (!k || !/^[a-z0-9-]+$/.test(k)) k = iconDefault(); return k !== "house" ? k : ""; }
  /* THE PRODUCT'S OWN ICON IS HOUSE, ALWAYS (Anthony, Oct 26 2026: "if it says lil ninja on the app, its the house brand, but
     inside all the other apps that are not brands or products get porcelain … if it is a brand name or product room, that icon
     stays house"). The app's own icon and every product room (AE Connect, AIMOS, AE Comply, ESPO Cutlabs, Blastpack, Market
     Narc, ND OS) never swap, in any set; C.iconKeep adds more. */
  var KEEP = ["os-icon", "connect", "aimos", "comply", "cutlabs", "blastpack", "marketnarc", "ndos"];
  function kept(k) { if ((C.iconUnkeep || []).indexOf(k) >= 0) return false; return KEEP.indexOf(k) >= 0 || (C.iconKeep || []).indexOf(k) >= 0; }   /* C.iconUnkeep: a system can put a product room in its own set (Complete Restoration, Nov 21 2026) */
  function isrc(k, house) { var s = iconSet(); return s && house && !kept(k) ? ICONBASE + s + "/" + k + ".webp" : house; }
  function iimg(cls, k, house, extra) { var src = isrc(k, house); return '<img class="' + cls + '" src="' + attr(src) + '"' + (src !== house ? ' data-house="' + attr(house) + '"' : "") + (extra || "") + ' alt="">'; }
  BS.iconSet = function () { return iconSet() || "house"; };
  BS.setIcons = function (k) { ls("birdseye:" + C.id + ":icons", k || "house"); location.reload(); };
  BS.iconSets = function () { return fetch(ICONBASE + "sets.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : { sets: [] }; }).catch(function () { return { sets: [] }; }); };
  document.addEventListener("error", function (e) { var t = e.target; if (t && t.tagName === "IMG" && t.getAttribute("data-house")) { var h = t.getAttribute("data-house"); t.removeAttribute("data-house"); t.src = h; } }, true);
  function icon(k, cls) {
    var house = k === "__home" || k === "__glance" ? C.brand.icon : (room(k) || {}).icon;
    if (house) return iimg(cls || "bs-ric", k === "__home" || k === "__glance" ? "os-icon" : k, house, ' loading="lazy"');
    var g = (room(k) || {}).glyph || "◇";
    return '<span class="' + (cls || "bs-ric") + ' bs-glyph" aria-hidden="true">' + esc(g) + "</span>";
  }
  BS.icon = icon;
  function seatRooms(list, count) {
    var out = (list || []).filter(function (k) { return room(k) && canOpen(k); });
    return out.slice(0, count);
  }
  function planRooms() {
    var s = seat(), big = seatRooms(s.plan, 8), used = big.slice();
    (C.rooms || []).forEach(function (r) { if (big.length < 8 && canOpen(r.k) && used.indexOf(r.k) < 0 && !r.hidden) { big.push(r.k); used.push(r.k); } });
    var small = seatRooms(s.small, 4).filter(function (k) { return used.indexOf(k) < 0; });
    (C.rooms || []).forEach(function (r) { if (small.length < 4 && canOpen(r.k) && used.indexOf(r.k) < 0 && small.indexOf(r.k) < 0 && !r.hidden) small.push(r.k); });
    return { big: big, small: small };
  }

  /* ---------------- one live figure per room ---------------- */
  function blurbLine(r) { var b = (r && r.blurb || "").split(/\.\s|;\s|\s—\s/)[0].replace(/\.$/, ""); return b.length > 40 ? b.slice(0, 38).replace(/\s\S*$/, "") + "…" : b; }
  /* grammar markers in a line: "lead{s} to call" and "{child|children}" follow the figure's own count */
  function plur(line, v) { var one = Number(String(v).replace(/[^0-9.-]/g, "")) === 1 && /^\s*1\b/.test(String(v)); return String(line || "").replace(/\{s\}/g, one ? "" : "s").replace(/\{([^|{}]*)\|([^{}]*)\}/g, function (m, a, b) { return one ? a : b; }); }
  BS.plur = plur;
  function figure(k) {
    var r = room(k), f = C.figures && C.figures[k];
    if (f && (!f.money || seesMoney())) {
      var v = call(f.fn || f);
      if (v && v.length && !bad(v[0]) && !bad(v[1]) && moneyOK(v[0]) && moneyOK(v[1])) {
        var val = typeof v[0] === "number" ? v[0].toLocaleString("en-US") : String(v[0]);
        return [val, plur(v[1], v[0])];
      }
    }
    return ["", blurbLine(r) || (r ? r.label : "")];
  }
  BS.figure = figure;

  /* ---------------- skins: seventeen, light and dark, each with a twin ---------------- */
  function L(paper, card, ink, ink2, mut, rule, rule2, char, red, red2, gold, gold2) { return { paper: paper, card: card, ink: ink, ink2: ink2, mut: mut, rule: rule, rule2: rule2, char: char, red: red, red2: red2, gold: gold, gold2: gold2 }; }
  var SKINS = {
    studio:     { name: "The Studio", note: "cream, red and gold · the AE scheme", twin: "studio-night", v: L("#f8f3ea", "#fffdf8", "#1e1813", "#54493f", "#8a7d70", "#e8dccb", "#f1e8da", "#1e1813", "#a8312a", "#87241f", "#c9a24a", "#e2b45c") },
    amber:      { name: "Charcoal & Amber", note: "charcoal, amber and yolk", twin: "amber-night", v: L("#f6f1e8", "#fffdf8", "#1f1b17", "#5a5148", "#8a7f72", "#e6dccb", "#efe7d8", "#2b2724", "#c9761a", "#a65f12", "#f4a820", "#ffb347") },
    cherry:     { name: "Cherry & Chrome", note: "cherry red and chrome", twin: "cherry-night", v: L("#f7f3f0", "#fffdfb", "#1d2a36", "#4a5663", "#8a919a", "#e3dcd6", "#efe9e4", "#1d2a36", "#c8102e", "#9e0c24", "#e8b04a", "#ff6b6b") },
    wine:       { name: "Wine & Cream", note: "wine and cream", twin: "wine-night", v: L("#f6efe6", "#fffaf3", "#2a1f22", "#5a4648", "#8f7c7a", "#e7d8cc", "#f0e6db", "#2a1f22", "#7a2e3a", "#5c1f2a", "#c9a24a", "#d4a373") },
    sage:       { name: "Sage & Butter", note: "sage and butter", twin: "sage-night", v: L("#f2f4ec", "#fcfdf8", "#23302a", "#4b5a50", "#84907f", "#dde3d2", "#e9eddf", "#23302a", "#4f7a52", "#3a5d3c", "#c9a24a", "#9cc29c") },
    harbor:     { name: "Harbor", note: "navy and brass", twin: "harbor-night", v: L("#f1f3f6", "#fbfcfe", "#16212e", "#46536a", "#7f8a9c", "#dbe1ea", "#e8ecf2", "#16212e", "#2f5d8a", "#22466a", "#c9a24a", "#7fb2e0") },
    peach:      { name: "Peach & Mint", note: "peach and mint", twin: "peach-night", v: L("#fff5ee", "#fffcf9", "#3a2a24", "#6b5249", "#a08a80", "#f3dfd2", "#f8ebe2", "#3a2a24", "#c25f45", "#a34a33", "#e0b060", "#81b29a") },
    brick:      { name: "Brick & Mustard", note: "brick and mustard", twin: "brick-night", v: L("#f4ede4", "#fdf9f3", "#2b1d16", "#5d4637", "#8f7766", "#e4d5c4", "#eee3d6", "#2b1d16", "#a23e2a", "#7f2d1e", "#d9a521", "#e98a5b") },
    "studio-night":  { name: "The Studio at Night", note: "red and gold on ink", twin: "studio", dark: 1, v: L("#15110e", "#201a16", "#f5ede2", "#cdbfae", "#968877", "#3a2f27", "#2b231d", "#0d0a08", "#e0574d", "#ec7a70", "#d9b45a", "#e8c77a") },
    "amber-night":   { name: "Charcoal at Night", note: "charcoal and amber, dark", twin: "amber", dark: 1, v: L("#141210", "#1f1c19", "#f3ece0", "#c7bba9", "#8f8576", "#34302b", "#2a2622", "#0d0b0a", "#e8952a", "#f0a94a", "#f4a820", "#ffb347") },
    "cherry-night":  { name: "Cherry After Hours", note: "cherry neon on chrome black", twin: "cherry", dark: 1, v: L("#0f1419", "#182029", "#eef2f6", "#b5c0cc", "#7d8996", "#2a3441", "#212a35", "#090d11", "#ff3355", "#ff5a75", "#ffc857", "#ff6b6b") },
    "wine-night":    { name: "Wine by Candlelight", note: "deep wine and gold", twin: "wine", dark: 1, v: L("#170f11", "#22171a", "#f5e9e3", "#cdb6ae", "#957d78", "#3a2a2e", "#2e2125", "#0e0809", "#c4566a", "#d97487", "#d9b45a", "#e0b48a") },
    "sage-night":    { name: "Sage at Dusk", note: "moss and lantern", twin: "sage", dark: 1, v: L("#0f1511", "#18211b", "#eaf1e6", "#b8c7b3", "#7f907c", "#2a372e", "#212b24", "#090e0b", "#7fb383", "#9cc89f", "#e8c45a", "#a8d0a8") },
    "harbor-night":  { name: "Harbor at Midnight", note: "ink navy and brass", twin: "harbor", dark: 1, v: L("#0b1119", "#131c28", "#e9eef5", "#b2bfd0", "#7a889c", "#243142", "#1b2635", "#070b11", "#5b9bd8", "#7fb2e6", "#d4ae55", "#7fb2e0") },
    "peach-night":   { name: "Late Peach", note: "coral on cocoa", twin: "peach", dark: 1, v: L("#17110f", "#221a17", "#f7ebe4", "#d2bdb2", "#9a8579", "#3a2d28", "#2d231f", "#0e0a09", "#f08a6e", "#f6a58f", "#f2cc8f", "#81b29a") },
    "brick-night":   { name: "Brick Embers", note: "ember red and smoke", twin: "brick", dark: 1, v: L("#14100d", "#1f1814", "#f3e8dd", "#ccb8a6", "#937f6e", "#382c24", "#2b221c", "#0b0806", "#e0563b", "#ec7459", "#e3b23c", "#f08a5d") },
    midnight:        { name: "Midnight", note: "true black, easiest on the eyes", twin: "studio", dark: 1, v: L("#000000", "#0e0e0e", "#f2f2f2", "#bdbdbd", "#838383", "#262626", "#1b1b1b", "#000000", "#e0574d", "#ec7a70", "#d9b45a", "#e8c77a") }
  };
  BS.SKINS = SKINS;
  /* the legacy chassis variables a skin also repaints, so a room's own body follows the skin */
  var LEGACY = { paper: ["--paper", "--bg"], card: ["--card", "--field"], ink: ["--ink"], ink2: ["--ink-2", "--ink2"], mut: ["--mut"], rule: ["--line", "--rule"], rule2: ["--line-2", "--rule2", "--sunk"] };
  function skinKey() { var all = Object.assign({}, SKINS, C.skins || {}); var k = ls("birdseye:" + C.id + ":skin"); return k && all[k] ? k : (C.defaultSkin && all[C.defaultSkin] ? C.defaultSkin : "studio"); }
  function applySkin() {
    var all = Object.assign({}, SKINS, C.skins || {}), sk = all[skinKey()], root = document.documentElement;
    Object.keys(sk.v).forEach(function (p) {
      root.style.setProperty("--bs-" + p, sk.v[p]);
      if (C.skinLegacy !== false) (LEGACY[p] || []).forEach(function (lv) { root.style.setProperty(lv, sk.v[p]); });
    });
    root.setAttribute("data-bs-theme", sk.dark ? "dark" : "light");
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", sk.v.paper);
    var t = document.getElementById("bsTwin"); if (t) { t.title = "Now: " + sk.name + " — tap for " + all[sk.twin].name; t.setAttribute("aria-label", sk.dark ? "Switch to the light twin" : "Switch to the dark twin"); }
  }
  BS.applySkin = applySkin;
  BS.skinKey = skinKey;   /* the Skins room asks which skin is really on (Nov 21 2026: it said "The Studio" while the light Complete Restoration skin was on) */
  BS.setSkin = function (k) { ls("birdseye:" + C.id + ":skin", k); applySkin(); };

  /* ---------------- toast + modal ---------------- */
  var toastT;
  function toast(msg) { if (!els.toast) return; els.toast.textContent = msg; els.toast.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(function () { els.toast.classList.remove("on"); }, 2400); }
  BS.toast = toast;
  function modal(html, wire) {
    els.modal.innerHTML = '<div class="bs-box" role="dialog" aria-modal="true">' + html + '<div class="bs-row"><button type="button" class="bs-btn" data-x>Close</button></div></div>';
    els.modal.classList.add("on"); els.modal.querySelectorAll("[data-x]").forEach(function (b) { b.onclick = closeModal; });
    if (wire) wire(els.modal.querySelector(".bs-box"));
  }
  function closeModal() { els.modal.classList.remove("on"); els.modal.innerHTML = ""; }

  /* ---------------- the chrome: header, dock, sheet, helper tab, footer ---------------- */
  var GRID = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1.4"/><rect x="9.5" y="3" width="5" height="5" rx="1.4" class="b"/><rect x="16" y="3" width="5" height="5" rx="1.4"/><rect x="3" y="9.5" width="5" height="5" rx="1.4" class="b"/><rect x="9.5" y="9.5" width="5" height="5" rx="1.4"/><rect x="16" y="9.5" width="5" height="5" rx="1.4" class="b"/><rect x="3" y="16" width="5" height="5" rx="1.4"/><rect x="9.5" y="16" width="5" height="5" rx="1.4" class="b"/><rect x="16" y="16" width="5" height="5" rx="1.4"/></svg>';
  var MORE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>';
  /* BACK, ON EVERY SCREEN (Anthony, Oct 24 2026: "Back buttons or key on every screen in the system, including mail and
     inside the inbox to get back"). The header carries a back arrow everywhere but the home screen. It steps back through
     what you opened in this system (a room, a message, a compose sheet: rooms that open screens inside themselves push
     them onto the browser history, so the phone's own back swipe works too). With nothing behind you in this system, it
     takes you home instead of out of the system. On a keyboard, Alt+Left does the same through the browser. */
  var BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function inSystem(u) { try { var a = new URL(u, location.href), base = location.pathname.replace(/[^\/]*$/, ""); return a.origin === location.origin && a.pathname.indexOf(base) === 0; } catch (e) { return false; } }
  function canStepBack() { return !!(history.state && history.state.bsIn) || (!!document.referrer && inSystem(document.referrer) && history.length > 1); }
  function goBack() { if (canStepBack()) history.back(); else location.href = hrefOf("__home"); }
  function paintBack() {
    var b = document.getElementById("bsBack"); if (!b) return;
    var home = isHomePage() && mode === "home" && !(history.state && history.state.bsIn);
    b.hidden = home; document.documentElement.classList.toggle("bs-has-back", !home);
  }
  BS.back = goBack; BS.paintBack = function () { paintBack(); };
  function build() {
    if (built) return; built = true;
    document.documentElement.classList.add("bs-on");
    if (C.nav && C.nav.roomy) document.documentElement.classList.add("bs-roomy");
    if (C.nav && C.nav.moreOpen) document.documentElement.classList.add("bs-moreopen");
    if (C.nav && C.nav.wide && window.matchMedia) { var mq = window.matchMedia(WIDEQ), rp = function () { paintDock(); }; if (mq.addEventListener) mq.addEventListener("change", rp); else if (mq.addListener) mq.addListener(rp); }
    var b = C.brand;
    var top = document.createElement("div"); top.className = "bs-top"; top.id = "bsTop"; top.setAttribute("role", "banner");
    top.innerHTML = '<div class="bs-in">' +
      '<button type="button" class="bs-back" id="bsBack" aria-label="Back" title="Back">' + BACK + '</button>' +
      '<a class="bs-aos" href="' + attr(hrefOf("__home")) + '" aria-label="Birdseye — home"><img src="' + attr(b.aos) + '" alt="Accelerated Operating Systems"></a>' +
      '<div class="bs-brand"><a href="' + attr(hrefOf("__home")) + '" aria-label="Birdseye">' + iimg("bs-osicon", "os-icon", b.icon) + '</a><span class="bs-names' + (b.versionLine ? ' bs-has-ver' : '') + '"><a class="bs-sys" href="' + attr(hrefOf("__home")) + '">' + esc(b.name) + '</a>' + (b.versionLine ? '<span class="bs-ver">' + esc(b.versionLine) + '</span>' : '') + '<button type="button" class="bs-house" id="bsHouse" aria-label="The business name — tap to change it"></button></span></div>' +
      '<span class="bs-sp"></span>' +
      '<label class="bs-seat"><span class="bs-lbl">Viewing as</span><select id="bsSeat" aria-label="Viewing as"></select></label>' +
      (C.helper ? '<button type="button" class="bs-ask" id="bsAsk" aria-controls="bsDrawer" aria-label="Ask ' + esc(C.helper.name) + ' — your helper" title="Ask ' + esc(C.helper.name) + '">Ask</button>' : "") +
      '<button type="button" class="bs-iconbtn bs-look" id="bsTwin" aria-label="Look: icons and colors" title="Icons and colors">' + LOOK + '</button>' +
      "</div>";
    document.body.insertBefore(top, document.body.firstChild);
    var tail = document.createElement("div"); tail.className = "bs-tail";
    tail.innerHTML = '<nav class="bs-dock" id="bsDock" aria-label="Rooms"></nav>' +
      '<div class="bs-scrim" id="bsScrim"></div><div class="bs-sheet" id="bsSheet" role="dialog" aria-label="Every room" aria-hidden="true"></div>' +
      (C.helper ? '<button type="button" class="bs-tab" id="bsTab" aria-controls="bsDrawer" aria-label="' + esc(C.helper.name) + ' — your helper"><span>' + esc(C.helper.name) + '</span></button>' +
        '<aside class="bs-drawer" id="bsDrawer" aria-label="' + esc(C.helper.name) + '"></aside>' : "") +
      '<div class="bs-toast" id="bsToast" role="status"></div><div class="bs-modal" id="bsModal"></div>';
    document.body.appendChild(tail);
    els = { top: top, dock: tail.querySelector("#bsDock"), sheet: tail.querySelector("#bsSheet"), scrim: tail.querySelector("#bsScrim"),
      tab: tail.querySelector("#bsTab"), drawer: tail.querySelector("#bsDrawer"), toast: tail.querySelector("#bsToast"), modal: tail.querySelector("#bsModal") };
    els.modal.addEventListener("click", function (e) { if (e.target === els.modal) closeModal(); });
    els.scrim.onclick = function () { openSheet(false); openDrawer(false); };
    var sel = top.querySelector("#bsSeat");
    sel.innerHTML = Object.keys(C.seats).map(function (k) { return '<option value="' + attr(k) + '">' + esc(C.seats[k].label) + "</option>"; }).join("");
    sel.onchange = function () { BS.setSeat(sel.value); };
    top.querySelector("#bsHouse").onclick = function () { BS.renameHouse(); };
    top.querySelector("#bsBack").onclick = goBack;
    window.addEventListener("popstate", function () { setTimeout(paintBack, 0); });
    /* THE LOOK BUTTON (Oct 25 2026, Anthony: "I still cannot find how to switch out my icons" / "i cant find them on the computer
       either"). The header button opens Icons first, then light or night, then every color skin, on every screen. */
    top.querySelector("#bsTwin").onclick = function () { skinPicker(); };
    if (els.tab) { els.tab.onclick = function () { openDrawer(!els.drawer.classList.contains("on")); }; paintDrawer(); }
    /* on a phone or a narrow laptop the helper lives in the header (#bsAsk), so the edge tab never sits on the plan */
    var ask = top.querySelector("#bsAsk"); if (ask && els.drawer) ask.onclick = function () { openDrawer(!els.drawer.classList.contains("on")); };
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { openSheet(false); openDrawer(false); closeModal(); }
      if ((e.key === "k" || e.key === "K") && !/input|textarea|select/i.test((e.target || {}).tagName || "")) openSheet(!els.sheet.classList.contains("up"));
    });
    window.addEventListener("resize", function () { var t = els.dock.querySelector(".on:not(.bs-prime)"); placeGlide(t); });
    if (C.routing !== "hash") window.addEventListener("hashchange", function () { if (isHomePage()) { mode = location.hash === "#glance" ? "glance" : "home"; render(); paintDock(); paintBack(); window.scrollTo(0, 0); } });
  }
  function isHomePage() { var f = (location.pathname.split("/").pop() || "index.html"); return f === C.home || (f === "" && C.home === "index.html"); }

  function paintHeader() {
    var hn = document.getElementById("bsHouse"); if (hn) hn.innerHTML = esc(houseName()) + (C.brand.version && !C.brand.versionLine ? '<span class="bs-hver"> · ' + esc(C.brand.version) + "</span>" : "");
    var sel = document.getElementById("bsSeat"); if (sel) sel.value = seatKey();
  }

  /* dock: home · seat room · raised Birdseye (the system's own logo) · seat room · More */
  /* THE NAV, OPT-IN PER SYSTEM (Anthony, Nov 15 2026, Toolbelt OS: "make the nav spread out like kcounty.media on the
     computer, everything gets a room on the #MORE, the ones that each individual privilege's main apps on the small phone
     nav"). A profile's nav{} turns these on; without it a system keeps the five-slot dock and the folding More sheet.
       nav.phone      rooms on the phone dock beside Home, Birdseye and More (each seat's own main apps: seat.dock first)
       nav.wide       on a laptop the dock spreads across the page like Kcounty.Media's bar (seat.dockWide first)
       nav.wideCount  how many rooms the laptop bar carries (default 10)
       nav.moreOpen   More shows every room the seat can open, every section open, as big icons
       nav.roomy      bigger touch targets in the shell (dock, More, header buttons) */
  function navOpt(k) { return C.nav ? C.nav[k] : undefined; }
  var WIDEQ = "(min-width:900px)";
  function wideNow() { return !!navOpt("wide") && !!(window.matchMedia && window.matchMedia(WIDEQ).matches); }
  BS.wideNow = wideNow;
  function dockRooms() {
    var s = seat(), wide = wideNow(), want = wide ? (navOpt("wideCount") || 10) : (navOpt("phone") || 2);
    var skip = wide ? [] : (s.phoneSkip || []);   /* rooms a seat keeps off its phone bar (they stay on More) */
    var out = seatRooms(wide ? (s.dockWide || s.dock) : s.dock, want).filter(function (k) { return skip.indexOf(k) < 0; }), p = planRooms();
    p.big.concat(p.small).forEach(function (k) { if (out.length < want && out.indexOf(k) < 0 && skip.indexOf(k) < 0) out.push(k); });
    if (wide) (C.rooms || []).forEach(function (r) { if (out.length < want && !r.hidden && canOpen(r.k) && out.indexOf(r.k) < 0) out.push(r.k); });
    return out.slice(0, want);
  }
  function dlink(k) {
    var isHome = k === "__home", r = isHome ? null : room(k);
    var short = isHome ? "Home" : (r.short || label(r).split(/[\s·&]/)[0]);
    var on = (isHome && mode === "home") || (!isHome && active === k);
    var cls = (on ? "on" : "") + (String(short).length > 9 ? (on ? " " : "") + "bs-long" : "");  /* a long name sets a size smaller so the whole word shows */
    return '<a href="' + attr(hrefOf(k)) + '" data-k="' + attr(k) + '"' + (cls ? ' class="' + cls + '"' : "") + (on ? ' aria-current="page"' : "") + ">" +
      (isHome ? (C.homeIcon || GRID) : icon(k, "bs-dic")) + "<span>" + esc(short) + "</span></a>";
  }
  function paintDock() {
    var two = dockRooms(), d = els.dock, half = Math.max(1, Math.ceil(two.length / 2));
    var left = two.slice(0, half), right = two.slice(half), ex = [];
    var CH = !!C.centerHome;   /* THE CENTER IS HOME, called Birdseye, like Shield Point (Anthony, Nov 20 2026, 10:47 PM); no separate Home slot */
    if (CH) { left = two.slice(0, 2); right = two.slice(2, 3); }
    if (wideNow() && two.length > (CH ? 3 : 2)) {   /* the fold: the short bar's rooms beside Birdseye, the extras outside them */
      var core = CH ? 3 : 2; ex = two.slice(core); var nR = Math.ceil(ex.length / 2);
      if (CH) { left = ex.slice(nR).reverse().concat(two.slice(0, 2)); right = [two[2]].concat(ex.slice(0, nR)); }
      /* THE OFFICE SIDE (Anthony, Nov 25 2026, 10:05 PM: "can you fit the compres office 2027 (the mail, the contacts, the calendar,
         the documents, and phones) all together on one side"). nav.officeLeft lists those rooms from Birdseye outward; they all sit on
         the left, everything else on the right in its usual order (Glance first). */
      var OL = Array.isArray(seat().officeLeft) ? seat().officeLeft : navOpt("officeLeft");   /* a seat can opt out with officeLeft: [] */
      if (CH && Array.isArray(OL) && OL.length) {
        var lin = two.filter(function (k) { return OL.indexOf(k) >= 0; }).sort(function (a, b) { return OL.indexOf(a) - OL.indexOf(b); });
        var rin = two.filter(function (k) { return OL.indexOf(k) < 0; });
        /* BIRDSEYE IN THE MIDDLE (Nov 25 2026, 10:57 PM: "on office (and all of them) put birdseye in the middle"): the left side
           carries one more room than the right, because More sits on the right; the right side's lowest rooms move to the far left. */
        var wantL = Math.ceil(two.length / 2);
        while (lin.length < wantL && rin.length > 2) lin.push(rin.pop());
        left = lin.slice().reverse(); right = rin;
      }
      else { left = ex.slice(nR).reverse().concat([two[0]]); right = [two[1]].concat(ex.slice(0, nR)); }
    }
    if (!wideNow()) { if (CH) while (right.length + 1 < left.length) right.push(null); else while (right.length < left.length) right.push(null); }
    function slot(k) { return k ? dlink(k) : "<span></span>"; }
    d.classList.toggle("bs-wide", wideNow());
    d.classList.toggle("bs-many", !wideNow() && two.length >= 4);   /* seven slots on a phone: labels a size smaller so whole words show */
    d.style.gridTemplateColumns = C.nav ? "repeat(" + (left.length + right.length + (C.centerHome ? 2 : 3)) + ",minmax(0,1fr))" : "";   /* centerHome has no Home slot */
    var pk = CH ? "__home" : "__glance", pOn = CH ? mode === "home" : mode === "glance";
    d.innerHTML = '<span class="bs-glide" aria-hidden="true"></span>' + (CH ? "" : dlink("__home")) + left.map(slot).join("") +
      '<a href="' + attr(hrefOf(pk)) + '" data-k="' + pk + '" id="bsPrime" class="bs-prime' + (pOn ? " on" : "") + '"' + (pOn ? ' aria-current="page"' : "") + ' aria-label="' + (CH ? "Birdseye — home" : "Birdseye — everything at a glance") + '"><img class="bs-pl" src="' + attr(C.brand.birdseyeIcon || "/icons/rooms/birdseye.png") + '" alt="' + esc(C.brand.short || C.brand.name) + '"><span>Birdseye</span></a>' +
      right.map(slot).join("") + '<button type="button" id="bsMore" data-k="__more" aria-haspopup="dialog" aria-controls="bsSheet">' + (C.moreIcon ? '<img class="bs-dic bs-moreic" src="' + attr(C.moreIcon) + '" alt="">' : MORE) + "<span>More</span></button>";
    d.querySelector("#bsMore").onclick = function () { openSheet(!els.sheet.classList.contains("up")); };
    var inDock = mode === "home" || ["__glance"].concat(two).indexOf(active) >= 0 || mode === "glance";
    var tgt = mode === "home" ? (CH ? null : d.querySelector('[data-k="__home"]')) : mode === "glance" ? (CH ? (d.querySelector('[data-k="glance"]') || d.querySelector('[data-k="__more"]')) : null) : d.querySelector('[data-k="' + active + '"]');
    if (CH && mode === "glance" && tgt && tgt.getAttribute("data-k") === "__more") tgt.classList.add("on");
    if (!tgt && mode === "room" && !(CH && mode === "home")) { tgt = d.querySelector('[data-k="__more"]'); if (tgt) tgt.classList.add("on"); }
    if (CH && !wideNow()) {   /* the phone bar retracts too (Nov 20, 11:23 PM: "make that nav retractable"): every room folds into Birdseye */
      Array.prototype.forEach.call(d.querySelectorAll(":scope > a, :scope > button"), function (a) { if (!a.classList.contains("bs-prime")) a.classList.add("bs-x"); });
      var pb = document.createElement("button"); pb.type = "button"; pb.className = "bs-fold"; pb.setAttribute("data-k", "__fold");
      d.appendChild(pb); d.classList.add("bs-pfold"); paintFold(); d.style.gridTemplateColumns = "";
      pb.onclick = function () { setTuck(!tucked()); };
    } else d.classList.remove("bs-pfold");
    if (wideNow()) {   /* THE FOLD (Anthony, Nov 20 2026, 10:45 PM: "have it retractable to what it once was, instead of move have it
         retract from both sides towards the center, stay in the center with fewer"). Folded: Home, Mail, Birdseye, the main room, More. */
      ex.forEach(function (k) { var a = d.querySelector('[data-k="' + k + '"]'); if (a) a.classList.add("bs-x"); });
      /* THE THREE FOLDS (Anthony, Nov 25 2026, lane "she's got the look": "fold in three stages, down one spot, down another spot,
         down to just the birdseye view. default what we see now"). Open: every room. Fold once: the outer room on each side goes.
         Fold twice: the short bar (the default, as it was). Fold three times: just Birdseye. Laptop only; the phone bar is unchanged. */
      /* Nov 25 2026, 9:51 PM: "add two more rooms to each side of the nav on the desktop" — the laptop bar now carries eleven rooms,
         so the extras sit in rings: ring 1 is the outermost room on each side. Each fold takes one ring away, the short bar stays
         the default, and the last fold leaves just Birdseye. */
      /* rings by position: on each side, the extra room farthest from Birdseye is ring 1 */
      var lx = left.slice().reverse().filter(function (k) { return k && ex.indexOf(k) >= 0; }), rx = right.filter(function (k) { return k && ex.indexOf(k) >= 0; });
      [lx, rx].forEach(function (side) { side.forEach(function (k, j) { var a = d.querySelector('[data-k="' + k + '"]'); if (a) a.setAttribute("data-ring", String(side.length - j)); }); });
      d.setAttribute("data-rings", String(Math.max(lx.length, rx.length)));
      Array.prototype.forEach.call(d.querySelectorAll(":scope > a, :scope > button"), function (a) { if (!a.classList.contains("bs-prime") && !a.classList.contains("bs-x")) a.classList.add("bs-xc"); });
      var fb = document.createElement("span"); fb.className = "bs-fold bs-fold3"; fb.setAttribute("data-k", "__fold"); fb.setAttribute("role", "group"); fb.setAttribute("aria-label", "Fold the bar");
      fb.innerHTML = '<button type="button" class="bs-fo" aria-label="Open the bar one spot" title="Open one spot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></button>' +
        '<button type="button" class="bs-fi" aria-label="Fold the bar one spot" title="Fold one spot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6l6 6-6 6M20 6l-6 6 6 6"/></svg></button>';
      d.appendChild(fb); paintFold(); d.style.gridTemplateColumns = "";
      var mv = document.createElement("span"); mv.className = "bs-move"; mv.setAttribute("role", "button"); mv.setAttribute("tabindex", "0");
      mv.setAttribute("aria-label", "Move the bar: drag it to any edge, or click for the next edge"); mv.title = "Move the bar (drag, or click)";
      mv.innerHTML = '<svg viewBox="0 0 10 18" aria-hidden="true"><g fill="currentColor"><circle cx="2" cy="3" r="1.6"/><circle cx="8" cy="3" r="1.6"/><circle cx="2" cy="9" r="1.6"/><circle cx="8" cy="9" r="1.6"/><circle cx="2" cy="15" r="1.6"/><circle cx="8" cy="15" r="1.6"/></g></svg><span>Move</span>';
      mv.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); setEdge(EDGES[(EDGES.indexOf(edgeNow()) + 1) % 4]); } });
      d.insertBefore(mv, d.firstChild.nextSibling); gripWire(mv);
      /* Nov 25 2026, 11:53 PM (Anthony): "when you make it all the way small, the next choice is to make it all the way big" —
         from just Birdseye, Open goes straight to every room; otherwise it opens one spot. */
      fb.querySelector(".bs-fo").onclick = function (e) { e.stopPropagation(); var L = level(); setLevel(L > rings() ? 0 : L - 1); };
      fb.querySelector(".bs-fi").onclick = function (e) { e.stopPropagation(); setLevel(level() + 1); };
    }
    dockEdge();
    placeGlide(tgt);
    paintSheet();
  }
  /* THE BAR MOVES AND MAGNIFIES (Anthony, Nov 20 2026, Complete Restoration: "fix the nav bar. Look at Kcount.media...
     the bar has more, and it also magnifies like an apple mac nav bar" and "it moves too"). On a laptop: drag the dots to
     the top, bottom, left or right edge (it snaps there and the browser remembers); a plain click on the dots moves it to
     the next edge. The icons swell under the mouse like the Mac dock. Phones keep the bottom bar, unchanged. */
  var EDGES = ["bottom", "left", "top", "right"], EDGEKEY = "bs-dock-edge";
  /* MOVING IS BACK (Anthony, Nov 25 2026, 10:17 PM: "I also want them to be able to move the nav bar. that should be on the opposite
     end of the nav bar (this is for laptop only) as more"). Laptop: the Move handle at the left end; drag it to any edge, or click it to
     step to the next edge. Phones keep the bottom bar. */
  function edgeNow() { if (!wideNow()) return "bottom"; var v; try { v = localStorage.getItem(EDGEKEY); } catch (x) {} return EDGES.indexOf(v) >= 0 ? v : "bottom"; }
  var TUCKKEY = "bs-dock-tuck";
  function tkey() { return wideNow() ? TUCKKEY : TUCKKEY + "-phone"; }   /* laptop starts folded, phone starts open */
  function tucked() { var v; try { v = localStorage.getItem(tkey()); } catch (x) {} if (v == null) v = wideNow() ? "1" : "0"; return v === "1"; }
  /* laptop: the stages are counted from the default short bar. off 0 = the short bar (default, as it was); each negative step opens one
     ring of rooms (one more on each side) up to every room; +1 = just Birdseye. Saved as "bs-dock-off" (was "bs-dock-level", 0..3 with 2 = default). */
  /* Nov 25 2026, 10:17 PM: "I want their nav to be fully extended on the computer so that they can choose to retract" — every room
     shows until someone folds it; their choice is remembered (new key, so everyone starts fully open once). */
  var LVLKEY = "bs-dock-level", OFFKEY = "bs-dock-open1";
  function rings() { var d = els.dock; return d ? (+d.getAttribute("data-rings") || 0) : 0; }
  function offNow() { var v; try { v = localStorage.getItem(OFFKEY); } catch (x) {}
    if (v == null || isNaN(+v)) v = -99;
    return Math.max(-rings(), Math.min(1, +v)); }
  function level() { return rings() + offNow(); }   /* 0 = every room … rings() = short bar … rings()+1 = just Birdseye */
  function hiddenNow(el) { var d = els.dock; if (!el || !d) return false; if (el.classList.contains("bs-prime")) return false;
    if (d.classList.contains("bs-tuck") && el.classList.contains("bs-x")) return true;
    if (el.classList.contains("bs-gone")) return true;
    return d.classList.contains("bs-l3") && el.classList.contains("bs-xc"); }
  BS.dockHidden = hiddenNow;
  function paintFold() { var d = els.dock, fb = d && d.querySelector(".bs-fold"); if (!fb) return;
    if (fb.classList.contains("bs-fold3")) { var R = rings(), L = level();
      d.classList.toggle("bs-tuck", L >= R); d.classList.toggle("bs-l3", L > R); d.classList.remove("bs-l1");
      Array.prototype.forEach.call(d.querySelectorAll("[data-ring]"), function (a) { a.classList.toggle("bs-gone", L < R && +a.getAttribute("data-ring") <= L); });
      /* keep Birdseye centered as rooms fold: empty pads on the shorter side (More counts on the right) */
      Array.prototype.forEach.call(d.querySelectorAll(".bs-pad"), function (x) { x.remove(); });
      if (L <= R) { var kids = Array.prototype.filter.call(d.children, function (e) { return e.matches("a,button") && !hiddenNow(e); }),
          pi = kids.indexOf(d.querySelector(".bs-prime")), nl = pi, nr = kids.length - pi - 1, diff = nl - nr;
        for (var z = 0; z < Math.abs(diff); z++) { var pad = document.createElement("span"); pad.className = "bs-pad"; pad.setAttribute("aria-hidden", "true");
          var ref = kids.filter(function (e) { return !e.classList.contains("bs-prime") && e.id !== "bsMore"; })[0] || d.querySelector("#bsMore");
          if (ref && window.getComputedStyle) { var cs = getComputedStyle(ref); pad.style.flex = "0 0 " + cs.flexBasis; pad.style.width = cs.width; pad.style.maxWidth = "none"; pad.style.height = "1px"; }
          if (diff > 0) d.insertBefore(pad, d.querySelector("#bsMore").nextSibling); else d.insertBefore(pad, kids[0]); } }
      var fo = fb.querySelector(".bs-fo"); fo.disabled = L <= 0; fo.title = L > R ? "Open all the way" : "Open one spot"; fo.setAttribute("aria-label", L > R ? "Open the bar all the way" : "Open the bar one spot"); fb.querySelector(".bs-fi").disabled = L > R; return; }
    d.classList.remove("bs-l1", "bs-l3");
    var t = tucked();
    d.classList.toggle("bs-tuck", t);
    fb.setAttribute("aria-label", t ? "Show more rooms on the bar" : "Fold the bar back to the short one"); fb.title = t ? "More rooms" : "Fold";
    fb.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (t ? '<path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/>' : '<path d="M4 6l6 6-6 6M20 6l-6 6 6 6"/>') + "</svg><span>" + (t ? "Open" : "Fold") + "</span>"; }
  function reGlide() { var d = els.dock, on = d && d.querySelector("a.on:not(.bs-prime),button.on"); [0, 470].forEach(function (ms) { setTimeout(function () { placeGlide(on && !hiddenNow(on) ? on : null); }, ms); }); }
  function setLevel(L) { var R = rings(); L = Math.max(0, Math.min(R + 1, L)); try { localStorage.setItem(OFFKEY, String(L - R)); localStorage.setItem(TUCKKEY, L >= R ? "1" : "0"); } catch (x) {} paintFold(); reGlide();
    try { document.dispatchEvent(new CustomEvent("bs-dock-fold", { detail: { level: L } })); } catch (x) {} }
  function setTuck(t) { try { localStorage.setItem(tkey(), t ? "1" : "0"); } catch (x) {} paintFold(); reGlide(); }
  function dockEdge() {
    var H = document.documentElement, e = edgeNow();
    EDGES.forEach(function (k) { H.classList.remove("bs-dk-" + k); }); H.classList.add("bs-dk-" + e);
    var top = document.querySelector(".bs-top"); H.style.setProperty("--bs-toph", (top ? top.offsetHeight : 0) + "px");
  }
  function setEdge(e) { try { localStorage.setItem(EDGEKEY, e); } catch (x) {} dockEdge(); var d = els.dock; if (d) { var on = d.querySelector("a.on,button.on"); placeGlide(on && !on.classList.contains("bs-prime") ? on : null); } }
  BS.setDockEdge = setEdge;
  function gripWire(g) {
    var sx = null, sy, ox, oy, moved = false, d = els.dock;
    g.addEventListener("pointerdown", function (ev) { if (!wideNow()) return; ev.preventDefault(); try { g.setPointerCapture(ev.pointerId); } catch (x) {}
      var r = d.getBoundingClientRect(); sx = ev.clientX; sy = ev.clientY; ox = ev.clientX - r.left; oy = ev.clientY - r.top; moved = false; });
    g.addEventListener("pointermove", function (ev) { if (sx == null) return; if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
      if (!moved) { moved = true; var r = d.getBoundingClientRect(); d.style.width = r.width + "px"; d.style.height = r.height + "px"; d.classList.add("bs-dragging"); }
      d.style.left = (ev.clientX - ox) + "px"; d.style.top = (ev.clientY - oy) + "px"; });
    function end(ev) { if (sx == null) return; sx = null; d.classList.remove("bs-dragging"); ["left", "top", "width", "height"].forEach(function (k) { d.style[k] = ""; });
      if (!moved) { setEdge(EDGES[(EDGES.indexOf(edgeNow()) + 1) % 4]); return; }
      var x = ev.clientX, y = ev.clientY, dist = { left: x, right: innerWidth - x, top: y, bottom: innerHeight - y };
      setEdge(Object.keys(dist).sort(function (a, b) { return dist[a] - dist[b]; })[0]); }
    g.addEventListener("pointerup", end); g.addEventListener("pointercancel", end);
    g.addEventListener("click", function (ev) { ev.preventDefault(); });
  }
  function dockMag() {
    var d = els.dock; if (!d || d.dataset.mag) return; d.dataset.mag = "1";
    var fine = window.matchMedia ? window.matchMedia("(hover:hover) and (pointer:fine)") : { matches: false };
    var MAX = 1.7, RANGE = 150, raf = 0, pt = null, base = null;
    function items() { return Array.prototype.filter.call(d.children, function (e) { return e.matches("a,button") && !e.classList.contains("bs-fold") && !hiddenNow(e); }); }
    function ic(it) { return it.querySelector(".bs-pl") || it.querySelector(".bs-dic") || it.querySelector("svg"); }
    function vert() { var e = edgeNow(); return e === "left" || e === "right"; }
    function clear(smooth) { items().forEach(function (it) { var i = ic(it); if (i) { i.style.transition = smooth ? "transform .18s ease" : ""; i.style.transform = ""; i.style.transformOrigin = ""; } }); d.classList.remove("bs-mag"); }
    function measure() { clear(false); var v = vert();
      base = { v: v, c: items().map(function (it) { var i = ic(it); if (!i) return null; var q = i.getBoundingClientRect(); return v ? q.top + q.height / 2 : q.left + q.width / 2; }) }; }
    function paint() { raf = 0; if (!pt || !base) return; var its = items(); if (its.length !== base.c.length || base.v !== vert()) measure();
      var p = base.v ? pt.y : pt.x, e = edgeNow(), origin = e === "top" ? "center top" : e === "left" ? "left center" : e === "right" ? "right center" : "center bottom";
      d.classList.add("bs-mag");
      its.forEach(function (it, n) { var i = ic(it), c = base.c[n]; if (!i || c == null) return;
        var dd = Math.abs(p - c), sc = dd >= RANGE ? 1 : 1 + (((window.BirdseyeDock && window.BirdseyeDock.mag) || MAX) - 1) * Math.pow(Math.cos(dd / RANGE * Math.PI / 2), 2);
        if (it.classList.contains("bs-prime")) sc = 1 + (sc - 1) * 0.45;   /* the big Birdseye button swells less, it is already large */
        i.style.transition = "transform .06s linear"; i.style.transformOrigin = origin; i.style.transform = sc > 1.001 ? "scale(" + sc.toFixed(3) + ")" : ""; }); }
    function ok(ev) { return fine.matches && wideNow() && ev.pointerType !== "touch" && !d.classList.contains("bs-dragging"); }
    d.addEventListener("pointerenter", function (ev) { if (ok(ev)) measure(); });
    d.addEventListener("pointermove", function (ev) { if (!ok(ev)) return; if (!base) measure(); pt = { x: ev.clientX, y: ev.clientY }; if (!raf) raf = requestAnimationFrame(paint); });
    function out() { pt = null; base = null; if (raf) { cancelAnimationFrame(raf); raf = 0; } clear(true); }
    d.addEventListener("pointerleave", out);
    d.addEventListener("pointerdown", function (ev) { if (ev.target.closest && ev.target.closest(".bs-move")) out(); });
    window.addEventListener("resize", function () { out(); dockEdge(); });
  }
  function placeGlide(el) {
    var g = els.dock && els.dock.querySelector(".bs-glide"); if (!g) return;
    if (!el) { g.style.opacity = "0"; return; }
    requestAnimationFrame(function () { g.style.opacity = "";
      var e = edgeNow();
      if (e === "left" || e === "right") { g.style.width = ""; g.style.height = el.offsetHeight + "px"; g.style.transform = "translateY(" + el.offsetTop + "px)"; }
      else { g.style.height = ""; g.style.width = el.offsetWidth + "px"; g.style.transform = "translateX(" + el.offsetLeft + "px)"; }
      els.dock.classList.add("ready"); });
  }

  /* More: rooms grouped by wing, collapsible, one open at a time, drag the grip down to close */
  var openWing = null;
  function paintSheet() {
    var cw = (room(active) || {}).wing;
    openWing = navOpt("moreFolded") ? null : (cw || openWing || null);   /* nav.moreFolded: every section starts closed (Complete Restoration, Nov 21 2026) */
    var total = 0;
    var secs = (C.wings || []).map(function (w) {
      var rs = (C.rooms || []).filter(function (r) { return r.wing === w.k && canOpen(r.k) && !r.hidden; });
      if (!rs.length) return "";
      total += rs.length;
      var op = openWing === w.k;
      if (navOpt("moreOpen")) return '<div class="bs-wing open bs-flat" data-w="' + attr(w.k) + '"><h4 class="bs-wf">' + esc(w.name) + '</h4><div class="bs-rooms">' + rs.map(function (r) {
          return '<a href="' + attr(hrefOf(r.k)) + '"' + (active === r.k ? ' class="cur" aria-current="page"' : "") + ">" + icon(r.k) + "<span>" + esc(label(r)) + "</span></a>";
        }).join("") + "</div></div>";
      return '<div class="bs-wing' + (op ? " open" : "") + '" data-w="' + attr(w.k) + '"><button type="button" class="bs-wh" aria-expanded="' + op + '">' +
        icon(rs[0].k, "bs-whi") + '<span class="bs-wt">' + esc(w.name) + "</span><b>" + rs.length + '</b><i class="bs-chev" aria-hidden="true"></i></button>' +
        '<div class="bs-wb"><div class="bs-wbi"><div class="bs-rooms">' + rs.map(function (r) {
          return '<a href="' + attr(hrefOf(r.k)) + '"' + (active === r.k ? ' class="cur"' : "") + ">" + icon(r.k) + "<span>" + esc(label(r)) + "</span></a>";
        }).join("") + "</div></div></div></div>";
    }).join("");
    var s = els.sheet;
    s.innerHTML = '<div class="bs-grab" id="bsGrab"><span class="bs-grip"></span><h3>' + esc(houseName()) + " · " + esc(seat().label || "") + " · " + n(total, "room") + "</h3></div>" +
      '<div class="bs-mscroll">' + secs + '<div class="bs-mfoot"><a href="' + attr(hrefOf("__home")) + '">Birdseye</a><a href="' + attr(hrefOf("__home")) + '">Home</a><button type="button" id="bsSkins">Skins</button>' +
      (C.brand.portal ? '<a href="' + attr(C.brand.portal) + '">Portal</a>' : (C.brand.store ? '<a href="' + attr(C.brand.store) + '">The store ↗</a>' : "")) + "</div></div>";
    s.querySelectorAll(".bs-wh").forEach(function (b) {
      b.onclick = function () {
        var box = b.parentNode, was = box.classList.contains("open");
        s.querySelectorAll(".bs-wing.open").forEach(function (x) { if (x !== box) { x.classList.remove("open"); x.querySelector(".bs-wh").setAttribute("aria-expanded", "false"); } });
        box.classList.toggle("open", !was); b.setAttribute("aria-expanded", !was ? "true" : "false");
        openWing = !was ? box.getAttribute("data-w") : null;
        if (!was) setTimeout(function () { if (box.scrollIntoView) box.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 300);
      };
    });
    s.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { openSheet(false); }); });
    s.querySelector("#bsSkins").onclick = function () { openSheet(false); skinPicker(); };
    wireGrab();
  }
  function openSheet(on) {
    var s = els.sheet; s.classList.toggle("up", on); els.scrim.classList.toggle("on", on || els.drawer && els.drawer.classList.contains("on"));
    els.dock.classList.toggle("hide", on); s.setAttribute("aria-hidden", on ? "false" : "true"); s.style.transform = "";
  }
  BS.openSheet = openSheet;
  function wireGrab() {
    var grab = document.getElementById("bsGrab"), y0 = null, dy = 0, s = els.sheet;
    grab.addEventListener("touchstart", function (e) { y0 = e.touches[0].clientY; dy = 0; s.classList.add("drag"); }, { passive: true });
    grab.addEventListener("touchmove", function (e) { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); s.style.transform = "translateY(" + dy + "px)"; }, { passive: true });
    grab.addEventListener("touchend", function () { s.classList.remove("drag"); if (dy > 90) openSheet(false); else s.style.transform = ""; y0 = null; });
    var my0 = null;
    grab.addEventListener("pointerdown", function (e) { if (e.pointerType === "touch") return; my0 = e.clientY; dy = 0; s.classList.add("drag"); grab.setPointerCapture && grab.setPointerCapture(e.pointerId); });
    grab.addEventListener("pointermove", function (e) { if (my0 == null) return; dy = Math.max(0, e.clientY - my0); s.style.transform = "translateY(" + dy + "px)"; });
    grab.addEventListener("pointerup", function () { if (my0 == null) return; s.classList.remove("drag"); if (dy > 90 || dy < 4) openSheet(false); else s.style.transform = ""; my0 = null; });
  }
  var LOOK = '<svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5a8.5 8.5 0 100 17c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-.9.8-1.7 1.7-1.7h2a4 4 0 004-4c0-3.9-3.8-7-8.5-7z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor" stroke="none"/><circle cx="10" cy="7.3" r="1.2" fill="currentColor" stroke="none"/><circle cx="14.5" cy="7.3" r="1.2" fill="currentColor" stroke="none"/></svg>';
  function skinPicker() {
    var all = Object.assign({}, SKINS, C.skins || {}), cur = skinKey();
    function sw(k) { var s = all[k], v = s.v; return '<button type="button" class="bs-skin' + (k === cur ? " on" : "") + '" data-s="' + attr(k) + '" style="background:' + v.paper + ";color:" + v.ink + '"><span class="bs-skp"><i style="background:' + v.card + '"></i><i style="background:' + v.char + '"></i><i style="background:' + v.red + '"></i><i style="background:' + v.gold + '"></i></span><b>' + esc(s.name) + "</b><small>" + esc(s.note) + "</small></button>"; }
    var keys = Object.keys(all), light = keys.filter(function (k) { return !all[k].dark; }), dark = keys.filter(function (k) { return all[k].dark; });
    var tw = all[cur] && all[cur].twin && all[all[cur].twin] ? all[cur].twin : "";
    modal("<h3>Look</h3><div id=\"bsViewPick\"></div><div id=\"bsIconSets\"><h4>Icons</h4><p class=\"bs-mut\">Loading the icon sets…</p></div>" + (tw ? "<button type=\"button\" class=\"bs-btn bs-twin\" id=\"bsTwinGo\">◐ Switch to " + esc(all[tw].name) + "</button>" : "") + "<h4>Colors</h4><p class=\"bs-mut\">" + keys.length + " color skins, each with a light or night twin.</p><h4>Light</h4><div class=\"bs-skins\">" + light.map(sw).join("") + "</div><h4>Dark</h4><div class=\"bs-skins\">" + dark.map(sw).join("") + "</div>", function (box) {
      box.querySelectorAll("[data-s]").forEach(function (b) { b.onclick = function () { BS.setSkin(b.getAttribute("data-s")); toast(all[b.getAttribute("data-s")].name + " — on."); closeModal(); }; });
      viewPicker(box.querySelector("#bsViewPick"));
      iconPicker(box.querySelector("#bsIconSets"));
      var tg = box.querySelector("#bsTwinGo"); if (tg) tg.onclick = function () { BS.setSkin(tw); toast(all[tw].name + " — on."); closeModal(); };
    });
  }
  BS.lookPicker = function () { skinPicker(); };
  /* the icon skins — whole sets, one tap; House first */
  function iconPicker(el) {
    if (!el) return;
    if (!C) { if (!window.BIRDSEYE) return; C = window.BIRDSEYE; }   /* the Skins room can ask before mount (Nov 20 2026) */
    BS.iconSets().then(function (j) {
      var dk = iconDefault(), all2 = [{ k: "house", name: "House", note: "the drawn library" }].concat((j && j.sets) || []), cur = BS.iconSet();
      var sets = all2.filter(function (s) { return s.k === dk; }).concat(all2.filter(function (s) { return s.k !== dk; }));
      sets.forEach(function (s) { if (s.k === dk) s.note = (s.note ? s.note + " · " : "") + "the default"; });
      if (sets.length < 2) { el.innerHTML = "<h4>Icons</h4><p class=\"bs-mut\">This system has one icon set so far.</p>"; return; }
      el.innerHTML = "<h4>Icons</h4><div class=\"bs-isets\">" + sets.map(function (s) {
        var pr = (C.rooms || []).filter(function (r) { return r.icon && !kept(r.k) && !r.hidden; })[0], pic = pr ? (s.k === "house" ? pr.icon : ICONBASE + s.k + "/" + pr.k + ".webp") : C.brand.icon;
        return '<button type="button" class="bs-iset' + (s.k === cur ? " on" : "") + '" data-i="' + attr(s.k) + '"><img src="' + attr(pic) + '" alt=""><b>' + esc(s.name) + "</b><small>" + esc(s.note || "") + "</small></button>";
      }).join("") + "</div>";
      el.querySelectorAll("[data-i]").forEach(function (b) { b.onclick = function () { BS.setIcons(b.getAttribute("data-i")); }; });
    });
  }
  BS.iconPicker = iconPicker;

  /* the helper — a hidden tab on the right edge; everything still works by hand */
  function paintDrawer() {
    var h = C.helper;
    /* A SYSTEM CAN DRAW ITS OWN HELPER (Nov 15 2026, Toolbelt's Brian): when the profile gives helper.panel, the shell
       keeps the header and the close button and hands the body to the system, which owns talk, cards and "Do it". */
    if (typeof h.panel === "function" && els.drawer.__panel) return;
    if (typeof h.panel === "function") {
      els.drawer.innerHTML = '<div class="bs-dh">' + iimg("", "os-icon", C.brand.icon) + '<div><b>' + esc(h.name) + "</b><span>" + esc(h.role || "") + '</span></div><button type="button" class="bs-iconbtn" id="bsDX" aria-label="Close the helper">✕</button></div><div class="bs-dpanel" id="bsDPanel"></div>';
      els.drawer.querySelector("#bsDX").onclick = function () { openDrawer(false); };
      try { h.panel(els.drawer.querySelector("#bsDPanel"), E, H); els.drawer.__panel = true; return; } catch (e) { if (window.console) console.warn("[birdseye] helper panel", e); }
    }
    els.drawer.innerHTML = '<div class="bs-dh">' + iimg("", "os-icon", C.brand.icon) + '<div><b>' + esc(h.name) + "</b><span>" + esc(h.role || "Ask in plain words. Nothing happens without your tap.") + '</span></div><button type="button" class="bs-iconbtn" id="bsDX" aria-label="Close the helper">✕</button></div>' +
      '<div class="bs-dlog" id="bsDLog"><p class="bs-mut">' + esc(h.hello || ("Ask " + h.name + " anything about " + houseName() + ".")) + "</p></div>" +
      '<form class="bs-dform" id="bsDForm"><input id="bsDQ" type="text" placeholder="Ask ' + esc(h.name) + '…" aria-label="Ask ' + esc(h.name) + '"><button type="submit" class="bs-btn bs-a">Ask</button></form>';
    els.drawer.querySelector("#bsDX").onclick = function () { openDrawer(false); };
    els.drawer.querySelector("#bsDForm").onsubmit = function (e) {
      e.preventDefault(); var q = els.drawer.querySelector("#bsDQ").value.trim(); if (!q) return;
      var log = els.drawer.querySelector("#bsDLog"), ans = call(h.ask, q), html = "";
      if (Array.isArray(ans) && ans.length) html = ans.map(function (a) { return "<div class=\"bs-ans\"><b>" + esc(a.t || a.title || "") + "</b><p>" + esc(a.b || a.c || a.text || "") + "</p></div>"; }).join("");
      else if (ans && typeof ans === "object" && (ans.stance || ans.text)) html = "<div class=\"bs-ans\"><p>" + esc(ans.stance || ans.text) + "</p></div>";
      else if (typeof ans === "string" && ans) html = "<div class=\"bs-ans\"><p>" + esc(ans) + "</p></div>";
      else html = '<div class="bs-ans"><p>Nothing in the manual answers that yet. Try different words.</p></div>';
      if (!seesMoney()) html = html.replace(/\$\s?[\d,.]+[kKmM]?/g, "(a money seat sees this)");
      log.innerHTML = '<div class="bs-q">' + esc(q) + "</div>" + html + log.innerHTML; els.drawer.querySelector("#bsDQ").value = "";
    };
  }
  function openDrawer(on) {
    if (!els.drawer) return; els.drawer.classList.toggle("on", on); els.scrim.classList.toggle("on", on); els.dock.classList.toggle("hide", on);
    if (on) setTimeout(function () { var i = document.getElementById("bsDQ"); if (i) i.focus(); }, 300);
  }

  function footer() {
    return '<div class="bs-foot" role="contentinfo"><a class="bs-co" href="https://aexperiences.studio/"><img src="' + attr(C.brand.aeMark) + '" alt="" width="40" height="40"><span>accelerated experiences</span></a></div>';
  }

  /* ---------------- the floor plan (home) ---------------- */
  function todayDate() { var d = call(C.today); return d instanceof Date && !isNaN(d) ? d : new Date(); }
  function cell(k, i) {
    var r = room(k), f = figure(k);
    return '<a class="bs-cell" href="' + attr(hrefOf(k)) + '" data-k="' + attr(k) + '"><span class="bs-no">' + (i + 1) + "</span>" + icon(k, "bs-ci") +
      "<b>" + esc(label(r)) + "</b><i>" + (f[0] !== "" ? "<em>" + esc(f[0]) + "</em> " : "") + esc(f[1]) + "</i></a>";
  }
  function planHTML() {
    var pr = planRooms(), s = seat();
    var cen = call(C.center, seat()) || {};
    if (!moneyOK(cen.big) || !moneyOK(cen.line)) cen = { big: "—", line: "" };
    /* Anthony, Nov 21 2026, 6:13 PM: "At a glance is not Birdseye. The Birdseye screen is the main screen." This box opens At a
       Glance, so it is called At a Glance and wears the Glance icon. */
    var center = '<a class="bs-cell bs-cc" href="' + attr(hrefOf("__glance")) + '" data-k="__glance">' + (room("glance") ? icon("glance", "bs-lock") : '<img class="bs-lock" src="' + attr(C.brand.birdseyeIcon || "/icons/rooms/birdseye.png") + '" alt="">') + '<b>At a Glance</b>' +
      '<span class="bs-big' + (cen.tone ? " " + esc(cen.tone) : "") + '">' + esc(bad(cen.big) ? "—" : (cen.big == null ? "" : cen.big)) + "</span><i>" + esc(bad(cen.line) ? "" : (cen.line || "")) + "</i></a>";
    var cells = pr.big.map(cell); cells.splice(4, 0, center);
    var prime = s.prime ? '<a class="bs-act" id="bsAct" href="' + attr(s.prime.href || (s.prime.room ? hrefOf(s.prime.room) : "#")) + '">' + (s.prime.room ? icon(s.prime.room, "bs-ai") : "") + "<span>" + esc(s.prime.label) + "</span><em>›</em></a>" : "";
    var html = '<div class="bs-home" id="bsHome"><div class="bs-eyetop"><div class="bs-kick">' + esc(houseName()) + " · " + esc(s.label || "") + '</div><div class="bs-dl">' +
      todayDate().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) + "</div></div>" + prime +
      '<div class="bs-plan" id="bsPlan">' + cells.join("") + "</div>";
    if (pr.small.length) html += '<div class="bs-small" id="bsSmall">' + pr.small.map(function (k) {
      var r = room(k), f = figure(k);
      return '<a class="bs-cell bs-sm" href="' + attr(hrefOf(k)) + '" data-k="' + attr(k) + '">' + icon(k, "bs-ci") + "<span><b>" + esc(label(r)) + "</b><i>" + esc((f[0] !== "" ? f[0] + " " : "") + f[1]) + "</i></span></a>";
    }).join("") + "</div>";
    var al = (call(C.needs, seat()) || []).filter(function (a) { return a && !bad(a[1]) && moneyOK(a[1]) && (!a[2] || canOpen(a[2])); });
    html += '<section class="bs-card bs-needs"><h3>Needs you <span class="bs-pill ' + (al.length ? "warn" : "ok") + '">' + (al.length ? n(al.length, "item") : "clear") + "</span></h3>" +
      (al.length ? al.slice(0, 6).map(needRow).join("") : '<p class="bs-mut">Nothing on your screen needs you.</p>') + "</section>";
    /* the legacy dashboard: a closed toggle for a money / all-rooms seat; nothing at all for anyone else */
    if (legacyOK()) html += '<button type="button" class="bs-legt" id="bsLegT" aria-expanded="false"><span>' + esc(C.legacyBelow || "The full Command Center") + '</span><i class="bs-chev" aria-hidden="true"></i></button>';
    return html + "</div>";
  }
  function needRow(x) { var can = x[2] && canOpen(x[2]); return "<" + (can ? 'a href="' + attr(hrefOf(x[2])) + '"' : "div") + ' class="bs-need"><span class="bs-pill ' + esc(x[0] || "warn") + '">' + (x[0] === "bad" ? "Now" : "Soon") + "</span><span>" + esc(x[1]) + "</span>" + (can ? "<b>›</b>" : "") + "</" + (can ? "a" : "div") + ">"; }

  /* ---------------- THE DESKTOP VIEW (Anthony, Nov 26 2026, 12:27 PM) ----------------
     "it should go as a 2nd view option. like a skin except different. it's like choosing between windows and mac."
     "it all has to work at conversion" · "they should work the same way". Same rooms, same links, same numbers and the
     same Needs you as the Birdseye floor plan, grouped exactly like More; only the layout changes. Each department is a
     window hung on the spine: drag it by its title bar, – rolls it up, □ makes it full screen. Remembered per person and seat. */
  /* "this is a laptop desktop only view" (Nov 26 2026, 12:30 PM): a phone always gets the Birdseye floor plan */
  function bigScreen() { try { return matchMedia("(min-width:761px)").matches; } catch (e) { return true; } }
  function viewKey() { return "plan"; }   /* Lookout is off in this system (Anthony, Dec 1 2026, 9:54 PM) */
  BS.view = viewKey;
  BS.setView = function () { ls("birdseye:" + C.id + ":view", "plan"); render(); };
  function deskKey() { return "birdseye:" + C.id + ":desk:" + seatKey(); }
  function deskState() { try { return JSON.parse(ls(deskKey()) || "{}") || {}; } catch (e) { return {}; } }
  function deskSave(st) { ls(deskKey(), JSON.stringify(st)); }
  function deskHTML() {
    var s = seat(), st = deskState();
    var wins = (C.wings || []).map(function (w) { return { w: w, rs: (C.rooms || []).filter(function (r) { return r.wing === w.k && canOpen(r.k) && !r.hidden; }) }; }).filter(function (x) { return x.rs.length; });
    var half = Math.ceil(wins.length / 2), cols = Math.max(half, wins.length - half, 1);
    function win(x, i) {
      var w = x.w, o = st[w.k] || {}, up = i < half;
      return '<section class="bs-win ' + (up ? "up" : "dn") + (o.shade ? " shade" : "") + (o.min ? " min" : "") + '" data-w="' + attr(w.k) + '" style="grid-row:' + (up ? 1 : 3) + ";grid-column:" + ((up ? i : i - half) + 1) +
        (o.dx || o.dy ? ";transform:translate(" + (o.dx || 0) + "px," + (o.dy || 0) + "px)" : "") + '">' +
        '<div class="bs-wbar">' + icon(x.rs[0].k, "bs-wico") + "<b>" + esc(w.name) + "</b><i>" + x.rs.length + '</i><span class="bs-wsp"></span>' +
        '<button type="button" class="bs-wbtn" data-a="min" aria-label="Minimize ' + attr(w.name) + ' to the bottom bar" title="Minimize to the bottom bar">–</button>' +
        '<button type="button" class="bs-wbtn" data-a="max" aria-label="Full screen ' + attr(w.name) + '" title="Full screen">□</button></div>' +
        '<div class="bs-wrooms">' + x.rs.map(function (r) { var f = figure(r.k);
          return '<a class="bs-wr" href="' + attr(hrefOf(r.k)) + '" data-k="' + attr(r.k) + '">' + icon(r.k, "bs-wri") + "<b>" + esc(label(r)) + "</b>" +
            (f[0] !== "" || f[1] ? "<i>" + (f[0] !== "" ? "<em>" + esc(f[0]) + "</em> " : "") + esc(f[1] || "") + "</i>" : "") + "</a>"; }).join("") + "</div></section>";
    }
    var prime = s.prime ? '<a class="bs-act" id="bsAct" href="' + attr(s.prime.href || (s.prime.room ? hrefOf(s.prime.room) : "#")) + '">' + (s.prime.room ? icon(s.prime.room, "bs-ai") : "") + "<span>" + esc(s.prime.label) + "</span><em>›</em></a>" : "";
    var html = '<div class="bs-home bs-deskhome" id="bsHome"><div class="bs-eyetop"><div class="bs-kick">' + esc(houseName()) + " · " + esc(s.label || "") + " · Lookout" + '</div><div class="bs-dl">' +
      todayDate().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) + '</div><button type="button" class="bs-deskreset" id="bsDeskReset">Put the windows back</button></div>' + prime +
      '<div class="bs-desk" id="bsDesk" style="--cols:' + cols + '"><div class="bs-spine" aria-hidden="true"><span class="bs-pulse"></span><span class="bs-pulse b"></span></div>' +
      '<button type="button" class="bs-hub" id="bsHub" title="Every room, by department" aria-label="Every room, by department"><img src="' + attr(C.brand.birdseyeIcon || C.brand.icon || "") + '" alt=""></button>' +
      wins.map(win).join("") + "</div>";
    var al = (call(C.needs, seat()) || []).filter(function (a) { return a && !bad(a[1]) && moneyOK(a[1]) && (!a[2] || canOpen(a[2])); });
    html += '<section class="bs-card bs-needs"><h3>Needs you <span class="bs-pill ' + (al.length ? "warn" : "ok") + '">' + (al.length ? n(al.length, "item") : "clear") + "</span></h3>" +
      (al.length ? al.slice(0, 6).map(needRow).join("") : '<p class="bs-mut">Nothing on your screen needs you.</p>') + "</section>";
    if (legacyOK()) html += '<button type="button" class="bs-legt" id="bsLegT" aria-expanded="false"><span>' + esc(C.legacyBelow || "The full Command Center") + '</span><i class="bs-chev" aria-hidden="true"></i></button>';
    return html + "</div>";
  }
  function wireDesk(v) {
    var d = v.querySelector("#bsDesk"); if (!d) return;
    /* "same colors on the window heading as the room and the icons" (Nov 26 2026, 12:28 PM): each window wears its
       department's color, read from the same place More reads it (.bs-wing[data-w] --crw), so there is one source */
    d.querySelectorAll(".bs-win").forEach(function (el) { var t = document.createElement("div"); t.className = "bs-wing"; t.setAttribute("data-w", el.getAttribute("data-w"));
      t.style.cssText = "position:absolute;width:0;height:0;visibility:hidden"; document.body.appendChild(t);
      var c = getComputedStyle(t).getPropertyValue("--crw").trim(); t.remove(); if (c) el.style.setProperty("--crw", c); });
    var hub = v.querySelector("#bsHub"); if (hub) hub.onclick = function () { openSheet(true); };
    var rs = v.querySelector("#bsDeskReset"); if (rs) rs.onclick = function () { ls(deskKey(), "{}"); render(); };
    d.querySelectorAll(".bs-win").forEach(function (el) {
      var k = el.getAttribute("data-w"), bar = el.querySelector(".bs-wbar");
      function put(f) { var st = deskState(); st[k] = Object.assign(st[k] || {}, f); deskSave(st); }
      function max(on) { el.classList.toggle("max", on); document.documentElement.classList.toggle("bs-deskmax", on); }
      el.querySelector('[data-a="min"]').onclick = function () { max(false); el.classList.add("min"); el.classList.remove("shade"); put({ min: true, shade: false }); task(); };
      el.querySelector('[data-a="max"]').onclick = function () { max(!el.classList.contains("max")); };
      bar.ondblclick = function (e) { if (!e.target.closest("button")) max(!el.classList.contains("max")); };
      var on = false, x0 = 0, y0 = 0, o = deskState()[k] || {}, dx = o.dx || 0, dy = o.dy || 0;
      bar.addEventListener("pointerdown", function (e) { if (e.target.closest("button") || el.classList.contains("max") || !matchMedia("(min-width:761px)").matches) return;
        on = true; x0 = e.clientX - dx; y0 = e.clientY - dy; el.classList.add("drag"); try { bar.setPointerCapture(e.pointerId); } catch (er) {} });
      bar.addEventListener("pointermove", function (e) { if (!on) return; dx = Math.round(e.clientX - x0); dy = Math.round(e.clientY - y0); el.style.transform = "translate(" + dx + "px," + dy + "px)"; });
      bar.addEventListener("pointerup", function () { if (!on) return; on = false; el.classList.remove("drag"); put({ dx: dx, dy: dy }); });
    });
    /* THE DESKTOP'S BOTTOM BAR (Anthony, Nov 27 2026: "bottom nav drops off when you switch to desktop ... the nav doesn't need to
       be big and have icons, but maybe be a place to minimize ... birdseye is the middle"). A slim bar, no icons: every window by
       name in its own color, Birdseye in the middle. A minimized window lives here; tap its name to bring it back. */
    function task() {
      var old = document.getElementById("bsTask"); if (old) old.remove();
      var wins = [].slice.call(d.querySelectorAll(".bs-win")), half = Math.ceil(wins.length / 2), bar = document.createElement("nav");
      bar.id = "bsTask"; bar.className = "bs-task"; bar.setAttribute("aria-label", "Windows");
      function chip(el) { var b = el.querySelector(".bs-wbar b"), mn = el.classList.contains("min");
        return '<button type="button" class="bs-tchip' + (mn ? " min" : "") + '" data-w="' + attr(el.getAttribute("data-w")) + '" style="--crw:' + attr(el.style.getPropertyValue("--crw") || "") + '" title="' + (mn ? "Bring it back" : "Go to this window") + '">' + esc(b ? b.textContent : "") + "</button>"; }
      bar.innerHTML = '<div class="bs-tside">' + wins.slice(0, half).map(chip).join("") + '</div><a class="bs-thome" href="' + attr(hrefOf("dashboard")) + '" aria-label="Birdseye"><img src="' + attr(C.brand.birdseyeIcon || C.brand.icon || "") + '" alt=""><span>Birdseye</span></a><div class="bs-tside r">' +
        wins.slice(half).map(chip).join("") + '<button type="button" class="bs-tchip more" id="bsTaskMore">More</button></div>';
      document.body.appendChild(bar);
      bar.querySelector("#bsTaskMore").onclick = function () { openSheet(true); };
      bar.querySelectorAll(".bs-tchip[data-w]").forEach(function (c) { c.onclick = function () { var el = d.querySelector('.bs-win[data-w="' + c.getAttribute("data-w") + '"]'); if (!el) return;
        if (el.classList.contains("min")) { el.classList.remove("min"); var st = deskState(), k = el.getAttribute("data-w"); st[k] = Object.assign(st[k] || {}, { min: false }); deskSave(st); task(); }
        try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} el.classList.add("ping"); setTimeout(function () { el.classList.remove("ping"); }, 1400); }; });
    }
    task();
    if (!wireDesk.esc) { wireDesk.esc = true; document.addEventListener("keydown", function (e) { if (e.key === "Escape") { var m = document.querySelector(".bs-win.max"); if (m) { m.classList.remove("max"); document.documentElement.classList.remove("bs-deskmax"); } } }); }
  }
  /* the view switch, for the Look picker and the Skins room */
  function viewPicker(el) {
    if (!el) return; el.innerHTML = ""; return;   /* Lookout is off in this system: no View choice */
    if (!bigScreen()) { el.innerHTML = '<p class="bs-mut">The Lookout view is for laptops and computers. On a phone you get Birdseye.</p>'; return; }
    var cur = viewKey();
    el.innerHTML = '<div class="bs-views">' + [["plan", "Birdseye", "The floor plan. Big tiles, At a Glance in the middle."], ["desktop", "Lookout", "Windows in three rows, one per department. Drag, minimize to the bottom bar, full screen."]].map(function (o) {
      return '<button type="button" class="bs-vw' + (o[0] === cur ? " on" : "") + '" data-v="' + o[0] + '"><span class="bs-vpic bs-vpic-' + o[0] + '" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b>' + o[1] + "</b><small>" + o[2] + "</small></button>"; }).join("") + "</div>";
    el.querySelectorAll("[data-v]").forEach(function (b) { b.onclick = function () { BS.setView(b.getAttribute("data-v")); viewPicker(el); }; });
  }
  BS.viewPicker = viewPicker;

  /* ---------------- the raised Birdseye: at a glance ---------------- */
  function sec(t, body, right) { return '<section class="bs-gl"><h2>' + esc(t) + (right ? "<span>" + esc(right) + "</span>" : "") + "</h2>" + body + "</section>"; }
  function glanceHTML() {
    var s = seat(), g = call(C.glance, s) || {};
    var html = '<div class="bs-page" id="bsGlance"><div class="bs-ghead"><div class="bs-kick">' + esc(houseName()) + ' · At a Glance</div><h1>Everything at a glance</h1>' +
      '<p class="bs-dl">' + esc(todayDate().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }).toUpperCase() + " · " + String(s.label || "").toUpperCase()) + "</p>" +
      (g.lede && !bad(g.lede) && moneyOK(g.lede) ? '<p class="bs-lede">' + esc(g.lede) + "</p>" : "") + "</div>";
    var nums = (g.numbers || []).filter(function (x) { return x && !bad(x[0]) && (!x[3] || seesMoney()) && moneyOK(x[0]) && moneyOK(x[1]); }).slice(0, 4);
    if (nums.length) html += '<div class="bs-gnums">' + nums.map(function (x) { var can = x[2] && canOpen(x[2]); return "<" + (can ? 'a href="' + attr(hrefOf(x[2])) + '"' : "div") + "><b>" + esc(typeof x[0] === "number" ? x[0].toLocaleString("en-US") : x[0]) + "</b><span>" + esc(x[1]) + "</span></" + (can ? "a" : "div") + ">"; }).join("") + "</div>";
    (g.sections || []).forEach(function (sc) {
      var rows = (sc.rows || []).filter(function (r) { return r && !bad(r[2]) && (!r[3] || seesMoney()) && moneyOK(r[1]) && moneyOK(r[2]); });  /* shown to every seat; linked only where the seat can open the room */
      if (!rows.length && !sc.empty) return;
      html += sec(sc.title, rows.length ? rows.map(function (r) { var can = r[0] && canOpen(r[0]); return "<" + (can ? 'a href="' + attr(hrefOf(r[0])) + '"' : "div") + ' class="bs-go">' + (r[0] ? icon(r[0], "bs-gri") : "") + "<b>" + esc(r[1]) + "</b><span>" + esc(r[2]) + "</span>" + (can ? "<em>›</em>" : "") + "</" + (can ? "a" : "div") + ">"; }).join("") : '<p class="bs-mut">' + esc(sc.empty) + "</p>", bad(sc.right) ? "" : sc.right);
    });
    var al = (call(C.needs, seat()) || []).filter(function (a) { return a && !bad(a[1]) && moneyOK(a[1]) && (!a[2] || canOpen(a[2])); });
    html += sec("What needs you", al.length ? al.slice(0, 10).map(needRow).join("") : '<p class="bs-mut">Nothing needs you right now.</p>', al.length ? n(al.length, "item") : "clear");
    var mine = (C.rooms || []).filter(function (r) { return canOpen(r.k) && !r.hidden; });
    html += sec("Every room", mine.map(function (r) { var f = figure(r.k); return '<a class="bs-rr" href="' + attr(hrefOf(r.k)) + '">' + icon(r.k) + "<b>" + esc(label(r)) + "</b><span>" + esc(f[1]) + '</span><em class="v">' + esc(f[0]) + "</em></a>"; }).join(""), n(mine.length, "room"));
    var bus = (call(C.bus) || []).filter(function (b) { return b && !bad(b[1]) && moneyOK(b[1]); }).slice(0, 25);
    html += sec("The bus — what happened", bus.length ? bus.map(function (b) { return '<div class="bs-bus"><time>' + esc(bad(b[0]) ? "" : b[0]) + "</time><span>" + esc(b[1]) + "</span></div>"; }).join("") : '<p class="bs-mut">Quiet so far.</p>');
    return html + "</div>";
  }

  /* ---------------- the room kicker: the house name on every room ---------------- */
  function kickHTML() {
    var r = room(active), w = r && (C.wings || []).filter(function (x) { return x.k === r.wing; })[0];
    var note = r && !canOpen(r.k) ? '<div class="bs-card bs-notseat">This room is not on the ' + esc(seat().label) + ' seat, so it stays closed. Switch “Viewing as” at the top to see it as the person who works it.</div>' : "";
    return '<div class="bs-roomkick" id="bsKick"><span class="bs-hk">' + esc(houseName()) + "</span>" + (w ? " · " + esc(w.name) : "") + (r ? " · " + esc(r.label) : "") + "</div>" + note;
  }

  /* ---------------- render ---------------- */
  function render() {
    if (!mountEl) return;
    var old = mountEl.querySelectorAll(":scope > .bs-view"); old.forEach(function (x) { x.remove(); });
    mountEl.classList.toggle("bs-glancing", mode === "glance");
    /* privilege gate on the legacy page underneath: closed toggle (money seats, home), shut (anyone else on home,
       or a room outside the seat's rooms reached by a typed address) */
    var gate = mode === "home" ? (legacyOK() ? "toggle" : "shut") : (mode === "room" && active && !canOpen(active)) ? "shut" : "";
    mountEl.classList.toggle("bs-lg", !!gate); mountEl.classList.toggle("bs-lno", gate === "shut"); mountEl.classList.remove("bs-lopen");
    var v = document.createElement("div"); v.className = "bs-view bs-view-" + mode;
    var dk = mode === "home" && viewKey() === "desktop";
    v.innerHTML = mode === "home" ? (dk ? deskHTML() : planHTML()) : mode === "glance" ? glanceHTML() : kickHTML();
    mountEl.insertBefore(v, mountEl.firstChild);
    document.documentElement.classList.toggle("bs-desktop", dk); if (!dk) { document.documentElement.classList.remove("bs-deskmax"); var ot = document.getElementById("bsTask"); if (ot) ot.remove(); }
    if (dk) wireDesk(v);
    var lt = v.querySelector("#bsLegT");
    if (lt) lt.onclick = function () { var on = !mountEl.classList.contains("bs-lopen"); mountEl.classList.toggle("bs-lopen", on); lt.setAttribute("aria-expanded", on ? "true" : "false");
      if (on) setTimeout(function () { if (lt.scrollIntoView) lt.scrollIntoView({ block: "start", behavior: "smooth" }); }, 60); };
    var title = mode === "home" ? "Birdseye" : mode === "glance" ? "At a glance" : ((room(active) || {}).label || "");
    document.title = title + " · " + houseName() + " · " + C.brand.name;
  }
  function paintAll() { paintHeader(); paintDock(); dockMag(); paintBack(); render(); if (els.drawer && C.helper) paintDrawer(); }
  BS.refresh = paintAll;

  /* ---------------- public: mount ---------------- */
  BS.mount = function (o) {
    o = o || {}; C = o.config || window.BIRDSEYE; if (!C) throw new Error("BirdseyeShell: no config");
    C.id = C.id || (C.brand && C.brand.short || "os").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    C.routing = C.routing || "multipage"; C.home = C.home || "index.html"; C.seats = C.seats || { all: { label: "Everyone", sees: "*" } };
    C.brand.aeMark = C.brand.aeMark || "birdseye/marks/ae-mark.png"; C.brand.aos = C.brand.aos || "birdseye/marks/aos-business.png";
    E = C.engine ? (typeof C.engine === "string" ? window[C.engine] : C.engine) : null;
    mode = o.mode || "home"; active = o.active || null;
    mountEl = o.mountEl || document.getElementById("bsMount") || document.body;
    build(); applySkin();
    if (!mountEl.parentNode.querySelector(":scope > .bs-foot") && o.footer !== false) {
      var f = document.createElement("div"); f.innerHTML = footer(); (o.footerHost || mountEl.parentNode).appendChild(f.firstChild);
    }
    paintAll();
    return BS;
  };

  /* ---------------- public: legacy adoption ---------------- */
  BS.replaceLegacy = function (sels) {
    document.documentElement.classList.add("bs-on");
    (sels || []).forEach(function (s) { document.querySelectorAll(s).forEach(function (x) { x.classList.add("bs-legacy-off"); x.setAttribute("aria-hidden", "true"); }); });
  };
  BS.roomForHref = function (href) {
    href = String(href || "").split("#")[0].split("?")[0].split("/").pop();
    var r = (C.rooms || []).filter(function (x) { return x.href && x.href.split("/").pop() === href; })[0];
    return r ? r.k : null;
  };
  /* AMERICAN SPELLING on every visible string a legacy page draws (house rule): text nodes only — never an href,
     a value, a data key, an <option> with no value attribute (its text is its value) or anything typed into a field */
  var SKIPTAG = /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|INPUT|NOSCRIPT|TEMPLATE)$/;
  function skipEl(e) { return SKIPTAG.test(e.nodeName) || e.isContentEditable || (e.nodeName === "OPTION" && !e.hasAttribute("value")); }
  function americanize(root) {
    if (!root) return;
    if (root.nodeType === 3) { var p0 = root.parentNode; if (p0 && p0.nodeType === 1 && !skipEl(p0)) { var t0 = root.nodeValue, u0 = us(t0); if (u0 !== t0) root.nodeValue = u0; } return; }
    if (root.nodeType !== 1 || skipEl(root)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (nd) { for (var e = nd.parentNode; e && e !== root.parentNode; e = e.parentNode) { if (e.nodeType === 1 && skipEl(e)) return NodeFilter.FILTER_REJECT; } return NodeFilter.FILTER_ACCEPT; } }), nd, t, u;
    while ((nd = w.nextNode())) { t = nd.nodeValue; if (!/[a-z]/i.test(t)) continue; u = us(t); if (u !== t) nd.nodeValue = u; }
  }
  BS.americanize = americanize;
  var spellObs = null;
  function watchSpelling() {
    if (spellObs || C.americanize === false || !window.MutationObserver) return;
    americanize(document.body); if (document.title) document.title = us(document.title);
    spellObs = new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === "characterData") americanize(m.target); else for (var i = 0; i < m.addedNodes.length; i++) americanize(m.addedNodes[i]); }); });
    spellObs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  BS.adopt = function (o) {
    o = o || {}; C = o.config || window.BIRDSEYE; if (!C) return;
    var file = o.active || (location.pathname.split("/").pop() || "index.html");
    var home = file === C.home;
    BS.replaceLegacy(C.legacyChrome || [".sidebar", ".topbar", ".mobilebar", ".nav-backdrop", ".ae-credit", ".hamburger", ".manualbtn", ".man-fab", ".as-fab", "#aeCooFab", ".skinpill"]);
    BS.mount({ config: C, mode: home ? (location.hash === "#glance" ? "glance" : "home") : "room", active: home ? null : BS.roomForHref(file), mountEl: o.content, footerHost: o.content && o.content.parentNode });
    watchSpelling();
  };
})();

/* DOCK SETTINGS (Anthony, Nov 27 2026, 5:09 PM): size, magnification, auto hide, open dots and recent rooms live in ae-dock-prefs.js beside this file. */
;(function () { var s = document.currentScript && document.currentScript.src; if (!s || window.BirdseyeDock) return; var e = document.createElement("script"); e.src = s.replace(/birdseye-shell\.js.*$/, "ae-dock-prefs.js?v=4"); document.head.appendChild(e); })();
