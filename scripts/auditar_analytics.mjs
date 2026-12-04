
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BASE = 'https://www.comercialamerika.cl';
const KEY = 'amerika-cookies-v2';
const GA = 'G-3Z4SPSK7TP';

const browser = await chromium.launch({
  headless: true
});

const resultados = [];

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon'
};

async function entorno(host = BASE) {

  const context = await browser.newContext({
    serviceWorkers: 'block'
  });

  const solicitudes = [];

  await context.route('**/*', async route => {

    const url = new URL(route.request().url());

    if (
      /(^|\.)googletagmanager\.com$/.test(url.hostname) ||
      /(^|\.)google-analytics\.com$/.test(url.hostname)
    ) {
      solicitudes.push(url.href);

      return route.fulfill({
        status: 200,
        contentType: 'application/javascript',
        body: ''
      });
    }

    if (url.origin !== host) {
      return route.abort();
    }

    let relativo = decodeURIComponent(url.pathname)
      .replace(/^\/+/, '');

    if (!relativo) relativo = 'index.html';

    if (!path.extname(relativo)) {
      relativo += '.html';
    }

    const archivo = path.resolve(ROOT, relativo);

    if (
      !archivo.startsWith(ROOT + path.sep) ||
      !fs.existsSync(archivo) ||
      !fs.statSync(archivo).isFile()
    ) {
      return route.fulfill({ status: 404, body: '' });
    }

    return route.fulfill({
      status: 200,
      contentType:
        mime[path.extname(archivo)] ||
        'application/octet-stream',
      body: fs.readFileSync(archivo)
    });
  });

  const page = await context.newPage();

  return { context, page, solicitudes, host };
}

async function prueba(nombre, fn, host = BASE) {

  const env = await entorno(host);

  try {
    await fn(env);
    resultados.push({ prueba: nombre, estado: 'OK' });
    console.log('OK | ' + nombre);
  } catch (error) {
    resultados.push({
      prueba: nombre,
      estado: 'ERROR',
      detalle: error.message
    });

    console.log('ERROR | ' + nombre);
    console.log(error.message);
  } finally {
    await env.context.close();
  }
}

async function abrir(page, ruta = '/index.html', host = BASE) {
  await page.goto(host + ruta);
  await page.waitForFunction(() =>
    Array.isArray(window.dataLayer)
  );
}

async function aceptar(page) {
  await page.locator('#cbAccept').click();
  await page.waitForFunction(() =>
    !!document.getElementById('gtm-script')
  );
}

async function eventos(page, nombre) {
  return page.evaluate(n =>
    window.dataLayer.filter(x => x.event === n),
    nombre
  );
}

async function clickSimulado(page, href) {
  await page.evaluate(href => {
    const a = document.createElement('a');

    a.href = href;
    a.textContent = 'Prueba automatizada';

    a.addEventListener('click', e => e.preventDefault());

    document.body.appendChild(a);
    a.click();
    a.remove();
  }, href);
}

// 1. SIN CONSENTIMIENTO

await prueba('Sin consentimiento: sin GTM', async ({
  page, solicitudes
}) => {
  await abrir(page);

  assert.equal(
    await page.locator('#gtm-script').count(), 0
  );

  assert.equal(solicitudes.length, 0);

  assert.equal(
    await page.evaluate(id =>
      window['ga-disable-' + id], GA
    ),
    true
  );

  const consentimiento = await page.evaluate(() =>
    window.dataLayer.find(x =>
      x[0] === 'consent' && x[1] === 'default'
    )?.[2]
  );

  for (const clave of [
    'analytics_storage',
    'ad_storage',
    'ad_user_data',
    'ad_personalization'
  ]) {
    assert.equal(consentimiento[clave], 'denied');
  }
});

// 2. RECHAZAR

