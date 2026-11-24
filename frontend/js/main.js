
document.addEventListener("DOMContentLoaded", () => {

  // FECHAR AVISO DE FRETE
  const announcementBar =
    document.getElementById("announcementBar");

  const closeAnnouncement =
    document.getElementById("closeAnnouncement");

  closeAnnouncement?.addEventListener("click", () => {
    announcementBar?.remove();
  });

  // MENU SHOP
  const shopTrigger =
    document.getElementById("shopTrigger");

  const shopDropdown =
    document.querySelector(".nav-dropdown");

  function closeShop() {
    shopDropdown?.classList.remove("is-open");
    shopTrigger?.setAttribute("aria-expanded", "false");
  }

  shopTrigger?.addEventListener("click", () => {
    const isOpen =
      shopDropdown.classList.toggle("is-open");

    shopTrigger.setAttribute(
      "aria-expanded",
      String(isOpen)
    );
  });

  document.addEventListener("click", (event) => {
    if (shopDropdown &&
        !shopDropdown.contains(event.target)) {
      closeShop();
    }
  });

  // MENU MOBILE
  const mobileTrigger =
    document.getElementById("mobileMenuTrigger");

  const mobileMenu =
    document.getElementById("mobileMenu");

  mobileTrigger?.addEventListener("click", () => {
    const isOpening = mobileMenu.hidden;

    mobileMenu.hidden = !isOpening;

    mobileTrigger.setAttribute(
      "aria-expanded",
      String(isOpening)
    );
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.hidden = true;
      mobileTrigger.setAttribute("aria-expanded", "false");
    });
  });

  // BUSCA
  const searchTrigger =
    document.getElementById("searchTrigger");

  const searchPanel =
    document.getElementById("searchPanel");

  const searchInput =
    document.getElementById("productSearch");

  const searchForm =
    document.getElementById("searchForm");

  const searchFeedback =
    document.getElementById("searchFeedback");

  searchTrigger?.addEventListener("click", () => {
    const isOpening = searchPanel.hidden;

    searchPanel.hidden = !isOpening;

    searchTrigger.setAttribute(
      "aria-expanded",
      String(isOpening)
    );

    if (isOpening) {
      searchInput?.focus();
    }
  });

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const term = searchInput.value.trim();

    if (term) {
      searchFeedback.textContent =
        `Busca por "${term}" — catálogo em preparação.`;
    }
  });

  // FECHAR MENUS COM ESC
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    closeShop();

    if (mobileMenu) {
      mobileMenu.hidden = true;
      mobileTrigger?.setAttribute("aria-expanded", "false");
    }

    if (searchPanel) {
      searchPanel.hidden = true;
      searchTrigger?.setAttribute("aria-expanded", "false");
    }
  });

});
