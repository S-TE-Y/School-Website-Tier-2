/* Renders the departments tab set from the departments data; deep links such as #dept-ict select the matching tab. */
(function () {
  "use strict";

  var M = window.Mwangaza;

  function list(items) {
    return "<ul class=\"highlight-list\">" + items.map(function (item) {
      return "<li>" + M.utils.icon("i-check") + "<span>" + M.utils.escapeHtml(item) + "</span></li>";
    }).join("") + "</ul>";
  }

  function panelHtml(dept) {
    return (
      '<div class="dept-panel">' +
      '<div class="dept-panel__media"><img src="' + M.utils.escapeHtml(dept.image) + '" alt="' + M.utils.escapeHtml(dept.alt) + '" width="940" height="650" loading="lazy" decoding="async"></div>' +
      '<div class="dept-panel__body">' +
      "<h2>" + M.utils.escapeHtml(dept.name) + "</h2>" +
      '<p class="lead">' + M.utils.escapeHtml(dept.intro) + "</p>" +
      '<div class="grid grid--2">' +
      "<div><h3>Subjects and Learning Areas</h3>" + list(dept.subjects) + "</div>" +
      "<div><h3>Educational Objectives</h3>" + list(dept.objectives) + "</div>" +
      "</div>" +
      "<h3>Department Highlights</h3>" + list(dept.highlights) +
      "</div></div>"
    );
  }

  function render(root) {
    var depts = M.departments;
    var hash = window.location.hash.replace("#", "");
    var selected = depts.filter(function (dept) { return dept.id === hash; })[0] || depts[0];

    var tabs = depts.map(function (dept) {
      var isSelected = dept.id === selected.id;
      return '<button type="button" role="tab" class="tab" id="tab-' + dept.id + '" aria-controls="panel-' + dept.id + '" aria-selected="' + isSelected + '" tabindex="' + (isSelected ? "0" : "-1") + '">' +
        M.utils.escapeHtml(dept.name) + "</button>";
    }).join("");

    var panels = depts.map(function (dept) {
      return '<div class="tab-panel" role="tabpanel" id="panel-' + dept.id + '" aria-labelledby="tab-' + dept.id + '"' + (dept.id === selected.id ? "" : " hidden") + ">" +
        panelHtml(dept) + "</div>";
    }).join("");

    root.innerHTML = '<div class="tabs__list" role="tablist" aria-label="Departments">' + tabs + "</div>" + panels;
  }

  M.departmentsView = {
    init: function () {
      M.utils.$$("[data-department-tabs]").forEach(render);
    }
  };
})();
