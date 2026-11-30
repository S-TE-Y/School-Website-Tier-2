/* Accessible tab sets with arrow-key navigation; panels are shown or hidden with the hidden attribute. */
(function () {
  "use strict";

  var M = window.Mwangaza;

  function activate(tabs, tab, focus) {
    tabs.forEach(function (other) {
      var selected = other === tab;
      other.setAttribute("aria-selected", String(selected));
      other.setAttribute("tabindex", selected ? "0" : "-1");
      var panel = document.getElementById(other.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    if (focus) tab.focus();
  }

  function initTabSet(root) {
    var tabs = M.utils.$$("[role='tab']", root);
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () { activate(tabs, tab, false); });
      tab.addEventListener("keydown", function (event) {
        var index = tabs.indexOf(tab);
        var next = null;
        if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
        if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === "Home") next = tabs[0];
        if (event.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          activate(tabs, next, true);
        }
      });
    });

    var initial = tabs.filter(function (tab) { return tab.getAttribute("aria-selected") === "true"; })[0] || tabs[0];
    activate(tabs, initial, false);
  }

  M.tabs = {
    init: function () {
      M.utils.$$("[data-tabs]").forEach(initTabSet);
    }
  };
})();
