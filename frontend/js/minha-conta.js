
"use strict";

/* INTRINSICA ATELIER — MINHA CONTA */

document.addEventListener("DOMContentLoaded", async () => {
  const boasVindas = document.getElementById("boasVindas");
  const dadosCliente = document.getElementById("dadosCliente");
  const clienteNome = document.getElementById("clienteNome");
  const clienteEmail = document.getElementById("clienteEmail");
  const clienteTelefone = document.getElementById("clienteTelefone");
  const mensagem = document.getElementById("contaMensagem");
  const sairConta = document.getElementById("sairConta");

  if (typeof supabaseClient === "undefined") {
    boasVindas.textContent = "Erro ao conectar à sua conta.";
    return;
  }

  try {
    // Verifica se existe uma sessão salva
    const { data: sessao, error: erroSessao } =
      await supabaseClient.auth.getSession();

    if (erroSessao) {
      throw erroSessao;
    }

    if (!sessao.session) {
      window.location.replace("login.html");
      return;
    }

    // Confirma a identidade da cliente no Supabase
    const { data, error } =
      await supabaseClient.auth.getUser();

    if (error || !data.user) {
      throw error || new Error("Usuário não encontrado.");
    }

    const usuario = data.user;

    const nome =
      usuario.user_metadata?.nome || "Cliente";

    const telefone =
      usuario.user_metadata?.telefone || "Não informado";

    clienteNome.textContent = nome;
    clienteEmail.textContent = usuario.email || "";
    clienteTelefone.textContent = telefone;

    boasVindas.textContent =
      `Bem-vinda, ${nome.split(" ")[0]}!`;

    dadosCliente.hidden = false;

  } catch (erro) {
    console.error("Erro ao carregar conta:", erro);

    boasVindas.textContent =
      "Não foi possível carregar sua conta.";

    mensagem.textContent =
      "Verifique sua conexão e tente atualizar a página.";
  }

  // Botão de sair da conta
  sairConta?.addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      mensagem.textContent =
        "Não foi possível sair. Tente novamente.";
      return;
    }

    window.location.replace("login.html");
  });
});
