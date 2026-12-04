
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

const phpPath = path.join(root, "php/enviar.php");
const jsPath = path.join(root, "js/main.js");

const phpOriginal = fs.readFileSync(phpPath, "utf8");
const jsOriginal = fs.readFileSync(jsPath, "utf8");

let php = phpOriginal;
let js = jsOriginal;

const COOKIE = "amerika_lead_confirmed";

if (php.includes(COOKIE) || js.includes(COOKIE)) {
  throw new Error("La conversion ya esta incorporada.");
}

function reemplazar(texto, patron, valor, nombre) {

  let cantidad = 0;

  const resultado = texto.replace(patron, () => {
    cantidad++;
    return valor;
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
// 1. CONFIRMACION DESDE PHP
// ==========================================

php = reemplazar(
  php,
  /\$enviado = @mail\(\$destinatario, \$asunto, \$cuerpo, \$headers\);/g,
  `$enviado = @mail($destinatario, $asunto, $cuerpo, $headers);

        // Confirmacion temporal de un envio real.
        // No contiene datos personales.
        if ($enviado) {
            setcookie("${COOKIE}", "1", [
                "expires" => time() + 120,
                "path" => "/",
                "secure" => true,
                "httponly" => false,
                "samesite" => "Lax"
            ]);
        }`,
  "Confirmacion de envio real desde PHP"
);

// ==========================================
// 2. CONSUMIR CONFIRMACION TEMPORAL
// ==========================================

const funcion = `
  function trackConfirmedLead() {

    const parametros = new URLSearchParams(
      window.location.search
    );

    const confirmado = document.cookie
      .split(';')
      .some(cookie =>
        cookie.trim() === '${COOKIE}=1'
      );

    if (!confirmado) return;

    // Consumir una sola vez, incluso sin consentimiento.
    document.cookie =
      '${COOKIE}=; Max-Age=0; Path=/; Secure; SameSite=Lax';

    if (parametros.get('enviado') !== '1') return;

    trackAmerikaEvent('generate_lead');
  }

`;

js = reemplazar(
  js,
  /  function initFormAlert\(\) \{/g,
  funcion + "  function initFormAlert() {",
  "Funcion de conversion confirmada"
);

// ==========================================
// 3. EJECUTAR ANTES DE LIMPIAR LA URL
// ==========================================

js = reemplazar(
  js,
  /if \(window\.location\.search\.indexOf\('enviado=1'\) !== -1\) \{/g,
  `if (window.location.search.indexOf('enviado=1') !== -1) {

      trackConfirmedLead();`,
  "Registro del evento generate_lead"
);

// ==========================================
// 4. VALIDAR JAVASCRIPT
// ==========================================

new vm.Script(js);

// ==========================================
// 5. RESPALDAR
// ==========================================

const backup = path.join(
  root,
  "backups",
  "conversion-formulario-" + Date.now()
);

fs.mkdirSync(path.join(backup, "php"), {
  recursive: true
});

fs.mkdirSync(path.join(backup, "js"), {
  recursive: true
});

fs.writeFileSync(
  path.join(backup, "php/enviar.php"),
  phpOriginal,
  "utf8"
);

fs.writeFileSync(
  path.join(backup, "js/main.js"),
  jsOriginal,
  "utf8"
);

// ==========================================
// 6. GUARDAR
// ==========================================

fs.writeFileSync(phpPath, php, "utf8");
fs.writeFileSync(jsPath, js, "utf8");

console.log("\n================================");
console.log(" CONVERSION FORMULARIO INTEGRADA");
console.log("================================");
console.log("generate_lead: INCORPORADO");
console.log("Confirmacion PHP: CONFIGURADA");
console.log("Honeypot: NO CONTABILIZADO");
console.log("Modo simulado: NO CONTABILIZADO");
console.log("Confirmacion temporal: 120 segundos");
console.log("Consentimiento Analytics: REQUERIDO");
console.log("Sintaxis JavaScript: OK");
console.log("Respaldo:", backup);
console.log("================================");
