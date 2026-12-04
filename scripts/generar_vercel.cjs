const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const OUTPUT = path.join(ROOT, "dist", "vercel");

// Archivos públicos autorizados
const ARCHIVOS = [
  "index.html",
  "nosotros.html",
  "marcas.html",
  "routemarket.html",
  "drinkball.html",
  "pinkmoon.html",
  "equipo.html",
  "contacto.html",
  "privacidad.html",
  "cookies.html",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml"
];

// Directorios y extensiones autorizadas
const DIRECTORIOS = {
  css: [".css"],
  js: [".js"],
  img: [
    ".webp",
    ".png",
    ".jpg",
    ".jpeg",
    ".svg",
    ".gif",
    ".ico",
    ".avif"
  ],
  fonts: [".woff2", ".woff", ".ttf"],
  licenses: [".txt"]
};

let total = 0;

function copiarArchivo(origen, destino) {
  const info = fs.lstatSync(origen);

  if (!info.isFile() || info.isSymbolicLink()) {
    throw new Error(`Archivo no permitido: ${origen}`);
  }

  fs.mkdirSync(path.dirname(destino), {
    recursive: true
  });

  fs.copyFileSync(origen, destino);

  total++;
}

function copiarDirectorio(origen, destino, extensiones) {
  for (const entrada of fs.readdirSync(origen, {
    withFileTypes: true
  })) {
    if (entrada.name.startsWith(".")) continue;
    if (entrada.isSymbolicLink()) continue;

    const rutaOrigen = path.join(origen, entrada.name);
    const rutaDestino = path.join(destino, entrada.name);

    if (entrada.isDirectory()) {
      copiarDirectorio(
        rutaOrigen,
        rutaDestino,
        extensiones
      );
      continue;
    }

    const extension = path.extname(
      entrada.name
    ).toLowerCase();

    if (
      entrada.isFile() &&
      extensiones.includes(extension)
    ) {
      copiarArchivo(rutaOrigen, rutaDestino);
    }
  }
}

try {
  // Validar recursos antes de generar el despliegue
  for (const archivo of ARCHIVOS) {
    if (!fs.existsSync(path.join(ROOT, archivo))) {
      throw new Error(`Falta archivo: ${archivo}`);
    }
  }

  for (const directorio of Object.keys(DIRECTORIOS)) {
    if (!fs.existsSync(path.join(ROOT, directorio))) {
      throw new Error(`Falta directorio: ${directorio}`);
    }
  }

  // Limpiar únicamente la salida de Vercel
  fs.rmSync(OUTPUT, {
    recursive: true,
    force: true
  });

  fs.mkdirSync(OUTPUT, {
    recursive: true
  });

  for (const archivo of ARCHIVOS) {
    copiarArchivo(
      path.join(ROOT, archivo),
      path.join(OUTPUT, archivo)
    );
  }

  for (const [directorio, extensiones] of
    Object.entries(DIRECTORIOS)) {
    copiarDirectorio(
      path.join(ROOT, directorio),
      path.join(OUTPUT, directorio),
      extensiones
    );
  }

  console.log("\n================================");
  console.log(" COMERCIAL AMERIKA - VERCEL");
  console.log("================================");
  console.log(`Archivos publicos: ${total}`);
  console.log(`Directorio: ${OUTPUT}`);
  console.log("Generacion completada correctamente.");
  console.log("================================\n");

} catch (error) {
  console.error("ERROR:", error.message);
  process.exit(1);
}