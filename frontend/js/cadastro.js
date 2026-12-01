
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cadastroForm");
  const mensagem = document.getElementById("cadastroMensagem");
  const botao = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmarSenha").value;

    mensagem.textContent = "";

    if (senha !== confirmar) {
      mensagem.textContent = "As senhas não coincidem.";
      return;
    }

    if (senha.length < 12) {
      mensagem.textContent =
        "A senha precisa ter pelo menos 12 caracteres.";
      return;
    }

    if (typeof supabaseClient === "undefined") {
      mensagem.textContent =
        "Erro de conexão. Verifique a configuração do Supabase.";
      return;
    }

    botao.disabled = true;
    botao.textContent = "CRIANDO CONTA...";

    try {
      const { error } = await supabaseClient.auth.signUp({
        email,
        password: senha,
        options: {
          data: {
            nome,
            telefone
          }
        }
      });

      if (error) {
        throw error;
      }

      mensagem.textContent =
        "Solicitação recebida! Verifique seu e-mail para confirmar a conta.";

      form.reset();

    } catch (error) {
      console.error("Erro no cadastro:", error);

      mensagem.textContent =
        "Não foi possível concluir o cadastro. Verifique os dados e tente novamente.";

    } finally {
      botao.disabled = false;
      botao.textContent = "CRIAR MINHA CONTA";
    }
  });
});
