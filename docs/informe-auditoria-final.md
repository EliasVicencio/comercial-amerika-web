# Informe de auditoría técnica final — Comercial Amerika SpA

**Fecha:** 4 de diciembre de 2026  
**Versión:** 1.0  
**Estado:** Auditoría técnica local completada.  
**Proyecto:** Sitio web corporativo Comercial Amerika SpA.

## 1. Resumen ejecutivo

Se realizó un proceso de revisión, optimización y validación técnica del sitio web corporativo de Comercial Amerika SpA, con el objetivo de mejorar su funcionamiento, rendimiento, posicionamiento técnico, seguridad y preparación para producción.

El trabajo se desarrolló manteniendo la identidad visual corporativa, la estructura de navegación y las funcionalidades comerciales previamente aprobadas.

Los resultados principales fueron:

- 100 % de las comprobaciones funcionales superadas.
- 81,83 % de reducción del peso de las imágenes.
- 100 puntos promedio en SEO técnico según Lighthouse.
- 100 puntos promedio en buenas prácticas según Lighthouse.
- 95 puntos promedio en accesibilidad.
- 1.572 entradas de traducción validadas.
- Cero vulnerabilidades detectadas mediante npm audit.
- Paquete de producción de 5,13 MiB.

El sitio se encuentra preparado para su instalación en el hosting definitivo, sujeto a las validaciones propias del entorno de producción y a la aprobación de los contenidos pendientes.

## 2. Alcance de la auditoría

La auditoría comprendió las diez páginas del sitio:

| Página | Archivo |
|---|---|
| Inicio | index.html |
| Nosotros | nosotros.html |
| Marcas | marcas.html |
| RouteMarket | routemarket.html |
| DrinkBall | drinkball.html |
| Pink Moon | pinkmoon.html |
| Equipo | equipo.html |
| Contacto | contacto.html |
| Privacidad | privacidad.html |
| Cookies | cookies.html |

Se evaluaron las siguientes áreas:

- Funcionamiento general.
- Navegación y enlaces internos.
- Compatibilidad con diferentes tamaños de pantalla.
- Internacionalización.
- Formulario de contacto.
- Seguridad y privacidad.
- SEO técnico.
- Rendimiento.
- Accesibilidad.
- Optimización de recursos.
- Integridad del paquete de producción.

## 3. Herramientas utilizadas

| Herramienta | Finalidad |
|---|---|
| Lighthouse | Rendimiento, accesibilidad, buenas prácticas y SEO |
| Playwright | Pruebas funcionales e interacciones |
| Acorn | Análisis sintáctico de JavaScript |
| Python | Automatización de auditorías |
| Pillow | Análisis y optimización de imágenes |
| BeautifulSoup | Inspección de documentos HTML |
| Node.js | Ejecución de herramientas de desarrollo |
| PHP CLI | Validación sintáctica y pruebas del backend |
| npm audit | Revisión de vulnerabilidades conocidas |
| Git | Control de versiones y revisión de cambios |
| SHA256 | Verificación de integridad de archivos |

## 4. Auditoría funcional

Se realizaron pruebas automatizadas sobre las diez páginas en escritorio y móvil.

| Comprobación | Ejecutadas | Correctas | Incidencias |
|---|---:|---:|---:|
| Páginas en escritorio | 10 | 10 | 0 |
| Páginas en móvil | 10 | 10 | 0 |
| Enlaces internos | 11 | 11 | 0 |
| Interacciones | 12 | 12 | 0 |
| **Total** | **43** | **43** | **0** |

Resultado: auditoría funcional superada.

### 4.1. Interacciones verificadas

| Funcionalidad | Resultado |
|---|---|
| Apertura y cierre del menú móvil | Correcto |
| Navegación desde el menú móvil | Correcto |
| Persistencia del idioma español | Correcto |
| Persistencia del idioma inglés | Correcto |
| Persistencia del idioma portugués | Correcto |
| Aceptación de cookies y persistencia | Correcto |
| Rechazo de cookies y persistencia | Correcto |
| Control de mayoría de edad DrinkBall | Correcto |
| Control de mayoría de edad Pink Moon | Correcto |
| Validación de campos obligatorios | Correcto |
| CTA comercial DrinkBall | Correcto |
| CTA comercial Pink Moon | Correcto |

Las pruebas se realizaron nuevamente sobre el último paquete de producción generado.

La validación del formulario mediante estas pruebas corresponde al comportamiento del frontend. El envío real de correo requiere una comprobación adicional en el servidor definitivo.

## 5. Internacionalización

Se revisó el diccionario de traducciones disponible en `js/main.js`.

| Idioma | Claves |
|---|---:|
| Español | 524 |
| Inglés | 524 |
| Portugués | 524 |
| **Total** | **1.572** |

Resultados:

- Claves duplicadas: 0.
- Claves faltantes: 0.
- Claves adicionales inconsistentes: 0.
- Traducciones vacías: 0.
- Errores de sintaxis: 0.

Se realizaron adicionalmente pruebas automatizadas de traducción sobre las diez páginas y los tres idiomas.

El sistema conserva la preferencia de idioma mediante almacenamiento local del navegador.

Por decisión de alcance, se mantiene el selector de idiomas existente y no se implementan URLs independientes para cada idioma en esta entrega.

## 6. Optimización de imágenes

Se realizó una auditoría del formato, dimensiones, peso e integridad de 73 recursos gráficos.

Se optimizaron imágenes mediante conversión a WebP, compresión y ajuste de dimensiones cuando correspondía.

