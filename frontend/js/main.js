
document.addEventListener("DOMContentLoaded", () => {
// ABERTURA INTRISICA
const introScreen = document.getElementById("introScreen");
const introEnter = document.getElementById("introEnter");
const introWelcome = document.getElementById("introWelcome");

if (introScreen && introEnter) {
  document.body.classList.add("intro-active");

  const welcomeText = introWelcome?.dataset.text || "";
  let characterIndex = 0;

  function typeWelcome() {
    if (!introWelcome || characterIndex >= welcomeText.length) {
      return;
    }

    introWelcome.textContent += welcomeText.charAt(characterIndex);
    characterIndex++;

    setTimeout(typeWelcome, 100);
  }

  typeWelcome();

  introEnter.addEventListener("click", () => {
    introScreen.classList.add("intro-exiting");
    document.body.classList.remove("intro-active");

    setTimeout(() => {
      introScreen.remove();
    }, 800);
  });
}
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

/* ==========================================
   INTRISICA | CATÁLOGO DEMONSTRATIVO
========================================== */

const produtosIntrisica = [
  {
    nome: "Vestido Aurora",
    categoria: "Vestidos",
    imagem: "vestido-aurora-frente.png",
    preco: 289.90
  },
  {
    nome: "Vestido Celeste Casual",
    categoria: "Vestidos",
    imagem: "vestido-celeste-casual-frente.png",
    preco: 219.90
  },
  {
    nome: "Blusa Pérola",
    categoria: "Blusas",
    imagem: "blusa-perola-frente.jpg",
    preco: 139.90
  },
  {
    nome: "Blusa Rubi",
    categoria: "Blusas",
    imagem: "blusa-rubi-frente.jpg",
    preco: 149.90
  },
  {
    nome: "Calça Safira",
    categoria: "Calças",
    imagem: "calca-safira-frente.png",
    preco: 239.90
  },
  {
    nome: "Calça Esmeralda",
    categoria: "Calças",
    imagem: "calca-esmeralda-frente.png",
    preco: 249.90
  },
  {
    nome: "Blazer Bordô",
    categoria: "Blazers",
    imagem: "blazer-bordo-inteiro.jpg",
    preco: 329.90
  },
  {
    nome: "Blazer Safira",
    categoria: "Blazers",
    imagem: "blazer-safira-inteiro.jpg",
    preco: 319.90
  },
  {
    nome: "Sobretudo Verde-Oliva",
    categoria: "Sobretudos",
    imagem: "sobretudo-verde-oliva-inteiro.jpg",
    preco: 429.90
  },
  {
    nome: "Sobretudo Terracota",
    categoria: "Sobretudos",
    imagem: "sobretudo-terracota-inteiro.jpg",
    preco: 449.90
  }
];

const productsGrid = document.getElementById("productsGrid");

if (productsGrid) {
  const formatarPreco = (valor) =>
    valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  productsGrid.innerHTML = produtosIntrisica.map((produto) => `
    <article class="product-card">
      <a class="product-image-link" href="produto.html">
        <img
          src="assets/images/${produto.imagem}"
          alt="${produto.nome}"
          loading="lazy"
        >
      </a>

      <div class="product-info">
        <span class="product-category">${produto.categoria}</span>
        <h3>${produto.nome}</h3>
        <p class="product-price">${formatarPreco(produto.preco)}</p>
      </div>
    </article>
  `).join("");
}
