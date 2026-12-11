
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const consentInput = document.getElementById("newsletterConsent");
  const message = document.getElementById("newsletterMessage");

  if (!form || !emailInput || !consentInput || !message) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const client = window.supabaseClient;

    if (!client) {
      message.textContent = "Cadastro indisponível no momento.";
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    const email = emailInput.value.trim().toLowerCase();

    button.disabled = true;
    message.textContent = "Cadastrando...";

    try {
      const { error } = await client.rpc("inscrever_newsletter", {
        p_email: email,
        p_consentimento: consentInput.checked
      });

      if (error) throw error;

      message.textContent =
        "E-mail recebido! Obrigada por se inscrever.";

      form.reset();
    } catch (error) {
      console.error("Erro na newsletter:", error);
      message.textContent =
        "Não foi possível cadastrar agora. Tente novamente.";
    } finally {
      button.disabled = false;
    }
  });
});
