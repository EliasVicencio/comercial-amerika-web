
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = "http://127.0.0.1:5500";

const PAGINAS = [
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

const IDIOMAS = ["es", "en", "pt"];

const resultados = [];
const errores = [];

const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: true
});

console.log("=".repeat(80));
console.log("AUDITORIA DOM - COMERCIAL AMERIKA");
console.log("=".repeat(80));

try {

    for (const nombre of PAGINAS) {

        const context = await browser.newContext({
            viewport: {
                width: 390,
                height: 844
            }
        });

        const page = await context.newPage();

        page.on("pageerror", error => {
            errores.push({
                pagina: nombre,
                error: error.message
            });
        });

        try {

            console.log(`Auditando ${nombre}...`);

            await page.goto(
                `${BASE_URL}/${nombre}.html`,
                {
                    waitUntil: "domcontentloaded",
                    timeout: 30000
                }
            );

            await page.waitForFunction(
                () => Boolean(window.AmerikaI18n)
            );

            for (const idioma of IDIOMAS) {

                const resultado = await page.evaluate(
                    async idioma => {

                        const api = window.AmerikaI18n;

                        const svgInicial =
                            document.querySelectorAll("svg").length;

                        api.setLanguage(idioma);

                        await document.fonts.ready;

                        const svgTraducido =
                            document.querySelectorAll("svg").length;

                        const observador = new MutationObserver(
                            () => {}
                        );

                        observador.observe(
                            document.documentElement,
                            {
                                subtree: true,
                                childList: true,
                                attributes: true,
                                characterData: true
                            }
                        );

                        const inicio = performance.now();

                        api.applyTranslations(idioma);

                        const tiempo =
                            performance.now() - inicio;

                        const cambios =
                            observador.takeRecords();

                        observador.disconnect();

                        const svgFinal =
                            document.querySelectorAll("svg").length;

                        const traducibles =
                            document.querySelectorAll(
                                "[data-i18n]"
                            ).length;

                        const botones =
                            [...document.querySelectorAll(
                                ".lang-btn"
                            )];

                        const botonesCorrectos =
                            botones.every(btn => {

                                const activo =
                                    btn.dataset.lang === idioma;

                                return (
                                    btn.classList.contains(
                                        "active"
                                    ) === activo &&
                                    btn.getAttribute(
                                        "aria-pressed"
                                    ) === String(activo)
                                );
                            });

                        return {
                            Idioma: idioma,
                            Tiempo_ms: Number(
                                tiempo.toFixed(2)
                            ),
                            Mutaciones: cambios.length,
                            HTML: cambios.filter(
                                c => c.type === "childList"
                            ).length,
                            Atributos: cambios.filter(
                                c => c.type === "attributes"
                            ).length,
                            Traducibles: traducibles,
                            SVG_Inicial: svgInicial,
                            SVG_Traducido: svgTraducido,
                            SVG_Final: svgFinal,
                            IdiomaCorrecto:
                                document.documentElement.lang === idioma &&
                                api.language === idioma,
                            BotonesCorrectos: botonesCorrectos
                        };

                    },
                    idioma
                );

                resultados.push({
                    Pagina: nombre,
                    ...resultado
                });

                if (
                    resultado.SVG_Inicial !== resultado.SVG_Traducido ||
                    resultado.SVG_Traducido !== resultado.SVG_Final ||
                    !resultado.IdiomaCorrecto ||
                    !resultado.BotonesCorrectos
                ) {
                    errores.push({
                        pagina: nombre,
                        idioma,
                        error: "Posible regresion funcional"
                    });
                }
            }

        } catch (error) {

            errores.push({
                pagina: nombre,
                error: error.message
            });

        } finally {

            await context.close();
        }
    }

} finally {

    await browser.close();
}

console.log("\nRESULTADOS");
console.table(resultados);

const totalMutaciones = resultados.reduce(
    (total, fila) => total + fila.Mutaciones,
    0
);

const tiempoPromedio = resultados.length
    ? resultados.reduce(
        (total, fila) => total + fila.Tiempo_ms,
        0
    ) / resultados.length
    : 0;

const resumen = {
    fecha: new Date().toISOString(),
    pruebas: resultados.length,
    esperadas: PAGINAS.length * IDIOMAS.length,
    mutaciones: totalMutaciones,
    tiempoPromedio_ms: Number(
        tiempoPromedio.toFixed(2)
    ),
    errores: errores.length
};

console.log("\nRESUMEN");
console.table([resumen]);

if (errores.length) {
    console.table(errores);
}

const carpeta = path.resolve(
    "informes_dom"
);

fs.mkdirSync(carpeta, {
    recursive: true
});

const fecha = new Date()
    .toISOString()
    .replace(/[:.]/g, "-");

const archivo = path.join(
    carpeta,
    `auditoria-${fecha}.json`
);

fs.writeFileSync(
    archivo,
    JSON.stringify({
        resumen,
        resultados,
        errores
    }, null, 2)
);

console.log(`\nInforme: ${archivo}`);
console.log("Ningun HTML, CSS o JS fue modificado.");

if (
    errores.length ||
    resultados.length !== resumen.esperadas
) {
    process.exitCode = 1;
}
