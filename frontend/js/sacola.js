
"use strict";

/* INTRINSICA ATELIER — SACOLA DE COMPRAS */

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("sacolaItens");
  const subtotalElemento = document.getElementById("sacolaSubtotal");
  const finalizarPedido = document.getElementById("finalizarPedido");

  if (!container || !subtotalElemento) return;

  // Sacola disponível mesmo sem login.
  // Deve ser a mesma chave usada em produto.js.
  const CHAVE = "intrisicaSacola";

  const formatarPreco = (valor) =>
    valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

function carregarSacola() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE) || "[]");
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

// Carregar os produtos salvos na sacola.
let sacola = carregarSacola();

const precosValidos = () =>
  sacola.length > 0 &&
  sacola.every((item) =>
    typeof item.preco === "number" &&
    Number.isFinite(item.preco) &&
    item.preco > 0
  );

  function salvarSacola() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(sacola));
      return true;
    } catch {
      alert("Não foi possível atualizar a sacola.");
      return false;
    }
  }

  function atualizarQuantidade(indice, alteracao) {
    const item = sacola[indice];
    if (!item) return;

    const quantidade = Number(item.quantidade) + alteracao;

    if (quantidade < 1) {
      sacola.splice(indice, 1);
    } else {
      item.quantidade = quantidade;
    }

    if (salvarSacola()) renderizarSacola();
  }

  function removerItem(indice) {
    sacola.splice(indice, 1);

    if (salvarSacola()) renderizarSacola();
  }

  function renderizarSacola() {
    container.innerHTML = "";
    if (sacola.length === 0) {
      const mensagem = document.createElement("p");
      mensagem.textContent = "Sua sacola está vazia.";
      container.appendChild(mensagem);

      subtotalElemento.textContent = formatarPreco(0);

      if (finalizarPedido) {
        finalizarPedido.disabled = true;
      }

      return;
    }

    let subtotal = 0;

    sacola.forEach((item, indice) => {
      const quantidade = Math.max(
        1,
        Number(item.quantidade) || 1
      );

      const preco = Number(item.preco) || 0;

      subtotal += preco * quantidade;

      const artigo = document.createElement("article");
      artigo.className = "sacola-item";

      const imagem = document.createElement("img");
      imagem.src = `assets/images/${item.imagem
  .split("/")
  .map(encodeURIComponent)
  .join("/")}`;
      imagem.alt = item.nome || "Produto";

      const detalhes = document.createElement("div");

      const titulo = document.createElement("h3");
      titulo.textContent = item.nome;

      const variacao = document.createElement("p");
      variacao.textContent = `Tamanho: ${item.tamanho}`;
      const precoElemento = document.createElement("p");
      precoElemento.textContent = formatarPreco(preco);

      const controles = document.createElement("div");
      controles.className = "sacola-controles";

      const diminuir = document.createElement("button");
      diminuir.type = "button";
      diminuir.textContent = "−";
      diminuir.setAttribute("aria-label", "Diminuir quantidade");

      diminuir.addEventListener("click", () =>
        atualizarQuantidade(indice, -1)
      );

      const numero = document.createElement("span");
      numero.textContent = quantidade;

      const aumentar = document.createElement("button");
      aumentar.type = "button";
      aumentar.textContent = "+";
      aumentar.setAttribute("aria-label", "Aumentar quantidade");

      aumentar.addEventListener("click", () =>
        atualizarQuantidade(indice, 1)
      );

      const remover = document.createElement("button");
      remover.type = "button";
      remover.className = "sacola-remover";
      remover.textContent = "Remover";

      remover.addEventListener("click", () =>
        removerItem(indice)
      );

      controles.append(
        diminuir,
        numero,
        aumentar,
        remover
      );

      detalhes.append(
        titulo,
        variacao,
        precoElemento,
        controles
      );

      artigo.append(imagem, detalhes);
      container.appendChild(artigo);
    });

    subtotalElemento.textContent = formatarPreco(subtotal);

    if (finalizarPedido) {
  finalizarPedido.disabled = !precosValidos();
}
  }

  // Finalizar compra pelo checkout oficial da Nuvemshop.
  if (finalizarPedido) {
    finalizarPedido.addEventListener("click", async () => {
      if (!precosValidos()) return;

      const BASE =
        "https://intrinsicaatelier2.lojavirtualnuvem.com.br/api/2026-11";

      const textoOriginal = finalizarPedido.textContent;

      finalizarPedido.disabled = true;
      finalizarPedido.textContent = "PREPARANDO PAGAMENTO...";

      try {
        // Verificar se todos os produtos possuem IDs da Nuvemshop.
        const itens = sacola.map((item) => {
          const productId = Number(item.idNuvemshop);
          const variantId = Number(item.idVarianteNuvemshop);
          const quantity = Number(item.quantidade);

          if (
            !Number.isSafeInteger(productId) ||
            productId <= 0 ||
            !Number.isSafeInteger(variantId) ||
            variantId <= 0 ||
            !Number.isSafeInteger(quantity) ||
            quantity < 1
          ) {
            throw new Error(
              `O produto "${item.nome}" precisa ser atualizado na sacola. ` +
              "Remova-o e adicione novamente pelo catálogo."
            );
          }

          return {
            product_id: productId,
            variant_id: variantId,
            quantity
          };
        });

        // Criar carrinho na Nuvemshop.
        const criacao = await fetch(`${BASE}/carts`, {
          method: "POST",
          headers: {
            Accept: "application/json"
          }
        });

        const carrinhoCriado = await criacao.json();

        if (!criacao.ok || !carrinhoCriado.cart?.id) {
          throw new Error("Não foi possível criar o carrinho.");
        }

        const carrinhoId = encodeURIComponent(
          carrinhoCriado.cart.id
        );

        // Enviar cada produto, variante e quantidade.
        for (const item of itens) {
          const resposta = await fetch(
            `${BASE}/carts/${carrinhoId}/line-items`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
              },
              body: JSON.stringify(item)
            }
          );

          const dados = await resposta.json();

          if (!resposta.ok) {
            console.error("Produto rejeitado:", item, dados);

            throw new Error(
              "Não foi possível adicionar um dos produtos. " +
              "Confira o estoque e tente novamente."
            );
          }
        }

        // Solicitar a URL do checkout nativo.
        const respostaCheckout = await fetch(
          `${BASE}/carts/${carrinhoId}/checkout`,
          {
            method: "POST",
            headers: {
              Accept: "application/json"
            }
          }
        );

        const checkout = await respostaCheckout.json();

        if (!respostaCheckout.ok || !checkout.checkout_url) {
          console.error("Erro no checkout:", checkout);

          throw new Error(
            "Não foi possível abrir o pagamento da Nuvemshop."
          );
        }
console.log("URL retornada pelo checkout:", checkout.checkout_url);
        const urlCheckout = new URL(checkout.checkout_url);

        // Aceitar apenas checkout HTTPS da loja Nuvemshop.
       const dominiosPermitidos = [
  "intrinsicaatelier2.lojavirtualnuvem.com.br",
  "comprar.intrinsicaatelier.com"
];

if (
  urlCheckout.protocol !== "https:" ||
  !dominiosPermitidos.includes(urlCheckout.hostname)
) {
  throw new Error("Endereço de pagamento inválido.");
}

        // Redirecionar na mesma aba.
        window.location.assign(urlCheckout.href);

      } catch (erro) {
        console.error("Erro ao finalizar pedido:", erro);

        alert(
          erro.message ||
          "Não foi possível finalizar o pedido. Tente novamente."
        );

        finalizarPedido.disabled = !precosValidos();
        finalizarPedido.textContent = textoOriginal;
      }
    });
  }

  renderizarSacola();
});