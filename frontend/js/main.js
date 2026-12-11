
"use strict";

/* ==========================================
   INTRINSICA ATELIER
   JAVASCRIPT PRINCIPAL

   Responsável por:Sevenpages

   1. Abertura da Ysa
   2. Barra de frete
   3. Menu Shop
   4. Menu mobile
   5. Busca
   6. Tecla ESC
   7. Catálogo demonstrativo

   O carrossel é controlado separadamente:
   js/hero-slider.js
========================================== */


/* ==========================================
   1. INICIALIZAÇÃO

   Aguarda os elementos HTML carregarem.
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ========================================
     2. TELA DE ABERTURA DA YSA
  ======================================== */

  const introScreen =
    document.getElementById("introScreen");

  const introEnter =
    document.getElementById("introEnter");

  const introWelcome =
    document.getElementById("introWelcome");

  const jaEntrouNaLoja =
  sessionStorage.getItem("intrisicaEntrou") === "sim";

if (introScreen && jaEntrouNaLoja) {
  introScreen.remove();
  document.body.classList.remove("intro-active");
}

if (introScreen && introEnter && !jaEntrouNaLoja) {

    // Identifica que a abertura está ativa.
    document.body.classList.add("intro-active");

    // Texto definido no atributo data-text.
    const welcomeText =
      introWelcome?.dataset.text || "";

    let characterIndex = 0;

    /* Efeito de máquina de escrever */

    function typeWelcome() {

      if (
        !introWelcome ||
        characterIndex >= welcomeText.length
      ) {
        return;
      }

      introWelcome.textContent +=
        welcomeText.charAt(characterIndex);

      characterIndex++;

      // Intervalo entre as letras.
      setTimeout(typeWelcome, 100);
    }

    typeWelcome();


    /* Entrar na loja */
introEnter.addEventListener("click", () => {

  sessionStorage.setItem("intrisicaEntrou", "sim");

  // Inicia a animação de saída.
  introScreen.classList.add("intro-exiting");

      // Inicia a animação de saída.
      introScreen.classList.add("intro-exiting");

      document.body.classList.remove("intro-active");

      // Remove a abertura após a animação.
      setTimeout(() => {
        introScreen.remove();
      }, 800);

    });

  }


  /* ========================================
     3. BARRA DE FRETE

     Fecha a faixa e ajusta a posição
     do cabeçalho automaticamente.
  ======================================== */

  const announcementBar =
    document.getElementById("announcementBar");

  const closeAnnouncement =
    document.getElementById("closeAnnouncement");

  const siteHeader =
    document.querySelector(".site-header");


  /* Atualiza a altura ocupada pelo aviso */

  function updateAnnouncementHeight() {

    const height = announcementBar?.isConnected
      ? announcementBar.getBoundingClientRect().height
      : 0;

    document.documentElement.style.setProperty(
      "--announcement-height",
      `${height}px`
    );

  }

  // Define a altura inicial.
  updateAnnouncementHeight();

  // Atualiza caso o tamanho da tela mude.
  window.addEventListener(
    "resize",
    updateAnnouncementHeight
  );


  /* Botão X para fechar o aviso */

  closeAnnouncement?.addEventListener("click", () => {

    announcementBar?.remove();

    updateAnnouncementHeight();

  });


  /* ========================================
     4. MENU SHOP

     Abre e fecha a lista de categorias.
  ======================================== */

  const shopTrigger =
    document.getElementById("shopTrigger");

  const shopDropdown =
    document.querySelector(".nav-dropdown");


  function closeShop() {

    shopDropdown?.classList.remove("is-open");

    shopTrigger?.setAttribute(
      "aria-expanded",
      "false"
    );

  }


  shopTrigger?.addEventListener("click", () => {

    if (!shopDropdown) return;

    const isOpen =
      shopDropdown.classList.toggle("is-open");

    shopTrigger.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

  });


  /* Fecha o Shop ao clicar fora dele */

  document.addEventListener("click", (event) => {

    if (
      shopDropdown &&
      !shopDropdown.contains(event.target)
    ) {
      closeShop();
    }

  });


  /* ========================================
     5. MENU MOBILE

     Controla o botão de três linhas.
  ======================================== */

  const mobileTrigger =
    document.getElementById("mobileMenuTrigger");

  const mobileMenu =
    document.getElementById("mobileMenu");


  mobileTrigger?.addEventListener("click", () => {

    if (!mobileMenu) return;

    const isOpening = mobileMenu.hidden;

    mobileMenu.hidden = !isOpening;

    mobileTrigger.setAttribute(
      "aria-expanded",
      String(isOpening)
    );

  });


  /* Fecha o menu após escolher uma página */

  mobileMenu?.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      mobileMenu.hidden = true;

      mobileTrigger?.setAttribute(
        "aria-expanded",
        "false"
      );

    });

  });


  /* ========================================
     6. PAINEL DE BUSCA

     Abre ao clicar na lupa.
  ======================================== */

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

    if (!searchPanel) return;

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


 
/* ========================================
   BUSCA REAL DE PRODUTOS
======================================== */

