
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

const archivos = [
  "js/main.js",
  "cookies.html"
];

const originales = Object.fromEntries(
  archivos.map(a => [
    a,
    fs.readFileSync(path.join(root, a), "utf8")
  ])
);

let js = originales["js/main.js"];
let html = originales["cookies.html"];

if (js.includes("cookies.manage")) {
  throw new Error("La gestion ya esta incorporada.");
}

function reemplazar(texto, patron, valor, nombre) {
  let cantidad = 0;

  const resultado = texto.replace(patron, (...args) => {
    cantidad++;

    return typeof valor === "function"
      ? valor(...args)
      : valor;
  });

  if (cantidad !== 1) {
    throw new Error(
      nombre + ": coincidencias " + cantidad
    );
  }

  console.log("OK | " + nombre);

  return resultado;
}

// ==========================================
// 1. BOTON DE PREFERENCIAS
// ==========================================

html = reemplazar(
  html,
  /<p data-i18n="cookiep\.s3\.text"><\/p>/g,
  `<p data-i18n="cookiep.s3.text"></p>

        <button
          type="button"
          data-cookies-open
          data-i18n="cookies.manage"
          style="display:inline-flex;align-items:center;
          justify-content:center;background:#0D2240;
          color:#fff;border:0;border-radius:50px;
          padding:12px 24px;margin-top:16px;
          font:inherit;font-weight:600;cursor:pointer;">
          Gestionar preferencias de cookies
        </button>`,
  "Boton de preferencias"
);

// ==========================================
// 2. REABRIR EL AVISO
// ==========================================

js = reemplazar(
  js,
  /const btnReject = document\.getElementById\('cbReject'\);/g,
  `const btnReject = document.getElementById('cbReject');

    document.querySelectorAll('[data-cookies-open]')
      .forEach(function (boton) {
        boton.addEventListener('click', function () {
          banner.hidden = false;
          if (btnReject) btnReject.focus();
        });
      });`,
  "Reapertura del aviso"
);

// ==========================================
// 3. RETIRADA DEL CONSENTIMIENTO
// ==========================================