await prueba('Rechazo: medicion bloqueada', async ({
  page, solicitudes
}) => {
  await abrir(page);
  await page.locator('#cbReject').click();

  assert.equal(
    await page.evaluate(k =>
      localStorage.getItem(k), KEY
    ),
    'rechazada'
  );

  await clickSimulado(page, 'https://wa.me/123');

  assert.equal(
    (await eventos(page, 'click_whatsapp')).length, 0
  );

  assert.equal(solicitudes.length, 0);
});

// 3. ACEPTAR

await prueba('Aceptacion: carga unica y sin publicidad', async ({
  page, solicitudes
}) => {
  await abrir(page);
  await aceptar(page);

  await page.waitForLoadState('networkidle');

  assert.equal(
    await page.locator('#gtm-script').count(), 1
  );

  assert.equal(
    solicitudes.filter(x =>
      x.includes('gtm.js?id=GTM-TM44HMKB')
    ).length, 1
  );

  const consentimiento = await page.evaluate(() =>
    window.dataLayer.filter(x =>
      x[0] === 'consent' && x[1] === 'update'
    ).at(-1)?.[2]
  );

  assert.equal(consentimiento.analytics_storage, 'granted');
  assert.equal(consentimiento.ad_storage, 'denied');
  assert.equal(consentimiento.ad_user_data, 'denied');
  assert.equal(consentimiento.ad_personalization, 'denied');
});

// 4. PERSISTENCIA

await prueba('Consentimiento entre paginas', async ({ page }) => {
  await abrir(page);
  await aceptar(page);
  await abrir(page, '/nosotros.html');

  assert.equal(
    await page.evaluate(k =>
      localStorage.getItem(k), KEY
    ),
    'aceptada'
  );

  assert.equal(
    await page.locator('#gtm-script').count(), 1
  );
});

// 5. RETIRADA

await prueba('Retirada y eliminacion de cookies GA', async ({
  page, context, solicitudes
}) => {
  await abrir(page);
  await aceptar(page);
  await page.waitForLoadState('networkidle');

  await context.addCookies([{
    name: '_ga',
    value: 'prueba',
    domain: '.comercialamerika.cl',
    path: '/'
  }]);

  await abrir(page, '/cookies.html');
  await page.waitForLoadState('networkidle');

  await page.locator('[data-cookies-open]').first().click();

  const antes = solicitudes.length;

  await Promise.all([
    page.waitForEvent('load'),
    page.locator('#cbReject').click()
  ]);

  assert.equal(
    await page.evaluate(k =>
      localStorage.getItem(k), KEY
    ),
    'rechazada'
  );

  assert.equal(
    await page.locator('#gtm-script').count(), 0
  );

  assert.equal(
    (await context.cookies()).some(c => c.name === '_ga'),
    false
  );

  assert.equal(solicitudes.length, antes);
});

// 6. EVENTOS DE CONTACTO

await prueba('Eventos de contacto', async ({ page }) => {
  await abrir(page);
  await aceptar(page);

  const casos = [
    ['https://wa.me/123', 'click_whatsapp'],
    ['mailto:prueba@example.com', 'click_email'],
    ['tel:123456789', 'click_phone']
  ];

  for (const [href, nombre] of casos) {
    await clickSimulado(page, href);

    const datos = await eventos(page, nombre);

    assert.equal(datos.length, 1);
    assert.equal(datos[0].event, nombre);
    assert.equal(
      JSON.stringify(datos).includes(href), false
    );
  }
});

// 7. MARCAS

await prueba('Interes comercial y parametros de marca', async ({
  page
}) => {
  await abrir(page);
  await aceptar(page);

  for (const marca of ['drinkball', 'pinkmoon']) {
    await clickSimulado(
      page,
      '/contacto.html?marca=' + marca + '#perfil'
    );
  }

  const datos = await eventos(page, 'brand_interest');

  assert.equal(datos.length, 2);
  assert.equal(datos[0].brand_name, 'drinkball');
  assert.equal(datos[1].brand_name, 'pinkmoon');

  await clickSimulado(page, '/contacto.html?marca=invalida');

  assert.equal(
    (await eventos(page, 'brand_interest')).length, 2
  );
});

