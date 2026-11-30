/* Frontend-only form validation. Nothing is transmitted or stored; success messages say so. */
(function () {
  "use strict";

  var M = window.Mwangaza;
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_PATTERN = /^\+?[0-9\s()-]{9,17}$/;

  var RULES = {
    required: function (value) { return value.trim() !== "" || "This field is required."; },
    email: function (value) { return !value || EMAIL_PATTERN.test(value.trim()) || "Enter a valid email address, such as name@example.com."; },
    phone: function (value) {
      var digits = value.replace(/\D/g, "");
      return !value || (PHONE_PATTERN.test(value.trim()) && digits.length >= 9) || "Enter a valid phone number with at least 9 digits.";
    },
    minLength: function (value, min) { return !value || value.trim().length >= min || "Please write at least " + min + " characters."; }
  };

  function validateField(input) {
    var field = input.closest(".form-field");
    var error = field ? M.utils.$(".form-field__error", field) : null;
    var message = true;
    var checks = [];
    if (input.hasAttribute("required")) checks.push(RULES.required);
    if (input.type === "email") checks.push(RULES.email);
    if (input.hasAttribute("data-phone")) checks.push(RULES.phone);
    if (input.hasAttribute("data-min")) {
      var min = Number(input.getAttribute("data-min"));
      checks.push(function (value) { return RULES.minLength(value, min); });
    }
    for (var i = 0; i < checks.length; i++) {
      message = checks[i](input.value);
      if (message !== true) break;
    }
    var valid = message === true;
    input.setAttribute("aria-invalid", String(!valid));
    if (error) error.textContent = valid ? "" : message;
    return valid;
  }

  function showStatus(element, type, text) {
    element.className = "feedback feedback--" + type;
    element.textContent = text;
    element.hidden = false;
  }

  function initContactForm(form) {
    var status = M.utils.$("[data-form-status]", form);
    var fields = M.utils.$$("input, textarea", form);

    fields.forEach(function (input) {
      input.addEventListener("blur", function () { validateField(input); });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") validateField(input);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var results = fields.map(validateField);
      var firstInvalid = fields.filter(function (_, index) { return !results[index]; })[0];
      if (firstInvalid) {
        showStatus(status, "error", "Please correct the highlighted fields and try again.");
        firstInvalid.focus();
        return;
      }
      form.reset();
      fields.forEach(function (input) { input.removeAttribute("aria-invalid"); });
      showStatus(status, "success", "Thank you. This is a demonstration form, so your message was not sent or stored. Please call or email the school for a real enquiry.");
    });
  }

  function initNewsletter(form) {
    var input = M.utils.$("input[type='email']", form);
    var status = M.utils.$("[data-newsletter-status]", form.parentElement);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!input.value.trim() || !EMAIL_PATTERN.test(input.value.trim())) {
        showStatus(status, "error", "Enter a valid email address to continue.");
        input.focus();
        return;
      }
      form.reset();
      showStatus(status, "info", "Demonstration only: this newsletter form is frontend-only and does not subscribe anyone.");
    });
  }

  M.forms = {
    init: function () {
      M.utils.$$("[data-contact-form]").forEach(initContactForm);
      M.utils.$$("[data-newsletter]").forEach(initNewsletter);
    }
  };
})();
