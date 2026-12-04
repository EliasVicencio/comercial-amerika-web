
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const ROOT = path.resolve(__dirname, "..");
const APPLY = process.argv.includes("--apply");

const ICON_DIR = path.join(
    ROOT,
    "node_modules",
    "lucide-static",
    "icons"
);

const PAGINAS = [
    "index.html",
    "nosotros.html",
    "marcas.html",
    "routemarket.html",
    "drinkball.html",
    "pinkmoon.html",
    "equipo.html",
    "contacto.html",
    "privacidad.html",
    "cookies.html"
];

const ALIAS = {
    "bar-chart-3": "chart-no-axes-column",
    "heart-hands": "heart-handshake"
};

const cambios = [];
const errores = [];
const inventario = new Map();

let totalIconos = 0;
let totalCDN = 0;
let totalInicializadores = 0;

function obtenerSVG(nombre) {

    const candidatos = [
        nombre,
        ALIAS[nombre]
    ].filter(Boolean);

    for (const candidato of candidatos) {

        const archivo = path.join(
            ICON_DIR,
            `${candidato}.svg`
        );

        if (fs.existsSync(archivo)) {

            const svg = fs.readFileSync(
                archivo,
                "utf8"
            );

            const coincidencia = svg.match(
                /<svg\b[^>]*>([\s\S]*?)<\/svg>/
            );

            if (!coincidencia) {
                throw new Error(
                    `SVG invalido: ${nombre}`
                );
            }

            return coincidencia[1].trim();
        }
    }

    throw new Error(
        `Icono no encontrado: ${nombre}`
    );
}

