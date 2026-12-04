
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

const archivos = {
  index: path.join(ROOT, "index.html"),
  route: path.join(ROOT, "routemarket.html"),
  css: path.join(ROOT, "css", "route-market.css"),
  js: path.join(ROOT, "js", "main.js")
};

const originales = {};

for (const [clave, ruta] of Object.entries(archivos)) {
  originales[clave] = fs.readFileSync(ruta, "utf8");
}

const nuevos = { ...originales };

// Evitar ejecutar dos veces la actualización.
if (
  nuevos.route.includes('id="metodologia"') ||
  nuevos.js.includes("route.selection.title") ||
  nuevos.index.includes("how.selection.text")
) {
  throw new Error(
    "La metodología ya existe o fue incorporada parcialmente."
  );
}

// ==========================================
// 1. CONTENIDO Y TRADUCCIONES
// ==========================================

const idiomas = {
  es: {
    label: "Selección estratégica",
    title: "Nuestra metodología de selección de marcas",
    intro: "Evaluamos oportunidades de desarrollo mediante una metodología que considera diez etapas de análisis y selección.",
    home: "Seleccionamos marcas mediante una metodología de diez criterios que nos permite identificar, analizar y detectar su potencial de desarrollo en Chile y la región.",
    link: "Conoce nuestra metodología",
    criterios: [
      [
        "Definición estratégica",
        "Categorías, mercados y canales objetivo."
      ],
      [
        "Búsqueda de oportunidades",
        "Identificación de marcas internacionales."
      ],
      [
        "Viabilidad inicial",
        "Requisitos comerciales, normativos y operativos."
      ],
      [
        "Éxito en origen",
        "Trayectoria y desempeño en su mercado de origen."
      ],
      [
        "Potencial de mercado",
        "Demanda, competencia y consumidor local."
      ],
      [
        "Viabilidad económica",
        "Rentabilidad y competitividad comercial."
      ],
      [
        "Alianza con fabricantes",
        "Capacidad y condiciones de colaboración."
      ],
      [
        "Evaluación integral",
        "Análisis comparativo de oportunidades."
      ],
      [
        "Validación comercial",
        "Pruebas de mercado y aceptación comercial."
      ],
      [
        "Selección estratégica",
        "Priorización y seguimiento de oportunidades."
      ]
    ]
  },

  en: {
    label: "Strategic selection",
    title: "Our brand selection methodology",
    intro: "We assess growth opportunities through a methodology that considers ten stages of analysis and selection.",
    home: "We select brands using a ten-criteria methodology to identify, analyze and assess their growth potential in Chile and the region.",
    link: "Discover our methodology",
    criterios: [
      [
        "Strategic definition",
        "Target categories, markets and channels."
      ],
      [
        "Opportunity discovery",
        "Identification of international brands."
      ],
      [
        "Initial feasibility",
        "Commercial, regulatory and operational requirements."
      ],
      [
        "Success in the home market",
        "Track record and performance in the home market."
      ],
      [
        "Market potential",
        "Demand, competition and local consumers."
      ],
      [
        "Economic feasibility",
        "Profitability and commercial competitiveness."
      ],
      [
        "Manufacturer partnerships",
        "Capacity and conditions for collaboration."
      ],
      [
        "Comprehensive assessment",
        "Comparative analysis of opportunities."
      ],
      [
        "Commercial validation",
        "Market testing and commercial acceptance."
      ],
      [
        "Strategic selection",
        "Prioritization and monitoring of opportunities."
      ]
    ]
  },

  pt: {
    label: "Seleção estratégica",
    title: "Nossa metodologia de seleção de marcas",
    intro: "Avaliamos oportunidades de crescimento por meio de uma metodologia que considera dez etapas de análise e seleção.",
    home: "Selecionamos marcas por meio de uma metodologia de dez critérios que nos permite identificar, analisar e avaliar seu potencial de crescimento no Chile e na região.",
    link: "Conheça nossa metodologia",
    criterios: [
      [
        "Definição estratégica",
        "Categorias, mercados e canais prioritários."
      ],
      [
        "Busca de oportunidades",
        "Identificação de marcas internacionais."
      ],
      [
        "Viabilidade inicial",
        "Requisitos comerciais, regulatórios e operacionais."
      ],
      [
        "Sucesso no mercado de origem",
        "Trajetória e desempenho no mercado de origem."
      ],
      [
        "Potencial de mercado",
        "Demanda, concorrência e consumidor local."
      ],
      [
        "Viabilidade econômica",
        "Rentabilidade e competitividade comercial."
      ],
      [
        "Parceria com fabricantes",
        "Capacidade e condições de colaboração."
      ],
      [
        "Avaliação integral",
        "Análise comparativa de oportunidades."
      ],
      [
        "Validação comercial",
        "Testes de mercado e aceitação comercial."
      ],
      [
        "Seleção estratégica",
        "Priorização e acompanhamento de oportunidades."
      ]
    ]
  }
};

