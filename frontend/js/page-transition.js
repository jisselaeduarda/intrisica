
/* ==========================================
   INTRINSICA — TRANSIÇÃO ENTRE PÁGINAS
   Somente ao clicar em links internos
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.createElement("div");

  overlay.className = "page-transition";
  overlay.setAttribute("aria-hidden", "true");

  document.body.appendChild(overlay);

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");

    if (!link || event.defaultPrevented) return;

    const url = new URL(link.href, window.location.href);

    // Apenas links internos para outra página
    if (
      reduceMotion ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey ||
      link.target === "_blank" ||
      link.hasAttribute("download") ||
      !["http:", "https:", "file:"].includes(url.protocol) ||
      url.origin !== window.location.origin ||
      (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      )
    ) {
      return;
    }

    event.preventDefault();

    overlay.classList.add("is-leaving");

    setTimeout(() => {
      window.location.assign(url.href);
    }, 550);
  });

  window.addEventListener("pageshow", () => {
    overlay.classList.remove("is-leaving");
  });
});
