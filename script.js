(function () {
  "use strict";

  var CONTACT_EMAIL = "visionengineeringsk@outlook.com";
  var LANG_KEY = "ve-lang";

  // Macedonian text lives in the HTML (default for SEO and no-JS visitors); only English is kept here.
  var en = {
    "skip": "Skip to content",
    "menu": "Menu",
    "nav.services": "Services",
    "nav.process": "How we work",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.eyebrow": "Software · Web · Networks",
    "hero.title": "Technology that works for your business",
    "hero.lead": "We build websites and custom software, set up networks and keep your computers running without downtime. All in one place, anywhere in North Macedonia.",
    "hero.cta": "Request a quote",
    "hero.secondary": "Our services",
    "services.title": "Services",
    "services.lead": "From the first network cable to the last line of code, you deal with one person who is responsible for the whole job.",
    "services.web.title": "Websites",
    "services.web.text": "Modern, fast websites that work on mobile, with basic SEO so people can find you on Google. Hosting and maintenance if you want them.",
    "services.software.title": "Custom software",
    "services.software.text": "Software built around how you work: records, inventory, orders, reports. You don't pay for features you don't need.",
    "services.network.title": "Network cabling & LAN",
    "services.network.text": "Network cables, wall sockets, routers and Wi-Fi for offices, shops and homes. Tidy installation and a stable connection.",
    "services.support.title": "IT service & maintenance",
    "services.support.text": "Repair and setup of computers and printers, software installation and IT support for small businesses.",
    "process.title": "How we work",
    "process.1.title": "Talk",
    "process.1.text": "You tell us what you need. We ask about what matters, without technical jargon.",
    "process.2.title": "Quote",
    "process.2.text": "You get a clear quote with price and deadline. No hidden costs.",
    "process.3.title": "Build",
    "process.3.text": "We keep you updated while we work, so you can give feedback before it's finished.",
    "process.4.title": "Handover & support",
    "process.4.text": "We hand everything over and show you how to use it. We're here if you need anything later.",
    "projects.title": "Projects",
    "projects.lead": "Websites, applications and systems we have built.",
    "projects.tag.website": "Website",
    "projects.tag.website3": "Website · MK / EN / SQ",
    "projects.visit": "Visit the website →",
    "projects.podovi": "A flooring company's website in three languages, with a gallery of completed work, Viber contact and Google and Bing listing.",
    "projects.kms": "A website for an air-conditioning and heat-pump company in Skopje, from design to servicing.",
    "projects.smartbus": "Bus fleet management: routes and schedules, live GPS tracking, a driver app, costs, quotes and invoices.",
    "projects.insights": "A module for banking apps: spending categories, budgets, subscriptions and a forecast until payday.",
    "projects.kms.title": "Air conditioning & heat pumps",
    "projects.musiclab.title": "Music school system",
    "projects.musiclab": "Students, teachers and roles, PDF invoices, QR codes and Excel reports.",
    "projects.yumblazor": "A web application built with Blazor and .NET.",
    "projects.estimator": "A pricing calculator interface with plan tiers.",
    "projects.datascience": "Data analysis and predictive models.",
    "projects.more": "All projects on GitHub →",
    "about.title": "About",
    "about.p1": "VisionEngineering is a new, small team led by Filip Stavrovski, a developer who builds web apps, business websites and larger systems.",
    "about.p2": "We also set up networks, so you don't need separate people for your website, your software and your internet. You deal with one person who sees the whole job through.",
    "about.v1": "Clear price and deadline up front",
    "about.v2": "We work anywhere in North Macedonia",
    "about.v3": "Support in Macedonian and English",
    "about.v4": "Security and tidy work come first",
    "contact.title": "Contact",
    "contact.lead": "Describe what you need and we'll reply with a quote. The conversation and the quote are free.",
    "form.name": "Name / company",
    "form.email": "Email",
    "form.service": "Service",
    "form.other": "Other",
    "form.message": "Message",
    "form.submit": "Send message",
    "form.note": "Clicking opens your email app with the message ready to send.",
    "form.errRequired": "Please fill in your name, email and message.",
    "form.errEmail": "Please enter a valid email address.",
    "form.subject": "Quote request",
    "footer.tagline": "Software · Web · Networks — North Macedonia"
  };

  var mkErrors = {
    "form.errRequired": "Ве молиме внесете име, е-маил и порака.",
    "form.errEmail": "Ве молиме внесете точна е-маил адреса.",
    "form.subject": "Барање за понуда"
  };

  var meta = {
    mk: {
      title: document.title,
      description: document.querySelector('meta[name="description"]').content
    },
    en: {
      title: "VisionEngineering — websites, software and networks",
      description: "VisionEngineering builds websites and custom software, installs network cabling, LAN and Wi-Fi, and provides IT support for businesses across North Macedonia."
    }
  };

  var translatable = document.querySelectorAll("[data-i18n]");
  var originalText = new Map();
  translatable.forEach(function (el) { originalText.set(el, el.textContent); });

  var currentLang = "mk";

  function t(key) {
    if (currentLang === "en") return en[key];
    return mkErrors[key];
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "mk";
    translatable.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = currentLang === "en" && en[key] ? en[key] : originalText.get(el);
    });
    document.documentElement.lang = currentLang;
    document.title = meta[currentLang].title;
    document.querySelector('meta[name="description"]').content = meta[currentLang].description;
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });
  }

  function readSavedLanguage() {
    try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; }
  }

  function saveLanguage(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* storage blocked: choice just isn't remembered */ }
  }

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      applyLanguage(lang);
      saveLanguage(lang);
      clearErrors(); // an error shown in the old language would no longer match the page
    });
  });

  // Mobile menu
  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setMenuOpen(open) {
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", function () {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenuOpen(false); });
  });

  // Contact form: the site is static (GitHub Pages), so it hands the message to the visitor's email app.
  var form = document.getElementById("contact-form");
  var errorBox = document.getElementById("cf-error");
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(message, field) {
    errorBox.textContent = message;
    errorBox.hidden = false;
    if (field) {
      field.setAttribute("aria-invalid", "true");
      field.focus();
    }
  }

  function clearErrors() {
    errorBox.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    var name = form.elements.name;
    var email = form.elements.email;
    var message = form.elements.message;
    var service = form.elements.service;

    var missing = [name, email, message].filter(function (el) { return !el.value.trim(); });
    if (missing.length) {
      missing.forEach(function (el) { el.setAttribute("aria-invalid", "true"); });
      showError(t("form.errRequired"), missing[0]);
      return;
    }
    if (!EMAIL_PATTERN.test(email.value.trim())) {
      showError(t("form.errEmail"), email);
      return;
    }

    var serviceLabel = service.options[service.selectedIndex].textContent;
    var subject = t("form.subject") + ": " + serviceLabel;
    var body = message.value.trim() + "\n\n— " + name.value.trim() + "\n" + email.value.trim();

    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  });

  document.getElementById("year").textContent = String(new Date().getFullYear());

  applyLanguage(readSavedLanguage() || "mk");
})();
