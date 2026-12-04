
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");

const archivos = {
  index: "index.html",
  css: "css/index.css",
  js: "js/main.js",
  route: "routemarket.html"
};

const originales = {};

for (const [clave, archivo] of Object.entries(archivos)) {
  originales[clave] = fs.readFileSync(
    path.join(ROOT, archivo),
    "utf8"
  );
}

const nuevos = { ...originales };

// ==========================================
// 1. VALIDACIONES PREVIAS
// ==========================================

if (
  nuevos.index.includes('class="home-methodology"') ||
  nuevos.css.includes(".home-methodology") ||
  nuevos.js.includes("home.selection.title")
) {
  throw new Error(
    "El ajuste ya fue aplicado o existe parcialmente."
  );
}

function reemplazarUnaVez(texto, patron, reemplazo, nombre) {
  let cantidad = 0;

  const resultado = texto.replace(
    patron,
    (...args) => {
      cantidad++;
      return typeof reemplazo === "function"
        ? reemplazo(...args)
        : reemplazo;
    }
  );

  if (cantidad !== 1) {
    throw new Error(
      `${nombre}: se esperaba 1 coincidencia, encontradas ${cantidad}.`
    );
  }

  return resultado;
}

// ==========================================
// 2. ELIMINAR BLOQUE ANTERIOR DEL INDEX
// ==========================================

nuevos.index = reemplazarUnaVez(
  nuevos.index,
  /[ \t]*<p\b[^>]*data-i18n="how\.selection\.text"[^>]*>[\s\S]*?<\/p>\s*<a\b[^>]*data-i18n="how\.selection\.link"[^>]*>[\s\S]*?<\/a>\s*/g,
  "",
  "Eliminar bloque anterior"
);

// ==========================================
// 3. CREAR NUEVO BLOQUE
// ==========================================

const bloque = `
      <!-- METODOLOGIA DE SELECCION -->
      <div class="home-methodology">
        <div class="home-methodology-content">

          <p class="section-label"
             data-i18n="route.selection.label">
            Selección estratégica
          </p>

          <h3 data-i18n="home.selection.title">
            Identificamos marcas con potencial
          </h3>

          <p class="home-methodology-text"
             data-i18n="how.selection.text">
            Nuestra metodología de diez criterios nos permite
            identificar y evaluar marcas con potencial de
            desarrollo en Chile y la región.
          </p>

        </div>

        <a href="routemarket.html#metodologia"
           class="home-methodology-btn">

          <span data-i18n="how.selection.link">
            Conoce nuestra metodología
          </span>

          <svg xmlns="http://www.w3.org/2000/svg"
               width="20" height="20"
               viewBox="0 0 24 24"
               fill="none"
               stroke="currentColor"
               stroke-width="2"
               stroke-linecap="round"
               stroke-linejoin="round"
               aria-hidden="true"
               focusable="false">
            <path d="M5 12h14"/>
            <path d="m12 5 7 7-7 7"/>
          </svg>

        </a>
      </div>
`;

// Insertar después del cuarto pilar comercial.

const ancla =
  /(<p\b[^>]*data-i18n="how\.item4\.text"[^>]*>[\s\S]*?<\/p>\s*<\/div>\s*<\/div>)(\s*<\/div>\s*<\/section>)/g;

nuevos.index = reemplazarUnaVez(
  nuevos.index,
  ancla,
  (_, pilares, cierre) =>
    pilares + "\n" + bloque + cierre,
  "Insertar metodología después de los pilares"
);

// Recuperar indentación de features-grid.

nuevos.index = nuevos.index.replace(
  /^<div class="features-grid">/gm,
  '      <div class="features-grid">'
);

// ==========================================
// 4. ESTILOS DEL NUEVO BLOQUE
// ==========================================

nuevos.css += `

/* ==========================================
   METODOLOGIA DE SELECCION - INICIO
   ========================================== */

.home-methodology {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2.5rem;
  margin-top: 3rem;
  padding: 2.5rem;
  background: var(--color-cream-dark, #edf1f6);
  border-radius: 18px;
}

.home-methodology-content {
  flex: 1;
  min-width: 0;
}

.home-methodology .section-label {
  margin-bottom: 0.65rem;
}

.home-methodology h3 {
  color: #0D2240;
  font-size: clamp(1.25rem, 2vw, 1.6rem);
  line-height: 1.3;
  margin: 0 0 0.75rem;
}

.home-methodology-text {
  max-width: 650px;
  line-height: 1.7;
  margin: 0;
}

.home-methodology-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  flex-shrink: 0;
  max-width: 100%;
  box-sizing: border-box;
  padding: 0.95rem 1.5rem;
  background: #52B044;
  color: #fff;
  border-radius: 50px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s ease,
              transform 0.2s ease;
}

.home-methodology-btn:hover {
  background: #439638;
  color: #fff;
  transform: translateY(-2px);
  text-decoration: none;
}

.home-methodology-btn:focus-visible {
  outline: 3px solid #0D2240;
  outline-offset: 4px;
}

.home-methodology-btn svg {
  flex-shrink: 0;
}

@media (max-width: 900px) {
  .home-methodology {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
    padding: 2rem;
  }
}

@media (max-width: 600px) {
  .home-methodology {
    margin-top: 2rem;
    padding: 1.5rem;
    border-radius: 14px;
  }

  .home-methodology-btn {
    width: 100%;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-methodology-btn {
    transition: none;
  }

  .home-methodology-btn:hover {
    transform: none;
  }
}
`;

