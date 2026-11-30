/* Global initialisation, shared utilities and card rendering used across pages. */
(function () {
  "use strict";

  var M = window.Mwangaza;

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseIsoDate(iso) {
    var parts = String(iso).split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  function formatDate(iso) {
    return parseIsoDate(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function startOfToday() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function isUpcoming(iso) {
    return parseIsoDate(iso) >= startOfToday();
  }

  function icon(name, extraClass) {
    return '<svg class="icon ' + (extraClass || "") + '" aria-hidden="true" focusable="false"><use href="#' + name + '"></use></svg>';
  }

  function categoryClass(category) {
    return "badge--" + String(category).toLowerCase();
  }

  function newsCard(article, options) {
    var asLink = options && options.asLink;
    var action = asLink
      ? '<a class="card__link" href="news.html?article=' + encodeURIComponent(article.id) + '">Read More ' + icon("i-arrow-right") + '<span class="visually-hidden">: ' + escapeHtml(article.title) + "</span></a>"
      : '<button type="button" class="card__link" data-article-open="' + escapeHtml(article.id) + '">Read More ' + icon("i-arrow-right") + '<span class="visually-hidden">: ' + escapeHtml(article.title) + "</span></button>";
    return (
      '<li class="news-list-item">' +
      '<article class="card">' +
      '<div class="card__media"><img src="' + escapeHtml(article.image) + '" alt="' + escapeHtml(article.imageAlt) + '" width="940" height="650" loading="lazy" decoding="async"></div>' +
      '<div class="card__body">' +
      '<div class="card__meta"><span class="badge ' + categoryClass(article.category) + '">' + escapeHtml(article.category) + "</span>" +
      '<time datetime="' + escapeHtml(article.date) + '">' + formatDate(article.date) + "</time></div>" +
      "<h3>" + escapeHtml(article.title) + "</h3>" +
      "<p>" + escapeHtml(article.excerpt) + "</p>" +
      '<div class="card__footer">' + action + "</div>" +
      "</div></article></li>"
    );
  }

  function eventCard(event, options) {
    var past = !isUpcoming(event.date);
    var date = parseIsoDate(event.date);
    var asLink = options && options.asLink;
    var action = asLink
      ? '<a class="card__link" href="events.html?event=' + encodeURIComponent(event.id) + '">View Details ' + icon("i-arrow-right") + '<span class="visually-hidden">: ' + escapeHtml(event.title) + "</span></a>"
      : '<button type="button" class="card__link" data-event-open="' + escapeHtml(event.id) + '">View Details ' + icon("i-arrow-right") + '<span class="visually-hidden">: ' + escapeHtml(event.title) + "</span></button>";
    return (
      '<li class="event-row' + (past ? " is-past" : "") + '">' +
      '<div class="event-date" aria-hidden="true"><span class="event-date__day">' + date.getDate() + '</span>' +
      '<span class="event-date__month">' + date.toLocaleDateString("en-GB", { month: "short" }) + '</span>' +
      '<span class="event-date__year">' + date.getFullYear() + "</span></div>" +
      '<article class="card card--flat event-row__card">' +
      '<div class="card__meta"><span class="badge ' + categoryClass(event.category) + '">' + escapeHtml(event.category) + "</span>" +
      '<span class="badge ' + (past ? "badge--past" : "badge--upcoming") + '">' + (past ? "Past" : "Upcoming") + "</span></div>" +
      "<h3>" + escapeHtml(event.title) + "</h3>" +
      '<p class="caption">' + icon("i-map-pin") + " " + escapeHtml(event.location) + " &middot; " + escapeHtml(event.time) + "</p>" +
      '<div class="card__footer">' + action + "</div>" +
      "</article></li>"
    );
  }

  function renderHomepagePreviews() {
    $$("[data-preview='news']").forEach(function (list) {
      var latest = M.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 3);
      list.innerHTML = latest.map(function (item) { return newsCard(item, { asLink: true }); }).join("");
    });
    $$("[data-preview='events']").forEach(function (list) {
      var upcoming = M.events
        .filter(function (item) { return isUpcoming(item.date); })
        .sort(function (a, b) { return a.date > b.date ? 1 : -1; })
        .slice(0, 3);
      list.innerHTML = upcoming.map(function (item) { return eventCard(item, { asLink: true }); }).join("");
    });
  }

  function initBackToTop() {
    var button = $("[data-back-to-top]");
    if (!button) return;
    var update = function () {
      button.classList.toggle("is-visible", window.scrollY > 600);
    };
    window.addEventListener("scroll", update, { passive: true });
    button.addEventListener("click", function () {
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
    update();
  }

  function injectSprite() {
    document.body.insertAdjacentHTML("afterbegin", M.spriteMarkup);
  }

  var FEATURE_MODULES = [
    "navigation",
    "slider",
    "accordion",
    "departmentsView",
    "achievementsView",
    "tabs",
    "search",
    "animations",
    "forms",
    "galleryView",
    "listings"
  ];

  function initFeatures() {
    FEATURE_MODULES.forEach(function (name) {
      if (M[name] && typeof M[name].init === "function") M[name].init();
    });
  }

  function init() {
    injectSprite();
    renderHomepagePreviews();
    initFeatures();
    initBackToTop();
  }

  M.utils = {
    $: $,
    $$: $$,
    escapeHtml: escapeHtml,
    parseIsoDate: parseIsoDate,
    formatDate: formatDate,
    isUpcoming: isUpcoming,
    icon: icon,
    newsCard: newsCard,
    eventCard: eventCard
  };

  document.addEventListener("DOMContentLoaded", init);
})();
