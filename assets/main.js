/*
 * Portfolio animations.
 *
 * Reproduces the two animations of Simplefolio (https://github.com/cobiwave/simplefolio,
 * MIT License, Copyright (c) 2019 Jacobo Martínez):
 *  - scroll reveal: elements slide and fade in when they enter the screen.
 *    Simplefolio uses the ScrollReveal library; this file does the same with
 *    IntersectionObserver, so no extra library (and no GPL code) is needed.
 *  - tilt with glare on project thumbnails, using vanilla-tilt (MIT License).
 *
 * Both are skipped when the visitor asks the system to reduce motion.
 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Scroll reveal ----
  var items = document.querySelectorAll("[data-reveal]");

  function show(el) {
    el.classList.add("is-revealed");
  }

  items.forEach(function (el) {
    var delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--reveal-delay", delay + "ms");
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(show);
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            show(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ---- Tilt effect (same settings as Simplefolio) ----
  if (!reduceMotion && window.VanillaTilt) {
    window.VanillaTilt.init(document.querySelectorAll(".js-tilt"), {
      max: 4,
      glare: true,
      "max-glare": 0.5,
    });
  }
})();
