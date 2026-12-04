
# Google Analytics y Google Tag Manager

## 1. Identificación del proyecto

- Cliente: Comercial Amerika SpA.
- Dominio: https://www.comercialamerika.cl
- Contenedor GTM: GTM-TM44HMKB
- Propiedad GA4: Comercial Amerika Web
- ID de medición: G-3Z4SPSK7TP
- Fecha de implementación: 04/12/2026.

## 2. Arquitectura

La integración utiliza Google Tag Manager como
intermediario entre el sitio web y Google Analytics 4.

No se instala una segunda etiqueta GA4 directamente
en los documentos HTML.

La lógica central se encuentra en js/main.js.

Dominios autorizados:

- comercialamerika.cl
- www.comercialamerika.cl

Los entornos locales y Vercel no deben generar
estadísticas en la propiedad de producción.

## 3. Consentimiento

Se implementa Consent Mode v2 en modalidad básica.

Google Tag Manager solamente se carga cuando
el visitante acepta las cookies de medición.

Estado predeterminado:

- analytics_storage: denied
- ad_storage: denied
- ad_user_data: denied
- ad_personalization: denied

Al aceptar, solamente analytics_storage cambia
a granted.

La decisión se conserva en localStorage mediante
la clave amerika-cookies-v2.

El visitante puede modificar su decisión mediante
las preferencias de cookies.

Al retirar el consentimiento:

- Se desactiva la medición de GA4.
- Se actualiza el estado del consentimiento.
- Se eliminan las cookies de Analytics identificadas.
- Se recarga la página cuando GTM estaba instalado.

## 4. Eventos comerciales

| Evento | Descripción |
|---|---|
| generate_lead | Formulario aceptado por el sistema de correo |
| click_whatsapp | Clic en enlace de WhatsApp |
| click_email | Clic en enlace mailto |
| click_phone | Clic en enlace telefónico |
| brand_interest | Interés comercial por una marca |
| language_change | Cambio efectivo de idioma |
| methodology_click | Acceso a la metodología comercial |

Los eventos de correo y teléfono quedan disponibles
para enlaces presentes o futuros.

Los clics de contacto representan intención comercial,
no necesariamente una consulta efectivamente recibida.

## 5. Dimensiones personalizadas

- brand_name: Marca de interés.
- site_language: Idioma del sitio.

Ambas dimensiones tienen alcance de evento.

Valores permitidos para brand_name:

- drinkball
- pinkmoon

Valores permitidos para site_language:

- es
- en
- pt

## 6. Eventos clave

- generate_lead: una vez por evento.
- click_whatsapp: una vez por sesión.
- click_email: una vez por sesión.
- click_phone: una vez por sesión.

## 7. Confirmación del formulario

Archivos involucrados:

- contacto.html
- js/main.js
- php/enviar.php

El formulario comunica la preferencia de medición
mediante el campo analytics_consent.

Su valor predeterminado es 0.

PHP genera la cookie amerika_lead_confirmed
únicamente cuando mail() devuelve true y el
formulario declara consentimiento de medición.

Características:

- Valor: 1.
- Duración máxima: 120 segundos.
- Secure: true.
- SameSite: Lax.
- Path: /.
- HttpOnly: false.

JavaScript consume y elimina la cookie antes
de registrar la conversión.

La URL enviado=1 por sí sola no genera conversiones.

La aceptación por mail() no garantiza la entrega
efectiva del correo al destinatario.

El campo oculto no constituye una prueba
independiente del consentimiento.

## 8. Privacidad

Los eventos comerciales personalizados no incluyen
nombres, correos electrónicos, teléfonos ni mensajes
introducidos en el formulario.

No se habilita consentimiento publicitario.

Configuración prevista de retención en GA4:

- Datos de eventos: 14 meses.
- Datos de usuarios: 14 meses.
- Reinicio por nueva actividad: desactivado.

Debe verificarse la configuración efectiva en GA4
y la información recogida por la medición automática.

La cookie temporal amerika_lead_confirmed está
documentada en la sección 2 de la política pública
de cookies, disponible en español, inglés y portugués.

## 9. Auditorías

Ejecutar desde la raíz del proyecto:

    node --check js/main.js
    php -l php/enviar.php
    node scripts/auditar_funcionalidad.mjs
    node scripts/auditar_interacciones.mjs
    node scripts/auditar_analytics.mjs

Resultados acumulados al 04/12/2026:

- Páginas desktop y mobile: 20/20.
- Enlaces internos: 11/11.
- Interacciones: 12/12.
- Analytics: 13/13.
- Total: 56/56.
- Incidencias detectadas: 0.

La auditoría de Analytics intercepta las solicitudes
externas y simula el dominio oficial.

No envía estadísticas de prueba a Google.

## 10. Control de caché

Después de modificar js/main.js, ejecutar:

    node scripts/actualizar_cache.cjs --apply
    node scripts/actualizar_cache.cjs

La segunda ejecución debe indicar cero páginas
pendientes de actualización.

## 11. Validación en producción

Pendientes antes del cierre definitivo:

- Verificar HTTPS y dominio oficial.
- Validar consentimiento mediante Tag Assistant.
- Verificar ejecución de las etiquetas GTM.
- Comprobar eventos mediante GA4 DebugView.
- Comprobar retirada del consentimiento.
- Verificar envío real del formulario PHP.
- Verificar cookie temporal con y sin consentimiento.
- Revisar parámetros de medición automática.
- Publicar el contenedor GTM.
- Confirmar recepción de estadísticas reales.
- Otorgar acceso administrativo al cliente.
- Configurar informes periódicos.

## 12. Administración

El cliente debe disponer de acceso administrativo
a Google Analytics y Google Tag Manager.

No se deben compartir contraseñas ni almacenar
credenciales de Google en el repositorio.

Los cambios futuros en etiquetas y eventos deben
documentarse y probarse antes de su publicación.
