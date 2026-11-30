/* Photo gallery: category filter, lazy-loaded grid, and a keyboard and swipe accessible lightbox. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var state = { items: [], index: 0, touchX: null };
  var lightbox = null;

  function visibleItems(category) {
    return M.gallery.filter(function (photo) {
      return category === "All" || photo.category === category;
    });
  }

  function renderGrid(grid, items) {
    grid.innerHTML = items.map(function (photo, index) {
      return (
        '<li class="gallery-item"><button type="button" data-lightbox-open="' + index + '" aria-label="View photo: ' + M.utils.escapeHtml(photo.caption) + '">' +
        '<img src="' + M.utils.escapeHtml(photo.image) + '" alt="' + M.utils.escapeHtml(photo.alt) + '" width="940" height="650" loading="lazy" decoding="async">' +
        '<span class="gallery-item__caption">' + M.utils.escapeHtml(photo.caption) + "</span></button></li>"
      );
    }).join("");
  }

  function buildLightbox() {
    lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Photo viewer");
    lightbox.innerHTML =
      '<div class="lightbox__top"><span class="lightbox__counter" data-lb-counter></span>' +
      '<button type="button" class="lightbox__close" data-lb-close aria-label="Close photo viewer">' + M.utils.icon("i-close") + "</button></div>" +
      '<div class="lightbox__stage">' +
      '<button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Previous photo">' + M.utils.icon("i-chevron-left") + "</button>" +
      '<figure class="lightbox__figure"><img class="lightbox__image" data-lb-image alt=""><figcaption class="lightbox__caption" data-lb-caption></figcaption></figure>' +
      '<button type="button" class="lightbox__nav lightbox__nav--next" data-lb-next aria-label="Next photo">' + M.utils.icon("i-chevron-right") + "</button>" +
      "</div>";
    document.body.appendChild(lightbox);

    M.utils.$("[data-lb-close]", lightbox).addEventListener("click", closeLightbox);
    M.utils.$("[data-lb-prev]", lightbox).addEventListener("click", function () { step(-1); });
    M.utils.$("[data-lb-next]", lightbox).addEventListener("click", function () { step(1); });
    lightbox.addEventListener("click", function (event) {
      if (event.target.classList.contains("lightbox__stage")) closeLightbox();
    });
    lightbox.addEventListener("touchstart", function (event) {
      state.touchX = event.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", function (event) {
      if (state.touchX === null) return;
      var delta = event.changedTouches[0].clientX - state.touchX;
      state.touchX = null;
      if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
    }, { passive: true });
  }

  function renderLightbox() {
    var photo = state.items[state.index];
    var image = M.utils.$("[data-lb-image]", lightbox);
    image.src = photo.image;
    image.alt = photo.alt;
    M.utils.$("[data-lb-caption]", lightbox).textContent = photo.caption;
    M.utils.$("[data-lb-counter]", lightbox).textContent = (state.index + 1) + " / " + state.items.length;
  }

  function openLightbox(items, index) {
    if (!lightbox) buildLightbox();
    state.items = items;
    state.index = index;
    renderLightbox();
    lightbox.classList.add("is-open");
    document.body.classList.add("is-locked");
    M.utils.$("[data-lb-close]", lightbox).focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    if (state.trigger) state.trigger.focus();
  }

  function step(direction) {
    state.index = (state.index + direction + state.items.length) % state.items.length;
    renderLightbox();
  }

  function initGallery(root) {
    var grid = M.utils.$("[data-gallery-grid]", root);
    var chips = root.querySelectorAll("[data-gallery-filter]");
    var empty = M.utils.$("[data-gallery-empty]", root);
    var isPreview = root.hasAttribute("data-gallery-preview");
    var current = "All";

    function itemsFor(category) {
      return isPreview ? M.gallery.slice(0, 8) : visibleItems(category);
    }

    function render(category) {
      current = category;
      var items = itemsFor(category);
      renderGrid(grid, items);
      empty.hidden = items.length > 0;
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-gallery-filter") === category));
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () { render(chip.getAttribute("data-gallery-filter")); });
    });

    grid.addEventListener("click", function (event) {
      var button = event.target.closest("[data-lightbox-open]");
      if (!button) return;
      state.trigger = button;
      openLightbox(itemsFor(current), Number(button.getAttribute("data-lightbox-open")));
    });

    document.addEventListener("keydown", function (event) {
      if (!lightbox || !lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });

    render("All");
  }

  M.galleryView = {
    init: function () {
      M.utils.$$("[data-gallery]").forEach(initGallery);
    }
  };
})();
