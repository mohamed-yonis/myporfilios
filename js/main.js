/* ============================================================
   main.js
   Core interactions: mobile menu, smooth scroll, active-section
   highlighting, scroll-reveal, back-to-top, dynamic year, icons.
   ============================================================ */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* -------- Lucide icons -------- */
  function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
  }
  // Icons load via a deferred script; render when ready.
  if (window.lucide) renderIcons();
  else window.addEventListener("load", renderIcons);

  /* -------- Dynamic copyright year -------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* -------- Navbar background on scroll -------- */
  const navbar = document.getElementById("navbar");
  function onScrollNav() {
    if (!navbar) return;
    if (window.scrollY > 10) {
      navbar.classList.add("border-line", "bg-base-900/85", "backdrop-blur");
    } else {
      navbar.classList.remove("border-line", "bg-base-900/85", "backdrop-blur");
    }
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* -------- Mobile menu -------- */
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");
  const iconOpen = document.getElementById("menuIconOpen");
  const iconClose = document.getElementById("menuIconClose");

  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (iconOpen) iconOpen.classList.toggle("hidden", open);
    if (iconClose) iconClose.classList.toggle("hidden", !open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      setMenu(menu.classList.contains("hidden"));
    });
    // Close after choosing a link.
    menu.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
    // Close on Escape.
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.classList.contains("hidden")) {
        setMenu(false);
        toggle.focus();
      }
    });
    // Close when resizing up to desktop.
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* -------- Smooth scroll for in-page anchors -------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      // Update the URL hash without an extra jump.
      history.replaceState(null, "", id);
    });
  });

  /* -------- Active-section highlighting -------- */
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));

  function setActive(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* -------- Scroll-reveal (exposed so dynamic content can re-arm) -------- */
  let revealObserver = null;
  function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }
    els.forEach((el) => revealObserver.observe(el));
  }
  // Expose for projects.js to call after rendering cards.
  window.observeReveals = observeReveals;
  observeReveals();

  /* -------- Back to top -------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    function onScrollTop() {
      backToTop.classList.toggle("hidden", window.scrollY < 500);
    }
    onScrollTop();
    window.addEventListener("scroll", onScrollTop, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
