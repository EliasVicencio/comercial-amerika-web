
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

const textos = {
  "db.history": [
    "DrinkBall es la línea de cócteles listos para beber (RTD) de <strong>Comary</strong>, fabricante brasileño de bebidas. Comercial Amerika importa y distribuye la marca en Chile.",
    "DrinkBall is the ready-to-drink cocktail (RTD) line of <strong>Comary</strong>, a Brazilian beverage manufacturer. Comercial Amerika imports and distributes the brand in Chile.",
    "DrinkBall é a linha de coquetéis prontos para beber (RTD) da <strong>Comary</strong>, fabricante brasileira de bebidas. A Comercial Amerika importa e distribui a marca no Chile."
  ],

  "pm.exclusive": [
    "Importador en Chile: Comercial Amerika",
    "Importer in Chile: Comercial Amerika",
    "Importador no Chile: Comercial Amerika"
  ],

  "pm.occ3.text": [
    "Propuesta comercial orientada a supermercados, tiendas de conveniencia, botillerías y canal tradicional chileno.",
    "A commercial offering aimed at supermarkets, convenience stores, liquor stores and Chile's traditional retail channel.",
    "Proposta comercial voltada a supermercados, lojas de conveniência, lojas de bebidas e ao canal tradicional chileno."
  ]
};

const archivos = [
  "js/main.js",
  "drinkball.html",
  "pinkmoon.html"
];

const originales = Object.fromEntries(
  archivos.map(a => [
    a,
    fs.readFileSync(path.join(root, a), "utf8")
  ])
);

const nuevos = { ...originales };

for (const [clave, valores] of Object.entries(textos)) {
  const escapada = clave.replace(/\./g, "\\.");

  const patron = new RegExp(
    `^([ \\t]*['"]${escapada}['"]\\s*:\\s*).*,[ \\t]*\\r?$`,
    "gm"
  );

  let i = 0;

  nuevos["js/main.js"] = nuevos["js/main.js"].replace(
    patron,
    (_, prefijo) => {
      if (i >= 3) {
        throw new Error("Clave duplicada: " + clave);
      }

      return prefijo + JSON.stringify(valores[i++]) + ",";
    }
  );

  if (i !== 3) {
    throw new Error("Traducciones incompletas: " + clave);
  }

  let coincidencias = 0;

  for (const archivo of archivos.slice(1)) {
    const html = new RegExp(
      `(<([a-zA-Z][\\w-]*)\\b[^>]*data-i18n="${escapada}"[^>]*>)[\\s\\S]*?(<\\/\\2>)`,
      "g"
    );

    nuevos[archivo] = nuevos[archivo].replace(
      html,
      (_, apertura, etiqueta, cierre) => {
        coincidencias++;
        return apertura + valores[0] + cierre;
      }
    );
  }

  if (coincidencias !== 1) {
    throw new Error(
      `${clave}: revisar HTML. Coincidencias: ${coincidencias}`
    );
  }

  console.log("Validado:", clave);
}

new vm.Script(nuevos["js/main.js"]);

const backup = path.join(
  root,
  "backups",
  "textos-comerciales-" + Date.now()
);

for (const archivo of archivos) {
  const destino = path.join(backup, archivo);

  fs.mkdirSync(path.dirname(destino), {
    recursive: true
  });

  fs.writeFileSync(destino, originales[archivo], "utf8");
}

for (const archivo of archivos) {
  fs.writeFileSync(
    path.join(root, archivo),
    nuevos[archivo],
    "utf8"
  );

  console.log("Actualizado:", archivo);
}

console.log("\nTextos comerciales actualizados.");
console.log("9 traducciones corregidas.");
console.log("Respaldo:", backup);
