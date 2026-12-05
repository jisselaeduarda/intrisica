
const fs = require("fs");
const path = require("path");

const raiz = path.resolve("frontend");
const pastaImagens = path.join(raiz, "assets", "images");
const extensoes = /\.(png|jpe?g)/gi;

let alterados = 0;
const ausentes = new Set();

function percorrer(pasta) {
  for (const item of fs.readdirSync(pasta, { withFileTypes: true })) {
    const arquivo = path.join(pasta, item.name);

    if (item.isDirectory()) {
      percorrer(arquivo);
      continue;
    }

    if (!/\.(html|css|js)$/i.test(item.name)) continue;

    const original = fs.readFileSync(arquivo, "utf8");

    const atualizado = original.replace(
      /([\w./-]+\.(?:png|jpe?g))/gi,
      (referencia) => {
        if (referencia.includes("assets/logos/")) {
          return referencia;
        }

        const nome = path.basename(referencia);
        const destino = nome.replace(/\.(png|jpe?g)$/i, ".webp");

        if (!fs.existsSync(path.join(pastaImagens, destino))) {
          ausentes.add(referencia);
          return referencia;
        }

        return referencia.replace(/\.(png|jpe?g)$/i, ".webp");
      }
    );

    if (atualizado !== original) {
      fs.writeFileSync(arquivo, atualizado, "utf8");
      alterados++;
      console.log("Atualizado:", path.relative(raiz, arquivo));
    }
  }
}

percorrer(raiz);

console.log("\nArquivos modificados:", alterados);

if (ausentes.size) {
  console.log("\nImagens sem WebP correspondente:");
  for (const imagem of ausentes) {
    console.log("-", imagem);
  }
}
