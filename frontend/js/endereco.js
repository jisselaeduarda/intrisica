
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const cep = document.getElementById("enderecoCep");
  const rua = document.getElementById("enderecoRua");
  const bairro = document.getElementById("enderecoBairro");
  const cidade = document.getElementById("enderecoCidade");
  const estado = document.getElementById("enderecoEstado");
  const mensagem = document.getElementById("cepMensagem");

  cep.addEventListener("blur", async () => {
    const cepLimpo = cep.value.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      mensagem.textContent = "Digite um CEP válido com 8 números.";
      return;
    }

    mensagem.textContent = "Consultando CEP...";

    try {
      const resposta = await fetch(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      );

      if (!resposta.ok) {
        throw new Error("Falha na consulta do CEP.");
      }

      const dados = await resposta.json();

      if (dados.erro) {
        mensagem.textContent = "CEP não encontrado.";
        return;
      }

      rua.value = dados.logradouro || "";
      bairro.value = dados.bairro || "";
      cidade.value = dados.localidade || "";
      estado.value = dados.uf || "";

      mensagem.textContent = "Endereço encontrado!";

    } catch (erro) {
      console.error("Erro ao consultar CEP:", erro);
      mensagem.textContent =
        "Não foi possível consultar o CEP. Preencha o endereço manualmente.";
    }
  });
});