// 8. IDIOMA

await prueba('Cambio efectivo de idioma', async ({ page }) => {
  await abrir(page);
  await aceptar(page);

  const idioma = await page.evaluate(() =>
    window.AmerikaI18n.language
  );

  const destino = idioma === 'en' ? 'pt' : 'en';

  await page.locator(
    'button[data-lang="' + destino + '"]'
  ).first().evaluate(el => el.click());

  const datos = await eventos(page, 'language_change');

  assert.equal(datos.length, 1);
  assert.equal(datos[0].site_language, destino);
});

// 9. METODOLOGIA

await prueba('Evento metodologia comercial', async ({ page }) => {
  await abrir(page);
  await aceptar(page);

  await clickSimulado(
    page, '/routemarket.html#metodologia'
  );

  assert.equal(
    (await eventos(page, 'methodology_click')).length, 1
  );
});

// 10. FORMULARIO SIN CONFIRMACION

await prueba('URL de exito sola: sin conversion', async ({ page }) => {
  await abrir(page);
  await aceptar(page);
  await abrir(page, '/contacto.html?enviado=1');

  assert.equal(
    (await eventos(page, 'generate_lead')).length, 0
  );
});

// 11. FORMULARIO CONFIRMADO

await prueba('Confirmacion temporal: conversion unica', async ({
  page, context
}) => {
  await abrir(page);
  await aceptar(page);

  await context.addCookies([{
    name: 'amerika_lead_confirmed',
    value: '1',
    url: BASE,
    secure: true,
    sameSite: 'Lax'
  }]);

  await abrir(page, '/contacto.html?enviado=1');

  assert.equal(
    (await eventos(page, 'generate_lead')).length, 1
  );

  assert.equal(
    (await context.cookies()).some(c =>
      c.name === 'amerika_lead_confirmed'
    ),
    false
  );

  await abrir(page, '/contacto.html?enviado=1');

  assert.equal(
    (await eventos(page, 'generate_lead')).length, 0
  );
});

// 12. FORMULARIO SIN CONSENTIMIENTO

await prueba('Confirmacion sin consentimiento: sin conversion', async ({
  page, context
}) => {
  await context.addCookies([{
    name: 'amerika_lead_confirmed',
    value: '1',
    url: BASE,
    secure: true
  }]);

  await abrir(page, '/contacto.html?enviado=1');

  assert.equal(
    (await eventos(page, 'generate_lead')).length, 0
  );

  assert.equal(
    (await context.cookies()).some(c =>
      c.name === 'amerika_lead_confirmed'
    ),
    false
  );
});

// 13. DOMINIO NO AUTORIZADO

await prueba('Dominio alternativo: GTM bloqueado', async ({
  page, solicitudes, host
}) => {
  await abrir(page, '/index.html', host);
  await page.locator('#cbAccept').click();

  assert.equal(
    await page.locator('#gtm-script').count(), 0
  );

  assert.equal(solicitudes.length, 0);

}, 'https://comercialamerika.vercel.app');

// INFORME

await browser.close();

const correctas = resultados.filter(
  x => x.estado === 'OK'
).length;

fs.mkdirSync('informes_funcionales', {
  recursive: true
});

fs.writeFileSync(
  'informes_funcionales/analytics.json',
  JSON.stringify(resultados, null, 2)
);

console.log('\n================================');
console.log(' AUDITORIA ANALYTICS - AMERIKA');
console.log('================================');

console.table(resultados);

console.log('Pruebas:', resultados.length);
console.log('Correctas:', correctas);
console.log('Incidencias:', resultados.length - correctas);
console.log('Solicitudes reales a Google: bloqueadas');
console.log('Informe: informes_funcionales/analytics.json');
console.log('================================');

if (correctas !== resultados.length) {
  process.exitCode = 1;
}