js = reemplazar(
  js,
  /function revokeGoogleAnalytics\(\) \{/g,
  `function revokeGoogleAnalytics() {

    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });`,
  "Actualizacion del consentimiento denegado"
);

// ==========================================
// 4. TRADUCCIONES Y POLITICAS
// ==========================================

const textos = {
  "cookies.manage": [
    "Gestionar preferencias de cookies",
    "Manage cookie preferences",
    "Gerenciar preferências de cookies"
  ],

  "cookies.text": [
    'Usamos Google Analytics mediante Google Tag Manager para medir el uso del sitio, únicamente con tu consentimiento. Puedes aceptar o rechazar la medición. Consulta nuestra <a href="cookies.html">política de cookies</a>.',

    'We use Google Analytics through Google Tag Manager to measure website usage, only with your consent. You can accept or reject analytics. See our <a href="cookies.html">cookie policy</a>.',

    'Utilizamos o Google Analytics por meio do Google Tag Manager para medir o uso do site, somente com seu consentimento. Você pode aceitar ou recusar a medição. Consulte nossa <a href="cookies.html">política de cookies</a>.'
  ],

  "privacy.s8.text": [
    'Utilizamos Google Analytics 4 mediante Google Tag Manager para fines estadísticos, previa aceptación del usuario. Puedes retirar tu consentimiento en cualquier momento desde nuestra <a href="cookies.html">política de cookies</a>.',

    'We use Google Analytics 4 through Google Tag Manager for statistical purposes, subject to user consent. You can withdraw your consent at any time through our <a href="cookies.html">cookie policy</a>.',

    'Utilizamos o Google Analytics 4 por meio do Google Tag Manager para fins estatísticos, mediante consentimento do usuário. Você pode retirar seu consentimento a qualquer momento em nossa <a href="cookies.html">política de cookies</a>.'
  ],

  "cookiep.s2.text": [
    '<strong>Almacenamiento técnico:</strong> permite recordar el idioma, la mayoría de edad y las preferencias de cookies. <strong>Cookies de medición:</strong> Google Analytics 4, gestionado mediante Google Tag Manager, permite analizar estadísticamente el uso del sitio. La medición requiere consentimiento previo. No utilizamos estas herramientas para personalización publicitaria.',

    '<strong>Technical storage:</strong> remembers language, age confirmation and cookie preferences. <strong>Analytics cookies:</strong> Google Analytics 4, managed through Google Tag Manager, enables statistical analysis of website usage. Analytics requires prior consent. We do not use these tools for advertising personalization.',

    '<strong>Armazenamento técnico:</strong> permite lembrar o idioma, a confirmação de maioridade e as preferências de cookies. <strong>Cookies de medição:</strong> o Google Analytics 4, gerenciado pelo Google Tag Manager, permite analisar estatisticamente o uso do site. A medição exige consentimento prévio. Não utilizamos essas ferramentas para personalização publicitária.'
  ],

  "cookiep.s3.text": [
    'Puedes aceptar o rechazar las cookies de medición antes de su activación. Para cambiar tu decisión o retirar tu consentimiento, utiliza el botón disponible a continuación. Rechazar la medición no impide navegar por el sitio. Consulta nuestra <a href="privacidad.html">política de privacidad</a>.',

    'You can accept or reject analytics cookies before they are activated. To change your decision or withdraw your consent, use the button below. Rejecting analytics does not prevent you from browsing the website. See our <a href="privacidad.html">privacy policy</a>.',

    'Você pode aceitar ou recusar os cookies de medição antes de sua ativação. Para alterar sua decisão ou retirar seu consentimento, utilize o botão abaixo. Recusar a medição não impede a navegação no site. Consulte nossa <a href="privacidad.html">política de privacidade</a>.'
  ]
};

for (const [clave, valores] of Object.entries(textos)) {

  if (clave === "cookies.manage") continue;

  const escapada = clave.replace(/\./g, "\\.");

  const patron = new RegExp(
    `^([ \\t]*)(['"]${escapada}['"]\\s*:\\s*).*,[ \\t]*\\r?$`,
    "gm"
  );

  let i = 0;

  js = js.replace(patron, (_, espacio, prefijo) => {
    const valor = valores[i];
    let resultado =
      espacio + prefijo + JSON.stringify(valor) + ",";

    if (clave === "cookies.text") {
      resultado +=
        "\n" + espacio +
        "'cookies.manage': " +
        JSON.stringify(textos["cookies.manage"][i]) + ",";
    }

    i++;

    return resultado;
  });

  if (i !== 3) {
    throw new Error(
      "Traducciones incorrectas: " + clave
    );
  }

  console.log("OK | Traducciones " + clave);
}

// ==========================================
// 5. SINCRONIZAR AVISO HTML
// ==========================================

const nuevos = {
  "js/main.js": js,
  "cookies.html": html
};

for (const nombre of fs.readdirSync(root)) {

  if (!nombre.endsWith(".html")) continue;

  const contenido = fs.readFileSync(
    path.join(root, nombre),
    "utf8"
  );

  if (!(nombre in originales)) {
    originales[nombre] = contenido;
  }

  const base = nuevos[nombre] ?? contenido;

  nuevos[nombre] = base.replace(
    /(<p\b[^>]*data-i18n="cookies\.text"[^>]*>)[\s\S]*?(<\/p>)/g,
    (_, inicio, fin) =>
      inicio + textos["cookies.text"][0] + fin
  );
}

// ==========================================
// 6. VALIDAR Y RESPALDAR
// ==========================================

new vm.Script(nuevos["js/main.js"]);

const backup = path.join(
  root,
  "backups",
  "consentimiento-" + Date.now()
);

for (const [nombre, contenido] of Object.entries(nuevos)) {

  if (contenido === originales[nombre]) continue;

  const destino = path.join(backup, nombre);

  fs.mkdirSync(path.dirname(destino), {
    recursive: true
  });

  fs.writeFileSync(
    destino,
    originales[nombre],
    "utf8"
  );
}

// ==========================================
// 7. GUARDAR
// ==========================================

for (const [nombre, contenido] of Object.entries(nuevos)) {

  if (contenido === originales[nombre]) continue;

  fs.writeFileSync(
    path.join(root, nombre),
    contenido,
    "utf8"
  );

  console.log("Actualizado:", nombre);
}

console.log("\n================================");
console.log(" GESTION DE COOKIES COMPLETADA");
console.log("================================");
console.log("Preferencias: INCORPORADAS");
console.log("Retirada: CONFIGURADA");
console.log("Politicas: ES / EN / PT");
console.log("Avisos HTML: SINCRONIZADOS");
console.log("Sintaxis JavaScript: OK");
console.log("Respaldo:", backup);
console.log("================================");
