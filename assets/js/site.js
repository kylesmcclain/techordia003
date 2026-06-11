/* Techordia 003 — shared behavior: nav, dropdowns, reveals, form, year */
(function () {
  "use strict";

  /* mark JS available — the CSS only hides .reveal content under html.js */
  document.documentElement.classList.add("js");

  /* footer year */
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = String(new Date().getFullYear());

  /* mobile nav toggle — in the open panel the dropdowns render expanded,
     so the Connection/Protection buttons mirror that state */
  var toggle = document.querySelector(".navtoggle");
  function syncDropdownAria(open) {
    Array.prototype.forEach.call(document.querySelectorAll(".navitem > button"), function (b) {
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      syncDropdownAria(open);
    });
  }

  /* dropdowns: click to open, click-away / Escape to close */
  var items = Array.prototype.slice.call(document.querySelectorAll(".navitem"));
  function closeAll(except) {
    items.forEach(function (it) {
      if (it !== except) {
        it.classList.remove("open");
        var b = it.querySelector("button");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  }
  items.forEach(function (it) {
    var btn = it.querySelector("button");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = it.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      closeAll(it);
    });
  });
  document.addEventListener("click", function () { closeAll(null); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAll(null);
      document.body.classList.remove("nav-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
      syncDropdownAria(false);
    }
  });

  /* reveal on scroll */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function revealAll() { revealEls.forEach(function (el) { el.classList.add("in"); }); }
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    /* failsafe: if the observer never fires (odd embeds, broken compositors),
       show everything rather than leave content hidden */
    setTimeout(function () {
      if (!document.querySelector(".reveal.in")) revealAll();
    }, 2500);
  } else {
    revealAll();
  }

  /* contact form: fetch submit with graceful fallback to normal POST */
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (form && status) {
    /* arrived back via web3forms redirect */
    if (window.location.search.indexOf("sent=1") !== -1) {
      status.textContent = "Got it. We read every one of these and we'll be in touch to schedule.";
      status.setAttribute("tabindex", "-1");
      status.focus();
    }
    form.addEventListener("submit", function (e) {
      if (!window.fetch || !window.FormData) return; /* normal POST + redirect */
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
      status.textContent = "";
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (res) { return res.json(); }).then(function (data) {
        if (data.success) {
          form.reset();
          status.textContent = "Got it. We read every one of these and we'll be in touch to schedule.";
        } else {
          status.textContent = "That didn't go through. Call us at 877·925·4785 and we'll sort it the old-fashioned way.";
        }
      }).catch(function () {
        status.textContent = "That didn't go through. Call us at 877·925·4785 and we'll sort it the old-fashioned way.";
      }).finally(function () {
        if (btn) { btn.disabled = false; btn.textContent = "Send my request"; }
      });
    });
  }
})();
