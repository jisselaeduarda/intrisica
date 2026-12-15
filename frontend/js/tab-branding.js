
"use strict";

/* INTRINSICA ATELIER — IDENTIDADE DA ABA */

(() => {
  const CHAVE_SACOLA = "intrisicaSacola";

  const FAVICON_PADRAO = "assets/logos/monograma.png";

  const MENSAGEM_INATIVA = "Sua essência merece atenção. ✨";
  const MENSAGEM_RETORNO = "Que bom ter você de volta! Sua essência está aqui. ❤️";

  const TITULO_ORIGINAL = document.title;

  let tituloOriginal = TITULO_ORIGINAL;
  let abaInativa = false;

  // Localiza ou cria o favicon.
  let favicon = document.querySelector('link[rel~="icon"]');

  if (!favicon) {
    favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/png";
    document.head.appendChild(favicon);
  }

  // Atualiza o ícone da aba.
  function atualizarFavicon() {
    try {
      const sacola = JSON.parse(localStorage.getItem(CHAVE_SACOLA)) || [];

      const temProdutos = Array.isArray(sacola) && sacola.length > 0;

      // Por enquanto, mantém o monograma como ícone.
      // Depois podemos trocar por um favicon de sacola.
      favicon.href = FAVICON_PADRAO;

      favicon.dataset.temProdutos = String(temProdutos);
    } catch (erro) {
      favicon.href = FAVICON_PADRAO;
    }
  }

  // Atualiza o título sem perder o nome original da página.
  function atualizarTitulo() {
    if (!abaInativa) {
      tituloOriginal = document.title;
    }
  }

  // Detecta quando o usuário sai da aba ou retorna.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      atualizarTitulo();
      abaInativa = true;
      document.title = MENSAGEM_INATIVA;
    } else {
      abaInativa = false;
      document.title = MENSAGEM_RETORNO;

      atualizarFavicon();

      setTimeout(() => {
        document.title = tituloOriginal;
      }, 3000);
    }
  });

  // Atualiza a sacola quando houver mudanças.
  window.addEventListener("storage", atualizarFavicon);
  window.addEventListener("focus", atualizarFavicon);
  window.addEventListener("pageshow", atualizarFavicon);

  // Atualização inicial.
  atualizarFavicon();
})();
