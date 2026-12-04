
import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";

const BASE = (
    process.argv[2] || "http://127.0.0.1:5500"
).replace(/\/$/, "");

const browser = await chromium.launch({
    headless: true
});

const resultados = [];

async function abrir(page, archivo) {
    await page.goto(`${BASE}/${archivo}`, {
        waitUntil: "load",
        timeout: 20000
    });
}

async function esperar(condicion) {
    for (let i = 0; i < 30; i++) {
        if (await condicion()) return;
        await new Promise(r => setTimeout(r, 200));
    }

    throw new Error("No se cumplio la condicion esperada");
}

async function prueba(nombre, ejecutar) {

    const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true
    });

    const page = await context.newPage();

    page.setDefaultTimeout(8000);

    const erroresJS = [];

    page.on("pageerror", error => {
        erroresJS.push(error.message);
    });

    // Impedir envios reales y conexiones externas.
    await context.route("**/*", async route => {
        const request = route.request();
        const url = new URL(request.url());

        if (
            !["GET", "HEAD"].includes(request.method()) ||
            url.origin !== new URL(BASE).origin
        ) {
            await route.abort();
        } else {
            await route.continue();
        }
    });

    console.log(`Procesando: ${nombre}`);

    try {
        await ejecutar(page);

        assert.equal(
            erroresJS.length,
            0,
            erroresJS.join("; ")
        );

        resultados.push({
            prueba: nombre,
            estado: "OK",
            detalle: ""
        });

        console.log(`OK | ${nombre}`);

    } catch (error) {

        resultados.push({
            prueba: nombre,
            estado: "REVISAR",
            detalle: error.message
        });

        console.log(`REVISAR | ${nombre}`);
        console.log(error.message);

    } finally {
        await context.close();
    }
}

async function rechazarCookies(page) {
    const boton = page.locator("#cbReject");

    if (await boton.isVisible()) {
        await boton.click();
        await esperar(async () =>
            !(await page.locator("#cbCard").isVisible())
        );
    }
}

