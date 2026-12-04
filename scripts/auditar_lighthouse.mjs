import desktopConfig from "lighthouse/core/config/desktop-config.js";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

import fs from "node:fs";
import path from "node:path";

import { fileURLToPath } from "node:url";

const ROOT = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    ".."
);

const BASE_URL = (
    process.argv[2] || "http://127.0.0.1:5500"
).replace(/\/+$/, "");

const TODAS_LAS_PAGINAS = [
    "index",
    "nosotros",
    "marcas",
    "routemarket",
    "drinkball",
    "pinkmoon",
    "equipo",
    "contacto",
    "privacidad",
    "cookies"
];

const PAGINAS = process.argv.length > 3
    ? [...new Set(process.argv.slice(3))]
    : TODAS_LAS_PAGINAS;

const invalidas = PAGINAS.filter(
    pagina => !TODAS_LAS_PAGINAS.includes(pagina)
);

if (invalidas.length > 0) {
    console.error(
        "Paginas no validas:",
        invalidas.join(", ")
    );

    process.exit(1);
}

const MODOS = ["mobile", "desktop"];
const TOTAL = PAGINAS.length * MODOS.length;

const FECHA = new Date()
    .toISOString()
    .replace(/[:.]/g, "-");

const DESTINO = path.join(
    ROOT,
    "informes_lighthouse",
    FECHA
);

fs.mkdirSync(DESTINO, {
    recursive: true
});

const resultados = [];
const errores = [];

function puntuacion(lhr, categoria) {

    const valor = lhr.categories[categoria]?.score;

    return typeof valor === "number"
        ? Math.round(valor * 100)
        : null;
}

function metrica(lhr, nombre) {

    const valor = lhr.audits[nombre]?.numericValue;

    return Number.isFinite(valor)
        ? valor
        : null;
}

function segundos(valor) {

    return valor === null
        ? null
        : Number((valor / 1000).toFixed(2));
}

function crearUrl(pagina) {

    const local = ["localhost", "127.0.0.1"]
        .includes(new URL(BASE_URL).hostname);

    if (pagina === "index") {
        return `${BASE_URL}/`;
    }

    return local
        ? `${BASE_URL}/${pagina}.html`
        : `${BASE_URL}/${pagina}`;
}

async function auditar(pagina, modo) {

    const url = crearUrl(pagina);

    let chrome;

    try {

        chrome = await chromeLauncher.launch({
            chromePath: process.env.CHROME_PATH ||
                "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe",
            chromeFlags: [
                "--headless",
                "--disable-extensions",
                "--no-first-run"
            ]
        });

        const opciones = {
            port: chrome.port,
            logLevel: "error",
            output: ["html", "json"],
            onlyCategories: [
                "performance",
                "accessibility",
                "best-practices",
                "seo"
            ]
        };

        const configuracion = modo === "desktop"
            ? desktopConfig
            : undefined;

        const resultado = await lighthouse(
            url,
            opciones,
            configuracion
        );

        if (!resultado?.lhr) {
            throw new Error("Informe no generado");
        }

        const lhr = resultado.lhr;

        if (lhr.runtimeError) {
            throw new Error(
                lhr.runtimeError.message
            );
        }

        const nombre = `${pagina}-${modo}`;

        fs.writeFileSync(
            path.join(DESTINO, `${nombre}.html`),
            resultado.report[0]
        );

        fs.writeFileSync(
            path.join(DESTINO, `${nombre}.json`),
            JSON.stringify(lhr, null, 2)
        );

        const cls = metrica(
            lhr,
            "cumulative-layout-shift"
        );

        return {
            pagina,
            modo,
            rendimiento: puntuacion(
                lhr, "performance"
            ),
            accesibilidad: puntuacion(
                lhr, "accessibility"
            ),
            buenas_practicas: puntuacion(
                lhr, "best-practices"
            ),
            seo: puntuacion(
                lhr, "seo"
            ),
            FCP_s: segundos(metrica(
                lhr, "first-contentful-paint"
            )),
            LCP_s: segundos(metrica(
                lhr, "largest-contentful-paint"
            )),
            CLS: cls === null
                ? null
                : Number(cls.toFixed(3)),
            TBT_ms: metrica(
                lhr, "total-blocking-time"
            ),
            SI_s: segundos(metrica(
                lhr, "speed-index"
            ))
        };

    } finally {

        if (chrome) {
            await chrome.kill();
        }
    }
}

console.log("=".repeat(80));
console.log("AUDITORIA LIGHTHOUSE - COMERCIAL AMERIKA");
console.log("=".repeat(80));

console.log(`URL base: ${BASE_URL}`);
console.log(`Paginas: ${PAGINAS.length}`);
console.log(`Auditorias: ${PAGINAS.length * MODOS.length}`);
console.log(`Informes: ${DESTINO}\n`);

let contador = 0;

for (const pagina of PAGINAS) {

    for (const modo of MODOS) {

        contador++;

        console.log(
            `[${contador}/${TOTAL}] Auditando ${pagina} - ${modo}...`
        );

        try {

            const resultado = await auditar(
                pagina,
                modo
            );

            resultados.push(resultado);

            console.log(
                `OK | Rendimiento: ${resultado.rendimiento}` +
                ` | Accesibilidad: ${resultado.accesibilidad}` +
                ` | SEO: ${resultado.seo}`
            );

        } catch (error) {

            errores.push({
                pagina,
                modo,
                error: error.message
            });

            console.error(
                `ERROR | ${error.message}`
            );
        }
    }
}

console.log("\nRESULTADOS CONSOLIDADOS");

console.table(resultados);

const campos = [
    "pagina",
    "modo",
    "rendimiento",
    "accesibilidad",
    "buenas_practicas",
    "seo",
    "FCP_s",
    "LCP_s",
    "CLS",
    "TBT_ms",
    "SI_s"
];

const csv = [
    campos.join(";"),
    ...resultados.map(resultado =>
        campos.map(campo =>
            resultado[campo] ?? ""
        ).join(";")
    )
].join("\n");

fs.writeFileSync(
    path.join(DESTINO, "resumen.csv"),
    "\uFEFF" + csv,
    "utf8"
);

fs.writeFileSync(
    path.join(DESTINO, "resumen.json"),
    JSON.stringify({
        fecha: FECHA,
        url: BASE_URL,
        resultados,
        errores
    }, null, 2)
);

console.log("\nPROMEDIOS POR DISPOSITIVO");

for (const modo of MODOS) {

    const grupo = resultados.filter(
        r => r.modo === modo
    );

    if (!grupo.length) continue;

    const promedio = campo => {

        const valores = grupo
            .map(r => r[campo])
            .filter(Number.isFinite);

        return valores.length
            ? Math.round(
                valores.reduce((a, b) => a + b, 0)
                / valores.length
            )
            : null;
    };

    console.table({
        dispositivo: modo,
        paginas: grupo.length,
        rendimiento: promedio("rendimiento"),
        accesibilidad: promedio("accesibilidad"),
        buenas_practicas: promedio("buenas_practicas"),
        seo: promedio("seo")
    });
}

console.log("\nRESUMEN FINAL");
console.log("-".repeat(60));

console.log(`Auditorias correctas: ${resultados.length}/${TOTAL}`);
console.log(`Errores: ${errores.length}`);
console.log(`Informes: ${DESTINO}`);

if (errores.length) {

    console.table(errores);
    process.exitCode = 1;

} else {

    console.log("AUDITORIA LIGHTHOUSE COMPLETADA");
}

console.log("Ningun HTML, CSS o JS del sitio fue modificado");
