
const parametros = new URLSearchParams(window.location.search);
const tipo = parametros.get("tipo");

const categorias = {
  blusas: {
    titulo: "Blusas",
    descricao: "Coleção BODAS — Uma história de amor, tecida em detalhes."
  },
  saias: {
    titulo: "Saias",
    descricao: "Coleção BODAS — Elegância que revela propósito."
  }
};

const categoria = categorias[tipo];
const titulo = document.getElementById("categoryTitle");
const descricao = document.getElementById("categoryDescription");
const grid = document.getElementById("categoryGrid");

if (categoria) {
  titulo.textContent = categoria.titulo;
  descricao.textContent = categoria.descricao;
  document.title = `${categoria.titulo} | INTRINSICA`;

 

// Produtos oficiais da Coleção BODAS
const produtos = [
  ["blusas", "Aliança", "bodas/alianca.capa.png", null],
  ["blusas", "Eterna", "bodas/3banner(1).webp", null],
["blusas", "Laço", "bodas/lacocapa.webp", null],
["blusas", "Constância", "bodas/capaconstacia-otimizada.webp", null],

["saias", "Amada", "bodas/capamada-otimizada.webp", null],
  ["saias", "Plenitude", "bodas/plenitude.webp", null],
  ["saias", "Essência", "bodas/essencia.lado - Copia.jpeg", null]
];

  const selecionados = produtos.filter(p => p[0] === tipo);

  grid.innerHTML = selecionados.map(p => `
    <article class="product-card">
      <a class="product-image-link"
         href="produto.html?nome=${encodeURIComponent(p[1])}">
        <img
          src="assets/images/${p[2]}"
          alt="${p[1]}"
          loading="lazy"
        >
      </a>

      <div class="product-info">
        <span class="product-category">${categoria.titulo}</span>
        <h3>${p[1]}</h3>

        ${p[3] !== null ? `
          <p class="product-price">
            ${p[3].toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL"
            })}
          </p>
        ` : ""}
      </div>
    </article>
  `).join("");

} else {
  titulo.textContent = "Coleção não encontrada";
  descricao.textContent = "Escolha uma das nossas coleções.";
}
