/* Hero carousel: autoplay with pause controls, arrows, dots, keyboard and swipe support. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var INTERVAL_MS = 6000;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function initSlider(root) {
    var slides = M.utils.$$("[data-slide]", root);
    if (slides.length < 2) return;

    var dotList = M.utils.$("[data-slider-dots]", root);
    var prevButton = M.utils.$("[data-slider-prev]", root);
    var nextButton = M.utils.$("[data-slider-next]", root);
    var toggleButton = M.utils.$("[data-slider-toggle]", root);
    var current = 0;
    var timer = null;
    var userPaused = false;
    var touchStartX = null;

    slides.forEach(function (slide, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hero__dot";
      dot.setAttribute("aria-label", "Show slide " + (index + 1) + " of " + slides.length);
      dot.addEventListener("click", function () { go(index); });
      dotList.appendChild(document.createElement("li")).appendChild(dot);
    });

  function render() {
    var dots = M.utils.$(".hero__dot", dotList);
    slides.forEach(function (slide, index) {
      var active = index === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach(function (dot, index) {
      dot.classList.toggle("is-active", index === current);
      dot.setAttribute("aria-selected", String(index === current));
    });
  }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function start() {
      stop();
      if (userPaused || reducedMotion.matches) return;
      timer = setInterval(function () { go(current + 1); }, INTERVAL_MS);
    }

    function go(index) {
      current = (index + slides.length) % slides.length;
      render();
      start();
    }

    function setPaused(paused) {
      userPaused = paused;
      if (toggleButton) {
        toggleButton.setAttribute("aria-pressed", String(paused));
        toggleButton.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
        toggleButton.innerHTML = M.utils.icon(paused ? "i-play" : "i-pause");
      }
      start();
    }

    prevButton.addEventListener("click", function () { go(current - 1); });
    nextButton.addEventListener("click", function () { go(current + 1); });
    if (toggleButton) {
      toggleButton.addEventListener("click", function () { setPaused(!userPaused); });
    }

    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", function (event) {
      if (!root.contains(event.relatedTarget)) start();
    });

    root.addEventListener("keydown", function (event) {
      if (event.target.closest("input, textarea, select")) return;
      if (event.key === "ArrowLeft") go(current - 1);
      if (event.key === "ArrowRight") go(current + 1);
    });

    root.addEventListener("touchstart", function (event) {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    root.addEventListener("touchend", function (event) {
      if (touchStartX === null) return;
      var delta = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(delta) > 50) go(delta < 0 ? current + 1 : current - 1);
    }, { passive: true });

    reducedMotion.addEventListener("change", start);
    render();
    start();
  }

  M.slider = {
    init: function () {
      M.utils.$$("[data-slider]").forEach(initSlider);
    }
  };
})();
