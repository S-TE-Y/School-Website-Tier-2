/* News and events listings: category and timing filters, live search, Load More, empty states, and detail modal with deep links. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var PAGE_SIZE = 6;

  function sortItems(kind, items) {
    return items.slice().sort(function (a, b) {
      if (kind === "news") return a.date < b.date ? 1 : -1;
      return a.date > b.date ? 1 : -1;
    });
  }

  function matchesText(item, kind, query) {
    if (!query) return true;
    var fields = [item.title, item.category, kind === "news" ? item.excerpt : item.description, kind === "events" ? item.location : ""];
    return fields.join(" ").toLowerCase().indexOf(query) !== -1;
  }

  function articleModal(article) {
    return (
      '<div class="modal__media"><img src="' + M.utils.escapeHtml(article.image) + '" alt="' + M.utils.escapeHtml(article.imageAlt) + '" width="940" height="650"></div>' +
      '<div class="modal__meta"><span class="badge badge--' + article.category.toLowerCase() + '">' + M.utils.escapeHtml(article.category) + "</span>" +
      "<span><time datetime=\"" + article.date + '">' + M.utils.formatDate(article.date) + "</time></span></div>" +
      '<h2 id="modal-title">' + M.utils.escapeHtml(article.title) + "</h2>" +
      article.content.map(function (paragraph) { return "<p>" + M.utils.escapeHtml(paragraph) + "</p>"; }).join("")
    );
  }

  function eventModal(event) {
    return (
      '<div class="modal__media"><img src="' + M.utils.escapeHtml(event.image) + '" alt="' + M.utils.escapeHtml(event.imageAlt) + '" width="940" height="650"></div>' +
      '<div class="modal__meta"><span class="badge badge--' + event.category.toLowerCase() + '">' + M.utils.escapeHtml(event.category) + "</span>" +
      '<span class="badge ' + (M.utils.isUpcoming(event.date) ? "badge--upcoming" : "badge--past") + '">' + (M.utils.isUpcoming(event.date) ? "Upcoming" : "Past") + "</span></div>" +
      '<h2 id="modal-title">' + M.utils.escapeHtml(event.title) + "</h2>" +
      "<p><strong>Date:</strong> " + M.utils.formatDate(event.date) + "<br><strong>Time:</strong> " + M.utils.escapeHtml(event.time) +
      "<br><strong>Location:</strong> " + M.utils.escapeHtml(event.location) + "</p>" +
      "<p>" + M.utils.escapeHtml(event.description) + "</p>"
    );
  }

  function findById(collection, id) {
    return collection.filter(function (item) { return item.id === id; })[0] || null;
  }

  function openDetail(kind, id, trigger) {
    if (kind === "news") {
      var article = findById(M.news, id);
      if (article) M.modal.open(articleModal(article), trigger);
    } else {
      var event = findById(M.events, id);
      if (event) M.modal.open(eventModal(event), trigger);
    }
  }

  function initListing(root) {
    var kind = root.getAttribute("data-listing");
    var source = sortItems(kind, kind === "news" ? M.news : M.events);
    var list = M.utils.$("[data-listing-list]", root);
    var search = M.utils.$("[data-listing-search]", root);
    var clear = M.utils.$("[data-listing-clear]", root);
    var status = M.utils.$("[data-listing-status]", root);
    var empty = M.utils.$("[data-listing-empty]", root);
    var more = M.utils.$("[data-load-more]", root);
    var chips = M.utils.$$("[data-listing-filter]", root);
    var timing = M.utils.$("[data-timing-filter]", root);
    var category = "All";
    var shown = PAGE_SIZE;

    function filtered() {
      var query = search.value.trim().toLowerCase();
      var timingValue = timing ? timing.value : "all";
      return source.filter(function (item) {
        if (category !== "All" && item.category !== category) return false;
        if (kind === "events" && timingValue !== "all") {
          var upcoming = M.utils.isUpcoming(item.date);
          if ((timingValue === "upcoming") !== upcoming) return false;
        }
        return matchesText(item, kind, query);
      });
    }

    function render(reset) {
      if (reset) shown = PAGE_SIZE;
      var items = filtered();
      var visible = items.slice(0, shown);
      list.innerHTML = visible.map(function (item) {
        return kind === "news" ? M.utils.newsCard(item) : M.utils.eventCard(item);
      }).join("");
      empty.hidden = items.length > 0;
      more.hidden = visible.length >= items.length;
      more.textContent = "Load More (" + (items.length - visible.length) + " remaining)";
      status.textContent = items.length + (items.length === 1 ? " item" : " items") + " shown";
      clear.hidden = !search.value;
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-listing-filter") === category));
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        category = chip.getAttribute("data-listing-filter");
        render(true);
      });
    });
    if (timing) timing.addEventListener("change", function () { render(true); });
    search.addEventListener("input", function () { render(true); });
    clear.addEventListener("click", function () {
      search.value = "";
      render(true);
      search.focus();
    });
    more.addEventListener("click", function () {
      shown += PAGE_SIZE;
      render(false);
    });

    render(true);
  }

  function initDetailLinks() {
    document.addEventListener("click", function (event) {
      var article = event.target.closest("[data-article-open]");
      if (article) return openDetail("news", article.getAttribute("data-article-open"), article);
      var eventButton = event.target.closest("[data-event-open]");
      if (eventButton) openDetail("events", eventButton.getAttribute("data-event-open"), eventButton);
    });
  }

  function openFromQuery() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("article")) openDetail("news", params.get("article"), null);
    if (params.get("event")) openDetail("events", params.get("event"), null);
  }

  M.listings = {
    init: function () {
      initDetailLinks();
      M.utils.$$("[data-listing]").forEach(initListing);
      openFromQuery();
    }
  };
})();
