/* =========================================================
   Sakthi Priya — Portfolio interactions (vanilla JS)
   ========================================================= */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Navigation: scrolled state + mobile menu ---------- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("mobileMenu");
  var toTop = document.getElementById("toTop");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (toggle.getAttribute("aria-expanded") === "true" && !nav.contains(e.target)) setMenu(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024) setMenu(false);
  });

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle("is-scrolled", y > 20);
    toTop.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Active link highlighting ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__link, .mobile-menu__link"));
  var sectionIds = ["about", "journey", "skills", "projects", "contact"];
  // The timeline sits between About and Skills, so it keeps "About" highlighted.
  var linkFor = { about: "about", journey: "about", skills: "skills", projects: "projects", contact: "contact" };

  function setActive(id) {
    links.forEach(function (link) {
      var match = id && link.getAttribute("href") === "#" + linkFor[id];
      link.classList.toggle("is-active", !!match);
      if (match) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function updateActive() {
    var probe = window.innerHeight * 0.35;
    var current = null;
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= probe) current = id;
    });
    // Reaching the very bottom always means Contact.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
    setActive(current);
  }
  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Project "Learn More" toggles ---------- */
  document.querySelectorAll(".project__toggle").forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      panel.classList.toggle("is-open", open);
      btn.firstChild.nodeValue = open ? "Show Less " : "Learn More ";
    });
  });

  /* ---------- Copy email ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var hint = btn.querySelector(".copy-email__hint");
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () {
        if (!hint) return;
        hint.textContent = "Copied!";
        setTimeout(function () { hint.textContent = "Copy"; }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { window.location.href = "mailto:" + text; });
      } else {
        window.location.href = "mailto:" + text;
      }
    });
  });

  /* ---------- Resume viewer ---------- */
  var dialog = document.getElementById("resumeDialog");
  var frame = dialog ? dialog.querySelector(".resume__frame") : null;
  // Phones and tablets rarely render PDFs inside iframes, so they get the
  // compact open / download card instead of an inline preview.
  var compactQuery = window.matchMedia("(max-width: 760px), (hover: none) and (pointer: coarse)");

  function openResume(e) {
    if (!dialog || typeof dialog.showModal !== "function") return; // let the link open the PDF
    e.preventDefault();
    var compact = compactQuery.matches;
    dialog.classList.toggle("resume--compact", compact);
    if (!compact && frame && !frame.getAttribute("src")) frame.setAttribute("src", frame.getAttribute("data-src"));
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }

  function closeResume() {
    if (dialog && dialog.open) dialog.close();
  }

  document.querySelectorAll("[data-resume-open]").forEach(function (el) {
    el.addEventListener("click", openResume);
  });

  if (dialog) {
    dialog.addEventListener("close", function () { document.body.style.overflow = ""; });
    dialog.querySelectorAll("[data-resume-close]").forEach(function (el) {
      el.addEventListener("click", closeResume);
    });
    // Click on the backdrop closes the dialog.
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) closeResume();
    });
  }

  /* ---------- Pause SVG SMIL animation for reduced motion ---------- */
  if (prefersReducedMotion) {
    document.querySelectorAll("svg").forEach(function (svg) {
      if (typeof svg.pauseAnimations === "function") svg.pauseAnimations();
    });
  }

  /* ---------- Gold dust background ---------- */
  var canvas = document.getElementById("dust");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var particles = [];
  var w = 0, h = 0, dpr = 1, rafId = null;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function makeParticle() {
    // Bias toward the right edge, echoing the gold shimmer of the design.
    var x = Math.random() < 0.35 ? rand(w * 0.72, w) : rand(0, w);
    return {
      x: x,
      y: rand(0, h),
      r: rand(0.4, 1.8),
      vx: rand(-0.08, 0.08),
      vy: rand(-0.22, -0.04),
      a: rand(0.15, 0.75),
      tw: rand(0.004, 0.018),
      phase: rand(0, Math.PI * 2)
    };
  }

  function resize() {
    var prevW = w;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Mobile browsers change the height while scrolling (address bar);
    // keep the existing particles unless the width changed.
    if (prevW === w && particles.length) {
      if (prefersReducedMotion) draw(false);
      return;
    }
    var count = Math.round(Math.min(110, Math.max(40, (w * h) / 16000)));
    particles = [];
    for (var i = 0; i < count; i++) particles.push(makeParticle());
    if (prefersReducedMotion) draw(false);
  }

  function draw(move) {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (move) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.tw;
        if (p.y < -5) { p.y = h + 5; p.x = rand(0, w); }
        if (p.x < -5) p.x = w + 5;
        if (p.x > w + 5) p.x = -5;
      }
      var alpha = p.a * (0.55 + 0.45 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(245, 197, 107," + alpha.toFixed(3) + ")";
      ctx.fill();
      if (p.r > 1.4) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 197, 107," + (alpha * 0.12).toFixed(3) + ")";
        ctx.fill();
      }
    }
  }

  function loop() {
    draw(true);
    rafId = window.requestAnimationFrame(loop);
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  document.addEventListener("visibilitychange", function () {
    if (prefersReducedMotion) return;
    if (document.hidden) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!rafId) {
      loop();
    }
  });

  resize();
  if (!prefersReducedMotion) loop();
})();
