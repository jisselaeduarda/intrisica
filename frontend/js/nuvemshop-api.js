
"use strict";

/* INTRINSICA — CATÁLOGO NUVEMSHOP */

window.IntrisicaNuvemshop = (() => {
  const BASE_URL =
    "https://intrinsicaatelier2.lojavirtualnuvem.com.br/api/2026-11";

  const moeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  function valorNumerico(valor) {
    if (valor === null || valor === undefined || valor === "") {
      return null;
    }

    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : null;
  }

  function precoDaVariante(variante) {
    const normal = valorNumerico(variante.price);
    const promocional = valorNumerico(variante.promotional_price);

    return {
      normal,
      atual:
        promocional !== null &&
        normal !== null &&
        promocional < normal
          ? promocional
          : normal
    };
  }

  async function listarProdutos() {
    const resposta = await fetch(
      `${BASE_URL}/products?fields=id,name,handle,variants,images`,
      { headers: { Accept: "application/json" } }
    );

    if (!resposta.ok) {
      throw new Error(
        `Erro ao consultar Nuvemshop: HTTP ${resposta.status}`
      );
    }

    const resultado = await resposta.json();

    if (!Array.isArray(resultado.data)) {
      throw new Error("Formato inesperado do catálogo.");
    }

    return resultado.data;
  }

  function encontrarVariante(produto, tamanho) {
    return produto.variants.find(variante =>
      variante.values.some(valor =>
        String(valor).toUpperCase() ===
        String(tamanho).toUpperCase()
      )
    );
  }

  function disponivel(variante) {
    return variante.visible !== false &&
      (!variante.stock_management ||
        Number(variante.stock) > 0);
  }

  return {
    listarProdutos,
    encontrarVariante,
    disponivel,
    precoDaVariante,
    valorNumerico,
    formatarPreco: valor => moeda.format(valor)
  };
})();
