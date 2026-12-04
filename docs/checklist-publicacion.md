# Checklist de publicación — Comercial Amerika SpA

**Fecha:** 4 de diciembre de 2026  
**Versión:** 1.0  
**Estado:** Preparado para publicación definitiva.

## 1. Objetivo

Establecer las comprobaciones necesarias antes, durante y después de la publicación del sitio web corporativo de Comercial Amerika SpA en su dominio definitivo.

## 2. Desarrollo y validación local

- [x] Desarrollo de las diez páginas.
- [x] Identidad visual corporativa aplicada.
- [x] Consistencia gráfica entre páginas.
- [x] Navegación móvil corregida.
- [x] Portafolio de marcas actualizado.
- [x] Botones comerciales unificados.
- [x] Preselección comercial desde páginas de marcas.
- [x] Traducciones en español, inglés y portugués.
- [x] Validación de las 1.572 entradas de traducción.
- [x] Persistencia del idioma seleccionado.
- [x] Preferencias de cookies.
- [x] Control de acceso por mayoría de edad.
- [x] Formulario de contacto implementado.
- [x] Validaciones frontend y backend.
- [x] Registro privado de consentimientos implementado.
- [x] Limitador de solicitudes implementado.
- [x] Optimización de imágenes.
- [x] Tipografía alojada localmente.
- [x] Iconografía SVG local.
- [x] Optimización de JavaScript.
- [x] Metadatos SEO.
- [x] Datos estructurados JSON-LD.
- [x] Sitemap XML.
- [x] Robots.txt.
- [x] Favicon.
- [x] Metadatos Open Graph.
- [x] Configuración de Apache preparada.
- [x] Auditoría funcional local.
- [x] Auditoría Lighthouse local.
- [x] Validación sintáctica JavaScript y PHP.
- [x] Revisión de dependencias NPM.
- [x] Limpieza de espacios sobrantes.
- [x] Generación del paquete de producción.

## 3. Documentación y control de versiones

- [x] README.md.
- [x] Documentación de configuración del formulario.
- [x] Manual de despliegue en cPanel.
- [x] Informe de auditoría final.
- [x] Registro de mejoras implementadas.
- [ ] Checklist de publicación incorporado.
- [ ] Verificar exclusión de herramientas internas en Vercel.
- [ ] Revisar archivos que se incorporarán al repositorio.
- [ ] Crear commit definitivo.
- [ ] Publicar cambios en la rama main.
- [ ] Verificar despliegue de Vercel.
- [ ] Registrar identificador del commit de entrega.

## 4. Resultados técnicos de referencia

| Indicador | Resultado |
|---|---:|
| Páginas del sitio | 10 |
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
| Peso del paquete de producción | 5,13 MiB |

Los resultados corresponden a pruebas locales automatizadas. Las mediciones Lighthouse se realizaron en dos ejecuciones y las primeras doce no están confirmadas sobre el último ZIP.

## 5. Validación previa a la publicación

- [ ] Confirmar aprobación de contenidos comerciales.
- [ ] Confirmar denominaciones oficiales de productos.
- [ ] Confirmar información comercial y técnica de las marcas.
- [ ] Validar advertencias legales aplicables.
- [ ] Revisar las políticas de privacidad y cookies.
- [ ] Confirmar dirección de correo comercial.
- [ ] Confirmar autorización de publicación definitiva.

No se requiere incorporar información adicional sobre las personas con las que trabaja la empresa, conforme a la decisión comunicada por el cliente.

## 6. Preparación del hosting

- [ ] Obtener acceso a cPanel.
- [ ] Confirmar acceso al administrador DNS.
- [ ] Identificar el Document Root.
- [ ] Confirmar disponibilidad de PHP 8.3 o superior.
- [ ] Confirmar disponibilidad de Apache.
- [ ] Confirmar compatibilidad con .htaccess.
- [ ] Confirmar disponibilidad de la función mail().
- [ ] Confirmar disponibilidad de tareas Cron.
- [ ] Confirmar permisos de almacenamiento privado.
- [ ] Realizar respaldo del sitio anterior.
- [ ] Respaldar configuración DNS.
- [ ] Identificar registros de correo electrónico existentes.

## 7. Instalación del paquete de producción

