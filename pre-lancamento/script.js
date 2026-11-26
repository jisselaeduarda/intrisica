
"use strict";

// Lançamento: 12/12/2026, 00h, horário de Brasília
const dataLancamento = new Date(
  "2026-12-12T00:00:00-03:00"
).getTime();

// Preencher quando o Alan confirmar o Instagram
const instagramUrl = "";

const elementos = {
  dias: document.getElementById("dias"),
  horas: document.getElementById("horas"),
  minutos: document.getElementById("minutos"),
  segundos: document.getElementById("segundos")
};

const contadorArea = document.querySelector(".contador-area");
const mensagem = document.getElementById("mensagem-lancamento");
const botaoInstagram = document.getElementById("instagram");

function formatar(numero) {
  return String(numero).padStart(2, "0");
}

function atualizarContagem() {
  const agora = Date.now();
  const diferenca = Math.max(0, dataLancamento - agora);

  const totalSegundos = Math.floor(diferenca / 1000);

  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  elementos.dias.textContent = formatar(dias);
  elementos.horas.textContent = formatar(horas);
  elementos.minutos.textContent = formatar(minutos);
  elementos.segundos.textContent = formatar(segundos);

  if (diferenca === 0) {
    contadorArea.hidden = true;
    mensagem.hidden = false;
    return true;
  }

  return false;
}

// Configurar Instagram somente com link válido
if (/^https:\/\/(www\.)?instagram\.com\//i.test(instagramUrl)) {
  botaoInstagram.href = instagramUrl;
  botaoInstagram.hidden = false;
}

// Iniciar contador
const terminou = atualizarContagem();

if (!terminou) {
  const intervalo = setInterval(() => {
    if (atualizarContagem()) {
      clearInterval(intervalo);
    }
  }, 1000);
}
