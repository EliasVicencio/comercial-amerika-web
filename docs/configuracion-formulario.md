
# Comercial Amerika SpA
## Configuración del formulario de contacto

### Requisitos del servidor

- PHP 8.3 o superior recomendado.
- Soporte de envío de correo mediante mail().
- Certificado SSL activo.
- Permisos de escritura en directorios privados.

### Archivos involucrados

- contacto.html
- js/main.js
- css/contacto.css
- php/enviar.php
- php/rate_limit.php
- php/depurar_consentimientos.php

### Configuración de producción

1. Confirmar el dominio comercialamerika.cl.
2. Confirmar el correo destinatario.
3. Desactivar el modo de pruebas locales.
4. Configurar AMERIKA_RATE_SECRET.
5. Verificar la ruta privada de almacenamiento.
6. Comprobar permisos de archivos y directorios.
7. Configurar cron para depuración de consentimientos.
8. Revisar SPF, DKIM y DMARC del dominio.
9. Configurar la limpieza coordinada de registros antispam.

### Seguridad implementada

- Validación de campos en cliente y servidor.
- Validación de correo electrónico.
- Validación de perfiles y países.
- Protección Honeypot.
- Rate limiting por identificador seudonimizado.
- Bloqueo de envíos duplicados desde el navegador.
- Registro privado de consentimientos.
- Consentimiento comercial opcional.

### Pruebas de producción

- [ ] Envío correcto de correo.
- [ ] Recepción en el buzón comercial.
- [ ] Validación del remitente y Reply-To.
- [ ] Pruebas en español, inglés y portugués.
- [ ] Registro correcto de consentimientos.
- [ ] Protección contra solicitudes repetitivas.
- [ ] Directorios privados inaccesibles por HTTP.
- [ ] Ejecución correcta de tareas cron.
- [ ] Verificación de mensajes de éxito y error.

### Consideraciones

Vercel se utiliza actualmente como entorno de
visualización y validación del frontend estático.

El procesamiento PHP debe verificarse en el
hosting definitivo.

Las claves secretas nunca deben almacenarse
en el repositorio.

La aprobación de los plazos de conservación
y del tratamiento de datos corresponde al
responsable de Comercial Amerika SpA.
