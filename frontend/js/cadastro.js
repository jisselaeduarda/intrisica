
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("cadastroForm");
  const mensagem = document.getElementById("cadastroMensagem");
  const botao = form?.querySelector('button[type="submit"]');

  if (!form || !mensagem || !botao) return;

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

    if (senha.length < 6) {
      mensagem.textContent =
        "A senha precisa ter pelo menos 6 caracteres.";
      return;
    }

    if (typeof supabaseClient === "undefined") {
      mensagem.textContent =
        "Não foi possível conectar ao serviço de cadastro.";
      return;
    }

    botao.disabled = true;
    botao.textContent = "CRIANDO CONTA...";

    try {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password: senha,
        options: {
          data: { nome, telefone }
        }
      });

      if (error) throw error;

      if (!data.session) {
        mensagem.textContent =
          "Não foi possível iniciar sua sessão. Tente entrar com seu e-mail e senha.";
        return;
      }

      mensagem.textContent = "Conta criada com sucesso!";

      window.location.assign("minha-conta.html");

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
