
"use strict";

/* =====================================================
   INTRINSICA ATELIER
   LOOKS QUE INSPIRAM
===================================================== */

const looks = {
  "laco-plenitude": {
    titulo: "Blusa Laço + Saia Plenitude",
    imagem: "assets/images/looks/laço+plenitude.jpeg",

    desconto: 0.10,
    cupom: "PLENITUDE",

    parcelas: "10x de R$ 50,80 sem juros",
    vista: "À vista R$ 507,96",

    blusa: {
      nome: "Blusa Laço",
      imagem: "assets/images/bodas/laco-capa.webp",
      link: "produto.html?nome=Laço"
    },

    saia: {
      nome: "Saia Plenitude",
      imagem: "assets/images/bodas/plenitude.lado.jpeg",
      link: "produto.html?nome=Plenitude"
    }
  },

  "eterna-amada": {
    titulo: "Blusa Eterna + Saia Amada",
    imagem: "assets/images/looks/amadaeterna.png",

    desconto: 0.0278,
    cupom: "AMADA",

    parcelas: "10x de R$ 48,48 sem juros",
    vista: "À vista R$ 484,83",

    blusa: {
      nome: "Blusa Eterna",
      imagem: "assets/images/bodas/eterna-frente.webp",
      link: "produto.html?nome=Eterna"
    },

    saia: {
      nome: "Saia Amada",
      imagem: "assets/images/bodas/capamada.png",
      link: "produto.html?nome=Amada"
    }
  },

  "eterna-essencia": {
    titulo: "Blusa Eterna + Saia Essência",
    imagem: "assets/images/looks/eterna+essencia.jpeg",

    desconto: 0.10,
    cupom: "ESSENCIA",

    parcelas: "10x de R$ 51,97 sem juros",
    vista: "À vista R$ 519,66",

    blusa: {
      nome: "Blusa Eterna",
      imagem: "assets/images/bodas/eterna-frente.webp",
      link: "produto.html?nome=Eterna"
    },

    saia: {
      nome: "Saia Essência",
      imagem: "assets/images/bodas/essencia-capa.webp",
      link: "produto.html?nome=Essência"
    }
  }
};


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("look") || "laco-plenitude";
  const look = looks[slug];

  const titulo = document.querySelector("#lookTitle");

  if (!look) {
    if (titulo) {
      titulo.textContent = "Look não encontrado";
    }
    return;
  }

  document.title = `${look.titulo} | INTRINSICA ATELIER`;

  if (titulo) {
    titulo.textContent = look.titulo;
  }


  /* =================================================
     ELEMENTOS DA PÁGINA
  ================================================= */

  const mainImage = document.querySelector("#lookMainImage");

  const blouseName = document.querySelector("#lookBlouseName");
  const skirtName = document.querySelector("#lookSkirtName");

  const blouseSize = document.querySelector("#lookBlouseSize");
  const skirtSize = document.querySelector("#lookSkirtSize");

  const buyButton = document.querySelector("#buyCompleteLook");

  const originalPrice = document.querySelector("#lookOriginalPrice");
  const discountPrice = document.querySelector("#lookDiscountPrice");

  const installments = document.querySelector("#lookInstallments");
  const cashPrice = document.querySelector("#lookCashPrice");

  const couponCode = document.querySelector("#lookCouponCode");
  const copyCouponButton = document.querySelector("#copyLookCoupon");
  const couponFeedback = document.querySelector("#couponCopyFeedback");


  /* =================================================
     IMAGEM PRINCIPAL
  ================================================= */

  if (mainImage) {
    mainImage.style.visibility = "hidden";

    mainImage.onload = () => {
      mainImage.style.visibility = "visible";
    };

    mainImage.onerror = () => {
      console.error("Erro ao carregar imagem:", look.imagem);
    };

    mainImage.src = look.imagem;
    mainImage.alt = look.titulo;
  }


  /* =================================================
     NOMES DAS PEÇAS
  ================================================= */

  if (blouseName) {
    blouseName.textContent = look.blusa.nome;
  }

  if (skirtName) {
    skirtName.textContent = look.saia.nome;
  }


  /* =================================================
     FOTOS E LINKS INDIVIDUAIS
  ================================================= */

  const items = document.querySelectorAll(".look-item");

  [
    { element: items[0], produto: look.blusa },
    { element: items[1], produto: look.saia }
  ].forEach(({ element, produto }) => {

    if (!element) return;

    // Evita elementos duplicados caso o script seja carregado novamente.

    element.querySelectorAll(
      ".look-item-image, .look-item-link"
    ).forEach((item) => item.remove());

    const image = document.createElement("img");

    image.src = produto.imagem;
    image.alt = produto.nome;
    image.className = "look-item-image";
    image.loading = "lazy";

    element.prepend(image);

    const link = document.createElement("a");

    link.href = produto.link;
    link.className = "look-item-link";
    link.textContent = "VER PEÇA INDIVIDUAL";

    element.append(link);
  });


  /* =================================================
     CUPOM DO LOOK
  ================================================= */

  if (couponCode) {
    couponCode.textContent = look.cupom;
  }

  if (copyCouponButton) {

    copyCouponButton.addEventListener("click", async () => {

      try {

        if (navigator.clipboard && window.isSecureContext) {

          await navigator.clipboard.writeText(look.cupom);

        } else {

          const campo = document.createElement("textarea");

          campo.value = look.cupom;
          campo.style.position = "fixed";
          campo.style.opacity = "0";

          document.body.appendChild(campo);

          campo.select();

          const copiado = document.execCommand("copy");

          campo.remove();

          if (!copiado) {
            throw new Error("Não foi possível copiar o cupom.");
          }
        }

        if (couponFeedback) {
          couponFeedback.textContent =
            "Cupom copiado com sucesso!";
        }

      } catch (erro) {

        console.error("Erro ao copiar cupom:", erro);

        if (couponFeedback) {
          couponFeedback.textContent =
            "Não foi possível copiar. Selecione o código manualmente.";
        }
      }
    });
  }


  /* =================================================
     VALIDAÇÃO DOS TAMANHOS
  ================================================= */

  let sizeError = document.querySelector("#lookSizeError");

  // Cria o aviso caso ainda não exista no HTML.

  if (!sizeError) {

    const lookItems = document.querySelector(".look-items");

    if (lookItems) {

      sizeError = document.createElement("p");

      sizeError.id = "lookSizeError";
      sizeError.className = "look-size-error";
      sizeError.setAttribute("role", "alert");
      sizeError.hidden = true;

      lookItems.insertAdjacentElement("afterend", sizeError);
    }
  }

  function validarTamanhos() {

    if (!blouseSize || !skirtSize) {
      return false;
    }

    const faltaBlusa = !blouseSize.value;
    const faltaSaia = !skirtSize.value;

    blouseSize.setAttribute(
      "aria-invalid",
      String(faltaBlusa)
    );

    skirtSize.setAttribute(
      "aria-invalid",
      String(faltaSaia)
    );

    if (faltaBlusa || faltaSaia) {

      const mensagem =
        faltaBlusa && faltaSaia
          ? "Selecione o tamanho da blusa e da saia."
          : faltaBlusa
            ? "Selecione o tamanho da blusa."
            : "Selecione o tamanho da saia.";

      if (sizeError) {
        sizeError.textContent = mensagem;
        sizeError.hidden = false;
      }

      return false;
    }

    if (sizeError) {
      sizeError.textContent = "";
      sizeError.hidden = true;
    }

    return true;
  }

  [blouseSize, skirtSize].forEach((select) => {

    if (!select) return;

    select.addEventListener("change", () => {
      validarTamanhos();
      atualizarPrecoDoLook();
    });
  });


  /* =================================================
     CONEXÃO COM A NUVEMSHOP
  ================================================= */

  const api = window.IntrisicaNuvemshop;

  let produtos = [];
  let produtosCarregados = false;
  let erroCatalogo = null;

  const produtosPromise = (async () => {

    if (!api) {
      throw new Error(
        "Não foi possível conectar ao catálogo da Nuvemshop."
      );
    }

    produtos = await api.listarProdutos();

    if (!Array.isArray(produtos)) {
      throw new Error("O catálogo retornou um formato inválido.");
    }

    produtosCarregados = true;

    return produtos;

  })().catch((erro) => {

    erroCatalogo = erro;

    console.error("Erro ao carregar catálogo:", erro);

    throw erro;
  });


  /* =================================================
     NORMALIZAÇÃO DOS NOMES
  ================================================= */

  function normalizar(texto) {

    return String(texto ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function normalizarNomeProduto(texto) {

    return normalizar(texto)
      .replace(/^(blusa|saia)\s+/, "")
      .trim();
  }

  function obterNomeCatalogo(produto) {

    const nome = produto.name;

    if (typeof nome === "string") {
      return nome;
    }

    if (nome && typeof nome === "object") {

      return Object.values(nome)
        .filter((valor) => typeof valor === "string")
        .join(" ");
    }

    return "";
  }


  /* =================================================
     LOCALIZAR PRODUTO NA NUVEMSHOP
  ================================================= */

  function localizarProduto(produtoBuscado) {

    const nomeBuscado = normalizarNomeProduto(
      produtoBuscado.nome
    );

    const handleBuscado = normalizar(
      produtoBuscado.link
        .split("nome=")[1] || ""
    );

    // Primeiro tenta encontrar pelo nome normalizado.

    let encontrado = produtos.find((produto) => {

      const nomeCatalogo = normalizarNomeProduto(
        obterNomeCatalogo(produto)
      );

      return nomeCatalogo === nomeBuscado;
    });

    if (encontrado) {
      return encontrado;
    }

    // Depois procura pelo início do nome.
    // Isso permite nomes como "Amada - Coleção Bodas".

    encontrado = produtos.find((produto) => {

      const nomeCatalogo = normalizarNomeProduto(
        obterNomeCatalogo(produto)
      );

      return (
        nomeCatalogo.startsWith(nomeBuscado + " ") ||
        nomeCatalogo.startsWith(nomeBuscado + "-")
      );
    });

    if (encontrado) {
      return encontrado;
    }

    // Por último, utiliza o handle como alternativa.

    encontrado = produtos.find((produto) => {

      const handle = normalizar(produto.handle);

      return (
        handle === handleBuscado ||
        handle.startsWith(handleBuscado + " ")
      );
    });

    if (encontrado) {
      return encontrado;
    }

    // Diagnóstico somente quando o produto não é encontrado.

    console.error(
      `Produto não localizado: ${produtoBuscado.nome}`,
      {
        nomeProcurado: nomeBuscado,
        handleProcurado: handleBuscado,
        totalProdutosRecebidos: produtos.length,
        produtosRecebidos: produtos.map((produto) => ({
          id: produto.id,
          nome: obterNomeCatalogo(produto),
          handle: produto.handle
        }))
      }
    );

    return null;
  }


  /* =================================================
     LOCALIZAR VARIANTE
  ================================================= */

  function localizarVariante(produto, tamanho) {

    if (!produto || !Array.isArray(produto.variants)) {
      return null;
    }

    return api.encontrarVariante(produto, tamanho);
  }


  /* =================================================
     PREÇO DO LOOK
     Soma os preços NORMAIS das variantes.
     O frete não participa do cálculo.
  ================================================= */

  function calcularPrecoPromocional(totalNormal) {

    const centavos = Math.round(
      (totalNormal * (1 - look.desconto) + Number.EPSILON) * 100
    );

    return centavos / 100;
  }

  function obterVarianteParaPreco(produto, tamanho) {

    if (!produto || !Array.isArray(produto.variants)) {
      return null;
    }

    // Se o tamanho foi selecionado, utiliza essa variante.

    if (tamanho) {

      return localizarVariante(produto, tamanho);
    }

    // Antes da seleção, utiliza uma variante disponível
    // como referência para apresentar o preço inicial.

    return produto.variants.find((variante) => {

      const preco = api.precoDaVariante(variante).normal;

      return (
        api.disponivel(variante) &&
        typeof preco === "number" &&
        preco > 0
      );
    }) || null;
  }

  function atualizarTextoPreco(totalNormal) {

    const totalPromocional =
      calcularPrecoPromocional(totalNormal);

    const formatar = api.formatarPreco;

    // Quando o HTML possui preço original e preço promocional,
    // apresenta ambos corretamente.

    if (originalPrice) {
      originalPrice.textContent = formatar(totalNormal);
    }

    if (discountPrice) {
      discountPrice.textContent = formatar(totalPromocional);
    } else if (originalPrice) {
      originalPrice.textContent = formatar(totalPromocional);
    }

    return totalPromocional;
  }

  async function atualizarPrecoDoLook() {

    try {

      await produtosPromise;

      const produtoBlusa = localizarProduto(look.blusa);
      const produtoSaia = localizarProduto(look.saia);

      if (!produtoBlusa || !produtoSaia) {
        return;
      }

      const varianteBlusa = obterVarianteParaPreco(
        produtoBlusa,
        blouseSize?.value
      );

      const varianteSaia = obterVarianteParaPreco(
        produtoSaia,
        skirtSize?.value
      );

      if (!varianteBlusa || !varianteSaia) {
        return;
      }

      const precoBlusa =
        api.precoDaVariante(varianteBlusa).normal;

      const precoSaia =
        api.precoDaVariante(varianteSaia).normal;

      if (
        typeof precoBlusa !== "number" ||
        typeof precoSaia !== "number" ||
        precoBlusa <= 0 ||
        precoSaia <= 0
      ) {
        console.warn(
          "Não foi possível atualizar o preço do look.",
          {
            precoBlusa,
            precoSaia
          }
        );

        return;
      }

      const totalNormal = precoBlusa + precoSaia;

      atualizarTextoPreco(totalNormal);

    } catch (erro) {

      console.error(
        "Não foi possível atualizar o preço do look:",
        erro
      );
    }
  }


  /* =================================================
     PREÇOS DE REFERÊNCIA
     Parcelamento e pagamento à vista permanecem
     conforme os valores comerciais informados.
  ================================================= */

  if (installments) {
    installments.textContent = look.parcelas;
  }

  if (cashPrice) {
    cashPrice.textContent = look.vista;
  }


  /* =================================================
     CARREGAR PREÇO AO ABRIR A PÁGINA
  ================================================= */

  atualizarPrecoDoLook();


  /* =================================================
     COMPRA DO LOOK COMPLETO
  ================================================= */

  if (!buyButton) return;

  buyButton.addEventListener("click", async () => {

    if (!validarTamanhos()) {
      return;
    }

    const tamanhoBlusa = blouseSize.value;
    const tamanhoSaia = skirtSize.value;

    const textoOriginal = buyButton.textContent;

    buyButton.disabled = true;
    buyButton.textContent = "PREPARANDO SEU LOOK...";

    try {

      await produtosPromise;

      if (erroCatalogo) {
        throw erroCatalogo;
      }

      // LOCALIZAR AS DUAS PEÇAS.

      const produtoBlusa = localizarProduto(look.blusa);
      const produtoSaia = localizarProduto(look.saia);

      if (!produtoBlusa) {
        throw new Error(
          `${look.blusa.nome} não foi encontrado na Nuvemshop.`
        );
      }

      if (!produtoSaia) {
        throw new Error(
          `${look.saia.nome} não foi encontrado na Nuvemshop.`
        );
      }

      // CONSULTAR AS VARIANTES SELECIONADAS.

      const selecionados = [
        {
          produto: look.blusa,
          produtoNuvemshop: produtoBlusa,
          tamanho: tamanhoBlusa
        },
        {
          produto: look.saia,
          produtoNuvemshop: produtoSaia,
          tamanho: tamanhoSaia
        }
      ];

      const novosItens = selecionados.map(
        ({ produto, produtoNuvemshop, tamanho }) => {

          const variante = localizarVariante(
            produtoNuvemshop,
            tamanho
          );

          if (!variante || !api.disponivel(variante)) {
            throw new Error(
              `Tamanho ${tamanho} indisponível para ${produto.nome}.`
            );
          }

          const preco = api.precoDaVariante(variante).atual;

          if (
            typeof preco !== "number" ||
            !Number.isFinite(preco) ||
            preco <= 0
          ) {
            throw new Error(
              `Não foi possível consultar o preço de ${produto.nome}.`
            );
          }

          return {
            nome: produto.nome,
            tamanho,
            preco,
            imagem: produto.imagem.replace(
              /^assets\/images\//,
              ""
            ),
            quantidade: 1,
            idNuvemshop: produtoNuvemshop.id,
            idVarianteNuvemshop: variante.id
          };
        }
      );


      /* =============================================
         RECUPERAR SACOLA EXISTENTE
      ============================================= */

      const CHAVE = "intrisicaSacola";

      const dados = JSON.parse(
        localStorage.getItem(CHAVE) || "[]"
      );

      if (!Array.isArray(dados)) {
        throw new Error(
          "Não foi possível carregar a sacola."
        );
      }

      const sacola = dados;


      /* =============================================
         ADICIONAR AS DUAS PEÇAS
      ============================================= */

      for (const novoItem of novosItens) {

        const existente = sacola.find(
          (item) =>
            Number(item.idNuvemshop) ===
              Number(novoItem.idNuvemshop) &&
            Number(item.idVarianteNuvemshop) ===
              Number(novoItem.idVarianteNuvemshop)
        );

        if (existente) {

          existente.quantidade =
            (Number(existente.quantidade) || 0) + 1;

          existente.preco = novoItem.preco;

        } else {

          sacola.push(novoItem);
        }
      }


      /* =============================================
         SALVAR E REDIRECIONAR
      ============================================= */

      localStorage.setItem(
        CHAVE,
        JSON.stringify(sacola)
      );

      window.location.href = "sacola.html";

    } catch (erro) {

      console.error("Erro ao adicionar look:", erro);

      alert(
        erro.message ||
        "Não foi possível adicionar o look à sacola."
      );

      buyButton.textContent = textoOriginal;
      buyButton.disabled = false;
    }
  });

});
