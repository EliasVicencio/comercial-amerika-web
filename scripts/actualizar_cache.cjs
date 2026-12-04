
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const aplicar = process.argv.includes("--apply");

const version = crypto
  .createHash("sha256")
  .update(fs.readFileSync(path.join(ROOT, "js/main.js")))
  .digest("hex")
  .slice(0, 12);

const paginas = fs.readdirSync(ROOT)
  .filter(nombre => nombre.endsWith(".html"));

const cambios = [];

for (const pagina of paginas) {
  const archivo = path.join(ROOT, pagina);
  const original = fs.readFileSync(archivo, "utf8");

  const patron = /(\bsrc\s*=\s*["'](?:\.\/|\/)?js\/main\.js)(?:\?v=[^"']*)?(["'])/gi;

  const coincidencias = [...original.matchAll(patron)];

  if (coincidencias.length !== 1) {
    throw new Error(
      `${pagina}: se esperaba una referencia a main.js`
    );
  }

  const nuevo = original.replace(
    patron,
    (_, inicio, fin) => `${inicio}?v=${version}${fin}`
  );

  if (nuevo !== original) {
    cambios.push({ pagina, archivo, original, nuevo });
  }

  console.log("OK |", pagina);
}

if (paginas.length !== 10) {
  throw new Error("Cantidad inesperada de paginas");
}

console.log("Version:", version);
console.log("Paginas verificadas:", paginas.length);
console.log("Paginas por actualizar:", cambios.length);

if (aplicar && cambios.length) {
  const respaldo = path.join(
    ROOT,
    "backups",
    "cache",
    new Date().toISOString().replace(/[:.]/g, "-")
  );

  fs.mkdirSync(respaldo, { recursive: true });

  for (const cambio of cambios) {
    fs.copyFileSync(
      cambio.archivo,
      path.join(respaldo, cambio.pagina)
    );
  }

  try {
    for (const cambio of cambios) {
      fs.writeFileSync(
        cambio.archivo,
        cambio.nuevo,
        "utf8"
      );
    }
  } catch (error) {
    for (const cambio of cambios) {
      fs.copyFileSync(
        path.join(respaldo, cambio.pagina),
        cambio.archivo
      );
    }

    throw error;
  }

  console.log("Respaldo:", respaldo);
  console.log("CAMBIOS APLICADOS");
} else {
  console.log("Sin modificaciones.");
}

console.log("Errores: 0");
