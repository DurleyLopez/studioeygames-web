// Reborn Empire — idioma de la página (español o inglés). Orden: ?lang=en|es en la dirección, lo que eligió antes el
// visitante (si el navegador deja guardarlo) y el idioma del navegador. Sin JavaScript se ve en español.
(function () {
  var LANGS = ["es", "en"];
  var KEY = "reborn-lang";
  var NAMES = { es: "Español", en: "English" };  // los botones son banderas: el nombre sale al pasar el mouse

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function remember(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) { /* sin almacenamiento: no pasa nada */ }
  }

  function pick() {
    var match = /[?&]lang=(es|en)\b/.exec(location.search);
    if (match) return match[1];
    var saved = stored();
    if (LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.language || "es").toLowerCase();
    return nav.indexOf("es") === 0 ? "es" : "en";
  }

  function apply(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle("on", buttons[i].getAttribute("data-set") === lang);
    }
    var title = document.querySelector("title");
    if (title && title.getAttribute("data-" + lang)) title.textContent = title.getAttribute("data-" + lang);
  }

  apply(pick());
  document.addEventListener("DOMContentLoaded", function () {
    apply(document.documentElement.getAttribute("data-lang"));
    var buttons = document.querySelectorAll(".lang button");
    for (var i = 0; i < buttons.length; i++) {
      var name = NAMES[buttons[i].getAttribute("data-set")];
      buttons[i].title = name;
      buttons[i].setAttribute("aria-label", name);
      buttons[i].addEventListener("click", function () {
        var lang = this.getAttribute("data-set");
        remember(lang);
        apply(lang);
      });
    }
  });
})();
