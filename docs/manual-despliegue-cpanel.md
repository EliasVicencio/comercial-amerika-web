# Manual de despliegue en cPanel — Comercial Amerika SpA

**Versión:** 1.0  
**Fecha:** 4 de diciembre de 2026  
**Estado:** Preparado para implementación en producción.

## 1. Objetivo

Establecer el procedimiento de instalación, configuración, validación y mantenimiento del sitio web corporativo de Comercial Amerika SpA en su entorno definitivo de producción.

## 2. Requisitos del hosting

- Acceso administrativo a cPanel.
- Servidor Apache compatible con archivos `.htaccess`.
- PHP 8.3 o superior.
- Certificado SSL válido.
- Dominio comercialamerika.cl.
- Acceso a la administración DNS.
- Administrador de archivos.
- Capacidad de ejecutar tareas programadas mediante Cron Jobs.
- Servicio de correo electrónico compatible con el formulario PHP.
- Posibilidad de configurar variables de entorno.
- Permisos de escritura en directorios privados.

## 3. Preparación del paquete de producción

Desde la raíz del repositorio, ejecutar:

```bash
node scripts/actualizar_cache.cjs --apply
python scripts/generar_produccion.py
```

Verificar que el identificador de caché presente en los archivos HTML corresponda al JavaScript actual. La opción de aplicación debe ser compatible con la versión disponible del script.

El proceso de empaquetado genera:

```text
dist/
└── YYYYMMDD-HHMMSS/
    ├── public_html/
    ├── privado/
    │   └── depurar_consentimientos.php
    ├── comercial-amerika-produccion.zip
    └── informe_produccion.json
```

### Paquete de referencia validado

| Indicador | Resultado |
|---|---|
| Fecha | 04-12-2026 |
| Directorio | 20261204-015841 |
| Páginas HTML | 10 |
| Archivos públicos | 109 |
| Peso descomprimido | 5,85 MiB |
| Peso ZIP | 5,13 MiB |
| Sintaxis PHP | Correcta |
| Modo de prueba | Desactivado |
| Integridad ZIP | Correcta |
| Comprobaciones funcionales | 43/43 |

SHA256 del paquete de referencia:

```text
0b462ad39f49482550236ba7d31fe293b6a1e5d478148fdc080a5d0717cd1465
```

Si se realizan cambios posteriores, deberá generarse un nuevo paquete y registrarse su correspondiente SHA256.

## 4. Respaldo previo a la publicación

Antes de modificar el hosting:

1. Descargar una copia del sitio existente.
2. Respaldar los archivos de configuración.
3. Registrar la configuración DNS vigente.
4. Identificar los registros asociados al correo electrónico.
5. Verificar el espacio disponible.
6. Conservar los respaldos fuera del directorio público.

No eliminar el sitio anterior hasta disponer de un respaldo recuperable.

## 5. Instalación del sitio

1. Ingresar a cPanel.
2. Abrir el Administrador de archivos.
3. Identificar el Document Root del dominio.
4. Activar la visualización de archivos ocultos.
5. Subir `comercial-amerika-produccion.zip`.
6. Extraer el contenido en el Document Root correspondiente.
7. Verificar que `index.html` y `.htaccess` estén directamente en dicho directorio.
8. Eliminar el ZIP del directorio público después de completar la extracción.

La estructura pública esperada es:

```text
public_html/
├── css/
├── fonts/
├── img/
├── js/
├── licenses/
├── php/
│   ├── enviar.php
│   └── rate_limit.php
├── .htaccess
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── archivos HTML
```

No subir el repositorio completo al directorio público.

Los siguientes recursos deben permanecer fuera del sitio publicado:

- Directorio `.git`.
- Dependencias `node_modules`.
- Herramientas de desarrollo.
- Documentación interna.
- Informes de auditoría.
- Respaldos.
- Archivos de configuración privados.
- Registros de consentimiento.
- Secretos de seguridad.
- Herramientas de mantenimiento privado.

## 6. Configuración del dominio

Dominio canónico previsto:

```text
https://www.comercialamerika.cl
```

Configurar los registros DNS de acuerdo con las instrucciones del proveedor de hosting.

Verificar:

- Resolución del dominio principal.
- Resolución del subdominio www.
- Redirección hacia el dominio canónico.
- Conservación de los registros MX.
- Conservación de los registros TXT asociados al correo.
- Ausencia de registros DNS incompatibles.

