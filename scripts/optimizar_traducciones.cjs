
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const acorn = require("acorn");

const ROOT = path.resolve(__dirname, "..");
const ARCHIVO = path.join(ROOT, "js", "main.js");
const APPLY = process.argv.includes("--apply");

const original = fs.readFileSync(ARCHIVO, "utf8");

let resultado = original;
let cambios = 0;

function reemplazar(nombre, anterior, nuevo) {
    const cantidad = resultado.split(anterior).length - 1;

    assert.equal(
        cantidad,
        1,
        `${nombre}: se esperaba una coincidencia, hay ${cantidad}`
    );

    resultado = resultado.replace(anterior, nuevo);

    cambios++;

    console.log(`OK | ${nombre}`);
}

console.log("=".repeat(80));
console.log("OPTIMIZACION DE TRADUCCIONES - AMERIKA");
console.log("=".repeat(80));
console.log(`Modo: ${APPLY ? "APLICACION" : "SIMULACION"}`);

try {

    // 1. Evitar escrituras redundantes de texto.
    reemplazar(
        "Textos TITLE",
        "el.textContent = value;",
        "if (el.textContent !== value) el.textContent = value;"
    );

    // 2. Evitar reemplazar HTML que ya es correcto.
    reemplazar(
        "Contenido HTML",
        "el.innerHTML = value;",
        "if (el.innerHTML !== value) el.innerHTML = value;"
    );

    // 3. Placeholders.
    reemplazar(
        "Placeholders",
        "if (value !== null) el.setAttribute('placeholder', value);",
        "if (value !== null && el.getAttribute('placeholder') !== value) el.setAttribute('placeholder', value);"
    );

    // 4. Metadatos.
    reemplazar(
        "Metadatos",
        "if (value !== null) el.setAttribute('content', value);",
        "if (value !== null && el.getAttribute('content') !== value) el.setAttribute('content', value);"
    );

    // 5. Accesibilidad.
    reemplazar(
        "Aria labels",
        "if (value !== null) el.setAttribute('aria-label', value);",
        "if (value !== null && el.getAttribute('aria-label') !== value) el.setAttribute('aria-label', value);"
    );

    // 6. Clase activa del selector de idiomas.
    reemplazar(
        "Clase activa del idioma",
        "btn.classList.toggle('active', isActive);",
        "if (btn.classList.contains('active') !== isActive) btn.classList.toggle('active', isActive);"
    );

    // 7. Estado accesible del selector.
    reemplazar(
        "Aria pressed",
        "btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');",
        "if (btn.getAttribute('aria-pressed') !== String(isActive)) btn.setAttribute('aria-pressed', String(isActive));"
    );

    // 8. Idioma del documento.
    reemplazar(
        "Idioma HTML",
        "document.documentElement.setAttribute('lang', safeLang);",
        "if (document.documentElement.getAttribute('lang') !== safeLang) document.documentElement.setAttribute('lang', safeLang);"
    );

    // 9. Atributo data-lang.
    reemplazar(
        "Data lang",
        "document.documentElement.setAttribute('data-lang', safeLang);",
        "if (document.documentElement.getAttribute('data-lang') !== safeLang) document.documentElement.setAttribute('data-lang', safeLang);"
    );

    // 10. Open Graph locale.
    reemplazar(
        "Open Graph locale",
        "if (ogLocale) {",
        `if (ogLocale && ogLocale.getAttribute('content') !== (
        safeLang === 'pt' ? 'pt_BR' :
          safeLang === 'en' ? 'en_US' : 'es_CL'
      )) {`
    );

    // 11. Evitar escrituras redundantes en localStorage.
    reemplazar(
        "Persistencia del idioma",
        "window.localStorage.setItem(STORAGE_KEY, lang);",
        "if (window.localStorage.getItem(STORAGE_KEY) !== lang) window.localStorage.setItem(STORAGE_KEY, lang);"
    );

    // Validar sintaxis.
    const astOriginal = acorn.parse(original, {
        ecmaVersion: "latest"
    });

    const astNuevo = acorn.parse(resultado, {
        ecmaVersion: "latest"
    });

    // Extraer el diccionario sin ejecutarlo.
    function obtenerDiccionario(ast, codigo) {
        const encontrados = [];

        function recorrer(nodo) {
            if (!nodo || typeof nodo !== "object") return;

            if (
                nodo.type === "VariableDeclarator" &&
                nodo.id?.name === "translations" &&
                nodo.init
            ) {
                encontrados.push(
                    codigo.slice(nodo.init.start, nodo.init.end)
                );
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

        assert.equal(encontrados.length, 1);

        return encontrados[0];
    }

    assert.equal(
        obtenerDiccionario(astOriginal, original),
        obtenerDiccionario(astNuevo, resultado),
        "El diccionario de traducciones fue alterado"
    );

    assert.equal(cambios, 11);

    console.log("\nVALIDACIONES");
    console.log("Sintaxis JavaScript: CORRECTA");
    console.log("Diccionario: INTACTO");
    console.log(`Optimizaciones: ${cambios}`);
    console.log("Errores: 0");

    if (!APPLY) {
        console.log("\nSIMULACION COMPLETADA");
        console.log("main.js no fue modificado.");
        process.exit(0);
    }

    const fecha = new Date()
        .toISOString()
        .replace(/[:.]/g, "-");

    const carpeta = path.join(
        ROOT,
        "backups",
        "traducciones",
        fecha
    );

    fs.mkdirSync(carpeta, { recursive: true });

    const respaldo = path.join(carpeta, "main.js");

    fs.copyFileSync(ARCHIVO, respaldo);

    assert.equal(
        fs.readFileSync(respaldo, "utf8"),
        original
    );

    try {
        fs.writeFileSync(ARCHIVO, resultado, "utf8");

        assert.equal(
            fs.readFileSync(ARCHIVO, "utf8"),
            resultado
        );

    } catch (error) {
        fs.copyFileSync(respaldo, ARCHIVO);
        throw error;
    }

    console.log("\nOPTIMIZACION APLICADA");
    console.log(`Respaldo: ${respaldo}`);

} catch (error) {
    console.error("\nERROR:", error.message);
    process.exitCode = 1;
}
