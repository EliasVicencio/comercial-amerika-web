
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const BASE = process.argv[2] || "http://127.0.0.1:5500";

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

const MODOS = [
    {
        nombre: "desktop",
        viewport: { width: 1440, height: 900 }
    },
    {
        nombre: "mobile",
        viewport: { width: 390, height: 844 }
    }
];

const resultados = [];
const incidencias = [];
const enlaces = new Set();

const browser = await chromium.launch({
    headless: true
});

function registrar(pagina, modo, tipo, detalle) {
    incidencias.push({
        pagina,
        modo,
        tipo,
        detalle
    });
}

try {
    for (const modo of MODOS) {
        for (const nombre of PAGINAS) {
            console.log(
                `Procesando: ${nombre}-${modo.nombre}...`
            );

            const context = await browser.newContext({
                viewport: modo.viewport,
                isMobile: modo.nombre === "mobile",
                hasTouch: modo.nombre === "mobile"
            });

            const page = await context.newPage();

            await page.route("**/*", async route => {
                const metodo = route.request().method();

                if (!["GET", "HEAD"].includes(metodo)) {
                    await route.abort();
                } else {
                    await route.continue();
                }
            });

            const inicio = incidencias.length;

            page.on("pageerror", error => {
                registrar(
                    nombre, modo.nombre,
                    "JAVASCRIPT", error.message
                );
            });

            page.on("response", response => {
                if (response.status() >= 400) {
                    registrar(
                        nombre, modo.nombre,
                        "HTTP",
                        `${response.status()} ${response.url()}`
                    );
                }
            });

            page.on("requestfailed", request => {
                const fallo = request.failure()?.errorText;

                if (fallo !== "net::ERR_ABORTED") {
                    registrar(
                        nombre, modo.nombre,
                        "RECURSO",
                        `${fallo} ${request.url()}`
                    );
                }
            });

            try {
                const url = `${BASE}/${nombre}.html`;

                const response = await page.goto(url, {
                    waitUntil: "load",
                    timeout: 30000
                });

                if (!response || !response.ok()) {
                    throw new Error("La pagina no cargo correctamente");
                }

                await page.waitForTimeout(500);

                const datos = await page.evaluate(async () => {

                    const imagenes = [...document.images];

                    const rotas = await Promise.all(
                        imagenes.map(async img => {
                            try {
                                img.loading = "eager";

                                await Promise.race([
                                    img.decode(),
                                    new Promise((_, reject) =>
                                        setTimeout(
                                            () => reject(new Error("Timeout")),
                                            8000
                                        )
                                    )
                                ]);

                                return img.naturalWidth > 0
                                    ? null
                                    : img.currentSrc || img.src;

                            } catch {
                                return img.currentSrc || img.src;
                            }
                        })
                    );

                    return {
                        titulo: document.title,
                        h1: document.querySelectorAll("h1").length,

                        anchoPantalla:
                            document.documentElement.clientWidth,

                        anchoDocumento:
                            document.documentElement.scrollWidth,

                        imagenesRotas: rotas.filter(Boolean),

                        enlaces: [...document.querySelectorAll("a[href]")]
                            .map(a => ({
                                href: a.getAttribute("href"),
                                url: a.href
                            })),

                        whatsapp:
                            document.querySelectorAll(
                                'a[href*="wa.me"], a[href*="api.whatsapp.com"]'
                            ).length
                    };
                });

                if (!datos.titulo.trim()) {
                    registrar(
                        nombre, modo.nombre,
                        "TITULO", "Titulo vacio"
                    );
                }

                if (datos.h1 !== 1) {
                    registrar(
                        nombre, modo.nombre,
                        "H1", `Cantidad: ${datos.h1}`
                    );
                }

                const overflow =
                    datos.anchoDocumento - datos.anchoPantalla;

                if (overflow > 2) {
                    registrar(
                        nombre, modo.nombre,
                        "OVERFLOW", `${overflow}px`
                    );
                }

                for (const imagen of datos.imagenesRotas) {
                    registrar(
                        nombre, modo.nombre,
                        "IMAGEN", imagen
                    );
                }

                for (const enlace of datos.enlaces) {

                    if (!enlace.href?.trim()) {
                        registrar(
                            nombre, modo.nombre,
                            "ENLACE", "Href vacio"
                        );
                        continue;
                    }

                    if (enlace.href === "#") {
                        continue;
                    }

                    try {
                        const destino = new URL(enlace.url);

                        if (
                            destino.origin === new URL(BASE).origin
                            && ["http:", "https:"].includes(destino.protocol)
                        ) {
                            enlaces.add(destino.href);
                        }
                    } catch {
                        // Protocolos especiales o enlaces no HTTP.
                    }
                }

                // Comprobar traducciones mediante la API existente.

                for (const idioma of ["es", "en", "pt"]) {

                    const traduccion = await page.evaluate(lang => {

                        const api = window.AmerikaI18n;

                        if (!api || typeof api.setLanguage !== "function") {
                            return { disponible: false };
                        }

                        api.setLanguage(lang);

                        return {
                            disponible: true,
                            idioma: document.documentElement.lang
                        };

                    }, idioma);

                    if (!traduccion.disponible) {
                        registrar(
                            nombre, modo.nombre,
                            "IDIOMA", "API no disponible"
                        );
                        break;
                    }

                    if (
                        traduccion.idioma.split("-")[0] !== idioma
                    ) {
                        registrar(
                            nombre, modo.nombre,
                            "IDIOMA",
                            `Esperado ${idioma}, recibido ${traduccion.idioma}`
                        );
                    }
                }

                // Verificar presencia de controles esenciales.

                if (nombre === "contacto") {

                    const formulario = await page.evaluate(() => {

                        const form = document.querySelector("#contactForm");

                        return {
                            existe: Boolean(form),
                            metodo: form?.method,
                            accion: form?.getAttribute("action"),
                            obligatorios:
                                form?.querySelectorAll("[required]").length || 0
                        };
                    });

                    if (!formulario.existe) {
                        registrar(
                            nombre, modo.nombre,
                            "FORMULARIO", "Formulario no encontrado"
                        );
                    } else {
                        if (formulario.metodo !== "post") {
                            registrar(
                                nombre, modo.nombre,
                                "FORMULARIO", "Metodo incorrecto"
                            );
                        }

                        if (!formulario.accion?.includes("enviar.php")) {
                            registrar(
                                nombre, modo.nombre,
                                "FORMULARIO", "Destino incorrecto"
                            );
                        }

                        if (!formulario.obligatorios) {
                            registrar(
                                nombre, modo.nombre,
                                "FORMULARIO", "Sin campos obligatorios"
                            );
                        }
                    }
                }

                if (["drinkball", "pinkmoon"].includes(nombre)) {

                    const controles = await page.evaluate(marca => ({
                        modal: Boolean(
                            document.querySelector("#ageModal")
                        ),
                        aceptar: Boolean(
                            document.querySelector("#btnAgeYes")
                        ),
                        cta: [...document.querySelectorAll("a[href]")]
                            .some(a => {
                                const url = new URL(a.href);
                                return url.searchParams.get("marca") === marca
                                    && url.hash === "#perfil";
                            })
                    }), nombre);

                    if (!controles.modal || !controles.aceptar) {
                        registrar(
                            nombre, modo.nombre,
                            "CONTROL_EDAD", "Control incompleto"
                        );
                    }

                    if (!controles.cta) {
                        registrar(
                            nombre, modo.nombre,
                            "CTA", "Enlace comercial no encontrado"
                        );
                    }
                }

                if (!(await page.locator("#cbCard").count())) {
                    registrar(
                        nombre, modo.nombre,
                        "COOKIES", "Banner no encontrado"
                    );
                }

                if (!datos.whatsapp) {
                    registrar(
                        nombre, modo.nombre,
                        "WHATSAPP", "Enlace no encontrado"
                    );
                }

            } catch (error) {
                registrar(
                    nombre, modo.nombre,
                    "AUDITORIA", error.message
                );
            }

            const cantidad = incidencias.length - inicio;

            resultados.push({
                pagina: nombre,
                modo: modo.nombre,
                incidencias: cantidad,
                estado: cantidad === 0 ? "OK" : "REVISAR"
            });

            console.log(
                `${cantidad === 0 ? "OK" : "REVISAR"} | ` +
                `${nombre}-${modo.nombre} | ` +
                `Incidencias: ${cantidad}`
            );

            await context.close();
        }
    }

    console.log("\nCOMPROBANDO ENLACES INTERNOS");

    const context = await browser.newContext();
    const comprobados = new Set();

    for (const enlace of enlaces) {

        const url = new URL(enlace);
        url.hash = "";

        if (comprobados.has(url.href)) continue;
        comprobados.add(url.href);

        try {
            const response = await context.request.get(url.href, {
                timeout: 15000
            });

            if (!response.ok()) {
                registrar(
                    "general", "enlaces",
                    "ENLACE_ROTO",
                    `${response.status()} ${url.href}`
                );
            }

        } catch (error) {
            registrar(
                "general", "enlaces",
                "ENLACE_ROTO",
                `${url.href}: ${error.message}`
            );
        }
    }

    await context.close();

    const carpeta = path.resolve("informes_funcionales");

    fs.mkdirSync(carpeta, { recursive: true });

    const informe = {
        fecha: new Date().toISOString(),
        url: BASE,
        pruebas: resultados.length,
        correctas: resultados.filter(r => r.estado === "OK").length,
        enlacesComprobados: comprobados.size,
        resultados,
        incidencias
    };

    const destino = path.join(carpeta, "informe.json");

    fs.writeFileSync(
        destino,
        JSON.stringify(informe, null, 2),
        "utf8"
    );

    console.log("\nRESUMEN FINAL");
    console.table(resultados);

    console.log(`Pruebas: ${informe.pruebas}`);
    console.log(`Correctas: ${informe.correctas}`);
    console.log(`Enlaces comprobados: ${comprobados.size}`);
    console.log(`Incidencias: ${incidencias.length}`);
    console.log(`Informe: ${destino}`);
    console.log("Ningun archivo del sitio fue modificado.");

} finally {
    await browser.close();
}
