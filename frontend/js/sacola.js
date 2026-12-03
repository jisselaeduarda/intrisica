
"use strict";

/* INTRISICA ATELIER — SACOLA DE COMPRAS */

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

  let sacola = carregarSacola();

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
    container.replaceChildren();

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
      imagem.src =
        `assets/images/${encodeURIComponent(item.imagem)}`;
      imagem.alt = item.nome || "Produto";

      const detalhes = document.createElement("div");

      const titulo = document.createElement("h3");
      titulo.textContent = item.nome;

      const variacao = document.createElement("p");
      variacao.textContent =
        `Cor: ${item.cor} | Tamanho: ${item.tamanho}`;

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
      finalizarPedido.disabled = false;
    }
  }

  // Exigir login somente ao finalizar.
  if (finalizarPedido) {
    finalizarPedido.addEventListener("click", async () => {
      if (sacola.length === 0) return;

      finalizarPedido.disabled = true;

      try {
        if (!window.supabaseClient) {
          throw new Error("Supabase não disponível");
        }

        const { data, error } =
          await window.supabaseClient.auth.getUser();

        if (error || !data?.user) {
          window.location.href =
            "login.html?redirect=" +
            encodeURIComponent("checkout.html");
          return;
        }

        // Cliente autenticada: avançar ao checkout.
        window.location.href = "checkout.html";

      } catch (erro) {
        console.error("Erro ao verificar login:", erro);

        alert(
          "Não foi possível verificar sua conta. Tente novamente."
        );

        finalizarPedido.disabled = false;
      }
    });
  }

  renderizarSacola();
});