// ==========================================
// 5. ACTUALIZAR TRADUCCIONES
// ==========================================

const traducciones = [
  {
    idioma: "ES",
    anterior: "Seleccionamos marcas mediante una metodología de diez criterios que nos permite identificar, analizar y detectar su potencial de desarrollo en Chile y la región.",
    titulo: "Identificamos marcas con potencial",
    texto: "Nuestra metodología de diez criterios nos permite identificar y evaluar marcas con potencial de desarrollo en Chile y la región."
  },
  {
    idioma: "EN",
    anterior: "We select brands using a ten-criteria methodology to identify, analyze and assess their growth potential in Chile and the region.",
    titulo: "We identify brands with potential",
    texto: "Our ten-criteria methodology allows us to identify and assess brands with growth potential in Chile and the region."
  },
  {
    idioma: "PT",
    anterior: "Selecionamos marcas por meio de uma metodologia de dez critérios que nos permite identificar, analisar e avaliar seu potencial de crescimento no Chile e na região.",
    titulo: "Identificamos marcas com potencial",
    texto: "Nossa metodologia de dez critérios nos permite identificar e avaliar marcas com potencial de crescimento no Chile e na região."
  }
];

for (const t of traducciones) {

  const anterior =
    `'how.selection.text': ${JSON.stringify(t.anterior)},`;

  const reemplazo =
    `'home.selection.title': ${JSON.stringify(t.titulo)},\n` +
    `    'how.selection.text': ${JSON.stringify(t.texto)},`;

  const cantidad =
    nuevos.js.split(anterior).length - 1;

  if (cantidad !== 1) {
    throw new Error(
      `No se encontró la traducción original de ${t.idioma}.`
    );
  }

  nuevos.js = nuevos.js.replace(
    anterior,
    reemplazo
  );

  console.log(`Traducción ${t.idioma}: OK`);
}

// ==========================================
// 6. LIMPIAR ESPACIOS SOBRANTES
// ==========================================

for (const clave of Object.keys(nuevos)) {
  nuevos[clave] = nuevos[clave].replace(
    /[ \t]+(?=\r?$)/gm,
    ""
  );
}

// ==========================================
// 7. VALIDAR ANTES DE GUARDAR
// ==========================================

new vm.Script(nuevos.js);

const tarjetas = (
  nuevos.route.match(/class="selection-card"/g) || []
).length;

if (tarjetas !== 10) {
  throw new Error(
    "Route to Market no contiene las diez tarjetas esperadas."
  );
}

if (
  nuevos.route !==
  originales.route.replace(/[ \t]+(?=\r?$)/gm, "")
) {
  throw new Error(
    "Se detectaron cambios inesperados en Route to Market."
  );
}

const clavesTitulo = (
  nuevos.js.match(/['"]home\.selection\.title['"]\s*:/g) || []
).length;

if (clavesTitulo !== 3) {
  throw new Error(
    "Cantidad incorrecta de traducciones del título."
  );
}

if (!nuevos.index.includes(
  'href="routemarket.html#metodologia"'
)) {
  throw new Error("No se encontró el enlace a la metodología.");
}

// ==========================================
// 8. CREAR RESPALDO
// ==========================================

const respaldo = path.join(
  ROOT,
  "backups",
  "ajuste-metodologia-inicio-" + Date.now()
);

for (const [clave, archivo] of Object.entries(archivos)) {

  const destino = path.join(respaldo, archivo);

  fs.mkdirSync(path.dirname(destino), {
    recursive: true
  });

  fs.writeFileSync(
    destino,
    originales[clave],
    "utf8"
  );
}

// ==========================================
// 9. GUARDAR CAMBIOS
// ==========================================

for (const [clave, archivo] of Object.entries(archivos)) {

  if (nuevos[clave] !== originales[clave]) {

    fs.writeFileSync(
      path.join(ROOT, archivo),
      nuevos[clave],
      "utf8"
    );

    console.log("Actualizado:", archivo);

  } else {

    console.log("Sin cambios:", archivo);

  }
}

console.log("\n================================");
console.log(" AJUSTE COMPLETADO CORRECTAMENTE");
console.log("================================");
console.log("Nuevo bloque en Inicio: OK");
console.log("Botón corporativo redondeado: OK");
console.log("Traducciones ES / EN / PT: OK");
console.log("10 tarjetas de Route to Market: OK");
console.log("Limpieza de espacios: OK");
console.log("Sintaxis JavaScript: OK");
console.log("Respaldo:", respaldo);
console.log("================================");
