
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const archivo = path.join(root, "js/main.js");

const original = fs.readFileSync(archivo, "utf8");
let codigo = original;

const GTM_ID = "GTM-TM44HMKB";
const GA_ID = "G-3Z4SPSK7TP";

function reemplazar(patron, contenido, nombre) {
  let cantidad = 0;

  codigo = codigo.replace(patron, () => {
    cantidad++;
    return contenido;
  });

  if (cantidad !== 1) {
    throw new Error(
      nombre + ": coincidencias encontradas " + cantidad
    );
  }

  console.log("OK | " + nombre);
}

if (codigo.includes(GTM_ID)) {
  throw new Error("GTM ya se encuentra incorporado.");
}

// ==========================================
// 1. VERSIONAR EL CONSENTIMIENTO
// ==========================================

reemplazar(
  /const COOKIES_KEY = 'amerika-cookies-v1';/g,
  "const COOKIES_KEY = 'amerika-cookies-v2';",
  "Nueva version del consentimiento"
);

// ==========================================
// 2. REEMPLAZAR ANALYTICS DIRECTO POR GTM
// ==========================================

const integracion = `
  const GTM_CONTAINER_ID = '${GTM_ID}';
  const GA_MEASUREMENT_ID = '${GA_ID}';

  window.dataLayer = window.dataLayer || [];

  window.gtag = function () {
    window.dataLayer.push(arguments);
  };

  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  window['ga-disable-' + GA_MEASUREMENT_ID] = true;

  function loadGoogleAnalytics() {

    // Evitar contaminar las estadisticas de produccion.
    const hostsPermitidos = [
      'comercialamerika.cl',
      'www.comercialamerika.cl'
    ];

    if (!hostsPermitidos.includes(location.hostname)) {
      return;
    }

    if (document.getElementById('gtm-script')) {
      return;
    }

    window['ga-disable-' + GA_MEASUREMENT_ID] = false;

    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });

    window.dataLayer.push({
      'gtm.start': Date.now(),
      event: 'gtm.js'
    });

    const script = document.createElement('script');

    script.id = 'gtm-script';
    script.async = true;
    script.src =
      'https://www.googletagmanager.com/gtm.js?id=' +
      GTM_CONTAINER_ID;

    document.head.appendChild(script);
  }

  function revokeGoogleAnalytics() {

    window['ga-disable-' + GA_MEASUREMENT_ID] = true;

    const estabaCargado =
      !!document.getElementById('gtm-script');

    const nombres = document.cookie
      .split(';')
      .map(cookie => cookie.split('=')[0].trim())
      .filter(nombre =>
        /^(_ga($|_)|_gid$|_gat($|_))/.test(nombre)
      );

    const dominios = [
      '',
      location.hostname,
      'comercialamerika.cl',
      '.comercialamerika.cl'
    ];

    nombres.forEach(nombre => {
      dominios.forEach(dominio => {
        document.cookie =
          nombre +
          '=; Max-Age=0; Path=/' +
          (dominio ? '; Domain=' + dominio : '');
      });
    });

    if (estabaCargado) {
      location.reload();
    }
  }

`;

reemplazar(
  /const GA_MEASUREMENT_ID\s*=\s*'G-XXXXXXXXXX';[\s\S]*?(?=  function initCookieBanner\(\))/g,
  integracion,
  "Integracion GTM y Consent Mode v2"
);

// ==========================================
// 3. GESTIONAR EL RECHAZO
// ==========================================

reemplazar(
  /guardarDecision\('rechazada'\);/g,
  "guardarDecision('rechazada');\n      revokeGoogleAnalytics();",
  "Retirada del consentimiento"
);

// ==========================================
// 4. VALIDAR ANTES DE GUARDAR
// ==========================================

new vm.Script(codigo);

if (codigo.includes("gtag/js?id=")) {
  throw new Error(
    "Todavia existe una carga directa de Google Analytics."
  );
}

if (!codigo.includes("amerika-cookies-v2")) {
  throw new Error("No se actualizo el consentimiento.");
}

// ==========================================
// 5. RESPALDAR
// ==========================================

const respaldo = path.join(
  root,
  "backups",
  "google-tag-manager-" + Date.now(),
  "js"
);

fs.mkdirSync(respaldo, { recursive: true });

fs.writeFileSync(
  path.join(respaldo, "main.js"),
  original,
  "utf8"
);

// ==========================================
// 6. GUARDAR
// ==========================================

fs.writeFileSync(archivo, codigo, "utf8");

console.log("\n================================");
console.log(" INTEGRACION GTM COMPLETADA");
console.log("================================");
console.log("GTM:", GTM_ID);
console.log("GA4:", GA_ID);
console.log("Consent Mode v2: CONFIGURADO");
console.log("Consentimiento previo: REQUERIDO");
console.log("Publicidad: DESACTIVADA");
console.log("Analytics directo: ELIMINADO");
console.log("Medicion: SOLO DOMINIO OFICIAL");
console.log("Sintaxis JavaScript: OK");
console.log("Respaldo:", respaldo);
console.log("================================");
