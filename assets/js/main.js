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

/* Footer year */

var yearEl = document.querySelector("[data-current-year]");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* Scroll-spy: highlight the rail-nav dot / tab-bar item for the section in
   view. Defaults to "home" near the top of the page, then whichever section
   has the greatest intersection ratio otherwise. */

var spySectionIds = ["home", "projects", "experience", "about", "contact"];
var spySections = spySectionIds
  .map(function (id) { return document.getElementById(id); })
  .filter(Boolean);

function setActiveNavLink(sectionId) {
  document.querySelectorAll("[data-nav-link]").forEach(function (link) {
    link.classList.toggle("is-active", link.getAttribute("data-nav-link") === sectionId);
  });
}

var sectionRatios = {};

var spyObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    sectionRatios[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
  });

  if (window.scrollY < 40) {
    setActiveNavLink("home");
    return;
  }

  var best = null;
  var bestRatio = 0;
  Object.keys(sectionRatios).forEach(function (id) {
    if (sectionRatios[id] > bestRatio) {
      bestRatio = sectionRatios[id];
      best = id;
    }
  });
  if (best) setActiveNavLink(best);
}, { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "-45% 0px -45% 0px" });

spySections.forEach(function (section) {
  spyObserver.observe(section);
});

setActiveNavLink("home");

/* Scroll-reveal: fade + shift elements in as they enter the viewport.
   Elements sharing a [data-reveal-group] ancestor get a small transition-delay
   stagger instead of all animating in at once — set once here, since it's a
   fixed layout-order offset, not something that depends on intersection timing.
   Skipped entirely for prefers-reduced-motion — content just shows immediately. */

var revealEls = document.querySelectorAll("[data-reveal]");
var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion) {
  revealEls.forEach(function (el) { el.classList.add("is-revealed"); });
} else {
  var isMobile = window.matchMedia("(max-width: 767px)").matches;
  var staggerMs = isMobile ? Math.min(90, 60) : 90;

  document.querySelectorAll("[data-reveal-group]").forEach(function (group) {
    group.querySelectorAll("[data-reveal]").forEach(function (el, i) {
      el.style.transitionDelay = (i * staggerMs) + "ms";
    });
  });

  var revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });
}