function normalizarBusca(texto) {
  return String(texto)
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .split(/\s+/)
    .map((palavra) => palavra.replace(/s$/, ""))
    .join(" ");
}

function filtrarProdutos() {
  const termo = normalizarBusca(searchInput?.value || "");

  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const cards = grid.querySelectorAll(".product-card");

  let encontrados = 0;

  cards.forEach((card) => {
    const nome = card.querySelector("h3")?.textContent || "";

    const categoria =
      card.querySelector(".product-category")?.textContent || "";

    const textoProduto = normalizarBusca(
      `${nome} ${categoria}`
    );

    const corresponde = !termo || textoProduto.includes(termo);

    card.hidden = !corresponde;

    if (corresponde) {
      encontrados++;
    }
  });

  // Resultado da pesquisa
  if (searchFeedback) {
    searchFeedback.textContent = termo
      ? `${encontrados} produto(s) encontrado(s).`
      : "";
  }

  // Mensagem quando não houver resultados
  let mensagem = document.getElementById("noSearchResults");

  if (!mensagem) {
    mensagem = document.createElement("p");
    mensagem.id = "noSearchResults";
    mensagem.className = "no-search-results";
    mensagem.setAttribute("role", "status");
    grid.insertAdjacentElement("afterend", mensagem);
  }

  mensagem.textContent = encontrados === 0
    ? "Nenhuma peça encontrada. Tente outra pesquisa."
    : "";

  mensagem.hidden = encontrados !== 0;
}

// Pesquisa enquanto a pessoa digita
searchInput?.addEventListener("input", filtrarProdutos);

// Pesquisa ao apertar Enter
searchForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  filtrarProdutos();

  document.getElementById("colecoes")?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

  /* ========================================
     7. FECHAR MENUS COM ESC

     Permite fechar elementos usando
     a tecla Escape do teclado.
  ======================================== */

  document.addEventListener("keydown", (event) => {

    if (event.key !== "Escape") return;

    // Fecha o Shop.
    closeShop();

    // Fecha o menu mobile.
    if (mobileMenu) {

      mobileMenu.hidden = true;

      mobileTrigger?.setAttribute(
        "aria-expanded",
        "false"
      );

    }

    // Fecha a busca.
    if (searchPanel) {

      searchPanel.hidden = true;

      searchTrigger?.setAttribute(
        "aria-expanded",
        "false"
      );

    }

  });


  
const produtosIntrisica = [
  {
    nome: "Aliança",
    nomeNuvemshop: "Aliança",
    categoria: "Blusas",
    imagem: "bodas/alianca.capa.png",
    precoOriginal: null,
    preco: null
  },
  {
    nome: "Eterna",
    nomeNuvemshop: "Eterna",
    categoria: "Blusas",
    imagem: "bodas/3banner(1).webp",
    precoOriginal: null,
    preco: null
  },
  {
    nome: "Laço",
    nomeNuvemshop: "Laço",
    categoria: "Blusas",
    imagem: "bodas/maolacos.jpeg",
    precoOriginal: null,
    preco: null
  },
  {
    nome: "Constância",
    nomeNuvemshop: "Constâcia",
    categoria: "Blusas",
    imagem: "bodas/capaconstacia-otimizada.webp",
    precoOriginal: null,
    preco: null
  },
  {
    nome: "Amada",
    nomeNuvemshop: "Saia Amada",
    categoria: "Saias",
    imagem: "bodas/capamada-otimizada.webp",
    precoOriginal: null,
    preco: null
  },
  {
    nome: "Plenitude",
    nomeNuvemshop: "Plenitude",
    categoria: "Saias",
    imagem: "bodas/plenitude.webp",
    precoOriginal: null,
    preco: null
  },
  {
    nome: "Essência",
    nomeNuvemshop: "Essencia",
    categoria: "Saias",
    imagem: "bodas/essencia.lado - Copia.jpeg",
    precoOriginal: null,
    preco: null
  }
];

