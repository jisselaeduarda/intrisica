
"use strict";

/* ==========================================
   INTRINSICA ATELIER
   CARROSSEL EDITORIAL

   Funcionalidades:
   - Troca automática a cada 6,5 segundos
   - Transição visual controlada pelo CSS
   - Botões anterior e próximo
   - Navegação pelos pontinhos
   - Reprodução contínua com mouse sobre o banner
   - Pausa quando a aba não está visível
========================================== */


/* ==========================================
   1. INICIALIZAÇÃO

   Aguarda o HTML estar carregado.
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* Localiza o carrossel */

  const slider = document.querySelector(".hero-slider");

  if (!slider) return;


  /* ========================================
     2. ELEMENTOS DO CARROSSEL
  ======================================== */

  // Fotografias e conteúdos dos slides
  const slides = Array.from(
    slider.querySelectorAll(".hero-slide")
  );

  // Pontinhos indicadores
  const dots = Array.from(
    slider.querySelectorAll(".hero-dot")
  );

  // Botões de navegação
  const prev = slider.querySelector(".hero-prev");
  const next = slider.querySelector(".hero-next");

  // Encerra se não houver fotografias
  if (slides.length === 0) return;


  /* ========================================
     3. CONFIGURAÇÕES
  ======================================== */

  // Slide atualmente exibido
  let current = 0;

  // Guarda o temporizador automático
  let interval = null;

  // Tempo entre as trocas: 6,5 segundos
  const delay = 6500;


  /* ========================================
     4. EXIBIR SLIDE

     Mostra o slide escolhido e oculta
     os demais.
  ======================================== */

  function showSlide(index) {

    // Faz o carrossel voltar ao início
    // depois do último slide.
    current = (
      index + slides.length
    ) % slides.length;


    // Atualiza as fotografias
    slides.forEach((slide, i) => {

      const active = i === current;

      slide.classList.toggle(
        "is-active",
        active
      );

      slide.setAttribute(
        "aria-hidden",
        String(!active)
      );

      // Impede interação com slides ocultos
      if ("inert" in slide) {
        slide.inert = !active;
      }

    });


    // Atualiza os pontinhos
    dots.forEach((dot, i) => {

      const active = i === current;

      dot.classList.toggle(
        "is-active",
        active
      );

      dot.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

  }


  /* ========================================
     5. PARAR TEMPORIZADOR

     Evita criar vários temporizadores
     simultaneamente.
  ======================================== */

  function stopAutoPlay() {

    if (interval !== null) {

      clearInterval(interval);

      interval = null;

    }

  }


  /* ========================================
     6. INICIAR TROCA AUTOMÁTICA

     Troca de slide a cada 6500 ms.
  ======================================== */

  function startAutoPlay() {

    // Limpa qualquer temporizador anterior
    stopAutoPlay();

    // Não precisa rodar com apenas um slide
    if (slides.length < 2) return;

    // Não executa em aba oculta
    if (document.hidden) return;

    interval = setInterval(() => {

      showSlide(current + 1);

    }, delay);

  }


  /* ========================================
     7. NAVEGAÇÃO MANUAL

     Quando alguém clica em uma seta
     ou pontinho, o tempo reinicia.
  ======================================== */

  function navigate(index) {

    showSlide(index);

    startAutoPlay();

  }


  /* ========================================
     8. BOTÃO ANTERIOR
  ======================================== */

  prev?.addEventListener("click", () => {

    navigate(current - 1);

  });


  /* ========================================
     9. BOTÃO PRÓXIMO
  ======================================== */

  next?.addEventListener("click", () => {

    navigate(current + 1);

  });


  /* ========================================
     10. PONTINHOS INDICADORES
  ======================================== */

  dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

      navigate(index);

    });

  });


  /* ========================================
     11. VISIBILIDADE DA ABA

     Pausa quando a visitante muda de aba.
     Retoma quando ela volta.
  ======================================== */

  document.addEventListener(
    "visibilitychange",
    () => {

      if (document.hidden) {

        stopAutoPlay();

      } else {

        startAutoPlay();

      }

    }
  );


  /* ========================================
     12. INICIAR CARROSSEL

     Exibe a primeira fotografia
     e ativa a reprodução automática.
  ======================================== */

  showSlide(0);

  startAutoPlay();

});
