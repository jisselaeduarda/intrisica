
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const mensagem = document.getElementById("loginMensagem");
  const botao = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;

    mensagem.textContent = "";

    if (typeof supabaseClient === "undefined") {
      mensagem.textContent =
        "Não foi possível conectar ao serviço de login.";
      return;
    }

    botao.disabled = true;
    botao.textContent = "ENTRANDO...";

    try {
      const { data, error } =
        await supabaseClient.auth.signInWithPassword({
          email,
          password: senha
        });

      if (error) {
        throw error;
      }
mensagem.textContent = "Login realizado com sucesso!";

// Redirecionar para a área da cliente
window.location.href = "minha-conta.html";

    } catch (error) {
      console.error("Erro no login:", error);

      mensagem.textContent =
        "Não foi possível entrar. Confira seu e-mail, senha e confirmação da conta.";

    } finally {
      botao.disabled = false;
      botao.textContent = "ENTRAR NA MINHA CONTA";
    }
  });
});
