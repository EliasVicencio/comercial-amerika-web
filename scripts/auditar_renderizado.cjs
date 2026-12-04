
const fs = require("node:fs");
const path = require("node:path");
const acorn = require("acorn");

const ROOT = path.resolve(__dirname, "..");

const informe = [];

function escribir(texto = "") {
    informe.push(texto);
}

function seccion(titulo) {
    escribir("\n" + "=".repeat(80));
    escribir(titulo);
    escribir("=".repeat(80));
}

function archivosDe(carpeta, extension) {
    return fs.readdirSync(carpeta, {
        withFileTypes: true
    }).flatMap(entrada => {

        const ruta = path.join(carpeta, entrada.name);

        if (entrada.isDirectory()) {
            return archivosDe(ruta, extension);
        }

        return ruta.endsWith(extension) ? [ruta] : [];
    });
}

const main = fs.readFileSync(
    path.join(ROOT, "js/main.js"),
    "utf8"
);

const ast = acorn.parse(main, {
    ecmaVersion: "latest",
    locations: true
});

const funciones = new Set([
    "init",
    "initAlliesBand",
    "initMobileMenu",
    "initTeamModal",
    "initConsentModal",
    "initAgeGate",
    "initCookieBanner",
    "initScrollReveal",
    "initNavbarScroll",
    "initHeroRotator",
    "initNsStepper",
    "initDemoToast"
]);

seccion("FUNCIONES JAVASCRIPT");

function recorrer(nodo) {

    if (!nodo || typeof nodo !== "object") return;

    if (
        nodo.type === "FunctionDeclaration" &&
        funciones.has(nodo.id?.name)
    ) {
        escribir(
            `\nFUNCION: ${nodo.id.name} ` +
            `(linea ${nodo.loc.start.line})`
        );

        escribir(main.slice(nodo.start, nodo.end));
    }

    for (const valor of Object.values(nodo)) {
        if (Array.isArray(valor)) {
            valor.forEach(recorrer);
        } else if (valor && typeof valor === "object") {
            recorrer(valor);
        }
    }
}

recorrer(ast);

seccion("INVENTARIO DE ARCHIVOS CSS");

const archivosCSS = archivosDe(
    path.join(ROOT, "css"),
    ".css"
);

for (const archivo of archivosCSS) {

    const css = fs.readFileSync(archivo, "utf8");

    escribir(
        `${path.relative(ROOT, archivo)} | ` +
        `${(Buffer.byteLength(css) / 1024).toFixed(2)} KiB`
    );
}

seccion("PROPIEDADES CSS DE RENDERIZADO");

const patronCSS =
    /animation|transition|backdrop-filter|filter\s*:|box-shadow|will-change|position\s*:\s*(fixed|sticky)|scroll-behavior|content-visibility|contain\s*:|@keyframes|prefers-reduced-motion/i;

for (const archivo of archivosCSS) {

    escribir(`\nARCHIVO: ${path.relative(ROOT, archivo)}`);

    const lineas = fs.readFileSync(
        archivo,
        "utf8"
    ).split(/\r?\n/);

    lineas.forEach((linea, i) => {

        if (patronCSS.test(linea)) {

            const desde = Math.max(0, i - 2);
            const hasta = Math.min(lineas.length, i + 3);

            escribir(
                lineas.slice(desde, hasta)
                    .map((texto, j) =>
                        `${desde + j + 1}: ${texto}`
                    ).join("\n")
            );

            escribir("---");
        }
    });
}

seccion("CARGA DE JAVASCRIPT Y CSS EN HTML");

const paginas = fs.readdirSync(ROOT)
    .filter(nombre => nombre.endsWith(".html"));

for (const pagina of paginas) {

    escribir(`\nPAGINA: ${pagina}`);

    const html = fs.readFileSync(
        path.join(ROOT, pagina),
        "utf8"
    );

    const scripts = html.match(
        /<script\b[^>]*>[\s\S]*?<\/script>/gi
    ) || [];

    const links = html.match(
        /<link\b[^>]*>/gi
    ) || [];

    links.filter(link =>
        /stylesheet|preload/i.test(link)
    ).forEach(link => escribir(link));

    scripts.forEach(script => {

        if (/application\/ld\+json/i.test(script)) return;

        escribir(script);
    });
}

seccion("ESTILOS DE PAGINAS LEGALES");

for (const pagina of ["privacidad.html", "cookies.html"]) {

    escribir(`\nPAGINA: ${pagina}`);

    const html = fs.readFileSync(
        path.join(ROOT, pagina),
        "utf8"
    );

    const estilos = html.match(
        /<style\b[^>]*>[\s\S]*?<\/style>/gi
    ) || [];

    estilos.forEach(estilo => escribir(estilo));
}

const destino = path.join(
    ROOT,
    "scripts",
    "diagnostico_renderizado.txt"
);

fs.writeFileSync(
    destino,
    informe.join("\n"),
    "utf8"
);

console.log("=".repeat(80));
console.log("AUDITORIA DE RENDERIZADO - AMERIKA");
console.log("=".repeat(80));
console.log(`Paginas HTML: ${paginas.length}`);
console.log(`Archivos CSS: ${archivosCSS.length}`);
console.log(`Informe: ${destino}`);
console.log("AUDITORIA COMPLETADA");
console.log("Ningun HTML, CSS o JS fue modificado.");
