/* VESPER · the evening watch — skin picker for coreyspangler.org.
   The roll happens in the inline <head> snippet (before first paint);
   this file only builds the footer control. Picking a named skin pins
   it (localStorage "cs-skin") and applies it live; "Re-roll" clears
   the pin and rolls again. No pin = a fresh roll on every page load. */
(function () {
  var SKINS = [
    ["docket", "Municipal Docket", "light"],
    ["modern", "Civic Modern", "light"],
    ["workbench", "Workbench", "dark"],
    ["broadsheet", "Broadsheet", "light"],
    ["notebook", "Field Notebook", "light"],
    ["blueprint", "Blueprint", "dark"],
    ["terminal", "Terminal", "dark"],
    ["desert", "Desert Stone", "light"],
    ["catalog", "Card Catalog", "light"],
    ["midcentury", "Mid-Century Poster", "light"],
    ["nightowl", "Night Owl", "dark"],
    ["parchment", "Parchment", "light"],
    ["chalkboard", "Chalkboard", "dark"],
    ["letterpress", "Letterpress", "light"],
    ["contrast", "High Contrast", "light"]
  ];
  function byId(id) {
    for (var i = 0; i < SKINS.length; i++) if (SKINS[i][0] === id) return SKINS[i];
    return SKINS[1];
  }
  function apply(skin, mode) {
    var d = document.documentElement;
    d.setAttribute("data-skin", skin[0]);
    d.setAttribute("data-mode", skin[2]);
    d.setAttribute("data-skin-mode", mode);
  }
  function build() {
    var footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".skin-switch")) return;
    var current = byId(document.documentElement.getAttribute("data-skin"));
    var wrap = document.createElement("div");
    wrap.className = "skin-switch";
    var label = document.createElement("label");
    label.setAttribute("for", "skinPicker");
    label.textContent = "Skin:";
    var sel = document.createElement("select");
    sel.id = "skinPicker";
    sel.setAttribute("aria-label", "Choose a skin for this site");
    SKINS.forEach(function (s) {
      var o = document.createElement("option");
      o.value = s[0];
      o.textContent = s[1];
      if (s[0] === current[0]) o.selected = true;
      sel.appendChild(o);
    });
    var btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Re-roll (random)";
    var note = document.createElement("span");
    note.className = "skin-note";
    function renderNote() {
      var pinned = document.documentElement.getAttribute("data-skin-mode") === "pinned";
      var cur = byId(document.documentElement.getAttribute("data-skin"));
      note.textContent = pinned
        ? cur[1] + " — pinned by you. It stays until you re-roll."
        : cur[1] + " — rolled for this visit. A different one may come up next load.";
    }
    sel.addEventListener("change", function () {
      var s = byId(sel.value);
      try { localStorage.setItem("cs-skin", s[0]); } catch (e) {}
      apply(s, "pinned");
      renderNote();
    });
    btn.addEventListener("click", function () {
      try { localStorage.removeItem("cs-skin"); } catch (e) {}
      var cur = document.documentElement.getAttribute("data-skin");
      var pool = SKINS.filter(function (s) { return s[0] !== cur; });
      var s = pool[Math.floor(Math.random() * pool.length)];
      sel.value = s[0];
      apply(s, "random");
      renderNote();
    });
    wrap.appendChild(label);
    wrap.appendChild(sel);
    wrap.appendChild(btn);
    wrap.appendChild(note);
    footer.appendChild(wrap);
    renderNote();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
