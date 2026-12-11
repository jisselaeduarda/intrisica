
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const widget = document.getElementById("whatsappWidget");
  const closeButton = document.getElementById("whatsappClose");

  if (!widget || !closeButton) return;

  // Se a cliente já fechou nesta sessão, não exibir.
  try {
    if (sessionStorage.getItem("intrisicaWhatsappClosed") === "true") {
      widget.classList.add("is-hidden");
    }
  } catch (error) {
    // O botão continua funcionando sem armazenamento.
  }

  closeButton.addEventListener("click", () => {
    widget.classList.add("is-hidden");

    try {
      sessionStorage.setItem("intrisicaWhatsappClosed", "true");
    } catch (error) {
      // Sem armazenamento, o fechamento vale até recarregar.
    }
  });
});
