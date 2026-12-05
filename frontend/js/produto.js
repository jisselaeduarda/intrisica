
/* INTRISICA | PÁGINAS DE PRODUTOS */

const catalogo = {
  "Vestido Aurora": {
    categoria: "Vestidos",
    tipo: "vestidos",
    preco: 289.90,
    descricao: "Elegância atemporal em uma peça sofisticada, pensada para valorizar cada movimento.",
    imagens: [
      "vestido-aurora-frente.png",
      "vestido-aurora-costas.png",
      "vestido-aurora-decote.png",
      "vestido-aurora-detalhe-fenda.png",
      "vestido-aurora-tecido.png"
    ]
  },

  "Vestido Celeste Casual": {
    categoria: "Vestidos",
    tipo: "vestidos",
    preco: 219.90,
    descricao: "Leveza e sofisticação para acompanhar seus melhores momentos.",
    imagens: [
      "vestido-celeste-casual-frente.png",
      "vestido-celeste-casual-costas.png",
      "vestido-celeste-casual-decote.png",
      "vestido-celeste-casual-cintura.png",
      "vestido-celeste-casual-tecido.png"
    ]
  },

  "Blusa Pérola": {
    categoria: "Blusas",
    tipo: "blusas",
    preco: 139.90,
    descricao: "Delicadeza e versatilidade em uma peça elegante.",
    imagens: [
      "blusa-perola-frente.png",
      "blusa-perola-blusa.png",
      "blusa-perola-decote.png",
      "blusa-perola-manga.png"
    ]
  },

  "Blusa Rubi": {
    categoria: "Blusas",
    tipo: "blusas",
    preco: 149.90,
    descricao: "Uma peça marcante que combina personalidade e sofisticação.",
    imagens: [
      "blusa-rubi-frente.png",
      "blusa-rubi-blusa.png",
      "blusa-rubi-decote.png",
      "blusa-rubi-manga.png"
    ]
  }
};

const parametros = new URLSearchParams(window.location.search);
const nome = parametros.get("nome") || "Vestido Aurora";
const produto = catalogo[nome];

const imagemPrincipal = document.getElementById("mainProductImage");
const miniaturas = document.getElementById("productThumbnails");
const botaoSacola = document.getElementById("addToBag");
const feedback = document.getElementById("productFeedback");

if (!produto) {
  document.querySelector(".product-layout").innerHTML =
    "<p>Produto não encontrado. Volte às coleções.</p>";
} else {
  document.title = `${nome} | INTRISICA`;

  document.querySelector(".product-eyebrow").textContent =
    `INTRISICA | ${produto.categoria.toUpperCase()}`;

  document.querySelector(".product-details h1").textContent = nome;

  document.querySelector(".product-detail-price").textContent =
    produto.preco.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

  document.querySelector(".product-description").textContent =
    produto.descricao;

  const breadcrumb = document.querySelector(".product-breadcrumb");
  breadcrumb.innerHTML = `
    <a href="index.html">Início</a>
    <span>/</span>
    <a href="categoria.html?tipo=${produto.tipo}">${produto.categoria}</a>
    <span>/</span>
    <span>${nome}</span>
  `;

  function trocarImagem(arquivo) {
    imagemPrincipal.src = `assets/images/${arquivo}`;
    imagemPrincipal.alt = `${nome} - ${arquivo}`;
  }

 
  // GALERIA VERTICAL — INTRISICA ATELIER

  // Primeira fotografia
  trocarImagem(produto.imagens[0]);

  // Fotografias seguintes, sem repetir a primeira
  miniaturas.innerHTML = produto.imagens
    .slice(1)
    .map((arquivo, indice) => `
      <div class="product-gallery-photo">
        <img
          src="assets/images/${arquivo}"
          alt="${nome} - fotografia ${indice + 2}"
          loading="lazy"
        >
      </div>
    `)
    .join("");


  /* SELETOR DE CORES DEMONSTRATIVO */

  const cores = {
    Preto: "#171717",
    Branco: "#ffffff",
    "Bordô": "#642532"
  };

  let corSelecionada = null;

  const opcoesCor = document.querySelector(".product-option");

  opcoesCor.innerHTML = `
    <p>Cor: <strong id="selectedColor">Selecione</strong></p>
    <div class="product-colors" id="productColors"></div>
    <p class="color-note">
      Cores demonstrativas. As fotos não mudam conforme a seleção.
    </p>
  `;

  const containerCores = document.getElementById("productColors");

  Object.entries(cores).forEach(([cor, hexadecimal]) => {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.className = "color-choice";
    botao.style.backgroundColor = hexadecimal;
    botao.setAttribute("aria-label", `Selecionar ${cor}`);
    botao.setAttribute("aria-pressed", "false");
    botao.title = cor;

    botao.addEventListener("click", () => {
      corSelecionada = cor;

      document.getElementById("selectedColor").textContent = cor;

      containerCores.querySelectorAll("button").forEach((item) => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      botao.classList.add("selected");
      botao.setAttribute("aria-pressed", "true");
      feedback.textContent = "";
    });

    containerCores.appendChild(botao);
  });

 
  /* SACOLA DE COMPRAS — INTRISICA */

  botaoSacola.addEventListener("click", () => {
    const tamanho = document.querySelector(
      'input[name="size"]:checked'
    );

    if (!corSelecionada) {
      feedback.textContent = "Selecione uma cor para continuar.";
      return;
    }

    if (!tamanho) {
      feedback.textContent = "Selecione um tamanho para continuar.";
      return;
    }

    let sacola;

    try {
      const dados = JSON.parse(
        localStorage.getItem("intrisicaSacola") || "[]"
      );
      sacola = Array.isArray(dados) ? dados : [];
    } catch {
      sacola = [];
    }

    const itemExistente = sacola.find((item) =>
      item.nome === nome &&
      item.cor === corSelecionada &&
      item.tamanho === tamanho.value
    );

    if (itemExistente) {
      itemExistente.quantidade += 1;
    } else {
      sacola.push({
        nome: nome,
        cor: corSelecionada,
        tamanho: tamanho.value,
        preco: produto.preco,
        imagem: produto.imagens[0],
        quantidade: 1
      });
    }
    
    try {
      localStorage.setItem(
        "intrisicaSacola",
        JSON.stringify(sacola)
      );

      feedback.textContent =
        `${nome} adicionado à sacola com sucesso!`;

      botaoSacola.textContent = "REDIRECIONANDO...";
      botaoSacola.disabled = true;

      // Abre a sacola automaticamente
      window.location.href = "sacola.html";

    } catch (erro) {
      console.error("Erro ao salvar sacola:", erro);

      feedback.textContent =
        "Não foi possível salvar a sacola. Tente novamente.";
    }
  });

}