const formatarPreco = (valor) => {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
};

  /* ========================================
     10. EXIBIR PRODUTOS

     Gera os cards automaticamente
     quando existe uma grade de produtos.
  ======================================== */


const parametros = new URLSearchParams(window.location.search);
const categoriaSelecionada = parametros.get("categoria");

const produtosFiltrados = categoriaSelecionada
  ? produtosIntrisica.filter(
      (produto) =>
        produto.categoria.toLowerCase() ===
        categoriaSelecionada.toLowerCase()
    )
  : produtosIntrisica;

const productsGrid = document.getElementById("productsGrid");

// Mantém a aparência original dos cards da Intrinsica.
function exibirProdutos() {
  if (!productsGrid) return;

  productsGrid.innerHTML = produtosFiltrados
    .map((produto) => {
      const temPreco = typeof produto.preco === "number";

      const temPromocao =
        temPreco &&
        typeof produto.precoOriginal === "number" &&
        produto.precoOriginal > produto.preco;

      return `
        <article class="product-card ${produto.nome === "Amada" ? "product-card-amada" : ""}">

          <a
            class="product-image-link"
            href="produto.html?nome=${encodeURIComponent(produto.nome)}"
          >
            <img
              src="assets/images/${produto.imagem}"
              alt="${produto.nome}"
              loading="lazy"
            >
          </a>

          <div class="product-info">

            <span class="product-category">
              ${produto.categoria}
            </span>

            <h3>${produto.nome}</h3>

            ${temPreco ? `
              <div class="product-price-area">

                ${temPromocao ? `
                  <span class="product-launch-label">
                    PREÇO ESPECIAL DE LANÇAMENTO
                  </span>

                  <p class="product-original-price">
                    ${formatarPreco(produto.precoOriginal)}
                  </p>
                ` : ""}
<p class="product-price">
  10x de ${formatarPreco(produto.preco / 10)}
  <span>sem juros</span>
</p>

<p class="product-cash-price">
  à vista ${formatarPreco(produto.preco)}
</p>

</div>
` : ""}
          </div>

        </article>
      `;
    })
    .join("");

  // Mantém o filtro de busca após atualizar os cards.
  if (searchInput?.value.trim()) {
    filtrarProdutos();
  }
}

// Consulta os preços reais cadastrados na Nuvemshop.
async function carregarPrecosNuvemshop() {
  if (!productsGrid) return;

  try {
    const api = window.IntrisicaNuvemshop;

    if (!api) {
      throw new Error("Arquivo nuvemshop-api.js não carregado.");
    }

    const produtosNuvemshop = await api.listarProdutos();

    // Associa cada produto pelo nome cadastrado na Nuvemshop.
    const normalizarNome = (nome) =>
      String(nome || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("pt-BR")
        .trim();

    produtosIntrisica.forEach((produto) => {
      const produtoApi = produtosNuvemshop.find(
        (item) =>
          normalizarNome(item.name) ===
          normalizarNome(produto.nomeNuvemshop)
      );

      if (!produtoApi) {
        console.warn("Produto não encontrado:", produto.nome);
        return;
      }

      // Utiliza a primeira variante para o preço da vitrine.
      const variante = produtoApi.variants?.[0];

      if (!variante) {
        console.warn("Produto sem variante:", produto.nome);
        return;
      }

      const precos = api.precoDaVariante(variante);

      produto.precoOriginal = precos.normal;
      produto.preco = precos.atual;
      produto.idNuvemshop = produtoApi.id;
    });

    exibirProdutos();

    console.log("Preços da Intrinsica atualizados pela Nuvemshop.");

  } catch (erro) {
    console.error("Erro ao carregar preços da Nuvemshop:", erro);

    // Preserva os cards e suas imagens caso a API falhe.
    exibirProdutos();
  }
}

// Exibe a vitrine e depois atualiza os valores.
exibirProdutos();
carregarPrecosNuvemshop();

});
