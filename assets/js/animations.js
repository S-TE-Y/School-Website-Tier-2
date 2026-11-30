/* Scroll reveal and animated statistics driven by Intersection Observer, with reduced-motion fallbacks. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function animateCounter(element) {
    var target = Number(element.getAttribute("data-counter"));
    var suffix = element.getAttribute("data-suffix") || "";
    if (reducedMotion.matches) {
      element.textContent = target.toLocaleString("en-GB") + suffix;
      return;
    }
    var start = performance.now();
    var duration = 1600;
    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased).toLocaleString("en-GB") + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function init() {
    var revealItems = M.utils.$$(".reveal");
    var counters = M.utils.$$("[data-counter]");

    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      revealItems.forEach(function (item) { item.classList.add("is-visible"); });
      counters.forEach(animateCounter);
      return;
    }

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var target = entry.target;
        if (target.hasAttribute("data-counter")) {
          animateCounter(target);
        } else {
          target.classList.add("is-visible");
        }
        obs.unobserve(target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    revealItems.concat(counters).forEach(function (item) { observer.observe(item); });
  }

  M.animations = { init: init };
})();
