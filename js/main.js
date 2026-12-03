// pageflow — small page behaviours, no libraries.

// Contact address used by the "Prefer email?" link and by the form fallback.
var CONTACT_EMAIL = "sales@pageflow.com";

(function () {
  // ---- footer year ----
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---- contact links ----
  var links = document.querySelectorAll(".contact-email");
  for (var i = 0; i < links.length; i++) {
    links[i].href = "mailto:" + CONTACT_EMAIL;
    links[i].textContent = CONTACT_EMAIL;
  }

  // ---- phone menu ----
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    var setOpen = function (open) {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!menu.classList.contains("open"));
    });
    // close after choosing a link
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // ---- pilot form ----
  var form = document.getElementById("pilot-form");
  if (!form) return;
  var status = form.querySelector(".form-status");

  function say(text, kind) {
    status.textContent = text;
    status.className = "form-status" + (kind ? " " + kind : "");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // honeypot: bots fill hidden fields
    if (form.website && form.website.value) return;

    // required fields
    var firstBad = null;
    var required = form.querySelectorAll("[required]");
    for (var i = 0; i < required.length; i++) {
      var field = required[i];
      var ok = field.value.trim() !== "" && (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()));
      field.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !firstBad) firstBad = field;
    }
    if (firstBad) {
      say("Please fill in your name, a work email and your company.", "error");
      firstBad.focus();
      return;
    }

    var data = new FormData(form);
    data.delete("website");

    // No endpoint configured yet: open the visitor's email app with the details filled in.
    if (!form.getAttribute("action")) {
      var lines = [];
      data.forEach(function (value, key) { lines.push(key + ": " + value); });
      window.location.href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent("Pilot request from " + data.get("company")) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      say("Your email app should open with your details filled in.", "ok");
      return;
    }

    // Endpoint configured: send in the background.
    var button = form.querySelector("button[type=submit]");
    button.disabled = true;
    say("Sending…");
    fetch(form.getAttribute("action"), {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error(res.status);
        form.reset();
        say("Thanks, we'll be in touch shortly.", "ok");
      })
      .catch(function () {
        say("Something went wrong. Please email us at " + CONTACT_EMAIL + ".", "error");
      })
      .then(function () { button.disabled = false; });
  });
})();
