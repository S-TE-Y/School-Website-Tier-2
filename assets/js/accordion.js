/* Accessible accordions: each trigger controls a region and toggles its expanded state. */
(function () {
  "use strict";

  var M = window.Mwangaza;

  function setOpen(trigger, panel, open) {
    trigger.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
    panel.inert = !open;
  }

  function initAccordion(root) {
    var single = root.hasAttribute("data-accordion-single");
    var triggers = M.utils.$$("[aria-controls][aria-expanded]", root);

    triggers.forEach(function (trigger) {
      var panel = document.getElementById(trigger.getAttribute("aria-controls"));
      if (!panel) return;
      setOpen(trigger, panel, trigger.getAttribute("aria-expanded") === "true");

      trigger.addEventListener("click", function () {
        var willOpen = trigger.getAttribute("aria-expanded") !== "true";
        if (single && willOpen) {
          triggers.forEach(function (other) {
            var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
            if (other !== trigger && otherPanel) setOpen(other, otherPanel, false);
          });
        }
        setOpen(trigger, panel, willOpen);
      });
    });
  }

  M.accordion = {
    init: function () {
      M.utils.$$("[data-accordion]").forEach(initAccordion);
    }
  };
})();
