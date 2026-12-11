
"use strict";

// INTRINSICA ATELIER — AUTENTICAÇÃO DO CABEÇALHO

document.addEventListener("DOMContentLoaded", async () => {
  const linkConta = document.getElementById("linkMinhaConta");

  if (!linkConta || typeof supabaseClient === "undefined") {
    return;
  }

  try {
    const { data, error } = await supabaseClient.auth.getUser();

    if (error || !data.user) {
      linkConta.href = "login.html";
      linkConta.title = "Entrar na minha conta";
      return;
    }

    linkConta.href = "minha-conta.html";
    linkConta.title = "Acessar minha conta";
    linkConta.setAttribute(
      "aria-label",
      "Acessar minha conta"
    );

  } catch (erro) {
    console.error("Erro ao verificar autenticação:", erro);
  }
});