No modificar los registros de correo electrónico sin confirmar previamente su configuración.

## 7. Configuración SSL

Desde cPanel:

1. Acceder a SSL/TLS Status o a la herramienta equivalente.
2. Verificar la disponibilidad del certificado SSL.
3. Confirmar la cobertura del dominio principal y www.
4. Activar la redirección HTTPS mediante el mecanismo compatible con el hosting.
5. Comprobar la ausencia de contenido mixto.

El sitio debe estar disponible mediante HTTPS sin advertencias del navegador.

## 8. Configuración de Apache

El archivo `.htaccess` incluido contempla:

- Documento de inicio predeterminado.
- Desactivación del listado de directorios.
- URLs limpias.
- Redirección de archivos HTML hacia URLs sin extensión.
- Restricciones de acceso a archivos internos.
- Protección de archivos sensibles.
- Cabeceras básicas de seguridad.
- Compresión de recursos compatibles.

Verificar el funcionamiento de las siguientes rutas:

```text
/
/nosotros
/marcas
/routemarket
/drinkball
/pinkmoon
/equipo
/contacto
/privacidad
/cookies
```

Las solicitudes GET y HEAD hacia archivos HTML existentes deben redirigirse a sus correspondientes URLs limpias.

También se debe comprobar la conservación de parámetros comerciales, por ejemplo:

```text
/contacto?marca=drinkball#perfil
/contacto?marca=pinkmoon#perfil
```

Verificar que los archivos internos protegidos no sean accesibles públicamente.

Si Apache devuelve un error 500, revisar los registros de errores y la compatibilidad de las directivas antes de realizar modificaciones.

## 9. Configuración de PHP

Desde MultiPHP Manager o la herramienta equivalente:

1. Seleccionar el dominio correspondiente.
2. Configurar PHP 8.3 o superior.
3. Verificar las extensiones requeridas, incluyendo mbstring.
4. Confirmar la disponibilidad de la función `mail()`.
5. Desactivar la visualización pública de errores PHP.
6. Mantener habilitado el registro privado de errores.

Confirmar que en `php/enviar.php` se encuentre:

```php
$modo_prueba_local = false;
```

No activar el modo de prueba en producción.

## 10. Configuración del formulario de contacto

Dirección de destino prevista:

```text
contacto@comercialamerika.cl
```

Remitente previsto:

```text
noreply@comercialamerika.cl
```

Confirmar ambas direcciones y su autorización de envío con el proveedor de correo.

El formulario incorpora:

- Validación de campos obligatorios.
- Validación de correo electrónico.
- Límites de longitud.
- Validación de opciones permitidas.
- Campo honeypot.
- Limitación de frecuencia.
- Registro privado de consentimiento.
- Protección contra envíos duplicados desde la interfaz.

Consultar adicionalmente:

```text
docs/configuracion-formulario.md
```

### Configuración del secreto de seguridad

El limitador de solicitudes requiere la variable de entorno:

```text
AMERIKA_RATE_SECRET
```

Generar un secreto aleatorio mediante PHP:

```bash
php -r "echo bin2hex(random_bytes(32));"
```

Configurar el resultado mediante el mecanismo privado de variables de entorno compatible con el hosting.

Verificar que el proceso PHP pueda acceder a la variable.

No guardar el secreto en:

- GitHub.
- JavaScript.
- Archivos públicos.
- Documentación.
- Informes de auditoría.

## 11. Almacenamiento privado de consentimientos

El directorio de registros debe permanecer fuera del Document Root.

Estructura orientativa:

```text
/home/USUARIO_CPANEL/
├── public_html/
├── registro_consentimientos/
│   ├── consentimientos-AAAA.jsonl
│   ├── consentimientos.lock
│   └── rate_limit/
└── privado/
    └── depurar_consentimientos.php
```

La ubicación efectiva debe corresponder a la ruta calculada por el backend a partir del Document Root real.

Configurar permisos restrictivos compatibles con el usuario que ejecuta PHP:

| Recurso | Permiso recomendado |
|---|---|
| Directorios privados | 700 |
| Archivos de registros | 600 |

Comprobar que PHP pueda crear y actualizar los registros.

No utilizar permisos 777 como solución a problemas de escritura.

## 12. Configuración de tareas programadas

