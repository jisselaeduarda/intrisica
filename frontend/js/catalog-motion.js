
/* ==========================================
   INTRINSICA — ANIMAÇÃO DAS PEÇAS
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#productsGrid");

  if (!grid) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px 40px 0px"
    }
  );

  function animateProducts() {
    const cards = [...grid.children];

    cards.forEach((card, index) => {
      if (card.dataset.motionObserved === "true") {
        return;
      }

      card.dataset.motionObserved = "true";

      // Entrada em sequência de três
      const delay = (index % 3) * 130;

      card.style.setProperty(
        "--reveal-delay",
        `${delay}ms`
      );

      observer.observe(card);
    });
  }

  // Observa os produtos adicionados pelo main.js
  const mutationObserver = new MutationObserver(
    animateProducts
  );

  mutationObserver.observe(grid, {
    childList: true
  });

  grid.classList.add("catalog-motion-ready");
  animateProducts();
});
