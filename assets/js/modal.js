/* Reusable modal dialog with focus management, Escape to close, and backdrop click to close. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var overlay = null;
  var returnFocusTo = null;

  function focusables() {
    return M.utils.$$('button:not([disabled]), a[href], input, [tabindex]:not([tabindex="-1"])', overlay)
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function isOpen() {
    return overlay !== null && overlay.classList.contains("is-open");
  }

  function close() {
    if (!isOpen()) return;
    overlay.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    M.utils.$("[data-modal-content]", overlay).innerHTML = "";
    if (returnFocusTo && document.body.contains(returnFocusTo)) returnFocusTo.focus();
    returnFocusTo = null;
  }

  function onKeydown(event) {
    if (!isOpen()) return;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "Tab") {
      var items = focusables();
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function ensure() {
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.className = "modal";
    overlay.innerHTML =
      '<div class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
      '<button type="button" class="modal__close" data-modal-close aria-label="Close">' + M.utils.icon("i-close") + "</button>" +
      '<div class="modal__body" data-modal-content></div></div>';
    document.body.appendChild(overlay);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay || event.target.closest("[data-modal-close]")) close();
    });
    document.addEventListener("keydown", onKeydown);
    return overlay;
  }

  function open(html, trigger) {
    ensure();
    returnFocusTo = trigger || document.activeElement;
    M.utils.$("[data-modal-content]", overlay).innerHTML = html;
    overlay.classList.add("is-open");
    document.body.classList.add("is-locked");
    var closeButton = M.utils.$("[data-modal-close]", overlay);
    if (closeButton) closeButton.focus();
  }

  M.modal = { open: open, close: close, isOpen: isOpen };
})();
