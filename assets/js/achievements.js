/* Renders the achievements grid with category filters and a year-ordered timeline from the achievements data. */
(function () {
  "use strict";

  var M = window.Mwangaza;

  function card(item) {
    return (
      '<li class="card">' +
      '<div class="card__media"><img src="' + M.utils.escapeHtml(item.image) + '" alt="' + M.utils.escapeHtml(item.alt) + '" width="940" height="650" loading="lazy" decoding="async"></div>' +
      '<div class="card__body"><div class="card__meta"><span class="badge">' + M.utils.escapeHtml(item.category) + "</span>" +
      "<span>" + item.year + "</span></div>" +
      "<h3>" + M.utils.escapeHtml(item.title) + "</h3>" +
      "<p>" + M.utils.escapeHtml(item.description) + "</p></div></li>"
    );
  }

  function timelineItem(item) {
    return (
      '<li class="timeline__item"><span class="timeline__dot" aria-hidden="true"></span>' +
      '<span class="timeline__year">' + item.year + "</span>" +
      '<article class="timeline__card"><h3>' + M.utils.escapeHtml(item.title) + "</h3>" +
      "<p>" + M.utils.escapeHtml(item.category) + ": " + M.utils.escapeHtml(item.description) + "</p></article></li>"
    );
  }

  function initAchievements(root) {
    var grid = M.utils.$("[data-achievement-grid]", root);
    var empty = M.utils.$("[data-achievement-empty]", root);
    var chips = M.utils.$$("[data-achievement-filter]", root);

    function render(category) {
      var items = M.achievements.filter(function (item) {
        return category === "All" || item.category === category;
      });
      grid.innerHTML = items.map(card).join("");
      empty.hidden = items.length > 0;
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("data-achievement-filter") === category));
      });
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () { render(chip.getAttribute("data-achievement-filter")); });
    });
    render("All");
  }

  function initTimeline() {
    var list = M.utils.$("[data-achievement-timeline]");
    if (!list) return;
    var sorted = M.achievements.slice().sort(function (a, b) { return a.year - b.year; });
    list.innerHTML = sorted.map(timelineItem).join("");
  }

  M.achievementsView = {
    init: function () {
      M.utils.$$("[data-achievement-root]").forEach(initAchievements);
      initTimeline();
    }
  };
})();
