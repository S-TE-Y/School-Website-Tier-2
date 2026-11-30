/* Site-wide search across static pages, programmes, departments, news and events. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var STATIC_PAGES = [
    { type: "Page", title: "Home", href: "index.html", text: "Mwangaza Academy welcome homepage admissions news events" },
    { type: "Page", title: "About the School", href: "about.html", text: "mission vision values principal leadership history timeline" },
    { type: "Page", title: "Admissions", href: "admissions.html", text: "apply application requirements documents fees interview assessment FAQ" },
    { type: "Page", title: "Academics", href: "academics.html", text: "curriculum learning areas terms calendar assessment learning support" },
    { type: "Program", title: "Early Years Education", href: "academics.html#early-years", text: "early years pre-primary play learning foundation" },
    { type: "Program", title: "Primary Education", href: "academics.html#primary", text: "primary grades literacy numeracy" },
    { type: "Program", title: "Junior Secondary", href: "academics.html#junior-secondary", text: "junior secondary grade 7 8 9 subjects" },
    { type: "Program", title: "Senior Secondary", href: "academics.html#senior-secondary", text: "senior secondary pathways STEM arts social sciences" },
    { type: "Page", title: "Departments", href: "departments.html", text: "languages mathematics sciences humanities ICT creative arts physical education" },
    { type: "Page", title: "School Life", href: "school-life.html", text: "clubs sports arts leadership trips wellbeing student life" },
    { type: "Page", title: "Achievements", href: "achievements.html", text: "awards competitions sports academic student achievements" },
    { type: "Page", title: "News", href: "news.html", text: "news articles announcements sports academic community" },
    { type: "Page", title: "Events", href: "events.html", text: "events calendar meetings sports academic community" },
    { type: "Page", title: "Gallery", href: "gallery.html", text: "photos gallery campus students sports facilities" },
    { type: "Page", title: "Contact", href: "contact.html", text: "contact phone email address hours map whatsapp message" }
  ];

  function buildIndex() {
    var departments = (M.departments || []).map(function (dept) {
      return { type: "Department", title: dept.name, href: "departments.html#" + dept.id, text: dept.intro };
    });
    var news = (M.news || []).map(function (item) {
      return { type: "News", title: item.title, href: "news.html?article=" + encodeURIComponent(item.id), text: item.excerpt + " " + item.category };
    });
    var events = (M.events || []).map(function (item) {
      return { type: "Event", title: item.title, href: "events.html?event=" + encodeURIComponent(item.id), text: item.description + " " + item.category };
    });
    return STATIC_PAGES.concat(departments, news, events);
  }

  function matches(entry, terms) {
    var haystack = (entry.title + " " + entry.text + " " + entry.type).toLowerCase();
    return terms.every(function (term) { return haystack.indexOf(term) !== -1; });
  }

  function search(query) {
    var terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return buildIndex().filter(function (entry) { return matches(entry, terms); });
  }

  function renderResults(list, status, results, query) {
    if (!query.trim()) {
      list.innerHTML = "";
      status.textContent = "Type to search the website.";
      return;
    }
    if (!results.length) {
      list.innerHTML = "";
      status.textContent = "No results found for \u201C" + query.trim() + "\u201D. Try a shorter or different word.";
      return;
    }
    status.textContent = results.length + (results.length === 1 ? " result" : " results") + " found.";
    list.innerHTML = results.slice(0, 12).map(function (entry) {
      return (
        "<li><a href=\"" + entry.href + "\">" +
        '<span class="search-results__type">' + M.utils.escapeHtml(entry.type) + "</span>" +
        '<span class="search-results__title">' + M.utils.escapeHtml(entry.title) + "</span>" +
        '<span class="search-results__desc">' + M.utils.escapeHtml(String(entry.text).slice(0, 120)) + "</span></a></li>"
      );
    }).join("");
  }

  function init() {
    var panel = M.utils.$("[data-search-panel]");
    if (!panel) return;
    var input = M.utils.$("[data-search-input]", panel);
    var form = M.utils.$("[data-search-form]", panel);
    var clear = M.utils.$("[data-search-clear]", panel);
    var list = M.utils.$("[data-search-results]", panel);
    var status = M.utils.$("[data-search-status]", panel);
    var lastTrigger = null;

    function open(trigger) {
      lastTrigger = trigger || document.activeElement;
      panel.classList.add("is-open");
      document.body.classList.add("is-locked");
      input.focus();
    }

    function close() {
      if (!panel.classList.contains("is-open")) return;
      panel.classList.remove("is-open");
      document.body.classList.remove("is-locked");
      if (lastTrigger) lastTrigger.focus();
    }

    function update() {
      clear.hidden = !input.value;
      renderResults(list, status, search(input.value), input.value);
    }

    M.utils.$$("[data-search-open]").forEach(function (button) {
      button.addEventListener("click", function () { open(button); });
    });
    M.utils.$("[data-search-close]", panel).addEventListener("click", close);
    panel.addEventListener("click", function (event) {
      if (event.target === panel) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
    input.addEventListener("input", update);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      update();
    });
    clear.addEventListener("click", function () {
      input.value = "";
      update();
      input.focus();
    });
  }

  M.search = { init: init };
})();