Se conservaron los recursos protegidos por criterios de identidad visual, transparencia, animación o advertencias legales.

### 6.1. Resultados

| Indicador | Antes | Después |
|---|---:|---:|
| Cantidad de imágenes | 73 | 73 |
| Peso total | 27,19 MiB | 4,94 MiB |
| Imágenes críticas | 6 | 0 |
| Imágenes de peso elevado | 8 | 0 |
| Errores de integridad | 0 | 0 |

**Espacio ahorrado:** 22,25 MiB.

**Reducción total:** 81,83 %.

Las imágenes optimizadas fueron sometidas a revisión visual antes de su aplicación.

La reducción de peso representa una mejora en los recursos disponibles, pero no equivale directamente a una reducción proporcional del tiempo de carga de cada página.

## 7. Optimización del frontend

Se implementaron las siguientes mejoras:

- Alojamiento local de la tipografía Inter.
- Incorporación local de iconos Lucide mediante SVG.
- Eliminación de dependencias externas de fuentes e iconografía.
- Carga diferida de imágenes seleccionadas.
- Priorización de imágenes principales.
- Precarga de recursos relevantes.
- Incorporación de dimensiones explícitas en imágenes seleccionadas.
- Optimización del procesamiento de traducciones.
- Reducción de modificaciones redundantes del DOM.
- Optimización de eventos de desplazamiento.
- Eliminación de bloques JavaScript duplicados.
- Ajuste de animaciones y efectos costosos en dispositivos móviles.
- Versionado de caché del archivo JavaScript principal.

### 7.1. Procesamiento de traducciones

| Indicador | Antes | Después |
|---|---:|---:|
| Modificaciones redundantes del DOM | 2.391 | 12 |
| Tiempo promedio de procesamiento | 5,73 ms | 1,06 ms |

Reducción de modificaciones redundantes: aproximadamente 99,5 %.

Reducción del tiempo promedio de procesamiento: aproximadamente 81,5 %.

Estos valores corresponden a las pruebas específicas del sistema de traducciones y no al tiempo total de carga del sitio.

## 8. Auditoría SEO

Se revisaron e implementaron elementos de posicionamiento técnico en las diez páginas.

| Elemento | Estado |
|---|---|
| Títulos individuales | Implementado |
| Metadescripciones | Implementado |
| URLs canónicas | Implementado |
| Open Graph | Implementado |
| Twitter Cards | Implementado |
| Favicon | Implementado |
| Sitemap XML | Implementado |
| Robots.txt | Implementado |
| Datos estructurados JSON-LD | Implementado en ocho páginas |
| Jerarquía de encabezados | Validada |
| URLs limpias | Configuradas, pendientes de validación en Apache |

### 8.1. Datos estructurados

Se realizó una validación automatizada de los datos estructurados JSON-LD de ocho páginas.

Resultados:

- Documentos evaluados: 8.
- Errores detectados: 0.
- Advertencias detectadas: 0.

La comprobación incluyó sintaxis JSON, tipos y propiedades reconocidos por Schema.org, referencias y coherencia básica de URLs.

No constituye una certificación semántica completa ni garantiza la aparición de resultados enriquecidos en Google.

### 8.2. Encabezados HTML

Las diez páginas presentan:

- Un encabezado H1 por página.
- Cero encabezados vacíos detectados.
- Cero saltos de jerarquía detectados por la herramienta utilizada.

### 8.3. Resultado Lighthouse SEO

Las veinte mediciones finales obtuvieron una puntuación de 100/100 en SEO.

Este resultado corresponde a las comprobaciones técnicas de Lighthouse y no garantiza posiciones específicas en motores de búsqueda.

La indexación efectiva deberá verificarse mediante Google Search Console una vez publicado el dominio definitivo.

## 9. Auditoría Lighthouse

Se realizaron veinte mediciones finales correspondientes a las diez páginas en dos modalidades: móvil y escritorio.

### 9.1. Resultados por página

| Página | Rendimiento móvil | Rendimiento escritorio | Accesibilidad | Buenas prácticas | SEO |
|---|---:|---:|---:|---:|---:|
| Inicio | 63 | 96 | 93 | 100 | 100 |
| Nosotros | 69 | 99 | 95 | 100 | 100 |
| Marcas | 73 | 76 | 95 | 100 | 100 |
| RouteMarket | 86 | 87 | 93 | 100 | 100 |
| DrinkBall | 48 | 68 | 96 | 100 | 100 |
| Pink Moon | 47 | 70 | 96 | 100 | 100 |
| Equipo | 67 | 73 | 95 | 100 | 100 |
| Contacto | 88 | 71 | 96 | 100 | 100 |
| Privacidad | 81 | 79 | 95 | 100 | 100 |
| Cookies | 62 | 90 | 95 | 100 | 100 |

### 9.2. Promedios consolidados

| Indicador | Móvil | Escritorio |
|---|---:|---:|
| Rendimiento | 68,4 | 80,9 |
| Accesibilidad | 94,9 | 94,9 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

### 9.3. Comparación con la primera auditoría

| Indicador | Primera medición | Última medición |
|---|---:|---:|
| Rendimiento móvil | 62 | 68 |
| Rendimiento escritorio | 85 | 81 |
| Accesibilidad | 95 | 95 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

Se observa una mejora en el rendimiento móvil promedio y una disminución en el rendimiento de escritorio respecto de la primera auditoría.

Las diferencias pueden estar influidas por las condiciones de ejecución, la carga del equipo y las características