- [ ] Confirmar versión definitiva del código.
- [ ] Verificar identificador de caché.
- [ ] Generar paquete actualizado si existen cambios.
- [ ] Verificar integridad del ZIP.
- [ ] Registrar SHA256.
- [ ] Subir el paquete al hosting.
- [ ] Extraer archivos en el Document Root.
- [ ] Verificar presencia de index.html.
- [ ] Verificar presencia de .htaccess.
- [ ] Eliminar el ZIP del directorio público.
- [ ] Confirmar ausencia de archivos internos y sensibles.
- [ ] Instalar herramienta privada de mantenimiento fuera del directorio público.

### Paquete de referencia

Directorio:

`dist/20261204-015841`

Archivo:

`comercial-amerika-produccion.zip`

SHA256:

`0b462ad39f49482550236ba7d31fe293b6a1e5d478148fdc080a5d0717cd1465`

Actualizar esta referencia si se genera un nuevo paquete.

## 8. Dominio y certificado SSL

- [ ] Configurar comercialamerika.cl.
- [ ] Configurar www.comercialamerika.cl.
- [ ] Verificar resolución DNS.
- [ ] Configurar certificado SSL.
- [ ] Verificar cobertura del dominio principal y www.
- [ ] Configurar redirección HTTP a HTTPS.
- [ ] Configurar redirección al dominio canónico.
- [ ] Verificar ausencia de contenido mixto.
- [ ] Confirmar conservación de registros MX.
- [ ] Confirmar funcionamiento del correo corporativo.

Dominio canónico previsto:

https://www.comercialamerika.cl

## 9. Seguridad del servidor

- [ ] Verificar desactivación del listado de directorios.
- [ ] Verificar restricciones de acceso a archivos internos.
- [ ] Verificar protección de configuraciones sensibles.
- [ ] Verificar protección de herramientas PHP privadas.
- [ ] Verificar cabeceras de seguridad.
- [ ] Verificar compresión de recursos.
- [ ] Desactivar visualización pública de errores PHP.
- [ ] Confirmar registro privado de errores.
- [ ] Revisar permisos de archivos y directorios.
- [ ] Confirmar ausencia de secretos en archivos públicos.

## 10. Formulario de contacto

- [ ] Confirmar modo de prueba desactivado.
- [ ] Configurar AMERIKA_RATE_SECRET.
- [ ] Verificar acceso de PHP a la variable de entorno.
- [ ] Configurar almacenamiento privado de consentimientos.
- [ ] Verificar permisos restrictivos.
- [ ] Realizar envío real autorizado.
- [ ] Confirmar recepción del correo.
- [ ] Verificar remitente y Reply-To.
- [ ] Confirmar registro de consentimiento.
- [ ] Verificar validación de campos obligatorios.
- [ ] Verificar rechazo de datos inválidos.
- [ ] Verificar funcionamiento del honeypot.
- [ ] Verificar rechazo de solicitudes que excedan el límite.
- [ ] Verificar protección contra doble envío.
- [ ] Confirmar configuración SPF.
- [ ] Confirmar configuración DKIM.
- [ ] Confirmar configuración DMARC.

## 11. Mantenimiento de registros privados

- [ ] Confirmar ubicación de registros fuera del Document Root.
- [ ] Configurar AMERIKA_CONSENT_DIR para la herramienta privada.
- [ ] Confirmar política de conservación de consentimientos.
- [ ] Configurar tarea Cron una vez aprobada la política.
- [ ] Verificar ejecución de la herramienta de depuración.
- [ ] Definir mantenimiento seguro de archivos del limitador.
- [ ] Confirmar ausencia de acceso público a los registros.

## 12. Validación funcional en producción

### Páginas

- [ ] Inicio.
- [ ] Nosotros.
- [ ] Marcas.
- [ ] RouteMarket.
- [ ] DrinkBall.
- [ ] Pink Moon.
- [ ] Equipo.
- [ ] Contacto.
- [ ] Privacidad.
- [ ] Cookies.

### Funcionalidades

- [ ] Navegación en escritorio.
- [ ] Navegación móvil.
- [ ] Apertura y cierre del menú móvil.
- [ ] Selector de idioma español.
- [ ] Selector de idioma inglés.
- [ ] Selector de idioma portugués.
- [ ] Persistencia del idioma.
- [ ] Aceptación y rechazo de cookies.
- [ ] Control de mayoría de edad DrinkBall.
- [ ] Control de mayoría de edad Pink Moon.
- [ ] CTA comercial DrinkBall.
- [ ] CTA comercial Pink Moon.
- [ ] Preselección de marca y perfil comercial.
- [ ] Formulario de contacto.
- [ ] Enlaces internos.
- [ ] Enlaces externos.
- [ ] Carga de imágenes.
- [ ] Carga de fuentes.
- [ ] Ausencia de errores JavaScript relevantes.
- [ ] Ausencia de errores HTTP inesperados.

