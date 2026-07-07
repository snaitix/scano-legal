// Language toggle EN/RU. Persists choice; defaults to the browser language.
(function () {
  var KEY = "scano-legal-lang";
  var supported = ["en", "ru"];

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  function detect() {
    var s = stored();
    if (s && supported.indexOf(s) !== -1) return s;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("ru") === 0 ? "ru" : "en";
  }

  function apply(lang) {
    document.documentElement.setAttribute("lang", lang);
    var buttons = document.querySelectorAll(".langswitch button");
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(detect());
    var buttons = document.querySelectorAll(".langswitch button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var lang = this.dataset.lang;
        save(lang);
        apply(lang);
      });
    }
  });
})();
