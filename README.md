# Comercial Amerika SpA — Sitio Web Corporativo

## Descripción

Sitio web corporativo de Comercial Amerika SpA, orientado a presentar la empresa, su portafolio de marcas, sus servicios comerciales y sus canales de contacto.

El proyecto cuenta con soporte multilingüe, diseño adaptable a dispositivos móviles y funcionalidades orientadas a la captación de oportunidades comerciales.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- JavaScript nativo.
- PHP 8.3 o superior.
- Apache y cPanel para producción.
- Vercel para visualización y pruebas.
- Node.js y Python para herramientas de desarrollo, optimización y auditoría.

El sitio no requiere frameworks frontend ni dependencias NPM para su ejecución pública.

## Identidad visual

| Elemento | Valor |
|---|---|
| Azul corporativo | #0D2240 |
| Verde corporativo | #52B044 |
| Tipografía | Inter |
| Iconografía | Lucide SVG |

Las fuentes e iconos utilizados se encuentran alojados localmente. Sus licencias están disponibles en el directorio `licenses/`.

## Páginas del sitio

| Archivo | Contenido |
|---|---|
| index.html | Inicio |
| nosotros.html | Información corporativa |
| marcas.html | Portafolio de marcas |
| routemarket.html | Servicios RouteMarket |
| drinkball.html | Presentación de DrinkBall |
| pinkmoon.html | Presentación de Pink Moon |
| equipo.html | Equipo corporativo |
| contacto.html | Formulario de contacto |
| privacidad.html | Política de privacidad |
| cookies.html | Política de cookies |

## Estructura del proyecto

```text
comercial-amerika-web/
├── css/
├── docs/
├── fonts/
├── img/
├── js/
├── licenses/
├── php/
├── scripts/
├── .gitignore
├── .htaccess
├── favicon.ico
├── package.json
├── package-lock.json
├── robots.txt
├── sitemap.xml
├── vercel.json
├── README.md
└── archivos HTML
```

Los directorios de respaldos, dependencias, informes, previsualizaciones y paquetes generados se excluyen del control de versiones según la configuración de `.gitignore`.

## Ejecución local

Para visualizar el frontend se puede utilizar Live Server o ejecutar:

```bash
python -m http.server 5500 --bind 127.0.0.1
```

Abrir en el navegador:

http://127.0.0.1:5500

Este método permite visualizar el frontend, pero no ejecuta PHP.

Para realizar pruebas del backend se requiere un servidor PHP:

```bash
php -S 127.0.0.1:8000
```

Las pruebas de envío deben realizarse siguiendo las instrucciones de `docs/configuracion-formulario.md`, evitando el envío accidental de correos reales.

## Sistema multilingüe

El sitio dispone de tres idiomas:

- Español (ES).
- Inglés (EN).
- Portugués (PT).

El diccionario de traducciones se administra desde `js/main.js`.

Cada idioma contiene 524 claves de traducción, con un total de 1.572 entradas validadas.

La preferencia de idioma se conserva mediante almacenamiento local del navegador.

## Funcionalidades principales

- Navegación adaptable a escritorio y móvil.
- Selector de idiomas con persistencia.
- Portafolio corporativo de marcas.
- Control de acceso por mayoría de edad en páginas de bebidas alcohólicas.
- Gestión de preferencias de cookies.
- Formulario de contacto comercial.
- Preselección de marca y perfil comercial desde los botones de contacto.
- Validación de campos en frontend y backend.
- Protección básica contra envíos automatizados.
- Limitación de frecuencia de solicitudes.
- Registro privado de consentimientos.
- Metadatos SEO y Open Graph.
- Datos estructurados JSON-LD.
- Sitemap XML y archivo robots.txt.

## Herramientas de desarrollo

Instalar las dependencias de desarrollo:

```bash
npm ci
```

Las herramientas disponibles en `scripts/` permiten realizar auditorías, validar traducciones, optimizar recursos y generar paquetes de producción.

Algunas herramientas de Python requieren dependencias adicionales, como Pillow y BeautifulSoup.

## Auditorías funcionales

Con el servidor local iniciado:

```bash
node scripts/auditar_funcionalidad.mjs http://127.0.0.1:5500
```

```bash
node scripts/auditar_interacciones.mjs http://127.0.0.1:5500
```

## Auditoría Lighthouse

```bash
node scripts/auditar_lighthouse.mjs http://127.0.0.1:5500
```

También es posible seleccionar páginas específicas:

```bash
node scripts/auditar_lighthouse.mjs http://127.0.0.1:5500 index contacto
```

La herramienta requiere un navegador Chromium compatible y su correspondiente configuración local.

## Generación del paquete de producción

Ejecutar:

```bash
python scripts/generar_produccion.py
```

El proceso genera un directorio fechado dentro de `dist/`, que contiene:

- Carpeta pública `public_html/`.
- Carpeta de herramientas privadas.
- Archivo ZIP de producción.
- Informe de integridad.
- Identificador SHA256 del paquete.

El paquete público excluye las herramientas de desarrollo, dependencias, respaldos e informes internos.

## Resultados de las auditorías

Fecha de referencia: 4 de diciembre de 2026.

| Indicador | Resultado |
|---|---:|
| Páginas auditadas | 10 |
| Comprobaciones funcionales | 43/43 |
| Incidencias funcionales detectadas | 0 |
| Auditorías Lighthouse | 20/20 |
| Rendimiento móvil promedio | 68/100 |
| Rendimiento escritorio promedio | 81/100 |
| Accesibilidad promedio | 95/100 |
| Buenas prácticas promedio | 100/100 |
| SEO promedio | 100/100 |
| Vulnerabilidades NPM detectadas | 0 |
| Reducción del peso de imágenes | 81,83 % |
| Peso del paquete ZIP | 5,13 MiB |

Los resultados corresponden a pruebas locales automatizadas. Las mediciones Lighthouse se realizaron en dos ejecuciones y no todas están confirmadas sobre el último paquete generado.

## Seguridad y privacidad

El proyecto incorpora medidas de protección para el formulario de contacto y el almacenamiento de consentimientos.

Los registros privados y secretos de configuración no deben almacenarse dentro del directorio público del sitio ni incorporarse al repositorio.

La configuración de seguridad debe validarse nuevamente en el servidor Apache definitivo.

## Consideraciones para producción

Antes de la publicación definitiva se debe verificar:

- Configuración del dominio y certificado SSL.
- Compatibilidad de PHP y Apache.
- Funcionamiento de las reglas de `.htaccess`.
- Envío y recepción de correos.
- Configuración de secretos y permisos privados.
- Tareas programadas de mantenimiento.
- Validación de contenidos comerciales y legales.
- Configuración de Google Analytics y Search Console, según corresponda.

## Mantenimiento

Se recomienda realizar auditorías funcionales después de cada actualización relevante del sitio y generar un nuevo paquete de producción antes de publicar cambios.

Las optimizaciones que modifiquen la identidad visual o la estructura corporativa deben contar con aprobación previa.

## Estado del proyecto

Desarrollo técnico local completado y paquete de producción validado funcionalmente.

Publicación definitiva sujeta a la recepción de información pendiente del cliente, aprobación de contenidos y configuración del entorno de producción.

---

Comercial Amerika SpA — Sitio Web Corporativo.