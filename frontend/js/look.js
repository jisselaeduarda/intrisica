
"use strict";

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
      imagem: "assets/images/bodas/plenitude3.jpeg",
      link: "produto.html?nome=Plenitude"
    }
  },

  "eterna-amada": {
    titulo: "Blusa Eterna + Saia Amada",
    imagem: "assets/images/looks/eterna+amada.jpeg",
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

  if (!look) {
    document.querySelector("#lookTitle").textContent =
      "Look não encontrado";
    return;
  }

  document.title = `${look.titulo} | INTRISICA ATELIER`;

  document.querySelector("#lookTitle").textContent = look.titulo;

  const mainImage = document.querySelector("#lookMainImage");
  mainImage.src = look.imagem;
  mainImage.alt = look.titulo;

  document.querySelector("#lookBlouseName").textContent =
    look.blusa.nome;

  document.querySelector("#lookSkirtName").textContent =
    look.saia.nome;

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

  const blouseSize = document.querySelector("#lookBlouseSize");
  const skirtSize = document.querySelector("#lookSkirtSize");

  // A compra será habilitada após integrar o conjunto à Nuvemshop.
  [blouseSize, skirtSize].forEach((select) => {
    select.addEventListener("change", () => {
      select.setAttribute(
        "aria-invalid",
        select.value ? "false" : "true"
      );
    });
  });
});
