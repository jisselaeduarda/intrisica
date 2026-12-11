
"use strict";

/* LOOKS QUE INSPIRAM — INTRINSICA ATELIER */

const looks = {
  "laco-plenitude": {
    titulo: "Blusa Laço + Saia Plenitude",
    imagem: "assets/images/looks/laço+plenitude.jpeg",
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
    blusa: {
      nome: "Blusa Eterna",
      imagem: "assets/images/bodas/eterna-frente.webp",
      link: "produto.html?nome=Eterna"
    },
    saia: {
      nome: "Saia Amada",
      imagem: "assets/images/bodas/amada-frente.webp",
      link: "produto.html?nome=Amada"
    }
  },

  "eterna-essencia": {
    titulo: "Blusa Eterna + Saia Essência",
    imagem: "assets/images/looks/eterna+essencia.jpeg",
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
  titulo.textContent = look.titulo;

// IMAGEM PRINCIPAL
const mainImage = document.querySelector("#lookMainImage");

if (mainImage) {
  mainImage.onload = () => {
    mainImage.style.visibility = "visible";
  };

  mainImage.src = look.imagem;
  mainImage.alt = look.titulo;
}
  // NOMES DAS PEÇAS
  document.querySelector("#lookBlouseName").textContent =
    look.blusa.nome;

  document.querySelector("#lookSkirtName").textContent =
    look.saia.nome;

  // FOTOS E LINKS INDIVIDUAIS
  const items = document.querySelectorAll(".look-item");

  [
    { element: items[0], produto: look.blusa },
    { element: items[1], produto: look.saia }
  ].forEach(({ element, produto }) => {
    if (!element) return;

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

  // SELEÇÃO DOS TAMANHOS
  const blouseSize = document.querySelector("#lookBlouseSize");
  const skirtSize = document.querySelector("#lookSkirtSize");

  [blouseSize, skirtSize].forEach((select) => {
    select.addEventListener("change", () => {
      select.setAttribute(
        "aria-invalid",
        select.value ? "false" : "true"
      );
    });
  });

  // BOTÃO DE COMPRA
  const buyButton = document.querySelector("#buyCompleteLook");

  if (!buyButton) return;

  buyButton.addEventListener("click", async () => {
    const tamanhoBlusa = blouseSize.value;
    const tamanhoSaia = skirtSize.value;

    if (!tamanhoBlusa || !tamanhoSaia) {
      alert("Selecione o tamanho da blusa e da saia.");
      return;
    }

    const api = window.IntrisicaNuvemshop;
    const textoOriginal = buyButton.textContent;

    buyButton.disabled = true;
    buyButton.textContent = "PREPARANDO SEU LOOK...";

    try {
      if (!api) {
        throw new Error(
          "Não foi possível conectar ao catálogo da Nuvemshop."
        );
      }

      // CONSULTAR PRODUTOS NA NUVEMSHOP
      const produtos = await api.listarProdutos();

      // NORMALIZAR NOMES
      function normalizar(texto) {
        return String(texto)
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim()
          .toLocaleLowerCase("pt-BR");
      }

      // ENCONTRAR PRODUTO PELO NOME CADASTRADO
      function localizarProduto(nome) {
        const nomeBuscado = normalizar(nome)
          .replace(/^(blusa|saia)\s+/, "");

        return produtos.find((produto) => {
          const nomeCatalogo =
            typeof produto.name === "string"
              ? produto.name
              : Object.values(produto.name || {}).join(" ");

          return normalizar(nomeCatalogo) === nomeBuscado;
        });
      }

      // PEÇAS DO LOOK
      const selecionados = [
        {
          produto: look.blusa,
          tamanho: tamanhoBlusa
        },
        {
          produto: look.saia,
          tamanho: tamanhoSaia
        }
      ];

      // CONSULTAR VARIANTES E PREÇOS
      const novosItens = selecionados.map(
        ({ produto, tamanho }) => {
          const produtoNuvemshop = localizarProduto(
            produto.nome
          );

          if (!produtoNuvemshop) {
            throw new Error(
              `${produto.nome} não foi encontrado na Nuvemshop.`
            );
          }

          const variante = api.encontrarVariante(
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

      // RECUPERAR SACOLA EXISTENTE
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

      // ADICIONAR AS DUAS PEÇAS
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

      // SALVAR SACOLA E REDIRECIONAR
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