Subir `depurar_consentimientos.php` desde la carpeta privada del paquete hacia un directorio no accesible públicamente.

Desde Cron Jobs en cPanel, configurar una ejecución periódica.

Ejemplo orientativo de ejecución diaria a las 03:00:

```bash
0 3 * * * AMERIKA_CONSENT_DIR=/home/USUARIO_CPANEL/registro_consentimientos /RUTA/PHP /home/USUARIO_CPANEL/privado/depurar_consentimientos.php
```

En la interfaz de cPanel, los cinco campos de programación normalmente se configuran por separado del comando.

Adaptar:

- Usuario real de cPanel.
- Ruta del ejecutable PHP.
- Ruta de los registros.
- Ruta de la herramienta privada.
- Frecuencia de ejecución.

La política de conservación propuesta para los consentimientos deberá contar con aprobación antes de activar la eliminación automática.

Verificar también el mantenimiento del directorio del limitador de solicitudes. La eliminación completa de archivos antiguos requiere un procedimiento compatible con el sistema de bloqueos.

## 13. Configuración de correo electrónico

Verificar con el proveedor:

- Disponibilidad de las cuentas de correo.
- Configuración SPF.
- Configuración DKIM.
- Política DMARC.
- Autorización del remitente.
- Límites de envío.
- Entrega hacia el destinatario comercial.
- Recepción en bandeja de entrada y no deseados.

Si la función `mail()` no está disponible o presenta problemas de entrega, evaluar una implementación SMTP autenticada.

No almacenar contraseñas SMTP dentro del código público.

## 14. Validación funcional en producción

Ejecutar las siguientes comprobaciones:

- [ ] Inicio disponible mediante HTTPS.
- [ ] Navegación en las diez páginas.
- [ ] Menú móvil operativo.
- [ ] Imágenes y fuentes cargadas correctamente.
- [ ] Traducciones en español, inglés y portugués.
- [ ] Persistencia del idioma seleccionado.
- [ ] Preferencias de cookies.
- [ ] Control de mayoría de edad en DrinkBall.
- [ ] Control de mayoría de edad en Pink Moon.
- [ ] Botones comerciales con preselección correcta.
- [ ] Validación de campos del formulario.
- [ ] Envío real de correo electrónico.
- [ ] Registro privado de consentimiento.
- [ ] Funcionamiento del limitador de solicitudes.
- [ ] Protección de archivos privados.
- [ ] Ausencia de errores HTTP inesperados.
- [ ] Ausencia de errores JavaScript relevantes.
- [ ] Redirecciones y URLs limpias.
- [ ] Funcionamiento en dispositivos móviles reales.

Desde el repositorio local, ejecutar:

```bash
node scripts/auditar_funcionalidad.mjs https://www.comercialamerika.cl
```

```bash
node scripts/auditar_interacciones.mjs https://www.comercialamerika.cl
```

Confirmar previamente que las herramientas utilicen las rutas compatibles con producción y que no generen envíos reales no autorizados.

## 15. Configuración SEO

Verificar la disponibilidad pública de:

```text
https://www.comercialamerika.cl/robots.txt
https://www.comercialamerika.cl/sitemap.xml
```

Comprobar:

- Metadatos de las páginas.
- URLs canónicas.
- Datos estructurados JSON-LD.
- Imágenes Open Graph.
- Favicon.
- Ausencia de restricciones de indexación accidentales.

Configurar Google Search Console cuando se disponga de los accesos correspondientes.

Registrar y enviar el sitemap definitivo.

## 16. Google Analytics

La implementación de Google Analytics queda sujeta a la disponibilidad de una propiedad autorizada por el cliente.

Antes de activarla:

- Confirmar el identificador de medición.
- Revisar la política de cookies.
- Verificar el comportamiento del consentimiento.
- Evitar la activación de cookies analíticas antes del consentimiento cuando corresponda.
- Comprobar la recepción de eventos.

No utilizar propiedades personales o identificadores de terceros sin autorización.

## 17. Auditoría de rendimiento

Ejecutar Lighthouse sobre el dominio definitivo:

```bash
node scripts/auditar_lighthouse.mjs https://www.comercialamerika.cl
```

Comparar los resultados con las mediciones locales de referencia:

| Indicador | Móvil | Escritorio |
|---|---:|---:|
| Rendimiento | 68 | 81 |
| Accesibilidad | 95 | 95 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 