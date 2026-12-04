
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const archivo = path.join(root, "js/main.js");

const original = fs.readFileSync(archivo, "utf8");
let js = original;

if (js.includes("function trackAmerikaEvent(")) {
  throw new Error("Los eventos ya estan incorporados.");
}

function reemplazar(patron, contenido, nombre) {
  let cantidad = 0;

  js = js.replace(patron, (...args) => {
    cantidad++;

    return typeof contenido === "function"
      ? contenido(...args)
      : contenido;
  });

  if (cantidad !== 1) {
    throw new Error(
      nombre + ": coincidencias " + cantidad
    );
  }

  console.log("OK | " + nombre);
}

// ==========================================
// 1. FUNCION CENTRAL DE MEDICION
// ==========================================

const funciones = `
  /* ------------------------------------------
     EVENTOS COMERCIALES - GOOGLE ANALYTICS
     Solo con consentimiento de medicion.
     No se envian datos personales.
     ------------------------------------------ */

  function trackAmerikaEvent(nombre, parametros = {}) {

    const eventosPermitidos = [
      'generate_lead',
      'click_whatsapp',
      'click_email',
      'click_phone',
      'brand_interest',
      'language_change',
      'methodology_click'
    ];

    if (!eventosPermitidos.includes(nombre)) return;

    try {
      if (
        window.localStorage.getItem(COOKIES_KEY)
        !== 'aceptada'
      ) return;
    } catch (e) {
      return;
    }

    if (!document.getElementById('gtm-script')) return;

    if (window['ga-disable-' + GA_MEASUREMENT_ID]) {
      return;
    }

    if (!Array.isArray(window.dataLayer)) return;

    const datos = {
      event: nombre,
      brand_name: undefined,
      site_language: undefined
    };

    if (
      ['drinkball', 'pinkmoon'].includes(
        parametros.brand_name
      )
    ) {
      datos.brand_name = parametros.brand_name;
    }

    if (
      ['es', 'en', 'pt'].includes(
        parametros.site_language
      )
    ) {
      datos.site_language = parametros.site_language;
    }

    window.dataLayer.push(datos);
  }

  function initAnalyticsEvents() {

    document.addEventListener('click', function (e) {

      if (!(e.target instanceof Element)) return;

      const enlace = e.target.closest('a[href]');

      if (!enlace) return;

      const href = enlace.getAttribute('href') || '';

      let url;

      try {
        url = new URL(href, window.location.href);
      } catch (error) {
        return;
      }

      // WHATSAPP
      if (
        url.protocol === 'https:' &&
        ['wa.me', 'api.whatsapp.com'].includes(
          url.hostname
        )
      ) {
        trackAmerikaEvent('click_whatsapp');
        return;
      }

      // CORREO ELECTRONICO
      if (url.protocol === 'mailto:') {
        trackAmerikaEvent('click_email');
        return;
      }

      // TELEFONO
      if (url.protocol === 'tel:') {
        trackAmerikaEvent('click_phone');
        return;
      }

      // Solo enlaces internos desde aqui.
      if (url.origin !== window.location.origin) return;

      const pagina = url.pathname
        .split('/')
        .pop()
        .replace(/\\.html$/i, '');

      // INTERES COMERCIAL POR MARCA
      const marca = url.searchParams.get('marca');

      if (
        pagina === 'contacto' &&
        ['drinkball', 'pinkmoon'].includes(marca)
      ) {
        trackAmerikaEvent('brand_interest', {
          brand_name: marca
        });
        return;
      }

      // METODOLOGIA COMERCIAL
      if (
        pagina === 'routemarket' &&
        url.hash === '#metodologia'
      ) {
        trackAmerikaEvent('methodology_click');
      }

    }, true);
  }

`;

reemplazar(
  /  function initCookieBanner\(\) \{/g,
  funciones + "  function initCookieBanner() {",
  "Funcion central de eventos"
);

// ==========================================
// 2. ACTIVAR MEDICION DE ENLACES
// ==========================================

reemplazar(
  /function initCookieBanner\(\) \{/g,
  `function initCookieBanner() {
    initAnalyticsEvents();`,
  "Eventos de contacto y marcas"
);

// ==========================================
// 3. CAMBIO EFECTIVO DE IDIOMA
// ==========================================

reemplazar(
  /setLanguage\(btn\.dataset\.lang\);/g,
  `const idiomaAnterior = currentLang;

        setLanguage(btn.dataset.lang);

        if (idiomaAnterior !== currentLang) {
          trackAmerikaEvent('language_change', {
            site_language: currentLang
          });
        }`,
  "Evento de cambio de idioma"
);

// ==========================================
// 4. VALIDAR
// ==========================================

js = js.replace(/[ \t]+(?=\r?$)/gm, "");

new vm.Script(js);

// ==========================================
// 5. RESPALDAR
// ==========================================

const backup = path.join(
  root,
  "backups",
  "eventos-analytics-" + Date.now(),
  "js"
);

fs.mkdirSync(backup, { recursive: true });

fs.writeFileSync(
  path.join(backup, "main.js"),
  original,
  "utf8"
);

// ==========================================
// 6. GUARDAR
// ==========================================

fs.writeFileSync(archivo, js, "utf8");

console.log("\n================================");
console.log(" EVENTOS ANALYTICS INCORPORADOS");
console.log("================================");
console.log("click_whatsapp: OK");
console.log("click_email: OK");
console.log("click_phone: OK");
console.log("brand_interest: OK");
console.log("language_change: OK");
console.log("methodology_click: OK");
console.log("generate_lead: PENDIENTE PHP");
console.log("Consentimiento previo: REQUERIDO");
console.log("Sintaxis JavaScript: OK");
console.log("Respaldo:", backup);
console.log("================================");
