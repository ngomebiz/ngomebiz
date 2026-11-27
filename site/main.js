(function () {
  "use strict";

  var root = document.documentElement;

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  // Theme toggle (labels follow the page language: / is English, /sw/ is Kiswahili)
  var themeBtn = document.getElementById("theme-toggle");
  var sw = root.lang === "sw";
  function syncThemeLabel() {
    var dark = root.classList.contains("dark");
    themeBtn.setAttribute("aria-label", dark
      ? (sw ? "Badilisha kuwa hali ya mwanga" : "Switch to light mode")
      : (sw ? "Badilisha kuwa hali ya giza" : "Switch to dark mode"));
  }
  themeBtn.addEventListener("click", function () {
    var dark = root.classList.toggle("dark");
    save("ngome-theme", dark ? "dark" : "light");
    syncThemeLabel();
  });
  syncThemeLabel();

  // Screenshot carousel: native scroll-snap, buttons just scroll by one slide
  var track = document.getElementById("carousel");
  var prev = document.querySelector("[data-carousel-prev]");
  var next = document.querySelector("[data-carousel-next]");
  var controls = document.querySelector("[data-carousel-controls]");
  if (track && prev && next) {
    var step = function () {
      var slide = track.querySelector("li");
      return slide ? slide.getBoundingClientRect().width + 24 : 300;
    };
    var update = function () {
      var max = track.scrollWidth - track.clientWidth;
      controls.style.visibility = max > 4 ? "visible" : "hidden";
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= max - 4;
    };
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