### Compatibilidad

- [ ] Google Chrome.
- [ ] Microsoft Edge.
- [ ] Mozilla Firefox.
- [ ] Safari.
- [ ] Dispositivo Android real.
- [ ] Dispositivo iPhone real.

## 13. SEO en producción

- [ ] Verificar títulos y metadescripciones.
- [ ] Verificar URLs canónicas.
- [ ] Verificar URLs limpias.
- [ ] Verificar redirecciones de archivos HTML.
- [ ] Verificar conservación de parámetros comerciales.
- [ ] Verificar robots.txt.
- [ ] Verificar sitemap.xml.
- [ ] Verificar datos estructurados.
- [ ] Verificar imágenes Open Graph.
- [ ] Verificar favicon.
- [ ] Confirmar ausencia de restricciones de indexación accidentales.
- [ ] Configurar Google Search Console.
- [ ] Enviar sitemap definitivo.
- [ ] Solicitar indexación de páginas principales.

## 14. Analítica web

Aplicable únicamente si el cliente autoriza su implementación.

- [ ] Confirmar propiedad de Google Analytics.
- [ ] Obtener identificador de medición.
- [ ] Revisar configuración de consentimiento.
- [ ] Actualizar política de cookies cuando corresponda.
- [ ] Verificar comportamiento de aceptación y rechazo.
- [ ] Confirmar recepción de eventos.
- [ ] Verificar ausencia de mediciones duplicadas.

## 15. Auditoría posterior a la publicación

- [ ] Ejecutar auditoría funcional sobre el dominio definitivo.
- [ ] Ejecutar auditoría de interacciones.
- [ ] Ejecutar Lighthouse en móvil y escritorio.
- [ ] Comparar resultados con las mediciones locales.
- [ ] Revisar rendimiento móvil de DrinkBall.
- [ ] Revisar rendimiento móvil de Pink Moon.
- [ ] Revisar estabilidad visual de Privacidad.
- [ ] Revisar estabilidad visual de Cookies.
- [ ] Verificar funcionamiento del formulario.
- [ ] Revisar registros de errores del servidor.
- [ ] Documentar incidencias detectadas.

## 16. Decisiones de alcance

- [x] Mantener colores corporativos.
- [x] Conservar estructura visual.
- [x] Mantener el sistema de traducciones existente.
- [x] No implementar URLs independientes por idioma.
- [x] No incorporar información adicional sobre las personas con las que trabaja la empresa.
- [x] No realizar cambios estéticos innecesarios.
- [x] Documentar oportunidades de mejora futura.

## 17. Cierre y entrega

- [ ] Confirmar funcionamiento del dominio definitivo.
- [ ] Confirmar funcionamiento del formulario.
- [ ] Confirmar aprobación comercial y legal de contenidos.
- [ ] Confirmar configuración de seguridad.
- [ ] Entregar documentación técnica.
- [ ] Entregar respaldo del código fuente.
- [ ] Entregar paquete definitivo de producción.
- [ ] Registrar fecha de publicación.
- [ ] Registrar versión publicada.
- [ ] Obtener aprobación final del cliente.
- [ ] Cerrar etapa de implementación.

## 18. Registro de publicación

| Campo | Valor |
|---|---|
| Fecha de publicación | Pendiente |
| Dominio definitivo | www.comercialamerika.cl |
| Versión publicada | Pendiente |
| Commit de Git | Pendiente |
| SHA256 del paquete publicado | Pendiente |
| Responsable técnico | Pendiente |
| Aprobación del cliente | Pendiente |
| Estado final | Pendiente de publicación |

## 19. Observaciones

El sitio se encuentra desarrollado y validado funcionalmente en un entorno local.

Las comprobaciones relacionadas con Apache, PHP, correo electrónico, DNS, SSL, almacenamiento privado, indexación y rendimiento en producción deberán completarse una vez disponibles los accesos correspondientes.

Las pruebas locales no constituyen una certificación de cumplimiento legal, accesibilidad o ciberseguridad.

---

Comercial Amerika SpA — Checklist técnico de publicación.