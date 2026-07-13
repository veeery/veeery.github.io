/* Theme toggle — the initial theme is set by the inline script in <head>
   (localStorage first, then prefers-color-scheme). */

document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
  button.addEventListener("click", function () {
    var root = document.documentElement;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
});

/* Top nav: hide when scrolling down, reveal when scrolling up */

var topNav = document.getElementById("top-nav");
var lastScrollY = window.scrollY;

window.addEventListener("scroll", function () {
  var currentY = window.scrollY;
  if (currentY > lastScrollY && currentY > 80) {
    topNav.classList.add("top-nav--hidden");
  } else {
    topNav.classList.remove("top-nav--hidden");
  }
  lastScrollY = currentY;
}, { passive: true });

/* Scroll-spy: highlight the nav link of the section in view (both navs) */

var spySections = ["projects", "experience", "contact"]
  .map(function (id) { return document.getElementById(id); })
  .filter(Boolean);

function setActiveNavLink(sectionId) {
  document.querySelectorAll("[data-nav-link]").forEach(function (link) {
    link.classList.toggle("is-active", link.getAttribute("data-nav-link") === sectionId);
  });
}

var spyObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      setActiveNavLink(entry.target.id);
    }
  });
}, { rootMargin: "-15% 0px -60% 0px" });

spySections.forEach(function (section) {
  spyObserver.observe(section);
});

/* Scroll-reveal: fade + shift sections in as they enter the viewport.
   Skipped entirely for prefers-reduced-motion — content just shows immediately. */

var revealEls = document.querySelectorAll("[data-reveal]");
var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion) {
  revealEls.forEach(function (el) { el.classList.add("is-revealed"); });
} else {
  var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px" });

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });
}
