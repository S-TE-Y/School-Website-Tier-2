/* Renders the shared header, search panel, footer and floating buttons on every page. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var icon = M.utils.icon;
  var school = M.school;

  var NAV = [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    {
      id: "academics",
      label: "Academics",
      children: [
        { label: "Academic Programs", href: "academics.html#programs" },
        { label: "Departments", href: "departments.html" },
        { label: "Early Years", href: "academics.html#early-years" },
        { label: "Primary", href: "academics.html#primary" },
        { label: "Junior Secondary", href: "academics.html#junior-secondary" },
        { label: "Senior Secondary", href: "academics.html#senior-secondary" }
      ]
    },
    { label: "Admissions", href: "admissions.html" },
    {
      id: "school-life",
      label: "School Life",
      children: [
        { label: "Student Life", href: "school-life.html#student-life" },
        { label: "Clubs", href: "school-life.html#clubs" },
        { label: "Sports", href: "school-life.html#sports" },
        { label: "Achievements", href: "achievements.html" }
      ]
    },
    { label: "News", href: "news.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "Contact", href: "contact.html" }
  ];

  var QUICK_LINKS = [
    { label: "About the School", href: "about.html" },
    { label: "Admissions", href: "admissions.html" },
    { label: "News", href: "news.html" },
    { label: "Events", href: "events.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "Contact", href: "contact.html" }
  ];

  var ACADEMIC_LINKS = [
    { label: "Academic Programs", href: "academics.html#programs" },
    { label: "Departments", href: "departments.html" },
    { label: "Early Years", href: "academics.html#early-years" },
    { label: "Primary", href: "academics.html#primary" },
    { label: "Junior Secondary", href: "academics.html#junior-secondary" },
    { label: "Senior Secondary", href: "academics.html#senior-secondary" },
    { label: "Achievements", href: "achievements.html" }
  ];

  function brand(extraClass) {
    return (
      '<a class="brand' + extraClass + '" href="index.html">' +
      '<svg class="brand__mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
      '<rect width="40" height="40" rx="8" fill="#17365D"/>' +
      '<path d="M9 19 20 11l11 8" fill="none" stroke="#D6A83F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M13 18v11h14V18" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M18 29v-6h4v6" fill="#216B4A"/></svg>' +
      '<span class="brand__text">Mwangaza Academy<small>Excellence and Character</small></span></a>'
    );
  }

  function desktopNav() {
    return NAV.map(function (item) {
      if (!item.children) {
        return '<li><a class="site-nav__link" data-nav-link href="' + item.href + '">' + item.label + "</a></li>";
      }
      var links = item.children.map(function (child) {
        return '<li><a data-nav-link href="' + child.href + '">' + child.label + "</a></li>";
      }).join("");
      return (
        '<li class="has-dropdown"><button type="button" class="site-nav__toggle" data-dropdown-toggle aria-expanded="false" aria-controls="dd-' + item.id + '">' +
        item.label + icon("i-chevron-down") + "</button>" +
        '<ul class="dropdown" id="dd-' + item.id + '">' + links + "</ul></li>"
      );
    }).join("");
  }

  function mobileNav() {
    var items = NAV.map(function (item) {
      if (!item.children) {
        return '<li><a class="mobile-menu__link" data-nav-link href="' + item.href + '">' + item.label + "</a></li>";
      }
      var links = item.children.map(function (child) {
        return '<li><a data-nav-link href="' + child.href + '">' + child.label + "</a></li>";
      }).join("");
      return (
        '<li><button type="button" class="mobile-menu__toggle" aria-expanded="false" aria-controls="mm-' + item.id + '">' +
        item.label + icon("i-chevron-down") + "</button>" +
        '<ul class="mobile-menu__sub" id="mm-' + item.id + '">' + links + "</ul></li>"
      );
    }).join("");
    return items + '<li><button type="button" class="mobile-menu__link" data-search-open>Search the website</button></li>';
  }

  function searchPanel() {
    return (
      '<div class="search-panel" data-search-panel>' +
      '<div class="search-panel__dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">' +
      '<div class="search-panel__head"><h2 id="search-title">Search the website</h2>' +
      '<button type="button" class="icon-button" data-search-close aria-label="Close search">' + icon("i-close") + "</button></div>" +
      '<form class="search-form" role="search" data-search-form>' +
      '<div class="search-form__field"><label class="visually-hidden" for="site-search-input">Search pages, news, events and programs</label>' +
      '<input id="site-search-input" type="search" autocomplete="off" placeholder="Search pages, news, events and programs" data-search-input>' +
      '<button type="button" class="search-form__clear" data-search-clear aria-label="Clear search" hidden>' + icon("i-close") + "</button></div>" +
      '<button type="submit" class="btn btn--primary">Search</button></form>' +
      '<p class="result-count" data-search-status aria-live="polite"></p>' +
      '<ul class="search-results" data-search-results></ul>' +
      "</div></div>"
    );
  }

  function headerHtml() {
    return (
      '<a class="skip-link" href="#main">Skip to main content</a>' +
      '<div class="announcement" data-announcement role="region" aria-label="Announcement">' +
      '<div class="container"><p>2027 Admissions Now Open &mdash; Discover the Mwangaza Difference. <a href="admissions.html">Start your inquiry</a></p></div>' +
      '<button type="button" class="announcement__close" data-announcement-close aria-label="Dismiss announcement">' + icon("i-close") + "</button></div>" +
      '<header class="site-header"><div class="container site-header__inner">' +
      brand("") +
      '<nav class="site-nav" aria-label="Primary"><ul class="site-nav__list">' + desktopNav() + "</ul></nav>" +
      '<div class="header-actions">' +
      '<button type="button" class="icon-button" data-search-open aria-label="Search the website" aria-haspopup="dialog">' + icon("i-search") + "</button>" +
      '<a class="btn btn--accent btn--small" href="admissions.html">Apply Now</a>' +
      '<button type="button" class="nav-toggle" data-mobile-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span><span></span></button>' +
      "</div></div>" +
      '<div class="mobile-menu" id="mobile-menu"><nav aria-label="Mobile"><ul class="mobile-menu__list">' + mobileNav() + "</ul></nav>" +
      '<div class="mobile-menu__cta"><a class="btn btn--primary" href="admissions.html">Apply Now</a></div></div>' +
      "</header>" +
      searchPanel()
    );
  }

  function linkList(links) {
    return links.map(function (link) {
      return "<li><a href=\"" + link.href + '">' + link.label + "</a></li>";
    }).join("");
  }

  function footerHtml() {
    var socials = school.socials.map(function (social) {
      return '<a href="' + social.href + '" target="_blank" rel="noopener noreferrer" aria-label="' + social.label + ' (placeholder link)">' + icon(social.icon) + "</a>";
    }).join("");
    var hours = school.hours.map(function (row) {
      return "<li>" + icon("i-clock") + "<span><strong>" + row.day + "</strong><br>" + row.time + "</span></li>";
    }).join("");
    return (
      '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-about">' + brand(" brand--footer") +
      "<p>A co-educational school offering Early Years, Primary, Junior Secondary and Senior Secondary education in Kenya.</p>" +
      '<div class="social-links">' + socials + "</div>" +
      '<p class="footer-note">Social links are placeholders for this demonstration.</p></div>' +
      '<nav aria-labelledby="footer-quick"><h2 id="footer-quick">Quick Links</h2><ul class="footer-list">' + linkList(QUICK_LINKS) + "</ul></nav>" +
      '<nav aria-labelledby="footer-academic"><h2 id="footer-academic">Academics</h2><ul class="footer-list">' + linkList(ACADEMIC_LINKS) + "</ul></nav>" +
      '<div><h2 id="footer-contact">Contact</h2><ul class="footer-list">' +
      "<li>" + icon("i-phone") + '<a href="' + school.phoneHref + '">' + school.phone + "</a></li>" +
      "<li>" + icon("i-mail") + '<a href="mailto:' + school.email + '">' + school.email + "</a></li>" +
      "<li>" + icon("i-map-pin") + "<span>" + school.address + "</span></li></ul>" +
      '<h2 class="footer-hours-title">Opening Hours</h2><ul class="footer-list">' + hours + "</ul></div>" +
      '<div><h2 id="footer-newsletter">Newsletter</h2>' +
      '<p class="footer-about">Receive term dates and news. This demonstration form is frontend-only and does not send or store addresses.</p>' +
      '<form class="newsletter" data-newsletter novalidate aria-labelledby="footer-newsletter">' +
      '<label class="visually-hidden" for="newsletter-email">Email address</label>' +
      '<input id="newsletter-email" type="email" name="email" placeholder="Your email address" autocomplete="email">' +
      '<button type="submit" class="btn btn--accent btn--small">Subscribe</button></form>' +
      '<p class="footer-note" data-newsletter-status role="status"></p></div>' +
      "</div>" +
      '<div class="footer-bottom"><p>&copy; 2026 Mwangaza Academy. Fictional demonstration website.</p>' +
      '<nav aria-label="Legal"><a href="contact.html#privacy">Privacy information</a><a href="contact.html#contact-form">Send a message</a></nav></div>' +
      "</div></footer>" +
      '<a class="whatsapp-float" href="https://wa.me/' + school.whatsapp + '?text=Hello%20Mwangaza%20Academy" target="_blank" rel="noopener noreferrer">' +
      icon("i-whatsapp") + '<span class="whatsapp-float__label">Chat on WhatsApp</span></a>' +
      '<button type="button" class="back-to-top" data-back-to-top aria-label="Back to top">' + icon("i-chevron-up") + "</button>"
    );
  }

  function fillSchoolFields() {
    M.utils.$$("[data-school-field]").forEach(function (element) {
      element.textContent = school[element.getAttribute("data-school-field")];
    });
    M.utils.$$("[data-school-href]").forEach(function (element) {
      var key = element.getAttribute("data-school-href");
      var target = key === "phone" ? school.phoneHref : key === "email" ? "mailto:" + school.email : "https://wa.me/" + school.whatsapp;
      element.setAttribute("href", target);
    });
  }

  function render() {
    var header = document.getElementById("site-header");
    var footer = document.getElementById("site-footer");
    if (header) header.innerHTML = headerHtml();
    if (footer) footer.innerHTML = footerHtml();
    fillSchoolFields();
  }

  render();
})();
