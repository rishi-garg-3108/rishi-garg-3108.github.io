// Small helpers for the site: mobile menu, dark mode, active nav link, footer year.

(function () {
  var root = document.documentElement;
  var nav = document.getElementById("nav");
  var navLinks = document.getElementById("nav-links");
  var navToggle = document.getElementById("nav-toggle");
  var themeToggle = document.getElementById("theme-toggle");

  // ---------- Theme (dark by default, light on request) ----------
  function isDark() {
    return root.getAttribute("data-theme") !== "light";
  }

  function syncThemeButton() {
    var dark = isDark();
    themeToggle.querySelector("i").className = dark ? "fas fa-sun" : "fas fa-moon";
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0b1220" : "#ffffff");
  }

  themeToggle.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeButton();
  });
  syncThemeButton();

  // ---------- Mobile menu ----------
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navToggle.querySelector("i").className = open ? "fas fa-xmark" : "fas fa-bars";
  }

  navToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
  });

  // Close the menu after choosing a link, pressing Escape, or resizing to desktop.
  navLinks.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 820) setMenu(false);
  });

  // ---------- Nav shadow once scrolled ----------
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Highlight the current section in the nav ----------
  var links = Array.prototype.slice.call(navLinks.querySelectorAll("a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  function setActive() {
    var offset = nav.offsetHeight + 80;
    var current = null;
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= offset) current = s.id;
    });
    // At the very bottom, the last section is the active one.
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    links.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  window.addEventListener("resize", setActive);
  setActive();

  // ---------- Footer year ----------
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