try {

    // 1. Menu movil

    await prueba("Menu movil: apertura y cierre", async page => {

        await abrir(page, "index.html");
        await rechazarCookies(page);

        const toggle = page.locator(".mobile-toggle");

        await toggle.click();

        await esperar(async () =>
            await toggle.getAttribute("aria-expanded") === "true"
        );

        await toggle.click();

        await esperar(async () =>
            await toggle.getAttribute("aria-expanded") === "false"
        );
    });

    // 2. Navegacion movil

    await prueba("Menu movil: navegacion", async page => {

        await abrir(page, "index.html");
        await rechazarCookies(page);

        await page.locator(".mobile-toggle").click();

        const enlace = page.locator(
            '.nav-drawer a[href*="nosotros"]'
        ).first();

        await enlace.click();

        await page.waitForURL(/nosotros/);

        assert.ok(page.url().includes("nosotros"));
    });

    // 3. Persistencia de idiomas

    for (const idioma of ["es", "en", "pt"]) {

        await prueba(
            `Idioma ${idioma}: persistencia`,
            async page => {

                await abrir(page, "index.html");

                await page.evaluate(lang => {
                    window.AmerikaI18n.setLanguage(lang);
                }, idioma);

                await page.reload({
                    waitUntil: "load"
                });

                let actual = await page.locator("html")
                    .getAttribute("lang");

                assert.equal(actual.split("-")[0], idioma);

                await abrir(page, "nosotros.html");

                actual = await page.locator("html")
                    .getAttribute("lang");

                assert.equal(actual.split("-")[0], idioma);

                const guardado = await page.evaluate(() =>
                    localStorage.getItem("amerika-lang")
                );

                assert.equal(guardado, idioma);
            }
        );
    }

    // 4. Cookies

    for (const opcion of ["Accept", "Reject"]) {

        await prueba(
            `Cookies: ${opcion} y persistencia`,
            async page => {

                await abrir(page, "index.html");

                const banner = page.locator("#cbCard");

                await banner.waitFor({
                    state: "visible"
                });

                await page.locator(`#cb${opcion}`).click();

                await esperar(async () =>
                    !(await banner.isVisible())
                );

                await page.reload({
                    waitUntil: "load"
                });

                await page.waitForTimeout(1000);

                assert.equal(
                    await banner.isVisible(),
                    false,
                    "El banner reaparecio despues de recargar"
                );

                await abrir(page, "nosotros.html");

                await page.waitForTimeout(1000);

                assert.equal(
                    await page.locator("#cbCard").isVisible(),
                    false
                );
            }
        );
    }

    // 5. Control de edad

    for (const marca of ["drinkball", "pinkmoon"]) {

        await prueba(
            `${marca}: rechazo, reintento y aceptacion de edad`,
            async page => {

                await abrir(page, `${marca}.html`);

                const modal = page.locator("#ageModal");

                await modal.waitFor({
                    state: "visible"
                });

                await page.locator("#btnAgeNo").click();

                if (marca === "drinkball") {

                    await esperar(async () =>
                        await page.locator(
                            "#ageRestrictedView"
                        ).isVisible()
                    );

                    await page.locator("#btnAgeRetry").click();

                    await esperar(async () =>
                        await page.locator(
                            "#ageConfirmView"
                        ).isVisible()
                    );

                } else {

                    await page.waitForURL(/\/index\.html(?:[?#].*)?$/);

                    await abrir(page, `${marca}.html`);

                    await modal.waitFor({
                        state: "visible"
                    });
                }

                await page.locator("#btnAgeYes").click();

                await esperar(async () =>
                    !(await modal.isVisible())
                );

                await page.reload({
                    waitUntil: "load"
                });

                assert.equal(
                    await modal.isVisible(),
                    false,
                    "El control de edad reaparecio"
                );
            }
        );
    }

    // 6. Formulario de contacto

    await prueba(
        "Formulario: validacion de campos obligatorios",
        async page => {

            await abrir(page, "contacto.html");
            await rechazarCookies(page);

            const datos = await page.evaluate(() => {

                const form = document.getElementById(
                    "contactForm"
                );

                return {
                    valido: form.checkValidity(),

                    invalidos: [
                        ...form.querySelectorAll(
                            "[required]:invalid"
                        )
                    ].map(el => el.name || el.id),

                    metodo: form.method,

                    destino: form.getAttribute("action")
                };
            });

            assert.equal(datos.valido, false);
            assert.ok(datos.invalidos.length > 0);
            assert.equal(datos.metodo, "post");
            assert.ok(datos.destino.includes("enviar.php"));
        }
    );

    // 7. CTA comerciales

    for (const marca of ["drinkball", "pinkmoon"]) {

        await prueba(
            `${marca}: CTA y preseleccion comercial`,
            async page => {

                await abrir(page, `${marca}.html`);

                await page.locator("#btnAgeYes").click();

                await esperar(async () =>
                    !(await page.locator("#ageModal").isVisible())
                );

                await rechazarCookies(page);

                const enlace = page.locator(
                    `a[href*="marca=${marca}"][href*="#perfil"]`
                ).first();

                await enlace.click();

                await page.waitForURL(/contacto/);

                const url = new URL(page.url());

                assert.equal(
                    url.searchParams.get("marca"),
                    marca
                );

                assert.equal(url.hash, "#perfil");

                const perfil = await page.locator(
                    "#perfil"
                ).inputValue();

                assert.equal(
                    perfil,
                    "Cliente: supermercado, almacén, HORECA"
                );

                const mensaje = await page.locator(
                    'textarea[name="mensaje"], #mensaje'
                ).first().inputValue();

                assert.ok(
                    mensaje.toLowerCase().includes(marca) ||
                    mensaje.toLowerCase().includes("pink moon"),
                    "Mensaje comercial no preseleccionado"
                );
            }
        );
    }

} finally {
    await browser.close();
}

const correctas = resultados.filter(
    r => r.estado === "OK"
).length;

const informe = {
    fecha: new Date().toISOString(),
    url: BASE,
    pruebas: resultados.length,
    correctas,
    incidencias: resultados.length - correctas,
    resultados
};

fs.mkdirSync("informes_funcionales", {
    recursive: true
});

fs.writeFileSync(
    "informes_funcionales/interacciones.json",
    JSON.stringify(informe, null, 2),
    "utf8"
);

console.log("\nRESUMEN DE INTERACCIONES");

console.table(resultados.map(r => ({
    prueba: r.prueba,
    estado: r.estado
})));

console.log(`Pruebas: ${informe.pruebas}`);
console.log(`Correctas: ${informe.correctas}`);
console.log(`Incidencias: ${informe.incidencias}`);
console.log("Informe: informes_funcionales/interacciones.json");
console.log("Ningun archivo del sitio fue modificado.");

if (informe.incidencias > 0) {
    process.exitCode = 1;
}