// ==========================================
// 2. ICONOS SVG LOCALES
// ==========================================

const iconos = [
  '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',

  '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',

  '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="m8 13 3 3 5-6"/><path d="M9 4V2h6v2"/>',

  '<path d="m3 17 6-6 4 4 8-9"/><path d="M15 6h6v6"/>',

  '<path d="M3 3v18h18"/><path d="M7 16v-4m5 4V8m5 8V5"/>',

  '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8M8 11h1m6 0h1m-8 4h1m6 0h1m-8 4h1m6 0h1"/>',

  '<path d="m3 12 5-5 4 3 4-3 5 5-7 7a3 3 0 0 1-4 0z"/><path d="m8 7 4 3-3 3 2 2 5-5"/>',

  '<path d="M9 6h12M9 12h12M9 18h12"/><path d="m3 5 1 1 2-2m-3 7 1 1 2-2m-3 7 1 1 2-2"/>',

  '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',

  '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>'
];

function svg(contenido) {
  return `<svg xmlns="http://www.w3.org/2000/svg"
    width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true" focusable="false">${contenido}</svg>`;
}

// ==========================================
// 3. ACTUALIZAR INICIO
// ==========================================

const anclaInicio =
  /(<h2\b[^>]*data-i18n="how\.title"[^>]*>[\s\S]*?<\/h2>)/g;

const bloqueInicio = `

      <p data-i18n="how.selection.text"
         style="max-width: 800px; margin: 1rem 0;">
        ${idiomas.es.home}
      </p>

      <a href="routemarket.html#metodologia"
         data-i18n="how.selection.link"
         style="display: inline-block; margin-bottom: 1.5rem;
                color: inherit; font-weight: 600;
                text-decoration: underline;">
        ${idiomas.es.link}
      </a>`;

function insertarUnaVez(contenido, patron, reemplazo, nombre) {
  let cantidad = 0;

  const resultado = contenido.replace(
    patron,
    (...args) => {
      cantidad++;
      return reemplazo(...args);
    }
  );

  if (cantidad !== 1) {
    throw new Error(
      `${nombre}: se esperaba una coincidencia, encontradas ${cantidad}`
    );
  }

  return resultado;
}

nuevos.index = insertarUnaVez(
  nuevos.index,
  anclaInicio,
  (_, titulo) => titulo + bloqueInicio,
  "Inicio"
);

// ==========================================
// 4. CREAR TARJETAS DE METODOLOGÍA
// ==========================================

const tarjetas = idiomas.es.criterios.map(
  ([titulo, descripcion], i) => {

    const numero = String(i + 1).padStart(2, "0");
    const clave = `route.selection.item${i + 1}`;

    return `
        <li class="selection-card">
          <div class="selection-card-top">
            <span class="selection-icon">
              ${svg(iconos[i])}
            </span>
            <span class="selection-number"
                  aria-hidden="true">${numero}</span>
          </div>

          <h3 data-i18n="${clave}.title">
            ${titulo}
          </h3>

          <p data-i18n="${clave}.text">
            ${descripcion}
          </p>
        </li>`;
  }
).join("\n");

const bloqueRoute = `
  <!-- ========== METODOLOGÍA DE SELECCIÓN ========== -->
  <section class="section selection-section"
           id="metodologia">
    <div class="container">

      <p class="section-label"
         data-i18n="route.selection.label">
        ${idiomas.es.label}
      </p>

      <h2 data-i18n="route.selection.title">
        ${idiomas.es.title}
      </h2>

      <p class="selection-intro"
         data-i18n="route.selection.intro">
        ${idiomas.es.intro}
      </p>

      <ol class="selection-grid">
        ${tarjetas}
      </ol>

    </div>
  </section>

`;

const anclaRoute =
  /<!-- ========== CÓMO TRABAJAMOS CON UNA MARCA \(Paso a paso dinámico\) ========== -->/g;

