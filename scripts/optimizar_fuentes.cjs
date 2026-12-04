
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");

const ROOT = path.resolve(__dirname, "..");
const APPLY = process.argv.includes("--apply");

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

const RECURSOS = [
    "fonts/inter-latin-wght-normal.woff2",
    "fonts/inter-latin-ext-wght-normal.woff2",
    "fonts/inter-latin-wght-italic.woff2",
    "fonts/inter-latin-ext-wght-italic.woff2",
    "css/fonts.css",
    "licenses/inter-LICENSE.txt"
];

const cambios = [];
const errores = [];

let totalPreconnect = 0;
let totalGoogleFonts = 0;
let totalLocales = 0;

function atributo(etiqueta, nombre) {
    const patron = new RegExp(
        `\\b${nombre}\\s*=\\s*["']([^"']+)["']`,
        "i"
    );

    return etiqueta.match(patron)?.[1] || "";
}

function validarRecursos() {

    for (const recurso of RECURSOS) {

        const archivo = path.join(ROOT, recurso);

        assert.ok(
            fs.existsSync(archivo),
            `Recurso inexistente: ${recurso}`
        );

        const contenido = fs.readFileSync(archivo);

        assert.ok(
            contenido.length > 0,
            `Recurso vacio: ${recurso}`
        );

        if (recurso.endsWith(".woff2")) {

            assert.equal(
                contenido.subarray(0, 4).toString(),
                "wOF2",
                `Formato WOFF2 invalido: ${recurso}`
            );
        }

        console.log(
            `OK | ${recurso} | ${contenido.length} bytes`
        );
    }

    const css = fs.readFileSync(
        path.join(ROOT, "css/fonts.css"),
        "utf8"
    );

    const declaraciones = css.match(
        /@font-face\s*\{/g
    ) || [];

    assert.equal(
        declaraciones.length,
        4,
        "Se esperaban cuatro declaraciones @font-face"
    );

    const urls = [
        ...css.matchAll(
            /url\(\s*["']?([^"')]+)["']?\s*\)/g
        )
    ];

    assert.equal(
        urls.length,
        4,
        "Se esperaban cuatro referencias WOFF2"
    );

    const rutas = urls.map(coincidencia =>
        path.resolve(ROOT, "css", coincidencia[1])
    );

    const esperadas = RECURSOS
        .filter(recurso => recurso.endsWith(".woff2"))
        .map(recurso => path.resolve(ROOT, recurso));

    assert.deepEqual(
        rutas.sort(),
        esperadas.sort(),
        "Las referencias CSS no coinciden con las fuentes"
    );

    assert.ok(
        !/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(css),
        "fonts.css contiene referencias externas"
    );
}

function procesarPagina(nombre) {

    const archivo = path.join(ROOT, nombre);

    const original = fs.readFileSync(
        archivo,
        "utf8"
    );

    const salto = original.includes("\r\n")
        ? "\r\n"
        : "\n";

    const etiquetas = original.match(
        /<link\b[^>]*>/gi
    ) || [];

    assert.ok(
        !etiquetas.some(etiqueta =>
            /(?:^|\/)css\/fonts\.css(?:\?|$)/i.test(
                atributo(etiqueta, "href")
            )
        ),
        "fonts.css ya esta incorporado"
    );

    let preconnect = 0;
    let googleFonts = 0;
    let locales = 0;

    const eliminados = [];

    const resultado = original.replace(
        /<link\b[^>]*>/gi,
        etiqueta => {

            const rel = atributo(
                etiqueta,
                "rel"
            ).toLowerCase();

            const href = atributo(
                etiqueta,
                "href"
            );

            let url;

            try {
                url = new URL(href);
            } catch {
                return etiqueta;
            }

            if (
                rel === "preconnect" &&
                [
                    "fonts.googleapis.com",
                    "fonts.gstatic.com"
                ].includes(url.hostname)
            ) {
                preconnect++;
                eliminados.push(etiqueta);
                return "";
            }

            if (
                rel === "stylesheet" &&
                url.hostname === "fonts.googleapis.com"
            ) {

                googleFonts++;
                eliminados.push(etiqueta);

                // Reemplazar la primera hoja externa
                // por nuestra hoja local.
                if (locales === 0) {

                    locales++;

                    return (
                        '<link rel="stylesheet" ' +
                        'href="css/fonts.css">'
                    );
                }

                return "";
            }

            return etiqueta;
        }
    );

    assert.equal(
        preconnect,
        2,
        "Cantidad inesperada de preconnect"
    );

    assert.equal(
        googleFonts,
        nombre === "drinkball.html" ? 2 : 1,
        "Cantidad inesperada de hojas Google Fonts"
    );

    assert.equal(
        locales,
        1,
        "Debe existir una hoja fonts.css"
    );

    assert.ok(
        !/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(
            resultado
        ),
        "Quedaron referencias a Google Fonts"
    );

    // Comprobar que los cambios se limitan a los
    // enlaces tipograficos identificados.
    let esperado = original;

    for (const etiqueta of eliminados) {

        esperado = esperado.replace(
            etiqueta,
            ""
        );
    }

    const sinFuenteLocal = resultado.replace(
        '<link rel="stylesheet" href="css/fonts.css">',
        ""
    );

    assert.equal(
        sinFuenteLocal,
        esperado,
        "Se detectaron modificaciones adicionales"
    );

    cambios.push({
        nombre,
        archivo,
        original,
        resultado
    });

    totalPreconnect += preconnect;
    totalGoogleFonts += googleFonts;
    totalLocales += locales;

    console.log(
        `OK | ${nombre} | ` +
        `Preconnect: ${preconnect} | ` +
        `Google Fonts: ${googleFonts} | ` +
        `Local: ${locales}`
    );

    if (!APPLY) {

        console.log(
            eliminados.join(salto)
        );

        console.log(
            'NUEVO: <link rel="stylesheet" href="css/fonts.css">'
        );

        console.log("");
    }
}

console.log("=".repeat(80));
console.log("OPTIMIZACION DE FUENTES - COMERCIAL AMERIKA");
console.log("=".repeat(80));

console.log(
    `Modo: ${APPLY ? "APLICACION" : "SIMULACION"}`
);

console.log("\nVALIDACION DE RECURSOS");

try {

    validarRecursos();

} catch (error) {

    console.error(error.message);
    process.exit(1);
}

console.log("\nPROCESAMIENTO HTML");

for (const pagina of PAGINAS) {

    try {

        procesarPagina(pagina);

    } catch (error) {

        errores.push({
            archivo: pagina,
            error: error.message
        });
    }
}

if (
    cambios.length !== 10 ||
    totalPreconnect !== 20 ||
    totalGoogleFonts !== 11 ||
    totalLocales !== 10
) {

    errores.push({
        archivo: "Validacion global",
        error: "Los resultados no coinciden con el inventario"
    });
}

console.log("\nRESUMEN");
console.log(`Paginas preparadas: ${cambios.length}`);
console.log(`Preconnect eliminados: ${totalPreconnect}`);
console.log(`Hojas externas eliminadas: ${totalGoogleFonts}`);
console.log(`Hojas locales incorporadas: ${totalLocales}`);
console.log(`Errores: ${errores.length}`);

if (errores.length > 0) {

    console.table(errores);

    console.error(
        "OPERACION CANCELADA. Ningun HTML fue modificado."
    );

    process.exit(1);
}

if (!APPLY) {

    console.log("\nSIMULACION COMPLETADA");
    console.log("Ningun HTML fue modificado.");

    process.exit(0);
}

// Crear respaldo antes de modificar archivos.
const fecha = new Date()
    .toISOString()
    .replace(/[:.]/g, "-");

const respaldo = path.join(
    ROOT,
    "backups",
    "fuentes",
    fecha
);

fs.mkdirSync(
    respaldo,
    { recursive: true }
);

for (const cambio of cambios) {

    const destino = path.join(
        respaldo,
        cambio.nombre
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

// Aplicar cambios y restaurar si ocurre un error.
try {

    for (const cambio of cambios) {

        fs.writeFileSync(
            cambio.archivo,
            cambio.resultado,
            "utf8"
        );

        assert.equal(
            fs.readFileSync(cambio.archivo, "utf8"),
            cambio.resultado
        );
    }

} catch (error) {

    for (const cambio of cambios) {

        fs.copyFileSync(
            path.join(respaldo, cambio.nombre),
            cambio.archivo
        );
    }

    console.error(
        "Error de aplicacion. Respaldo restaurado."
    );

    throw error;
}

console.log("\nOPTIMIZACION APLICADA");
console.log(`Respaldo: ${respaldo}`);
console.log(`Paginas modificadas: ${cambios.length}`);
