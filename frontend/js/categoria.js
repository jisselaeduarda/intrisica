
const parametros = new URLSearchParams(window.location.search);
const tipo = parametros.get("tipo");

const categorias = {
  blusas: {
    titulo: "Blusas",
    descricao: "Delicadeza e sofisticação em cada detalhe."
  },
  calcas: {
    titulo: "Calças",
    descricao: "Elegância e conforto para todas as ocasiões."
  },
  blazers: {
    titulo: "Blazers",
    descricao: "Alfaiataria contemporânea e atemporal."
  },
  vestidos: {
    titulo: "Vestidos",
    descricao: "Peças que valorizam sua autenticidade."
  },
  sobretudos: {
    titulo: "Sobretudos",
    descricao: "Sofisticação para os dias mais frios."
  }
};

const categoria = categorias[tipo];
const titulo = document.getElementById("categoryTitle");
const descricao = document.getElementById("categoryDescription");
const grid = document.getElementById("categoryGrid");

if (categoria) {
  titulo.textContent = categoria.titulo;
  descricao.textContent = categoria.descricao;
  document.title = `${categoria.titulo} | INTRISICA`;

  const produtos = [
    ["blusas", "Blusa Pérola", "blusa-perola-frente.webp", 139.90],
    ["blusas", "Blusa Rubi", "blusa-rubi-frente.webp", 149.90],
    ["calcas", "Calça Safira", "calca-safira-frente.webp", 239.90],
    ["calcas", "Calça Esmeralda", "calca-esmeralda-frente.webp", 249.90],
    ["blazers", "Blazer Bordô", "blazer-bordo-inteiro.webp", 329.90],
    ["blazers", "Blazer Safira", "blazer-safira-inteiro.webp", 319.90],
    ["vestidos", "Vestido Aurora", "vestido-aurora-frente.webp", 289.90],
    ["vestidos", "Vestido Celeste Casual", "vestido-celeste-casual-frente.webp", 219.90],
    ["sobretudos", "Sobretudo Verde-Oliva", "sobretudo-verde-oliva-inteiro.webp", 429.90],
    ["sobretudos", "Sobretudo Terracota", "sobretudo-terracota-inteiro.webp", 449.90]
  ];

  const selecionados = produtos.filter(p => p[0] === tipo);

  grid.innerHTML = selecionados.map(p => `
    <article class="product-card">
      <a class="product-image-link"
         href="produto.html?nome=${encodeURIComponent(p[1])}">
        <img src="assets/images/${p[2]}"
             alt="${p[1]}" loading="lazy">
      </a>

      <div class="product-info">
        <span class="product-category">${categoria.titulo}</span>
        <h3>${p[1]}</h3>
        <p class="product-price">
          ${p[3].toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
          })}
        </p>
      </div>
    </article>
  `).join("");

} else {
  titulo.textContent = "Coleção não encontrada";
  descricao.textContent = "Escolha uma das nossas coleções.";
}
