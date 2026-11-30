/* Header behaviour: sticky shadow, desktop dropdowns, mobile menu, active links and announcement bar. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var $ = M.utils.$;
  var $$ = M.utils.$$;
  var desktopQuery = window.matchMedia("(min-width: 1024px)");

  function setBodyLocked(locked) {
    document.body.classList.toggle("is-locked", locked);
  }

  function closeAllDropdowns(except) {
    $$("[data-dropdown-toggle]").forEach(function (toggle) {
      var panel = document.getElementById(toggle.getAttribute("aria-controls"));
      if (toggle === except) return;
      toggle.setAttribute("aria-expanded", "false");
      if (panel) panel.classList.remove("is-open");
    });
  }

  function initDesktopDropdowns() {
    $$("[data-dropdown-toggle]").forEach(function (toggle) {
      var panel = document.getElementById(toggle.getAttribute("aria-controls"));
      if (!panel) return;
      var wrapper = toggle.closest(".has-dropdown");

      function open() {
        closeAllDropdowns(toggle);
        toggle.setAttribute("aria-expanded", "true");
        panel.classList.add("is-open");
      }

      function close(returnFocus) {
        toggle.setAttribute("aria-expanded", "false");
        panel.classList.remove("is-open");
        if (returnFocus) toggle.focus();
      }

      toggle.addEventListener("click", function () {
        if (toggle.getAttribute("aria-expanded") === "true") {
          close(false);
        } else {
          open();
        }
      });

      if (wrapper) {
        wrapper.addEventListener("mouseenter", function () {
          if (desktopQuery.matches && window.matchMedia("(hover: hover)").matches) open();
        });
        wrapper.addEventListener("mouseleave", function () {
          if (desktopQuery.matches && window.matchMedia("(hover: hover)").matches) close(false);
        });
      }

      panel.addEventListener("keydown", function (event) {
        if (event.key === "Escape") close(true);
      });
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".has-dropdown")) closeAllDropdowns(null);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeAllDropdowns(null);
    });
  }

  function initMobileMenu() {
    var toggle = $("[data-mobile-toggle]");
    var menu = $("#mobile-menu");
    if (!toggle || !menu) return;

    function isOpen() {
      return menu.classList.contains("is-open");
    }

    function open() {
      menu.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      setBodyLocked(true);
      var firstLink = menu.querySelector("a, button");
      if (firstLink) firstLink.focus();
    }

    function close(returnFocus) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      setBodyLocked(false);
      $$(".mobile-menu__sub", menu).forEach(function (sub) { sub.classList.remove("is-open"); });
      $$(".mobile-menu__toggle", menu).forEach(function (btn) { btn.setAttribute("aria-expanded", "false"); });
      if (returnFocus) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      if (isOpen()) {
        close(true);
      } else {
        open();
      }
    });

    $$(".mobile-menu__toggle", menu).forEach(function (button) {
      var sub = document.getElementById(button.getAttribute("aria-controls"));
      button.addEventListener("click", function () {
        var expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        if (sub) sub.classList.toggle("is-open", !expanded);
      });
    });

    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", function () { close(false); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) close(true);
    });

    desktopQuery.addEventListener("change", function (event) {
      if (event.matches && isOpen()) close(false);
    });

    close(false);
  }

  function initStickyShadow() {
    var header = $(".site-header");
    if (!header) return;
    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function markActiveLinks() {
    var current = window.location.pathname.split("/").pop() || "index.html";
    $$("[data-nav-link]").forEach(function (link) {
      var target = (link.getAttribute("href") || "").split("#")[0].split("?")[0];
      if (target && target === current) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initAnnouncement() {
    var bar = $("[data-announcement]");
    var close = $("[data-announcement-close]");
    if (!bar || !close) return;
    close.addEventListener("click", function () {
      bar.hidden = true;
    });
  }

  M.navigation = {
    init: function () {
      markActiveLinks();
      initStickyShadow();
      initDesktopDropdowns();
      initMobileMenu();
      initAnnouncement();
    }
  };
})();
