// Animations de la DA : en-tête qui se resserre au défilement, apparition des blocs.
(function () {
  const header = document.querySelector(".site-header");
  if (header) {
    const maj = () => header.classList.toggle("scrolled", window.scrollY > 10);
    maj();
    window.addEventListener("scroll", maj, { passive: true });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("js-reveal");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });

  // Les cartes sont injectées par contenus.js : on attend la fin du chargement.
  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".block, .team, .pillar, .card, .episode, .ad, .member").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("reveal");
        obs.observe(el);
      }
    });
  });
})();
