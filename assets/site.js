// Topplinjen får en kant når siden rulles, og seksjoner tones inn. Uten skript vises alt som vanlig.
(function () {
  document.documentElement.classList.remove("no-js");
  var top = document.querySelector(".top");
  function onScroll() { if (top) top.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var items = document.querySelectorAll(".reveal");
  // «?static» viser alt med en gang (brukes til forhåndsvisningsbilder av hele siden).
  if (!("IntersectionObserver" in window) || /[?&]static\b/.test(location.search)) {
    document.documentElement.classList.add("no-js");
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach(function (el) { observer.observe(el); });
})();
