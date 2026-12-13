/* ONE ENGINE FORWARDER (Lane AOS Lookout, Dec 13 2026). This office's own copy of the Birdseye shell is retired: every AOS runs the
   one engine at https://aexpos.com/birdseye/birdseye-shell.js, so a fix there reaches every office at once (Anthony, Dec 13 2026,
   12:54 AM: "I don't wanna do double work ... look at what fucks it up every time ... and stop doing that"). The office's loader
   points at the engine; this file only catches an old link. Never put a copy of the shell back here (aehub
   machines/ship-gate/aos-office-guard.cjs fails the change). The full old copy is in git history. */
(function () { if (window.BirdseyeShell || document.getElementById("bsEngineFwd")) return;
  var s = document.createElement("script"); s.id = "bsEngineFwd"; s.async = false; s.src = "https://aexpos.com/birdseye/birdseye-shell.js"; (document.head || document.documentElement).appendChild(s); })();