function procesarHTML(nombreArchivo) {

    const archivo = path.join(
        ROOT,
        nombreArchivo
    );

    const original = fs.readFileSync(
        archivo,
        "utf8"
    );

    let cantidadIconos = 0;
    let cantidadCDN = 0;
    let cantidadInicializadores = 0;

    // Identificar el grosor configurado originalmente.
    const grosorEncontrado = original.match(
        /["']stroke-width["']\s*:\s*["']?([\d.]+)/
    );

    const grosor = grosorEncontrado
        ? grosorEncontrado[1]
        : "2";

    // Convertir etiquetas de iconos a SVG estaticos.
    let resultado = original.replace(
        /<i\b([^>]*\bdata-lucide\s*=\s*["']([^"']+)["'][^>]*)>\s*<\/i>/gi,
        (completo, atributos, nombre) => {

            const contenido = obtenerSVG(nombre);

            let extras = atributos.replace(
                /\bdata-lucide\s*=\s*["'][^"']+["']/gi,
                ""
            ).trim();

            const clase = extras.match(
                /\bclass\s*=\s*["']([^"']*)["']/
            );

            const clases = [
                "lucide",
                `lucide-${nombre}`,
                clase ? clase[1] : ""
            ].filter(Boolean).join(" ");

            extras = extras.replace(
                /\bclass\s*=\s*["'][^"']*["']/gi,
                ""
            ).trim();

            cantidadIconos++;

            inventario.set(
                nombre,
                (inventario.get(nombre) || 0) + 1
            );

            return [
                '<svg xmlns="http://www.w3.org/2000/svg"',
                'width="24" height="24"',
                'viewBox="0 0 24 24"',
                'fill="none"',
                'stroke="currentColor"',
                `stroke-width="${grosor}"`,
                'stroke-linecap="round"',
                'stroke-linejoin="round"',
                `class="${clases}"`,
                'focusable="false"',
                extras,
                `>${contenido}</svg>`
            ].filter(Boolean).join(" ");
        }
    );

    // Eliminar exclusivamente la biblioteca externa.
    resultado = resultado.replace(
        /<script\b[^>]*\bsrc\s*=\s*["']https:\/\/unpkg\.com\/lucide@0\.468\.0\/dist\/umd\/lucide\.min\.js["'][^>]*>\s*<\/script>/gi,
        () => {
            cantidadCDN++;
            return "";
        }
    );

    // Eliminar scripts dedicados a inicializar Lucide.
    resultado = resultado.replace(
        /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
        (completo, atributos, contenido) => {

            if (!/lucide\.createIcons\s*\(/.test(contenido)) {
                return completo;
            }

            // No eliminar scripts que puedan contener
            // otras funcionalidades del sitio.
            const esInicializador =
                /^\s*(?:\/\/[^\n]*\n\s*)*(?:\(function\s*\(|function\s+renderLucideIcons|if\s*\(\s*window\.lucide|document\.addEventListener)/.test(
                    contenido
                );

            if (!esInicializador) {
                throw new Error(
                    "Inicializador no reconocido. Revisar manualmente."
                );
            }

            // Exigir revision manual si hay otras
            // funciones comerciales o de navegacion.
            if (
                /contactForm|URLSearchParams|localStorage|setLanguage|initMobileMenu|addEventListener\s*\(\s*["'](?:click|submit|change)["']/.test(
                    contenido
                )
            ) {
                throw new Error(
                    "Script mixto detectado. No se eliminara."
                );
            }

            if (!APPLY) {
                console.log(`\nREVISAR | ${nombreArchivo}`);
                console.log(completo);
            }

            cantidadInicializadores++;
            return "";
        }
    );

    // Eliminar comentarios exclusivos de la biblioteca.
    resultado = resultado.replace(
        /<!--\s*Biblioteca Lucide[^]*?-->/gi,
        ""
    );

    assert.equal(
        cantidadCDN,
        1,
        "Cantidad inesperada de bibliotecas CDN"
    );

    assert.equal(
        cantidadInicializadores,
        1,
        "Cantidad inesperada de inicializadores"
    );

    assert.ok(
        !/data-lucide\s*=/.test(resultado),
        "Quedaron iconos sin convertir"
    );

    assert.ok(
        !/lucide\.createIcons\s*\(/.test(resultado),
        "Quedaron inicializadores"
    );

    totalIconos += cantidadIconos;
    totalCDN += cantidadCDN;
    totalInicializadores += cantidadInicializadores;

    cambios.push({
        archivo,
        nombre: nombreArchivo,
        original,
        resultado
    });

    console.log(
        `OK | ${nombreArchivo} | ` +
        `SVG: ${cantidadIconos} | ` +
        `CDN: ${cantidadCDN} | ` +
        `Inicializadores: ${cantidadInicializadores}`
    );
}

console.log("=".repeat(80));
console.log("OPTIMIZACION LUCIDE - COMERCIAL AMERIKA");
console.log("=".repeat(80));

console.log(
    `Modo: ${APPLY ? "APLICACION" : "SIMULACION"}`
);

if (!fs.existsSync(ICON_DIR)) {
    console.error(
        "ERROR: Instalar lucide-static@0.468.0"
    );
    process.exit(1);
}

for (const pagina of PAGINAS) {

    try {
        procesarHTML(pagina);
    } catch (error) {
        errores.push({
            archivo: pagina,
            error: error.message
        });
    }
}

// Eliminar la llamada redundante de main.js.
try {

    const archivo = path.join(
        ROOT,
        "js",
        "main.js"
    );

    const original = fs.readFileSync(
        archivo,
        "utf8"
    );

    const patron =
        /^[ \t]*if\s*\(window\.lucide\s*&&\s*typeof window\.lucide\.createIcons\s*===\s*['"]function['"]\)\s*window\.lucide\.createIcons\(\);\r?\n?/gm;

    const coincidencias = original.match(patron) || [];

    assert.equal(
        coincidencias.length,
        1,
        "Cantidad inesperada de llamadas en main.js"
    );

    const resultado = original.replace(patron, "");

    cambios.push({
        archivo,
        nombre: "js/main.js",
        original,
        resultado
    });

    console.log(
        "OK | js/main.js | Inicializacion redundante eliminada"
    );

} catch (error) {

    errores.push({
        archivo: "js/main.js",
        error: error.message
    });
}

console.log("\nINVENTARIO");

console.table(
    [...inventario.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([icono, cantidad]) => ({
            icono,
            cantidad
        }))
);

console.log("\nRESUMEN");
console.log(`Archivos preparados: ${cambios.length}`);
console.log(`Iconos convertidos: ${totalIconos}`);
console.log(`Iconos unicos: ${inventario.size}`);
console.log(`Bibliotecas CDN eliminadas: ${totalCDN}`);
console.log(`Inicializadores HTML eliminados: ${totalInicializadores}`);

if (
    totalIconos !== 46 ||
    inventario.size !== 16 ||
    totalCDN !== 10 ||
    totalInicializadores !== 10 ||
    cambios.length !== 11
) {
    errores.push({
        archivo: "Validacion global",
        error: "Los resultados no coinciden con el inventario esperado"
    });
}

console.log(`Errores: ${errores.length}`);

if (errores.length) {

    console.table(errores);

    console.error(
        "OPERACION CANCELADA. Ningun archivo fue modificado."
    );

    process.exit(1);
}

if (!APPLY) {

    console.log("\nSIMULACION COMPLETADA");
    console.log("Ningun archivo del sitio fue modificado.");

    process.exit(0);
}

// Crear respaldo antes de aplicar los cambios.
const fecha = new Date()
    .toISOString()
    .replace(/[:.]/g, "-");

const respaldo = path.join(
    ROOT,
    "backups",
    "lucide",
    fecha
);

for (const cambio of cambios) {

    const destino = path.join(
        respaldo,
        cambio.nombre
    );

    fs.mkdirSync(
        path.dirname(destino),
        { recursive: true }
    );

    fs.copyFileSync(
        cambio.archivo,
        destino
    );

    assert.equal(
        fs.readFileSync(destino, "utf8"),
        cambio.original
    );
}

// Aplicar con restauracion en caso de error.
try {

    for (const cambio of cambios) {

        fs.writeFileSync(
            cambio.archivo,
            cambio.resultado,
            "utf8"
        );
    }

} catch (error) {

    for (const cambio of cambios) {

        fs.copyFileSync(
            path.join(respaldo, cambio.nombre),
            cambio.archivo
        );
    }

    throw error;
}

console.log("\nOPTIMIZACION APLICADA");
console.log(`Respaldo: ${respaldo}`);
console.log(`Archivos modificados: ${cambios.length}`);