nuevos.route = insertarUnaVez(
  nuevos.route,
  anclaRoute,
  comentario => bloqueRoute + comentario,
  "Route to Market"
);

// ==========================================
// 5. ESTILOS RESPONSIVE
// ==========================================

nuevos.css += `

/* ==========================================
   METODOLOGÍA DE SELECCIÓN DE MARCAS
   ========================================== */

.selection-section {
  background: var(--color-cream-dark, #f5f7fa);
  scroll-margin-top: 110px;
}

.selection-intro {
  max-width: 800px;
  margin: 1rem 0 2rem;
  line-height: 1.7;
}

.selection-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.selection-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 1.25rem;
  background: #fff;
  border: 1px solid rgba(13, 34, 64, 0.12);
  border-radius: 14px;
}

.selection-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.selection-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 10px;
  background: #0D2240;
  color: #fff;
}

.selection-number {
  color: #0D2240;
  font-size: 0.85rem;
  font-weight: 700;
  opacity: 0.65;
}

.selection-card h3 {
  color: #0D2240;
  font-size: 1rem;
  line-height: 1.4;
  margin: 0 0 0.65rem;
  overflow-wrap: break-word;
}

.selection-card p {
  color: #46566b;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 1100px) {
  .selection-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .selection-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.85rem;
  }

  .selection-card {
    padding: 1rem;
  }

  .selection-card-top {
    margin-bottom: 0.75rem;
  }

  .selection-section {
    scroll-margin-top: 90px;
  }
}
`;

// ==========================================
// 6. INCORPORAR TRADUCCIONES
// ==========================================

function generarDiccionario(datos) {
  const claves = {
    "how.selection.text": datos.home,
    "how.selection.link": datos.link,
    "route.selection.label": datos.label,
    "route.selection.title": datos.title,
    "route.selection.intro": datos.intro
  };

  datos.criterios.forEach(([titulo, descripcion], i) => {
    const prefijo = `route.selection.item${i + 1}`;

    claves[`${prefijo}.title`] = titulo;
    claves[`${prefijo}.text`] = descripcion;
  });

  return Object.entries(claves)
    .map(([clave, valor]) =>
      `    '${clave}': ${JSON.stringify(valor)},`
    )
    .join("\n");
}

let indiceIdioma = 0;
const ordenIdiomas = ["es", "en", "pt"];

const anclaJS =
  /^([ \t]*['"]route\.lbl\.proceso['"]\s*:)/gm;

nuevos.js = nuevos.js.replace(
  anclaJS,
  coincidencia => {
    const idioma = ordenIdiomas[indiceIdioma++];

    if (!idioma) {
      throw new Error("Diccionario inesperado.");
    }

    return generarDiccionario(idiomas[idioma])
      + "\n\n" + coincidencia;
  }
);

if (indiceIdioma !== 3) {
  throw new Error(
    `Se esperaban tres diccionarios, encontrados ${indiceIdioma}.`
  );
}

// ==========================================
// 7. VALIDAR ANTES DE ESCRIBIR
// ==========================================

const vm = require("node:vm");

new vm.Script(nuevos.js);

const totalTarjetas = (
  nuevos.route.match(/class="selection-card"/g) || []
).length;

if (totalTarjetas !== 10) {
  throw new Error("Cantidad incorrecta de tarjetas.");
}

// ==========================================
// 8. RESPALDAR Y GUARDAR
// ==========================================

const respaldo = path.join(
  ROOT,
  "backups",
  "metodologia-" + Date.now()
);

for (const [clave, ruta] of Object.entries(archivos)) {
  const destino = path.join(
    respaldo,
    path.relative(ROOT, ruta)
  );

  fs.mkdirSync(path.dirname(destino), {
    recursive: true
  });

  fs.writeFileSync(
    destino,
    originales[clave],
    "utf8"
  );
}

for (const [clave, ruta] of Object.entries(archivos)) {
  fs.writeFileSync(ruta, nuevos[clave], "utf8");

  console.log(
    "Actualizado:", path.relative(ROOT, ruta)
  );
}

console.log("\n================================");
console.log(" METODOLOGÍA INCORPORADA");
console.log("================================");
console.log("Archivos actualizados: 4");
console.log("Tarjetas creadas: 10");
console.log("Claves nuevas por idioma: 25");
console.log("Traducciones nuevas: 75");
console.log("Sintaxis JavaScript: OK");
console.log("Respaldo:", respaldo);
console.log("================================");
