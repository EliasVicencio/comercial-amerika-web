
const fs = require("fs");
const path = require("path");
const acorn = require("acorn");

const ROOT = path.resolve(__dirname, "..");
const ARCHIVO = path.join(ROOT, "js", "main.js");
const aplicar = process.argv.includes("--apply");

const original = fs.readFileSync(ARCHIVO, "utf8");

const opciones = {
  ecmaVersion: "latest",
  sourceType: "script"
};

const ast = acorn.parse(original, opciones);

const funciones = {
  initScrollReveal: `function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(max-width: 767px)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const objetivos = document.querySelectorAll(
      '.section > .container, .page-hero > .container, .cta-banner-inner, .impact-banner-inner'
    );

    if (!objetivos.length) return;

    const pendientes = new Set(objetivos);
    let temporizador;

    const observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;

        entrada.target.classList.add('reveal-in');
        observador.unobserve(entrada.target);
        pendientes.delete(entrada.target);
      });

      if (!pendientes.size) {
        clearTimeout(temporizador);
        observador.disconnect();
      }
    }, { threshold: 0.12 });

    objetivos.forEach(function (bloque) {
      bloque.classList.add('reveal');
      observador.observe(bloque);
    });

    temporizador = setTimeout(function () {
      pendientes.forEach(function (bloque) {
        bloque.classList.add('reveal-in');
      });

      pendientes.clear();
      observador.disconnect();
    }, 1500);
  }`,

  initNavbarScroll: `function initNavbarScroll() {
    const header = document.querySelector('.header');

    if (!header || !document.querySelector('.hero-showcase')) return;

    let pendiente = false;
    let estadoAnterior = null;

    function actualizar() {
      const estado = window.scrollY > 30;

      if (estado !== estadoAnterior) {
        header.classList.toggle('scrolled', estado);
        estadoAnterior = estado;
      }

      pendiente = false;
    }

    actualizar();

    window.addEventListener('scroll', function () {
      if (pendiente) return;

      pendiente = true;
      window.requestAnimationFrame(actualizar);
    }, { passive: true });
  }`,

  initHeroRotator: `function initHeroRotator() {
    const el = document.getElementById('heroRotator');
    if (!el) return;

    const mensajes = ['hero.rot1', 'hero.rot2', 'hero.rot3'];
    const movimiento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let indice = 0;
    let intervalo = null;
    let fundido = null;

    function actualizarTexto() {
      const texto = window.AmerikaI18n.getTranslation(
        mensajes[indice]
      );

      if (texto !== null && el.textContent !== texto) {
        el.textContent = texto;
      }
    }

    function detener() {
      clearInterval(intervalo);
      clearTimeout(fundido);

      intervalo = null;
      fundido = null;
      el.style.opacity = '1';
    }

    function mostrarSiguiente() {
      if (document.hidden || movimiento.matches) return;

      el.style.opacity = '0';

      fundido = setTimeout(function () {
        indice = (indice + 1) % mensajes.length;
        actualizarTexto();
        el.style.opacity = '1';
        fundido = null;
      }, 400);
    }

    function iniciar() {
      detener();

      if (movimiento.matches) indice = 0;

      actualizarTexto();

      if (!document.hidden && !movimiento.matches) {
        intervalo = setInterval(mostrarSiguiente, 4000);
      }
    }

    document.addEventListener(
      'visibilitychange',
      iniciar
    );

    document.addEventListener(
      'amerika:languagechange',
      actualizarTexto
    );

    movimiento.addEventListener('change', iniciar);

    iniciar();
  }`
};

const cambios = [];

function recorrer(nodo) {
  if (!nodo || typeof nodo !== "object") return;

  if (
    nodo.type === "FunctionDeclaration" &&
    nodo.id &&
    Object.hasOwn(funciones, nodo.id.name)
  ) {
    cambios.push({
      nombre: nodo.id.name,
      inicio: nodo.start,
      fin: nodo.end,
      reemplazo: funciones[nodo.id.name]
    });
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

console.log("=".repeat(65));
console.log("OPTIMIZACION DE EVENTOS - COMERCIAL AMERIKA");
console.log("=".repeat(65));
console.log("Modo:", aplicar ? "APLICACION" : "SIMULACION");

for (const nombre of Object.keys(funciones)) {
  const encontrados = cambios.filter(
    cambio => cambio.nombre === nombre
  );

  if (encontrados.length !== 1) {
    throw new Error(
      "Cantidad inesperada de funciones: " + nombre
    );
  }

  console.log("[OK]", nombre);
}

let nuevo = original;

cambios.sort((a, b) => b.inicio - a.inicio);

for (const cambio of cambios) {
  const reemplazo = original.includes("\r\n")
    ? cambio.reemplazo.replace(/\n/g, "\r\n")
    : cambio.reemplazo;

  nuevo =
    nuevo.slice(0, cambio.inicio) +
    reemplazo +
    nuevo.slice(cambio.fin);
}

// Validar sintaxis antes de modificar el archivo.
acorn.parse(nuevo, opciones);

console.log("Funciones optimizadas:", cambios.length);
console.log("Sintaxis JavaScript: VALIDA");
console.log("Errores: 0");

if (aplicar) {
  const fecha = new Date()
    .toISOString()
    .replace(/[:.]/g, "-");

  const respaldo = path.join(
    ROOT, "backups", "eventos", fecha
  );

  fs.mkdirSync(respaldo, { recursive: true });

  fs.copyFileSync(
    ARCHIVO,
    path.join(respaldo, "main.js")
  );

  const temporal = ARCHIVO + ".tmp";

  fs.writeFileSync(temporal, nuevo, "utf8");
  fs.renameSync(temporal, ARCHIVO);

  console.log("Respaldo:", respaldo);
  console.log("CAMBIOS APLICADOS CORRECTAMENTE");
} else {
  console.log("SIMULACION COMPLETADA");
  console.log("No se modificaron archivos.");
}
